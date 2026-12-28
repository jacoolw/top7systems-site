import{$r as e,Ai as t,Ct as n,D as r,Di as i,Dt as a,Ei as o,Fi as s,Hi as c,Mi as l,Mt as u,Ni as d,Oi as f,Pi as p,Ri as m,Ti as h,Vi as g,Wi as _,_i as v,aa as y,ai as b,bi as x,bt as S,ci as C,di as w,ei as T,fi as E,ii as D,ji as O,mi as k,ni as A,oi as j,pi as M,ri as N,si as P,ti as ee,ui as F,xi as I,zi as te}from"./index-CBDtEp7R.js";var ne=`attached`,re=1e3,ie=1001,ae=1002,L=1003,oe=1004,se=1005,ce=1006,le=1007,ue=1008,de=1009,fe=1010,pe=1011,me=1012,he=1013,ge=1014,_e=1015,ve=1016,ye=1017,be=1018,xe=1020,Se=35902,Ce=35899,we=1021,Te=1022,Ee=1023,et=1026,tt=1027,R=1028,nt=1029,rt=1030,it=1031,at=1033,ot=33776,st=33777,z=33778,ct=33779,B=35840,lt=35841,ut=35842,dt=35843,ft=36196,pt=37492,mt=37496,ht=37488,gt=37489,_t=37490,vt=37491,yt=37808,bt=37809,xt=37810,St=37811,Ct=37812,wt=37813,Tt=37814,Et=37815,en=37816,tn=37817,nn=37818,rn=37819,an=37820,on=37821,sn=36492,cn=36494,ln=36495,un=36283,dn=36284,fn=36285,pn=36286,mn=2300,hn=2301,gn=2302,_n=2303,vn=2400,yn=2401,bn=2402,xn=3200,Sn=`srgb`,Cn=`srgb-linear`,wn=`linear`,Tn=`srgb`,En=7680,er=7681,tr=35044,nr=35048,rr=2e3;function ir(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ar(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function or(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function sr(){let e=or(`canvas`);return e.style.display=`block`,e}var cr={};function lr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ur(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=ur(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=ur(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function dr(...e){let t=e.join(` `);t in cr||(cr[t]=!0,V(...e))}function fr(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var pr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},mr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},hr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),gr=Math.PI/180,_r=180/Math.PI;function vr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(hr[e&255]+hr[e>>8&255]+hr[e>>16&255]+hr[e>>24&255]+`-`+hr[t&255]+hr[t>>8&255]+`-`+hr[t>>16&15|64]+hr[t>>24&255]+`-`+hr[n&63|128]+hr[n>>8&255]+`-`+hr[n>>16&255]+hr[n>>24&255]+hr[r&255]+hr[r>>8&255]+hr[r>>16&255]+hr[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function yr(e,t){return(e%t+t)%t}function br(e,t,n){return(1-n)*e+n*t}function xr(e){return 2**Math.floor(Math.log2(e))}function Sr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function Cr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Sr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function wr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Sr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ei.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ei.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Er.copy(this).projectOnVector(e),this.sub(Er)}reflect(e){return this.sub(Er.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Er=new G,ei=new Tr,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return dr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ti.makeScale(e,t)),this}rotate(e){return dr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ti.makeRotation(-e)),this}translate(e,t){return dr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ti.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ti=new K,ni=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ri=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ii=function(){let e={enabled:!0,workingColorSpace:Cn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ai(e.r),e.g=ai(e.g),e.b=ai(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=oi(e.r),e.g=oi(e.g),e.b=oi(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?wn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Cn]:{primaries:t,whitePoint:r,transfer:wn,toXYZ:ni,fromXYZ:ri,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:r,transfer:Tn,toXYZ:ni,fromXYZ:ri,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),e}();function ai(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function oi(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var si,ci=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{si===void 0&&(si=or(`canvas`)),si.width=e.width,si.height=e.height;let t=si.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=si}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=or(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ai(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ai(t[e]/255)*255):t[e]=ai(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},li=0,ui=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:li++}),this.uuid=vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(di(r[t].image)):e.push(di(r[t]))}else e=di(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function di(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ci.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var fi=0,pi=new G,mi=class e extends mr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ie,i=ie,a=ce,o=ue,s=Ee,c=de,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fi++}),this.uuid=vr(),this.name=``,this.source=new ui(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pi).x}get height(){return this.source.getSize(pi).y}get depth(){return this.source.getSize(pi).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case re:e.x-=Math.floor(e.x);break;case ie:e.x=e.x<0?0:1;break;case ae:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case re:e.y-=Math.floor(e.y);break;case ie:e.y=e.y<0?0:1;break;case ae:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mi.DEFAULT_IMAGE=null,mi.DEFAULT_MAPPING=300,mi.DEFAULT_ANISOTROPY=1;var q=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=U(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hi=class extends mr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ce,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new q(0,0,e,t),this.scissorTest=!1,this.viewport=new q(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new mi({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ce,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ui(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},gi=class extends hi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_i=class extends mi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=L,this.minFilter=L,this.wrapR=ie,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},vi=class extends mi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=L,this.minFilter=L,this.wrapR=ie,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},yi=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/bi.setFromMatrixColumn(e,0).length(),i=1/bi.setFromMatrixColumn(e,1).length(),a=1/bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Si,e,Ci)}lookAt(e,t,n){let r=this.elements;return Ei.subVectors(e,t),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),wi.crossVectors(n,Ei),wi.lengthSq()===0&&(Math.abs(n.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),wi.crossVectors(n,Ei)),wi.normalize(),Ti.crossVectors(Ei,wi),r[0]=wi.x,r[4]=Ti.x,r[8]=Ei.x,r[1]=wi.y,r[5]=Ti.y,r[9]=Ei.y,r[2]=wi.z,r[6]=Ti.z,r[10]=Ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=bi.set(r[0],r[1],r[2]).length(),o=bi.set(r[4],r[5],r[6]).length(),s=bi.set(r[8],r[9],r[10]).length();i<0&&(a=-a),xi.copy(this);let c=1/a,l=1/o,u=1/s;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=l,xi.elements[5]*=l,xi.elements[6]*=l,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,t.setFromRotationMatrix(xi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=rr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=rr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bi=new G,xi=new yi,Si=new G(0,0,0),Ci=new G(1,1,1),wi=new G,Ti=new G,Ei=new G,ea=new yi,ta=new Tr,na=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ea.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ea,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ta.setFromEuler(this),this.setFromQuaternion(ta,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};na.DEFAULT_ORDER=`XYZ`;var ra=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ia=0,aa=new G,oa=new Tr,sa=new yi,ca=new G,la=new G,ua=new G,da=new Tr,fa=new G(1,0,0),pa=new G(0,1,0),ma=new G(0,0,1),ha={type:`added`},ga={type:`removed`},_a={type:`childadded`,child:null},va={type:`childremoved`,child:null},ya=!0,ba=!0,xa=class e extends mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ia++}),this.uuid=vr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new na,r=new Tr,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new yi},normalMatrix:{value:new K}}),this.matrix=new yi,this.matrixWorld=new yi,this.matrixAutoUpdate=ya,this.matrixWorldAutoUpdate=ba,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oa.setFromAxisAngle(e,t),this.quaternion.multiply(oa),this}rotateOnWorldAxis(e,t){return oa.setFromAxisAngle(e,t),this.quaternion.premultiply(oa),this}rotateX(e){return this.rotateOnAxis(fa,e)}rotateY(e){return this.rotateOnAxis(pa,e)}rotateZ(e){return this.rotateOnAxis(ma,e)}translateOnAxis(e,t){return aa.copy(e).applyQuaternion(this.quaternion),this.position.add(aa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fa,e)}translateY(e){return this.translateOnAxis(pa,e)}translateZ(e){return this.translateOnAxis(ma,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(sa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ca.copy(e):ca.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sa.lookAt(la,ca,this.up):sa.lookAt(ca,la,this.up),this.quaternion.setFromRotationMatrix(sa),r&&(sa.extractRotation(r.matrixWorld),oa.setFromRotationMatrix(sa),this.quaternion.premultiply(oa.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ha),_a.child=e,this.dispatchEvent(_a),_a.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ga),va.child=e,this.dispatchEvent(va),va.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),sa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),sa.multiply(e.parent.matrixWorld)),e.applyMatrix4(sa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ha),_a.child=e,this.dispatchEvent(_a),_a.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,e,ua),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,da,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return dr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ya}static set DEFAULT_MATRIX_AUTO_UPDATE(e){dr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ya=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return dr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ba}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){dr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ba=e}};xa.DEFAULT_UP=new G(0,1,0);var Sa=class extends xa{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ca={type:`move`},wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ca)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Sa;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ta={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ea={h:0,s:0,l:0},eo={h:0,s:0,l:0};function to(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var no=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ii.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ii.workingColorSpace){return this.r=e,this.g=t,this.b=n,ii.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ii.workingColorSpace){if(e=yr(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=to(i,r,e+1/3),this.g=to(i,r,e),this.b=to(i,r,e-1/3)}return ii.colorSpaceToWorking(this,r),this}setStyle(e,t=Sn){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){let n=Ta[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return ii.workingToColorSpace(ro.copy(this),e),Math.round(U(ro.r*255,0,255))*65536+Math.round(U(ro.g*255,0,255))*256+Math.round(U(ro.b*255,0,255))}getHexString(e=Sn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ii.workingColorSpace){ii.workingToColorSpace(ro.copy(this),t);let n=ro.r,r=ro.g,i=ro.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ii.workingColorSpace){return ii.workingToColorSpace(ro.copy(this),t),e.r=ro.r,e.g=ro.g,e.b=ro.b,e}getStyle(e=Sn){ii.workingToColorSpace(ro.copy(this),e);let t=ro.r,n=ro.g,r=ro.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ea),this.setHSL(Ea.h+e,Ea.s+t,Ea.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ea),e.getHSL(eo),Ea.s===0&&(Ea.h=eo.h),eo.s===0&&(eo.h=Ea.h);let n=br(Ea.h,eo.h,t),r=br(Ea.s,eo.s,t),i=br(Ea.l,eo.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ro=new no;no.NAMES=Ta;var io=class extends xa{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new na,this.environmentIntensity=1,this.environmentRotation=new na,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ao=new G,oo=new G,so=new G,co=new G,lo=new G,uo=new G,fo=new G,po=new G,mo=new G,ho=new G,go=new q,_o=new q,vo=new q,yo=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ao.subVectors(e,t),r.cross(ao);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ao.subVectors(r,t),oo.subVectors(n,t),so.subVectors(e,t);let a=ao.dot(ao),o=ao.dot(oo),s=ao.dot(so),c=oo.dot(oo),l=oo.dot(so),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,co)!==null&&co.x>=0&&co.y>=0&&co.x+co.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,co)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,co.x),s.addScaledVector(a,co.y),s.addScaledVector(o,co.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return go.setScalar(0),_o.setScalar(0),vo.setScalar(0),go.fromBufferAttribute(e,t),_o.fromBufferAttribute(e,n),vo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(go,i.x),a.addScaledVector(_o,i.y),a.addScaledVector(vo,i.z),a}static isFrontFacing(e,t,n,r){return ao.subVectors(n,t),oo.subVectors(e,t),ao.cross(oo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ao.subVectors(this.c,this.b),oo.subVectors(this.a,this.b),ao.cross(oo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;lo.subVectors(r,n),uo.subVectors(i,n),po.subVectors(e,n);let s=lo.dot(po),c=uo.dot(po);if(s<=0&&c<=0)return t.copy(n);mo.subVectors(e,r);let l=lo.dot(mo),u=uo.dot(mo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(lo,a);ho.subVectors(e,i);let f=lo.dot(ho),p=uo.dot(ho);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(uo,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return fo.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(fo,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(lo,a).addScaledVector(uo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bo=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(So.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(So.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=So.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,So):So.fromBufferAttribute(r,t),So.applyMatrix4(e.matrixWorld),this.expandByPoint(So);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Co.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Co.copy(e.boundingBox)),Co.applyMatrix4(e.matrixWorld),this.union(Co)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,So),So.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(rs),is.subVectors(this.max,rs),wo.subVectors(e.a,rs),To.subVectors(e.b,rs),Eo.subVectors(e.c,rs),!cs(ss,wo,To,Eo,is)))return!1;es.subVectors(To,wo),ts.subVectors(Eo,To),ns.subVectors(wo,Eo);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-ns.z,ns.y,es.z,0,-es.x,ts.z,0,-ts.x,ns.z,0,-ns.x,-es.y,es.x,0,-ts.y,ts.x,0,-ns.y,ns.x,0];return cs(t,wo,To,Eo,is)?(as.crossVectors(es,ts),t=[as.x,as.y,as.z],cs(t,wo,To,Eo,is)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,So).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(So).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(xo[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xo[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xo[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xo[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xo[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xo[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xo[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xo[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xo)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xo=[new G,new G,new G,new G,new G,new G,new G,new G],So=new G,Co=new bo,wo=new G,To=new G,Eo=new G,es=new G,ts=new G,ns=new G,rs=new G,is=new G,as=new G,os=new G,ss=[1,0,0,0,1,0,0,0,1];function cs(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){os.fromArray(e,a);let o=i.x*Math.abs(os.x)+i.y*Math.abs(os.y)+i.z*Math.abs(os.z),s=t.dot(os),c=n.dot(os),l=r.dot(os);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ls=new G,us=new W,ds=0,fs=class extends mr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ds++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=tr,this.updateRanges=[],this.gpuType=_e,this.version=0,this._normalizationScale=e===void 0?void 0:Sr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)us.fromBufferAttribute(this,t),us.applyMatrix3(e),this.setXY(t,us.x,us.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ls.fromBufferAttribute(this,t),ls.applyMatrix3(e),this.setXYZ(t,ls.x,ls.y,ls.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ls.fromBufferAttribute(this,t),ls.applyMatrix4(e),this.setXYZ(t,ls.x,ls.y,ls.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ls.fromBufferAttribute(this,t),ls.applyNormalMatrix(e),this.setXYZ(t,ls.x,ls.y,ls.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ls.fromBufferAttribute(this,t),ls.transformDirection(e),this.setXYZ(t,ls.x,ls.y,ls.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Cr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?wr(e,this.array):Math.round(e*t)}},ps=class extends fs{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ms=class extends fs{constructor(e,t,n){super(new Uint32Array(e),t,n)}},hs=class extends fs{constructor(e,t,n){super(new Float32Array(e),t,n)}},gs=new bo,_s=new G,vs=new G,ys=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?gs.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);let t=_s.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(_s,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(vs)),this.expandByPoint(_s.copy(e.center).sub(vs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bs=0,xs=new yi,Ss=new xa,Cs=new G,ws=new bo,Ts=new bo,Es=new G,ec=new G,tc=new G,nc=class e extends mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bs++}),this.uuid=vr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ir(e)?ms:ps)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xs.makeRotationFromQuaternion(e),this.applyMatrix4(xs),this}rotateX(e){return xs.makeRotationX(e),this.applyMatrix4(xs),this}rotateY(e){return xs.makeRotationY(e),this.applyMatrix4(xs),this}rotateZ(e){return xs.makeRotationZ(e),this.applyMatrix4(xs),this}translate(e,t,n){return xs.makeTranslation(e,t,n),this.applyMatrix4(xs),this}scale(e,t,n){return xs.makeScale(e,t,n),this.applyMatrix4(xs),this}lookAt(e){return Ss.lookAt(e),Ss.updateMatrix(),this.applyMatrix4(Ss.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new hs(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ws.setFromBufferAttribute(n),this.morphTargetsRelative?(ec.addVectors(this.boundingBox.min,ws.min),tc.addVectors(this.boundingBox.max,ws.max),this.boundingBox.expandByPoint(ec),this.boundingBox.expandByPoint(tc)):(this.boundingBox.expandByPoint(ws.min),this.boundingBox.expandByPoint(ws.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(ws.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ts.setFromBufferAttribute(n),this.morphTargetsRelative?(ec.addVectors(ws.min,Ts.min),tc.addVectors(ws.max,Ts.max),ws.expandByPoint(ec),ws.expandByPoint(tc)):(ws.expandByPoint(Ts.min),ws.expandByPoint(Ts.max))}ws.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Es.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Es));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Es.fromBufferAttribute(a,t),o&&(Cs.fromBufferAttribute(e,t),Es.add(Cs)),r=Math.max(r,n.distanceToSquared(Es))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new fs(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new fs(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Es.fromBufferAttribute(e,t),Es.normalize(),e.setXYZ(t,Es.x,Es.y,Es.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new fs(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},rc=new G,ic=new G,ac=new K,oc=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=rc.subVectors(n,t).cross(ic.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(rc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ac.getNormalMatrix(e),r=this.coplanarPoint(rc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sc=0,cc=class extends mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sc++}),this.uuid=vr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new no(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=En,this.stencilZFail=En,this.stencilZPass=En,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new no().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new oc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},lc=new G,uc=new G,dc=new G,fc=new G,pc=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,lc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=lc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(lc.copy(this.origin).addScaledVector(this.direction,t),lc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){uc.copy(e).add(t).multiplyScalar(.5),dc.copy(t).sub(e).normalize(),fc.copy(this.origin).sub(uc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(dc),o=fc.dot(this.direction),s=-fc.dot(dc),c=fc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(uc).addScaledVector(dc,d),f}intersectSphere(e,t){if(e.radius<0)return null;lc.subVectors(e.center,this.origin);let n=lc.dot(this.direction),r=lc.dot(lc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,lc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,F=1/w,I=T-P*D,te=E-ee*D,ne=O-P*A,re=k-ee*A,ie=j-P*N,ae=M-ee*N,L=ie*re-ae*ne,oe=I*ae-te*ie,se=ne*te-re*I;if(r){if(L<0||oe<0||se<0)return null}else if((L<0||oe<0||se<0)&&(L>0||oe>0||se>0))return null;let ce=L+oe+se;if(ce===0)return null;let le=F*(L*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mc=class extends cc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new no(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new na,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hc=new yi,gc=new pc,_c=new ys,vc=new G,yc=new G,bc=new G,xc=new G,Sc=new G,Cc=new G,wc=new G,Tc=new W,Ec=new W,el=new W,tl=new q,nl=new q,rl=new G,il=new G,al=class extends xa{constructor(e=new nc,t=new mc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){nl.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(tl.fromBufferAttribute(a[e],t),o?nl.addScaledVector(tl,r):nl.addScaledVector(tl.sub(n),r))}n.add(nl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(i),gc.copy(e.ray).recast(e.near),_c.containsPoint(gc.origin)===!1&&(gc.intersectSphere(_c,vc)===null||gc.origin.distanceToSquared(vc)>(e.far-e.near)**2)||(hc.copy(i).invert(),gc.copy(e.ray).applyMatrix4(hc),(n.boundingBox===null||gc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,gc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=sl(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=sl(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=sl(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=sl(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ol(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;il.copy(s),il.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(il);return c<n.near||c>n.far?null:{distance:c,point:il.clone(),object:e}}function sl(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,yc),e.getVertexAttribute(`position`,c,bc),e.getVertexAttribute(`position`,l,xc);let u=ol(e,t,n,r,yc,bc,xc,rl);if(u){let t=new G;yo.getBarycoord(rl,yc,bc,xc,t),i&&(e.getVertexAttribute(`uv`,s,Tc),e.getVertexAttribute(`uv`,c,Ec),e.getVertexAttribute(`uv`,l,el),u.uv=new W().addScaledVector(Tc,t.x).addScaledVector(Ec,t.y).addScaledVector(el,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Tc),e.getVertexAttribute(`uv1`,c,Ec),e.getVertexAttribute(`uv1`,l,el),u.uv1=new W().addScaledVector(Tc,t.x).addScaledVector(Ec,t.y).addScaledVector(el,t.z)),o&&(e.getVertexAttribute(`normal`,s,Sc),e.getVertexAttribute(`normal`,c,Cc),e.getVertexAttribute(`normal`,l,wc),u.normal=new G().addScaledVector(Sc,t.x).addScaledVector(Cc,t.y).addScaledVector(wc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};yo.getNormal(yc,bc,xc,n.normal),u.face=n,u.barycoord=t}return u}var cl=new q,ll=new q,ul=new q,dl=new q,fl=new q,pl=new G,ml=new ys,hl=new yi,gl=new pc,_l=class extends al{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=ne,this.bindMatrix=new yi,this.bindMatrixInverse=new yi,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new bo),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,pl),this.boundingBox.expandByPoint(pl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ys),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,pl),this.boundingSphere.expandByPoint(pl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ml.copy(this.boundingSphere),ml.applyMatrix4(r),e.ray.intersectsSphere(ml)!==!1&&(hl.copy(r).invert(),gl.copy(e.ray).applyMatrix4(hl),this.boundingBox===null||gl.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,gl))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(fl.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,fl),n.x=fl.x,n.y=fl.y,n.z=fl.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new q,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():V(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ll.fromBufferAttribute(r.attributes.skinIndex,e),ul.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(cl.copy(t),t.set(0,0,0,0)):(cl.set(t.x,t.y,t.z,1),t.set(0,0,0)),cl.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=ul.getComponent(e);if(r!==0){let i=ll.getComponent(e);dl.copy(cl).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(dl,r)}}return t.isVector4&&(t.w=cl.w),t.applyMatrix4(this.bindMatrixInverse)}},vl=class extends xa{constructor(){super(),this.isBone=!0,this.type=`Bone`}},yl=class extends mi{constructor(e=null,t=1,n=1,r,i,a,o,s,c=L,l=L,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bl=new yi,xl=new yi,Sl=class e{constructor(e=[],t=[]){this.uuid=vr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){V(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new yi)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new yi;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:xl;bl.multiplyMatrices(i,t[r]),bl.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new yl(t,e,e,Ee,_e);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(V(`Skeleton: No bone found with UUID:`,r),i=new vl),this.bones.push(i),this.boneInverses.push(new yi().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Cl=class extends fs{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wl=new ys,Tl=new W(.5,.5),El=new G,eu=class{constructor(e=new oc,t=new oc,n=new oc,r=new oc,i=new oc,a=new oc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=rr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wl)}intersectsSprite(e){return wl.center.set(0,0,0),wl.radius=.7071067811865476+Tl.distanceTo(e.center),wl.applyMatrix4(e.matrixWorld),this.intersectsSphere(wl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(El.x=r.normal.x>0?e.max.x:e.min.x,El.y=r.normal.y>0?e.max.y:e.min.y,El.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(El)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tu=new yi,nu=class e{constructor(){this.coordinateSystem=rr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];tu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new eu),n[e].setFromProjectionMatrix(tu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new eu),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ru=class extends cc{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new no(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},iu=new yi,au=new pc,ou=new ys,su=new G,cu=class extends xa{constructor(e=new nc,t=new ru){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ou.copy(n.boundingSphere),ou.applyMatrix4(r),ou.radius+=i,e.ray.intersectsSphere(ou)===!1)return;iu.copy(r).invert(),au.copy(e.ray).applyMatrix4(iu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);su.fromBufferAttribute(l,n),lu(su,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)su.fromBufferAttribute(l,a),lu(su,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function lu(e,t,n,r,i,a,o){let s=au.distanceSqToPoint(e);if(s<n){let n=new G;au.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var uu=class extends mi{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=L,this.minFilter=L,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new ui(Object.assign({},e.image)),this}},du=class extends mi{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fu=class extends mi{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pu=class extends mi{constructor(e,t,n=ge,r,i,a,o=L,s=L,c,l=et,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ui(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mu=class extends pu{constructor(e,t=ge,n=301,r,i,a=L,o=L,s,c=et){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},hu=class extends mi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gu=class e extends nc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new hs(c,3)),this.setAttribute(`normal`,new hs(l,3)),this.setAttribute(`uv`,new hs(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_u=class e extends nc{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new hs(a,3)),this.setAttribute(`normal`,new hs(o,3)),this.setAttribute(`uv`,new hs(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}};function vu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=yu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=Eu(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return xu(a,o,n,s,c,l,0),o}function yu(e,t,n,r,i){let a;if(i===Cd(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=bd(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=bd(i/r|0,e[i],e[i+1],a);return a&&fd(a,a.next)&&(xd(a),a=a.next),a}function bu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(fd(n,n.next)||dd(n.prev,n,n.next)===0)){if(xd(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function xu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&id(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Cu(e,r,i,a):Su(e))t.push(c.i,e.i,l.i),xd(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=wu(bu(e),t),xu(e,t,n,r,i,a,2)):o===2&&Tu(e,t,n,r,i,a):xu(bu(e),t,n,r,i,a,1);break}}}function Su(e){let t=e.prev,n=e,r=e.next;if(dd(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&ld(i,s,a,c,o,l,m.x,m.y)&&dd(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Cu(e,t,n,r){let i=e.prev,a=e,o=e.next;if(dd(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=od(p,m,t,n,r),v=od(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ld(s,u,c,d,l,f,y.x,y.y)&&dd(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ld(s,u,c,d,l,f,b.x,b.y)&&dd(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ld(s,u,c,d,l,f,y.x,y.y)&&dd(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ld(s,u,c,d,l,f,b.x,b.y)&&dd(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function wu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!fd(r,i)&&pd(r,n,n.next,i)&&_d(r,i)&&_d(i,r)&&(t.push(r.i,n.i,i.i),xd(n),xd(n.next),n=e=i),n=n.next}while(n!==e);return bu(n)}function Tu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ud(o,e)){let s=yd(o,e);o=bu(o,o.next),s=bu(s,s.next),xu(o,t,n,r,i,a,0),xu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Eu(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=yu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(sd(o))}i.sort(ed);for(let e=0;e<i.length;e++)n=td(i[e],n);return n}function ed(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function td(e,t){let n=nd(e,t);if(!n)return t;let r=yd(n,e);return bu(r,r.next),bu(n,n.next)}function nd(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(fd(e,n))return n;do{if(fd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&cd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);_d(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&rd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function rd(e,t){return dd(e.prev,e,t.prev)<0&&dd(t.next,e,e.next)<0}function id(e,t,n,r){let i=e;do i.z===0&&(i.z=od(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,ad(i)}function ad(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function od(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function sd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function cd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ld(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&cd(e,t,n,r,i,a,o,s)}function ud(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!gd(e,t)&&(_d(e,t)&&_d(t,e)&&vd(e,t)&&(dd(e.prev,e,t.prev)||dd(e,t.prev,t))||fd(e,t)&&dd(e.prev,e,e.next)>0&&dd(t.prev,t,t.next)>0)}function dd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function fd(e,t){return e.x===t.x&&e.y===t.y}function pd(e,t,n,r){let i=hd(dd(e,t,n)),a=hd(dd(e,t,r)),o=hd(dd(n,r,e)),s=hd(dd(n,r,t));return!!(i!==a&&o!==s||i===0&&md(e,n,t)||a===0&&md(e,r,t)||o===0&&md(n,e,r)||s===0&&md(n,t,r))}function md(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function hd(e){return e>0?1:e<0?-1:0}function gd(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&pd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function _d(e,t){return dd(e.prev,e,e.next)<0?dd(e,t,e.next)>=0&&dd(e,e.prev,t)>=0:dd(e,t,e.prev)<0||dd(e,e.next,t)<0}function vd(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function yd(e,t){let n=Sd(e.i,e.x,e.y),r=Sd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function bd(e,t,n,r){let i=Sd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function xd(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Sd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cd(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var wd=class{static triangulate(e,t,n=2){return vu(e,t,n)}},Td=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Ed(e),ef(n,e);let a=e.length;t.forEach(Ed);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ef(n,t[e]);let o=wd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Ed(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ef(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var tf=class e extends nc{constructor(e=[new W(0,-.5),new W(.5,0),new W(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=U(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new G,d=new W,f=new G,p=new G,m=new G,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new hs(a,3)),this.setAttribute(`uv`,new hs(o,2)),this.setAttribute(`normal`,new hs(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},nf=class e extends nc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new hs(p,3)),this.setAttribute(`normal`,new hs(m,3)),this.setAttribute(`uv`,new hs(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},rf=class e extends nc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new hs(p,3)),this.setAttribute(`normal`,new hs(m,3)),this.setAttribute(`uv`,new hs(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function af(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(sf(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(sf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function of(e){let t={};for(let n=0;n<e.length;n++){let r=af(e[n]);for(let e in r)t[e]=r[e]}return t}function sf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function cf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function lf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ii.workingColorSpace}var uf={clone:af,merge:of},df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pf=class extends cc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=df,this.fragmentShader=ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=af(e.uniforms),this.uniformsGroups=cf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new no().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new yi().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},mf=class extends pf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},hf=class extends cc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=xn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gf=class extends cc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _f(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function vf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var yf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},bf=class extends yf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vn,endingEnd:vn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case yn:i=e,o=2*t-n;break;case bn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case yn:a=e,s=2*n-t;break;case bn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},xf=class extends yf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Sf=class extends yf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Cf=class extends yf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ef(n,t,g,y,r);i[p]=wf(x,o,_,b,m)}return i}};function wf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Tf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ef(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=wf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Tf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ep=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=_f(t,this.TimeBufferType),this.values=_f(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_f(e.times,Array),values:_f(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),vf(e.settings)&&(n.settings={inTangents:_f(e.settings.inTangents,Array),outTangents:_f(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mn:t=this.InterpolantFactoryMethodDiscrete;break;case hn:t=this.InterpolantFactoryMethodLinear;break;case gn:t=this.InterpolantFactoryMethodSmooth;break;case _n:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mn;case this.InterpolantFactoryMethodLinear:return hn;case this.InterpolantFactoryMethodSmooth:return gn;case this.InterpolantFactoryMethodBezier:return _n}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;vf(this.settings)&&(tp(this.settings.inTangents,e),tp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;vf(this.settings)&&(np(this.settings.inTangents,e),np(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ar(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===gn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,vf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function tp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function np(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ep.prototype.ValueTypeName=``,ep.prototype.TimeBufferType=Float32Array,ep.prototype.ValueBufferType=Float32Array,ep.prototype.DefaultInterpolation=hn;var rp=class extends ep{constructor(e,t,n){super(e,t,n)}};rp.prototype.ValueTypeName=`bool`,rp.prototype.ValueBufferType=Array,rp.prototype.DefaultInterpolation=mn,rp.prototype.InterpolantFactoryMethodLinear=void 0,rp.prototype.InterpolantFactoryMethodSmooth=void 0;var ip=class extends ep{constructor(e,t,n,r){super(e,t,n,r)}};ip.prototype.ValueTypeName=`color`;var ap=class extends ep{constructor(e,t,n,r){super(e,t,n,r)}};ap.prototype.ValueTypeName=`number`;var op=class extends yf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Tr.slerpFlat(i,0,a,c-o,a,c,s);return i}},sp=class extends ep{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new op(this.times,this.values,this.getValueSize(),e)}};sp.prototype.ValueTypeName=`quaternion`,sp.prototype.InterpolantFactoryMethodSmooth=void 0;var cp=class extends ep{constructor(e,t,n){super(e,t,n)}};cp.prototype.ValueTypeName=`string`,cp.prototype.ValueBufferType=Array,cp.prototype.DefaultInterpolation=mn,cp.prototype.InterpolantFactoryMethodLinear=void 0,cp.prototype.InterpolantFactoryMethodSmooth=void 0;var lp=class extends ep{constructor(e,t,n,r){super(e,t,n,r)}};lp.prototype.ValueTypeName=`vector`;var up=new G,dp=new Tr,fp=new G,pp=class extends xa{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new yi,this.projectionMatrix=new yi,this.projectionMatrixInverse=new yi,this.coordinateSystem=rr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(up,dp,fp),fp.x===1&&fp.y===1&&fp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(up,dp,fp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(up,dp,fp),fp.x===1&&fp.y===1&&fp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(up,dp,fp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},mp=new G,hp=new W,gp=new W,_p=class extends pp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mp.x,mp.y).multiplyScalar(-e/mp.z),mp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mp.x,mp.y).multiplyScalar(-e/mp.z)}getViewSize(e,t){return this.getViewBounds(e,hp,gp),t.subVectors(gp,hp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vp=class extends pp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yp=class extends nc{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},bp=-90,xp=1,Sp=class extends xa{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _p(bp,xp,e,t);r.layers=this.layers,this.add(r);let i=new _p(bp,xp,e,t);i.layers=this.layers,this.add(i);let a=new _p(bp,xp,e,t);a.layers=this.layers,this.add(a);let o=new _p(bp,xp,e,t);o.layers=this.layers,this.add(o);let s=new _p(bp,xp,e,t);s.layers=this.layers,this.add(s);let c=new _p(bp,xp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Cp=class extends _p{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},wp=RegExp(`[\\[\\]\\.:\\/]`,`g`),Tp=`[^\\[\\]\\.:\\/]`,Ep=`((?:WC+[\\/:])*)`.replace(`WC`,Tp),em=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Tp),tm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Tp),nm=RegExp(`^`+Ep+`([^\\[\\]:\\/]+)?`+em+tm+`$`),rm=[`material`,`materials`,`bones`,`map`],im=[`__proto__`,`constructor`,`prototype`],am=class{constructor(e,t,n){let r=n||om.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},om=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(wp,``)}static parseTrackName(e){let t=nm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);rm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(im.includes(r)||im.includes(n.objectIndex)||im.includes(i)||im.includes(a)){H(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){H(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};om.Composite=am,om.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},om.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},om.prototype.GetterByBindingType=[om.prototype._getValue_direct,om.prototype._getValue_array,om.prototype._getValue_arrayElement,om.prototype._getValue_toArray],om.prototype.SetterByBindingTypeAndVersioning=[[om.prototype._setValue_direct,om.prototype._setValue_direct_setNeedsUpdate,om.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[om.prototype._setValue_array,om.prototype._setValue_array_setNeedsUpdate,om.prototype._setValue_array_setMatrixWorldNeedsUpdate],[om.prototype._setValue_arrayElement,om.prototype._setValue_arrayElement_setNeedsUpdate,om.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[om.prototype._setValue_fromArray,om.prototype._setValue_fromArray_setNeedsUpdate,om.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var sm=new W,cm=class{constructor(e=new W(1/0,1/0),t=new W(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=sm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sm).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},lm=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function um(e){Math.abs(e)>65504&&V(`DataUtils.toHalfFloat(): Value out of range.`),e=U(e,-65504,65504),lm.floatView[0]=e;let t=lm.uint32View[0],n=t>>23&511;return lm.baseTable[n]+((t&8388607)>>lm.shiftTable[n])}function dm(e){let t=e>>10;return lm.uint32View[0]=lm.mantissaTable[lm.offsetTable[t]+(e&1023)]+lm.exponentTable[t],lm.floatView[0]}var fm=class{static toHalfFloat(e){return um(e)}static fromHalfFloat(e){return dm(e)}};function pm(e,t,n,r){let i=mm(r);switch(n){case we:return e*t;case R:case nt:return e*t/i.components*i.byteLength;case rt:case it:return e*t*2/i.components*i.byteLength;case Te:return e*t*3/i.components*i.byteLength;case Ee:case at:return e*t*4/i.components*i.byteLength;case ot:case st:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case z:case ct:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case lt:case dt:return Math.max(e,16)*Math.max(t,8)/4;case B:case ut:return Math.max(e,8)*Math.max(t,8)/2;case ft:case pt:case ht:case gt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case mt:case _t:case vt:case yt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case xt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case St:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ct:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case wt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Tt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Et:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case en:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case tn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case nn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case rn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case an:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case on:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case sn:case cn:case ln:return Math.ceil(e/4)*Math.ceil(t/4)*16;case un:case dn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case fn:case pn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function mm(e){switch(e){case de:case fe:return{byteLength:1,components:1};case me:case pe:case ve:return{byteLength:2,components:1};case ye:case be:return{byteLength:2,components:4};case ge:case he:case _e:return{byteLength:4,components:1};case Se:case Ce:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function hm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gm(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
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
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`},_m=class extends gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new du(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gu(5,5,5),i=new pf({name:`CubemapFromEquirect`,uniforms:af(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new al(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ce),new Sp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},vm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Sp(1,10,null),this._boxMesh=new al(new gu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ym(e,t,n){return new _m(e,{minFilter:ue,generateMipmaps:t,type:ve,colorSpace:Cn,depthBuffer:n})}function bm(e,t,n){return new pf({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function xm(e){return bm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Sm(e){return bm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Cm=256,wm=256,Tm=512,Em=class{constructor(e){this._cubeMapGenerator=new vm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(xr(6/i),16),Cm),o=Math.min(2*a,wm),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ym(a,!1,!1),n.texture.minFilter=ce);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=eh());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(xr(n),wm),Tm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ym(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function eh(){return bm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Y={common:{diffuse:{value:new no(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new no(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new no(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new no(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},th={basic:{uniforms:of([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:of([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new no(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:of([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new no(0)},specular:{value:new no(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:of([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new no(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:of([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new no(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:of([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:of([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:of([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:of([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:of([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:of([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:of([Y.common,Y.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:of([Y.lights,Y.fog,{color:{value:new no(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};th.physical={uniforms:of([th.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new no(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new no(0)},specularColor:{value:new no(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var nh={r:0,b:0,g:0},rh=new yi,ih=new K;ih.set(-1,0,0,0,1,0,0,0,1);function ah(e,t,n,r,i,a){let o=new no(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Em(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(nh,lf(e)),n.buffers.color.setClear(nh.r,nh.g,nh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new al(new gu(1,1,1),new pf({name:`BackgroundCubeMaterial`,uniforms:af(th.backgroundCube.uniforms),vertexShader:th.backgroundCube.vertexShader,fragmentShader:th.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ih),l.material.toneMapped=ii.getTransfer(i.colorSpace)!==Tn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new al(new nf(2,2),new pf({name:`BackgroundMaterial`,uniforms:af(th.background.uniforms),vertexShader:th.background.vertexShader,fragmentShader:th.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ii.getTransfer(i.colorSpace)!==Tn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function oh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function sh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ch(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function lh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new oc,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var uh=256,dh=3,fh=20,ph=256,mh=16,hh=3,gh=new G,_h=new no,vh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=gh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(_h));let h=new Sp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(uh,xr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?uh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ym(e,!1,!1),n=Math.log2(e)-dh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ym(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yh(),this._integrationMaterial=bh());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/mh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-hh)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ph*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xh());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function yh(){return bm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ph}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function bh(){return bm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function xh(){return bm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fh}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Sh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new _m(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new vh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new vh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Ch(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&dr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function wh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ms:ps)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Th(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Eh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function eg(e,t,n){let r=new WeakMap,i=new q;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new _i(h,p,m,u);g.type=_e,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new W(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function tg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ng={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function rg(e,t,n,r,i,a){let o=new gi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new nc;u.setAttribute(`position`,new hs([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new hs([0,2,0,0,2,0],2));let d=new mf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new al(u,d),p=new vp(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new gi(t,n,{type:ve,depthBuffer:!1,stencilBuffer:!1}),c=new gi(t,n,{type:ve,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new pu(t,n),a===!0&&(l.format=tt,l.type=xe)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ii.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ng[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var ig=new mi,ag=new pu(1,1),og=new mu(1),sg=new _i,cg=new vi,lg=new du,ug=[],dg=[],fg=new Float32Array(16),pg=new Float32Array(9),mg=new Float32Array(4);function hg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ug[i];if(a===void 0&&(a=new Float32Array(i),ug[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function gg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _g(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function vg(e,t){let n=dg[t];n===void 0&&(n=new Int32Array(t),dg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function yg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function bg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gg(n,t))return;e.uniform2fv(this.addr,t),_g(n,t)}}function xg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(gg(n,t))return;e.uniform3fv(this.addr,t),_g(n,t)}}function Sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gg(n,t))return;e.uniform4fv(this.addr,t),_g(n,t)}}function Cg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_g(n,t)}else{if(gg(n,r))return;mg.set(r),e.uniformMatrix2fv(this.addr,!1,mg),_g(n,r)}}function wg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_g(n,t)}else{if(gg(n,r))return;pg.set(r),e.uniformMatrix3fv(this.addr,!1,pg),_g(n,r)}}function Tg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_g(n,t)}else{if(gg(n,r))return;fg.set(r),e.uniformMatrix4fv(this.addr,!1,fg),_g(n,r)}}function Eg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function e_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gg(n,t))return;e.uniform2iv(this.addr,t),_g(n,t)}}function t_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gg(n,t))return;e.uniform3iv(this.addr,t),_g(n,t)}}function n_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gg(n,t))return;e.uniform4iv(this.addr,t),_g(n,t)}}function r_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function i_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gg(n,t))return;e.uniform2uiv(this.addr,t),_g(n,t)}}function a_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gg(n,t))return;e.uniform3uiv(this.addr,t),_g(n,t)}}function o_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gg(n,t))return;e.uniform4uiv(this.addr,t),_g(n,t)}}function s_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function c_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?s_(ag):ig,n.setTexture2D(t||a,i)}function l_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||cg,i)}function u_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?s_(og):lg,n.setTextureCube(t||a,i)}function d_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||sg,i)}function f_(e){switch(e){case 5126:return yg;case 35664:return bg;case 35665:return xg;case 35666:return Sg;case 35674:return Cg;case 35675:return wg;case 35676:return Tg;case 5124:case 35670:return Eg;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return r_;case 36294:return i_;case 36295:return a_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return d_}}function p_(e,t){e.uniform1fv(this.addr,t)}function m_(e,t){let n=hg(t,this.size,2);e.uniform2fv(this.addr,n)}function h_(e,t){let n=hg(t,this.size,3);e.uniform3fv(this.addr,n)}function g_(e,t){let n=hg(t,this.size,4);e.uniform4fv(this.addr,n)}function __(e,t){let n=hg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function v_(e,t){let n=hg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function y_(e,t){let n=hg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function b_(e,t){e.uniform1iv(this.addr,t)}function x_(e,t){e.uniform2iv(this.addr,t)}function S_(e,t){e.uniform3iv(this.addr,t)}function C_(e,t){e.uniform4iv(this.addr,t)}function w_(e,t){e.uniform1uiv(this.addr,t)}function T_(e,t){e.uniform2uiv(this.addr,t)}function E_(e,t){e.uniform3uiv(this.addr,t)}function e1(e,t){e.uniform4uiv(this.addr,t)}function t1(e,t,n){let r=this.cache,i=t.length,a=vg(n,i),o;gg(r,a)||(e.uniform1iv(this.addr,a),_g(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?s_(ag):ig;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function n1(e,t,n){let r=this.cache,i=t.length,a=vg(n,i);gg(r,a)||(e.uniform1iv(this.addr,a),_g(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||cg,a[e])}function r1(e,t,n){let r=this.cache,i=t.length,a=vg(n,i),o;gg(r,a)||(e.uniform1iv(this.addr,a),_g(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?s_(og):lg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function i1(e,t,n){let r=this.cache,i=t.length,a=vg(n,i);gg(r,a)||(e.uniform1iv(this.addr,a),_g(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||sg,a[e])}function a1(e){switch(e){case 5126:return p_;case 35664:return m_;case 35665:return h_;case 35666:return g_;case 35674:return __;case 35675:return v_;case 35676:return y_;case 5124:case 35670:return b_;case 35667:case 35671:return x_;case 35668:case 35672:return S_;case 35669:case 35673:return C_;case 5125:return w_;case 36294:return T_;case 36295:return E_;case 36296:return e1;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return n1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return i1}}var o1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=f_(t.type)}},s1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a1(t.type)}},c1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},l1=/(\w+)(\])?(\[|\.)?/g;function u1(e,t){e.seq.push(t),e.map[t.id]=t}function d1(e,t,n){let r=e.name,i=r.length;for(l1.lastIndex=0;;){let a=l1.exec(r),o=l1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){u1(n,l===void 0?new o1(s,e,t):new s1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new c1(s),u1(n,e)),n=e}}}var f1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);d1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function p1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var m1=37297,h1=0;function g1(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var _1=new K;function v1(e){ii._getMatrix(_1,ii.workingColorSpace,e);let t=`mat3( ${_1.elements.map(e=>e.toFixed(4))} )`;switch(ii.getTransfer(e)){case wn:return[t,`LinearTransferOETF`];case Tn:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function y1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+g1(e.getShaderSource(t),r)}return i}var b1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},x1=new G;function S1(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function C1(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function w1(e){return e!==``}function T1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function E1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e0=/^[ \t]*#include +<([\w\d./]+)>/gm;function t0(e){return e.replace(e0,n0)}function n0(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return t0(n)}var r0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i0(e){return e.replace(r0,a0)}function a0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function o0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var s0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},c0={302:`ENVMAP_MODE_REFRACTION`},l0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function u0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return s0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:c0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:l0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(w1).join(`
`),p=S1(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w1).join(`
`)).length>0&&(g+=`
`)):(h=[o0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(w1).join(`
`),g=[o0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=b1[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,function(e,t){let n=v1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ii.getLuminanceCoefficients(x1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${x1.x.toFixed(4)}, ${x1.y.toFixed(4)}, ${x1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(w1).join(`
`)),o=t0(o),o=T1(o,n),o=E1(o,n),s=t0(s),s=T1(s,n),s=E1(s,n),o=i0(o),s=i0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=p1(i,i.VERTEX_SHADER,v),x=p1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=y1(i,b,`vertex`),n=y1(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new f1(i,m),w=C1(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,m1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=h1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var d0=0,f0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new p0(e),t.set(e,n)),n}},p0=class{constructor(e){this.id=d0++,this.code=e,this.usedTimes=0}};function m0(e,t,n,r,i,a){let o=new ra,s=new f0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=th[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,F=!!i.matcap,I=!!x,te=I&&x.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,L=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,R=ge&&!!i.transmissionMap,nt=ge&&!!i.thicknessMap,rt=!!i.gradientMap,it=!!i.alphaMap,at=i.alphaTest>0,ot=!!i.alphaHash,st=!!i.extensions,z=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(z=e.toneMapping);let ct=te?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,B={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ii.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:F,envMap:I,envMapMode:I&&x.mapping,envMapPMREM:te,envMapMaxLod:te?ct.length-1:null,envMapSize:te?ct[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:L,emissiveMap:oe,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:ge,transmissionMap:R,thicknessMap:nt,gradientMap:rt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:it,alphaTest:at,alphaHash:ot,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:L&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:R&&p(i.transmissionMap.channel),thicknessMapUv:nt&&p(i.thicknessMap.channel),alphaMapUv:it&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||it),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:z,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&ii.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&ii.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return B.vertexUv1s=c.has(1),B.vertexUv2s=c.has(2),B.vertexUv3s=c.has(3),c.clear(),B},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=th[t];n=uf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new u0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function h0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function g0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||g0),r.length>1&&r.sort(t||_0),i.length>1&&i.sort(t||_0)}}}function y0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new v0,e.set(t,[i])):n>=r.length?(i=new v0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function b0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new no};break;case`SpotLight`:n={position:new G,direction:new G,color:new no,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new no,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new no,groundColor:new no};break;case`RectAreaLight`:n={color:new no,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function x0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var S0=0;function C0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function w0(e){let t=new b0,n=x0(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new yi,o=new yi;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(C0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=S0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function T0(e){let t=new w0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function E0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new T0(e),t.set(n,[a])):r>=i.length?(a=new T0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,nv=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],rv=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],iv=new yi,av=new G,ov=new G;function sv(e,t,n){let r=new eu,i=new W,a=new W,o=new q,s=new hf,c=new gf,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new pf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:ev,fragmentShader:tv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new nc;m.setAttribute(`position`,new fs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new al(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new gi(i.x,i.y,{format:rt,type:ve,minFilter:ce,magFilter:ce,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new pu(i.x,i.y,_e),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=et,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=L,d.map.depthTexture.magFilter=L}else l.isPointLight?(d.map=new _m(i.x),d.map.depthTexture=new mu(i.x,ge)):(d.map=new gi(i.x,i.y),d.map.depthTexture=new pu(i.x,i.y,ge)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=et,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ce,d.map.depthTexture.magFilter=ce):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=L,d.map.depthTexture.magFilter=L);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),av.setFromMatrixPosition(l.matrixWorld),e.position.copy(av),ov.copy(e.position),ov.add(nv[t]),e.up.copy(rv[t]),e.lookAt(ov),e.updateMatrixWorld(),n.makeTranslation(-av.x,-av.y,-av.z),iv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(iv,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new gi(i.x,i.y,{format:rt,type:ve}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function cv(e,t){let n=new function(){let t=!1,n=new q,r=null,i=new q(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=pr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new no(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),I=new q().fromArray(ee),te=new q().fromArray(F);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),ie(e.CULL_FACE),se(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ae(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let L={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};L[103]=e.MIN,L[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ae(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(L[n],L[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?ae(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ae(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:ae,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ae(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))},viewport:function(t){te.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),te.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new no(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,I.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function lv(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new W,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):or(`canvas`)}function v(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?wn:ii.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ee(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function F(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function I(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let te={[re]:e.REPEAT,[ie]:e.CLAMP_TO_EDGE,[ae]:e.MIRRORED_REPEAT},ne={[L]:e.NEAREST,[oe]:e.NEAREST_MIPMAP_NEAREST,[se]:e.NEAREST_MIPMAP_LINEAR,[ce]:e.LINEAR,[le]:e.LINEAR_MIPMAP_NEAREST,[ue]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&dr(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=L,s=s!==1003&&s!==1006&&a.mipmaps.length>0?oe:L),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ee(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ge(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=pe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ii.getPrimaries(ii.workingColorSpace),r=o.colorSpace===``?null:ii.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=Te(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);fe(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===tt,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&he(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=pm(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=pm(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=Ee(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=Ee(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,o,s){if(o.image.length!==6)return;let c=pe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ii.getPrimaries(ii.workingColorSpace),r=o.colorSpace===``?null:ii.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Te(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(fe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===tt,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Ee(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ve(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),we(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Ce(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;we(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);we(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?I(i.depthTexture,0):F(i.depthTexture,0);let u=c.__webglTexture,d=Ce(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)we(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)we(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)be(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?be(i.__webglFramebuffer[0],t,0):be(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ye(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ye(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Se=[];function Ce(e){return Math.min(i.maxSamples,e.samples)}function we(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ii.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=F,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=I,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ve(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&xe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&we(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ve(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ve(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),fe(c,a),ve(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ve(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ve(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&xe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(we(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Se.length=0,Se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Se.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=we,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function uv(e,t){return{convert:function(n,r=``){let i,a=ii.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fv=`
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

}`,pv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pf({vertexShader:dv,fragmentShader:fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new al(new nf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mv=class extends mr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new pv,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new W,C=null,w=null,T=new _p;T.viewport=new q;let E=new _p;E.viewport=new q;let D=[T,E],O=new Cp,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new wa,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new wa,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new wa,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?tt:et,a=_.stencil?xe:ge);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new gi(d.textureWidth,d.textureHeight,{format:Ee,type:de,depthTexture:new pu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new gi(f.framebufferWidth,f.framebufferHeight,{format:Ee,type:de,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ee(e,O,i)};function ee(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=_r*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let F=null,I=new hm;I.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new _p,o.layers.enable(n),o.viewport=new q,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new hu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},hv=new yi,gv=new K;gv.set(-1,0,0,0,1,0,0,0,1);function _v(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(hv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(gv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,lf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function vv(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bv=null;function xv(){return bv===null&&(bv=new yl(yv,16,16,rt,ve),bv.name=`DFG_LUT`,bv.minFilter=ce,bv.magFilter=ce,bv.wrapS=ie,bv.wrapT=ie,bv.generateMipmaps=!1,bv.needsUpdate=!0),bv}var Sv=class{constructor(e={}){let{canvas:t=sr(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=de}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([at,it,nt]),g=new Set([de,ge,me,xe,ye,be]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Sn;let j=0,M=0,N=null,P=-1,ee=null,F=new q,I=new q,te=null,ne=new no(0),re=0,ie=t.width,ae=t.height,L=1,oe=null,se=null,ce=new q(0,0,ie,ae),le=new q(0,0,ie,ae),fe=!1,pe=new eu,he=new nu,_e=!1,Se=!1,Ce=new yi,we=new G,Te=new q,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function tt(){return N===null?L:1}let R=n;function rt(e,n){return t.getContext(e,n)}let ot,st,z,ct,B,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,nn,!1),t.addEventListener(`webglcontextrestored`,rn,!1),t.addEventListener(`webglcontextcreationerror`,an,!1),R===null){let t=`webgl2`;if((R=rt(t,e))===null)throw rt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}en()}catch(e){throw t.removeEventListener(`webglcontextlost`,nn,!1),t.removeEventListener(`webglcontextrestored`,rn,!1),t.removeEventListener(`webglcontextcreationerror`,an,!1),H(`WebGLRenderer: `+e.message),e}function en(){ot=new Ch(R),ot.init(),wt=new uv(R,ot),st=new ch(R,ot,e,wt),z=new cv(R,ot),st.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),ct=new Eh(R),B=new h0,lt=new lv(R,ot,z,B,st,wt,ct),ut=new Sh(T),dt=new gm(R),Tt=new oh(R,dt),ft=new wh(R,dt,ct,Tt),pt=new tg(R,ft,dt,Tt,ct),xt=new eg(R,st,lt),vt=new lh(B),mt=new m0(T,ut,ot,st,Tt,vt),ht=new _v(T,B),gt=new y0,_t=new E0(ot),bt=new ah(T,ut,z,pt,p,s),yt=new sv(T,pt,st),Et=new vv(R,ct,st,z),St=new sh(R,ot,ct),Ct=new Th(R,ot,ct),ct.programs=mt.programs,T.capabilities=st,T.extensions=ot,T.properties=B,T.renderLists=gt,T.shadowMap=yt,T.state=z,T.info=ct}m!==1009&&(w=new rg(m,t.width,t.height,o,r,i));let tn=new mv(T,R);this.xr=tn,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&e!==L&&(L=e,this.setSize(ie,ae,!1))},this.getSize=function(e){return e.set(ie,ae)},this.setSize=function(e,n,r=!0){tn.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(ie=e,ae=n,t.width=Math.floor(e*L),t.height=Math.floor(n*L),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ie*L,ae*L).floor()},this.setDrawingBufferSize=function(e,n,r){ie=e,ae=n,L=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(ce)},this.setViewport=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),z.viewport(F.copy(ce).multiplyScalar(tt()).round())},this.getScissor=function(e){return e.copy(le)},this.setScissor=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),z.scissor(I.copy(le).multiplyScalar(tt()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){z.setScissorTest(fe=e)},this.setOpaqueSort=function(e){oe=e},this.setTransparentSort=function(e){se=e},this.getClearColor=function(e){return e.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=bt.getClearColor(),r=bt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,nn,!1),t.removeEventListener(`webglcontextrestored`,rn,!1),t.removeEventListener(`webglcontextcreationerror`,an,!1),w!==null&&w.dispose(),bt.dispose(),gt.dispose(),_t.dispose(),lt.dispose(),B.dispose(),ut.dispose(),pt.dispose(),ft.dispose(),Tt.dispose(),Et.dispose(),mt.dispose(),tn.dispose(),tn.removeEventListener(`sessionstart`,ln),tn.removeEventListener(`sessionend`,un),dn.stop()};function nn(e){e.preventDefault(),lr(`WebGLRenderer: Context Lost.`),E=!0}function rn(){lr(`WebGLRenderer: Context Restored.`),E=!1;let e=ct.autoReset,t=yt.enabled,n=yt.autoUpdate,r=yt.needsUpdate,i=yt.type;en(),ct.autoReset=e,yt.enabled=t,yt.autoUpdate=n,yt.needsUpdate=r,yt.type=i}function an(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function on(e){let t=e.target;t.removeEventListener(`dispose`,on),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){mt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&mt.releaseShaderCache(e)})(e),B.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ee);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Cn(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ft.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Tt.setup(i,r,s,n,c);let h,g=St;if(c!==null&&(h=dt.get(c),(g=Ct).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*tt()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*tt()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(ot.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?dt.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function sn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&vt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,vn(e,t,r),e.side=0,e.needsUpdate=!0,vn(e,t,r),e.side=2):vn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=_t.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),Se=this.localClippingEnabled,(_e=vt.init(this.clippingPlanes,Se))===!0&&vt.setGlobalState(this.clippingPlanes,t),D!==null&&yt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];sn(o,n,t,e),r.add(o)}else sn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ot.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let cn=null;function ln(){dn.stop()}function un(){dn.start()}let dn=new hm;dn.setAnimationLoop(function(e){cn&&cn(e)}),typeof self<`u`&&dn.setContext(self),this.setAnimationLoop=function(e){cn=e,tn.setAnimationLoop(e),e===null?dn.stop():dn.start()},tn.addEventListener(`sessionstart`,ln),tn.addEventListener(`sessionend`,un),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=tn.enabled===!0&&tn.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),tn.enabled===!0&&tn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(tn.cameraAutoUpdate===!0&&tn.updateCamera(t),t=tn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=_t.get(e,C.length),x.init(t),x.state.textureUnits=lt.getTextureUnits(),C.push(x),Ce.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?he.setFromArrayCamera(t):pe.setFromProjectionMatrix(Ce,rr,t.reversedDepth),Se=this.localClippingEnabled,_e=vt.init(this.clippingPlanes,Se),b=gt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,tn.enabled===!0&&tn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&fn(e,t,-1/0,T.sortObjects)}fn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(oe,se),(et=tn.enabled===!1||tn.isPresenting===!1||tn.hasDepthSensing()===!1)&&bt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&vt.beginShadows();let i=x.state.shadowsArray;if(yt.render(i,e,t),_e===!0&&vt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)mn(n,r,e,i[t]);et&&bt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];pn(b,e,n,n.viewport)}}else r.length>0&&mn(n,r,e,t),et&&bt.render(e),pn(b,e,t)}N!==null&&M===0&&(lt.updateMultisampleRenderTarget(N),lt.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Tt.resetDefaultState(),P=-1,ee=null,C.pop(),C.length>0?(x=C[C.length-1],lt.setTextureUnits(x.state.textureUnits),_e===!0&&vt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function fn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?he:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Te.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ce);let i=pt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Te.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?he:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=pt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Te.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Te.copy(e.boundingSphere.center)),Te.applyMatrix4(e.matrixWorld).applyMatrix4(Ce)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Te.z,s,t)}}else a.visible&&b.push(e,i,a,n,Te.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)fn(i[e],t,n,r)}function pn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&vt.setGlobalState(T.clippingPlanes,n),r&&z.viewport(F.copy(r)),i.length>0&&hn(i,t,n),a.length>0&&hn(a,t,n),o.length>0&&hn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function mn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ot.has(`EXT_color_buffer_half_float`)||ot.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new gi(1,1,{generateMipmaps:!0,type:e?ve:de,minFilter:ue,samples:Math.max(4,st.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ii.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||F;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ne),(re=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),et&&bt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&vt.setGlobalState(T.clippingPlanes,r),hn(e,n,r),lt.updateMultisampleRenderTarget(a),lt.updateRenderTargetMipmap(a),ot.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,gn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(lt.updateMultisampleRenderTarget(a),lt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ne,re),d!==void 0&&(r.viewport=d),T.toneMapping=u}function hn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&gn(o,t,n,s,l,c)}}function gn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function _n(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function vn(e,t,n){t.isScene!==!0&&(t=Ee);let r=B.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=mt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=mt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ut.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,on),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return xn(e,s),d}else s.uniforms=mt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=mt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=vt.uniform),xn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=_n(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function yn(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=vn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function bn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=f1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function xn(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Cn(e,t,n,r,i){t.isScene!==!0&&(t=Ee),lt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ii.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ut.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=x.state.lights;if(_e===!0&&(Se===!0||e!==ee)){let t=e===ee&&r.id===P;vt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==vt.numPlanes||v.numIntersection!==vt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===_n(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?yn(r,t,i,s,h):vn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||ee!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,we.setFromMatrixPosition(e.matrixWorld)),st.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,lt),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,lt),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,lt),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,lt)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,lt))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,lt),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,lt),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,lt));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&xt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=xv()),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&wn(j,k),a&&r.fog===!0&&ht.refreshFogUniforms(j,a),ht.refreshMaterialUniforms(j,r,L,ae,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}f1.upload(R,bn(v),j,lt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(f1.upload(R,bn(v),j,lt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Et.update(n,w),Et.bind(n,w)}}return w}function wn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),I.copy(e.scissor),te=e.scissorTest,z.viewport(F),z.scissor(I),z.setScissorTest(te),P=-1;return}if(o.__webglFramebuffer===void 0)lt.setupRenderTarget(e);else if(o.__hasExternalTextures)lt.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);lt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&lt.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),I.copy(e.scissor),te=e.scissorTest}else F.copy(ce).multiplyScalar(L).round(),I.copy(le).multiplyScalar(L).round(),te=fe;if(n!==0&&(r=O),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(F),z.scissor(I),z.setScissorTest(te),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}P=-1};function Tn(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=st.textureFormatReadable(e.format),t.__typeReadable=st.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=Tn(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,wt.convert(c),wt.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=Tn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,wt.convert(u),wt.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await fr(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;lt.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=wt.convert(t.format),_=wt.convert(t.type),v;t.isData3DTexture?(lt.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(lt.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(lt.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,k),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&lt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?lt.setTextureCube(e,0):e.isData3DTexture?lt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?lt.setTexture2DArray(e,0):lt.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,z.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return rr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ii._getDrawingBufferColorSpace(e),t.unpackColorSpace=ii._getUnpackColorSpace()}},Cv=65536,wv=new WeakMap,Tv=new W,Ev=e=>{wv.set(e,[])};function ey(e,t,n=Math.floor(Math.log2(Math.max(e,t)))+1){let r=new yl(null,e,t);return r.mipmaps=Array.from({length:n},()=>({data:new Uint8Array,width:e,height:t})),r.minFilter=ue,r.magFilter=ce,r.source.dataReady=!1,r.needsUpdate=!0,r.onUpdate=()=>{r.mipmaps=[]},r}function ty(e,t,n,r){let i={to:t,pieces:[...n],row:0,mips:!n.some(e=>e.level),done:r},a=wv.get(e);if(!a){let t=[i];for(;t.length;)ny(e,t);return()=>{}}return a.push(i),()=>{let e=a.indexOf(i);e>=0&&a.splice(e,1)}}function ny(e,t){let n=t[0],{to:r}=n,i=n.pieces[0],a=i.width*4,o=Math.min(i.height-n.row,Math.max(1,Math.floor(Cv/a))),s=n.row+o>=i.height,c=r.generateMipmaps;return e.initTexture(r),r.generateMipmaps=n.mips&&s&&n.pieces.length===1,e.copyTextureToTexture(new yl(typeof i.data==`function`?i.data(n.row,o):i.data.subarray(n.row*a,(n.row+o)*a),i.width,o),r,null,Tv.set(i.x??0,(i.y??0)+n.row),0,i.level??0),r.generateMipmaps=c,n.row+=o,s&&(n.row=0,n.pieces.shift()),n.pieces.length||(t.shift(),n.done?.()),o*a}var ry=0;async function iy(e,t=()=>!1,n=()=>!1){let r=e.getContext(),i=ry>8&&n()?ry:0;if(i&&(r.flush(),await new Promise(e=>setTimeout(e,i)),t()))return;let a=performance.now(),o=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0),s=performance.now()-a;ry=s>12?Math.min(400,(i+s)*1.6):ry*.9,r.flush();for(let e=0;o&&e<200&&!t()&&r.getSyncParameter(o,r.SYNC_STATUS)!==r.SIGNALED;e++)await new Promise(e=>setTimeout(e,6));r.deleteSync(o)}async function ay(e,t,n,r){let i=new Set,a=new io,o=new pp,s=new mc({visible:!1});for(let e of t)e.traverse(e=>{for(let t of Object.values(e.geometry?.attributes??{}))i.add(t)});let c=null,l=0,u=i.size;for(let t of i){if(c||(c=new nc,c.boundingSphere=new ys,l=0),c.setAttribute(`a${u--}`,t),(l+=t.array.byteLength)<4e5&&u)continue;let i=new al(c,s);if(i.frustumCulled=!1,a.clear(),a.add(i),e.render(a,o),c=null,await iy(e,n,r),n())return}}function oy(e,t){let n=t.image,r=n.getContext(`2d`),{width:i,height:a}=n,o=t.onUpdate;t.onUpdate=null,t.source.dataReady=!1,ty(e,t,[{data:(e,n)=>r.getImageData(0,t.flipY?a-e-n:e,i,n).data,width:i,height:a}],()=>{t.source.dataReady=!0,t.onUpdate=o,o?.(t)})}function sy(e,t){let n=wv.get(e);if(!n)return!1;for(let r=t;r>0&&n.length;)r-=ny(e,n);return n.length>0}var X=2.3,cy=.01,ly=.8,uy=e=>{let t=parseInt(e.slice(1),16);return new G((t>>16)/255,(t>>8&255)/255,(t&255)/255)},dy=e=>new G(e[0],e[1],e[2]),fy=()=>({pal:{value:Array.from({length:26},()=>new q(1,1,1,0))},dim:{value:Array.from({length:26},()=>new G(.7,.7,.9))},ink:{value:Array.from({length:26},()=>uy(c))},sun:{value:new G(0,1,0)},sunIn:{value:new G(0,1,0)},eyeIn:{value:new G(0,0,1)},skyIn:{value:new G(0,1,0)},warm:{value:new G(1,1,1)},rim:{value:new G(1,1,1)},haze:{value:new G(1,1,1)},gloom:{value:new G(.6,.6,.8)},murk:{value:new q(0,0,0,0)},glow:{value:.34},fat:{value:0},thin:{value:0},paper:{value:null},strip:{value:null},face:{value:null},sheet:{value:null},signs:{value:null},more:{value:Array.from({length:6},()=>new G(1,1,1))},faint:{value:Array.from({length:6},()=>new G(.7,.7,.9))},digits:{value:new q(-1,-1,0,0)},logo:{value:new q(-1,-1,0,0)},bend:{value:new W},tip:{value:new q},fold:{value:new q},worn:{value:new q},cover:{value:new W},badges:{value:0},named:{value:0},dirt:{value:0},lamps:{value:0},sunny:{value:1},square:{value:0},joint:{value:new Float32Array(432)},from:{value:Array.from({length:5},()=>new q(0,-9,0,0))},to:{value:Array.from({length:5},()=>new q(0,-9.1,0,0))},brim:{value:new q(0,0,0,0)},jaw:{value:0},wink:{value:0},shape:{value:new G},snout:{value:new G(1.537,1,0)},built:{value:new q},mane:{value:new q},calm:{value:0},lift:{value:new q},torso:{value:new yi},arms:{value:Array.from({length:6},()=>new G)},size:{value:new G(800,600,2)},least:{value:0}}),py={gold:{skin:[.835,.61,.52],hair:[.62,.52,.76],plain:.12,glow:.62,cloth:.12},day:{skin:[.885,.755,.765],hair:[.62,.64,.8],plain:.5,glow:.34,cloth:.2},blue:{skin:[.76,.62,.72],hair:[.56,.56,.84],plain:.4,glow:.58,cloth:.12},night:{skin:[.71,.585,.685],hair:[.54,.55,.82],plain:.4,glow:.64,cloth:.12}};function my(e,t){let n=dy(g[t].shade),r=py[t];if(e.stuff===`skin`)return dy(r.skin);if(e.stuff===`hair`)return dy(r.hair);let i=uy(e.colour);return n.lerp(new G(.8,.59,.5),Math.min(1,1.3*Math.max(0,Math.min(i.x,i.y)-i.z))),n.lerp(new G(.86,.88,1),.45*Math.max(0,1-3.2*Math.max(i.x,i.y,i.z))),e.stuff===`thing`?n.multiplyScalar(.94):n.lerp(new G(1,1,1),r.cloth)}function hy(e,t,n,r=[]){let i=new G(.975,1.09,1.34),a=new G(1.2,1.04,1.1),o=new G(.99,1.1,1.36),s=new G(.7,.74,.9),l=new G(1,1,1),u=n===`gold`,d=e=>{let t=uy(e.colour),r=my(e,n),c=Math.max(t.x,t.y,t.z,.004),d=Math.min(t.x,t.y,t.z);if(u){if(e.stuff===`skin`)t.multiply(i);else if(e.stuff===`hair`)t.multiply(s),r.divide(s);else{let e=l.clone().lerp(o,Math.min(1,Math.max(0,(d/c-.5)*3.2))*Math.min(1,Math.max(0,c*2.5-1))),n=Math.min(1,Math.max(0,((t.z-t.x)/c-.1)*2));a.z=1.1+.24*c,t.multiply(l.clone().lerp(a,n)).multiply(e),r.divide(e),r.z*=1-.22*n}}return[t,r]};t.forEach((t,n)=>{let[r,i]=d(t);e.pal.value[n].set(r.x,r.y,r.z,t.gloss??0),e.dim.value[n].copy(i),e.ink.value[n].copy(uy(t.stuff===`skin`?h(t.colour):c))}),r.forEach((t,n)=>{let[r,i]=d(t);e.more.value[n].copy(r),e.faint.value[n].copy(i)})}var gy=[0,0,0,0];function _y(e,t,n=1,r,i){let a=g[t],o=py[t];e.sun.value.copy(dy(a.sun)).negate().normalize(),e.warm.value.copy(dy(a.warm)).lerp(new G(1,1,1),o.plain),e.rim.value.copy(dy(a.rim)),e.glow.value=Math.min(1,o.glow*n),e.haze.value.copy(uy(a.haze)),e.murk.value.set(...i??gy),e.lamps.value=+(t===`night`||t===`blue`),r?e.gloom.value.set(...r):e.gloom.value.set(a.shade[0]/a.warm[0],a.shade[1]/a.warm[1],a.shade[2]/a.warm[2]).multiplyScalar(.86).lerp(dy(a.cast),.06)}var Z=e=>e.toFixed(5),vy=.42,yy=`uniform vec4 lift; uniform mat4 torso; uniform float fat, calm; uniform vec3 arms[6];
float ribs(vec2 q) { float y = q.x - 1.12, z = q.y + .008; return .1571 + fat + .180 * y - 1.37 * y * y - 11.87 * y * y * y + .0801 * z - .822 * y * z + (12.02 * y - 5.147) * z * z; }
/** How much of the crease between a hanging arm and the ribs is drawn as one line: all of it from the front and from behind. From the side one of the two lies clearly before the other, and the ink around everything draws it. */
float met(float h, vec2 e) { return smoothstep(-.82, -.93, h) * smoothstep(-.36, -.18, e.x) * smoothstep(.60, .48, e.x); }
`,by=`vec3 hangs(vec3 p, mat3 h, mat3 c) { float k = smoothstep(1.500, 1.385, p.y), l = 1. / dot(h[0], h[0]), side = clamp(dot(c[2], h[0]) * l, -.55, .55), tilt = clamp(dot(c[1], h[0]) * l, -.4, .4), lean = clamp(-c[2].y / length(c[2]) - .06, 0., .7); return k * vec3(1.15 * side * p.z - .07 * tilt, .030 * lean, -1.15 * side * p.x - .085 * lean); }`,xy=`
#ifdef USE_SKINNING
uniform vec4 joint[108];
#endif
attribute vec4 spot, nor, push, tag;
uniform float jaw, thin, square; uniform vec4 tip; uniform vec3 shape, eyeIn; uniform vec4 built; uniform vec4 mane;
/** Bent like a tube an arm has a round elbow. The bone stands out: a corner on the outer side, a little below the joint, and everything he wears there goes with it. */
vec3 boned(vec3 p) {
  float g = p.x < 0. ? -1. : 1., s = dot(vec2(p.x * g - .172, p.y - 1.285), vec2(.7655, -.6434)), t = (s - .264) / .026; p.z -= .013 * (g > 0. ? tip.x : tip.y) * step(.2, p.x * g) * smoothstep(.012, -.036, p.z + .008) / (1. + t * t * (1. + t * t));
  if (abs(tag.x - 2.) < .5 && p.x * g > .2) p.xy -= vec2(.7655 * g, -.6434) * .044 * (g > 0. ? tip.z : tip.w) * smoothstep(.1235, .1135, s); return p;
}
/** One head for everybody, pulled into shape: the jaw broad or narrow, the face long or short, the cheeks full or hollow. Nothing moves above the edge of the cap. Seen from below a real chin sinks into the line of the jaw, and the jaw becomes a wide sack. Nobody draws it like that: the cap and the brow are seen from below, but the front of the lower face comes down again, narrower than it is, so that the chin stays the lowest point of one line from ear to ear. When the head goes back further than about 26 degrees it comes down no more, or his face would be a long box: the far cheek runs inwards to the chin, and the chin is round. */
vec3 own(vec3 p) {
  // Ears are what people are known by: larger or smaller, and further from the head the larger they are. They grow from the place where they are fixed, in front of the middle.
  if (tag.y > 15.5 && tag.x < .5) { float g = sign(p.x), a = p.x * g; vec3 c = vec3(.0870, 1.5400, .0020), q = vec3(a, p.yz) - c; float back = smoothstep(.004, -.030, q.z); q.yz *= 1. + .14 * mane.z; q.x += .0065 * mane.z * back; p = vec3((c.x + q.x) * g, c.yz + q.yz); }
  // His own nose and lips. The points that lie on them are few, so nothing here has a corner.
  float out_ = smoothstep(.026, .010, abs(p.x)) * smoothstep(.0955, .1035, p.z) * smoothstep(1.496, 1.505, p.y), wing = exp(-(p.y - 1.511) * (p.y - 1.511) / .00020); p.z += .0052 * built.y * out_ * smoothstep(1.572, 1.535, p.y); p.x *= 1. + .9 * built.x * out_ * wing; p.y -= .0036 * built.z * out_ * wing;
  p.z += .0030 * built.w * exp(-p.x * p.x / .00055 - (p.y - 1.475) * (p.y - 1.475) / .000075) * smoothstep(.080, .092, p.z);
  float up = -eyeIn.y, sunk = smoothstep(.08, .34, up), deep = smoothstep(.30, .68, up), aside = abs(eyeIn.x) / max(.01, length(eyeIn.xz)), turn = .35 * smoothstep(.27, .42, aside) + .65 * smoothstep(.40, .54, aside), most = up > .42 ? mix(up, .50 - .08 * exp((.42 - up) / .08), turn) : up, ahead = sunk * (1. - 30. * jaw) * smoothstep(-.05, .82, eyeIn.z / max(.01, length(eyeIn.xz))), lower = smoothstep(1.480, 1.440, p.y), z = p.z - .012;
  vec2 fall = vec2(ahead * (.13 + .07 * deep) * smoothstep(1.560, 1.450, p.y), ahead * .80 * most / max(.6, sqrt(1. - most * most)) * smoothstep(1.572, 1.462, p.y) * (z > 0. ? z : z * smoothstep(-.050, -.010, p.z)) + sunk * .008 * exp(-p.x * p.x / .0030) * lower * smoothstep(.040, .090, p.z));
  float side = smoothstep(.022, .070, abs(p.x)), low = smoothstep(1.552, 1.474, p.y), down = max(0., 1.588 - p.y), front = smoothstep(-.030, .045, p.z), broad = max(0., shape.x), q = (p.y - (shape.z > 0. ? 1.520 : 1.506)) / (shape.z > 0. ? .023 : .026), full = shape.z * (shape.z > 0. ? .62 - .28 * broad : 1.), c = (p.y - 1.487) / .023;
  // A strong jaw has its corner below the ear. At the mouth and at the chin it is hardly wider than another one, or he would look like a box.
  p.x *= 1. + (shape.x < 0. ? .125 * shape.x * low * (1. - .42 * smoothstep(1.458, 1.430, p.y)) : broad * (.082 * exp(-c * c) * (1. - .55 * smoothstep(.012, .060, p.z)) + .028 * low)); p.y -= .078 * shape.y * down * down / (down + .018);
  p.xz += full * exp(-q * q) * side * front * vec2(.0062 * sign(p.x), .0030);
  p.y -= .050 * (1. - sunk) * clamp(-eyeIn.y - .03, 0., .34) * exp(-p.x * p.x / .0014) * smoothstep(.035, .085, p.z) * smoothstep(1.500, 1.440, p.y);
  p.x *= 1. - fall.x; p.y -= fall.y;
  // Half from the side and far up, the outline from the far cheek to the chin would be a wall with a corner. There nothing sticks out further than one soft line, which ends round at the chin. The ear stays.
  float g = eyeIn.x > 0. ? -1. : 1., w = p.y + up / max(.4, 1. - up * up) * dot(eyeIn.xz, p.xz), k = smoothstep(.27, .42, aside) * smoothstep(.74, .62, aside) * smoothstep(.34, .50, up) * ahead * smoothstep(1.575, 1.550, w);
  if (k > 0. && tag.y < 15.5) {
    float c = sqrt(1. - aside * aside), t = clamp((w - 1.4345 + .0105 * shape.y) * 10., 0., 1.2), s = smoothstep(0., 1., t), o = max(0., p.x * g * c + p.z * aside - (.045 + .012 * (1. - exp(-t / .07)) + .039 * s + .070 * (aside - .545) * (1. - s) + .003 * shape.x + .3 * max(0., w - 1.534)));
    p.x -= g * k * .85 * o * o / (o + .002) / c * smoothstep(-.020, .010, p.x * g);
  }
  return p;
}
/** The sleeve of a lifted arm slides towards the shoulder, falls open on its lower side and lies in soft rings, and the armpit is hollow. What closes the sleeve inside stays with the arm. When the arm comes down the cloth of the armpit folds: the top of the fold goes up into the shoulder and its two sides come together below it, so that the gap under the arm ends in a point. An arm that hangs lies on the ribs. */
${yy}vec3 pulled(vec3 p) {
  float g = p.x < 0. ? -1. : 1., h = g > 0. ? lift.x : lift.y, c = g > 0. ? lift.z : lift.w, a = p.x * g;
  // In front of an arm that lies across the chest the cloth bulges. Without that it would sink in there until the arm shows through.
  if (c > 0.) { vec3 e = (vec3(a, p.yz) - vec3(.190, 1.205, .042)) / vec3(.055, .050, .040); p.z += .042 * c * exp(-dot(e, e)); }
  vec3 d = (vec3(a, p.yz) - vec3(.178, 1.186, -.008)) / vec3(.040, .034, .060); float pit = exp(-dot(d, d)), r = length(vec2(a - .174, p.y - 1.187)), v = (p.z + .008) / .095, tuck = smoothstep(.45, .10, h) * exp(-v * v);
  if (h < 0.) p.x += g * (.007 * smoothstep(-.55, -1., h) - .012 * h) * smoothstep(1.05, 1.135, p.y) * smoothstep(1.200, 1.150, p.y) * smoothstep(.06, .12, a) * smoothstep(.187, .172, a);
  p.x += g * tuck * (.174 - a) * .55 * exp(-r * r / .00116); p.y += tuck * .030 * exp(-r / .022);
  if (h < .001) return p;
  p.xy -= h * pit * vec2(.014 * g, .004); p.xy -= h * vec2(.008 * g, .015) * smoothstep(.082, .115, a) * smoothstep(.170, .125, a) * smoothstep(1.24, 1.34, p.y); // the line from the neck to a lifted arm sinks in softly, without a corner
  vec3 q = vec3(p.x * g - .172, p.y - 1.285, p.z + .013); float t = dot(q.xy, vec2(.7655, -.6434)), u = dot(q.xy, vec2(.6434, .7655)); r = length(vec2(u, q.z)); float s = h * smoothstep(.02, .20, t) * smoothstep(.125, .095, r) * smoothstep(.022, .048, r), e = 1. + s * (.05 + .055 * sin(t * 88. + 1.3 * u / r));
  t -= .046 * s; u = u * e - .016 * s * smoothstep(.02, -.05, u); return vec3((.7655 * t + .6434 * u + .172) * g, .7655 * u - .6434 * t + 1.285, q.z * e - .013);
}
/** A hanging arm that does not swing away from the eye: there the free edge of the sleeve lies before the side of the ribs, where the pen does not reach, and the ink draws it. \`z\` is plus for an eye in front of him. */
float swung(float g, float z) { vec3 d = arms[g > 0. ? 1 : 3] - arms[g > 0. ? 0 : 2]; return smoothstep(-.13, -.05, d.z * (z < 0. ? -1. : 1.) / max(.001, length(d))); }
/** Where a hanging sleeve lies on the ribs both have an edge, and their ink would only be scratches there: that line is drawn (see \`met\`). The front lip of the armpit is an edge only for somebody who looks past his chest; from the front it would double the line of the gap. \`e\` is the way to the eye. */
float crease(vec3 p, vec3 e) {
  if (abs(tag.x - 1.) > .5 || calm < .05) return 0.;
  float g = p.x < 0. ? -1. : 1., a = p.x * g; e = mat3(torso) * e * vec3(g, 1., 1.); vec2 q = vec2(a - .172, p.y - 1.285); float t = dot(q, vec2(.7655, -.6434)), u = dot(q, vec2(.6434, .7655));
  float h = g < 0. ? lift.y : lift.x; e.xy = e.xz / max(.001, length(e.xz)); vec2 f = vec2(length(vec2((a - .160) / .024, (p.y - 1.185) / .050)), abs(p.z + .008));
  return clamp(2. * calm - 1., 0., 1.) * max(smoothstep(.5, 1., met(h, e.xy)) * (a < .180 ? smoothstep(.125, .145, a) * smoothstep(1.250, 1.232, p.y) * smoothstep(1.060, 1.085, p.y) : smoothstep(.020, 0., u + .035 * smoothstep(.06, .11, t)) * smoothstep(.196, .180, t) * (1. - swung(g, e.y) * smoothstep(.045, .085, t))), smoothstep(.012, .028, f.y) * max(smoothstep(.35, .15, h) * smoothstep(-.30, -.15, e.x) * smoothstep(.62, .48, e.x) * smoothstep(1.2, .9, f.x), smoothstep(.15, .35, h) * smoothstep(.85, .70, abs(e.x)) * smoothstep(1.25, 1., length(vec2((a - .182) / .034, (p.y - 1.212) / .048)))));
}
/** The edge of shaved hair lies where this passes a half: more is skin. */
float bared() { return abs(tag.x - 10.) < .5 ? tag.z / 255. : 0.; }
${by}
/** three.js would read the joints out of a picture, sixteen looks for every point: a small phone spent a third of a full scene on that. And four points of five hang on a single joint. */
mat4 hang() {
#ifdef USE_SKINNING
  ivec4 i = ivec4(skinIndex + .5) * 3; vec4 q = skinWeight, a = joint[i.x] * q.x, b = joint[i.x + 1] * q.x, c = joint[i.x + 2] * q.x;
  if (q.y > 0.) { a += joint[i.y] * q.y + joint[i.z] * q.z + joint[i.w] * q.w; b += joint[i.y + 1] * q.y + joint[i.z + 1] * q.z + joint[i.w + 1] * q.w; c += joint[i.y + 2] * q.y + joint[i.z + 2] * q.z + joint[i.w + 2] * q.w; }
  if (abs(tag.x - 10.) < .5) { vec3 o = hangs(spot.xyz * ${Z(X)}, mat3(a.x, b.x, c.x, a.y, b.y, c.y, a.z, b.z, c.z), mat3(joint[6].x, joint[7].x, joint[8].x, joint[6].y, joint[7].y, joint[8].y, joint[6].z, joint[7].z, joint[8].z)) / ${Z(X)}; a.w += dot(a.xyz, o); b.w += dot(b.xyz, o); c.w += dot(c.xyz, o); }
  return mat4(a.x, b.x, c.x, 0., a.y, b.y, c.y, 0., a.z, b.z, c.z, 0., a.w, b.w, c.w, 1.);
#else
  mat4 m = modelMatrix; m[0] *= ${Z(X)}; m[1] *= ${Z(X)}; m[2] *= ${Z(X)}; return m;
#endif
}
vec3 grown() {
  vec3 p = spot.xyz;
  // Wet hair lies on the head: what stands off comes down, most of all on the crown. What hangs below the ears keeps its place.
  if (mane.y > 0. && abs(tag.x - 10.) < .5) { vec3 o = vec3(0., 1.600, -.006), q = p * ${Z(X)} - o; float r = length(q), e = 1. / length(q / r / vec3(.0985, .1120, .1140)), k = max(0., r - e - .004) * mane.y * .52 * smoothstep(-.070, .020, q.y); p -= q / r * k / ${Z(X)}; } if (abs(tag.x - 17.) < .5) p += push.xyz * (thin / ${Z(X)}); if (mod(tag.w, 2.) > .5) p = own(p * ${Z(X)}) / ${Z(X)}; else if (abs(tag.x - 1.) < .5) p = pulled(p * ${Z(X)}) / ${Z(X)};
  // Hair, and a high forehead, go into a square cap (1) or a baseball cap (2), and what is long comes out from under its rim.
  if (square > .5 && (mod(tag.y, 8.) > 3.5 || abs(tag.x - 10.) < .5)) { vec4 m = square < 1.5 ? vec4(1.606, .1125, 1.17, .104) : vec4(1.597, .1035, 1.10, .126); vec3 q = p * ${Z(X)} - vec3(0., m.x, square < 1.5 ? -.009 : -.006); float h = clamp(q.y / m.w, 0., 1.), r = length(q.xz / vec2(1., m.z)), most = m.y * sqrt(max(0., 1. - (square < 1.5 ? h * h * h : h * h))), k = smoothstep(-.030, .004, q.y); q.xz *= mix(1., min(1., most / max(r, 1e-4)), k); q.y = min(q.y, m.w - .001); p = (q + vec3(0., m.x, square < 1.5 ? -.009 : -.006)) / ${Z(X)}; }
  if (tip.x + tip.y + tip.z + tip.w > 0.) p = boned(p * ${Z(X)}) / ${Z(X)};
  if (jaw > 0. && mod(tag.y, 8.) > 3.5) p.yz -= vec2(1., .5) * jaw / ${Z(X)} * smoothstep(${Z(1.489/X)}, ${Z(1.452/X)}, p.y) * smoothstep(${Z(-.03/X)}, ${Z(.06/X)}, p.z);
  return p;
}
/** A sleeve that hangs beside the ribs lies on them: a hair deep, so that nobody sees through between the two. */
vec3 beside(vec3 w) {
  float a = abs(spot.x) * ${Z(X)}, g = spot.x < 0. ? -1. : 1., h = g < 0. ? lift.y : lift.x; if (abs(tag.x - 1.) > .5 || a < .176 || h > -.01 || spot.y * ${Z(X)} < .975) return w;
  vec3 c = (torso * vec4(w, 1.)).xyz;
  // What lies too deep comes out: a little before the ribs where the ink must draw its edge, just into them where the pen draws the line (\`met\`). And at the armpit of an arm that hangs all the way down the last finger's breadth between the two closes.
  vec3 e = mat3(torso) * (cameraPosition - w); float d = c.x * g - ribs(c.yz) - mix(.0030, -.0012, min(1., 2. * max(0., calm)) * smoothstep(0., .5, met(h, vec2(e.x * g, e.z) / max(.001, length(e.xz)))) * (1. - swung(g, e.z))) - .009 * step(push.w, .1), k = max(0., -d) * smoothstep(1.205, 1.175, c.y) * smoothstep(0., -.3, h) - clamp(d, 0., .014) * step(.1, push.w) * smoothstep(-.80, -.97, h) * smoothstep(1.115, 1.150, c.y) * smoothstep(1.225, 1.205, c.y) * smoothstep(.245, .215, a) * smoothstep(.055, .030, abs(c.z));
  return w + g * vec3(torso[0].x, torso[1].x, torso[2].x) * k * smoothstep(.100, .075, abs(c.z)) * smoothstep(.178, .186, a);
}
/** When a lifted arm points at the camera one looks at the elbow from the front, and the hem lies around it. There the elbow lies before the cloth, by a hand's breadth more than it does: it covers the hem with its own smooth outline and all of its ink, and the two do not cut through each other. It only moves towards the eye, so nobody sees that. */
vec4 fore(vec4 w) {
  vec2 q = vec2(abs(spot.x) * ${Z(X)} - .172, spot.y * ${Z(X)} - 1.285); float t = dot(q, vec2(.7655, -.6434)), u = dot(q, vec2(.6434, .7655)), h = max(0., spot.x < 0. ? lift.y : lift.x); if (calm < .05 || h < .01 || t < .1 || t > .42 || abs(u) > .09 || abs(tag.x - 1.) < .5) return w;
  vec3 e = normalize(cameraPosition - w.xyz); int i = spot.x < 0. ? 2 : 0;
  w.xyz += e * .060 * calm * smoothstep(.05, .30, h) * smoothstep(.10, .40, dot(normalize(arms[i + 1] - arms[i]), mat3(torso) * e)) * smoothstep(.206, .240, t) * smoothstep(.42, .30, t); return w;
}
/** A ball far away never gets smaller than a few pixels: least is half of its width in points. */
uniform float least; uniform vec3 size;
vec4 seen(mat4 m, vec3 p) {
  vec4 w = m * vec4(p, 1.);
#ifndef USE_SKINNING
  if (least > 0.) { vec4 c = projectionMatrix * viewMatrix * vec4(m[3].xyz, 1.); float px = length(m[0].xyz) * ${Z(.085/X)} * size.y * .5 * projectionMatrix[1][1] / c.w; w.xyz = m[3].xyz + (w.xyz - m[3].xyz) * max(1., least * size.z / px); }
#else
  w.xyz = beside(w.xyz);
#endif
  return w;
}
`,Sy=`
uniform vec3 haze; uniform vec4 murk;
vec3 air(vec3 c, float d) { return mix(mix(c, haze, .24 * smoothstep(18., 150., d)), murk.rgb, murk.a * (1. - exp(min(0., 7. - d) / 55.))); }
vec4 put(vec3 c, float a) { c = clamp(c, 0., 1.); return vec4(mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)), a); }
`,Cy=`
#include <colorspace_fragment>
`,wy=`
vec3 roof(vec3 p) { return normalize(vec3(p.x * (9.3 + 340. * p.x * p.x), 1., 7.2 * p.z - .775)); }
vec3 dome(vec3 p, bool hard) { return hard ? vec3(p.x, p.y - 1.5900, p.z + .0100) * vec3(7.2, 5.9, 6.4) : vec3(p.x, p.y - 1.5870, p.z + .0060) * vec3(9.10, 5.40, 8.00); }
`,Ty=`
/** Chest, shoulders and upper arms as round forms that melt into each other: which way their surface looks at a place, and how far away it is. The edge of the shade on his shirt is one calm curve there, however the arms pull at the cloth. */
const float MELT = .0138, WIDE = .035;
vec4 limb(vec3 p, vec3 a, vec3 b, float r, float s) { vec3 e = b - a; float h = clamp(dot(p - a, e) / dot(e, e), 0., 1.), l = length(p -= a + e * h) - mix(r, s, h); return vec4(normalize(p) * exp(-l / WIDE), exp(-l / MELT)); }
vec4 form(vec3 p) {
  vec3 q = p - vec3(0., 1.200, -.0108), r = vec3(.1561, mix(.340, .129, smoothstep(-.04, .04, q.y)), mix(.107, .113, smoothstep(-.03, .03, q.z))), a = q / r, g = a / r;
  float l = length(a), m = length(g); l *= (l - 1.) / m; vec4 s = vec4(g / m * exp(-l / WIDE), exp(-l / MELT));
  // On each side the shoulder, the upper arm, and the breast muscle between them, which fills the hollow when an arm comes forward.
  for (int i = 0; i < 2; i++) {
    vec3 u = arms[i * 2], w = arms[i * 2 + 1], c = vec3(i < 1 ? 1. : -1., 1., 1.);
    // The upper arm of a lifted arm begins further down, at the ribs, as the cloth does.
    s += limb(p, vec3(-.022, 1.355, -.025) * c, u + vec3(-.049, -.003, -.004) * c, .0504, .0504) + limb(p, mix(u, w, .115) + vec3(-.036, -.105, 0.) * c * max(0., i < 1 ? lift.x : lift.y), w, .0575, .0790) + limb(p, vec3(.028, 1.240, -.015) * c, u + vec3(-.060, -.062, .0) * c, .075, .055);
  }
  return vec4(normalize(s.xyz), -MELT * log(s.w));
}
/** How much less sun the shirt gets than its round form tells: right beside the collar the light on a shoulder would run into a sharp tooth. And the hollow between the neck and a lifted arm is one piece of shade. */
float nook(vec3 p, float up) { float high = smoothstep(.5, .9, up); vec3 e = (vec3(abs(p.x), p.yz) - vec3(.118 + .032 * high, 1.322 - .006 * high, .014 + .006 * high)) / vec3(.048 + .012 * high, .040 + .022 * high, .066 + .019 * high); return .22 * smoothstep(.145, .088, length(p.xz + vec2(0., .010))) * smoothstep(1.28, 1.33, p.y) * smoothstep(.040, .005, p.z) + 1.5 * smoothstep(.12, .55, up) * exp(-dot(e, e)) + smoothstep(.15, .35, up) * smoothstep(.128, .108, length(p.xz + vec2(0., .010))) * smoothstep(1.325, 1.345, p.y) * smoothstep(.055, .035, p.z); }
/** The place of a point, on the round form when there is one. */
vec3 place; uniform vec3 sun; uniform vec4 from[5], to[5];
/** Two steps across the light, and one along it. */
vec3 along(vec3 p) { vec3 x = normalize(vec3(sun.y, -sun.x, 0.)); return vec3(dot(p, x), dot(p, cross(sun, x)), dot(p, sun)); }
/** Plus when nothing lies between a point and the sun. Seen from the sun a limb is a flat strip, and \`q\` a point behind it or in front of it. */
float past(vec3 q, vec4 a, vec4 b) {
  vec3 d = along(b.xyz - a.xyz); q -= along(a.xyz); float h = clamp(dot(q.xy, d.xy / max(1e-6, dot(d.xy, d.xy))), 0., 1.);
  return max(length(q.xy - d.xy * h) - mix(a.w, b.w, h), .03 + q.z - d.z * h);
}
/** How far \`place\` is from the shadows of his limbs, and from that of his head. */
vec2 shades() { vec3 q = along(place); vec2 s = vec2(9., past(q, from[0], to[0])); for (int i = 1; i < 5; i++) s.x = min(s.x, past(q, from[i], to[i])); return s; }
`,Ey=`
/** Plus outside the shadow of the brim: follow the light up to the sheet and see whether it meets it. The way of the light is bent, so that the shadow ends below the eyes as it does in a drawing. */
float shaded(vec3 p) {
  vec3 s = vec3(sunIn.x * .5, .36, .34 + .2 * max(sunIn.z, 0.)), q = p; float t = 0.;
  for (int i = 0; i < 2; i++) { float y = brim.z - brim.w * max(0., q.z - .10) - 2.0 * min(q.x * q.x, brim.x * brim.x); t = (y - p.y) / s.y; q = p + s * max(t, 0.); }
  // What lies above the sheet in front is inside the cap: no light gets there either.
  return t < 0. ? step(p.z, .045) * 2. - 1. : q.z < -.02 ? 1. : pow(abs(q.x) / brim.x, 2.7) + pow(max(0., q.z) / brim.y, 2.2) - 1.;
}
/** The light on a face as somebody would draw it: that of an egg, with a hollow beside the eye, the cheekbone and the chin. It depends on the place alone, so its edge is smooth whatever the points do. It comes more from the front than it really does: only the far cheek stays in the shade. At the back it goes on into the light of the neck. */
float cheeks(vec3 p) {
  float y = p.y - 1.560; y = mix(y, .5 * (y + .012 + sqrt((y - .012) * (y - .012) + .0004)), smoothstep(-.012, -.045, p.z));
  vec3 n = normalize(vec3(p.x, y, p.z + .012) / vec3(.0096, .0230, .0118)); vec2 q = vec2(abs(p.x), p.y);
  vec2 eye = (q - vec2(.076, 1.556)) / vec2(.018, .016), bone = (q - vec2(.064, 1.520)) / vec2(.020, .014), mouth = (q - vec2(.048, 1.486)) / vec2(.018, .014), chin = (q - vec2(0., 1.446)) / vec2(.024, .012);
  return dot(n, normalize(sunIn + vec3(0., 0., .62 * smoothstep(-.60, .35, sunIn.z)))) + smoothstep(0., .035, p.z) * (.10 * exp(-dot(bone, bone)) - .10 * exp(-dot(eye, eye)) - .035 * exp(-dot(mouth, mouth)) + .08 * exp(-dot(chin, chin)));
}
`,e2=`${xy}${wy}${Ty}
uniform vec3 sunIn; uniform vec4 brim, worn;${Ey}
invariant gl_Position;
attribute vec2 leaf; uniform vec4 pal[26]; uniform vec3 dim[26];
varying vec3 vW, vN, vC, vD, vR, vQ, vF; varying vec4 vU, vT; varying float vK, vL, vP;
/** How far a point is from the shadows of the limbs, and from that of the head; the light on the round form of the shirt, and how much of it counts. */
varying vec4 vS;
/** The way to the sun, for the bone a point hangs on. */
varying vec3 vO;
/** From close by on his head: the light on it, and how far a point is from the shadow of the brim. */
varying vec2 vE;
${M(`worn`,`spot.y * ${Z(X)}`)}
void main() {
  mat4 m = hang(); int k = kind(); vec4 w = seen(m, grown()); float f = tag.y;
  vW = w.xyz; vN = normalize(mat3(m) * nor.xyz); vec4 paint = pal[k]; vC = paint.rgb; vD = dim[k]; vU = vec4(leaf, leaf * (f > 15.5 ? 1. : .5)); vF = vec3(step(7.5, mod(f, 16.)), leaf.x * 6., leaf.y * (k == 10 ? 0. : tag.z)); vR = spot.xyz * ${Z(X)};
  // openness, drawn on, face, gloss (minus on the head, which has a brim above it)
  float head = step(3.5, mod(f, 8.)); vT = vec4(nor.w * .5 + .5, mod(f, 2.), step(1.5, mod(f, 4.)), paint.a + 2. * head);
  // Shaved hair, what has no line of light at its edge (brim and collar lie so flat to the eye that it would only scratch them, and so does the shirt right beside the collar, glasses are too thin, an ear has too many edges), and 1 on an ear, -1 on the dome of a cap or helmet, -.25 on a shirt.
  float ear = k == 0 && f > 15.5 ? 1. : 0.; vQ = vec3(bared(), k == 9 || k == 3 || k == 2 || k == 23 ? 0. : k == 1 ? max(smoothstep(.110, .140, length(vR.xz + vec2(0., .010))), smoothstep(1.375, 1.335, vR.y)) : 1. - ear, k == 8 && dot(dome(vR, paint.a > 0.), nor.xyz) > 0. ? -1. : k == 1 ? -.25 : ear); /* 1 on the neck, on a brim below -2 where it looks up and above where it looks down */ vK = k == 9 ? -2. - nor.y : k == 21 ? .5 : step(1.5, mod(tag.w, 4.)); /* a half on a hand */
  // Under a lifted arm it is light.
  vL = k == 1 ? max(0., vR.x > 0. ? lift.x : lift.y) : 0.; if (vT.x > .02) vT.x = mix(vT.x, 1., vL * smoothstep(.07, .11, abs(vR.x)));
  // How far a place on a hand looks to the palm: a glove changes its color there, and a line between two colors that ran from point to point would be a saw.
  if (k == 21 || k == 22) vL = -.12 - dot(nor.xyz, vec3(vR.x < 0. ? -.6434 : .6434, .7655, 0.));
  // Who sees the chin from below sees its underside in the shade.
  if (head > .5 && k == 0 && vT.z > .5) vT.x -= 2. * smoothstep(.03, .12, -eyeIn.y) * smoothstep(.30, .02, dot(nor.xz, normalize(vR.xz + vec2(0., .005)))) * smoothstep(.026, .012, vR.y - 1.4258 - .40 * max(0., .078 - vR.z));
  vO = sun * mat3(m); place = vW; vS = vec4(9., 9., dot(vN, sun), 0.); vE = vec2(0., 1.);
  if (calm > .99 && vR.y > 1.36) vE = vec2(cheeks(vR), brim.x > 0. ? shaded(vR) : 1.);
  if (calm >= 0.) {
    if (k == 1 && calm > 0.) { vS.w = calm * max(smoothstep(1.12, 1.21, vR.y), smoothstep(.155, .185, abs(vR.x))); if ((vS.w = max(vS.w, calm * min(1., 3. * vL) * smoothstep(1.03, 1.10, vR.y) * smoothstep(.08, .11, abs(vR.x)))) > 0.) { vec4 o = form((torso * w).xyz); vec3 n = normalize(o.xyz * mat3(torso)); vS.z = dot(n, sun) - nook(vR, vL); place -= n * o.w * vS.w; } }
    vS.xy = shades();
  }
  vP = tag.x; gl_Position = projectionMatrix * viewMatrix * fore(w);
}`,t2=`
precision highp float;${wy}
uniform sampler2D paper, strip, face, sheet; uniform vec3 sunIn, eyeIn, skyIn, warm, rim, more[6], faint[6]; uniform vec4 brim, digits, logo, worn; uniform vec2 cover; uniform vec4 tip; uniform float wink, glow, badges, named, dirt, lamps, sunny;
varying vec4 vS; varying vec3 vW, vN, vC, vD, vR, vQ, vF, vO; varying vec4 vU, vT; varying float vK, vP; varying vec2 vE; uniform vec4 mane; uniform vec3 size, shape, snout, dim[26]; uniform vec4 pal[26];
varying float vL; ${yy}${Sy}
/** 0 or 1 with an edge that is always about one and a half pixels wide. */
float cut(float x) { float w = max(fwidth(x) * .8, 1e-5); return smoothstep(-w, w, x); }
/** The same for a drawing on cloth or shell: x in meters, and \`w\` the size of a pixel there, so that no line appears where one piece of the drawing ends and the next begins. */
float drawnAt(float x, float w) { w = clamp(fwidth(x) * .8, .25 * w, w); return smoothstep(-w, w, x); }
/** A line so many meters wide, never thinner than \`least\` pixels. */
float stroke(float x, float wide, float w, float least) { wide = max(wide, least * w); return smoothstep(.5 * w, -.5 * w, abs(x) - .5 * wide); }
${d}
${r}
float hump(float x, float wide) { x /= wide; return exp(-x * x); }
/** Which way jersey and pants of a player turn, as a painter sees them who puts in the shade: a few round forms that melt into each other, worked out from where a point is at rest. The points of the model turn with every edge of a pad, and the edge of the shade would jump from one to the next. The light comes to them along the bone (vO), so this holds in every pose. */
vec3 coat(vec3 p) {
  float g = p.x < 0. ? -1. : 1., y = p.y, h = smoothstep(1.00, 1.24, y); p.x *= g;
  // The trunk. It falls back below the edge of the plates, and slopes from the collar to the shoulders.
  vec3 n = normalize(vec3(p.x * mix(56., 35., h), 0., (p.z + .002) * mix(104., 68., h))); n.y = -.08 - .36 * hump(y - 1.122, .044) + .90 * smoothstep(1.235, 1.365, y);
  // The cap of the pads, and the sleeve.
  n = mix(n, normalize(vec3((p.x - .148) * 95., (y - 1.258) * 165., (p.z + .010) * 98.)), smoothstep(.090, .190, p.x) * smoothstep(1.150, 1.245, y));
  vec2 q = vec2(p.x - .172, y - 1.285); float t = dot(q, vec2(.7655, -.6434)); n = mix(n, normalize(vec3(q - vec2(.7655, -.6434) * t, p.z + .008)), smoothstep(.050, .105, t) * smoothstep(-.115, -.085, dot(q, vec2(.6434, .7655))));
  n.x *= g; return normalize(n);
}
vec3 leggings(vec3 p) {
  float g = p.x < 0. ? -1. : 1., y = p.y, front = smoothstep(-.01, .05, p.z); p.x *= g;
  vec3 n = normalize(vec3(p.x - mix(.0985, .0885, smoothstep(.42, .86, y)), 0., p.z - .004 + .011 * smoothstep(.47, .38, y))); n.y = -.10 + front * (.20 * hump(y - .520, .028) - .22 * hump(y - .412, .028) + .12 * hump(y - .778, .035) - .20 * hump(y - .604, .035));
  vec3 h = normalize(vec3(p.x * 41., 0., (p.z + .003) * 105.)); h.y = mix(-.24, .30, smoothstep(.79, .93, y)); n = mix(n, h, smoothstep(.745, .875, y)); n.x *= g; return normalize(n);
}
/** An arm at rest is straight, whatever it does later: round, with the muscle of the shoulder, two on the upper arm and one below the elbow. */
vec3 armed(vec3 p) {
  float g = p.x < 0. ? -1. : 1.; vec2 q = vec2(p.x * g - .172, p.y - 1.285); float t = dot(q, vec2(.7655, -.6434)), u = dot(q, vec2(.6434, .7655)), z = p.z + .008, turn = .20 * sin(t * 24. + .6), s = t < .255 ? .24 * sin((t - .085) * 21.) : .30 * smoothstep(.27, .36, t) - .26 * hump(t - .275, .028);
  vec2 r = normalize(vec2(u, z)); r = vec2(r.x + turn * r.y, r.y - turn * r.x); return normalize(vec3(g * (.6434 * r.x + .7655 * s), .7655 * r.x - .6434 * s, r.y));
}
/** Whether he wears gloves: then his hands do not have the color of his skin. */
bool gloved() { return dot(abs(pal[21].rgb - pal[0].rgb), vec3(1.)) > .03; }
/** Two digits side by side. */
float number(vec2 q, float h, float gap) { bool b = digits.x < 0. || q.x > .5 * (digits.z + digits.w) * gap; return signAt(q - vec2((b ? digits.w : digits.z) * gap, 0.), b ? digits.y : digits.x, h); }
/** What lies on the sleeve, more than zero inside: \`t\` along the arm. And the yoke over the shoulders. */
float pattern(float t, float a, float y) {
  return worn.y < .5 ? -.05 : worn.y < 1.5 ? .0130 - abs(t - .0930) : worn.y < 2.5 ? .0072 - abs(abs(t - .0930) - .0125) : worn.y < 3.5 ? max(.0110 - abs(t - .0930), .0026 - abs(abs(t - .0930) - .0185)) : worn.y < 4.5 ? t - .1070 : worn.y < 5.5 ? y - 1.2700 + .62 * max(0., a - .118) - .10 * max(0., .118 - a) : mix(y - 1.2320 - .30 * max(0., .100 - a), .1120 - t, smoothstep(.150, .205, a)); /* 6: a jacket over the pads */
}
/** What is sewn onto a shoe, more than zero inside: a panel at the heel, one slanted band on each side, and the tongue under the laces. */
vec2 sewn(vec3 p) {
  float x = abs(p.x) - .100, up = p.y - .030, a = abs(x), heel = -.046 - p.z + .22 * up, band = min(.0135 - .12 * up - abs(p.z - .036 + .85 * up), a - .017), tongue = min(min(.0135 - abs(x - .002), .083 - p.z), min(p.z + .030, p.y - .050));
  return vec2(max(heel, band), tongue);
}
/** What is pressed into the shell or screwed onto it, in meters from its line: x the nearest line, y the nearest hole (less than zero inside), z more than zero on the plate over the brow, where no stripe runs. */
vec3 pressed(vec3 p) {
  float a = abs(p.x), up = p.y - 1.590, on = p.z + .010, phi = degrees(atan(up, on)), az = degrees(atan(a, on)), line = 9., hole = 9.;
  if (up > .055) line = abs(a - .0360 + .0080 * smoothstep(20., 170., phi)); // the raised middle
  vec2 q = vec2(a - .0610, (phi < 86. ? abs(phi - 62.) : abs(phi - 110.)) * .0027); hole = up > .06 ? length(max(abs(q) - vec2(.0032, .0225), 0.)) - .0030 : 9.; // two pairs of vents
  if (a > .10) { q = vec2(p.z + .003, p.y - 1.5380); hole = min(hole, length(q) - .0112); line = min(line, abs(length(q) - .0158)); q.y = max(0., q.y - .004); line = min(line, abs(length(q) - .0460)); } // the hole at the ear, and the edge of the pad around it
  q = vec2(az * .0027, p.y - 1.6400); float plate = on > 0. ? .0040 - length(max(abs(q) - vec2(.0440, .0100), 0.)) : -9.; line = min(line, abs(plate));
  if (on < 0. && p.y < 1.56) { q = vec2((180. - az) * .0029, max(0., p.y - 1.5060)); line = min(line, abs(length(vec2(max(0., q.x - .062), q.y)) - .0100)); } // the plate at the neck
  return vec3(line, hole, plate);
}
/** Cloudy noise, and where a football player gets dirty first: knees, thighs, elbows, the front of the shoulders. */
float cloud(vec3 p) { vec3 i = floor(p), f = p - i; f *= f * (3. - 2. * f); vec4 a = vec4(0., 1., 57., 58.) + dot(i, vec3(1., 57., 113.)); vec4 u = fract(sin(a) * 43758.5453), v = fract(sin(a + 113.) * 43758.5453), m = mix(u, v, f.z); vec2 r = mix(m.xz, m.yw, f.x); return mix(r.x, r.y, f.y); }
float soiled(vec3 p) {
  vec3 q = vec3(abs(p.x), p.yz); float knee = exp(-dot((q - vec3(.10, .47, .06)) / .11, (q - vec3(.10, .47, .06)) / .11)), hip = exp(-dot((q - vec3(.14, .80, -.02)) / .13, (q - vec3(.14, .80, -.02)) / .13)), arm = exp(-dot((q - vec3(.35, 1.13, 0.)) / .12, (q - vec3(.35, 1.13, 0.)) / .12)), top = exp(-dot((q - vec3(.19, 1.31, .05)) / .10, (q - vec3(.19, 1.31, .05)) / .10));
  return .62 * cloud(p * 17.) + .27 * cloud(p * 43. + 7.) + .11 * cloud(p * 110. + 3.) + .30 * max(max(knee, hip), max(arm, top)) + .58 * dirt - 1.02;
}
${Ty}${Ey}
/** Plus outside the shadow of the nose: a small wedge beside its tip, on the side away from the sun, wider the more the light comes from the side. A straight bridge has a longer one with an even edge. */
float nose(vec3 p) {
  float u = sunIn.x < 0. ? p.x : -p.x, t = clamp((snout.x - p.y) / (snout.x - 1.5080), 0., 1.), w = snout.y * (.0040 + .0110 * clamp(abs(sunIn.x) / max(.3, sunIn.z + .3), 0., 1.1)) * mix(t * sqrt(t), smoothstep(0., .16, t) * (.42 + .58 * t * t), snout.z);
  return max(max(-u - .0022 * t * t, u - w), max(max(1.5075 + .22 * u - p.y, p.y - snout.x), .06 - p.z));
}
/** Plus where the light reaches the neck: on its way up it must not meet the jaw, which lies above it like an oval lid. So the shade begins at the line of the jaw and ends in one curve. */
float under(vec3 p) {
  vec3 s = vec3(sunIn.x, max(.42, sunIn.y), sunIn.z); float t = 1.4275 + .36 * (.078 - p.z) - p.y; vec2 q = (p.xz + s.xz / s.y * .5 * (t + sqrt(t * t + .0003)) - vec2(0., .035)) / vec2(.066 + .006 * shape.x, .056);
  q *= q; float lid = .055 * (sqrt(sqrt(dot(q, q))) - 1.), low = max(0., calm) * smoothstep(.16, .36, -eyeIn.y); if (low <= 0.) return lid;
  // For somebody who looks up at him from below a drawing puts one small triangle under the middle of his chin, half as deep as the neck, and only a thin band beside it.
  float x = p.x + .010 * clamp(2. * sunIn.x, -1., 1.); return mix(lid, min(t - .024, .7 * (sqrt(x * x + .00006) - .062 + 1.15 * t)), low);
}
/** The place on the picture of his face, in its points, from the middle to the far side of a head that is turned away. A drawing keeps the far eye wide and its iris round, and its corner off the outline: everything around it moves towards the nose. The mouth comes a little to the near side, and it is wider in a broad face. Seen from below eyes would be slits: they stay as high as they are. */
vec2 drawn(vec2 u, float turned) {
  float g = eyeIn.x < 0. ? 1. : -1., s = (u.x - .5) * ${Z(448)} * g, v = (1. - u.y) * ${Z(512)}, t = smoothstep(.10, .62, turned);
  s += t * (smoothstep(50., 105., v) * smoothstep(mix(300., 380., smoothstep(80., 130., s)), 236., v) * (21. * smoothstep(2., 34., s) - 24. * smoothstep(36., 134., s) + 12. * smoothstep(132., 152., s) - 9. * smoothstep(154., 222., s)) + 9. * smoothstep(338., 372., v) * smoothstep(150., 50., abs(s)));
  // A broad jaw has a wide mouth. What runs down his cheeks beside it stays where it is, or a tear would jump aside.
  float o = abs(s); s /= 1. + .20 * max(0., shape.x) * smoothstep(mix(338., 296., smoothstep(90., 112., o)), 366., v) * smoothstep(150., 80., o);
  // Behind the outer corners of the eyes the skin turns away to the side. There the picture lies closer together, or a drop at the temple would be as wide as it is high.
  s += sign(s) * ${Z(.8)} * max(0., abs(s) - ${Z(186)});
  float d = v - 196.; return vec2(.5 + s * g / ${Z(448)}, u.y + .09 * smoothstep(.12, .62, -eyeIn.y) * d * exp(-d * d / 1700.) / ${Z(512)});
}
/** A fold as a brush draws it, thick soon after its beginning at a and pointed at b: plus inside it. */
float brush(vec2 p, vec2 a, vec2 b, float bow, float wide) { vec2 d = b - a; float l = length(d), s = dot(p - a, d) / (l * l), k = clamp(s, 0., 1.); return wide * min(smoothstep(0., .3, k), 1.12 - k) - abs(((p.x - a.x) * d.y - (p.y - a.y) * d.x) / l + bow * 4. * k * (1. - k)) - .02 * abs(s - k); }
/** The folds in a shirt whose sleeve is pulled up: down the ribs from the armpit, and over the shoulder where the cloth is pushed together. */
float pleats(vec3 p, float h) {
  p.x = abs(p.x); vec2 q = vec2(atan(p.x, p.z + .008) * .135, p.y), o = p.xz; float w = .0062 * h;
  return max(max(brush(q, vec2(.226, 1.172), vec2(.190, 1.022), .006, w), max(brush(q, vec2(.180, 1.120), vec2(.166, .995), .004, w * .8), brush(q, vec2(.272, 1.160), vec2(.262, 1.030), -.005, w * .9))), max(brush(o, vec2(.118, .052), vec2(.126, -.030), .005, w * .8), brush(o, vec2(.146, .050), vec2(.150, -.020), .004, w * .65)) - .4 * max(0., 1.312 - p.y));
}
/** Four short strokes over the knuckles on the back of a hand. They lie at the same places whatever the fingers do. And two across every finger that is stretched out, which reaches further than any fist. */
float knuckles(vec3 p) {
  vec2 q = vec2(abs(p.x) - .547, p.y - .970), o = vec2(dot(q, vec2(.7655, -.6434)), p.z + .008);
  float joint = max(max(max(brush(o, vec2(.1260, .0380), vec2(.1270, .0290), .0014, .0005), brush(o, vec2(.1520, .0420), vec2(.1525, .0330), .0012, .0005)), max(brush(o, vec2(.1310, .0150), vec2(.1320, .0050), .0014, .0005), brush(o, vec2(.1600, .0160), vec2(.1605, .0075), .0012, .0005))), max(max(brush(o, vec2(.1250, -.0100), vec2(.1240, -.0195), .0014, .0005), brush(o, vec2(.1520, -.0135), vec2(.1510, -.0215), .0012, .0005)), max(brush(o, vec2(.1140, -.0375), vec2(.1120, -.0455), .0013, .0005), brush(o, vec2(.1330, -.0445), vec2(.1310, -.0520), .0011, .0005))));
  return max(min(.8 * (dot(q, vec2(.6434, .7655)) + .026), joint), min(.5 * dot(q, vec2(.6434, .7655)) - .001, max(max(brush(o, vec2(.0835, .0355), vec2(.0835, .0225), .0022, .0007), brush(o, vec2(.0870, .0160), vec2(.0870, .0030), .0022, .0007)), max(brush(o, vec2(.0835, -.0035), vec2(.0830, -.0160), .0022, .0007), brush(o, vec2(.0760, -.0225), vec2(.0750, -.0335), .0020, .0006)))));
}
/** Tight curls: a small hook in every cell of a net that is spread over the head from the crown, so it has no seam. x: the line, y: the light beside it. w: meters a pixel covers. */
vec2 curls(vec3 q, float cell, float w) {
  vec3 d = normalize(q); vec2 u = d.xz / sqrt(1.03 + d.y) * .190 / cell; u.x += .5 * mod(floor(u.y), 2.); vec2 c = floor(u), f = fract(u) - .5; float h = fract(sin(dot(c, vec2(12.99, 78.23))) * 437.6), g = fract(h * 57.3); w /= cell;
  f -= (vec2(h, g) - .5) * .26; float r = length(f) - .25 - .06 * h, on = smoothstep(-.62, -.05, dot(f / max(.001, length(f)), vec2(cos(6.28 * g), sin(6.28 * g)))) * smoothstep(.42, .16, w); return on * vec2(smoothstep(.10 + w, .02, abs(r)), smoothstep(.10 + w, .02, abs(r + .13)));
}
bool garbed(float k) { return worn.y < -.5 && abs(vP - k) < .49; }
${E}
void main() {
  vec3 nn = normalize(vN), v = normalize(cameraPosition - vW), base = vC, dull = vD; bool head = vT.w > 1.; float gloss = head ? vT.w - 2. : vT.w, d = dot(nn, sun), facing = dot(nn, v); bool close = calm > .99;
  float away = 1. - vT.x; place = vW;
  if (abs(vP - 1.) < .5 || abs(vP - 4.) < .5) { d = dot(coat(vR), normalize(vO)); away *= .30; } if (abs(vP - 24.) < .5 || abs(vP - 5.) < .5) { d = dot(leggings(vR), normalize(vO)); away *= .30; } if (abs(vP - 2.) < .5) { d = dot(armed(vR), normalize(vO)); away *= .40; }
  // The points of the model already know where there is light and where there is shade, but not quite where the edge between them runs (far away, with calm below 0, there are too few of them). Only there it is worked out for this very point: for every point of the picture it would cost a slow phone more than all the rest.
  float own = mix(d - .95 * away, vS.z - .019, vS.w) - .05, o = vS.x, self = vS.y; bool all = calm < 0. || vK > .99, edge = all || (own > -.06 && min(abs(o), abs(self)) < (abs(vP - 1.) < .5 || abs(vP - 24.) < .5 || abs(vP - 2.) < .5 ? .036 : ${Z(cy)}) && (head || gloss < 0. || min(o, self) > -${Z(cy)}));
  if (all || (vS.w > 0. && (edge || abs(own) < .06 + .2 * vL))) { if (vQ.z < -.1 && vQ.z > -.5) { float k = calm * max(smoothstep(1.12, 1.21, vR.y), max(smoothstep(.155, .185, abs(vR.x)), min(1., 3. * vL) * smoothstep(1.03, 1.10, vR.y) * smoothstep(.08, .11, abs(vR.x)))); if (k > 0.) { vec4 f = form((torso * vec4(vW, 1.)).xyz); vec3 n = normalize(f.xyz * mat3(torso)); d = mix(d, dot(n, sun) - nook(vR, vL), k); away = mix(away, .02, k); place -= n * f.w * k; } } } else { d = mix(d, vS.z, vS.w); away = mix(away, .02, vS.w); }
  if (edge) { vec2 q = shades(); o = q.x; self = q.y; }
  // The face has a strip with closed eyes below it. To blink is to look there; the size of a step on the screen stays that of the undisturbed face.
  vec4 a = vec4(0.), b = a, s = a; if (vT.y > .995) a = texture2D(paper, vU.xy); if (vF.x > .995) s = texture2D(sheet, vU.zw);
  if (vT.z > .995) {
    float turned = abs(eyeIn.x) / max(.01, length(eyeIn.xz)) * step(0., eyeIn.z); vec2 at = drawn(vU.xy, turned); at.y = 1. - (1. - at.y) * ${Z(ly)}; if (wink > .5 && abs(vU.y - ${Z(.6171875)}) < ${Z(.119140625)}) at.y -= ${Z(.59375)};
    // Of a head that is turned the far eye goes when nothing would be left of it but a splinter. Sweat on the far temple goes much sooner, and so does what runs over the edge of the far cheek: at the outline it is only a white speck.
    float off = abs(at.x - .5) * ${Z(448)}, gone = step((vU.x - .5) * eyeIn.x, 0.) * max(smoothstep(.797, .812, turned) * step(.42, vU.y), smoothstep(.10, .20, turned) * max(step(${Z(189)}, off), (1. - mane.w) * smoothstep(110., 130., off) * step(vU.y, ${Z(1-330/512)}) * smoothstep(.45, .2, facing)));
    b = textureGrad(face, at, dFdx(vU.xy) * vec2(1., ${Z(ly)}), dFdy(vU.xy) * vec2(1., ${Z(ly)})); b.a *= 1. - gone;
  }
  if (vQ.z > .5) s.r = cut(s.r - .5) * .92;
  if (calm > .05 && abs(vK - .5) < .2) { float x = knuckles(vR); s.r = max(s.r, .85 * calm * smoothstep(-.5, .5, x / max(fwidth(x), 1e-5))); }
  // The armpit. No sun gets there: \`open\` is below a half, with an edge that runs along the sleeve and ends in the point of the fold. And the pen draws one line, thinner towards its top.
  float open = 1., pen = 0., pit = 0.; if (calm > .05 && vQ.z < -.1 && vQ.z > -.5 && abs(vR.x) > .09 && vR.y < 1.32) {
    float g = sign(vR.x), h = g > 0. ? lift.x : lift.y, a = vR.x * g, here = smoothstep(.10, .12, a); vec3 m = vec3(g, 1., 1.), q = (torso * vec4(vW, 1.)).xyz * m, o = (g > 0. ? arms[4] : arms[5]) * m, u = (g > 0. ? arms[0] : arms[2]) * m, x = normalize((g > 0. ? arms[1] : arms[3]) * m - u), y = q - o;
    pit = calm * here * exp(-dot(y, y) / .0016); u = q - u; float along = dot(u, x);
    if (h < .35) { // the arm hangs
      float low = calm * smoothstep(.35, .15, h), face = smoothstep(.1, .6, dot(vec3(torso[0].z, torso[1].z, torso[2].z), sun)); open -= low * (1. - face) * smoothstep(.05, .20, pit);
      // The side of the sleeve that looks at the ribs, more of it when the sun stands beside him or behind him.
      if (a > .172) open -= low * clamp(.5 + 4. * (dot(normalize(u - x * along), normalize(vec3(-1., 0., 0.) + x * x.x)) - mix(1.20, mix(.45, .72, face), smoothstep(mix(.02, .065, face), mix(.07, .140, face), along))), 0., 1.);
      vec3 r = mat3(torso) * v * m; vec2 e = r.xz / max(.001, length(r.xz)); float deep = r.z + (r.z < 0. ? -.01 : .01), over = met(h, e), t;
      // Between a sleeve that hangs all the way down and the ribs the line follows the smooth form of the ribs: where one looks through the middle of the crease. On the side of the ribs lies a wedge of shade.
      if (h < -.82) {
        t = ((r.z > 0. ? .007 : -.022) - q.z) / deep; vec3 c = q + r * t; float f = c.x - mix(ribs(c.yz), o.x + e.x * (.007 - o.z), smoothstep(o.y - .050, o.y + .010, c.y)), thin = clamp((o.y + .010 - c.y) / .06, 0., 1.), end = 1.045 + .155 * smoothstep(-1., -.88, h), on = min(1., 2. * calm) * here * smoothstep(0., .5, over) * smoothstep(.034, .020, abs(t)) * smoothstep(.200, .190, along) * smoothstep(end - .004, end + .010, c.y) * smoothstep(1.318, 1.290, vR.y);
        pen = on * smoothstep(0., .25, thin) * smoothstep(.5, -.5, abs(f) / max(fwidth(f), 1e-5) - .52 * size.z * thin); open -= on * cut(-f) * cut(f + .011 * smoothstep(o.y - .015, o.y - .100, c.y));
      }
      // Above the point of an open gap the fold goes on for a finger's breadth.
      t = (o.z - q.z) / deep; vec2 j = (q + r * t).xy - o.xy - vec2(.002, -.006); float s = j.y / .038, b = j.x + .22 * j.y - .012 * s * (1. - s), wide = min(1. - s, 3. * s + .9); pen = max(pen, low * here * smoothstep(.5, 0., over) * smoothstep(.62, .48, e.x) * smoothstep(.07, .05, abs(t)) * smoothstep(0., .2, wide) * smoothstep(.5, -.5, abs(b) / max(fwidth(b), 1e-5) - .52 * size.z * wide));
    }
    // Where a lifted arm comes out of the lining the pen follows the round form of the arm, not the cloth. Its upper end inside the sleeve is a cone, which one sees when the arm is all the way up. Only the umpire has bare arms.
    if (h > .05) { u -= x * along; float t = length(u), f = fat > .011 ? .0400 : .0422 + .6 * fat, deep = dot(mat3(torso) * nn * m, u / t); t -= mix(f, min(f, .0162 + 1.18 * (along - .128)), smoothstep(.5, .9, h)); pen = max(pen, calm * smoothstep(.05, .20, h) * smoothstep(.2, -.1, deep) * step(.128, along) * step(along, .21) * step(t, .02) /* at the edge of this branch the slope of t is anything */ * smoothstep(.5, -.5, t / max(fwidth(t), 1e-5) - .95 * size.z)); }
    d -= .6 * pit;
  }
  if (vL * calm > .05) s.g = max(s.g, .5 + pleats(vR, vL * calm) * 40.);
  // Between the fingers and along the neck: a line as thin as the ink around him, which tapers off with its strength. Where the neck turns away it would only double the ink of the edge.
  if (vF.z > .02) { float w = max(fwidth(vF.y), 1e-5); s.r = max(s.r, (1. - smoothstep(-.5, .5, abs(fract(vF.y) - .5) / w - (.25 + clamp(.028 / w, .1 * size.z, .4 * size.z) * vF.z))) * smoothstep(.02, .3, vF.z) * (1. - smoothstep(.12, .3, w)) * (vK > .99 ? smoothstep(.45, .8, facing) : 1.)); }
  if (vT.y > .995) base = mix(base, a.rgb, a.a); if (vT.z > .995) base = mix(base, b.rgb, b.a);
  // A beard goes on where the picture of the face ends: the last column of the picture, up to the ear and a little further along the jaw.
  float bush = 0.; if (head && mane.w > .5 && vT.z < .995 && vP < .5 && vR.y < 1.560 && vR.z > -.016 && vR.z < .055) { float v = (vR.y - 1.43) / .19, e = smoothstep(-.002, .002, vR.z - .002 + .014 * smoothstep(1.512, 1.496, vR.y) - .10 * max(0., 1.468 - vR.y)); vec4 q = textureGrad(face, vec2(vR.x < 0. ? .006 : .994, 1. - (1. - v) * ${Z(ly)}), vec2(0., dFdx(v)), vec2(0., dFdy(v))); bush = q.a * e; base = mix(base, q.rgb, bush); }
  // ---- what a player wears: his number, stripes, the logo, stickers. All of it from where the point is at rest, in meters.
  float dot1 = max(length(dFdx(vR)), length(dFdy(vR))), shine = 1.;
  if (abs(vP - 1.) < .5) {
    float g = vR.x < 0. ? -1. : 1., a = vR.x * g, t = dot(vec2(a - .172, vR.y - 1.285), vec2(.7655, -.6434)), f = pattern(t, a, vR.y), k; if (worn.y < 4.5) f = min(f, dot(vec2(a - .172, vR.y - 1.285), vec2(.6434, .7655)) + .0722); k = drawnAt(f, dot1) * smoothstep(.02, .06, vT.x); /* none on the lining, where no light gets */ base = mix(base, pal[3].rgb, k); dull = mix(dull, dim[3], k); if (worn.y > 5.5 && vR.z > 0.) s.r = max(s.r, .8 * stroke(vR.x, .0026, dot1, .9) * smoothstep(.02, .06, vT.x));
    bool top = a > .166 || vR.y > 1.300, back = vR.z < 0.; float h = top ? ${Z(p.h)} : back ? ${Z(O.h)} : ${Z(l.h)}, u = vR.x;
    /* A number lies around the ribs: past the flat middle count along the cloth, not across the picture. */ if (a > .06) { vec2 d = vec2(a - .06, abs(vR.z) - .01); u = g * (.06 + length(d) * atan(d.x, max(0., d.y))); }
    f = top ? (vR.y > 1.262 ? number(vec2(-g * (vR.z + .012), .7071 * (vR.y - ${Z(p.y)} - a + ${Z(p.x)})), h, ${Z(p.step)}) : -.05) : number(back ? vec2(-u, vR.y - ${Z(O.y)}) : vec2(u, vR.y - ${Z(l.y)}), h, back ? ${Z(O.step)} : ${Z(l.step)});
    if (worn.w > .5 && vR.z > 0. && abs(vR.y - 1.287) < .022) f = max(f, signAt(vec2(vR.x - .088, vR.y - 1.287), 12., .034));
    k = drawnAt(f + .036 * h, dot1); base = mix(base, pal[15].rgb, k); dull = mix(dull, dim[15], k); k = drawnAt(f, dot1); base = mix(base, more[0], k); dull = mix(dull, faint[0], k);
  }
  if (garbed(1.) && vR.z > 0.) { /* Thick wool and a stiff breastplate make no folds. */ if (worn.y < -11.5 && worn.y > -12.5) s.g *= 1. - step(.022, vR.x) * smoothstep(1.128, 1.140, vR.y) * smoothstep(1.262, 1.250, vR.y); else if (worn.y < -4.5 && worn.y > -5.5) s.g *= step(.050 + .060 * smoothstep(1.00, 1.27, vR.y), abs(vR.x)); }
  if (garbed(2.) && worn.y < -2.5) s.g *= smoothstep(.125, .165, dot(vec2(abs(vR.x) - .172, vR.y - 1.285), vec2(.7655, -.6434))); // under the arm the folds of a sleeve are hidden
  if (garbed(1.)) { float line = 0.; vec3 b = base, d2 = dull; garb(vR, -worn.y, logo.w, Dye(more[0], faint[0]), Dye(more[3], faint[3]), Dye(pal[3].rgb, dim[3]), Dye(more[1], faint[1]), digits, dot1, b, d2, line); float lit_ = smoothstep(.02, .06, vT.x); base = mix(base, b, lit_); dull = mix(dull, d2, lit_); s.r = max(s.r, .8 * line * lit_); }
  if (abs(vP - 2.) < .5) { /* At the neck it is always the shirt underneath. */ float on = max(vR.x > 0. ? cover.x : cover.y, step(abs(vR.x), .1)), t = dot(vec2(abs(vR.x) - .172, vR.y - 1.285), vec2(.7655, -.6434)), k = on * drawnAt(.4700 - t, dot1); base = mix(pal[0].rgb, base, k); /* In the crook of a bent elbow the light at the edge would only scratch. */ pit = min(.5, vR.x > 0. ? tip.x : tip.y) * smoothstep(.110, .060, abs(t - .255)) * smoothstep(-.012, .012, vR.z + .008); dull = mix(dim[0], dull, k); s.r = max(s.r, on * stroke(t - .4660, .0012, dot1, 1.)); if (gloved()) { k = drawnAt(t - .4660, dot1); base = mix(base, pal[21].rgb, k); dull = mix(dull, dim[21], k); s.r = max(s.r, max(stroke(t - .4664, .0012, dot1, 1.), .6 * stroke(t - .4790, .0010, dot1, 1.))); } }
  if (abs(vP - 21.5) < .6) { /* The palm is lighter, and on a glove of another stuff: what looks to the inside, from the wrist on. */
    vec2 q = vec2(abs(vR.x) - .172, vR.y - 1.285); float a = dot(q, vec2(.7655, -.6434)) - .490, b = dot(q, vec2(.6434, .7655)), c = vR.z + .008, k = cut(min(vL, (a - .012 - 9. * c * c) * 14.)); base = mix(pal[21].rgb, pal[22].rgb, k); dull = mix(dim[21], dim[22], k);
    if (b > -.026 && dot1 < .004) { /* On a glove the mark of his school. On skin the lines which everybody sees when he turns his wrist: below the fingers, across, and around the ball of the thumb. */
      if (gloved()) { float j = k * drawnAt(signAt(vec2(vR.x < 0. ? c : -c, a - .054), logo.x, .050), dot1); base = mix(base, pal[21].rgb, j); dull = mix(dull, dim[21], j); }
      else {
        vec3 e = vec3(c + .030, c - .012, a - .006), f = vec3(a - .0630 - 10.5 * e.x * e.x, a - .0540 - .32 * e.y + 2.2 * e.y * e.y, (c - .0045 - 10.8 * e.z * e.z) / sqrt(1. + 466. * e.z * e.z)), g = vec3(smoothstep(-.044, -.026, c) * smoothstep(.013, -.006, c), smoothstep(-.027, -.008, c) * smoothstep(.041, .032, c), smoothstep(.003, .020, a) * smoothstep(.061, .050, a)) * k;
        s.r = max(s.r, .62 * smoothstep(.0040, .0015, dot1) * max(max(g.x * stroke(f.x, .0011 * g.x, dot1, .7), g.y * stroke(f.y, .0011 * g.y, dot1, .7)), g.z * stroke(f.z, .0012 * g.z, dot1, .7)));
      }
    }
  }
  if (abs(vP - 24.) < .5) { float k = worn.z * drawnAt(.0150 - abs(vR.z - .002), dot1) * step(.112, abs(vR.x)) * (worn.y < -4.5 ? step(vR.y, .80) : 1.); base = mix(base, more[2], k); dull = mix(dull, faint[2], k); }
  if (abs(vP - 6.) < .5) {
    vec2 q = sewn(vR); float k = drawnAt(max(q.x, q.y), dot1); base = mix(base, more[4], k); dull = mix(dull, faint[4], k); shine -= .6 * k;
    s.r = max(s.r, .55 * smoothstep(.0050, .0025, dot1) * max(stroke(q.x, .0010, dot1, .8), stroke(q.y, .0010, dot1, .8)));
  }
  if (abs(vP - 8.) < .5) {
    float g = vR.x < 0. ? -1. : 1., a = vR.x * g, f = worn.x < .5 ? -.05 : worn.x < 1.5 ? .0165 - a : worn.x < 2.5 ? .0056 - abs(a - .0125) : max(.0105 - a, .0030 - abs(a - .0188)), k; vec3 mould = pressed(vR); k = drawnAt(min(f, -mould.z), dot1); base = mix(base, pal[9].rgb, k); dull = mix(dull, dim[9], k);
    // Lines in the color of the shell, only darker: from a few steps away they are gone. What sticks on it covers them.
    k = smoothstep(.0040, .0020, dot1); base *= 1. - .42 * k * smoothstep(.10, .30, facing) * stroke(mould.x, .0016, dot1, 1.); f = drawnAt(-mould.y, dot1) * smoothstep(.0060, .0030, dot1); base = mix(base, vec3(.055, .065, .11), f); shine -= f;
    if (a > .05) {
      vec2 q = vec2((logo.z > .5 ? 1. : -g) * (vR.z + .010), vR.y - 1.6330); f = logo.y < 0. ? signAt(q, logo.x, .114) : max(signAt(q + vec2(.0270, -.004), logo.x, .080), signAt(q - vec2(.0270, .004), logo.y, .080)); k = drawnAt(f + .0036, dot1); base = mix(base, pal[9].rgb, k); dull = mix(dull, dim[9], k); k = drawnAt(f, dot1); base = mix(base, more[1], k); dull = mix(dull, faint[1], k);
    }
    vec3 q = sticker(vR); if (q.x >= 0. && q.x < badges) { f = signAt(q.yz, logo.w, .0158); k = drawnAt(f + .0011, dot1); base = mix(base, more[5], k); dull = mix(dull, faint[5], k); k = drawnAt(f, dot1); base = mix(base, more[3], k); dull = mix(dull, faint[3], k); }
    // In practice a strip of tape with his name goes around the brow, over everything else: 262 mm long, and a little higher in the middle, as tape lies on a round thing.
    if (named > .5) { f = atan(vR.x, vR.z + .010) * .546; vec4 t = texture2D(strip, vec2(.015 + .97 * (f + .5), .913 - .826 * (1.6880 - .0140 * f * f - vR.y) / .0358)); k = t.a * step(0., vR.z); base = mix(base, t.rgb, k); dull = mix(dull, dim[14], k); shine -= k; }
  }
  if (garbed(2.) && max(cover.x, cover.y) > .5) { float line = 0.; cuffs(vR, -worn.y, Dye(more[0], faint[0]), Dye(more[3], faint[3]), Dye(pal[3].rgb, dim[3]), dot1, base, dull, line); s.r = max(s.r, .8 * line); }
  if (garbed(3.) && (worn.y < -12.5 || worn.y < -3.5 && worn.y > -4.5)) { float k = shows(vR, -worn.y); s.r = max(s.r, .7 * stroke(k, .0018, dot1, .8)); k = drawnAt(-k, dot1); base = mix(base, pal[1].rgb, k); dull = mix(dull, dim[1], k); }
  if (garbed(3.) && worn.y < -11.5 && worn.y > -12.5) ribs_(vR, Dye(more[0], faint[0]), dot1, base, dull);
  if (garbed(24.) && worn.z > .5) { float k = drawnAt(.0130 - abs(vR.z - .002), dot1) * step(.112, abs(vR.x)) * (worn.y < -4.5 ? step(vR.y, .80) : 1.); base = mix(base, more[2], k); dull = mix(dull, faint[2], k); }
  if (garbed(14.) && worn.y < -4.5 && worn.y > -5.5 && logo.w > -.5 && abs(vR.x) > .11 && vR.z > .17 && vR.y > .75) { /* the school's mark on the head of the bass drum */ float k = drawnAt(signAt(vec2((vR.x < 0. ? 1. : -1.) * (vR.z - .470), vR.y - 1.080), logo.w, .330), dot1); base = mix(base, pal[16].rgb, k); dull = mix(dull, dim[16], k); }
  if (garbed(8.) && logo.w > -.5) { float k = drawnAt(badge(vR, logo.w), dot1); base = mix(base, more[4], k); dull = mix(dull, faint[4], k); }
  if (dirt > .01) { float f = soiled(vR) - (garbed(8.) ? .14 : 0.) /* a shell is smooth: little stays on it */, k = smoothstep(-.02, .02, f) * .55 + smoothstep(.10, .13, f) * .25; vec3 mud = mix(vec3(.33, .26, .18), vec3(.25, .33, .13), smoothstep(.45, .55, cloud(vR * 6. + 11.))); base = mix(base, mix(base * .72, mud, .72), k); dull = mix(dull, dim[7], k * .6); shine -= k; }
  // Shaved hair ends on the skin in short strokes, and just above them it is thinner. There the shade is still that of the face.
  // The light on a pair of glasses. In a small picture there is no room for it: it would take the whites of his eyes for company and leave him with four of them.
  if (abs(vP - 13.) < .5 && worn.y > -.5 && gloss > 0. && vR.z > .050 && abs(vR.y - 1.555) < .035) { float k = smoothstep(.0013, .0021, length(fwidth(vR)) * .7); base = mix(vec3(.875, .918, .965), pal[0].rgb, k); dull = mix(vec3(.80, .84, .96), dim[0], k); gloss *= 1. - k; }
  if (vQ.x > .004) { float w = fwidth(vQ.x), q = (atan(vR.x, vR.z + .01) * .11 + vR.y * .8) / .0031, t = fract(q), h = fract(sin(floor(q) * 12.99) * 437.6), e = vQ.x - .5 + (.17 * h * t * (1. - t) * 4. + .035 * sin(q * .37)) * smoothstep(.30, .06, w), k = smoothstep(-.7 * w, .7 * w, e); base = mix(mix(base, pal[25].rgb, .30 * smoothstep(-.7 * w, .7 * w, e + .30)), pal[25].rgb, k); dull = mix(dull, dim[25], k); gloss *= 1. - k; }
  // Between rows and braids lies the scalp, in the shadow of the hair. It begins a finger behind the hairline, softly.
  if (mane.x > 5.5 && head && abs(vP) < .5 && vQ.z < .5) { float a = abs(atan(vR.x, vR.z + .006)) * 57.296, k = smoothstep(.001, .011, vR.y - (1.641 - .012 * smoothstep(18., 41., a) - .085 * smoothstep(39., 71., a) + .020 * smoothstep(74., 90., a) - .068 * smoothstep(104., 140., a))); base = mix(base, pal[25].rgb, k); dull = mix(dull, dim[25], k); }
  // Hair of a few millimeters: small dark strokes, never quite the same, and towards the ears and the neck more and more skin between them. A line of light on it would make it a cap.
  if (gloss < 0. && mane.x > 2.9 && mane.x < 4.5 && vQ.x < .5) { float a = atan(vR.x, vR.z + .01) * .11, y = vR.y, w = max(fwidth(a), fwidth(y)); vec2 q = vec2(a / .0021, y / .0042 + .5 * mod(floor(a / .0021), 2.)); float h = fract(sin(dot(floor(q), vec2(12.99, 78.23))) * 437.6), f = smoothstep(.0021, .0009, w), k = mane.x > 3.5 ? .30 * smoothstep(1.625, 1.530, y) : .72 * smoothstep(1.652, 1.560, y) * step(length(vR - vec3(0., 1.600, -.006)), .1220); base = mix(base, pal[25].rgb, clamp(k + (h - .5) * .34 * f * smoothstep(0., .25, k), 0., 1.)); base *= 1. + (h - .5) * .16 * f; dull = mix(dull, dim[25], k); }
  float l = 1.; if (vK > .99) o = min(o, under(vR)); else if (gloss >= 0. && !head && vQ.z > -.5) o = min(o, self); if (vQ.z < -.5) { vec3 g = cross(dFdx(vR), dFdy(vR)); /* the edge of a cap, seen from below, has no light */ d = brim.x > 0. && g.y < -.7 * length(g) ? -1. : dot(dome(vR, gloss > 0.), sunIn); away = .33; } else if (vK < -.5) { d = dot(roof(vR), sunIn); away = .06; o = min(o, -2. - vK); }
  // On the neck the shade of the head and the shade of its own round flow into one shape. Near the head its round is worked out from the place, as in cloth.py, so that the edge has no corners. Below the hair at the back it turns into the light of the head.
  float nape = vK * smoothstep(1.452, 1.486, vR.y) * smoothstep(-.020, -.045, vR.z);
  if (vK > .99) { float e = .055 * (mix(d, dot(normalize(vec3(vR.x / .056, .16, (vR.z + .011) / .054)), sunIn), smoothstep(1.395, 1.425, vR.y)) - .08), h = clamp(.5 + .5 * (o - e) / .034, 0., 1.); l = cut(mix(mix(o, e, h) - .034 * h * (1. - h), nape > 0. ? .055 * (cheeks(vR) - .08) : 0., nape)); } else { float e = d; if (head || gloss < 0.) { e = vE.x; if (!close || gloss < 0. || abs(e - .05 - away * .95) < .05) e = cheeks(vR); } e = mix(e, mix(d, e, .6) + (s.g - .20) * .55, clamp(-gloss * 8. - 1., 0., 1.)) - .05 - away * .95;
    // On the shirt of a lifted arm the shade of its round and the shadows that fall on it flow into one shape as well.
    if (vL > 0. && vQ.z < -.1) { e *= .09; float k = .030 * min(1., 3. * vL), h = clamp(.5 + .5 * (o - e) / .030, 0., 1.); l = cut(mix(o, e, h) - k * h * (1. - h)); }
    // So do they on jersey, pants and arms of a player: no slivers of light between the two.
    else if (abs(vP - 1.) < .5 || abs(vP - 24.) < .5 || abs(vP - 2.) < .5) { e *= .075; float h = clamp(.5 + .5 * (o - e) / .034, 0., 1.); l = cut(mix(o, e, h) - .034 * h * (1. - h)); }
    else l = cut(e) * cut(o) * (gloss < 0. && !head ? mix(1., cut(self), smoothstep(.05, .28, -gloss)) : 1.); }
  // An ear is one flat shape, in the light or in the shade. Seen from the front it looks forward, from behind backwards.
  if (vQ.z > .5) { float g = sign(vR.x); vec3 e = vec3(.86 * g, .08, .50); if (dot(eyeIn - vec3(.082 * g, .143, -.018), e) < 0.) e = vec3(.42 * g, .08, -.90); l = step(.05, dot(e, sunIn)); }
  // No sun gets into a sleeve.
  if (vQ.z < -.1 && vQ.z > -.5 || abs(vP - 1.) < .5) l *= cut(vT.x - .10) * cut(open - .5);
  // The brim shades the face and all the hair below it.
  if (brim.x > 0. && vR.z > -.015 && (head || gloss < 0. || vQ.x > .004)) { float k = vE.y; if (!close || abs(k) < .5) k = shaded(vR); l *= cut(k); }
  if (head) { float k = .01; if (!close) k = nose(vR); else if (abs(vR.x) < .040 && vR.y > 1.490 && vR.y < 1.570 && vR.z > .045) k = min(k, nose(vR)); l *= cut(k); if (vT.z > .995) l *= smoothstep(-.0030, .0004, vR.y - 1.4258 - .36 * max(0., .078 - vR.z)); }
  // Drawn folds are shade in the light and a little deeper shade in the shade.
  float fold = cut(s.g - .5); vec3 dark = vT.z > .995 ? mix(dull, vec3(.87, .86, .97), b.a * (mane.w > .5 ? .9 : vU.y < .33 ? .45 : 1.)) : mix(mix(dull, .5 * dim[1] + .5, a.a * step(vQ.z, -.5)), vec3(.87, .86, .97), bush * .9), day = mix(mix(dark, vec3(1.), ${Z(vy)}), mix(warm, vec3(1.), vT.z > .995 ? .8 * b.a : vT.y > .995 ? .6 * a.a : .8 * bush), sunny), c = base * mix(dark * (1. - .12 * fold * (1. - l)), day, l * (1. - fold)); c = mix(c, c * mix(vec3(.40, .40, .47), vec3(.50, .32, .32), smoothstep(.10, .25, base.r - base.b)), s.r * .8); c = mix(c, mix(dull, vec3(1.), l * .8) * vec3(.98, .95, .88), s.b * .62);
  // Below the jaw it is a little darker still, so that a face in the shade keeps its chin.
  if (head || vK > .99) c *= 1. - vec3(.09, .125, .10) * (1. - l) * (head ? cut(1.4275 + .36 * (.078 - vR.z) - vR.y) : 1. - nape);
  // The rim is a line of light, three pixels wide on a phone: from the way the surface turns away one can tell how far the edge is. The back of a lock of hair has none.
  // The neck is a round post of 55 mm, so there the width comes from the size of a pixel (2 / 0.055 = 36): one smooth line, whatever the triangles do. A cheek is much wider.
  // On hair, whose locks are flat, it is counted from where they turn away, and on skin it is half light, half skin.
  float side = facing; float g = max(0., side); g *= g; float wide = (.9 + .9 * glow) * size.z, thin; bool flesh = vK > .99 || (head && gloss >= 0.);
  if (flesh) { vec3 x = dFdx(vW); x -= v * dot(x, v); thin = cut((head ? 21. : 36.) * wide * length(x) - g); } else { float x = gloss < 0. ? abs(facing) : g; thin = (1. - smoothstep(wide - .8, wide + .8, x / max(fwidth(x), 1e-5))) * (gloss < 0. ? 1. - smoothstep(0., .2, vQ.x) : 1.); }
  // Where the sleeve of a jacket and its trunk run into each other nothing stands before the sky: a line of light there would break into scratches.
  if (garbed(1.)) { vec2 q = vec2(vR.x, vR.z + .017); thin *= 1. - smoothstep(.100, .120, abs(vR.x)) * smoothstep(1.300, 1.270, vR.y); if (worn.y < -7.5 && worn.y > -8.5 && length(q) < .125) thin *= 1. - smoothstep(-.030, -.018, vR.y - 1.3670 + .0435 * pow(max(0., q.y / max(.001, length(q))), 1.6)); } if (garbed(2.) && max(cover.x, cover.y) > .5) thin *= max(smoothstep(-.030, .010, dot(vec2(abs(vR.x) - .172, vR.y - 1.285), vec2(.6434, .7655))), smoothstep(.27, .33, dot(vec2(abs(vR.x) - .172, vR.y - 1.285), vec2(.7655, -.6434))));
  if (thin * l * vQ.y > 0.) c = mix(c, flesh ? mix(rim, min(vec3(1.), base * day * 1.12), .5) : mix(rim, rim * rim, clamp(-gloss * 4., 0., 1.)), l * vQ.y * thin * (gloss < -.33 && gloss > -.4 ? .35 : 1.) * (vQ.z < -.5 ? smoothstep(.022, .046, vR.y - (gloss > 0. ? 1.40 : 1.58)) : 1.) * smoothstep(.05, .3, d) * smoothstep(-.4, -.15, side) * (glow + .4 * gloss) * (.3 + .7 * sunny) * (abs(vP - 1.) < .5 ? 1. - smoothstep(1.085, 1.120, vR.y) * smoothstep(1.310, 1.290, vR.y) * smoothstep(.112, .134, abs(vR.x)) * smoothstep(.215, .195, abs(vR.x)) - smoothstep(1.205, 1.235, vR.y) * smoothstep(.015, .045, vR.z) * smoothstep(.150, .120, abs(vR.x)) : 1.) * (vT.z > .995 ? smoothstep(.045, .070, abs(vR.x)) * (1. - smoothstep(.040, .015, vR.z) * smoothstep(1.490, 1.508, vR.y)) /* not where his cheek runs in behind the ear: there it was a scratch */ : 1. - min(1., 2. * pit)));
  // Hair catches the light where its strands lie square to it: a ring around the head. Every lock has its own piece of it, a crescent with pointed ends: s.g tells how far it is from the middle of the lock, and keeps below a half there.
  // On a shaved head it is only a soft sheen.
  if (gloss < -.1) {
    // Rings on a short cut: they run round the crown, never quite even, and come out as dark lines with a light one beside them.
    if (mane.x > .5 && mane.x < 1.5) { vec3 q = vR - vec3(.012, 1.700, -.045); float a = atan(q.x, q.z), r = length(q) + .0022 * sin(a * 5. + 1.) + .0014 * sin(a * 11.), t = fract(r / .0098), w = fwidth(r) / .0098, k = smoothstep(.75, .25, w) * smoothstep(.04, .30, vQ.x > 0. ? 1. - vQ.x : 1.); c = mix(c, c * mix(.62, .84, smoothstep(.10, .30, base.g)), k * (.65 + .35 * sin(a * 3. + r * 90.)) * smoothstep(.34, .06, abs(t - .5)) * .60); }
    if (mane.x > 4.5 && mane.x < 5.5 || abs(mane.x - 3.) < .1) { vec3 q = vR - vec3(0., 1.600, -.006); vec2 k = curls(q, mane.x > 4.5 ? .0125 : .0095, length(fwidth(vR)) * .7) * smoothstep(.1195, .1240, length(q)); c = mix(c, c * .62, k.x * .8); c = mix(c, c * 1.32 + .015, k.y * l * .7); }
    // The strands of a loc or a twist run round it.
    if (mane.x > 1.5 && mane.x < 2.9 && vU.x > .4629 && vU.x < .4961) { float u = vU.x * 30.12 - 13.94, d = ((1. - vU.y) * 1024. - 474.) / 150. * (mane.x > 2.2 ? 3.6 : 8.) + (mane.x > 2.2 ? .9 : .55) * u, w = fwidth(d); c = mix(c, c * .66, smoothstep(.55, .18, w) * smoothstep(.13 + w, .13 - w, abs(fract(d) - .5)) * .8); }
    if (mane.y > 0.) c *= mix(vec3(1.), vec3(.70, .70, .76), mane.y);
  }
  if (gloss < 0.) { vec3 h = normalize(sun + v + vec3(0., .55, 0.)); float k = dot(vec3(0., 1., 0.) - nn * nn.y, h) / max(.25, sqrt(1. - nn.y * nn.y)), q = min(1., s.g * 2.2); c = gloss > -.4 ? mix(c, c * 1.4 + vec3(.03, .03, .05), l * .7 * clamp(-gloss * 4., 0., 1.) * smoothstep(.72, 1., dot(nn, h))) : mix(c, c * 1.75 + vec3(.05, .055, .09), l * -1.7 * gloss * cut(.062 * (1. - q * q) - abs(k - .10 + .19 * q * q)) * cut(dot(nn, h) - .35)); }
  // Polished things: a streak of light, wider than high. A shell also mirrors where it is: the ground from below, the sky from above, and in the evening the lamps on both sides of the field.
  if (gloss > 0.) {
    vec3 q, sky = vec3(0., 1., 0.), to = sun, x; float h;
    if (vQ.z < -.5) {
      vec3 r = reflect(-v, nn); float low = drawnAt((-.10 - r.y) * .05, .05), high = drawnAt((r.y - .62) * .05, .05); c *= 1. - .13 * low * shine; c = mix(c, mix(haze, vec3(1.), .35), .10 * high * shine * (.4 + .6 * l));
      if (lamps > .5) { for (int i = 0; i < 2; i++) { vec3 to = i < 1 ? sun : normalize(vec3(-sun.x, sun.y * .9, sun.z * .6)), x = normalize(cross(to, vec3(0., 1., 0.))); vec2 u = vec2(dot(r, x), dot(r, cross(x, to))) / vec2(.088, .080); float on = step(0., dot(r, to)) * step(abs(u.x), i < 1 ? 3. : 2.) * step(abs(u.y), 1.), w = max(fwidth(u.x), fwidth(u.y)); c = mix(c, vec3(1., .985, .94), on * shine * (i < 1 ? .95 : .55) * smoothstep(.34 + .6 * w, .34 - .6 * w, length(fract(u) - .5))); c += on * .05 * shine; } }
      nn = normalize(dome(vR, true)); v = eyeIn; to = sunIn; sky = skyIn;
    }
    /* Up is up in the world, not up in his head: when he bends forward the streak stays what it is. */ vec3 m = normalize(to + v + .8 * sky); q = nn - m; x = normalize(cross(sky, v));
    vec2 u = vec2(dot(q, x), vQ.z < -.5 ? .64 * dot(q, cross(m, normalize(cross(sky, m)))) : dot(q, sky)); h = length(u * vec2(.5, 1.35));
    if (vQ.z < -.5) { u.x *= dot(to, x) < 0. ? -1. : 1.; u.y += 1.15 * u.x * u.x; h = min(length(vec2(max(0., abs(u.x + .03) - .150), u.y * 1.15)) + .070, length(vec2(max(0., abs(u.x - .235) - .012), u.y * 1.15)) + .076); }
    c = mix(c, vec3(1.), l * shine * (.4 + .6 * sunny) * (vQ.z < -.5 ? 1. - .75 * lamps : 1.) * cut(mix(.035, .115, gloss) - h) * mix(.35, .90, gloss));
  }
  c = mix(c, vec3(.078, .110, .200), pen);
  gl_FragColor = put(air(c, distance(cameraPosition, vW)), 1.);${Cy}}`,n2=`${xy}
invariant gl_Position;
void main() { mat4 m = hang(); vec4 w = seen(m, grown()); gl_Position = projectionMatrix * viewMatrix * fore(w); }`,r2=`${xy}
uniform vec4 brim, worn, pal[26]; uniform vec3 sun, dim[26], ink[26]; uniform vec2 cover, bend; uniform vec4 fold; varying vec3 vC; varying vec4 vL; varying float vZ;
/** A nose gets a line only when one sees it from the side. Before that it is drawn on the face, and its shade tells the rest. */
float ridge(vec3 p) { return mod(tag.y, 4.) > 1.5 ? smoothstep(.0205, .0165, abs(p.x)) * smoothstep(.0960, .0985, p.z) * smoothstep(1.4985, 1.5015, p.y) * smoothstep(1.5700, 1.5600, p.y) * (1. - smoothstep(.66, .80, abs(eyeIn.x) / max(.01, length(eyeIn.xz)))) : 0.; }
/** In the crook of a bent elbow both halves of the arm sink into each other. There the ink would come through as specks: it is only shade. */
float crook(vec3 p) { float x = abs(p.x), t = dot(vec2(x - .172, p.y - 1.285), vec2(.7655, -.6434)); return abs(tag.x - 1.) < .5 ? 0. : (p.x > 0. ? bend.x : bend.y) * step(.2, x) * smoothstep(.110, .065, abs(t - .255)) * smoothstep(-.012, .012, p.z + .008); }
/** The same in the groin of a lifted thigh and in the hollow of a bent knee. */
float hollow(vec3 p) { float x = abs(p.x); return max((p.x > 0. ? fold.x : fold.y) * smoothstep(.085, .050, abs(.4472 * (x - .092) - .8944 * (p.y - .835))) * smoothstep(.012, .035, p.z) * smoothstep(.170, .145, x), (p.x > 0. ? fold.z : fold.w) * smoothstep(.090, .050, abs(p.y - .465)) * smoothstep(.012, -.012, p.z)); }
/** The soft rings of a lifted sleeve hide one another by a few millimeters. That is no edge, only its hem and its outline are. */
float rings(vec3 p) { vec3 q = vec3(abs(p.x) - .172, p.y - 1.285, p.z + .013); float t = dot(q.xy, vec2(.7655, -.6434)); return smoothstep(.1, .4, p.x < 0. ? lift.y : lift.x) * smoothstep(-.06, .01, t) * smoothstep(.195, .175, t) * smoothstep(.130, .100, length(vec2(dot(q.xy, vec2(.6434, .7655)), q.z))); }
/** On a lifted sleeve only what turns away from the eye is an edge. A line that runs on into the cloth goes over into its shade, or it would break up there. And when the arm points at the camera its own outline begins softly where it comes out of the lining. */
float quiet(vec3 w, vec3 nn) {
  float h = spot.x < 0. ? lift.y : lift.x; if (calm < .05 || h < .01 || abs(spot.x) < ${Z(.18/X)} || spot.y > ${Z(1.36/X)}) return 1.;
  vec2 q = vec2(abs(spot.x) * ${Z(X)} - .172, spot.y * ${Z(X)} - 1.285); float t = dot(q, vec2(.7655, -.6434)); vec3 e = normalize(cameraPosition - w); int i = spot.x < 0. ? 2 : 0; h = calm * smoothstep(.05, .30, h); float to = dot(normalize(arms[i + 1] - arms[i]), mat3(torso) * e);
  if (abs(tag.x - 1.) < .5) return 1. - h * smoothstep(.10, .40, to) * smoothstep(.35, .65, abs(dot(nn, e))) * smoothstep(.02, .08, t);
  return t > .19 || abs(dot(q, vec2(.6434, .7655))) > .09 ? 1. : 1. - h * smoothstep(.45, .75, to) * smoothstep(.190, .155, t);
}
${M(`worn`,`spot.y * ${Z(X)}`)}
void main() {
  mat4 m = hang(); int k = kind(); vec4 w = fore(seen(m, grown())); vec3 nn = normalize(mat3(m) * push.xyz); vec4 v = viewMatrix * w, c = projectionMatrix * v, e = projectionMatrix * viewMatrix * vec4(w.xyz + nn * .01, 1.);
  vec2 d = (e.xy / e.w - c.xy / c.w) * size.xy; d /= max(length(d), 1e-4); float px = size.y * .5 * projectionMatrix[1][1] / c.w, r = size.z / 3.;
  // A pen presses harder on the side away from the light.
  vec2 tip = vec2(abs(spot.x) * ${Z(X)} - .173, spot.y * ${Z(X)} - 1.193); // in the point of the armpit both edges get thin
  float none = 1. - crease(spot.xyz * ${Z(X)}, cameraPosition - w.xyz), less = quiet(w.xyz, nn); if (k != 1) none *= less * (1. - crook(spot.xyz * ${Z(X)})); if (k == 24 || k == 5) none *= 1. - hollow(spot.xyz * ${Z(X)});
  if (k == 0 && tag.y > 15.5) none *= 1. - smoothstep(.06, .20, -eyeIn.y) * smoothstep(${Z(-.012/X)}, ${Z(-.004/X)}, spot.z) * smoothstep(${Z(1.528/X)}, ${Z(1.52/X)}, spot.y); // from below the line of the lobe runs out on the cheek, without a hook
  float wide = clamp(.0052 * px, 1.2 * r, 3. * r) * push.w * (k == 1 ? 1. - .6 * smoothstep(.35, .15, spot.x < 0. ? lift.y : lift.x) * exp(-dot(tip, tip) / .00025) : 1.) * (1.08 - .3 * dot(nn, sun)) * (1. - ridge(spot.xyz * ${Z(X)})) * none; c.xy += d * wide * 2. / size.xy * c.w;
  // Set back a little, so that small steps inside the figure get a thinner line or none.
  float z = v.z - .0025 - (k == 1 ? .020 * max(1. - less, rings(spot.xyz * ${Z(X)})) : 0.) + (mod(tag.w, 2.) > .5 ? (.008 * smoothstep(.06, .20, -eyeIn.y) + .010 * smoothstep(.40, .52, -eyeIn.y)) * smoothstep(${Z(1.505/X)}, ${Z(1.475/X)}, spot.y) : 0.) /* the jaw seen from below lies right on the neck */ + (k == 1 && abs(spot.x) > ${Z(.18/X)} ? .007 * smoothstep(.2, .6, push.w) * smoothstep(.60, .42, abs(dot(nn, normalize(cameraPosition - w.xyz)))) * smoothstep(-.15, -.6, spot.x < 0. ? lift.y : lift.x) : 0.); /* the edge of a hanging sleeve lies right on the ribs */ c.z = (projectionMatrix[2][2] * z + projectionMatrix[3][2]) / -z * c.w;
  // Where there is no line the inside of the cloth shows: in its shade, not black.
  float skin = step(.5, bared()); vC = mix(mix(pal[k].rgb * dim[k], pal[25].rgb * dim[25], skin) * .9, k == 2 && abs(spot.x) > .1 && (spot.x > 0. ? cover.x : cover.y) < .5 ? ink[0] : ink[k], smoothstep(.02, .2, push.w * none) * less); vZ = distance(cameraPosition, w.xyz); gl_Position = c;
  // Into a cap or a helmet that he has in his hand one looks from below. There it is no line but its inside, and only the edge stays a line.
  vL = brim.x < .001 && k == 8 ? vec4(spot.xyz * ${Z(X)} - vec3(0., 1.634, 0.), smoothstep(.22, .52, abs(dot(nn, normalize(cameraPosition - w.xyz))))) : vec4(0.);
}`,i2=`precision highp float; uniform vec4 brim, pal[26]; uniform vec3 dim[26]; varying vec3 vC; varying vec4 vL; varying float vZ; ${Sy}
/** The inside of a cap: a light band for the sweat, above it six pieces of cloth with a tape over each seam, and the deeper the darker. */
vec3 lining() { vec3 c = pal[8].rgb * dim[8]; float r = length(vL.xz), d = abs(sin(3. * atan(vL.x, vL.z))) * r / 3., w = fwidth(d) + .0006, tape = (1. - smoothstep(.0024, .0024 + w, d)) * min(1., .0024 / w); c *= mix(.92, .56, smoothstep(.02, .115, vL.y)); c = mix(c, c * .6 + .16 * dim[8], tape * smoothstep(.004, .016, r)); return mix(c, mix(pal[8].rgb, vec3(.93, .90, .84), .74) * mix(dim[8], vec3(1.), .3) * .92, smoothstep(.0305, .0285, vL.y)); }
/** The inside of a helmet: dark, with pale pads in a ring and one in the crown. */
vec3 pads() {
  float a = atan(vL.x, vL.z) / 6.2832 * 8., r = length(vL.xz), f = min(.40 - abs(fract(a) - .5), min((vL.y + .115) * 9., (.055 - vL.y) * 9.)), top = .062 - length(vec2(r, max(0., .075 - vL.y))), k = max(smoothstep(-.02, .02, f), smoothstep(-.003, .003, top));
  return mix(pal[23].rgb * dim[23] * .8, vec3(.60, .63, .68) * dim[23] * mix(.95, .72, smoothstep(-.02, .10, vL.y)), k);
}
void main() { gl_FragColor = put(air(vL.w > .001 ? mix(vC, brim.w < 0. ? pads() : lining(), vL.w) : vC, vZ), 1.);${Cy}}`,a2=`sunny > .5 ? sun : vec3(.2 * sun.x, .96, .4 * sun.z)`,o2=`mix(vec3(1.), gloom, sunny > .5 ? 2. * sunny - 1. : .5 - sunny)`,s2=`${xy}
uniform vec3 sun; uniform float sunny;
void main() { vec4 w = seen(hang(), grown()); vec3 to = ${a2}; vec2 q = w.xz - to.xz * max(0., w.y) / to.y; gl_Position = projectionMatrix * viewMatrix * vec4(q.x, .008, q.y, 1.); }`,c2=`precision highp float; uniform vec3 gloom; uniform float sunny; void main() { gl_FragColor = vec4(${o2}, 1.); }`,l2=(e,t)=>t.reduce((e,[t,n])=>e.split(t).join(n),e),u2=[e2,t2.slice(t2.lastIndexOf(`void main() {`))],d2=[[`abs(tag.x - 1.) < .5`,`false`],[`abs(tag.x - 1.) > .5`,`true`],[`k == 1 && calm > 0.`,`false`],[`k == 1 ?`,`false ?`]],f2=[[`mod(tag.w, 2.) > .5`,`false`],[`mod(tag.y, 8.) > 3.5`,`false`],[`calm > .99 && vR.y > 1.36`,`false`]],p2=[...d2,[`calm < .05`,`true`],[`k == 2 ||`,`false ||`],[`dot(vN, sun), 0.)`,`dot(normalize(mat3(m) * push.xyz), normalize(cameraPosition - vW)), 0.)`]],m2=`float side = facing;`,h2=[[m2,`float side = vS.z;`]],g2=[[`bool head = vT.w > 1.;`,`const bool head = false;`],[`calm < 0.`,`false`],[`vK > .99`,`false`],[`vK < -.5`,`false`],[`vT.z > .995`,`false`],[`vQ.z > .5`,`false`],[`vQ.z < -.5`,`false`],[`vQ.z > -.5`,`true`],[`vQ.x > .004`,`false`],[`gloss < 0.`,`false`],[`gloss >= 0.`,`true`]],_2=[[`head ? vT.w - 2. : vT.w`,`0.`],[`gloss > 0.`,`false`],...g2],v2=`calm > .05 && vQ.z < -.1 && vQ.z > -.5`,y2=`vL * calm > .05`,b2=`abs(vK - .5) < .2`,x2=[[v2,`false`],[y2,`false`],[`vL > 0.`,`false`],[`vQ.z < -.1`,`false`],[`vS.w`,`0.`]],S2=`abs(vP - 1.) < .5`,C2=`abs(vP - 2.) < .5`,w2=`abs(vP - 24.) < .5`,T2=`abs(vP - 8.) < .5`,E2=`abs(vP - 6.) < .5`,e4=[[`abs(vP - 4.) < .5`,`false`],[`abs(vP - 5.) < .5`,`false`]],t4=`dirt > .01`,n4=(...e)=>[S2,C2,w2,T2,E2].map(t=>[t,String(e.includes(t))]),r4=[...n4(),...e4,[t4,`false`]],i4=[...n4(C2).filter(([e])=>e!==C2),...e4,[t4,`false`]],a4=[[`abs(vP - 21.5) < .6`,`false`]],o4=(e=[],t=[])=>[[...e,[`int k = kind();`,`const int k = 1;`],[`abs(tag.x - 1.) < .5`,`true`],[`abs(tag.x - 1.) > .5`,`false`],...f2],[...t,...r4,...a4,[b2,`false`],[`vQ.z < -.1`,`true`],[`vF.z > .02`,`false`],[`vT.y > .995`,`false`],..._2]],s4=[[`garbed(1.)`,`false`],[`garbed(2.)`,`false`],[`garbed(3.)`,`false`],[`garbed(8.)`,`false`],[`garbed(14.)`,`false`],[`garbed(24.)`,`false`]],c4={body:[p2,[...s4,[m2,`float side = head ? facing : vS.z;`],[`b > -.026 && dot1 < .004`,`false`],...x2,[b2,`false`],[`vK < -.5`,`false`]]],jersey:[[[`int k = kind();`,`const int k = 1;`],...p2,...f2],[...s4,...h2,...n4(S2),...e4,...a4,...x2,[b2,`false`],[`vF.z > .02`,`false`],[`vT.y > .995`,`false`],..._2]],hands:[[...p2,...f2],[...s4,...r4,...x2,[`vT.y > .995`,`false`],[`vF.x > .995`,`false`],..._2]],limbs:[[...p2,...f2],[...s4,...h2,...a4,[S2,`false`],[T2,`false`],...x2,[b2,`false`],[`vF.z > .02`,`false`],...g2]],shell:[[[`int k = kind();`,`const int k = 8;`],...p2,...f2],[...s4,...n4(T2),...e4,...a4,...x2,[b2,`false`],[`vF.z > .02`,`false`],[`vF.x > .995`,`false`],[`vT.y > .995`,`false`],[`brim.x > 0. && g.y`,`false && g.y`],[`gloss > 0.`,`true`],[`vQ.z < -.5`,`true`],[`vQ.z > -.5`,`false`],...g2.filter(([e])=>!e.startsWith(`vQ.z < -.5`)&&!e.startsWith(`vQ.z > -.5`))]],rest:[p2,[...s4,...r4,...a4,...x2,[b2,`false`],[`calm < 0.`,`false`],[`vK < -.5`,`false`],[`vQ.z < -.5`,`false`]]],civil:[[],[...i4,...a4,[v2,`false`],[`if (vQ.z < -.1 && vQ.z > -.5) { float k = calm`,`if (false) { float k = calm`],[y2,`false`],[b2,`false`],[`vS.w`,`0.`]]],slacks:[[...d2.slice(2),...f2],[...i4,...a4,...x2,[b2,`false`],[`vF.z > .02`,`false`],[`vT.y > .995`,`false`],...g2]],capped:[d2.slice(2),[...r4,...a4,...x2,[b2,`false`],[`calm < 0.`,`false`]]],chest:o4([[`a < .176`,`true`]],[[v2,`false`],[y2,`false`]]),hang:o4([[`h < .001`,`true`]],[[`h < .35`,`true`],[`h > .05`,`false`],[y2,`false`],[`vL > 0.`,`false`],[`.06 + .2 * vL`,`.06`],[`min(1., 3. * vL) * smoothstep(1.03, 1.10, vR.y) * smoothstep(.08, .11, abs(vR.x))`,`0.`]]),shirt:o4([],[[`h < .35`,`true`],[`h < -.82`,`false`]]),lift:o4([[`h < .001`,`false`],[`h > -.01`,`true`]],[[`h < .35`,`false`],[`h > .05`,`true`],[`vL > 0.`,`true`]]),ball:[[...p2,...f2],[...s4,...h2,...r4,...a4,...x2,[b2,`false`],[`vT.y > .995`,`false`],[`vF.x > .995`,`false`],...g2]]};function l4(e){let t=e,n=Object.fromEntries(Object.entries(c4).map(([e,[n,r]])=>[e,new pf({name:e,uniforms:t,vertexShader:l2(e2,n),fragmentShader:t2.replace(u2[1],()=>l2(u2[1],r)),stencilWrite:!0,stencilRef:1,stencilZPass:er})])),r=[...p2,[`k != 1`,`true`],[`k == 1 &&`,`false &&`]],i=(e,n)=>new pf({name:e,uniforms:t,vertexShader:l2(n2,n),fragmentShader:`void main() { gl_FragColor = vec4(1.); }`,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:4}),a=(e,n)=>new pf({name:e,uniforms:t,vertexShader:l2(r2,n),fragmentShader:i2,side:1}),o=(e,n)=>new pf({name:e,uniforms:t,vertexShader:l2(s2,n),fragmentShader:c2,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,blending:5,blendSrc:208,blendDst:200,stencilWrite:!0,stencilFunc:517,stencilRef:1,stencilFail:En,stencilZFail:En,stencilZPass:er}),s={...n,deep:i(`deep`,r),line:a(`line`,r),cast:o(`cast`,r),looseDeep:i(`looseDeep`,[]),looseLine:a(`looseLine`,[]),looseCast:o(`looseCast`,[])};for(let e of[...Object.values(n),s.line,s.looseLine])e.onBeforeCompile=e=>{e.outputColorSpace===`srgb`&&(e.fragmentShader=e.fragmentShader.replace(/vec4 put\(.*/,`vec4 put(vec3 c, float a) { return vec4(clamp(c, 0., 1.), a); }`).replace(Cy,`
`))};return s}function u4(e,t=10){let n=[];for(let r=0;r<e.length-1;r++){let i=e[Math.max(0,r-1)],a=e[r],o=e[r+1],s=e[Math.min(e.length-1,r+2)];for(let e=0;e<t;e++){let r=e/t,c=r*r,l=c*r,u=e=>.5*(2*a[e]+(o[e]-i[e])*r+(2*i[e]-5*a[e]+4*o[e]-s[e])*c+(3*a[e]-i[e]-3*o[e]+s[e])*l);n.push([u(0),u(1)])}}return n.push(e[e.length-1]),n}function Q(e,t,n,r){let i=u4(t),a=i.length-1,o=[],s=[];i.forEach((e,t)=>{let r=i[Math.max(0,t-1)],c=i[Math.min(a,t+1)],l=Math.hypot(c[0]-r[0],c[1]-r[1])||1,u=t/a*(n.length-1),d=Math.min(n.length-2,Math.floor(u)),f=(n[d]+(n[d+1]-n[d])*(u-d))/2,p=-(c[1]-r[1])/l*f,m=(c[0]-r[0])/l*f;o.push([e[0]+p,e[1]+m]),s.push([e[0]-p,e[1]-m])}),e.fillStyle=r,e.beginPath(),o.forEach((t,n)=>n?e.lineTo(t[0],t[1]):e.moveTo(t[0],t[1]));for(let t of s.reverse())e.lineTo(t[0],t[1]);e.closePath(),e.fill()}var d4=(e,t,n,r,i,a,o=0)=>{e.fillStyle=a,e.beginPath(),e.ellipse(t,n,Math.max(.1,r),Math.max(.1,i),o,0,7),e.fill()},f4=448,p4=512,$=f4/2,m4=.166,h4=[-1,-.8,-.4,.1,.62,1],g4=[{w:55,x:105,y:197,up:[11,-12,-30,-33,-23,-3],dn:[11,18,24,25,18,3],lash:1,tip:7,hairs:0,fold:[6,11,9],r:25.5,tall:1.2,under:.5,beams:!0},{w:59,x:107,y:200,up:[13,1,-12,-17,-16,-9],dn:[13,16,17,14,7,-4],lash:1.12,tip:9,hairs:0,r:22.5,tall:1.22,under:.35},{w:53,x:105,y:196,up:[10,-21,-40,-42,-29,3],dn:[10,23,32,33,26,8],lash:.82,tip:5,hairs:0,fold:[6,11,7],r:31.5,tall:1.24,under:.6},{w:56,x:104,y:194,up:[2,-19,-32,-30,-12,15],dn:[2,13,23,27,27,19],lash:.92,tip:6,hairs:0,fold:[6,11,13],r:26.5,tall:1.18,under:.6,beams:!0},{w:58,x:107,y:199,up:[19,-2,-23,-32,-30,-17],dn:[19,23,25,20,9,-9],lash:1.2,tip:10,hairs:0,fold:[5,9,11],r:24.5,tall:1.2,under:.4,beams:!0},{w:57,x:105,y:199,up:[9,-12,-18,-19,-17,-1],dn:[9,18,24,25,19,4],lash:1.28,tip:7,hairs:0,fold:[13,11,6],r:24.5,tall:1.18,under:.55},{w:66,x:111,y:199,up:[14,-4,-21,-26,-20,-6],dn:[14,19,21,19,11,-1],lash:1,tip:11,hairs:0,fold:[12,13,11],r:24.5,tall:1.2,under:.45,beams:!0},{w:41,x:97,y:198,up:[6,-13,-25,-26,-18,1],dn:[6,13,19,20,15,5],lash:1.02,tip:5,hairs:0,r:22,tall:1.16,under:.3}],_4=[{w:61,h:15,arch:6,peak:.25,slant:2,y:121},{w:57,h:9.5,arch:13,peak:.15,slant:1,y:117},{w:65,h:24,arch:5,peak:.2,slant:3,y:123,wild:!0},{w:63,h:14,arch:3,peak:.5,slant:13,y:122},{w:43,h:20,arch:6,peak:0,slant:0,y:119},{w:66,h:21,arch:15,peak:.42,slant:7,y:123,wild:!0},{w:58,h:14,arch:9,peak:-.15,slant:-9,y:117},{w:71,h:11.5,arch:2,peak:.3,slant:5,y:125}],v4=[{w:1,full:.5,lift:0,teeth:`up`,like:0,flesh:.3},{w:.86,full:1,lift:1,teeth:`all`,like:1,flesh:.55},{w:1.16,full:.25,lift:5,teeth:`fang`,like:2,flesh:.12},{w:1.06,full:.7,lift:-3,teeth:`all`,like:3,flesh:.35},{w:1,full:1.3,lift:1,teeth:`all`,like:1,flesh:1},{w:1.16,full:1.15,lift:2,teeth:`up`,like:0,flesh:.9},{w:.84,full:.1,lift:0,teeth:`up`,like:0,flesh:0},{w:.93,full:.9,lift:3,teeth:`up`,like:3,flesh:.7}],y4={eye:`open`,open:1,more:0,low:0,knit:0,droop:0,gaze:[0,0],pupil:1,iris:1,lift:0,inner:0,outer:0,close:0,odd:0,blush:0,wet:0,spark:1,free:0},b4={calm:y4,fierce:{...y4,open:.94,low:.2,knit:.7,pupil:.8,iris:.94,lift:15,inner:16,outer:-8,close:8,blush:.22},shout:{...y4,open:1.02,more:2,low:.08,knit:.66,pupil:.66,iris:.88,lift:9,inner:21,outer:-14,close:10,blush:.8},smile:{...y4,eye:`arc`,low:.4,lift:-8,inner:-3,outer:3,blush:.6},sad:{...y4,open:.6,knit:-.66,droop:13,gaze:[2,15],lift:10,inner:-31,outer:11,close:8,blush:.12,wet:.4,spark:.8},shut:{...y4,eye:`shut`,lift:5,inner:-27,outer:12,close:13,blush:.9,wet:1},grit:{...y4,eye:`press`,lift:22,inner:20,outer:-4,close:14,blush:.95},cry:{...y4,open:.94,more:5,low:.06,knit:-.45,droop:7,gaze:[0,-2],pupil:1.05,lift:2,inner:-29,outer:13,close:9,blush:.95,wet:1,spark:1.1},tired:{...y4,open:.26,low:.1,knit:-.2,droop:8,gaze:[0,10],lift:13,inner:-23,outer:7,close:12,blush:.34,spark:.6},joy:{...y4,eye:`arc`,lift:-12,inner:-4,outer:3,blush:.95,wet:1},wow:{...y4,open:1.18,more:13,low:-.12,pupil:.52,iris:.84,lift:-22,inner:-5,outer:2,free:1},sing:{...y4,open:.9,low:.36,knit:.1,gaze:[0,-6],lift:-4,inner:5,outer:-5,close:1,blush:.5,wet:.3,spark:1.35},hum:{...y4},loud:{...y4,eye:`shut`,lift:-9,inner:-5,outer:-2,close:4,blush:.9,wet:.2},moved:{...y4,open:.9,more:2,low:.62,gaze:[0,-5],lift:-9,inner:-8,outer:1,close:3,blush:.95,wet:1,spark:1.5},red:{...y4,open:.8,low:.2,knit:-.34,droop:5,gaze:[0,1],lift:4,inner:-17,outer:6,close:5,blush:.9,wet:.5,spark:1.15},away:{...y4,open:.74,low:.16,knit:-.36,droop:6,gaze:[0,5],aside:17,lift:5,inner:-15,outer:6,close:5,blush:.9,wet:.6,spark:1.1},held:{...y4,open:.8,low:.3,knit:.16,gaze:[0,-2],lift:9,inner:-7,outer:3,close:13,blush:.95,wet:1,spark:1.35},glad:{...y4,open:.8,low:.72,gaze:[0,-3],lift:-3,inner:-19,outer:5,close:4,blush:.95,wet:1,spark:1.5},sure:{...y4,open:.86,low:.3,knit:.24,lift:6,inner:8,outer:-5,close:2,odd:-16,spark:1.1},worry:{...y4,open:1.04,more:2,knit:-.3,droop:5,gaze:[0,2],aside:11,pupil:.8,iris:.95,lift:0,inner:-27,outer:9,close:12,blush:.06,spark:.9},pride:{...y4,open:.86,low:.52,gaze:[0,-3],lift:-8,inner:1,outer:-1,blush:.42,spark:1.35},shame:{...y4,open:.56,low:.06,knit:-.4,droop:9,gaze:[0,17],aside:13,lift:6,inner:-21,outer:8,close:7,blush:1.15,spark:.7}},x4={...b4.cry,eye:`press`,lift:12,inner:-16,outer:9,close:14},S4={...b4.cry,open:.62,more:0,low:.3,gaze:[0,9],droop:11},C4={...b4.sing,eye:`shut`,lift:-9,inner:-3,outer:-1,close:2,wet:0},w4={...b4.sing,open:.86,low:.95,knit:0,lift:-11,inner:1,outer:1,blush:.7},T4={...b4.sad,open:.9,more:2,gaze:[2,9],droop:15},E4={...b4.smile,eye:`open`,open:.92,low:1.12,lift:-9,inner:2,spark:1.2},e3={smile:{...b4.smile,eye:`arc`,lift:-11,inner:-2,outer:4,blush:.8},pride:{...b4.pride,open:.8,low:.86,lift:-13,inner:3,outer:1,blush:.6},shame:{...b4.shame,open:.5,gaze:[0,24],aside:17,inner:-24}},t3=(e,t,n)=>e+(t-e)*n,n3=(e,t)=>{e.beginPath(),t.forEach((t,n)=>n?e.lineTo(t[0],t[1]):e.moveTo(t[0],t[1]))},r3=(e,t,n)=>{n3(e,t),e.closePath(),e.fillStyle=n,e.fill()},i3=`#19121a`,a3=`#fbf9f5`,o3=`#fcfaf5`,s3=`#e2f1ff`,c3=1.05,l3=[0,.8,.64,.3,.04,0],u3=[0,.02,.2,.5,.8,0];function d3(e,t,n,r,a,o){let{x:s,b:c,fine:l}=e,u=t.w,d=Math.min(1,Math.max(0,(c-1.7)/1.2))*Math.min(1,Math.max(0,(e.dark-.4)/.3)),f=t.lash*c*(1-.16*d),p=o&&r.eye===`open`?`shut`:r.eye,m=(t.dn[3]-t.up[3])/60,h=(e,t)=>t3(t[0],t[5],(h4[e]+1)/2),g=(t,n)=>{e.some&&r3(s,[...u4(t),...u4([...t].reverse().map((e,t)=>[e[0],e[1]-n[5-t]]))],e.line+`1e`)};if(s.save(),s.translate($+a*t.x,t.y),s.scale(a,1),p===`shut`){let n=h4.map((e,n)=>[e*u*(n===5?1.08:.97),h(n,t.dn)+(t.dn[n]-h(n,t.dn))*.9+3]);g(n,[0,12,19,22,17,2]),Q(s,n,[1.6*f,5*f,8*f,9.6*f,9.4*f,1.4*f],i3);for(let e=0;e<1+t.hairs;e++){let t=.8-e*.22;Q(s,[[u*t,t3(n[3][1],n[4][1],Math.min(1,(t-.1)/.52))+1],[u*t+5,n[4][1]+7],[u*t+11,n[4][1]+9]],[4*f,3*f,.6*f],i3)}l&&Q(s,n.slice(1).map((e,t)=>[e[0],e[1]-[13,19,22,20,15][t]]),[.6,2.2,2.6,2.2,.6],e.line+`99`),s.restore();return}if(p===`arc`){let n=.7+.34*m,r=(t.up[5]-t.up[0])*.32;Q(s,[[-u*.94,14-r*.3],[-u*.58,-8*n],[-u*.05,-19*n],[u*.52,-12*n+r*.5],[u*1.04,14+r]],[1.8*f,7.6*f,10.8*f,11*f,1.6*f],i3),l&&(Q(s,[[-u*.44,24],[0,28],[u*.52,23]],[.6,2.8,.6],e.line+`88`),t.fold&&Q(s,[[-u*.5,-27*n],[0,-35*n],[u*.6,-27*n]],[.6,2.4,.6],e.line+`80`)),s.restore();return}if(p===`press`){Q(s,[[-u*.92,17],[-u*.5,15],[-u*.05,7],[u*.5,1],[u*1.04,-2]],[2*f,8.4*f,10.8*f,10.4*f,2*f],i3),e.some&&(Q(s,[[u*1.02,-13],[u*1.14,-17],[u*1.3,-26]],[.8,3*c,.6],e.line+`a8`),Q(s,[[u*1.04,11],[u*1.17,15],[u*1.31,24]],[.8,3*c,.6],e.line+`a0`)),l&&(Q(s,[[-u*.86,3],[-u*.35,-4],[u*.4,-13],[u*.92,-16]],[.8,3.4,3,.6],e.line+`b0`),Q(s,[[-u*.7,29],[-u*.1,25],[u*.55,17]],[.6,3,.6],e.line+`99`)),s.restore();return}let _=(r.open<1?1-(1-r.open)*Math.min(1,.6+.4*m):r.open)*(1+d*.85*Math.max(0,.95-m)),v=r.more*(1.4-.4*m),y=r.knit*5,b=Math.max(0,r.knit)*4,x=r.droop+Math.max(0,t.up[0]-t.up[5])*Math.min(.55,r.droop/22),S=(e,t)=>t3(t[0]+b,t[5]-y+x,(h4[e]+1)/2),C=r.knit>0?l3:u3,w=[0,.7,1,1,.8,0],T=h4.map((e,n)=>[e*u,S(n,t.up)+(t.up[n]-h(n,t.up))*_*(1-Math.abs(r.knit)*C[n])-v*w[n]]),E=h4.map((e,n)=>[e*u,S(n,t.dn)+(t.dn[n]-h(n,t.dn))*(1-r.low)+v*.3*w[n]]),D=u4(T),O=u4(E),k=T[5][1];s.save(),n3(s,[...D,...[...O].reverse()]),s.closePath(),s.fillStyle=c>2&&e.dark>.5?`#e4dcd8`:a3,s.fill(),s.clip();let A=(e,t)=>{n3(s,[[-u*1.2,-99],...D.map(t=>[t[0],t[1]+e]),[u*1.2,-99]]),s.closePath(),s.fillStyle=t,s.fill()};A(6+6*m,`#c8c4d9`);let j=t.r*r.iris*(1+(c-1)*.12+(c>2&&e.dark>.5?.12:0)),M=j*t.tall,N=r.gaze[0]-2+a*(r.aside??0),P=t3(E[3][1]+3-M,(T[3][1]+E[3][1])/2,r.free)+r.gaze[1],ee=s.createLinearGradient(0,P-M,0,P+M),F=Math.min(1,Math.max(0,(c-1.7)/1.2));if(ee.addColorStop(.08,n[+(F>.5)]),ee.addColorStop(.54-.16*F,F>.5?i(n[1],n[2],.6*F):n[1]),ee.addColorStop(1,F>.5?i(n[2],n[3],.6*F):n[2]),d4(s,N,P,j+1.2,M+1.2,`#120a0d`),d4(s,N,P,j-2.4,M-2.4,ee),l){d4(s,N,P+M*.54,j*.6,M*.28,n[2]+`99`),Q(s,[.9,.55,.05,-.45,-.85].map(e=>[N+a*Math.sin(e)*j*.76,P+Math.cos(e)*M*.78]),[.6,4.4,5,3,.6],n[3]+`b0`),s.strokeStyle=n[0]+`70`,s.lineWidth=1.3;for(let e of[-1.1,-.7,-.3,.1,.5,.9])s.beginPath(),s.moveTo(N+Math.sin(e)*j*.48,P+Math.cos(e)*M*.48),s.lineTo(N+Math.sin(e)*j*.84,P+Math.cos(e)*M*.84),s.stroke()}d4(s,N,P-M*.12*F,j*(.45-.06*F)*r.pupil,M*(.45-.08*F)*r.pupil,`#0a0609`),s.save(),s.beginPath(),s.ellipse(N,P,j,M,0,0,7),s.clip(),A((11+7*m)*(1-.45*F),`rgba(12,7,22,.62)`),l&&d4(s,N+a*j*.1,P-M*.5,j*.7,M*.34,`rgba(122,146,236,.24)`),s.restore(),l&&d4(s,-u*.95,S(0,t.dn),u*.12,5,`rgba(${e.red},.4)`,.5);let I=r.spark*Math.min(1,.45+.55*((E[3][1]-T[3][1])/(1.5*M)));if(c<2.2){let e=Math.max(P-M*.36,Math.max(T[2][1],T[3][1])+j*.4);d4(s,N-a*j*.36,e,j*.26*I,M*.25*I,`#fff`,-.25*a),I>.66&&d4(s,N+a*j*.42,P+M*.44,j*.12*I,M*.12*I,`#ffffffe0`)}else d4(s,N-a*j*.28,Math.max(P-M*.12,T[3][1]+j*.4),j*.24*I,M*.2*I,`#ffffffcc`);if(r.wet){let t=e=>e[1]-(6+4*m)*r.wet*(1-(e[0]/u)**2)-1.5*Math.sin(e[0]*.17);if(r3(s,[...O.map(e=>[e[0],e[1]+3]),...[...O].reverse().map(e=>[e[0],t(e)])],s3+(e.some?`b4`:`88`)),Q(s,O.filter((e,t)=>t%5==0).map(e=>[e[0],t(e)]),[.5,2.6,2.6,.5],`#ffffff`),c<2.2){let e=Math.sqrt(r.wet);d4(s,N+a*j*.5,P-M*.12,j*.17*e,M*.15*e,`#fff`),d4(s,-u*.44,E[2][1]-5*e,7*e,3.2*e,`#fff`,.2),d4(s,u*.5,E[4][1]-5*e,5*e,2.4*e,`#fff`,-.3)}}s.restore();let te=O.length-1,ne=(e,t)=>[0,1,2,3].map(n=>{let r=O[Math.round(t3(e,t,n/3)*te)];return[r[0],r[1]+1.2]});Q(s,ne(.97,1-t.under),[.8,3.8*f,3.4*f,.6],`#2c1a20`),l&&Q(s,ne(.02,.22),[2.2,2.4,1.6,.6],e.line+`a8`);let re=s.createLinearGradient(-u,0,u,0);re.addColorStop(0,`#4a2524`),re.addColorStop(.34,i3),re.addColorStop(1,i3);let ie=[.4,2,3.8,4.8,5.2,3.6];for(let e=0;e<t.hairs;e++)if(l){let t=.9-e*.2,n=t3(T[4][1],T[5][1],Math.max(0,(t-.62)/.38))-6*f;Q(s,[[u*t,n+2],[u*t+6,n-2],[u*t+11,n-8]],[4*f,2.6*f,.6*f],i3)}if(Q(s,[...T.map((e,t)=>[e[0],e[1]-ie[t]*f]),[u+t.tip,k+t.tip*.3]],[1.2*c,4.2*f,7.8*f,9.8*f,10.8*f,9*f,.8*f],re),e.some){let n=Math.max(0,1-_)*22*m,i=t.fold??(_<.75?[8,6,4]:null);if(i){let a=e=>9*t.lash+n*[.5,.75,.95,1,.9,.6][e]+(e<3?t3(i[0],i[1],(h4[e]+1)/1.1):t3(i[1],i[2],(h4[e]-.1)/.9))*(r.knit>0?1-r.knit*.5:1);_<.8&&g(T,[0,1,2,3,4,5].map(e=>a(e)*[.2,.9,1,1,.92,.2][e])),l&&Q(s,T.slice(1).map((e,t)=>[e[0]*1.02+1,e[1]-a(t+1)]),[.6,2.4,2.9,2.4,.6],e.line+`b8`)}}l&&r.low>1&&Q(s,[[-u*.5,E[2][1]+12],[u*.06,E[3][1]+9],[u*.62,E[4][1]+13]],[.6,3,.6],e.line+`90`),l&&(r.open<.6||r.wet>.5)&&Q(s,[[-u*.5,E[1][1]+15],[-u*.1,E[3][1]+12],[u*.3,E[4][1]+14]],[.6,2.6,.6],e.line+`78`),s.restore()}function f3(e,t,n,r){let{x:i,b:a}=e,o=t.h*(.4+.6*a),s=Math.abs(n.inner)>5&&n.inner*t.slant<0?0:t.slant,c=e=>(n.inner+s)*((1-e)/2)**2+(n.outer-s*.5)*((1+e)/2)**2-t.arch*(1-((e-t.peak)/(e<t.peak?1+t.peak:1-t.peak))**2),l=(e,n=0)=>[e*t.w,c(e)-n];if(i.save(),i.translate($+r*(107-n.close),t.y+n.lift+(r===1?n.odd:-n.odd*.4)),i.scale(r,1),Q(i,[l(-1.06,-o*.12),l(-.95),l(-.6),l(-.15),l(.3),l(.7),l(1.06)],[o*.12,o*.72,o,o,o*.84,o*.54,o*.04],e.hair),e.fine)for(let[n,r]of(t.wild?[-1.02,-.93,-.82,-.68,-.5,-.28]:[-.98,-.88,-.74]).entries()){let a=o*(t.wild?.7:.6)*(n%2?.78:1),s=l(r),c=l(r+.2),u=Math.hypot(c[0]-s[0],c[1]-s[1]),d=(c[0]-s[0])/u,f=(c[1]-s[1])/u,p=(e,t)=>[s[0]+d*e+f*t,s[1]+f*e-d*t];Q(i,[p(0,o*.1),p(a*.35,o*.44),p(a,o*.44+a*.3)],[o*.24,o*.16,.5],e.hair)}i.restore()}var p3=303,m3=389;function h3(e,t,n){let{x:r,b:i,line:a}=e,o=n===`shout`||n===`grit`||n===`fierce`;if(r.save(),r.translate($,p3),!e.some)Q(r,t===2?[[-13,6],[0,13],[14,6]]:[[-5,11],[6,13],[15,5]],[1.2*i,3*i,1.2*i],a+`b0`),r.restore();else{if(t===0)Q(r,[[14,-8],[18,3],[11,11],[0,12]],[.8*i,4.4*i,4.4*i,.6*i],a+`d0`),e.fine&&Q(r,[[-16,5],[-12,10],[-8,10]],[.6,2.8,.6],a+`80`);else if(t===1)Q(r,[[10,-54],[12,-36],[17,-13]],[.6,2.2*i,.6],a+`68`),Q(r,[[18,-9],[21,2],[12,10],[1,11]],[1.2*i,4.8*i,4.2*i,.6*i],a+`d0`),e.fine&&Q(r,[[-15,5],[-11,10],[-7,10]],[.6,2.6,.6],a+`80`);else if(t===2){Q(r,[[-10,11],[0,15],[10,11]],[.8*i,4.2*i,.8*i],a+`d0`);for(let e of[1,-1])Q(r,[[e*19,-6],[e*24,3],[e*19,10],[e*14,9]],[.6,3.6*i,3.4*i,.6],a+(e>0?`c0`:`90`))}else if(t===4){for(let e of[1,-1])Q(r,[[e*8,9],[e*15,6],[e*22,9]],[+i,4.8*i,+i],a+`d0`),Q(r,[[e*27,-9],[e*33,2],[e*27,11]],[.6,3.6*i,.6],a+(e>0?`c0`:`98`));Q(r,[[-7,13],[0,15.5],[7,13]],[.6,3.4*i,.6],a+`a0`)}else if(t===5)Q(r,[[8,-66],[15,-50],[16,-32],[21,-12]],[.6,3*i,2*i,.6],a+`88`),Q(r,[[21,-10],[25,2],[15,11],[2,14]],[1.2*i,5*i,4.4*i,.6*i],a+`d0`),e.fine&&Q(r,[[-19,3],[-15,9],[-9,10]],[.6,3,.6],a+`90`);else if(t===6){for(let e of[1,-1])Q(r,[[e*27,-14],[e*36,-3],[e*34,8],[e*24,11],[e*13,7]],[.6,3.8*i,4.8*i,4.2*i,.8*i],a+(e>0?`d0`:`a8`));Q(r,[[-10,13],[0,16],[10,13]],[.6,3.6*i,.6],a+`b0`)}else if(t===7)Q(r,[[8,-60],[10,-34],[13,-14]],[.6,2*i,.6],a+`60`),Q(r,[[14,-10],[16,2],[8,14],[-2,15]],[+i,4.6*i,4.6*i,.6*i],a+`d0`),e.fine&&Q(r,[[-13,2],[-11,8],[-7,10]],[.6,2.4,.6],a+`80`);else{for(let e of[1,-1])Q(r,[[e*5,10],[e*10,7],[e*15,9]],[1.2*i,4.2*i,.8*i],a+(e>0?`d0`:`a0`));Q(r,[[13,-24],[16,-12],[15,-4]],[.6,2.8*i,.6],a+`88`)}if(e.fine&&(d4(r,-4,-6,5,4,`rgba(255,255,255,.36)`,-.4),o&&t!==2&&t!==4&&t!==6))for(let e of[1,-1])Q(r,[[e*22,-13],[e*29,-2],[e*27,9]],[.6,2.8,.6],a+`90`);r.restore()}}var g3={shout:{top:[[-59,-14],[-42,-36],[-9,-44],[27,-41],[58,-18]],low:[[58,-18],[63,14],[51,48],[21,65],[-15,66],[-47,50],[-63,15],[-59,-14]],up:19,down:10,tongue:[-2,62,40]},yell:{top:[[-45,-18],[-31,-39],[-5,-47],[22,-44],[45,-23]],low:[[45,-23],[52,12],[44,47],[19,64],[-13,65],[-40,49],[-52,14],[-45,-18]],up:15,tongue:[0,61,35]},cheer:{top:[[-66,-25],[-38,-31],[-4,-35],[32,-35],[67,-31]],low:[[67,-31],[68,2],[52,38],[22,56],[-14,57],[-46,42],[-66,8],[-66,-25]],up:19,laugh:!0,tongue:[2,58,38]},roar:{top:[[-61,4],[-45,-28],[-11,-41],[27,-39],[60,-2]],low:[[60,-2],[71,22],[63,47],[30,58],[-14,60],[-52,52],[-72,27],[-61,4]],up:18,down:15,tongue:[-2,57,36]},smile:{top:[[-57,-15],[-33,-4],[-4,1],[26,-2],[57,-18]],low:[[57,-18],[50,10],[30,32],[2,40],[-26,34],[-48,12],[-57,-15]],up:15,laugh:!0,tongue:[2,46,27]},grin:{top:[[-58,-18],[-30,-4],[0,0],[30,-4],[58,-20]],low:[[58,-20],[46,8],[22,21],[0,23],[-22,20],[-46,7],[-58,-18]],bite:[[-52,-6],[-26,8],[0,12],[26,8],[52,-8]]},mild:{top:[[-44,-9],[-20,-2],[0,0],[20,-2],[44,-11]],low:[[44,-11],[33,13],[12,24],[-10,23],[-33,12],[-44,-9]],up:12,laugh:!0,tongue:[0,30,18]},joy:{top:[[-63,-26],[-36,-12],[-4,-7],[28,-10],[63,-29]],low:[[63,-29],[58,8],[39,39],[4,52],[-31,43],[-56,14],[-63,-26]],up:17,laugh:!0,tongue:[2,58,34]},glad:{top:[[-55,-22],[-30,-8],[-2,-3],[28,-7],[55,-25]],low:[[55,-25],[48,5],[31,25],[12,31],[-6,28],[-29,31],[-47,9],[-55,-22]],up:14,tongue:[2,38,24]},clench:{top:[[-44,5],[-22,-7],[6,-11],[34,-17],[55,-17]],low:[[55,-17],[58,1],[41,17],[8,21],[-22,19],[-42,13],[-44,5]],bite:[[-43,9],[-20,6],[8,5],[34,1],[57,-8]]},grit:{top:[[-53,11],[-35,-11],[-7,-18],[24,-16],[55,7]],low:[[55,7],[54,23],[32,28],[2,26],[-28,30],[-52,27],[-53,11]],bite:[[-52,18],[-24,7],[2,4],[26,6],[54,15]]},wring:{top:[[-49,17],[-35,-5],[-9,-16],[24,-21],[57,-9]],low:[[57,-9],[60,12],[38,24],[6,27],[-24,31],[-46,30],[-49,17]],bite:[[-49,23],[-23,9],[4,4],[30,-1],[59,1]]},sob:{top:[[-52,14],[-35,-10],[-8,-20],[24,-15],[53,9]],low:[[53,9],[50,27],[30,35],[11,29],[-5,36],[-22,30],[-38,35],[-53,27],[-52,14]],up:11,tongue:[0,40,26]},cry:{top:[[-45,11],[-27,-7],[-3,-13],[23,-9],[46,8]],low:[[46,8],[42,20],[25,24],[10,19],[-4,25],[-19,20],[-33,24],[-45,20],[-45,11]],up:8},tired:{top:[[-39,14],[-25,-6],[-1,-14],[25,-8],[41,11]],low:[[41,11],[40,25],[22,32],[-2,34],[-26,32],[-39,25],[-39,14]],tongue:[1,38,24]},puff:{top:[[-31,8],[-15,-5],[8,-8],[31,5]],low:[[31,5],[29,20],[9,28],[-13,27],[-29,20],[-31,8]],tongue:[0,34,19]},pant:{top:[[-45,7],[-28,-11],[-1,-18],[27,-13],[46,4]],low:[[46,4],[48,25],[28,38],[-2,41],[-30,37],[-46,24],[-45,7]],up:9,tongue:[1,45,28]},sigh:{top:[[-35,8],[-18,-1],[2,-5],[20,-2],[35,7]],low:[[35,7],[23,12],[3,11],[-19,13],[-35,8]]},wow:{top:[[-23,-13],[-9,-22],[9,-22],[24,-12]],low:[[24,-12],[27,11],[14,28],[-10,29],[-24,13],[-23,-13]],up:7,tongue:[0,32,16]},gasp:{top:[[-33,-9],[-14,-16],[11,-16],[34,-11]],low:[[34,-11],[30,9],[14,21],[-12,21],[-30,9],[-33,-9]],up:9,tongue:[0,26,17]},song:{top:[[-33,-9],[-15,-19],[2,-22],[18,-19],[34,-10]],low:[[34,-10],[33,14],[17,34],[-1,38],[-18,34],[-33,14],[-33,-9]],up:9,tongue:[0,41,23]},line:{top:[[-57,-22],[-31,-15],[-2,-12],[30,-15],[59,-24]],low:[[59,-24],[54,8],[33,36],[2,45],[-30,37],[-53,9],[-57,-22]],up:15,laugh:!0,tongue:[1,50,30]}};function _3(e,t,n){if(!e.some)return;let{x:r,b:i}=e;Q(r,t.filter((e,t)=>t%5==0),[+i,1.6*i,1.6*i,+i],`#8b97a8`);let a=e.fine?11:16;for(let e=-Math.floor(n/a)*a+a/2;e<n;e+=a){let n=t.reduce((t,n)=>Math.abs(n[0]-e)<Math.abs(t[0]-e)?n:t);r.fillStyle=`#7f8b9d`,r.fillRect(n[0]-2.5*i,n[1]-2.7*i,5*i,5.4*i),r.fillStyle=`#eef3f8`,r.fillRect(n[0]-1.6*i,n[1]-1.9*i,2.4*i,2.2*i)}}function v3(e,t,n,r){let{x:i,b:a}=e,o=t.top[0][1]>0?0:n.lift,s=e=>[e[0]*r,e[1]-o*(Math.abs(e[0])/55)**2],c=u4(t.top.map(s)),l=u4(t.low.map(s)),u=Math.max(...l.map(e=>e[1])),d=Math.max(...l.map(e=>Math.abs(e[0])))+1;if(e.flesh>0){let t=d*1.03,r=(3+7*n.full)*e.flesh,a=(4+10*n.full)*e.flesh,o=e=>Math.sqrt(Math.max(0,1-(e[0]/t)**2));r3(i,[...c.map(e=>[e[0]*1.03,e[1]-r*o(e)*(1-.3*Math.exp(-((e[0]/9)**2)))]),...l.map(e=>[e[0]*1.03,e[1]+(e[1]>u*.3?a*o(e):0)])],`rgba(${e.lip},${.3+.5*e.flesh})`),e.some&&e.flesh>.4&&d4(i,-d*.12,u+a*.45,d*.26,a*.16,`rgba(255,236,226,.3)`)}i.save(),n3(i,[...c,...l]),i.closePath(),i.fillStyle=t.bite?o3:`#651722`,i.fill(),i.clip();let f=(e,t)=>r3(i,[...c,...[...c].reverse().map(e=>[e[0],e[1]+t])],e);if(t.bite){let n=u4(t.bite.map(s));e.wire&&_3(e,n.map(e=>[e[0],e[1]-6.5]),d),f(`rgba(120,60,70,.34)`,4*a);for(let e of[1,-1])d4(i,e*d,n[e>0?n.length-1:0][1],8+2*a,16,`rgba(92,30,40,.75)`);if(Q(i,n.filter((e,t)=>t%5==0),[2.2*a,2.8*a,2*a,2.8*a,2.2*a],e.line+(e.fine?`c8`:`a0`)),e.fine)for(let t of[-.3,.26]){let r=n[Math.round((t+1)/2*(n.length-1))];Q(i,[[r[0]+1,r[1]-10],[r[0],r[1]-1]],[.4,2.4],e.line+`70`)}}else{if(d4(i,0,u*.32,d*.76,u*.52,`#33080f`),t.tongue){let[n,a,o]=t.tongue;d4(i,n*r,a,o*r,o*.72,`#c95a59`),e.some&&d4(i,n*r-o*.24,a-o*.36,o*.42,o*.12,`#e78d86`),e.fine&&o>25&&Q(i,[[n*r+2,a-o*.62],[n*r+1,a-o*.1]],[.6,2.6],`#a8433f`)}if(t.up){let r=t.up*(n.teeth===`all`?.9:1)+(a-1)*1.6;if(r3(i,[...c,...[...c].reverse().map(e=>[e[0],e[1]+r*Math.sqrt(Math.max(.05,1-(e[0]/d)**2))])],o3),n.teeth===`fang`&&t.laugh){let e=c[Math.round(c.length*.25)],t=1+(a-1)*.3;r3(i,u4([[e[0]-8*t,e[1]+r*.5],[e[0]-3*t,e[1]+r*.95],[e[0]+.5,e[1]+r*1.36],[e[0]+4*t,e[1]+r*1.02],[e[0]+9*t,e[1]+r*.6]],3),o3)}e.wire&&_3(e,c.map(e=>[e[0],e[1]+r*.52*Math.sqrt(Math.max(.05,1-(e[0]/d)**2))]),d),e.fine&&f(`rgba(120,60,70,.3)`,6)}if(t.down){let e=l.filter(e=>e[1]>u*.62),n=Math.max(...e.map(e=>Math.abs(e[0])))+1;r3(i,[...e,...[...e].reverse().map(e=>[e[0]*.97,e[1]-t.down*Math.sqrt(Math.max(0,1-(e[0]/n)**2))])],`#ebe4de`)}}i.restore(),Q(i,t.top.map(s),[2.6*a,5.4*a,7*a,5.4*a,2.6*a],e.line);let p=t.low.map(s);Q(i,p,e.fine&&p.length<9?[2.6,4.6,4.4,2,1,2,4.4,4.6,2.6]:[2.6*a,4.2*a,4*a,3.4*a,4*a,4.2*a,2.6*a],e.line)}function y3(e,t,n,r,i=0,a=!1){let o=v4[t].like,{x:s,line:c,fine:l}=e,u=e.b<1.5||n===`shout`||n===`joy`||n===`smile`?e.b:e.b*1.18,d=v4[t],f=d.w,p=t3(1,f,.7),m=c+`70`,h=11+9*d.full,g=e=>e.map(([e,t])=>[e*f,t-d.lift*(Math.abs(e)/45)**2]),_=(9+9*d.full)*Math.min(1,e.flesh*1.4),v=(t,n=h)=>{let r=t<30?Math.max(t,_+5):t+e.flesh*(3+6*d.full);Q(s,[[-n,r],[0,r+2.6],[n,r]],[.6,(2.6+2.2*d.full)*Math.min(u,1.8),.6],m)},y=(t,n=1)=>{if(e.flesh<=0)return;let r=u4(t),i=Math.min(...r.map(e=>e[0])),a=Math.max(...r.map(e=>e[0])),o=(i+a)/2,u=(a-i)/2+1,f=(4.5+7*d.full)*e.flesh*n,p=_*n,m=(e,t)=>Math.max(0,1-((e[0]-o)/u)**2)**t,h=r.map(e=>[e[0],e[1]-f*m(e,.8)*(1-.34*Math.exp(-(((e[0]-o)/8)**2)))]);r3(s,[...h,...[...r].reverse()],`rgba(${e.lip},${.36+.46*e.flesh})`),r3(s,[...r,...[...r].reverse().map(e=>[e[0],e[1]+p*m(e,.62)])],`rgba(${e.dark>.35?e.low:e.lip},${.22+.42*e.flesh+.16*e.dark})`),e.some&&e.flesh>.45&&(d4(s,o-u*.08,r[r.length>>1][1]+p*.56,u*.3,p*.15,`rgba(255,226,214,${.2+.14*e.dark})`),l&&Q(s,h.filter((e,t)=>t%4==0||t===h.length-1),[.5,1.6,1.2,1.6,.5],c+`58`))},b=(t,n,r,i,o)=>{if(a&&o){let[n,r,a]=t,o=5+3.5*u;r3(s,[...u4([n,r,a],6),...u4([a,[r[0]+i*o,r[1]+3],n],6)],c+(e.fine?`3c`:`58`))}Q(s,t,[.6,n*u*(a&&o?1.5:1),.6],c+(a&&o?`d0`:r))},x=(t,r,i,a=1,o=0)=>{if(e.some)for(let e of o?[o]:[1,-1])b([[e*(t-9*a),r-18*a],[e*t,r-3],[e*(t-1),r+13*a]],i,`88`,e,n===`smile`||n===`joy`)},S=e=>{l&&Q(s,[[-15,e+5],[-5,e],[6,e],[15,e+5]],[.6,5,5,.6],c+`38`)},C=()=>{if(Q(s,[[-41,15],[-30,4],[-16,-2],[-4,2],[8,-3],[21,1],[32,5],[42,15]].map(([e,t])=>[e*t3(1,f,.5),t]),[1.6*u,6*u,5*u,5.6*u,5*u,5.6*u,6*u,1.6*u],c),e.some)for(let e of[1,-1])Q(s,[[e*47*t3(1,f,.5),6],[e*54*t3(1,f,.5),15],[e*51*t3(1,f,.5),26]],[.6,3.6*u,.6],c+`a8`);v(20,15),S(40)};switch(s.save(),s.translate($,m3),n){case`shout`:v3(e,[g3.shout,g3.yell,g3.cheer,g3.roar][o],d,t3(1,f,.5)),x([84,74,92,90][o],[-10,-12,-18,-2][o],3.4,1.5);break;case`smile`:v3(e,[g3.smile,g3.smile,g3.grin,g3.mild][o],d,p*1.12),x(o===3?68:84*p,-17,3,.9),o!==2&&v(o===3?38:55);break;case`joy`:v3(e,o===3?g3.glad:g3.joy,d,p*1.06),x((o===3?78:86)*p,-22,3.4,1),v(o===3?47:67);break;case`grit`:o%2&&s.scale(r,1),v3(e,o%2?g3.wring:g3.grit,d,p),x(80,-14,5,1.4),v(44,16),S(60);break;case`cry`:i===1?C():(v3(e,i?g3.cry:g3.sob,d,p),v(i?39:47,17),l&&x(i?64:72,i?2:-4,2.6,i?.8:1.1),S(i?54:61));break;case`shut`:C();break;case`tired`:v3(e,[g3.tired,g3.puff,g3.pant,g3.tired][o],d,p),v([46,37,53,46][o],15),l&&x(o===1?52:62,4,2.6,.7);break;case`loud`:v3(e,g3.line,d,t3(1,f,.5)*1.16),x(86,-16,3,1.2),v(59,15);break;case`sing`:case`moved`:v3(e,g3.line,d,p),x(80*p,-19,3,.9),v(58,15);break;case`hum`:v3(e,g3.song,d,p),x(66*p,-10,2.6,.8),v(51,13);break;case`wow`:v3(e,o%2?g3.wow:g3.gasp,d,p),v(o%2?41:33,12);break;case`fierce`:if(d.teeth!==`all`)s.scale(r,1),v3(e,g3.clench,{...d,lift:0},p),v(38,15),x(73,-18,3.4,1.2,1);else{if(y(g([[-41,5],[-24,0],[-4,1],[18,-1],[42,4]]),.8),Q(s,g([[-41,5],[-24,0],[-4,1],[18,-1],[42,4]]),[1.6*u,6.4*u,4.8*u,6.4*u,1.6*u],c),e.some)for(let e of[1,-1])Q(s,[[e*44*f,1],[e*49*f,8],[e*48*f,16]],[.8,3.6*u,.8],c+`b0`);v(21)}break;case`red`:case`away`:{let t=t3(1,f,.7),n=[[-35*t,7],[-17*t,1],[1,2.5],[18*t,0],[35*t,6]];if(y(n,.85),Q(s,n,[1.6*u,5.4*u,4*u,5.4*u,1.6*u],c),e.some)for(let e of[1,-1])Q(s,[[e*41*t,2],[e*45*t,9],[e*44*t,16]],[.6,2.8*u,.6],c+`90`);v(22,14);break}case`held`:{let t=t3(1,f,.6);if(Q(s,[[-45*t,7],[-25*t,0],[0,-1.5],[25*t,0],[45*t,7]],[3*u,7*u,7.6*u,7*u,3*u],c),e.some)for(let e of[1,-1])Q(s,[[e*50*t,-5],[e*56*t,6],[e*51*t,17]],[.6,4*u,.6],c+`b8`);l&&Q(s,[[-20,-12],[0,-15],[20,-12]],[.6,2.6,.6],c+`60`),Q(s,[[-17,17],[0,14],[17,17]],[.6,3.4*u,.6],c+`80`),S(33);break}case`worry`:{s.scale(r,1);let t=t3(1,f,.6),n=[[-36*t,7],[-19*t,-1],[-2,4.5],[15*t,-2],[35*t,8]];y(n,.8),Q(s,n,[1.6*u,5.8*u,4.8*u,5.8*u,1.6*u],c),e.some&&Q(s,[[42*t,3],[47*t,11],[45*t,19]],[.6,3*u,.6],c+`98`),v(22,13);break}case`shame`:{s.scale(r,1);let t=t3(1,f,.6),n=[[-22*t,8],[-6*t,1],[12*t,0],[32*t,7]];y(n,.7),Q(s,n,[1.8*u,6*u,5*u,1.8*u],c),e.some&&Q(s,[[39*t,0],[44*t,9],[41*t,18]],[.6,3.4*u,.6],c+`a8`),S(27);break}case`pride`:case`glad`:{let e=t3(1,f,.7),t=[[-54*e,-12],[-30*e,4],[0,8.5],[30*e,4],[54*e,-12]];y(t,.85),Q(s,t,[2*u,6*u,5.4*u,6*u,2*u],c),x(69*e,-10,3,.8),v(25);break}case`sad`:{let t=t3(1,f,.8),n=[0,-1.5,1.5,3][o],r=[[-38*t,11+n],[-20*t,2.5],[2,-1.5],[21*t,1],[38*t,11.5+n]];if(y(r),Q(s,r,[1.4*u,5.4*u,3.4*u,5.6*u,1.4*u],c),e.some)for(let e of[1,-1])Q(s,[[e*43*t,6+n],[e*48*t,14+n],[e*46*t,23+n]],[.6,3*u,.6],c+`90`);v(22,14);break}case`sure`:{s.scale(r,1);let t=Math.min(1.35,.8+.2*u),n=[[-35*f,4],[-11*f,8],[15*f,3],[42*f*t,-16*t]];y(n),Q(s,n,[1.4*u,5.4*u,5.4*u,7.8*u*t,2.6*u*t],c),e.some&&b([[47*f*t,-28*t],[53*f*t,-16*t],[49*f*t,-3]],4.4,`b8`,1,!0),v(23);break}default:{let e=[[[-41,-6],[-15,4.4],[10,3.6],[42,-7.5]],[[-34,-3],[-14,.6],[0,3.4],[15,.2],[34,-4]],[[-57,-7],[-28,3],[8,3.4],[58,-9.5]],[[-45,.5],[-22,2.6],[2,3],[24,2.2],[46,-1.5]]][o].map(([e,n])=>[e*(t>3?f*[1.02,1.34,.72,.9][o]:t===1?1.16:1),n]);if(y(e),Q(s,e,e.length>4?[1.8*u,5*u,4*u,5*u,1.8*u]:[1.8*u,5.4*u,2.6*u,5.6*u,1.8*u],c),t===1?Q(s,[[-19,17],[-8,21.5],[8,21.5],[19,17]],[.6,5.4*Math.min(u,1.8),5.4*Math.min(u,1.8),.6],c+`88`):v(22),a&&l){let[t,n]=e[r>0?e.length-1:0];Q(s,[[t+r*4,n-9],[t+r*8.5,n-.5],[t+r*5,n+8]],[.6,3.4*u,.6],c+`a0`)}}}s.restore()}function b3(e,t,n,r,i=0){let{x:a,some:o,b:s}=e,c=s<c3,l=()=>{a.beginPath(),a.moveTo(0,-19),a.bezierCurveTo(3,-8,10,-2,10,6),a.bezierCurveTo(10,19,-10,19,-10,6)},u=e=>{l(),a.bezierCurveTo(-10,-2,-3,-8,0,-19),a.fillStyle=e,a.fill()};if(a.save(),a.translate(t,n),a.rotate(i),a.scale(r,r),a.lineCap=`round`,c){a.save(),a.translate(1.8,2),u(`rgba(112,38,30,.18)`),a.restore();let t=a.createLinearGradient(-4,-19,3,16);for(let[e,n]of[[0,.5],[.5,.3],[.75,.42],[1,.8]])t.addColorStop(e,`rgba(238,247,255,${n})`);u(t),a.strokeStyle=e.line+`70`,a.lineWidth=1.2,a.beginPath(),a.moveTo(-10,7),a.bezierCurveTo(-10,-2,-3,-8,0,-19),a.stroke(),a.strokeStyle=e.line+`b8`,a.lineWidth=1.9,l(),a.stroke(),Q(a,[[-5,11],[1,12.4],[6.4,7.6]],[.6,3.4,.6],`rgba(255,255,255,.9)`),d4(a,-3.8,1.6,2.2,4.8,`#ffffff`,.22)}else u(e.fine?s3+`dc`:s3),o&&(d4(a,1.5,9.5,5.4,3.6,`rgba(255,255,255,.75)`),a.strokeStyle=`rgba(70,96,158,.78)`,a.lineWidth=2.1,l(),a.stroke(),d4(a,-3.6,3,2.3,4.4,`#fff`,.2));a.restore()}function x3(e,t,n,r,i=!1){let{x:a,b:o}=e,s=u4(t,8),c=s.length-1,l=n*(.31+.19*o),u=e=>{let t=Math.min(1,Math.max(0,e))*c,n=Math.min(c-1,Math.floor(t));return[t3(s[n][0],s[n+1][0],t-n),t3(s[n][1],s[n+1][1],t-n)]},d=o<c3,f=e=>{let t=i?.12+.5*Math.min(1,e/.5):d?Math.min(1,.3+e/.07)*(.42+.3*Math.exp(-((e/.16)**2))+.07*Math.sin(e*13+n)):.55+.95*Math.exp(-((e/.13)**2))+.08*Math.sin(e*15+n);for(let n of r){let r=(e-n)/(e<n?i?.24:n===1?.1:.12:.03);t+=(n===1?i?1.5:d?1:1.25:d?.45:.75)*Math.exp(-r*r)}return t*l},p=(e,t)=>{let n=u(e-.02),r=u(e+.02),i=u(e),a=Math.hypot(r[0]-n[0],r[1]-n[1])||1,o=f(e)*t,s=r[1]<n[1]?-1:1;return[i[0]+s*(r[1]-n[1])*o/a,i[1]-s*(r[0]-n[0])*o/a]},m=(e,t,n,r=9)=>Array.from({length:r},(i,a)=>p(t3(e,t,a/(r-1)),n)),[h,g]=u(1),_=f(1),v=e=>[.35,.8,1.3,1.84,2.34,2.79].map(t=>[h+Math.cos(t)*_*e,g+Math.sin(t)*_*1.12*e]),y=[...m(0,1,1,48),...v(1),...m(1,0,-1,48)];if(d){a.save(),a.translate(2,2.4),r3(a,y,`rgba(112,38,30,.13)`),a.restore();let t=a.createLinearGradient(...s[0],h,g+_);for(let[e,n]of i?[[0,0],[.5,.2],[1,.5]]:[[0,.36],[.12,.22],[.5,.12],[.84,.2],[1,.46]])t.addColorStop(e,`rgba(240,248,255,${n})`);r3(a,y,t),Q(a,m(.05,.86,.96,14),[.4,1,.7,1,.4],e.line+`50`),Q(a,[...m(.86,1,.97,4),...v(.98).slice(0,5)],[.4,1.2,2,2.4,1.9,.5],e.line+`a8`),Q(a,m(.03,.34,-.6,8),[.6,1.9,1.4,.5],`rgba(255,255,255,.8)`),Q(a,m(.44,.9,-.6,10),[.5,1.2,1.7,.6],`rgba(255,255,255,.66)`),Q(a,v(.62),[.6,1.8,2.4,2,1.2,.6],`rgba(255,255,255,.72)`);for(let e of r){let[t,n]=p(e,-.34),r=f(e);d4(a,t,n-r*.35,r*.24,r*.42,`#ffffff`,.2)}return}if(e.fine&&(a.save(),a.translate(2.6,1.8),r3(a,y,`rgba(112,38,30,.2)`),a.restore()),r3(a,y,`rgba(${o<1.15?`220,237,255`:`232,244,255`},${Math.min(.96,.76+(o-1))*(i?.62:1)})`),!e.some)return;let b=`rgba(70,92,170,${o<1.15?.72:.5})`;Q(a,m(.03,.46,.96),[.6,1.9*o,1.5*o,.6],b),Q(a,[...m(.55,1,.96),...v(1).slice(0,5)],[.6,1.7*o,1.7*o,2.3*o,2*o,.6],b);for(let[t,n]of e.fine?[[0,.24],[.31,.58],[.66,.9]]:[[0,.9]])Q(a,m(t,n,-.42,6),[.8,3.6*o,2.8*o,.8],`#ffffff`);for(let e of r){let[t,n]=p(e,-.3);d4(a,t,n-(e===1?0:3),l*.42,l*.66,`#ffffff`,.15)}}var S3=[[88,262],[104,275],[121,263],[138,279],[112,251],[97,285],[76,273],[148,262],[126,290],[62,260]],C3=[[34,268],[48,282],[118,306],[146,298],[84,306],[160,284],[40,232],[128,236],[64,82],[110,70],[28,96],[22,296],[92,330]];function w3(e,t){let{x:n,b:r,fine:i,some:a}=e;if(t===`freckles`&&a)for(let[e,[t,i]]of S3.entries())for(let a of[1,-1])d4(n,$+a*(t+(a>0?0:4)),i+(a>0?0:3),(e%3?2.6:3.4)*Math.sqrt(r),(e%3?2.3:2.8)*Math.sqrt(r),`rgba(140,66,38,.5)`);else if(t===`spot`&&r<3)d4(n,$+91,262,4.3*Math.sqrt(r),4.3*Math.sqrt(r),`#3a2020`);else if(t===`chin`&&r<3)d4(n,$-60,424,4*Math.sqrt(r),4*Math.sqrt(r),`#3a2020`);else if(t===`scratch`&&r<3){let t=n.createRadialGradient($+130,268,2,$+130,268,30),i=`${Math.round(214-60*e.dark)},${Math.round(72-12*e.dark)},54`;t.addColorStop(0,`rgba(${i},${.38-.24*e.dark})`),t.addColorStop(1,`rgba(${i},0)`),n.fillStyle=t,n.fillRect($+96,236,70,64);for(let[t,i,o]of[[108,262,40],[114,271,44],[122,281,30]])Q(n,[[$+t,i],[$+t+o*.5,i-7],[$+t+o,i-10]],[.8,3.4*r,.8],(e.dark>.6?`#a4553f`:`#9c3b30`)+(a?`e0`:`b0`))}else if(t===`many`&&a)for(let[e,[t,i]]of[...S3,...C3].entries())for(let a of[1,-1])d4(n,$+a*(t+(a>0?0:5)),i+(a>0?0:4),(e%3?2.5:3.5)*Math.sqrt(r),(e%3?2.2:2.9)*Math.sqrt(r),e%2?`rgba(150,74,40,.46)`:`rgba(150,74,40,.62)`);else if(t===`moles`&&r<3)for(let[t,i,a]of[[-118,300,3.8],[72,352,3.2]])d4(n,$+t,i,a*Math.sqrt(r),a*Math.sqrt(r),e.dark>.5?`#1c0f10`:`#3a2020`);else if(t===`cleft`&&a)Q(n,[[$+1,436],[$-1,446],[$+1,456]],[.6,4*r,.6],e.line+`a0`);else if(t===`lip`&&r<3)Q(n,[[$+33,349],[$+29,360],[$+31,374]],[.6,3.2*r,1.2*r],e.dark>.5?`rgba(190,132,112,.6)`:`rgba(255,226,212,.75)`),i&&Q(n,[[$+36,350],[$+32.4,361],[$+34,373]],[.4,1.8,.4],e.line+`80`);else if((t===`tape`||t===`nose`)&&r<4){if(n.save(),t===`tape`?(n.translate($-128,292),n.rotate(-.22)):(n.translate($+1,262),n.rotate(.05),n.scale(1.16,.96)),n.fillStyle=`#efd0a2`,n.strokeStyle=`#8f5a3c`,n.lineWidth=2.4*r,n.beginPath(),n.roundRect(-34,-13,68,26,11),n.fill(),n.stroke(),a&&(n.fillStyle=`#dcb27c`,n.beginPath(),n.roundRect(-11,-9,22,18,3),n.fill()),i){for(let e of[-25,-19,19,25])for(let t of[-4,4])d4(n,e,t,1.4,1.4,`#b08256`);Q(n,[[-28,-8],[-10,-9],[6,-9]],[.6,2.4,.6],`rgba(255,255,255,.6)`)}n.restore()}}function T3(e,t,n){let r=P[t.fuzz??0];if(!r)return;let a=r===`down`||r===`wisps`,{x:s,b:c}=e,l=a?e.hair:i(e.hair,x[t.hair][0],t.hair>8?.72:.42),u=[`shout`,`smile`,`joy`,`sing`,`loud`,`hum`,`moved`,`cry`,`wow`,`tired`].includes(n),d=e=>{let n=Math.sin(e*91.7+t.mouth*7.3)*43758.5;return n-Math.floor(n)},f=(e,t,n)=>u4([[-t,372+n],[-34,356-e*.3],[-11,347-e*.2],[0,352-e*.1],[11,347-e*.2],[34,356-e*.3],[t,372+n],[36,370],[0,u?356:368],[-36,370],[-t,372+n]].map(([e,t])=>[$+e,t]),6),p=(t,n,r)=>{if(e.fine)for(let e=0;e<t;e++){let[t,i,a,o]=n(e);Q(s,[[$+t,i],[$+t+a*.5,i+o*.6],[$+t+a,i+o]],[2.2,1.8,.4],l+r)}};if(r===`down`||r===`wisps`){let t=Math.round((o(l)>.03?34:44)+30*e.dark+(r===`wisps`?14:0)).toString(16);for(let e of[1,-1]){s.save(),s.translate($+e*25,361),s.rotate(e*.13),s.scale(1,.34);let n=s.createRadialGradient(0,0,2,0,0,30);n.addColorStop(0,l+t),n.addColorStop(.55,l+Math.round(parseInt(t,16)*.6).toString(16).padStart(2,`0`)),n.addColorStop(1,l+`00`),s.fillStyle=n,s.fillRect(-30,-30,60,60),s.restore()}p(18,e=>{let t=e%2?1:-1,n=8+(e>>1)*4.6+d(e)*2;return[t*n,353+n*.13+d(e+20)*4,t*(2.4+n*.05),8+d(e+60)*3]},r===`wisps`?`70`:`4c`),r===`wisps`&&(p(9,e=>[-16+e*4,432+d(e+9)*7,(e-4)*.7,13],`80`),e.fine||d4(s,$,440,18,9,l+`38`));return}let m=(e,t)=>u4([[-232,180],[-218,240],[-199,e-26],[-166,e+6],[-120,e+t],[-66,372],[-40,366],[0,360],[40,366],[66,372],[120,e+t],[166,e+6],[199,e-26],[218,240],[232,180],[232,520],[0,520],[-232,520],[-232,180]].map(([e,t])=>[$+e,t]),8);if(r===`stubble`){for(let t=0;t<5;t++)r3(s,m(316+9*t,24+2*t).map(e=>[e[0]+(e[1]<330?(e[0]<$?-1:1)*t*2:0),e[1]]),l+(e.dark<.25?`10`:`13`));if(r3(s,f(2,48,2),l+`22`),e.fine)for(let e=0;e<190;e++){let t=(d(e)*2-1)*190,n=348+d(e+300)*160;Math.abs(t)<52&&n>372&&n<412||n<330+Math.abs(t)*.1||Q(s,[[$+t,n],[$+t*1.01,n+5]],[1.6,.6],l+`80`)}return}let h=l+(r===`short`?`cc`:`f2`),g=(t,n,r)=>{if(e.some)for(let e=1;e<n;e++){let i=t[Math.round(e/n*(t.length-1))],a=i[0]<$?-1:1;Q(s,[[i[0],i[1]+5],[i[0]+a*1,i[1]-r*.4],[i[0]-a*3,i[1]-r*(.7+.5*d(e))]],[5*Math.min(c,1.6),3.4*c,.5],h)}};if(r===`mustache`){r3(s,f(9,58,7),l+`e8`),e.fine&&p(20,e=>{let t=-50+e*5.2;return[t,348+Math.abs(t)*.2,t*.16,15]},`ff`);return}if(r===`goatee`){r3(s,f(6,60,8),h),r3(s,u4([[-62,372],[-66,400],[-58,434],[-34,470],[0,482],[34,470],[58,434],[66,400],[62,372],[47,384],[46,408],[24,424],[0,420],[-24,424],[-46,408],[-47,384],[-62,372]].map(([e,t])=>[$+e,t+(u&&t>395?26:0)]),6),h),e.fine&&p(16,e=>[-46+e*6,462-Math.abs(e-7.5)*4,(e-7.5)*.4,16],`c0`);return}let _=m(r===`full`?312:326,r===`full`?20:26);s.save(),n3(s,_),s.closePath(),E3(s,u4([[-50,384],[-26,374],[0,377],[26,374],[50,384],[40,u?440:408],[0,u?452:414],[-40,u?440:408],[-50,384]].map(([e,t])=>[$+e,t]),6));let v=s.createLinearGradient(0,200,0,236);if(v.addColorStop(0,l+`00`),v.addColorStop(1,h),s.fillStyle=v,s.fill(`evenodd`),s.restore(),g(_.slice(10,48),13,10),g(_.slice(64,102),13,10),r3(s,f(r===`full`?9:5,60,8),h),e.fine&&p(26,e=>{let t=-156+e*12.5;return[t,420+d(e)*40-Math.abs(t)*.35,t*.04,17]},r===`full`?`ff`:`b0`),e.fine)for(let t=0;t<34;t++){let n=-186+t*11.3,r=392+d(t+80)*74-Math.abs(n)*.22;Math.abs(n)<54&&r<424||Q(s,[[$+n,r],[$+n*1.012,r+9],[$+n*1.014,r+17]],[.4,2.2,.4],e.hair+(t%3?`66`:`a0`))}}var E3=(e,t)=>{t.forEach((t,n)=>n?e.lineTo(t[0],t[1]):e.moveTo(t[0],t[1])),e.closePath()};function e6(e,t,n){let r=t.stage??2;if(r<3||!e.some)return;let{x:i,b:a,line:o}=e,s=!!t.woman&&r<5,c=s?r===3?`40`:`70`:r===3?`78`:r===4?`a0`:t.woman?`b8`:`d0`,l=(t.woman?r>4?3.4:2.4:r>3?4:3.2)*a,u=n.x+n.w;if(r===3&&!t.woman)for(let t of[1,-1])Q(i,[[$+t*158,300],[$+t*141,322],[$+t*118,337]],[.6,l*1.05,.6],o+`60`),e.fine&&Q(i,[[$+t*(n.x-n.w*.62),n.y+n.dn[2]+12],[$+t*n.x,n.y+n.dn[3]+15],[$+t*(n.x+n.w*.5),n.y+n.dn[4]+13]],[.6,2.4,.6],o+`70`);for(let t of[1,-1])if(Q(i,s?[[$+t*44,322],[$+t*(60+3*r),337],[$+t*(67+3*r),350]]:[[$+t*38,318],[$+t*(62+3*r),342],[$+t*(71+3*r),366+4*(r-3)]],[.6,l,.6],o+c),!(r<4)){if(e.fine)for(let[e,a]of s?[[-5,20],[7,21]]:[[-9,25],[3,28],[15,23]])Q(i,[[$+t*(u+9),n.y+e*.6],[$+t*(u+a),n.y+e*1.5]],[r>4?3.4:2.4,.5],o+c);(e.fine||r>4)&&Q(i,[[$+t*(n.x-n.w*.6),n.y+n.dn[2]+13],[$+t*n.x,n.y+n.dn[3]+17],[$+t*(n.x+n.w*.62),n.y+n.dn[4]+13]],[.6,(r>4?3.6:2.8)*Math.min(a,1.6),.6],o+c),r>4&&Q(i,[[$+t*62,404],[$+t*67,420],[$+t*62,438]],[.6,l,.6],o+`80`)}if(e.fine&&r>3&&!s)for(let[e,t]of r>4?[[58,74],[78,88],[40,52]]:[[70,76],[50,58]])Q(i,[[$-t,e+5],[$-t*.4,e],[$+t*.3,e+2],[$+t,e+6]],[.5,2.6,2.2,.5],o+`58`)}function t6(e,t,n){let{x:r,b:i}=e,a=n===`cry`||n===`tired`||r6.has(n),o=t.y+47;for(let e of[1,-1]){let n=(n,r)=>[$+e*(t.x+n),o+r+(e>0?0:2)];if(r3(r,u4([n(-35,-6),n(-8,-9),n(22,-8),n(43,-3),n(41,8),n(12,11),n(-20,10),n(-37,5),n(-35,-6)],5),`rgba(18,20,30,.86)`),i<2.2)for(let[e,t,a]of[[43,0,9],[40,6,6],[-37,1,-7]])Q(r,[n(e,t),n(e+a,t+1)],[3*i,.6],`rgba(18,20,30,.7)`);if(a)for(let[t,a]of e>0?[[-12,34],[16,20]]:[[4,28]])Q(r,[n(t,8),n(t+2,8+a*.6),n(t+1,8+a)],[4*i,3*i,.6],`rgba(18,20,30,.5)`)}}var n6=e=>e.eye===2||e.eye===6||j[e.cut]===`long`||j[e.cut]===`flow`,r6=new Set([`red`,`away`,`held`,`glad`]);function*i6(e,t,n,r,i=!1){let a=t.stage??2,s=g4[t.eye],c=t.caged&&e3[n]?e3[n]:n===`smile`&&s.beams?E4:b4[n],l=f(t.skin),u=t.skin/9,d=v4[t.mouth],p=[1.12,1.05,.96,t.woman?.9:.84,.82,.75][a],m={...s,w:s.w*[1.05,1.02,.99,.96,.94,.93][a],up:s.up.map((e,t)=>t3(s.up[0],s.up[5],(h4[t]+1)/2)+(e-t3(s.up[0],s.up[5],(h4[t]+1)/2))*p),r:s.r*[1.08,1.03,.97,.91,.88,.86][a],...t.woman&&{lash:s.lash*1.16,hairs:3,tip:s.tip+4}},h={x:e,b:r,fine:r<1.6,some:r<2.2,line:l.line,hair:x[t.hair][1],red:l.red,low:l.low,lip:t.woman?l.lip.split(`,`).map((e,t)=>Math.round(Math.min(255,+e*(a>2?[1.08,.74,.86]:[1.02,.84,.93])[t]))).join(`,`):l.lip,flesh:Math.max(u>.7?.55:0,Math.min(1.1,d.flesh+(t.woman?a>2?.62:.45:0)+(u>.6?.08:0))),wire:!!t.wire,dark:u},g=C[t.mark],_=(t.mouth+t.brow)%2?1:-1,v=(t.brow+t.mouth)%3,y=t.caged?{...h,b:r*1.2}:h,b={..._4[t.brow],y:_4[t.brow].y+(t.woman?0:[-3,-1,1,5,6,6][a]),h:_4[t.brow].h*(t.woman?a>2?.5:.6:[.78,.92,1.05,1.16,1.22,1.26][a])*(o(x[t.hair][1])>.1?1.12:1)},S=g===`glasses`&&b.h<15?{...b,h:15}:(t.brow===1||t.brow===6)&&n6(t)&&!t.woman?{...b,h:b.h*1.5}:b,w=(t,n,r,i,a)=>{let o=e.createRadialGradient(0,0,3,0,0,r);o.addColorStop(0,`rgba(${h.red},${a})`),o.addColorStop(.5,`rgba(${h.red},${a*.55})`),o.addColorStop(1,`rgba(${h.red},0)`),e.save(),e.translate(t,n),e.scale(1,i),e.fillStyle=o,e.fillRect(-r,-r,2*r,2*r),e.restore()};for(let t of[1,-1])if(w($+t*122,272,58,.56,.04+.34*c.blush),h.fine&&c.blush>.65)for(let n of[-1,0,1])Q(e,[[$+t*122+n*16+6,263],[$+t*122+n*16-5,282]],[.8,3,.8],`rgba(${h.red},.55)`);if((n===`cry`||n===`grit`||n===`shut`||n===`joy`||n===`moved`||r6.has(n))&&w($,297,34,.8,n===`joy`?.2:n===`moved`?.3:.42),r6.has(n))for(let e of[1,-1])w($+e*m.x,m.y+6,78,.62,c.wet<1?.62:.46),w($+e*(m.x+6),m.y+30,50,.42,c.wet<1?.5:.34);if(t.black&&t6(h,m,n),T3(h,t,n),e6(h,t,m),h3(h,t.nose,n),w3(h,g),yield,n===`fierce`||n===`shout`||n===`grit`){if(h.some)for(let t of[1,-1])Q(e,[[$+t*13,118],[$+t*7,135],[$+t*12,152]],[.6,4*r,.6],h.line+`b0`);if(h.fine&&n!==`fierce`)for(let[t,r]of n===`grit`?[[176,17],[190,20],[204,15]]:[[186,14]])Q(e,[[$-r,t+3],[$,t-2],[$+r,t+3]],[.6,3.4,.6],h.line+`90`)}if(h.fine&&(n===`cry`||n===`sad`||n===`shut`||n===`tired`||n===`worry`))for(let t of[1,-1])Q(e,[[$+t*29,104],[$+t*21,90],[$+t*24,78]],[.6,3.4,.6],h.line+`80`);for(let e of[1,-1]){let r=n===`cry`?[x4,S4,c][v]:n===`sing`||n===`hum`?[b4.sing,C4,w4][v]:n===`sad`&&m.dn[3]-m.up[3]<51?T4:c;d3(y,m,I[t.iris],r,e,i),yield;let a=t.caged?1.3:1;f3(y,S,{...r,lift:r.lift*a,inner:r.inner*a,outer:r.outer*a,odd:r.odd*_*a},e)}if(g===`slit`){e.save(),e.globalCompositeOperation=`destination-out`;let t=b.y+c.lift;Q(e,[[$+134,t-30],[$+126,t-4],[$+121,t+24]],[2*r,6.5*r,2*r],`#000`),e.restore(),h.fine&&Q(e,[[$+137,t-34],[$+130,t-8]],[.5,2,.5],h.line+`60`)}i||y3(h,t.mouth,n,_,v,g===`dimple`),yield;let T=m.x+m.w,E=.7+.3*r,D=(e,t)=>t.map(([t,n])=>[$+e*t,n]),O=e=>Math.min(191+11*e,$-2-11*e);if(n===`cry`){let e=m.y+(v?m.dn[5]+7:6),t=m.y+t3(m.dn[3],m.dn[4],.5)+4,n=t=>[[T-7,e],[T-5,e+40],[T-10,e+92],[T-22,t3(e+92,t,.5)],[T-38,t]],r=e=>[[m.x-m.w*.86,m.y+m.dn[0]+8],[m.x-m.w*.95,m.y+58],[54,298],[66,t3(298,e,.5)],[71,e]];v===0?(x3(h,D(_,n(424)),9.5,[.36,1]),x3(h,D(-_,r(344)),7.5,[1])):v===1?(x3(h,D(_,[[m.x+18,t],[m.x+23,t+44],[m.x+17,t+104],[m.x+1,410]]),9.5,[.42,1]),x3(h,D(-_,r(322)),7.5,[1])):(x3(h,D(_,r(414)),9.5,[.4,1]),x3(h,D(-_,n(318).slice(0,4)),7.5,[1]))}else if(n===`shut`){let e=m.y+t3(m.dn[3],m.dn[4],.4)+6;x3(h,D(_,[[m.x+17,e],[m.x+24,e+46],[m.x+19,e+108],[m.x+4,396]]),11,[.38,1]),b3(h,$-_*(T-6),m.y+m.dn[5]+24,.85*E,_*.25)}else if(n===`grit`){for(let e of[1,-1])x3(h,D(e,[[T-9,m.y+3],[T-1,m.y+30],[T-6,m.y+80],[T-20,m.y+(e===_?156:122)]]),11.5,e===_?[.2,.62,1]:[.22,1]);x3(h,D(-_,[[m.x-m.w*.94,m.y+20],[m.x-m.w*.98,m.y+48],[47,282]]),7.5,[.3,1])}else if(n===`glad`)x3(h,D(_,[[T-6,m.y+5],[T-3,m.y+40],[T-9,m.y+92],[T-24,366]]),9,[.4,1]),b3(h,$-_*(T-3),m.y+21,.95*E,_*.4);else if(n===`worry`)b3(h,$-_*O(E),150,E,_*.12);else if(n===`held`)b3(h,$+_*(T-1),m.y+20,E,-_*.4);else if(n===`red`||n===`away`)x3(h,D(_,[[T-8,m.y+12],[T-6,m.y+46],[T-12,m.y+92]]),6,[1]);else if(n===`moved`)x3(h,D(_,[[T-6,m.y+5],[T-3,m.y+40],[T-9,m.y+92],[T-24,372]]),9,[.4,1]),b3(h,$-_*(T-3),m.y+20,.95*E,_*.4);else if(n===`joy`)for(let e of[1,-1]){let t=e===_;b3(h,$+e*(T+3),m.y+22,(t?1.3:1.05)*E,-e*.5),h.some&&t&&b3(h,$+e*(T+12),m.y+66,.66*E,-e*.16)}else n===`tired`?(x3(h,D(_,[[203,98],[208,142],[205,192]]),11.5,[1],!0),x3(h,D(-_,[[190,338],[179,378],[156,416]]),9.5,[1],!0),r<3.4&&(b3(h,$-_*O(.9*E),152,.9*E,_*.12),b3(h,$+_*118,58,.72*E,-_*.06))):(n===`shout`||n===`fierce`&&t.mouth%2==0)&&(b3(h,$+_*O(E),158,E,-_*.12),h.some&&b3(h,$-_*146,62,.66*E,_*.08))}function a6(e,t){return e.onUpdate=()=>{for(let e of t)e.width=e.height=0},e}var o6=Object.keys(b4);function s6(e,t,n=t){let r=n*1.72,i=Math.floor(r),a=r-i,o=i%8==7,s=o?.12:Math.sin(Math.PI*Math.min(1,a*1.12))**.7;return e===`sing`||e===`hum`?{jaw:-.004+.0135*s,blinks:!0,as:(i*5+(i>>3))%8>4&&!o?`hum`:`sing`}:e===`moved`?{jaw:-.003+.0085*s+7e-4*Math.sin(t*29)*Math.max(0,Math.sin(t*1.9)),blinks:!0}:{jaw:e===`shout`?.0165+.0016*Math.sin(t*23)+.0012*Math.sin(t*9.7):e===`smile`||e===`joy`?.003:e===`cry`?.0012+9e-4*Math.sin(t*31)*Math.max(0,Math.sin(t*2.1)):e===`tired`?.0016+.0012*Math.sin(t*4.2):e===`wow`?.003:e===`loud`?-.002+.018*s+6e-4*Math.sin(t*21):0,blinks:e!==`shout`&&e!==`smile`&&e!==`joy`&&e!==`shut`&&e!==`grit`&&e!==`loud`}}function c6(e,t){let n=typeof document>`u`?new OffscreenCanvas(e,t):document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`,{willReadFrequently:!0})]}function*l6(e,t,{scale:n,bold:r},i=0){let a=[];for(let[o,s]of r.entries()){if(o<i)continue;let[r,c]=c6(f4*n>>o,(p4+128)*n>>o);c.scale(r.width/f4,r.height/(p4+128)),c.save(),c.beginPath(),c.rect(0,0,f4,p4),c.clip(),yield*i6(c,e,t,s),c.restore(),yield,c.beginPath(),c.rect(0,p4,f4,128),c.clip(),c.translate(0,p4-132),yield*i6(c,e,t,s,!0),a.push(r),yield}return a}var u6=e=>(e.generateMipmaps=!1,e.minFilter=ue,e.magFilter=ce,e.anisotropy=2,e);function*d6(e,t,n,r=0){let i=yield*l6(e,t,n,r),a=new fu(i[0]);return a.mipmaps=i,a6(u6(a),i)}var f6={scale:.5,bold:[1.06,1.2,1.7,2.5,3.6,5]},p6={scale:1.5,bold:[1,1,1.1,1.6]},m6={scale:2.5,bold:[1]},h6=p6.scale*f4*1.8/m4,g6={scale:.5,bold:[1.2,1.7,2.5,3.6,5,5]},_6=32,v6=[[e=>e.skin,10],[e=>e.hair,11],[e=>e.mark,C.length],[e=>e.iris,8],[e=>e.mouth,8],[e=>e.nose,8],[e=>e.brow,8],[e=>e.eye,8],[e=>+n6(e),2],[e=>+!!e.black,2],[e=>e.stage??2,6],[e=>e.fuzz??0,P.length],[e=>+!!e.wire,2],[e=>+!!e.woman,2],[e=>+!!e.caged,2]];function y6(e,t){let n=o6.indexOf(t),r=_6;for(let[t,i]of v6)n+=t(e)*r,r*=i;return n}var b6=2**46,x6=class{limit=64e6;safe=1500;twice=!1;live=!1;hand;sent=new Map;count=0;wet=[];of(e){return e===2?m6:e?p6:this.twice?g6:f6}small=new Map;large=new Map;ahead=[];later=[];fresh=[];used=0;open=!0;busy=!1;pace=6;from=0;spent=0;has(e,t,n){return(n?this.large:this.small).get(y6(e,t)+(n===2?b6:0))}quick(e){let t=performance.now();t-this.from>14&&(this.from=t,this.spent=0);let n=this.of(e).scale;return this.spent+this.pace*n*n*.38<8}draw(e,t,n){let r=d6(e,t,this.of(n)),i=performance.now();for(;;){let a=r.next();if(a.done)return this.took(performance.now()-i,n),this.keep(e,t,n,a.value)}}took(e,t){let n=this.of(t).scale;this.spent+=e,this.pace+=(e/(n*n*.38)-this.pace)*.2}keep(e,t,n,r,i=0){let a=this.of(n).scale/2**i,o=performance.now(),s={t:r,from:i,seen:o,worn:0,bytes:f4*(p4+128)*a*a*4*1.33};(n?this.large:this.small).set(y6(e,t)+(n===2?b6:0),s),this.used+=s.bytes;for(let e of[this.safe,Math.min(this.safe,120)])if(this.used>this.limit)for(let[t,n,r]of[...this.small].map(([e,t])=>[this.small,e,t]).concat([...this.large].map(([e,t])=>[this.large,e,t])).sort((e,t)=>e[2].seen-t[2].seen)){if(this.used<=this.limit||o-r.seen<e||r===s)break;r.t.dispose(),t.delete(n),this.used-=r.bytes;let i=this.fresh.indexOf(r.t);i>=0&&this.fresh.splice(i,1)}return s}get(e,t,n){if(n===2){let n=this.has(e,t,2);if(n)return this.wear(n)}if(n){let n=this.has(e,t,!0);if(n)return this.wear(n);if(!this.live&&this.quick(!0))return this.wear(this.draw(e,t,!0));this.want(e,t,!0)}let r=this.has(e,t,!1),i;if(r)return this.wear(r);if(!this.live&&this.quick(!1))return this.wear(this.draw(e,t,!1));this.want(e,t,!1);for(let t of[this.large,this.small])for(let n=y6(e,o6[0]),r=0;r<o6.length;r++){let e=t.get(n+r);e&&(!i||e.worn>i.worn)&&(i=e)}if(i||!this.live||n)return this.wear(i??this.draw(e,t,!1));let a=e=>Math.floor(e/_6)%110,o=a(y6(e,t));for(let[e,t]of this.small)a(e)!==o||i&&e%_6!==o6.indexOf(`calm`)||(i=t);return this.wear(i??this.draw(e,t,!1))}wear(e){return e.seen=e.worn=performance.now(),e.t}crisp(e,t){return!!(this.has(e,t,2)??this.has(e,t,!0))}soon(e,t=!1){for(let[n,r]of e){let e=this.has(n,r,t);e?e.seen=performance.now():this.want(n,r,t,!1)}}expect(e){for(let[t,n]of e)this.has(t,n,!1)||this.later.push({t,l:n,close:!1});this.live&&this.helper()&&this.post()}sheet(e,t){let n=this.has(e,t,!1);return n?n.seen=performance.now():this.want(e,t,!1,!0),n?.t}want(e,t,n,r=!!n){n===2&&(this.limit=Math.max(this.limit,9e7));let i=y6(e,t),a=e=>e.close===n&&y6(e.t,e.l)===i;if(r){let e=this.ahead.findIndex(a);e>0&&!this.busy&&this.ahead.unshift(...this.ahead.splice(e,1))}this.ahead.some(a)||[...this.sent.values()].some(a)||this.wet.some(a)||(r?this.ahead.unshift({t:e,l:t,close:n}):this.ahead.push({t:e,l:t,close:n}),this.live&&this.helper()?this.post():this.work())}helper(){if(this.hand!==void 0)return this.hand;if(this.hand=null,typeof Worker<`u`&&typeof OffscreenCanvas<`u`&&typeof document<`u`)try{let e=new Worker(new URL(new URL(`face-worker-rKqfMVxr.js`,import.meta.url).href,``+import.meta.url),{type:`module`});this.hand=e,e.onmessage=e=>this.got(e.data),e.onerror=()=>{e.terminate(),this.hand=null,this.ahead.unshift(...this.sent.values()),this.sent.clear(),this.work()}}catch{}return this.hand}post(){for(;this.sent.size<2;){let e=this.ahead.shift()??(this.sent.size?void 0:this.later.shift());if(!e)return;this.has(e.t,e.l,e.close)||(this.sent.set(++this.count,e),this.hand.postMessage({n:this.count,...e}))}}got({n:e,sheets:t}){let n=this.sent.get(e);this.sent.delete(e),this.open&&this.hand&&(n&&!this.has(n.t,n.l,n.close)&&this.wet.push({...n,sheets:t}),this.post())}next(e){let t=this.fresh.shift();t&&e.initTexture(t);for(let t of this.wet)if(t.sheets){let{t:n,l:r,close:i,sheets:a}=t,o=u6(ey(a[0].width,a[0].height,a.length));t.sheets=void 0,ty(e,o,a.map((e,t)=>({...e,level:t})),()=>{this.wet.splice(this.wet.indexOf(t),1),this.open?this.keep(n,r,i,o):o.dispose()})}}async work(){if(this.busy)return;this.busy=!0;let e=()=>new Promise(e=>setTimeout(e,14));await e();for(let t;this.open&&(t=this.ahead[0]);this.ahead.splice(this.ahead.indexOf(t),1)){if(this.has(t.t,t.l,t.close))continue;let n=d6(t.t,t.l,this.of(t.close)),r=0;for(let i=performance.now();;){let a=n.next(),o=performance.now();if(a.done){this.took(r+o-i,t.close),this.has(t.t,t.l,t.close)?a.value.dispose():this.fresh.push(this.keep(t.t,t.l,t.close,a.value).t);break}if(o-i>5){if(r+=o-i,await e(),!this.open)return;i=performance.now()}}await e()}this.busy=!1}async ready(e,t,n,r=0){let i=this.of(n),a=r?Math.max(0,Math.min(i.bold.length-2,Math.floor(Math.log2(i.scale*f4/m4/r)))):0,o=this.has(e,t,n);if(o){if(o.from<=a)return;o.t.dispose(),this.used-=o.bytes,(n?this.large:this.small).delete(y6(e,t)+(n===2?b6:0))}let s=d6(e,t,i,a);for(let r=performance.now(),i=0;;){let o=s.next(),c=performance.now();if(o.done){a||this.took(i+c-r,n),this.open&&this.keep(e,t,n,o.value,a);return}if(c-r>9){if(i+=c-r,await new Promise(e=>setTimeout(e)),!this.open)return;r=performance.now()}}}dispose(){this.open=!1,this.hand?.terminate(),this.hand=null,this.sent.clear();for(let e of[this.small,this.large]){for(let t of e.values())t.t.dispose();e.clear()}this.fresh.length=this.ahead.length=0,this.used=0}},S6=1024,C6=`#ff0000`,w6=`#900000`,T6=`#00ff00`,E6=`#0000ff`,eb={front:[0,683,256,341,-.16,.945,.32,.42625],back:[256,683,256,341,.16,.945,-.32,.42625]},tb=[[[[11.8,118.6],[9.1,120.6],[6.7,125.2]],.81,!0],[[[11.8,116.4],[9.5,115.2],[7.2,110.6]],.78,!0],[[[11.7,111.6],[10.2,108.6],[9.7,103.8]],.59,!0],[[[-11.8,119.4],[-9.2,121],[-7.5,125.8]],.71,!0],[[[-11.8,117.4],[-9,115.4],[-6.8,112.2]],.87,!0],[[[-11.6,111.2],[-10.5,107.8],[-10.5,103]],.59,!0],[[[4.6,131.6],[6.6,128.4],[7,124.2]],.43,!0],[[[-11.9,96.2],[-10.5,100.6],[-11,106.4]],1.5],[[[-7.2,96.2],[-7.9,99.6],[-9.6,103.2]],1.25],[[[-3.4,96.2],[-2.9,98.4],[-3.7,101]],.8],[[[2.9,96.2],[3.7,98.8],[3.1,102.6]],1],[[[6.6,96.2],[6.9,100.4],[8.9,106]],1.5],[[[11.4,96.2],[11.1,99.4],[12.6,103.2]],1.1]],nb=[[[[11.8,118.8],[9.3,117],[7.5,112]],.84,!0],[[[-11.8,118.4],[-9.6,115.8],[-8.1,110.2]],.81,!0],[[[11.8,121.4],[9.5,123.4],[7.7,127.4]],.62,!0],[[[-11.8,121.8],[-9.6,123.2],[-7.9,126.4]],.59,!0],[[[11.6,109.6],[9.8,106.6],[9.1,102.6]],.56,!0],[[[-11.6,108.2],[-10.1,105.6],[-9.7,102]],.53,!0],[[[10.6,96.2],[9.7,101.2],[11.2,107]],1.6],[[[5.8,96.2],[5.4,99.2],[3.7,102.8]],1.25],[[[1,96.2],[.4,98.4],[1.3,101.2]],.85],[[[-3.8,96.2],[-4.8,100],[-3.5,105]],1.35],[[[-8.4,96.2],[-9,99.8],[-11.8,103.8]],1.45],[[[-12.6,96.2],[-12.7,98.4],[-13.4,100.6]],.8]],rb=[[[[6.6,94.2],[6.2,91.4],[7.1,88.4]],.8],[[[11.4,94.2],[11.5,90.8],[10.4,87]],.95],[[[-5.2,94.2],[-5.4,91.6],[-4.5,89.2]],.7],[[[-9.8,94.2],[-9.5,90.6],[-10.9,86.6]],1],[[[2.4,94.2],[2.4,92.2],[1.7,90.4]],.5],[[[0,79],[4.2,82.2],[9.6,83.4]],1.2,!0],[[[0,77.4],[5.4,79],[12.4,77.8]],1.35,!0],[[[.8,75.6],[5.2,75.2],[10.4,72.2]],1.05,!0],[[[1.8,72.4],[4.8,70.2],[7.1,65.8]],.8,!0],[[[0,78.6],[-4.6,81],[-10.8,80.4]],1.3,!0],[[[0,76.8],[-4.7,77.6],[-9,75.8]],.95,!0],[[[-.8,75],[-5.6,73.4],[-11.6,69.2]],1.3,!0],[[[-2,71.4],[-4.2,68.2],[-5.6,63.8]],.75,!0],[[[15.4,71],[13.9,63.6],[14.3,56]],.95,!0],[[[-15.6,67],[-14,60.4],[-13.7,54.4]],.9,!0],[[[4,53.6],[8.2,51.6],[13,53]],.95,!0],[[[16.4,49.6],[12.4,47.6],[8.6,48.2]],1.1,!0],[[[3.6,46],[6.8,44.3],[10.8,44.8]],.95,!0],[[[-4,52],[-8.2,50.1],[-12.4,52]],.95,!0],[[[-16.4,48.4],[-12.8,46.6],[-9.4,47.4]],1,!0],[[[-3.8,44.8],[-7.2,43.6],[-10.4,44.4]],.85,!0],[[[6.2,32.8],[6.8,35.6],[5.9,39.8]],.95],[[[9.4,32.8],[9.2,35],[10,37.8]],.7],[[[12.2,32.8],[12.7,36],[12,40.6]],1],[[[14.8,32.8],[14.5,35],[15.2,37.4]],.6],[[[-5.8,32.8],[-6.1,35.4],[-7.3,38.8]],.85],[[[-9.2,32.8],[-8.9,36],[-10,40.9]],1],[[[-12.6,32.8],[-12.2,35.2],[-13,38]],.7],[[[-15,32.8],[-14.8,35.2],[-15.6,38]],.6]],ib=[[[[4.6,94.2],[4.9,91.6],[3.8,89]],.8],[[[12.6,94.2],[12.3,91],[13.5,87.6]],.9],[[[-3.8,94.2],[-3.6,91.8],[-4.6,89.4]],.7],[[[-12.2,94.2],[-12.5,91.2],[-11.6,88.2]],.8],[[[.8,78.4],[5.6,75.2],[12.6,76.8]],1.6,!0],[[[1,75.2],[6,72.2],[11.6,72.6]],1.05,!0],[[[-.8,78.8],[-5.4,75.8],[-11.8,78]],1.5,!0],[[[-1,74.8],[-6.6,71.8],[-12.8,73.4]],1.1,!0],[[[1.4,71.2],[3.8,67.2],[4.9,62.4]],.75,!0],[[[-1.6,70.8],[-3.6,67.4],[-4.3,63.4]],.7,!0],[[[15,71],[12.8,64.2],[12.9,56.6]],.95,!0],[[[-15,68],[-13,61.4],[-13.4,54.8]],.95,!0],[[[3.8,51],[8.4,48.9],[14,50.6]],1.05,!0],[[[16.2,47.8],[11.4,46],[6,47.2]],1.2,!0],[[[3.8,44.8],[7.6,43.5],[11.8,44.6]],.9,!0],[[[-3.8,50.2],[-8.2,48.4],[-13.6,50.4]],1.05,!0],[[[-16.2,47.2],[-11.8,45.6],[-6.8,46.6]],1.2,!0],[[[-4,44],[-7.4,43],[-11,44]],.8,!0],[[[5.6,32.8],[6,36],[5,40.2]],.95],[[[8.8,32.8],[8.5,35.2],[9.4,38]],.75],[[[12,32.8],[12.4,35.6],[11.6,39.8]],.95],[[[15,32.8],[14.6,35.4],[15.4,38.2]],.65],[[[-6,32.8],[-6.4,35.2],[-7.4,38.4]],.85],[[[-9,32.8],[-8.8,35.8],[-9.8,40.4]],.95],[[[-12.4,32.8],[-12.2,35.2],[-13.2,38.6]],.75],[[[-15.2,32.8],[-14.9,35],[-15.7,37.4]],.6]],ab=[[[[8.4,152],[11.4,112],[13.6,66]],1,!0],[[[8.4,172],[13,142],[16.8,114]],.9,!0],[[[8.4,-150],[11.8,-112],[14.4,-62]],1,!0],[[[8.4,-172],[13.4,-144],[17.2,-116]],.9,!0],[[[20.6,96],[17.6,86],[15.2,94]],.85,!0],[[[20.6,18],[18.2,27],[16.4,16]],.6,!0],[[[20.6,-68],[17.8,-78],[15.6,-66]],.85,!0]],ob=[[[[17.6,117.6],[13.6,114.2],[11,108.6]],1.25],[[[17.8,113.4],[14.8,109.4],[13.6,103.6]],1],[[[-17.6,118],[-13.2,114.8],[-10.2,109.6]],1.3],[[[-17.8,112.8],[-15,108.8],[-14.2,103]],.95],[[[17.4,121.2],[14,121.6],[11.4,124.4]],.85],[[[-17.4,120.6],[-14.6,118.8],[-13.2,115.4]],.8],[[[15.8,130.4],[13.4,127.6],[13.2,124.2]],.75,!0],[[[-17.2,127.2],[-12.8,125.8],[-8.2,126.8]],.7,!0],[[[-12.8,95.4],[-11.2,99.4],[-11.8,104.6]],1.35],[[[-7.8,95.4],[-8.4,98.4],[-10.2,101.4]],1.05],[[[-3.6,95.4],[-3,97.8],[-3.9,100.6]],.8],[[[2.6,95.4],[3.4,98.2],[2.7,102]],.95],[[[7,95.4],[7.3,99.2],[9.4,103.8]],1.35],[[[12.4,95.4],[12,98.2],[13.6,101.6]],1],[[[4.4,103.2],[8.4,101.7],[12.6,103.4]],.7,!0],[[[-17,109.8],[-12.8,105.6],[-6.4,103.9]],.95]],sb=[[[[17.6,118.6],[13.4,116.2],[10.2,111.2]],1.3],[[[-17.6,118],[-13.6,115],[-11.2,109.8]],1.3],[[[17.4,112.6],[14.6,108.6],[13.4,103.4]],.95],[[[-17.4,111.8],[-14.6,107.6],[-13.8,102.6]],.9],[[[8.2,126.2],[12.6,125],[17.2,126.8]],.7,!0],[[[-16.4,130.6],[-14,127.4],[-14.2,123.6]],.75,!0],[[[11.4,95.4],[10.5,99.8],[12,105]],1.45],[[[6.2,95.4],[5.8,98.4],[4,101.8]],1.1],[[[1.2,95.4],[.5,97.6],[1.5,100.4]],.8],[[[-4.2,95.4],[-5.2,99],[-3.8,103.4]],1.25],[[[-9.2,95.4],[-9.8,98.8],[-12.6,102.6]],1.3],[[[-13.6,95.4],[-13.7,97.6],[-14.4,99.8]],.7],[[[-1.2,124],[.4,117],[-.6,109]],.7,!0]],cb=[[[[.2,80.6],[4.6,83],[10.8,83.4]],1.15,!0],[[[.4,78.6],[5.2,79.9],[11.6,78.6]],1,!0],[[[-.2,80],[-4.4,81.4],[-8.6,80.6]],1.05,!0],[[[-.4,77.6],[-6.2,78.2],[-13.4,75.4]],1.15,!0],[[[5.2,93.2],[5,90.4],[6.2,87.2]],.7],[[[-9,93.2],[-8.6,91],[-9.8,88.6]],.6],[[[4.4,60.2],[7.2,57.6],[6.4,53.6]],.75,!0],[[[-4.6,59.4],[-7.4,56.8],[-6.8,53]],.7,!0],[[[15.6,57.6],[13.2,55.4],[13.6,52.6]],.7,!0],[[[-15.6,58.2],[-13.2,55.8],[-13.8,52.8]],.7,!0],[[[4.6,40.2],[6.2,41],[8.4,40.6]],.6,!0],[[[-4.6,40.2],[-6.6,41.1],[-8.6,40.6]],.6,!0]],lb=[[[[.6,79.2],[6,76.2],[13.4,77.6]],1.55,!0],[[[1.2,76],[6.2,73.4],[11.2,74]],.9,!0],[[[-.6,79.4],[-5.8,76.6],[-13,78.2]],1.5,!0],[[[-1.2,75.8],[-6.6,73],[-11.8,74]],.95,!0],[[[3.8,49.8],[8.6,47.8],[14.4,49.4]],1.2,!0],[[[16,46.6],[11.2,45],[6.2,46]],1.2,!0],[[[4.2,43.8],[7.8,42.8],[11.6,43.6]],.85,!0],[[[-3.8,49.2],[-8.4,47.4],[-14.2,49.2]],1.2,!0],[[[-16,46.2],[-11.4,44.6],[-6.8,45.6]],1.2,!0],[[[-4.4,43.4],[-7.6,42.4],[-11.4,43.2]],.85,!0],[[[14.8,68],[13,62],[13.4,55]],.8,!0],[[[-14.8,66.6],[-13,60.4],[-13.6,54]],.8,!0]];function*ub(e){let t=document.createElement(`canvas`);t.width=t.height=S6;let n=t.getContext(`2d`,{willReadFrequently:!0});n.fillStyle=`#000`,n.fillRect(0,0,S6,S6),n.globalCompositeOperation=`lighter`,n.lineCap=`round`;let r=(t,r,a,o)=>{let[s,c,l,u,d,f,p,m]=eb[t]??e[t];i=e=>[s+(e[0]/r-d)/p*l,c+u-(e[1]/a-f)/m*u],n.save(),n.beginPath(),n.rect(s,c,l,u),n.clip(),o(Math.abs(l/p/r)),n.restore()},i=e=>e,a=(e,t,r=C6)=>Q(n,e.map(i),[t*.6,t,t,t*.5],r),o=(e,t,r,a=E6)=>{n.strokeStyle=a,n.lineWidth=t,n.setLineDash([...r]),n.beginPath(),e.map(i).forEach((e,t)=>t?n.lineTo(e[0],e[1]):n.moveTo(e[0],e[1])),n.stroke(),n.setLineDash([])},s=(e,t)=>e.forEach(([e,r,a])=>Q(n,e.map(i),a?[0,r*t*.4,r*t*.85,r*t,r*t*.72,r*t*.34,0]:[r*t,r*t*.92,r*t*.6,r*t*.26,0],T6)),c=(e,t)=>{n.fillStyle=t,n.beginPath(),e.map(i).forEach((e,t)=>t?n.lineTo(e[0],e[1]):n.moveTo(e[0],e[1])),n.closePath(),n.fill()},l=(e,t,r)=>{let a=i(e);n.fillStyle=r,n.beginPath(),n.arc(a[0],a[1],t,0,7),n.fill()};yield,r(`front`,100,100,e=>s(tb,e)),yield,r(`back`,100,100,e=>s(nb,e)),yield,r(`sleeve`,100,1,()=>{s(ab,7),o([[19.1,-180],[19.1,180]],1.2,[900,1],w6)}),yield,r(`slaF`,100,100,e=>{s(rb,e),a([[0,94.4],[.1,87],[0,80.4]],1.5),o([[3.1,94],[3.1,88],[2.6,85],[1.5,82.8],[.2,81.9]],1.1,[3,2.4],w6);for(let e of[1,-1])a([[e*9.4,94.2],[e*11.2,90.4],[e*13.4,86.4]],1.6),o([[e*8.8,94],[e*10.6,90.2],[e*12.8,86.2]],1,[3,2.4],w6)}),yield,r(`slaB`,100,100,e=>{s(ib,e),a([[0,94.4],[0,86],[0,76.6]],1.6);for(let e of[1,-1]){let t=e*.3;a([[e*5,88.6+t],[e*8.6,88.3],[e*12.2,88.8+t]],1.8),a([[e*5,88.6+t],[e*5.2,84],[e*5.5,80.6]],1.2,w6),a([[e*12.2,88.8+t],[e*12.2,84],[e*11.9,80.9]],1.2,w6),a([[e*5.5,80.6],[e*8.7,79.2],[e*11.9,80.9]],1.2,w6),l([e*8.6,87.2],1.7,C6)}}),yield,r(`jerF`,100,100,e=>{s(ob,e);for(let e of[1,-1])a([[e*17.2,94],[e*16.6,104],[e*17.2,116]],1.5,w6),o([[e*16.6,94],[e*16,104],[e*16.6,115.6]],1,[3,2.4],w6)}),yield,r(`jerB`,100,100,e=>{s(sb,e),a([[-17.6,130.6],[-9,129.9],[0,129.8],[9,129.9],[17.6,130.6]],1.4,w6),o([[-17.6,129.9],[-9,129.2],[0,129.1],[9,129.2],[17.6,129.9]],1,[3,2.4],w6);for(let e of[1,-1])a([[e*17.2,94],[e*16.6,104],[e*17.2,116]],1.5,w6)});let u=(e,t,r,o,s)=>{let c=(n,i=1)=>{let a=Math.cos(n),s=Math.sin(n),c=(Math.abs(a)**3.2+Math.abs(s)**3.2)**-.3125;return[e+a*c*r*i,t+s*c*o*i]},l=(e,t,n=1)=>Array.from({length:15},(r,i)=>c((e+(t-e)*i/14)*Math.PI/180,n));a(l(185,355),1.7),a(l(20,150),1.1,w6),Q(n,l(200,342,1.045).map(i),[0,.75*s,+s,.75*s,0],T6)};yield,r(`legF`,100,100,e=>{s(cb,e),a([[0,93.8],[.1,88],[0,82]],1.5);for(let e=0;e<4;e++){let t=92.2-e*1.7;a([[-1,t],[1,t+.9]],1.5,E6),a([[1,t],[-1,t+.9]],1.5,E6)}for(let t of[1,-1])u(t*10.4,69,4.4,8,e),u(t*9.95,46.6,3.7,5,e),o([[t*4.2,40.3],[t*10,40],[t*15.8,40.3]],1.1,[900,1],w6)}),yield,r(`legB`,100,100,e=>{s(lb,e),a([[0,93.8],[0,86],[0,77.4]],1.6);for(let e of[1,-1])a([[+e,90.6],[e*7.4,88.2],[e*14,88.9]],1.3,w6),o([[e*4.2,40.3],[e*10,40],[e*15.8,40.3]],1.1,[900,1],w6)}),yield,r(`ear`,100,100,()=>{c(u4([[-.32,155.35],[-.95,155.7],[-1.6,155.4],[-1.92,154.6],[-1.75,153.7],[-1.2,153.05],[-.5,152.85],[.02,153.15],[-.22,153.8],[.02,154.55],[-.32,155.35]],6),T6);for(let e=-4;e<5;e++)Q(n,[[.1,155.5],[-.12,156.3],[-.8,156.88],[-1.65,156.85],[-2.34,156.2],[-2.62,155.2],[-2.5,154.15],[-2.02,153.2]].map(i),[.4,3.8,4.8,5,4.6,4,2.8,.4].map(t=>Math.max(0,t+e)),`#1c0000`)}),yield,r(`cap`,1,1,()=>{o([[1,-.1],[1,1.1]],3,[900,1],C6),o([[.93,0],[.92,.6],[.86,.9]],1.3,[3.4,2.6],w6),o([[-.1,.055],[1.1,.055]],1.3,[3.4,2.6],w6),l([0,.52],4.6,w6),l([0,.52],2.6,C6)});let d=e=>{let t=e[0][0],r=e[e.length-1][0],[a]=i([t,0]),[o]=i([r,0]),s=n.createLinearGradient(a,0,o,0);for(let[n,i]of e)s.addColorStop((n-t)/(r-t),`rgb(0,${Math.round(i*255)},0)`);n.fillStyle=s,n.fillRect(a,0,o-a,S6)};yield,r(`scalp`,1,1,()=>{let e=-6,t=[[e,.46]];for(let n of[15,11,17,12,14,18,11,15,12,17,13,16,12,15])t.push([e+n*.6,.02],[e+n,.46]),e+=n;d(t);for(let[e,t,r,a,o]of[[9,74,20,2,2.2],[34,66,26,-3,1.8],[52,70,8,3,2.2],[79,60,4,2,2],[97,72,34,-2,1.8],[118,58,-8,3,2.2],[139,70,10,-2,2],[160,52,-14,2,2]])Q(n,[[e,t],[e+a*.3,(t+r)/2],[e+a,r]].map(i),[.2,o,.2],`#b00000`)}),yield,r(`lock`,1,1,()=>{d([[0,.44],[.46,0],[1,.46]]),Q(n,[[.3,1.02],[.36,.62],[.47,.3]].map(i),[2.6,2.2,.3],`#b00000`),Q(n,[[.7,.92],[.68,.66],[.62,.44]].map(i),[.3,1.9,.3],`#a00000`)}),yield,r(`shoe`,100,100,()=>{a([[5.6,9.8],[7.6,12.6],[10.3,13.6],[13,12.4],[15,9.6]],2.4),o([[5.8,9],[7.8,11.7],[10.3,12.7],[12.8,11.5],[14.8,8.8]],1.4,[3.6,3]),a([[8,1.2],[7.9,5.4],[8.8,9.6],[10.2,10.4],[11.6,9.6],[12.5,5.4],[12.4,1.2]],2);for(let e=0;e<5;e++){let t=2.4+e*1.5;for(let e of[1,-1])Q(n,[[10.2-e*1.7,t-.35],[10.2,t+.35],[10.2+e*1.7,t+.9]].map(i),[3,4.6,3],E6)}for(let e of[1,-1])o([[10.2+e*2.7,-1.6],[10.2+e*3.2,2.4],[10.2+e*3,6.8]],1.4,[3.6,3])});let f=new fu(t);return f.minFilter=ue,f.magFilter=ce,f.anisotropy=4,a6(f,[t])}function db(e,t){return{...F(e,t.look,t.frame.age,t.woman),black:(t.gear&te.black)!==0}}var fb=[[1.537,1,0],[1.552,1.05,1],[1.533,1.25,.2],[1.5285,.9,0],[1.532,1.42,.1],[1.555,1.15,.8],[1.53,1.5,0],[1.549,.86,1]],pb=e=>fb[e.nose]??fb[0],mb=[[0,0,0],[0,.25,.25],[.45,0,-.1],[-.05,-.15,-.5],[.75,-.2,0],[.12,.6,.35],[.95,.05,-.1],[-.25,.35,.55]],hb=[.1,.35,0,.15,.85,.75,-.1,.45];function gb(e){let[t,n,r]=mb[e.nose]??mb[0],i=[.72,.86,1,1.1,1.15,1.2][e.stage??2];return[t,n*i-(1-i)*.9,r*i,(hb[e.mouth]??0)+(e.woman?.12:0)]}var _b=[`hip`,`knee`,`shoulder`,`sleeve`,`elbow`,`twist`],vb=[`palm`,`belly`,`hat`],yb={hip:[`thigh`,`hips`],knee:[`shin`,`thigh`],shoulder:[`arm`,`collar`],sleeve:[`arm`,`collar`],elbow:[`fore`,`arm`],twist:[`hand`,`fore`]},bb=[...m,...[`L`,`R`].flatMap(e=>_b.map(t=>`${t}${e}`)),...vb],xb=e=>`${yb[e.slice(0,-1)][0]}${e.slice(-1)}`;function Sb(e){if(e in _)return _[e].up;if(e===`palm`)return`handR`;if(e===`belly`)return`spine`;if(e===`hat`)return`head`;let t=yb[e.slice(0,-1)][1];return t===`hips`?t:`${t}${e.slice(-1)}`}var Cb=[0,1.02,.02];function wb(e){return e in _?_[e].at:e===`palm`?[0,0,0]:e===`belly`?Cb:e===`hat`?_.head.at:_[xb(e)].at}var Tb=1.735,Eb=.04,e8={arm:.107,thigh:.062,short:.034,ahead:.01},t8=(e,t,n)=>e<t?t:e>n?n:e,n8=20.8;function r8(e){let t=e.inches*.0254,n=(t+Eb)/Tb,r=Math.sqrt(e.lb*.4536/(t*t)/(n8*n)),i=t8(1+(r-1)*(r>1?1.45:1.2),.86,1.52),a=e.slight?i8(e,i):0;return{tall:n,thick:a?i+a*1e-6:i,...e.woman&&{woman:!0},...a&&{slight:a}}}var i8=(e,t)=>(e.slight??0)*(1-.42*t8((e.age-16)/10,0,1))*(1-.55*t8((t-1.06)/.26,0,1))*(e.woman?.3:1),a8={hips:1.22,spine:1.9,belly:1.9,chest:.92,neck:1.25,collar:.86,arm:1.3,fore:1,hand:.35,thigh:1.42,shin:.95,foot:.3,toe:.3,hip:1.42,knee:1.15,shoulder:.95,sleeve:1.1,elbow:1.18,twist:.65},o8={hips:1.03,spine:.85,belly:.86,chest:.87,neck:.84,collar:.86,arm:.78,fore:.82,hand:.88,thigh:1.02,shin:.93,foot:.88,toe:.88,hip:1.03,knee:.97,shoulder:.82,sleeve:.83,elbow:.79,twist:.84},s8=-.0215,c8=.0025,l8={chest:.085,neck:.06,collar:.12,arm:.13,fore:.06,shoulder:.17,sleeve:.13,elbow:.1,twist:.04,spine:.03},u8=-.027,d8=e=>e in _||!vb.includes(e)?e.replace(/[LR]$/,``):e,f8=(e,t)=>(1+(t.thick-1)*(a8[d8(e)]??0))*(t.woman?o8[d8(e)]??1:1)*(1-(t.slight??0)*(l8[d8(e)]??0)),p8=(e,t)=>{let n=d8(e),r=n===`arm`||n===`shoulder`||n===`sleeve`,i=n===`thigh`||n===`hip`;return((t.thick-1)*(r?e8.arm:i?e8.thigh:0)+(t.woman?r?s8:i?c8:0:0)+(r?(t.slight??0)*u8:0))*(e.endsWith(`R`)?-1:1)},m8=e=>.055*t8((e.thick-1.08)/.26,0,1.25);function h8(e,t){let n=Sb(e),r=wb(e),i=n?wb(n):[0,0,0];if(e===`palm`)return[0,0,0];let a=r[0]-i[0]+p8(e,t);if(e===`neck`||e===`hat`)return[a,r[1]-i[1],r[2]-i[2]];if(e===`head`)return[a,r[1]-i[1]-e8.short,r[2]-i[2]+e8.ahead];if(e===`belly`){let e=m8(t);return[a,r[1]-i[1]-e*.35,r[2]-i[2]+e]}return[a,r[1]-i[1],r[2]-i[2]]}var g8=(e,t)=>t.tall**-.72*(1+.075*t8((17.5-e.age)/3.5,0,1))*(1+.1*t8(t.thick-1,0,.5)),_8=[.7655,-.64344,0];function v8(e,t,n,r,i,a=0,o=!1){let s=d8(e),c=wb(e),l=o&&s===`sleeve`?f8(`armL`,t)*(o===!0?1.07:o):f8(e,t),u=l,d=0,f=1,p=l;if(s===`head`||s===`hat`)u=f=p=n;else if(s===`palm`)u=f=p=1/t.tall;else if(s===`arm`||s===`fore`||s===`sleeve`||s===`elbow`||s===`twist`||s===`shoulder`||s===`hand`){let t=e.endsWith(`R`)?-1:1;u=l+(1-l)*_8[0]*_8[0],f=l+(1-l)*_8[1]*_8[1],d=(1-l)*_8[0]*_8[1]*t}t.woman&&s===`chest`&&(p=l/o8.chest),i[a]=u*r,i[a+1]=d*r,i[a+2]=0,i[a+3]=0,i[a+4]=d*r,i[a+5]=f*r,i[a+6]=0,i[a+7]=0,i[a+8]=0,i[a+9]=0,i[a+10]=p*r,i[a+11]=0,i[a+12]=-(u*c[0]+d*c[1]),i[a+13]=-(d*c[0]+f*c[1]),i[a+14]=-p*c[2],i[a+15]=1}var y8={w:512,h:256},b8={w:800,h:138,edge:12},x8=!1;function S8(e,t,r,i){let{w:o,h:s,edge:c}=b8,l=()=>{e.clearRect(0,0,o,s),e.save(),e.translate(c,c),n(e,o-2*c,s-2*c,{name:t,seed:r,large:!0,px:1,shadow:!1}),e.restore()};l(),x8||a().then(()=>{x8=!0,l(),i()})}var C8=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return(t-Math.floor(t))*2-1};function w8(e,t,n,r){let{w:i,h:a}=y8,o=a/2;e.clearRect(0,0,i,a),e.strokeStyle=`rgba(122,116,104,.55)`,e.lineWidth=2;for(let[t,n]of[[.3,.38],[.66,.58]])e.beginPath(),e.moveTo(0,t*o),e.bezierCurveTo(i*.3,(t+.05)*o,i*.7,(n-.05)*o,i,n*o),e.stroke();let s=.33*i,c=o-12;e.fillStyle=`#232634`;for(let a of S(t,n,r,s,c,3.2))e.beginPath(),u(e,a.ink,(i-s)/2+a.x,6+a.y),e.fill();e.fillStyle=`#fbfaf4`,e.fillRect(0,o,i,o);let l=i/3,d=o/9;for(let t=0;t<3;t++){e.fillStyle=[`#2c4f8f`,`#a63a36`,`#2f7650`][t],e.fillRect(t*l+3,o+3,l-6,d-4);for(let n=0;n<8;n++){let r=o+(n+1)*d,i=C8(t*17+n*3.7);i>.35&&(e.fillStyle=i>.72?`#ffe27a`:`#cfe6f7`,e.fillRect(t*l+3,r,l-6,d-2)),e.fillStyle=`#2a2f3d`,e.fillRect(t*l+9,r+d*.3,14,d*.36);let a=t*l+32,s=a+(l-48)*(.62+.36*Math.abs(C8(t*5.1+n*9.3)));for(let i=0;a<s;i++){let o=Math.min(s-a,14+20*Math.abs(C8(t+n*7.9+i*2.3)));e.fillRect(a,r+d*.32,o,d*.32),a+=o+7}}}e.strokeStyle=`rgba(42,47,61,.5)`,e.lineWidth=2;for(let t=1;t<3;t++)e.beginPath(),e.moveTo(t*l,o),e.lineTo(t*l,a),e.stroke()}var T8={waves:1,locs:2,twists:2.5,fade:3,buzz:4,afro:5,rows:6,braids:6},E8=new Set(j.filter(e=>![`buzz`,`waves`,`rows`,`braids`,`bald`].includes(e))),ex=(e=0)=>new Promise(t=>setTimeout(t,e)),tx=()=>new Promise(e=>typeof requestIdleCallback==`function`?requestIdleCallback(e,{timeout:4e3}):setTimeout(e,80)),nx=e=>{let t=performance.now();return()=>performance.now()-t<e?void 0:ex().then(()=>{t=performance.now()})},rx=(e,t)=>t>1?1:e.plain?0:t,ix=/^(loops|buckle|soles|studs|card|visor|shirtloops|shirtbuckle|whistle|flag)/,ax=/^(face|neck)$/,ox=/^(low|tail|top|peek|wide|burns)/,sx=10,cx=new Set([1,2,3,4,8,9,11,12,14,15,16,19,23,24]),lx=258,ux=e=>ax.test(e)||ox.test(e)||/^(ears|glasses|cap|brim|peak|shirtcollar|shirt|shell|jersey|ball|bare[LR])$/.test(e);async function dx(){let e=await fetch(y(`stage/player.glb`));if(!e.ok)throw Error(`no player.glb`);let t=await e.arrayBuffer(),n=nx(4),r=new DataView(t).getUint32(12,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,20,r)));if(i.extras.bones.length>36)throw Error(`too many joints in player.glb`);let{bones:a,points:o,parts:s}=i.extras,c=s.flatMap(e=>e.side?[{...e,first:e.first??0,points:e.points??0}]:[]),l=new Map,u=a.map(e=>a.indexOf(e.replace(/L$/,`R`))),d=o+c.reduce((e,t)=>e+t.points,0),f=(e,t,n,r,i)=>{l.set(e,[...l.get(e)??[],{start:n,count:t.count,far:r,farCount:i,edges:t.edges,place:d,fine:[],work:null,plain:/^(ears|collar|edge)$/.test(e)||t.count>780&&!/^(shell|bare[LR])$/.test(e)&&!ax.test(e)&&!ox.test(e)}]),ix.test(e)||(d+=t.edges+(ux(e)?2*t.edges+t.count:0))},p=e=>{let t=i.bufferViews[i.extras.views[e]];return[28+r+t.byteOffset,t.byteLength]},[m,h]=p(`index`),g=new Uint16Array(t,m,h>>1),_=new Uint16Array(g.length+c.reduce((e,t)=>e+t.count+t.farCount,0));_.set(g);let v=g.length,b=o;for(let e of s)f(e.side?`${e.name}L`:e.name,e,e.start,e.farStart,e.farCount);for(let e of c){let t=(t,n)=>{let r=v,i=b-e.first;for(let e=t;e<t+n;e+=3,v+=3)_[v]=g[e]+i,_[v+1]=g[e+2]+i,_[v+2]=g[e+1]+i;return r},n=t(e.start,e.count),r=t(e.farStart,e.farCount);f(`${e.name}R`,e,n,r,e.farCount),b+=e.points}await n();let x=async(e,r,i,a=!1)=>{let s=r.length/d,l=[t,p(e)[0],o*s];if(!a)r.set(new r.constructor(...l));else{let e=new Int8Array(...l);for(let t=0;t<e.length;t++)r[t]=e[t]*lx}let u=o;for(let e of c){if(r.copyWithin(u*s,e.first*s,(e.first+e.points)*s),i)for(let t=0;t<e.points;t++)i(r,(u+t)*s);u+=e.points}return await n(),r},S=(e,t)=>{e[t]=-e[t]},C=await x(`position`,new Int16Array(d*4),S);for(let e of l.get(`shirt`)??[]){let t=.0975/X*32767,n=[[],[],[]];for(let r=e.start;r<e.start+e.count;r+=3){let e=[_[r],_[r+1],_[r+2]];n[e.every(e=>Math.abs(C[4*e])<=t)?0:C[4*e[0]]>0?1:2].push(...e)}_.set(n.flat(),e.start),e.sides=n.map(e=>e.length)}return{index:_,parts:l,bones:a,cells:i.extras.sheet,told:new Set,spot:C,nor:await x(`normal`,new Int16Array(d*4),S,!0),push:await x(`push`,new Int8Array(d*4),S),leaf:await x(`uv`,new Uint16Array(d*2)),tag:await x(`tag`,new Uint8Array(d*4)),bone:await x(`skinIndex`,new Uint8Array(d*4),(e,t)=>{for(let n=0;n<4;n++)e[t+n]=u[e[t+n]]}),weight:await x(`skinWeight`,new Uint8Array(d*4))}}function fx({index:e,tag:t},n){let r=e.subarray(n.start,n.start+n.count),i=e=>t[4*e+3]&12;if(!i(r[0]))return null;let a=r[0],o=a;for(let e of r)a=Math.min(a,e),o=Math.max(o,e);let s=o-a+1,c=s+n.edges,l=new Int32Array(c).fill(-1),u=new Int32Array(c).fill(-1),d=new Uint8Array(c);for(let e=o,t=o;e>=a;e--)i(e)>4?t=e:u[e-a]=Math.min(e+3,t);for(let e=a,t=0;e<=o;e++)i(e)>4?(d[e-a]=9,t=0):(d[e-a]=t%3*4,t>2&&(l[e-a]=e-3),t++);return{at:e=>e<n.place?e-a:e-n.place+s,own:s,before:l,after:u,column:d}}function*px(e,t,n,r,i=null){let{spot:a,nor:o,push:s,tag:c,leaf:l,bone:u,weight:d}=e,f=new Map,p=new Map,m=[],h=[],g=c[4*t[0]]===sx,_=e=>{let t=f.get(e);if(t!==void 0)return t;t=m.length,f.set(e,t);let n=4*e,r=((a[n]+32768)*65536+a[n+1]+32768)*65536+a[n+2]+32768,i=p.get(r);i===void 0&&p.set(r,t),m.push(i??t);let l=o[n]/lx,u=o[n+1]/lx,d=o[n+2]/lx,_=(l*s[n]+u*s[n+1]+d*s[n+2])/16129,v=g?1:c[n+3]&2?0:Math.min(1,Math.max(0,(_-.84)*8)),y=s[n]+(l-s[n])*v,b=s[n+1]+(u-s[n+1])*v,x=s[n+2]+(d-s[n+2])*v,S=Math.hypot(y,b,x)||1;return h.push(y/S,b/S,x/S),t},v=(e,t)=>e<t?e*32768+t:t*32768+e,y=new Map,b=new Map,x=new Int32Array(r),S=new Int32Array(r),C=new Int32Array(r),w=new Uint8Array(r),T=new Uint32Array(t.length*4),E=new Int32Array(t.length),D=new Float32Array(r*4),O=0;for(let e=0;e<t.length;e++){let r=t[e],i=t[e%3==2?e-2:e+1],o=_(r),s=_(i),c=v(o,s),l=y.get(c);if(l!==void 0){E[e]=n+l,w[l]=0;continue}let u=O++;y.set(c,u),E[e]=n+u,x[u]=r,S[u]=i,w[u]=1;let d=0,f=0;for(let e=0;e<3;e++){let t=a[4*i+e]-a[4*r+e];d+=t*h[3*o+e],f-=t*h[3*s+e]}let p=v(m[o],m[s]),g=b.get(p);g===void 0&&b.set(p,g=u),C[u]=g;for(let e=0;e<3;e++)D[4*g+e]-=(d*h[3*o+e]+f*h[3*s+e])/8;D[4*g+3]++,O&15||(yield)}yield;let k=(e,t,n,r,i,a)=>{let o=e[4*n+a],s=e[4*r+a];return t<0?i<0?0:(2*s-o-e[4*i+a])/8:i<0?(2*o-s-e[4*t+a])/8:(o+s-e[4*t+a]-e[4*i+a])/16},A=new Int32Array(g?2*r:0).fill(-2),j=(e,t,n,r,i)=>{let o=4*C[e];for(let e=0;e<3;e++)D[o+e]=k(a,t,n,r,i,e);D[o+3]=1};if(i)for(let e=0;e<O;e++){let{at:t,before:n,after:r,column:a}=i,o=x[e],s=S[e],c=t(o),l=t(s),u=a[c],d=a[l];if(e&31||(yield),r[c]===s||r[l]===o){r[c]!==s&&(x[e]=s,S[e]=o);let i=x[e],a=S[e],l=n[t(i)],u=r[t(a)];A[2*e]=l,A[2*e+1]=u,j(e,l,i,a,u)}else(u===10||d===10||Math.abs(u-d)===8)&&D.set([0,0,0,1],4*C[e])}else if(g){let e=new Map,t=new Map;for(let n=0;n<O;n++)w[n]&&(e.set(x[n],S[n]),t.set(S[n],x[n]));for(let n=0;n<O;n++)w[n]&&j(n,t.get(x[n])??-1,x[n],S[n],e.get(S[n])??-1);yield}else if(cx.has(c[4*t[0]])){let e=new Float32Array(3*r),i=new Uint8Array(r),o=new Map,s=e=>m[f.get(e)],c=(e,t,n)=>{for(let r=0;r<3;r++)e[r]=a[4*n+r]-a[4*t+r];return Math.hypot(e[0],e[1],e[2])},l=new Float32Array(3),u=new Float32Array(3),d=new Float32Array(3);for(let r=0;r<t.length;r+=3){c(l,t[r],t[r+1]),c(u,t[r],t[r+2]);let a=l[1]*u[2]-l[2]*u[1],o=l[2]*u[0]-l[0]*u[2],s=l[0]*u[1]-l[1]*u[0],d=Math.hypot(a,o,s)||1;for(let t=0;t<3;t++){let c=C[E[r+t]-n],l=3*c;i[c]++?(a*e[l]+o*e[l+1]+s*e[l+2])/d>.766&&(i[c]=9):(e[l]=a/d,e[l+1]=o/d,e[l+2]=s/d)}r%48==0&&(yield)}for(let t=0;t<O;t++)if(C[t]===t&&i[t]===9){let n=f.get(x[t]),r=f.get(S[t]),i=3*t,a=t=>h[3*t]*e[i]+h[3*t+1]*e[i+1]+h[3*t+2]*e[i+2]>.94,o=a(n),s=a(r);if(t&31||(yield),o&&s)continue;c(l,x[t],S[t]);let u=3*(o?n:r),d=o||s?(l[0]*h[u]+l[1]*h[u+1]+l[2]*h[u+2])/4:0;for(let e=0;e<3;e++)D[4*t+e]=(o?-d:d)*h[u+e];D[4*t+3]=1}let p=(e,t)=>{let n=o.get(e);n?n.push(t):o.set(e,[t])};for(let e=0;e<O;e++)C[e]===e&&i[e]<9&&(p(s(x[e]),S[e]),p(s(S[e]),x[e]));yield;let g=(e,t,n,r,i)=>{let a=o.get(s(t));if(a.length!==2)return!1;let u=c(e,t,s(a[0])===s(n)?a[1]:a[0]),d=i*r/(u||1);for(let t=0;t<3;t++)e[t]*=d;return e[0]*l[0]+e[1]*l[1]+e[2]*l[2]>.64*r*r};for(let e=0;e<O;e++)if(C[e]===e&&i[e]<9){let t=x[e],n=S[e],r=c(l,t,n),i=g(u,t,n,r,-1),a=g(d,n,t,r,1);if(e&15||(yield),!i&&!a)continue;for(let t=0;t<3;t++)D[4*e+t]=i&&a?(u[t]-d[t])/16:i?(u[t]-l[t])/8:(l[t]-d[t])/8;D[4*e+3]=1}}let M=new Int8Array(e.bones.length).fill(-1),N=0;for(let e of f.keys())for(let t=0;t<4;t++){let n=u[4*e+t];d[4*e+t]&&M[n]<0&&(M[n]=N++)}let P=N>1&&!g?new Float32Array(3*m.length*N):null,ee=e=>m[f.get(e)];if(P){let e=new Float32Array(6*m.length),t=new Float32Array(N);yield;for(let n=0;n<O;n++)if(C[n]===n){let r=x[n],i=S[n],o=[ee(r),ee(i)],s=a[4*i]-a[4*r],c=a[4*i+1]-a[4*r+1],l=a[4*i+2]-a[4*r+2],f=1/(s*s+c*c+l*l||1);t.fill(0),n&15||(yield);for(let e=0;e<4;e++){let n=d[4*r+e],a=d[4*i+e];n&&(t[M[u[4*r+e]]]-=n),a&&(t[M[u[4*i+e]]]+=a)}for(let n of o){let r=6*n;e[r]+=s*s*f,e[r+1]+=s*c*f,e[r+2]+=s*l*f,e[r+3]+=c*c*f,e[r+4]+=c*l*f,e[r+5]+=l*l*f;for(let e=0;e<N;e++)if(t[e]){let r=t[e]*f,i=3*(n*N+e);P[i]+=s*r,P[i+1]+=c*r,P[i+2]+=l*r}}}for(let t=0;t<m.length;t++)if(m[t]===t){let n=6*t,r=(e[n]+e[n+3]+e[n+5])*.02||1,i=e[n]+r,a=e[n+1],o=e[n+2],s=e[n+3]+r,c=e[n+4],l=e[n+5]+r,u=s*l-c*c,d=o*c-a*l,f=a*c-o*s,p=i*l-o*o,m=a*o-i*c,h=i*s-a*a,g=i*u+a*d+o*f;for(let e=0;e<N;e++){let n=3*(t*N+e),r=P[n]/g,i=P[n+1]/g,a=P[n+2]/g;P[n]=u*r+d*i+f*a,P[n+1]=d*r+p*i+m*a,P[n+2]=f*r+m*i+h*a}t&31||(yield)}}let F=new Float32Array(e.bones.length),I=[],te=new Float32Array(3),ne=(e,t,n,r,i,a=-1)=>{let o=a>=0&&A[2*a]>-2,s=0;for(let r=0;r<3;r++){let i=e[4*t+r]+e[4*n+r]+(o?2*k(e,A[2*a],t,n,A[2*a+1],r):0);te[r]=i,s+=i*i}s=Math.sqrt(s);for(let n=0;n<3;n++)e[4*r+n]=s<i*.16?e[4*t+n]:Math.round(te[n]/s*i);e[4*r+3]=(e[4*t+3]+e[4*n+3])/2};for(let e=0;e<O;e++){let t=x[e],r=S[e],i=n+e,f=4*C[e],p=Math.min(t,r);for(let e=0;e<4;e++)a[4*i+e]=Math.round((a[4*t+e]+a[4*r+e])/2+(e<3?D[f+e]/D[f+3]:0));ne(o,t,r,i,127*lx,g?e:-1),ne(s,t,r,i,127),l[2*i]=(l[2*t]+l[2*r])/2,l[2*i+1]=(l[2*t+1]+l[2*r+1])/2,c[4*i]=c[4*p],c[4*i+1]=c[4*t+1]&c[4*r+1],c[4*i+2]=(c[4*t+2]+c[4*r+2])/2,c[4*i+3]=c[4*t+3]&c[4*r+3],I.length=0;for(let e of[t,r])for(let t=0;t<4;t++){let n=u[4*e+t],r=d[4*e+t];r&&(F[n]||I.push(n),F[n]+=r)}if(P&&I.length>1){let e=3*ee(t)*N,n=3*ee(r)*N;for(let i of I){let o=3*M[i],s=0;for(let i=0;i<3;i++)s+=(P[e+o+i]-P[n+o+i])*(a[4*r+i]-a[4*t+i]);F[i]=Math.max(.01,F[i]+s/4)}}I.length>1&&I.sort((e,t)=>F[t]-F[e]);let m=0,h=255;for(let e=0;e<4&&e<I.length;e++)m+=F[I[e]];for(let e=3;e>=0;e--){let t=I[e],n=t===void 0?0:e?Math.floor(F[t]/m*255):h;u[4*i+e]=n?t:0,d[4*i+e]=n,h-=n}for(let e of I)F[e]=0;e&15||(yield)}for(let e=0,n=0;e<t.length;e+=3,n+=12){let r=t[e],i=t[e+1],a=t[e+2],o=E[e],s=E[e+1],c=E[e+2];T[n]=r,T[n+1]=o,T[n+2]=c,T[n+3]=o,T[n+4]=i,T[n+5]=s,T[n+6]=c,T[n+7]=s,T[n+8]=a,T[n+9]=o,T[n+10]=s,T[n+11]=c}return i&&O<=i.before.length-i.own&&(yield,mx(i,x,S,O,n)),T}function mx({at:e,own:t,before:n,after:r,column:i},a,o,s,c){let l=new Int32Array(t).fill(-1),u=t=>Math.abs(i[e(a[t])]-i[e(o[t])]);for(let t=0;t<s;t++)u(t)===4&&Math.abs(a[t]-o[t])===1&&(l[e(Math.min(a[t],o[t]))]=c+t);for(let d=0;d<s;d++){let s=a[d],f=o[d],p=e(s),m=e(f),h=c+d,g=t+d,_=(t,i)=>{n[g]=t,r[g]=i,t>=0&&(r[e(t)]=h),i>=0&&(n[e(i)]=h)};r[p]===f?(i[g]=i[p],_(s,f)):u(d)===4?(i[g]=(i[p]+i[m])/2,Math.abs(s-f)>1&&_(l[Math.min(p,m)],l[Math.max(p,m)-1])):i[g]=10}}var hx=class{s;ahead=new Map;waiting=[];busy=!1;resting=!1;constructor(e){this.s=e}*smooth(e,t){let{index:n,told:r}=this.s,i=2*t.edges+t.count,a=(e,t)=>{for(let n of r)n(e,t)},o=ox.test(e)?fx(this.s,t):null,s=yield*px(this.s,n.subarray(t.start,t.start+t.count),t.place,t.edges,o);a(t.place,t.edges),ux(e)?(ax.test(e)||(t.fine[0]=s,yield),t.fine[1]=yield*px(this.s,s,t.place+t.edges,i,o),t.fine[0]??=t.fine[1],a(t.place+t.edges,i)):t.fine=[s,s]}step(e,t,n,r){let i=rx(t,n);for(;!t.fine[i]&&performance.now()<r;)(t.work??=this.smooth(e,t)).next().done&&(t.work=null);return!!t.fine[i]}want(e,t=0){let n=!0;for(let r of e)!ix.test(r)&&this.s.parts.get(r)?.some(e=>!e.fine[rx(e,t)])&&(this.ahead.set(r,Math.max(t,this.ahead.get(r)??0)),n=!1);return n||this.work(),n}done(){return this.ahead.size?new Promise(e=>{this.waiting.push(e)}):Promise.resolve()}async work(){if(this.busy)return;this.busy=!0,await ex();let e=performance.now()+4;for(let[t]of this.ahead){let n=this.s.parts.get(t),r=()=>n.find(e=>!e.fine[rx(e,this.ahead.get(t))]);for(let n=r();n;n=r())this.step(t,n,this.ahead.get(t),e)||(await ex(),e=performance.now()+4);this.ahead.delete(t)}this.busy=!1;for(let e of this.waiting.splice(0))e()}async idle(){if(!this.resting){this.resting=!0,await ex(3e3);for(let e of[0,1])for(let t of[`ball`,...this.s.parts.keys()])if(!ix.test(t)&&!(e&&t.startsWith(`top`)))for(let n of this.s.parts.get(t))for(;!n.fine[rx(n,e)];)await tx(),this.step(t,n,e,performance.now()+3)}}},gx,_x=()=>gx??=dx().then(e=>({s:e,smith:new hx(e)})).catch(e=>{throw gx=void 0,e});async function vx(e){let{s:t,smith:n}=await _x(),r=nx(5),i=ub(t.cells),a=i.next();for(;!a.done;)await r(),a=i.next();let o=s(),c=o.next();for(;!c.done;)await r(),c=o.next();let l=new yl(c.value,1152,1152,R);l.magFilter=l.minFilter=ce,l.unpackAlignment=1,l.needsUpdate=!0;let u={spot:new fs(t.spot,4,!0),nor:new fs(t.nor,4,!0),push:new fs(t.push,4,!0),leaf:new fs(t.leaf,2,!0),tag:new fs(t.tag,4),skinIndex:new fs(t.bone,4),skinWeight:new fs(t.weight,4,!0)},d=(e,t)=>{for(let n of Object.values(u))n.addUpdateRange(e*n.itemSize,t*n.itemSize),n.needsUpdate=!0};t.told.add(d),n.idle();let f=new x6,p=f.ready.bind(f),m=fy(),h=new Set;return f.ready=async(e,t,r,i)=>{await p(e,t,r,i);for(let e of h)e.fit(!!r);await n.done()},{attributes:u,index:t.index,parts:t.parts,smith:n,bones:t.bones,sheet:a.value,signs:l,scraps:new Map,day:`gold`,spare:[],balls:[],traits:e,faces:f,frame:-1,trial:!1,plain:!1,people:h,close:new Map,ink:m,cel:l4(m),forget(){t.told.delete(d)}}}function yx(e,t,n,r=0){let i=[...n].sort((e,t)=>b(e)-b(t)),a=i.flatMap(t=>(e.parts.get(t)??[]).map(()=>b(t))),o=i.flatMap(t=>e.parts.get(t)??[]),s=o.map(t=>e.index.subarray(t.start,t.start+t.count)),c=[r?o.map((e,t)=>e.fine[rx(e,r-1)]??e.fine[0]??s[t]):[],s,o.map(t=>e.index.subarray(t.far,t.far+t.farCount))],l=c.map(e=>e.reduce((e,t)=>e+t.length,0)),u=l[0]+l[1]+l[2],d=[c[0],c[1]].map(e=>{let t=[0,0,0,0,0,0];return e.forEach((e,n)=>{let{sides:r,count:i}=o[n];r?r.forEach((n,r)=>{t[r]+=n*e.length/i}):a[n]<4&&(t[a[n]&&a[n]+2]+=e.length)}),t}),f=u+1500,p=l[0]>0,m=e=>e.count>=u&&e.count<=u*2+1500&&p===e.array instanceof Uint32Array,h=t.index;if(!h||!m(h)){h&&e.spare.push(h);let n=e.spare.findIndex(m);h=n<0?new fs(p?new Uint32Array(f):new Uint16Array(f),1).setUsage(nr):e.spare.splice(n,1)[0],t.setIndex(h)}let g=0;for(let e of c)for(let t of e)h.array.set(t,g),g+=t.length;return h.needsUpdate=!0,{size:l,apart:d}}function bx(e,t,{w:n,h:r},i){let a=e.scraps.get(t);if(a)return a;let[o,s]=c6(n,r),c=new fu(o);if(a=c,a.anisotropy=4,i(s,()=>{c.needsUpdate=!0}),e.scraps.size>40){let t=new Set([...e.people].flatMap(e=>[e.u.paper.value,e.u.strip.value]));for(let[n,r]of e.scraps)t.has(r)||(r.dispose(),e.scraps.delete(n))}return e.scraps.set(t,a),a}function xx(e){let t=new nc;t.boundingSphere=new ys;for(let[n,r]of Object.entries(e.attributes))t.setAttribute(n,r);return t.setAttribute(`position`,e.attributes.spot),t}var Sx=new Tr,Cx=new Tr,wx=new G,Tx=new G,Ex=new G,e5=new W,t5=new yi,n5=new yi,r5=class extends xa{updateMatrixWorld(e){e&&super.updateMatrixWorld(!0)}},i5=class extends vl{of;constructor(e){super(),this.of=e}updateMatrixWorld(e){this.position.copy(this.of.position),this.quaternion.slerpQuaternions(Sx,this.of.quaternion,.5),super.updateMatrixWorld(e)}},a5=class extends vl{of;axis;constructor(e,t){super(),this.of=e,this.axis=t}updateMatrixWorld(e){let t=this.of.quaternion,n=this.axis,r=t.x*n.x+t.y*n.y+t.z*n.z;Cx.set(n.x*r,n.y*r,n.z*r,t.w),Cx.lengthSq()<1e-8?Cx.identity():Cx.normalize(),this.position.copy(this.of.position),this.quaternion.slerpQuaternions(Sx,Cx,.5),super.updateMatrixWorld(e)}},o5=({x:e,y:t,z:n},r,i=.66,a=1.34)=>{let o=.7655*r*e-.6434*t;return c5((2*(e*e+t*t+n*n-o*o)-i)/(a-i))},s5=({x:e,z:t},n)=>c5((n-1+2*(e*e+t*t))/.6),c5=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},l5=.042,u5=.03,d5=e=>c5(e.y),f5=e=>c5((e.y+.45)/.8),p5=class extends vl{of;axis;share;loose=!1;constructor(e,t,n){super(),this.of=e,this.axis=t,this.share=n}updateMatrixWorld(e){if(Cx.setFromUnitVectors(this.axis,wx.copy(this.axis).applyQuaternion(this.of.quaternion)),this.quaternion.slerpQuaternions(Sx,Cx,this.share),this.position.copy(this.of.position).addScaledVector(wx,-(this.loose?u5:l5)*this.share*d5(wx)),!this.loose){let{x:e,y:t}=this.axis;this.position.addScaledVector(Tx.set(e<0?t:-t,Math.abs(e),0).applyQuaternion(Cx),-.02*this.share*f5(wx))}super.updateMatrixWorld(e)}},m5={hip:e=>new i5(e),knee:e=>new i5(e),elbow:e=>new i5(e),shoulder:(e,t)=>new p5(e,t,.5),sleeve:(e,t)=>new p5(e,t,1),twist:(e,t)=>new a5(e,t)},h5=[.7662,-.6426,0],g5=[.6426,.7662,0],_5=(e,t,n,r,i)=>i.set((h5[0]*t+g5[0]*n)*(e===`L`?1:-1),h5[1]*t+g5[1]*n,r),v5=[.078,-.099,-.035],y5=[.08,-.025,0],b5=[.07,-.0285,0],x5=[0,.092,.166],S5=[0,.12,-.01],C5=`L`,w5=[[`head`,`head`],[`armL`,`foreL`],[`foreL`,`handL`],[`armR`,`foreR`],[`foreR`,`handR`]],T5=[[0,.09,.004],[0,.2,-.004],.1],E5=[[0,.095,-.004],[0,.15,-.012],.128],e7={shirt:[.05,.036,.026],pads:[.058,.04,.028]},t7=210,n7=620,r7=950,i7=480,a7=480,o7=1.1,s7=.0045,c7=class{pool;root=new r5;bone={};build={tall:1,thick:1};spot={palm:new xa};palm=new vl;hat=new vl;joints={};u=fy();geometry;skeleton;is={lid:`head`,chin:!0,ball:!1,cap:!0,headset:!1,sheet:!1,whistle:!1,flag:!1};stare=!1;thrift=0;deep;kit;own;pads=!0;words=``;pen=0;text=``;mood=`calm`;past=`calm`;since=-9;last=-9;want={L:null,R:null};idle={L:`rest`,R:`rest`};keeps={L:null,R:null};away=`hand`;full=[0,0,0];apart=[];worn=[];frame=-1;near=!0;close=!1;level=0;got=0;best=!1;lacks=!1;wink=0;main;line;cast;constructor(e,t){this.pool=e;let{bone:n,root:r,u:i,joints:a}=this;for(let e of m){let{up:t}=_[e],i=a[e]=n[e]=new vl;i.name=e,(t?n[t]:r).add(i)}for(let e of[`L`,`R`])for(let t of _b){let r=`${t}${e}`,i=n[xb(r)],o=t===`twist`?`hand${e}`:t===`shoulder`||t===`sleeve`?`fore${e}`:null,s=o?new G(...h8(o,{tall:1,thick:1})).normalize():new G;a[r]=m5[t](i,s),n[Sb(r)].add(a[r])}a.palm=this.palm,a.hat=this.hat,a.belly=new vl,this.palm.name=`palm`,this.hat.name=`hat`,n.spine.add(a.belly),n.head.add(this.hat),this.palm.add(this.spot.palm),this.skeleton=new Sl(e.bones.map(e=>a[e]),e.bones.map(()=>new yi)),this.geometry=xx(e),i.sheet.value=e.sheet,i.signs.value=e.signs,this.wink=Math.random()*4;let o=(e,t,n=!1)=>{let r=new _l(this.geometry,e);return r.bindMode=`detached`,r.bind(this.skeleton,new yi),r.boundingSphere=new ys(new G(0,.9,0),t),r.onBeforeRender=(e,t,i)=>{this.before(e,i.position,i.projectionMatrix.elements[5],n),r.material.uniformsNeedUpdate=!0},r};this.main=o(e.cel.body,1.9),this.line=o(e.cel.line,1.9),this.cast=o(e.cel.cast,3.2,!0),this.cast.renderOrder=-1;let s=o(e.cel.deep,1.9);s.frustumCulled=!1,s.renderOrder=-2,this.deep=s,this.pieces(this.main),r.add(this.main,this.line,this.cast),this.wear(t)}pieces(e){let{geometry:t,pool:{cel:n}}=this,r=e.onBeforeRender,i=t.drawRange,a=(e=.1)=>e<=0?n.hang:e>=.35?n.lift:n.shirt,o=[],s=0;e.onBeforeRender=(c,l,u,d,f,p)=>{r.call(e,c,l,u,d,f,p),o.length=0;let{pads:m}=this,h=m?n.body:n.civil,g=m?n.rest:n.capped,_=this.near&&this.u.calm.value>0&&(m||!this.pool.plain);if(e.material=_?g:h,s=i.start,!_){f!==h&&(o.push([h,i.count]),t.setDrawRange(s,0));return}let[v,y,b,x,S,C]=this.apart[this.level&&this.full[0]?0:1],w=v+y+b+x+S+C;if(m)o.push([n.jersey,v],[n.hands,x],[n.limbs,S],[n.shell,C]);else{let{x:e,y:t}=this.u.lift.value,r=a(e),i=a(t);o.push([n.chest,v]),r===i?o.push([r,y+b]):o.push([r,y],[i,b]),o.push([n.hands,x],[n.slacks,S+C])}f===g||f===h?t.setDrawRange(s+w,i.count-w):(o.push([g,i.count-w]),t.setDrawRange(s,0))},e.onAfterRender=(n,r,i)=>{for(let[a,c]of o)c&&(t.setDrawRange(s,c),n.renderBufferDirect(i,r,t,a,e,null)),s+=c}}get shirt(){return!this.pads}samples(e=!1){let{cel:t,people:n,plain:r}=this.pool,i=[];if(!e&&(r&&!this.pads||[...n].some(e=>e!==this&&e.pads===this.pads)))return i;for(let e of this.pads?[t.rest,t.limbs,t.hands,t.jersey,t.shell]:[t.capped,t.slacks,t.hands,t.chest,t.hang,t.shirt,t.lift]){if(this.main.children.some(t=>t.material===e))continue;let t=new _l(this.geometry,e);t.bindMode=`detached`,t.bind(this.skeleton,new yi),t.visible=!1,this.main.add(t),i.push(t)}return i}before(e,t,n,r){let{u:i,bone:a,pads:o,build:s}=this,c=e.info.render.frame;if(c!==this.frame){this.frame=c,this.pool.frame!==c&&(this.pool.frame=c,this.pool.faces.next(e)),e.getDrawingBufferSize(e5),i.size.value.set(e5.x,e5.y,e.getPixelRatio());let r=(this.thrift?.2:1)*e5.y*.5*n/Tx.setFromMatrixPosition(a.neck.matrixWorld).distanceTo(t);this.near=r>t7;let l=!this.pool.trial;this.close=l&&(r>h6&&!this.pool.faces.twice?2:r>r7),this.level=l?this.pool.faces.twice?r<i7?0:this.best?2:1:r>r7?2:+(r>n7):0,this.level&&this.closeUp(),i.thin.value=Math.max(0,o7*(this.thrift?.2:1)/r-s7);let u=this.skeleton.boneMatrices,d=i.joint.value;for(let e=0,t=0;t<d.length&&e<u.length;e+=16)for(let n=0;n<3;n++)d[t++]=u[e+n],d[t++]=u[e+n+4],d[t++]=u[e+n+8],d[t++]=u[e+n+12];let[f,p,m]=this.is.lid===`head`&&o?E5:T5,h=o?e7.pads:e7.shirt,g=s.tall*f8(`armL`,s);w5.forEach(([e,t],n)=>{let r=i.from.value[n],o=i.to.value[n];if(e===`head`){Tx.set(...f).applyMatrix4(a.head.matrixWorld),r.set(Tx.x,Tx.y,Tx.z,m*s.tall),Tx.set(...p).applyMatrix4(a.head.matrixWorld),o.set(Tx.x,Tx.y,Tx.z,m*s.tall);return}let c=a[e].matrixWorld.elements,l=a[t].matrixWorld.elements,u=n%2;r.set(c[12],c[13],c[14],h[+!u]*g),o.set(l[12],l[13],l[14],h[u?1:2]*g)}),i.sunIn.value.copy(i.sun.value).transformDirection(t5.copy(a.head.matrixWorld).transpose()),i.eyeIn.value.set(...T5[0]).applyMatrix4(a.head.matrixWorld).sub(t).negate().transformDirection(t5),i.skyIn.value.set(0,1,0).transformDirection(t5),i.torso.value.copy(a.chest.matrixWorld).invert().premultiply(t5.makeTranslation(..._.chest.at)),i.calm.value=this.near?Math.min(1,Math.max(0,(r-400)/300)):-1,i.bend.value.set(o5(a.foreL.quaternion,1),o5(a.foreR.quaternion,-1)),i.tip.value.set(o5(a.foreL.quaternion,1,.18,1.5),o5(a.foreR.quaternion,-1,.18,1.5),this.pads?d5(wx.set(.7655,-.6434,0).applyQuaternion(a.armL.quaternion)):0,this.pads?d5(wx.set(-.7655,-.6434,0).applyQuaternion(a.armR.quaternion)):0),i.fold.value.set(s5(a.thighL.quaternion,.75),s5(a.thighR.quaternion,.75),s5(a.shinL.quaternion,.34),s5(a.shinR.quaternion,.34)),o||(wx.setFromMatrixColumn(a.chest.matrixWorld,1).normalize(),i.lift.value.set(this.raised(1),this.raised(3),this.across(1),this.across(3)),i.calm.value>0&&([a.armL,a.foreL,a.armR,a.foreR].forEach((e,t)=>i.arms.value[t].setFromMatrixPosition(e.matrixWorld).applyMatrix4(i.torso.value)),this.pit(`L`,i.lift.value.x,i.arms.value[4]),this.pit(`R`,i.lift.value.y,i.arms.value[5])));let v=performance.now()/1e3,y=v+this.wink,b=y%3.7,x=r>a7?v-this.since:9,S=x<.03?this.past:this.mood,C=s6(S,y,v);this.last=v,i.face.value=this.pool.faces.get(this.own,C.as??S,this.close),i.jaw.value=this.is.lid===`head`&&this.is.chin&&o?C.jaw*.6:C.jaw,i.wink.value=!this.stare&&(x<.07||C.blinks&&(b<.11||b>.3&&b<.4&&Math.floor(y/3.7)%3==0))?1:0,this.feel()&&this.dress()}let[l,u,d]=this.full;!this.near||r?this.geometry.setDrawRange(l+u,d):this.level&&l?this.geometry.setDrawRange(0,l):this.geometry.setDrawRange(l,u);let f=this.pool.ink,p=i;for(let e in p)f[e].value=p[e].value}feel(){let{bone:e,build:{tall:t}}=this,n=!1;wx.setFromMatrixPosition(e.chest.matrixWorld);let r=wx.clone(),i=e.head.matrixWorld.elements[13],a=this.root.position.y,o=[Tx.setFromMatrixPosition(e.handL.matrixWorld).clone(),Ex.setFromMatrixPosition(e.handR.matrixWorld).clone()],s=o[0].distanceTo(o[1])<.224*t,c=this.pool.balls.find(e=>e.visible&&e.parent&&e.matrixWorld.elements[13]>-5&&wx.setFromMatrixPosition(e.matrixWorld).distanceToSquared(r)<1.7);for(let[l,u]of[`L`,`R`].entries()){let d=e[`hand${u}`].matrixWorld,f=o[l],p=null;if(this.is.ball&&u===this.kit.throws)p=`claw`;else if(c){let e=Tx.setFromMatrixPosition(c.matrixWorld),t=_5(u,...y5,Ex).applyMatrix4(d),n=t.distanceTo(e);if(n<.3){let r=_5(u,...v5,wx).applyMatrix4(d).distanceTo(e);wx.setFromMatrixColumn(c.matrixWorld,2).normalize().multiplyScalar(.135);let i=Math.min(wx.clone().add(e).distanceTo(t),e.clone().sub(wx).distanceTo(t));p=r<.055?`claw`:i<.105?`cradle`:n<.19?`claw`:`open`}}p!==this.keeps[u]&&(this.keeps[u]=p,n=!0);let m=e[`fore${u}`],h=Math.abs(m.quaternion.w)<(this.idle[u]===`fist`?.9:.8),g=m.matrixWorld.elements[13],_=f.y-a<.2*t&&g-f.y>.16*t,v=f.y>i+.06*t,y=_?`prop`:v?`open`:h?s||f.distanceToSquared(r)<.036?`open`:`fist`:`rest`;y!==this.idle[u]&&(this.idle[u]=y,n=!0)}return n}pit(e,t,n){let r=this.skeleton.boneMatrices;Tx.set(e===`L`?.1735:-.1735,1.191+.0245*c5((.45-t)/.35),-.005).divideScalar(X),n.set(0,0,0);for(let[t,i]of[[`chest`,.46],[`shoulder${e}`,.36],[`sleeve${e}`,.18]])n.addScaledVector(Ex.copy(Tx).applyMatrix4(t5.fromArray(r,this.pool.bones.indexOf(t)*16)),i);n.applyMatrix4(this.u.torso.value)}across(e){let t=this.u.from.value[e],n=this.u.to.value[e],r=this.bone.chest.matrixWorld.elements,i=n.x-t.x,a=n.y-t.y,o=n.z-t.z;return c5((.1-(e<2?1:-1)*(i*r[0]+a*r[1]+o*r[2])/Math.hypot(i,a,o))/.42)}raised(e){let t=this.u.from.value[e],n=this.u.to.value[e],r=n.x-t.x,i=n.y-t.y,a=n.z-t.z,o=(r*wx.x+i*wx.y+a*wx.z)/Math.hypot(r,i,a);return c5((o+.5)/1.4)-c5((-.62-o)/.33)}wear(e){let t=JSON.stringify(e),{is:n,u:r,want:i}=this;if(Object.assign(n,{lid:`head`,chin:!0,ball:!1,cap:!0,headset:!1,sheet:!1,whistle:!1,flag:!1}),i.L=i.R=null,this.away=`hand`,this.lifted=1,this.flat=!1,t!==this.text){this.text=t,this.kit=e,this.pads=N(e),this.own=db(this.pool.traits(e.look),e),this.build=r8(e.frame),this.fitted();let{cel:n}=this.pool,i=T(e),{own:a,pads:o}=this;this.main.material=o?n.body:n.civil,this.line.material=o?n.line:n.looseLine,this.cast.material=o?n.cast:n.looseCast,this.deep.material=o?n.deep:n.looseDeep,this.samples(),r.shape.value.set(a.jaw,a.long,a.cheek),r.snout.value.set(...pb(a)),r.built.value.set(...gb(a)),r.mane.value.set(T8[j[a.cut]]??0,0,a.ear,+!![`stubble`,`short`,`full`].includes(P[a.fuzz??0])),r.fat.value=o?0:.157*(f8(`chest`,this.build)-1),r.digits.value.set(...i.digits),r.logo.value.set(...i.logo),r.worn.value.set(...i.worn),r.cover.value.set(...i.cover),this.light(this.pool.day)}this.written(),this.hold(),this.dress(),this.look(this.mood,!0)}fitted(){let{build:e,joints:t,skeleton:n,pool:{bones:r}}=this,i=g8(this.kit.frame,e),a=[];for(let[n,r]of Object.entries(t))n!==`palm`&&n!==`hat`&&r.position.set(...h8(n,e));r.forEach((t,r)=>{v8(t,e,i,X,a,0,this.pads?!1:!k(this.kit)||1),n.boneInverses[r].fromArray(a)});for(let e of Object.values(t))e instanceof p5&&(e.loose=!this.pads);this.root.scale.setScalar(e.tall),this.spot.palm.scale.setScalar(1/e.tall)}badge(e){this.u.badges.value=Math.max(0,Math.min(112,Math.floor(e)))}dirt(e){this.u.dirt.value=Math.max(0,Math.min(1,e))}wrote(e,t=this.kit.look%12){this.words=e,this.pen=t,this.written()}written(){let e=this.kit;if(ee(e,`tapeL`)||ee(e,`tapeR`)||ee(e,`card`)){let t=ee(e,`tapeL`)?this.words:``;this.u.paper.value=bx(this.pool,t&&`${this.pen} ${e.look} ${t}`,y8,n=>w8(n,t,this.pen,e.look))}}named(e){let{u:t,kit:{look:n}}=this;t.named.value=+!!e,t.strip.value=e?bx(this.pool,`strip ${n} ${e}`,b8,(t,r)=>S8(t,e,n,r)):null}closeUp(){let{close:e,smith:t,faces:n}=this.pool,r=performance.now(),i=n.twice?this.level:Math.min(this.level,this.got+1);e.set(this,r),(this.got<i?t.want(this.worn,this.grade(i)-1):this.lacks&&t.want(this.worn,this.grade(this.got)-1))&&(this.got=Math.max(this.got,i),this.dress());for(let[t,n]of e)r-n>2e3&&(e.delete(t),t.got=0,t.dress())}fit(e){this.best=e;let t=e?2:1;this.got>t&&(this.got=t,this.dress()),this.pool.smith.want(this.worn,this.grade(t)-1)}grade(e){return e>1&&this.pool.faces.twice?3:e}hold(){let{bone:e,hat:t,palm:n,is:r,pads:i,u:a}=this,o=this.kit.throws,s=new G,c=new G,l=new G,u=e=>{e.quaternion.setFromRotationMatrix(n5.makeBasis(s.crossVectors(c,l),c,l))};e[`hand${o}`].add(n),_5(o,...v5,n.position),_5(o,.8,.6,0,c),l.set(0,0,-1),u(n);let d=i?r.lid:r.cap?`head`:`hand`;if(t.scale.setScalar(1),t.position.set(0,0,0),t.quaternion.identity(),d===`head`){if(e.head.add(t),i)a.brim.value.set(.112,.15,1.612,.1);else{let e=v(this.kit);e===`none`?a.brim.value.set(0,1,0,0):a.brim.value.set(.108,e===`shako`||this.kit.role===`official`?.155:.198,1.612,.16)}return}a.brim.value.set(0,1,0,i?-1:0);let f=g8(this.kit.frame,this.build),p=(e,n)=>{t.position.copy(e).sub(Ex.set(...n).multiplyScalar(f).applyQuaternion(t.quaternion))};i?d===`arm`?(e[`fore${C5}`].add(t),_5(C5,.92,.1,0,l).normalize(),c.set(0,0,1).addScaledVector(l,-l.z).normalize(),u(t),p(_5(C5,.118,-.118-.02*(this.build.thick-1),.01,Tx),S5)):d===`knee`?(e.thighR.add(t),c.set(0,.1,1).normalize(),l.set(0,-1,.1).normalize(),u(t),p(Tx.set(0,-.335,.085*f8(`thighR`,this.build)+.075),S5)):(e[`hand${C5}`].add(t),_5(C5,-.97,-.24,0,l).normalize(),_5(C5,-.24,.97,0,c).normalize(),u(t),p(_5(C5,...b5,Tx),x5)):(e[`hand${o}`].add(t),_5(o,0,1,0,c),_5(o,-1,0,0,l),u(t),t.scale.y=.6,t.position.copy(_5(o,.083,-.026,.006,Tx)).sub(Ex.set(0,.1176,.166).multiplyScalar(f).applyQuaternion(t.quaternion)))}shape(e){let{is:t,pads:n,kit:r}=this;return(n?e===C5&&t.lid===`hand`:e===r.throws&&!t.cap)?`grip`:n&&e===C5&&t.lid===`arm`?`cradle`:this.keeps[e]??this.want[e]??this.idle[e]}dress(){let e=this.pads&&this.is.lid===`head`;!!this.own.caged!==e&&(this.own={...this.own,caged:e}),this.u.mane.value.y=this.pads&&!e&&E8.has(j[this.own.cut])?this.sweat:0;let{is:t,kit:n,own:r}=this,i=this.board?{...t,cap:!0}:t,a=D(this.board?{...n,hat:`cap`}:n,r,this.flat?{...i,lid:t.lid===`head`?`head`:t.lid}:i,{L:this.shape(`L`),R:this.shape(`R`)});if(this.u.square.value=this.board?1:!this.pads&&a.includes(`cap`)&&!a.includes(`spancap`)&&t.cap?2:0,this.board)for(let e of[`cap`,`brim`,`peak`]){let t=a.indexOf(e);t>=0&&a.splice(t,1)}if(this.flat)for(let[e,t]of a.entries())t.startsWith(`top`)&&this.pool.parts.has(`peek${t.slice(3)}`)&&(a[e]=`peek${t.slice(3)}`);this.worn=a,this.pool.faces.twice&&this.pool.smith.want(a),this.lacks=this.got>0&&!this.pool.smith.want(a,this.grade(this.got)-1),{size:this.full,apart:this.apart}=yx(this.pool,this.geometry,a,this.grade(this.got))}hand(e,t){this.want[e]!==t&&(this.want[e]=t,this.dress())}look(e,t=!1){let n=performance.now()/1e3;this.past=this.mood,this.since=t||e===this.mood||n-this.last>.09?-9:n,this.mood=e,this.soon([e])}crisp(e){return this.pool.faces.crisp(this.own,e)}soon(e,t=!1){this.pool.faces.soon(e.flatMap(e=>e===`sing`?[e,`hum`]:[e]).map(e=>[this.own,e]),t)}prime(e,t){let{faces:n}=this.pool,r=n.sheet(this.own,t);return n.next(e),!!r}show(e,t){let{is:n}=this;if(e===`helmet`){let e=t?`head`:this.away;if(n.lid===e)return;n.lid=e}else{if(n[e]===t)return;n[e]=t}this.lifted=1,this.flat=!1,this.hold(),this.dress()}park(e){this.away=e,this.is.lid!==`head`&&this.is.lid!==e&&(this.is.lid=e,this.hold(),this.dress())}sweat=.75;board=!1;lifted=1;flat=!1;lid(e){let{is:t,pads:n,bone:r,hat:i}=this;if((n?t.lid===`head`:t.cap)||e===1&&this.lifted===1||(this.hold(),this.lifted=e,this.flat!==e<.2&&(this.flat=e<.2,this.dress()),e===1))return;let a=i.parent,o=g8(this.kit.frame,this.build),s=new G(...n?x5:[0,.196,.166]).multiplyScalar(o);for(let e of[a,r.head])e.updateWorldMatrix(!0,!1);let c=s.clone().multiply(i.scale).applyQuaternion(i.quaternion).add(i.position);t5.copy(a.matrixWorld).invert().multiply(r.head.matrixWorld).decompose(Tx,Cx,Ex),Tx.add(Ex.copy(s).applyQuaternion(Cx)).sub(c).multiplyScalar(Math.max(0,1-2.6*e)).add(c),i.quaternion.slerp(Cx,1-e),i.scale.y=1+(i.scale.y-1)*e,i.position.copy(Tx).sub(s.multiply(i.scale).applyQuaternion(i.quaternion))}shaded(e){this.u.sunny.value=e}light(n,r,i){this.pool.day=n,_y(this.u,n,t(this.own.skin),r,i),hy(this.u,e(this.kit,this.own),n,A(this.kit))}async pack(e){for(let t of[this.u.paper.value,this.u.strip.value])t&&e.initTexture(t);let t=this.pool.faces;await t.ready(this.own,this.mood,!1),e.initTexture(t.get(this.own,this.mood,!1))}dispose(){this.pool.close.delete(this);let e=this.geometry;e.index&&this.pool.spare.push(e.index),e.setIndex(null);for(let t of Object.keys(e.attributes))e.deleteAttribute(t);e.dispose(),this.skeleton.dispose(),this.root.removeFromParent()}},l7={role:`player`,suit:{shell:`#1b2f63`,stripe:`#ffffff`,stripes:0,cage:`#ffffff`,logo:``,ink:`#ffffff`,jersey:`#1b2f63`,trim:`#ffffff`,figure:`#ffffff`,edge:`#ffffff`,sleeve:0,pants:`#ffffff`,side:`#1b2f63`,socks:`#1b2f63`},number:0,mask:`open`,look:0,frame:{inches:72,lb:170,age:17},gear:0,throws:`R`};function u7(t,n,r,i){let a=fy(),o=l4(a),s=xx(t),c=new xa;a.sheet.value=t.sheet,a.signs.value=t.signs;let l=null,u=0,d=e=>{u=e,s.setDrawRange(0,yx(t,s,[n],Math.max(1,e)).size[0])};d(0),a.least.value=i;let f=(e,r)=>{e.getDrawingBufferSize(e5);let i=e5.y*.5*r.projectionMatrix.elements[5]/Tx.setFromMatrixPosition(c.matrixWorld).distanceTo(wx.setFromMatrixPosition(r.matrixWorld))>r7?2:1;u<i&&t.smith.want([n],i-1)?d(i):!u&&t.smith.want([n])&&d(1)},p=(n,r)=>{let i=new al(s,n);i.frustumCulled=!1,i.renderOrder=r,i.onBeforeRender=(r,i,o)=>{f(r,o),l!==t.day&&(l=t.day,_y(a,l),hy(a,e(l7,w(0)),l)),a.size.value.set(e5.x,e5.y,r.getPixelRatio()),n.uniformsNeedUpdate=!0},c.add(i)};return p(o.ball,0),p(o.line,0),r&&p(o.cast,-1),{it:c,dispose(){s.dispose();for(let e of Object.values(o))e.dispose();c.removeFromParent()}}}var d7=(async(e=w)=>{let t=await vx(e),n=[],{people:r}=t,i=e=>(n.push(e),e.it);return{make(e){let n=new c7(t,e),i=n.dispose.bind(n);return n.dispose=()=>{r.delete(n),i()},r.add(n),n},live(){t.faces.live=!0},expect(e,n){t.faces.expect(e.map(e=>[{...db(t.traits(e.look),e),caged:N(e)},n]))},paint(e,n,r){let{faces:i}=t,a=i.sheet({...db(t.traits(n.look),n),caged:N(n)},r);return i.next(e),!!a},plain(){t.plain=!0},missing(){return[...r].find(e=>e.shirt)?.samples(!0)??[]},fine(){t.plain=!1},mark(){return Object.values(t.cel).reduce((e,t)=>Math.imul(e,31)+t.vertexShader.length+t.fragmentShader.length*7|0,0)},ball(){let e=i(u7(t,`ball`,!1,1.7));return t.balls.push(e),e},async ready(e,i,a){let o=[...r];e.initTexture(t.sheet),e.initTexture(t.signs),await ex();for(let t of o)await t.pack(e),await ex();await e.compileAsync(i,a);let s=e.getScissor(new q),c=e.getScissorTest(),l=(t,n)=>{let r=t.children.map(e=>[e,e.visible,e.frustumCulled]),i=t.visible;t.visible=!0;for(let e of t.children)e.isMesh&&(e.visible=n.includes(e),e.frustumCulled=!1);e.setScissor(0,0,1,1),e.setScissorTest(!0),e.render(t,a),e.setScissor(s),e.setScissorTest(c),t.visible=i;for(let[e,t,n]of r)e.visible=t,e.frustumCulled=n},u=Object.values(t.cel);if(t.trial=!0,o[0]){for(let e of u)e.visible=!1;l(o[0].root,o[0].root.children);for(let e of u)e.visible=!0;await ex()}for(let[e,t]of[...o.map(e=>e.root),...n.flatMap(e=>`it`in e?[e.it]:[])].entries())for(let n of e?[t.children]:t.children.filter(e=>e.isMesh).map(e=>[e]))l(t,n),await ex();t.trial=!1,await f7(e),e.clear()},dispose(){for(let e of[...r])e.dispose();for(let e of n)e.dispose();t.forget();for(let e of Object.values(t.cel))e.dispose();t.sheet.dispose(),t.signs.dispose();for(let e of t.scraps.values())e.dispose();t.faces.dispose()}}});async function f7(e){let t=e.getContext(),n=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(n){t.flush();for(let e=0;e<600&&!t.isContextLost()&&t.getSyncParameter(n,t.SYNC_STATUS)!==t.SIGNALED;e++)await ex(8);t.deleteSync(n)}}export{ce as $,gu as A,tt as B,oy as C,de as Ct,iy as D,q as Dt,sy as E,G as Et,_u as F,_e as G,nr as H,ie as I,ve as J,uu as K,no as L,nc as M,pp as N,Sv as O,gi as Ot,fu as P,tf as Q,yl as R,uy as S,mi as St,ay as T,W as Tt,na as U,pu as V,hs as W,yp as X,Cl as Y,En as Z,X as _,io as _t,v8 as a,vp as at,_y as b,ys as bt,h8 as c,cu as ct,f8 as d,Te as dt,ue as et,db as f,rt as ft,o2 as g,Sn as gt,by as h,er as ht,m8 as i,xa as it,fs as j,cm as k,p8 as l,Tr as lt,a2 as m,re as mt,d7 as n,al as nt,r8 as o,_p as ot,h6 as p,R as pt,Sa as q,bb as r,L as rt,g8 as s,nf as st,_5 as t,yi as tt,wb as u,Ee as ut,vy as v,pf as vt,Ev as w,xe as wt,hy as x,rf as xt,fy as y,Td as yt,fm as z};