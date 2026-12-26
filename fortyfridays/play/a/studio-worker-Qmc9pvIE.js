const e=()=>{let e=new OffscreenCanvas(1,1),t=e.getContext.bind(e);return e.style={},e.getContext=((e,n)=>t(e,e===`2d`?{willReadFrequently:!0,...n}:n)),e};self.document={createElement:e,createElementNS:e,fonts:{load:async()=>[],ready:Promise.resolve()}}
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
;const t=1e3,n=1001,r=1002,i=1003,a=1004,o=1006,s=1008,c=1009,l=1012,u=1014,d=1015,f=1016,p=1017,m=1018,h=1020,g=1023,_=1026,v=1027,y=1028,b=1029,x=1030,S=1031,C=1033,w=2300,T=2301,E=2302,D=2303,O=2400,ee=2401,k=2402,A=`srgb`,j=`srgb-linear`,M=`linear`,N=`srgb`,P=7680,F=7681,te=2e3;function I(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ne(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function re(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ie(){let e=re(`canvas`);return e.style.display=`block`,e}const ae={};function oe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function se(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=se(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=se(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ce(...e){let t=e.join(` `);t in ae||(ae[t]=!0,L(...e))}function le(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}const ue={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};var de=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}};const fe=/* @__PURE__ */ `00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),pe=Math.PI/180,me=180/Math.PI;function he(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(fe[e&255]+fe[e>>8&255]+fe[e>>16&255]+fe[e>>24&255]+`-`+fe[t&255]+fe[t>>8&255]+`-`+fe[t>>16&15|64]+fe[t>>24&255]+`-`+fe[n&63|128]+fe[n>>8&255]+`-`+fe[n>>16&255]+fe[n>>24&255]+fe[r&255]+fe[r>>8&255]+fe[r>>16&255]+fe[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function ge(e,t){return(e%t+t)%t}function _e(e,t,n){return(1-n)*e+n*t}function ve(e){return 2**Math.floor(Math.log2(e))}function ye(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function be(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ye(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function xe(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ye(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Se=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ce=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Te.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Te.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return we.copy(this).projectOnVector(e),this.sub(we)}reflect(e){return this.sub(we.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};const we=/*@__PURE__*/ new B,Te=/*@__PURE__*/ new Ce;var V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ce(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ee.makeScale(e,t)),this}rotate(e){return ce(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ee.makeRotation(-e)),this}translate(e,t){return ce(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ee.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};const Ee=/*@__PURE__*/ new V,et=/*@__PURE__*/ new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tt=/*@__PURE__*/ new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),nt=/*@__PURE__*/ function(){let e={enabled:!0,workingColorSpace:j,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=rt(e.r),e.g=rt(e.g),e.b=rt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=it(e.r),e.g=it(e.g),e.b=it(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?M:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[j]:{primaries:t,whitePoint:r,transfer:M,toXYZ:et,fromXYZ:tt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:A},outputColorSpaceConfig:{drawingBufferColorSpace:A}},[A]:{primaries:t,whitePoint:r,transfer:N,toXYZ:et,fromXYZ:tt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:A}}}),e}();function rt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function it(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}let at;var ot=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{at===void 0&&(at=re(`canvas`)),at.width=e.width,at.height=e.height;let t=at.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=at}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=re(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=rt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(rt(t[e]/255)*255):t[e]=rt(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}};let st=0;var ct=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:st++}),this.uuid=he(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(lt(r[t].image)):e.push(lt(r[t]))}else e=lt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function lt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ot.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}let H=0;const ut=/*@__PURE__*/ new B;var dt=class e extends de{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,l=o,u=s,d=g,f=c,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H++}),this.uuid=he(),this.name=``,this.source=new ct(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ut).x}get height(){return this.source.getSize(ut).y}get depth(){return this.source.getSize(ut).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dt.DEFAULT_IMAGE=null,dt.DEFAULT_MAPPING=300,dt.DEFAULT_ANISOTROPY=1;var ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=z(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pt=class extends de{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new dt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ct(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},mt=class extends pt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},U=class extends dt{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=/* @__PURE__ */ new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ht=class extends dt{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},gt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/W.setFromMatrixColumn(e,0).length(),i=1/W.setFromMatrixColumn(e,1).length(),a=1/W.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_t,e,vt)}lookAt(e,t,n){let r=this.elements;return xt.subVectors(e,t),xt.lengthSq()===0&&(xt.z=1),xt.normalize(),yt.crossVectors(n,xt),yt.lengthSq()===0&&(Math.abs(n.z)===1?xt.x+=1e-4:xt.z+=1e-4,xt.normalize(),yt.crossVectors(n,xt)),yt.normalize(),bt.crossVectors(xt,yt),r[0]=yt.x,r[4]=bt.x,r[8]=xt.x,r[1]=yt.y,r[5]=bt.y,r[9]=xt.y,r[2]=yt.z,r[6]=bt.z,r[10]=xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],j=r[14],M=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*ee+c*M,i[4]=a*S+o*E+s*k+c*N,i[8]=a*C+o*D+s*A+c*P,i[12]=a*w+o*O+s*j+c*F,i[1]=l*x+u*T+d*ee+f*M,i[5]=l*S+u*E+d*k+f*N,i[9]=l*C+u*D+d*A+f*P,i[13]=l*w+u*O+d*j+f*F,i[2]=p*x+m*T+h*ee+g*M,i[6]=p*S+m*E+h*k+g*N,i[10]=p*C+m*D+h*A+g*P,i[14]=p*w+m*O+h*j+g*F,i[3]=_*x+v*T+y*ee+b*M,i[7]=_*S+v*E+y*k+b*N,i[11]=_*C+v*D+y*A+b*P,i[15]=_*w+v*O+y*j+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=W.set(r[0],r[1],r[2]).length(),o=W.set(r[4],r[5],r[6]).length(),s=W.set(r[8],r[9],r[10]).length();i<0&&(a=-a),G.copy(this);let c=1/a,l=1/o,u=1/s;return G.elements[0]*=c,G.elements[1]*=c,G.elements[2]*=c,G.elements[4]*=l,G.elements[5]*=l,G.elements[6]*=l,G.elements[8]*=u,G.elements[9]*=u,G.elements[10]*=u,t.setFromRotationMatrix(G),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=te,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=te,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};const W=/*@__PURE__*/ new B,G=/*@__PURE__*/ new gt,_t=/*@__PURE__*/ new B(0,0,0),vt=/*@__PURE__*/ new B(1,1,1),yt=/*@__PURE__*/ new B,bt=/*@__PURE__*/ new B,xt=/*@__PURE__*/ new B,St=/*@__PURE__*/ new gt,Ct=/*@__PURE__*/ new Ce;var wt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return St.makeRotationFromQuaternion(e),this.setFromRotationMatrix(St,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ct.setFromEuler(this),this.setFromQuaternion(Ct,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wt.DEFAULT_ORDER=`XYZ`;var Tt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}};let Et=0;const en=/*@__PURE__*/ new B,tn=/*@__PURE__*/ new Ce,nn=/*@__PURE__*/ new gt,rn=/*@__PURE__*/ new B,an=/*@__PURE__*/ new B,on=/*@__PURE__*/ new B,sn=/*@__PURE__*/ new Ce,cn=/*@__PURE__*/ new B(1,0,0),ln=/*@__PURE__*/ new B(0,1,0),un=/*@__PURE__*/ new B(0,0,1),dn={type:`added`},fn={type:`removed`},pn={type:`childadded`,child:null},mn={type:`childremoved`,child:null};let hn=!0,gn=!0;var _n=class e extends de{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Et++}),this.uuid=he(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new wt,r=new Ce,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new gt},normalMatrix:{value:new V}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=hn,this.matrixWorldAutoUpdate=gn,this.matrixWorldNeedsUpdate=!1,this.layers=new Tt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tn.setFromAxisAngle(e,t),this.quaternion.multiply(tn),this}rotateOnWorldAxis(e,t){return tn.setFromAxisAngle(e,t),this.quaternion.premultiply(tn),this}rotateX(e){return this.rotateOnAxis(cn,e)}rotateY(e){return this.rotateOnAxis(ln,e)}rotateZ(e){return this.rotateOnAxis(un,e)}translateOnAxis(e,t){return en.copy(e).applyQuaternion(this.quaternion),this.position.add(en.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cn,e)}translateY(e){return this.translateOnAxis(ln,e)}translateZ(e){return this.translateOnAxis(un,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?rn.copy(e):rn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),an.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nn.lookAt(an,rn,this.up):nn.lookAt(rn,an,this.up),this.quaternion.setFromRotationMatrix(nn),r&&(nn.extractRotation(r.matrixWorld),tn.setFromRotationMatrix(nn),this.quaternion.premultiply(tn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(R(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dn),pn.child=e,this.dispatchEvent(pn),pn.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fn),mn.child=e,this.dispatchEvent(mn),mn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dn),pn.child=e,this.dispatchEvent(pn),pn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(an,e,on),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(an,sn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ce(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),hn}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ce(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),hn=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ce(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),gn}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ce(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),gn=e}};_n.DEFAULT_UP=/*@__PURE__*/ new B(0,1,0);var vn=class extends _n{constructor(){super(),this.isGroup=!0,this.type=`Group`}};const yn={type:`move`};var bn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};const xn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Sn={h:0,s:0,l:0},Cn={h:0,s:0,l:0};function wn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Tn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=A){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=ge(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wn(i,r,e+1/3),this.g=wn(i,r,e),this.b=wn(i,r,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=A){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=A){let n=xn[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rt(e.r),this.g=rt(e.g),this.b=rt(e.b),this}copyLinearToSRGB(e){return this.r=it(e.r),this.g=it(e.g),this.b=it(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=A){return nt.workingToColorSpace(En.copy(this),e),Math.round(z(En.r*255,0,255))*65536+Math.round(z(En.g*255,0,255))*256+Math.round(z(En.b*255,0,255))}getHexString(e=A){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(En.copy(this),t);let n=En.r,r=En.g,i=En.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=A){nt.workingToColorSpace(En.copy(this),e);let t=En.r,n=En.g,r=En.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Sn),this.setHSL(Sn.h+e,Sn.s+t,Sn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sn),e.getHSL(Cn),Sn.s===0&&(Sn.h=Cn.h),Cn.s===0&&(Cn.h=Sn.h);let n=_e(Sn.h,Cn.h,t),r=_e(Sn.s,Cn.s,t),i=_e(Sn.l,Cn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};const En=/*@__PURE__*/ new Tn;Tn.NAMES=xn;var er=class extends _n{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wt,this.environmentIntensity=1,this.environmentRotation=new wt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};const tr=/*@__PURE__*/ new B,nr=/*@__PURE__*/ new B,rr=/*@__PURE__*/ new B,ir=/*@__PURE__*/ new B,ar=/*@__PURE__*/ new B,or=/*@__PURE__*/ new B,sr=/*@__PURE__*/ new B,cr=/*@__PURE__*/ new B,lr=/*@__PURE__*/ new B,ur=/*@__PURE__*/ new B,dr=/*@__PURE__*/ new ft,fr=/*@__PURE__*/ new ft,pr=/*@__PURE__*/ new ft;var mr=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),tr.subVectors(e,t),r.cross(tr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){tr.subVectors(r,t),nr.subVectors(n,t),rr.subVectors(e,t);let a=tr.dot(tr),o=tr.dot(nr),s=tr.dot(rr),c=nr.dot(nr),l=nr.dot(rr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ir)!==null&&ir.x>=0&&ir.y>=0&&ir.x+ir.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ir)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ir.x),s.addScaledVector(a,ir.y),s.addScaledVector(o,ir.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return dr.setScalar(0),fr.setScalar(0),pr.setScalar(0),dr.fromBufferAttribute(e,t),fr.fromBufferAttribute(e,n),pr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(dr,i.x),a.addScaledVector(fr,i.y),a.addScaledVector(pr,i.z),a}static isFrontFacing(e,t,n,r){return tr.subVectors(n,t),nr.subVectors(e,t),tr.cross(nr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tr.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),tr.cross(nr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ar.subVectors(r,n),or.subVectors(i,n),cr.subVectors(e,n);let s=ar.dot(cr),c=or.dot(cr);if(s<=0&&c<=0)return t.copy(n);lr.subVectors(e,r);let l=ar.dot(lr),u=or.dot(lr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ar,a);ur.subVectors(e,i);let f=ar.dot(ur),p=or.dot(ur);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(or,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return sr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(sr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ar,a).addScaledVector(or,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hr=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_r.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_r.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_r.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,_r):_r.fromBufferAttribute(r,t),_r.applyMatrix4(e.matrixWorld),this.expandByPoint(_r);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),vr.copy(e.boundingBox)),vr.applyMatrix4(e.matrixWorld),this.union(vr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,_r),_r.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Tr),Er.subVectors(this.max,Tr),yr.subVectors(e.a,Tr),br.subVectors(e.b,Tr),xr.subVectors(e.c,Tr),!ri(ni,yr,br,xr,Er)))return!1;Sr.subVectors(br,yr),Cr.subVectors(xr,br),wr.subVectors(yr,xr);let t=[0,-Sr.z,Sr.y,0,-Cr.z,Cr.y,0,-wr.z,wr.y,Sr.z,0,-Sr.x,Cr.z,0,-Cr.x,wr.z,0,-wr.x,-Sr.y,Sr.x,0,-Cr.y,Cr.x,0,-wr.y,wr.x,0];return ri(t,yr,br,xr,Er)?(ei.crossVectors(Sr,Cr),t=[ei.x,ei.y,ei.z],ri(t,yr,br,xr,Er)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_r).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_r).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}};const gr=[/*@__PURE__*/ new B,/*@__PURE__*/ new B,/*@__PURE__*/ new B,/*@__PURE__*/ new B,/*@__PURE__*/ new B,/*@__PURE__*/ new B,/*@__PURE__*/ new B,/*@__PURE__*/ new B],_r=/*@__PURE__*/ new B,vr=/*@__PURE__*/ new hr,yr=/*@__PURE__*/ new B,br=/*@__PURE__*/ new B,xr=/*@__PURE__*/ new B,Sr=/*@__PURE__*/ new B,Cr=/*@__PURE__*/ new B,wr=/*@__PURE__*/ new B,Tr=/*@__PURE__*/ new B,Er=/*@__PURE__*/ new B,ei=/*@__PURE__*/ new B,ti=/*@__PURE__*/ new B,ni=[1,0,0,0,1,0,0,0,1];function ri(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ti.fromArray(e,a);let o=i.x*Math.abs(ti.x)+i.y*Math.abs(ti.y)+i.z*Math.abs(ti.z),s=t.dot(ti),c=n.dot(ti),l=r.dot(ti);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}const ii=/*@__PURE__*/ new B,ai=/*@__PURE__*/ new Se;let oi=0;var si=class extends de{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oi++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=d,this.version=0,this._normalizationScale=e===void 0?void 0:ye(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ai.fromBufferAttribute(this,t),ai.applyMatrix3(e),this.setXY(t,ai.x,ai.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ii.fromBufferAttribute(this,t),ii.applyMatrix3(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ii.fromBufferAttribute(this,t),ii.applyMatrix4(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ii.fromBufferAttribute(this,t),ii.applyNormalMatrix(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ii.fromBufferAttribute(this,t),ii.transformDirection(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?be(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?xe(e,this.array):Math.round(e*t)}},ci=class extends si{constructor(e,t,n){super(new Uint16Array(e),t,n)}},li=class extends si{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ui=class extends si{constructor(e,t,n){super(new Float32Array(e),t,n)}};const di=/*@__PURE__*/ new hr,fi=/*@__PURE__*/ new B,pi=/*@__PURE__*/ new B;var mi=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?di.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fi.subVectors(e,this.center);let t=fi.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(fi,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pi.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fi.copy(e.center).add(pi)),this.expandByPoint(fi.copy(e.center).sub(pi))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};let hi=0;const gi=/*@__PURE__*/ new gt,_i=/*@__PURE__*/ new _n,vi=/*@__PURE__*/ new B,yi=/*@__PURE__*/ new hr,bi=/*@__PURE__*/ new hr,xi=/*@__PURE__*/ new B,Si=/*@__PURE__*/ new B,Ci=/*@__PURE__*/ new B;var wi=class e extends de{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hi++}),this.uuid=he(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(I(e)?li:ci)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,t,n){return gi.makeTranslation(e,t,n),this.applyMatrix4(gi),this}scale(e,t,n){return gi.makeScale(e,t,n),this.applyMatrix4(gi),this}lookAt(e){return _i.lookAt(e),_i.updateMatrix(),this.applyMatrix4(_i.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vi).negate(),this.translate(vi.x,vi.y,vi.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ui(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yi.setFromBufferAttribute(n),this.morphTargetsRelative?(Si.addVectors(this.boundingBox.min,yi.min),Ci.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Si),this.boundingBox.expandByPoint(Ci)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(yi.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bi.setFromBufferAttribute(n),this.morphTargetsRelative?(Si.addVectors(yi.min,bi.min),Ci.addVectors(yi.max,bi.max),yi.expandByPoint(Si),yi.expandByPoint(Ci)):(yi.expandByPoint(bi.min),yi.expandByPoint(bi.max))}yi.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)xi.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(xi));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)xi.fromBufferAttribute(a,t),o&&(vi.fromBufferAttribute(e,t),xi.add(vi)),r=Math.max(r,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new si(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new Se,p=new Se,m=new Se,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new si(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xi.fromBufferAttribute(e,t),xi.normalize(),e.setXYZ(t,xi.x,xi.y,xi.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new si(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}};const Ti=/*@__PURE__*/ new B,Ei=/*@__PURE__*/ new B,ea=/*@__PURE__*/ new V;var ta=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ti.subVectors(n,t).cross(Ei.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ti),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ea.getNormalMatrix(e),r=this.coplanarPoint(Ti).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};let na=0;var ra=class extends de{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:na++}),this.uuid=he(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=P,this.stencilZFail=P,this.stencilZPass=P,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Tn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ta().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Se().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}};const ia=/*@__PURE__*/ new B,aa=/*@__PURE__*/ new B,oa=/*@__PURE__*/ new B,sa=/*@__PURE__*/ new B;var ca=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ia)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ia.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ia.copy(this.origin).addScaledVector(this.direction,t),ia.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){aa.copy(e).add(t).multiplyScalar(.5),oa.copy(t).sub(e).normalize(),sa.copy(this.origin).sub(aa);let i=e.distanceTo(t)*.5,a=-this.direction.dot(oa),o=sa.dot(this.direction),s=-sa.dot(oa),c=sa.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(aa).addScaledVector(oa,d),f}intersectSphere(e,t){if(e.radius<0)return null;ia.subVectors(e.center,this.origin);let n=ia.dot(this.direction),r=ia.dot(ia)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ia)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,j,M;if(y>=b&&y>=x?(w=s,D=u,k=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,j=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,j=_)):b>=x?(w=c,D=d,k=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,j=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,j=v)):(w=l,D=f,k=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,j=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,j=g)),w===0)return null;let N=S/w,P=C/w,F=1/w,te=T-N*D,I=E-P*D,ne=O-N*k,re=ee-P*k,ie=A-N*M,ae=j-P*M,oe=ie*re-ae*ne,se=te*ae-I*ie,L=ne*I-re*te;if(r){if(oe<0||se<0||L<0)return null}else if((oe<0||se<0||L<0)&&(oe>0||se>0||L>0))return null;let R=oe+se+L;if(R===0)return null;let ce=F*(oe*D+se*k+L*M);return(R>0?ce<0:ce>0)?null:this.at(ce/R,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},la=class extends ra{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Tn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};const ua=/*@__PURE__*/ new gt,da=/*@__PURE__*/ new ca,fa=/*@__PURE__*/ new mi,pa=/*@__PURE__*/ new B,ma=/*@__PURE__*/ new B,ha=/*@__PURE__*/ new B,ga=/*@__PURE__*/ new B,_a=/*@__PURE__*/ new B,va=/*@__PURE__*/ new B,ya=/*@__PURE__*/ new B,ba=/*@__PURE__*/ new Se,xa=/*@__PURE__*/ new Se,Sa=/*@__PURE__*/ new Se,Ca=/*@__PURE__*/ new ft,wa=/*@__PURE__*/ new ft,Ta=/*@__PURE__*/ new B,Ea=/*@__PURE__*/ new B;var eo=class extends _n{constructor(e=new wi,t=new la){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){wa.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Ca.fromBufferAttribute(a[e],t),o?wa.addScaledVector(Ca,r):wa.addScaledVector(Ca.sub(n),r))}n.add(wa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(i),da.copy(e.ray).recast(e.near),fa.containsPoint(da.origin)===!1&&(da.intersectSphere(fa,pa)===null||da.origin.distanceToSquared(pa)>(e.far-e.near)**2)||(ua.copy(i).invert(),da.copy(e.ray).applyMatrix4(ua),(n.boundingBox===null||da.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,da)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=no(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=no(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=no(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=no(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function to(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Ea.copy(s),Ea.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ea);return c<n.near||c>n.far?null:{distance:c,point:Ea.clone(),object:e}}function no(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ma),e.getVertexAttribute(`position`,c,ha),e.getVertexAttribute(`position`,l,ga);let u=to(e,t,n,r,ma,ha,ga,Ta);if(u){let t=new B;mr.getBarycoord(Ta,ma,ha,ga,t),i&&(e.getVertexAttribute(`uv`,s,ba),e.getVertexAttribute(`uv`,c,xa),e.getVertexAttribute(`uv`,l,Sa),u.uv=new Se().addScaledVector(ba,t.x).addScaledVector(xa,t.y).addScaledVector(Sa,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ba),e.getVertexAttribute(`uv1`,c,xa),e.getVertexAttribute(`uv1`,l,Sa),u.uv1=new Se().addScaledVector(ba,t.x).addScaledVector(xa,t.y).addScaledVector(Sa,t.z)),o&&(e.getVertexAttribute(`normal`,s,_a),e.getVertexAttribute(`normal`,c,va),e.getVertexAttribute(`normal`,l,ya),u.normal=new B().addScaledVector(_a,t.x).addScaledVector(va,t.y).addScaledVector(ya,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};mr.getNormal(ma,ha,ga,n.normal),u.face=n,u.barycoord=t}return u}const ro=/*@__PURE__*/ new ft,io=/*@__PURE__*/ new ft,ao=/*@__PURE__*/ new ft,oo=/*@__PURE__*/ new ft,so=/*@__PURE__*/ new ft,co=/*@__PURE__*/ new B,lo=/*@__PURE__*/ new mi,uo=/*@__PURE__*/ new gt,fo=/*@__PURE__*/ new ca;var po=class extends eo{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=`attached`,this.bindMatrix=new gt,this.bindMatrixInverse=new gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hr),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,co),this.boundingBox.expandByPoint(co)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new mi),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,co),this.boundingSphere.expandByPoint(co)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lo.copy(this.boundingSphere),lo.applyMatrix4(r),e.ray.intersectsSphere(lo)!==!1&&(uo.copy(r).invert(),fo.copy(e.ray).applyMatrix4(uo),this.boundingBox===null||fo.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,fo))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(so.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,so),n.x=so.x,n.y=so.y,n.z=so.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;io.fromBufferAttribute(r.attributes.skinIndex,e),ao.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ro.copy(t),t.set(0,0,0,0)):(ro.set(t.x,t.y,t.z,1),t.set(0,0,0)),ro.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=ao.getComponent(e);if(r!==0){let i=io.getComponent(e);oo.copy(ro).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(oo,r)}}return t.isVector4&&(t.w=ro.w),t.applyMatrix4(this.bindMatrixInverse)}},mo=class extends _n{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ho=class extends dt{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};const go=/*@__PURE__*/ new gt,_o=/*@__PURE__*/ new gt;var vo=class e{constructor(e=[],t=[]){this.uuid=he(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new gt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new gt;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:_o;go.multiplyMatrices(i,t[r]),go.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ho(t,e,e,g,d);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new mo),this.bones.push(i),this.boneInverses.push(new gt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}};const yo=/*@__PURE__*/ new mi,bo=/*@__PURE__*/ new Se(.5,.5),xo=/*@__PURE__*/ new B;var So=class{constructor(e=new ta,t=new ta,n=new ta,r=new ta,i=new ta,a=new ta){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=te,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yo)}intersectsSprite(e){yo.center.set(0,0,0);let t=bo.distanceTo(e.center);return yo.radius=.7071067811865476+t,yo.applyMatrix4(e.matrixWorld),this.intersectsSphere(yo)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(xo.x=r.normal.x>0?e.max.x:e.min.x,xo.y=r.normal.y>0?e.max.y:e.min.y,xo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};const Co=/*@__PURE__*/ new gt;var wo=class e{constructor(){this.coordinateSystem=te,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Co.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new So),n[e].setFromProjectionMatrix(Co,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new So),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},To=class extends dt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Eo=class extends dt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},es=class extends dt{constructor(e,t,n=u,r,a,o,s=i,c=i,l,d=_,f=1){if(d!==1026&&d!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:f},r,a,o,s,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ct(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ts=class extends es{constructor(e,t=u,n=301,r,a,o=i,s=i,c,l=_){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,n,r,a,o,s,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ns=class extends dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rs=class e extends wi{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ui(c,3)),this.setAttribute(`normal`,new ui(l,3)),this.setAttribute(`uv`,new ui(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},is=class e extends wi{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=z(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new B,d=new Se,f=new B,p=new B,m=new B,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new ui(a,3)),this.setAttribute(`uv`,new ui(o,2)),this.setAttribute(`normal`,new ui(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},as=class e extends wi{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ui(p,3)),this.setAttribute(`normal`,new ui(m,3)),this.setAttribute(`uv`,new ui(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},os=class e extends wi{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ui(p,3)),this.setAttribute(`normal`,new ui(m,3)),this.setAttribute(`uv`,new ui(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ss(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ls(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ls(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function cs(e){let t={};for(let n=0;n<e.length;n++){let r=ss(e[n]);for(let e in r)t[e]=r[e]}return t}function ls(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function us(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ds(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:nt.workingColorSpace}const fs={clone:ss,merge:cs};var ps=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ms=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hs=class extends ra{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ps,this.fragmentShader=ms,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=us(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Tn().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Se().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ft().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new gt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gs=class extends hs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},_s=class extends ra{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vs=class extends ra{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ys(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function bs(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var xs=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ss=class extends xs{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:O,endingEnd:O}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ee:i=e,o=2*t-n;break;case k:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ee:a=e,s=2*n-t;break;case k:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Cs=class extends xs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ws=class extends xs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ts=class extends xs{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=tc(n,t,g,y,r);i[p]=Es(x,o,_,b,m)}return i}};function Es(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ec(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function tc(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Es(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ec(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var nc=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ys(t,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ys(e.times,Array),values:ys(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),bs(e.settings)&&(n.settings={inTangents:ys(e.settings.inTangents,Array),outTangents:ys(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ws(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ss(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ts(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case w:t=this.InterpolantFactoryMethodDiscrete;break;case T:t=this.InterpolantFactoryMethodLinear;break;case E:t=this.InterpolantFactoryMethodSmooth;break;case D:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return w;case this.InterpolantFactoryMethodLinear:return T;case this.InterpolantFactoryMethodSmooth:return E;case this.InterpolantFactoryMethodBezier:return D}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;bs(this.settings)&&(rc(this.settings.inTangents,e),rc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;bs(this.settings)&&(ic(this.settings.inTangents,e),ic(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ne(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===E,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,bs(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function rc(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ic(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}nc.prototype.ValueTypeName=``,nc.prototype.TimeBufferType=Float32Array,nc.prototype.ValueBufferType=Float32Array,nc.prototype.DefaultInterpolation=T;var ac=class extends nc{constructor(e,t,n){super(e,t,n)}};ac.prototype.ValueTypeName=`bool`,ac.prototype.ValueBufferType=Array,ac.prototype.DefaultInterpolation=w,ac.prototype.InterpolantFactoryMethodLinear=void 0,ac.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends nc{constructor(e,t,n,r){super(e,t,n,r)}};oc.prototype.ValueTypeName=`color`;var sc=class extends nc{constructor(e,t,n,r){super(e,t,n,r)}};sc.prototype.ValueTypeName=`number`;var cc=class extends xs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ce.slerpFlat(i,0,a,c-o,a,c,s);return i}},lc=class extends nc{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}};lc.prototype.ValueTypeName=`quaternion`,lc.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends nc{constructor(e,t,n){super(e,t,n)}};uc.prototype.ValueTypeName=`string`,uc.prototype.ValueBufferType=Array,uc.prototype.DefaultInterpolation=w,uc.prototype.InterpolantFactoryMethodLinear=void 0,uc.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends nc{constructor(e,t,n,r){super(e,t,n,r)}};dc.prototype.ValueTypeName=`vector`;const fc=/*@__PURE__*/ new B,pc=/*@__PURE__*/ new Ce,mc=/*@__PURE__*/ new B;var hc=class extends _n{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=te,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fc,pc,mc),mc.x===1&&mc.y===1&&mc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,pc,mc.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(fc,pc,mc),mc.x===1&&mc.y===1&&mc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,pc,mc.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}};const gc=/*@__PURE__*/ new B,_c=/*@__PURE__*/ new Se,vc=/*@__PURE__*/ new Se;var yc=class extends hc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=me*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pe*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return me*2*Math.atan(Math.tan(pe*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gc.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gc.x,gc.y).multiplyScalar(-e/gc.z),gc.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gc.x,gc.y).multiplyScalar(-e/gc.z)}getViewSize(e,t){return this.getViewBounds(e,_c,vc),t.subVectors(vc,_c)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pe*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bc=class extends hc{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xc=class extends _n{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new yc(-90,1,e,t);r.layers=this.layers,this.add(r);let i=new yc(-90,1,e,t);i.layers=this.layers,this.add(i);let a=new yc(-90,1,e,t);a.layers=this.layers,this.add(a);let o=new yc(-90,1,e,t);o.layers=this.layers,this.add(o);let s=new yc(-90,1,e,t);s.layers=this.layers,this.add(s);let c=new yc(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sc=class extends yc{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};const Cc=/* @__PURE__ */ RegExp(`[\\[\\]\\.:\\/]`,`g`),wc=/* @__PURE__ */ RegExp(`^((?:[^\\[\\]\\.:\\/]+[\\/:])*)([^\\[\\]:\\/]+)?(?:\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?)?\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?$`),Tc=[`material`,`materials`,`bones`,`map`],Ec=[`__proto__`,`constructor`,`prototype`];var el=class{constructor(e,t,n){let r=n||tl.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tl=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Cc,``)}static parseTrackName(e){let t=wc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Tc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Ec.includes(r)||Ec.includes(n.objectIndex)||Ec.includes(i)||Ec.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tl.Composite=el,tl.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},tl.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},tl.prototype.GetterByBindingType=[tl.prototype._getValue_direct,tl.prototype._getValue_array,tl.prototype._getValue_arrayElement,tl.prototype._getValue_toArray],tl.prototype.SetterByBindingTypeAndVersioning=[[tl.prototype._setValue_direct,tl.prototype._setValue_direct_setNeedsUpdate,tl.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tl.prototype._setValue_array,tl.prototype._setValue_array_setNeedsUpdate,tl.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tl.prototype._setValue_arrayElement,tl.prototype._setValue_arrayElement_setNeedsUpdate,tl.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tl.prototype._setValue_fromArray,tl.prototype._setValue_fromArray_setNeedsUpdate,tl.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function nl(e,t,n,r){let i=rl(r);switch(n){case 1021:return e*t;case y:case b:return e*t/i.components*i.byteLength;case x:case S:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case g:case C:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function rl(e){switch(e){case c:case 1010:return{byteLength:1,components:1};case l:case 1011:case f:return{byteLength:2,components:1};case p:case m:return{byteLength:2,components:4};case u:case 1013:case d:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
function il(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function al(e){let t=/* @__PURE__ */ new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}const ol={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`};var sl=class extends mt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new To(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new rs(5,5,5),i=new hs({name:`CubemapFromEquirect`,uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new eo(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new xc(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},cl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new xc(1,10,null),this._boxMesh=new eo(new rs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=fl(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dl(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fl(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dl(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ll(e,t,n){return new sl(e,{minFilter:s,generateMipmaps:t,type:f,colorSpace:j,depthBuffer:n})}function ul(e,t,n){return new hs({name:e,uniforms:t,vertexShader:ol.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function dl(e){return ul(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function fl(e){return ul(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var pl=class{constructor(e){this._cubeMapGenerator=new cl(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ve(6/i),16),256),s=Math.min(2*a,256),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ll(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ml());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ve(n),256),512);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ll(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ml(){return ul(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const K={common:{diffuse:{value:/*@__PURE__*/ new Tn(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:/*@__PURE__*/ new V},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:/*@__PURE__*/ new V}},envmap:{envMap:{value:null},envMapRotation:{value:/*@__PURE__*/ new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:/*@__PURE__*/ new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:/*@__PURE__*/ new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:/*@__PURE__*/ new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:/*@__PURE__*/ new V},normalScale:{value:/*@__PURE__*/ new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:/*@__PURE__*/ new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:/*@__PURE__*/ new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:/*@__PURE__*/ new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:/*@__PURE__*/ new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:/*@__PURE__*/ new Tn(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:/*@__PURE__*/ new Tn(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new V},alphaTest:{value:0},uvTransform:{value:/*@__PURE__*/ new V}},sprite:{diffuse:{value:/*@__PURE__*/ new Tn(0xffffff)},opacity:{value:1},center:{value:/*@__PURE__*/ new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:/*@__PURE__*/ new V},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new V},alphaTest:{value:0}}},hl={basic:{uniforms:/*@__PURE__*/ cs([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:ol.meshbasic_vert,fragmentShader:ol.meshbasic_frag},lambert:{uniforms:/*@__PURE__*/ cs([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:/*@__PURE__*/ new Tn(0)},envMapIntensity:{value:1}}]),vertexShader:ol.meshlambert_vert,fragmentShader:ol.meshlambert_frag},phong:{uniforms:/*@__PURE__*/ cs([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:/*@__PURE__*/ new Tn(0)},specular:{value:/*@__PURE__*/ new Tn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ol.meshphong_vert,fragmentShader:ol.meshphong_frag},standard:{uniforms:/*@__PURE__*/ cs([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:/*@__PURE__*/ new Tn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ol.meshphysical_vert,fragmentShader:ol.meshphysical_frag},toon:{uniforms:/*@__PURE__*/ cs([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:/*@__PURE__*/ new Tn(0)}}]),vertexShader:ol.meshtoon_vert,fragmentShader:ol.meshtoon_frag},matcap:{uniforms:/*@__PURE__*/ cs([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:ol.meshmatcap_vert,fragmentShader:ol.meshmatcap_frag},points:{uniforms:/*@__PURE__*/ cs([K.points,K.fog]),vertexShader:ol.points_vert,fragmentShader:ol.points_frag},dashed:{uniforms:/*@__PURE__*/ cs([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ol.linedashed_vert,fragmentShader:ol.linedashed_frag},depth:{uniforms:/*@__PURE__*/ cs([K.common,K.displacementmap]),vertexShader:ol.depth_vert,fragmentShader:ol.depth_frag},normal:{uniforms:/*@__PURE__*/ cs([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:ol.meshnormal_vert,fragmentShader:ol.meshnormal_frag},sprite:{uniforms:/*@__PURE__*/ cs([K.sprite,K.fog]),vertexShader:ol.sprite_vert,fragmentShader:ol.sprite_frag},background:{uniforms:{uvTransform:{value:/*@__PURE__*/ new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ol.background_vert,fragmentShader:ol.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:/*@__PURE__*/ new V}},vertexShader:ol.backgroundCube_vert,fragmentShader:ol.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ol.cube_vert,fragmentShader:ol.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ol.equirect_vert,fragmentShader:ol.equirect_frag},distance:{uniforms:/*@__PURE__*/ cs([K.common,K.displacementmap,{referencePosition:{value:/*@__PURE__*/ new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ol.distance_vert,fragmentShader:ol.distance_frag},shadow:{uniforms:/*@__PURE__*/ cs([K.lights,K.fog,{color:{value:/*@__PURE__*/ new Tn(0)},opacity:{value:1}}]),vertexShader:ol.shadow_vert,fragmentShader:ol.shadow_frag}};hl.physical={uniforms:/*@__PURE__*/ cs([hl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:/*@__PURE__*/ new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:/*@__PURE__*/ new V},clearcoatNormalScale:{value:/*@__PURE__*/ new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:/*@__PURE__*/ new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:/*@__PURE__*/ new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:/*@__PURE__*/ new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:/*@__PURE__*/ new V},sheen:{value:0},sheenColor:{value:/*@__PURE__*/ new Tn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:/*@__PURE__*/ new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:/*@__PURE__*/ new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:/*@__PURE__*/ new V},transmissionSamplerSize:{value:/*@__PURE__*/ new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:/*@__PURE__*/ new V},attenuationDistance:{value:0},attenuationColor:{value:/*@__PURE__*/ new Tn(0)},specularColor:{value:/*@__PURE__*/ new Tn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:/*@__PURE__*/ new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:/*@__PURE__*/ new V},anisotropyVector:{value:/*@__PURE__*/ new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:/*@__PURE__*/ new V}}]),vertexShader:ol.meshphysical_vert,fragmentShader:ol.meshphysical_frag};const gl={r:0,b:0,g:0},_l=/*@__PURE__*/ new gt,vl=/*@__PURE__*/ new V;vl.set(-1,0,0,0,1,0,0,0,1);function yl(e,t,n,r,i,a){let o=new Tn(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=/* @__PURE__ */ new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new pl(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(gl,ds(e)),n.buffers.color.setClear(gl.r,gl.g,gl.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new eo(new rs(1,1,1),new hs({name:`BackgroundCubeMaterial`,uniforms:ss(hl.backgroundCube.uniforms),vertexShader:hl.backgroundCube.vertexShader,fragmentShader:hl.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_l.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(vl),l.material.toneMapped=nt.getTransfer(i.colorSpace)!==N,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new eo(new as(2,2),new hs({name:`BackgroundMaterial`,uniforms:ss(hl.background.uniforms),vertexShader:hl.background.vertexShader,fragmentShader:hl.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=nt.getTransfer(i.colorSpace)!==N,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=/* @__PURE__ */ new WeakMap,m!==null&&(m.dispose(),m=null)}}}function bl(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function xl(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Sl(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Cl(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ta,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}const wl=/*@__PURE__*/ new B,Tl=/*@__PURE__*/ new Tn;var El=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cl(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=wl}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Tl));let h=new xc(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,ve(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ll(e,!1,!1),n=Math.log2(e)-3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ll(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=eu(),this._integrationMaterial=tu());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/16);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-3)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(256*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=nu());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function eu(){return ul(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES 256u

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
	`)}function tu(){return ul(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function nu(){return ul(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES 20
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
	`)}function ru(e){let t=/* @__PURE__ */ new WeakMap,n=/* @__PURE__ */ new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new sl(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new El(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new El(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=/* @__PURE__ */ new WeakMap,n=/* @__PURE__ */ new WeakMap,r!==null&&(r.dispose(),r=null)}}}function iu(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ce(`WebGLRenderer: `+e+` extension not supported.`),t}}}function au(e,t,n,r){let i={},a=/* @__PURE__ */ new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?li:ci)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ou(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function su(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function cu(e,t,n){let r=/* @__PURE__ */ new WeakMap,i=new ft;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,f=r.get(o);if(f===void 0||f.count!==u){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),_=new U(g,m,h,u);_.type=d,_.needsUpdate=!0;let v=p*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}f={count:u,texture:_,size:new Se(m,h)},r.set(o,f);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function lu(e,t,n,r,i){let a=/* @__PURE__ */ new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=/* @__PURE__ */ new WeakMap}}}const uu={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function du(e,t,n,r,i,a){let o=new mt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new wi;u.setAttribute(`position`,new ui([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ui([0,2,0,0,2,0],2));let d=new gs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new eo(u,d),m=new bc(-1,1,1,-1,0,1),g=null,_=null,y=!1,b,x=null,S=[],C=!1,w=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,C=S.length>0&&S[0].isRenderPass===!0;let t=o.width,n=o.height;S.length>0&&s===null&&(s=new mt(t,n,{type:f,depthBuffer:!1,stencilBuffer:!1}),c=new mt(t,n,{type:f,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&S.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new es(t,n),a===!0&&(l.format=v,l.type=h)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<S.length;e++){let i=S[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(y||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(o),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e){e.toneMapping=b,y=!0;let t=performance.now(),n=(t-w)/1e3;w=t;let r=o,i=s;for(let t=0;t<S.length;t++){let a=S[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,d.defines={},nt.getTransfer(g)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=uu[_];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(x),e.render(p,m),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}const fu=/*@__PURE__*/ new dt,pu=/*@__PURE__*/ new es(1,1),mu=/*@__PURE__*/ new ts(1),hu=/*@__PURE__*/ new U,gu=/*@__PURE__*/ new ht,_u=/*@__PURE__*/ new To,vu=[],yu=[],bu=/* @__PURE__ */ new Float32Array(16),xu=/* @__PURE__ */ new Float32Array(9),Su=/* @__PURE__ */ new Float32Array(4);function Cu(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=vu[i];if(a===void 0&&(a=new Float32Array(i),vu[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function wu(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Tu(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Eu(e,t){let n=yu[t];n===void 0&&(n=new Int32Array(t),yu[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ed(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function td(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wu(n,t))return;e.uniform2fv(this.addr,t),Tu(n,t)}}function nd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(wu(n,t))return;e.uniform3fv(this.addr,t),Tu(n,t)}}function rd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wu(n,t))return;e.uniform4fv(this.addr,t),Tu(n,t)}}function id(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wu(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Tu(n,t)}else{if(wu(n,r))return;Su.set(r),e.uniformMatrix2fv(this.addr,!1,Su),Tu(n,r)}}function ad(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wu(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Tu(n,t)}else{if(wu(n,r))return;xu.set(r),e.uniformMatrix3fv(this.addr,!1,xu),Tu(n,r)}}function od(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wu(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Tu(n,t)}else{if(wu(n,r))return;bu.set(r),e.uniformMatrix4fv(this.addr,!1,bu),Tu(n,r)}}function sd(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function cd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wu(n,t))return;e.uniform2iv(this.addr,t),Tu(n,t)}}function ld(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wu(n,t))return;e.uniform3iv(this.addr,t),Tu(n,t)}}function ud(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wu(n,t))return;e.uniform4iv(this.addr,t),Tu(n,t)}}function dd(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function fd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wu(n,t))return;e.uniform2uiv(this.addr,t),Tu(n,t)}}function pd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wu(n,t))return;e.uniform3uiv(this.addr,t),Tu(n,t)}}function md(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wu(n,t))return;e.uniform4uiv(this.addr,t),Tu(n,t)}}function hd(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function gd(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?hd(pu):fu,n.setTexture2D(t||a,i)}function _d(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||gu,i)}function vd(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?hd(mu):_u,n.setTextureCube(t||a,i)}function yd(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||hu,i)}function bd(e){switch(e){case 5126:return ed;case 35664:return td;case 35665:return nd;case 35666:return rd;case 35674:return id;case 35675:return ad;case 35676:return od;case 5124:case 35670:return sd;case 35667:case 35671:return cd;case 35668:case 35672:return ld;case 35669:case 35673:return ud;case 5125:return dd;case 36294:return fd;case 36295:return pd;case 36296:return md;case 35678:case 36198:case 36298:case 36306:case 35682:return gd;case 35679:case 36299:case 36307:return _d;case 35680:case 36300:case 36308:case 36293:return vd;case 36289:case 36303:case 36311:case 36292:return yd}}function xd(e,t){e.uniform1fv(this.addr,t)}function Sd(e,t){let n=Cu(t,this.size,2);e.uniform2fv(this.addr,n)}function Cd(e,t){let n=Cu(t,this.size,3);e.uniform3fv(this.addr,n)}function wd(e,t){let n=Cu(t,this.size,4);e.uniform4fv(this.addr,n)}function Td(e,t){let n=Cu(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ed(e,t){let n=Cu(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ef(e,t){let n=Cu(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function tf(e,t){e.uniform1iv(this.addr,t)}function nf(e,t){e.uniform2iv(this.addr,t)}function rf(e,t){e.uniform3iv(this.addr,t)}function af(e,t){e.uniform4iv(this.addr,t)}function of(e,t){e.uniform1uiv(this.addr,t)}function sf(e,t){e.uniform2uiv(this.addr,t)}function cf(e,t){e.uniform3uiv(this.addr,t)}function lf(e,t){e.uniform4uiv(this.addr,t)}function uf(e,t,n){let r=this.cache,i=t.length,a=Eu(n,i),o;wu(r,a)||(e.uniform1iv(this.addr,a),Tu(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?hd(pu):fu;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function df(e,t,n){let r=this.cache,i=t.length,a=Eu(n,i);wu(r,a)||(e.uniform1iv(this.addr,a),Tu(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||gu,a[e])}function ff(e,t,n){let r=this.cache,i=t.length,a=Eu(n,i),o;wu(r,a)||(e.uniform1iv(this.addr,a),Tu(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?hd(mu):_u;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function pf(e,t,n){let r=this.cache,i=t.length,a=Eu(n,i);wu(r,a)||(e.uniform1iv(this.addr,a),Tu(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||hu,a[e])}function mf(e){switch(e){case 5126:return xd;case 35664:return Sd;case 35665:return Cd;case 35666:return wd;case 35674:return Td;case 35675:return Ed;case 35676:return ef;case 5124:case 35670:return tf;case 35667:case 35671:return nf;case 35668:case 35672:return rf;case 35669:case 35673:return af;case 5125:return of;case 36294:return sf;case 36295:return cf;case 36296:return lf;case 35678:case 36198:case 36298:case 36306:case 35682:return uf;case 35679:case 36299:case 36307:return df;case 35680:case 36300:case 36308:case 36293:return ff;case 36289:case 36303:case 36311:case 36292:return pf}}var hf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bd(t.type)}},gf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mf(t.type)}},_f=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}};const vf=/(\w+)(\])?(\[|\.)?/g;function yf(e,t){e.seq.push(t),e.map[t.id]=t}function bf(e,t,n){let r=e.name,i=r.length;for(vf.lastIndex=0;;){let a=vf.exec(r),o=vf.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){yf(n,l===void 0?new hf(s,e,t):new gf(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new _f(s),yf(n,e)),n=e}}}var xf=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);bf(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Sf(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}let Cf=0;function wf(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}const Tf=/*@__PURE__*/ new V;function Ef(e){nt._getMatrix(Tf,nt.workingColorSpace,e);let t=`mat3( ${Tf.elements.map(e=>e.toFixed(4))} )`;switch(nt.getTransfer(e)){case M:return[t,`LinearTransferOETF`];case N:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ep(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+wf(e.getShaderSource(t),r)}return i}const tp={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},np=/*@__PURE__*/ new B;function rp(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ip(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ap(e){return e!==``}function op(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const cp=/^[ \t]*#include +<([\w\d./]+)>/gm;function lp(e){return e.replace(cp,up)}function up(e,t){let n=ol[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return lp(n)}const dp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fp(e){return e.replace(dp,pp)}function pp(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function mp(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}const hp={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},gp={302:`ENVMAP_MODE_REFRACTION`},_p={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function vp(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return hp[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:gp[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:_p[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ap).join(`
`),p=rp(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ap).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ap).join(`
`)).length>0&&(g+=`
`)):(h=[mp(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ap).join(`
`),g=[mp(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ol.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=tp[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ol.colorspace_pars_fragment,function(e,t){let n=Ef(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(nt.getLuminanceCoefficients(np),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${np.x.toFixed(4)}, ${np.y.toFixed(4)}, ${np.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ap).join(`
`)),o=lp(o),o=op(o,n),o=sp(o,n),s=lp(s),s=op(s,n),s=sp(s,n),o=fp(o),s=fp(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Sf(i,i.VERTEX_SHADER,v),x=Sf(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ep(i,b,`vertex`),n=ep(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new xf(i,m),w=ip(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,37297)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Cf++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}let yp=0;var bp=class{constructor(){this.shaderCache=/* @__PURE__ */ new Map,this.materialCache=/* @__PURE__ */ new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=/* @__PURE__ */ new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xp(e),t.set(e,n)),n}},xp=class{constructor(e){this.id=yp++,this.code=e,this.usedTimes=0}};function Sp(e,t,n,r,i,a){let o=new Tt,s=new bp,c=/* @__PURE__ */ new Set,l=[],u=/* @__PURE__ */ new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=hl[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,te=!!x,I=te&&x.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,R=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,z=i.transmission>0,ge=le&&!!i.anisotropyMap,_e=ue&&!!i.clearcoatMap,ve=ue&&!!i.clearcoatNormalMap,ye=ue&&!!i.clearcoatRoughnessMap,be=de&&!!i.diffuseRoughnessMap,xe=me&&!!i.iridescenceMap,Se=me&&!!i.iridescenceThicknessMap,Ce=he&&!!i.sheenColorMap,B=he&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,V=!!i.specularIntensityMap,Ee=z&&!!i.transmissionMap,et=z&&!!i.thicknessMap,tt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,at=!!i.alphaHash,ot=!!i.extensions,st=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=I?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:I,envMapMaxLod:I?ct.length-1:null,envMapSize:I?ct[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:R,roughnessMap:ce,anisotropy:le,anisotropyMap:ge,clearcoat:ue,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:de,diffuseRoughnessMap:be,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:he,sheenColorMap:Ce,sheenRoughnessMap:B,specularMap:we,specularColorMap:Te,specularIntensityMap:V,transmission:z,transmissionMap:Ee,thicknessMap:et,gradientMap:tt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:at,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:R&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:B&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:V&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:et&&p(i.thicknessMap.channel),alphaMapUv:rt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||rt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&nt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&nt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=hl[t];n=fs.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new vp(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Cp(){let e=/* @__PURE__ */ new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=/* @__PURE__ */ new WeakMap}}}function wp(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Tp(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ep(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||wp),r.length>1&&r.sort(t||Tp),i.length>1&&i.sort(t||Tp)}}}function em(){let e=/* @__PURE__ */ new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Ep,e.set(t,[i])):n>=r.length?(i=new Ep,r.push(i)):i=r[n],i},dispose:function(){e=/* @__PURE__ */ new WeakMap}}}function tm(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new Tn};break;case`SpotLight`:n={position:new B,direction:new B,color:new Tn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new Tn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new Tn,groundColor:new Tn};break;case`RectAreaLight`:n={color:new Tn,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function nm(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}let rm=0;function im(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function am(e){let t=new tm,n=nm(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new gt,o=new gt;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(im);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=rm++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function om(e){let t=new am(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function sm(e){let t=/* @__PURE__ */ new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new om(e),t.set(n,[a])):r>=i.length?(a=new om(e),i.push(a)):a=i[r],a},dispose:function(){t=/* @__PURE__ */ new WeakMap}}}const cm=[/*@__PURE__*/ new B(1,0,0),/*@__PURE__*/ new B(-1,0,0),/*@__PURE__*/ new B(0,1,0),/*@__PURE__*/ new B(0,-1,0),/*@__PURE__*/ new B(0,0,1),/*@__PURE__*/ new B(0,0,-1)],lm=[/*@__PURE__*/ new B(0,-1,0),/*@__PURE__*/ new B(0,-1,0),/*@__PURE__*/ new B(0,0,1),/*@__PURE__*/ new B(0,0,-1),/*@__PURE__*/ new B(0,-1,0),/*@__PURE__*/ new B(0,-1,0)],um=/*@__PURE__*/ new gt,dm=/*@__PURE__*/ new B,fm=/*@__PURE__*/ new B;function pm(e,t,n){let r=new So,a=new Se,s=new Se,c=new ft,l=new _s,p=new vs,m={},h=n.maxTextureSize,g={0:1,1:0,2:2},v=new hs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),y=v.clone();y.defines.HORIZONTAL_PASS=1;let b=new wi;b.setAttribute(`position`,new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new eo(b,v),C=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let w=this.type;this.render=function(t,n,l){if(C.enabled===!1||C.autoUpdate===!1&&C.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let p=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),v=e.state;v.setBlending(0),v.buffers.depth.getReversed()===!0?v.buffers.color.setClear(0,0,0,0):v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);let y=w!==this.type;y&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let p=0,m=t.length;p<m;p++){let m=t[p],g=m.shadow;if(g===void 0){L(`WebGLShadowMap:`,m,`has no shadow.`);continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;a.copy(g.mapSize);let b=g.getFrameExtents();a.multiply(b),s.copy(g.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(s.x=Math.floor(h/b.x),a.x=s.x*b.x,g.mapSize.x=s.x),a.y>h&&(s.y=Math.floor(h/b.y),a.y=s.y*b.y,g.mapSize.y=s.y));let S=e.state.buffers.depth.getReversed();if(g.camera._reversedDepth=S,g.map===null||y===!0){if(g.map!==null&&(g.map.depthTexture!==null&&(g.map.depthTexture.dispose(),g.map.depthTexture=null),g.map.dispose()),this.type===3){if(m.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}g.map=new mt(a.x,a.y,{format:x,type:f,minFilter:o,magFilter:o,generateMipmaps:!1}),g.map.texture.name=m.name+`.shadowMap`,g.map.depthTexture=new es(a.x,a.y,d),g.map.depthTexture.name=m.name+`.shadowMapDepth`,g.map.depthTexture.format=_,g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=i,g.map.depthTexture.magFilter=i}else m.isPointLight?(g.map=new sl(a.x),g.map.depthTexture=new ts(a.x,u)):(g.map=new mt(a.x,a.y),g.map.depthTexture=new es(a.x,a.y,u)),g.map.depthTexture.name=m.name+`.shadowMap`,g.map.depthTexture.format=_,this.type===1?(g.map.depthTexture.compareFunction=S?518:515,g.map.depthTexture.minFilter=o,g.map.depthTexture.magFilter=o):(g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=i,g.map.depthTexture.magFilter=i);g.camera.updateProjectionMatrix()}g.map.isWebGLCubeRenderTarget!==!0&&(g.map.width!==a.x||g.map.height!==a.y)&&g.map.setSize(a.x,a.y);let C=g.map.isWebGLCubeRenderTarget?6:g.getViewportCount();m.isPointLight!==!0&&g.updateMatrices(m,l);let w=g.camera.layers.mask&0xfffffffe?g.camera.layers:l.layers;for(let t=0;t<C;t++){let i=g.getCamera(t);if(m.isPointLight){let e=g.camera,n=g.matrix,r=m.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),dm.setFromMatrixPosition(m.matrixWorld),e.position.copy(dm),fm.copy(e.position),fm.add(cm[t]),e.up.copy(lm[t]),e.lookAt(fm),e.updateMatrixWorld(),n.makeTranslation(-dm.x,-dm.y,-dm.z),um.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),g._frustum.setFromProjectionMatrix(um,e.coordinateSystem,e.reversedDepth)}if(g.map.isWebGLCubeRenderTarget)e.setRenderTarget(g.map,t),e.clear();else{t===0&&(e.setRenderTarget(g.map),e.clear());let n=g.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),v.viewport(c)}r=g.getFrustum(t),D(n,l,i,m,w,this.type)}g.isPointLightShadow!==!0&&this.type===3&&T(g,l),g.needsUpdate=!1}w=this.type,C.needsUpdate=!1,e.setRenderTarget(p,m,g)};function T(n,r){let i=t.update(S);v.defines.VSM_SAMPLES!==n.blurSamples&&(v.defines.VSM_SAMPLES=n.blurSamples,y.defines.VSM_SAMPLES=n.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),n.mapPass===null?n.mapPass=new mt(a.x,a.y,{format:x,type:f}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),v.uniforms.shadow_pass.value=n.map.depthTexture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,v,S,null),y.uniforms.shadow_pass.value=n.mapPass.texture,y.uniforms.resolution.value.set(n.map.width,n.map.height),y.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,y,S,null)}function E(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?p:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=m[e];r===void 0&&(r={},m[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,O)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?g[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function D(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=E(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=E(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)D(l[e],i,a,o,s,c)}function O(e){e.target.removeEventListener(`dispose`,O);for(let t in m){let n=m[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function mm(e,t){let n=new function(){let t=!1,n=new ft,r=null,i=new ft(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ue[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=/* @__PURE__ */ new WeakMap,s={},c={},l={},u=/* @__PURE__ */ new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Tn(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=A>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),te=new ft().fromArray(P),I=new ft().fromArray(F);function ne(t,n,r,i){let a=/* @__PURE__ */ new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),ie(e.CULL_FACE),L(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ae(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function L(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ae(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?ae(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ae(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:ae,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:L,setMaterial:function(t,a){t.side===2?ae(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?L(0):L(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+ee-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=/* @__PURE__ */ new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=/* @__PURE__ */ new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Tn(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function hm(e,c,l,u,d,f,p){let m=c.has(`WEBGL_multisampled_render_to_texture`)?c.get(`WEBGL_multisampled_render_to_texture`):null,h=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Se,_=/* @__PURE__ */ new WeakMap,y=/* @__PURE__ */ new Set,b,x=/* @__PURE__ */ new WeakMap,S=/* @__PURE__ */ new Set,C=new FinalizationRegistry(e=>S.delete(e)),w=!1;try{w=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function T(e,t){return w?new OffscreenCanvas(e,t):re(`canvas`)}function E(e,t,n){let r=1,i=et(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=T(n,a));let o=t?T(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function D(e){return e.type===1015&&(c.has(`OES_texture_float_linear`)===!1||c.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function O(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&((s=c.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=n;if(n===e.RED&&(r===e.FLOAT&&(l=e.R32F),r===e.HALF_FLOAT&&(l=e.R16F),r===e.UNSIGNED_BYTE&&(l=e.R8),r===e.UNSIGNED_SHORT&&s&&(l=s.R16_EXT),r===e.SHORT&&s&&(l=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(l=e.R8UI),r===e.UNSIGNED_SHORT&&(l=e.R16UI),r===e.UNSIGNED_INT&&(l=e.R32UI),r===e.BYTE&&(l=e.R8I),r===e.SHORT&&(l=e.R16I),r===e.INT&&(l=e.R32I)),n===e.RG&&(r===e.FLOAT&&(l=e.RG32F),r===e.HALF_FLOAT&&(l=e.RG16F),r===e.UNSIGNED_BYTE&&(l=e.RG8),r===e.UNSIGNED_SHORT&&s&&(l=s.RG16_EXT),r===e.SHORT&&s&&(l=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(l=e.RG8UI),r===e.UNSIGNED_SHORT&&(l=e.RG16UI),r===e.UNSIGNED_INT&&(l=e.RG32UI),r===e.BYTE&&(l=e.RG8I),r===e.SHORT&&(l=e.RG16I),r===e.INT&&(l=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(l=e.RGB8UI),r===e.UNSIGNED_SHORT&&(l=e.RGB16UI),r===e.UNSIGNED_INT&&(l=e.RGB32UI),r===e.BYTE&&(l=e.RGB8I),r===e.SHORT&&(l=e.RGB16I),r===e.INT&&(l=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),r===e.UNSIGNED_INT&&(l=e.RGBA32UI),r===e.BYTE&&(l=e.RGBA8I),r===e.SHORT&&(l=e.RGBA16I),r===e.INT&&(l=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(l=s.RGB16_EXT),r===e.SHORT&&s&&(l=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?M:nt.getTransfer(a);r===e.FLOAT&&(l=e.RGBA32F),r===e.HALF_FLOAT&&(l=e.RGBA16F),r===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(l=s.RGBA16_EXT),r===e.SHORT&&s&&(l=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&c.get(`EXT_color_buffer_float`),l}function A(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);u.get(e).__ref=t,S.add(t),C.register(e,t,t)}function P(e){let t=u.get(e).__ref;t!==void 0&&(S.delete(t),C.unregister(t))}function F(e){I(e.target)}function te(e){ne(e.target)}function I(e){e.removeEventListener(`dispose`,F),P(e),ie(e),e.isVideoTexture&&_.delete(e),e.isHTMLTexture&&y.delete(e)}function ne(e){e.removeEventListener(`dispose`,te),P(e),oe(e)}function ie(e){let t=u.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=x.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ae(e),Object.keys(r).length===0&&x.delete(n)}u.remove(e)}function ae(t){let n=u.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=x.get(r);delete i[n.__cacheKey],p.memory.textures--}function oe(t){let n=u.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&I(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=u.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),p.memory.textures--),u.remove(i[t])}u.remove(t)}let se=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,n){let r=u.get(t);if(t.isVideoTexture&&function(e){let t=p.render.frame;_.get(e)!==t&&(_.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);l.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function de(t,n){let r=u.get(t);t.version>0&&r.__version!==t.version?ye(r,t,n):l.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let fe={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},pe={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,1005:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,1007:e.LINEAR_MIPMAP_NEAREST,[s]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(t,n){let r=n.magFilter,o=n.minFilter;if(n.type===1015&&n.format!==1026&&n.format!==1027&&c.has(`OES_texture_float_linear`)===!1&&((r!==1003||o!==1003&&o!==1004)&&ce(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),r=i,o=o!==1003&&o!==1006&&n.mipmaps.length>0?a:i),e.texParameteri(t,e.TEXTURE_WRAP_S,fe[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,fe[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,fe[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,pe[r]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,pe[o]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,me[n.compareFunction])),c.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&c.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||u.get(n).__currentAnisotropy){let r=c.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,d.getMaxAnisotropy())),u.get(n).__currentAnisotropy=n.anisotropy}}}function z(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,F),N(n));let i=n.source,a=x.get(i);a===void 0&&(a={},x.set(i,a));let o=le(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},p.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,n,r,i){let a=t.updateRanges;if(a.length===0)l.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=ge(r.start,n.width,4),c=ge(t.start,n.width,4);r.start<=i+1&&s===c&&ge(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=l.getParameter(e.UNPACK_ROW_LENGTH),c=l.getParameter(e.UNPACK_SKIP_PIXELS),u=l.getParameter(e.UNPACK_SKIP_ROWS);l.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),u=s%n.width,d=Math.floor(s/n.width),f=c;l.pixelStorei(e.UNPACK_SKIP_PIXELS,u),l.pixelStorei(e.UNPACK_SKIP_ROWS,d),l.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,r,i,n.data)}t.clearUpdateRanges(),l.pixelStorei(e.UNPACK_ROW_LENGTH,s),l.pixelStorei(e.UNPACK_SKIP_PIXELS,c),l.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ve(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=z(t,n),o=n.source;l.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=u.get(o);if(o.version!==s.__version||a===!0){if(l.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=nt.getPrimaries(nt.workingColorSpace),r=n.colorSpace===``?null:nt.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;l.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),l.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),l.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}l.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let c=E(n.image,!1,d.maxTextureSize);c=Ee(n,c);let u=f.convert(n.format,n.colorSpace),p=f.convert(n.type),m=k(n.internalFormat,u,p,n.normalized,n.colorSpace,n.isVideoTexture);he(i,n);let h,g=n.mipmaps,_=n.isVideoTexture!==!0,b=s.__version===void 0||a===!0,x=o.dataReady,S=j(n,c);if(n.isDepthTexture)m=A(n.format===v,n.type),b&&(_?l.texStorage2D(e.TEXTURE_2D,1,m,c.width,c.height):l.texImage2D(e.TEXTURE_2D,0,m,c.width,c.height,0,u,p,null));else if(n.isDataTexture){if(g.length>0){_&&b&&l.texStorage2D(e.TEXTURE_2D,S,m,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],_?x&&l.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,p,h.data):l.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,u,p,h.data);n.generateMipmaps=!1}else _?(b&&l.texStorage2D(e.TEXTURE_2D,S,m,c.width,c.height),x&&_e(n,c,u,p)):l.texImage2D(e.TEXTURE_2D,0,m,c.width,c.height,0,u,p,c.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){_&&b&&l.texStorage3D(e.TEXTURE_2D_ARRAY,S,m,g[0].width,g[0].height,c.depth);for(let t=0,r=g.length;t<r;t++)if(h=g[t],n.format!==1023){if(u!==null){if(_){if(x){if(n.layerUpdates.size>0){let r=nl(h.width,h.height,n.format,n.type);for(let i of n.layerUpdates){let n=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);l.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,u,n)}}else l.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,u,h.data)}}else l.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,c.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?x&&l.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,u,p,h.data):l.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,c.depth,0,u,p,h.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{_&&b&&l.texStorage2D(e.TEXTURE_2D,S,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],n.format===1023?_?x&&l.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,p,h.data):l.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,u,p,h.data):u===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?x&&l.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,h.data):l.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(n.isDataArrayTexture){if(_){if(b&&l.texStorage3D(e.TEXTURE_2D_ARRAY,S,m,c.width,c.height,c.depth),x){if(n.layerUpdates.size>0){let t=nl(c.width,c.height,n.format,n.type);for(let r of n.layerUpdates){let n=c.data.subarray(r*t/c.data.BYTES_PER_ELEMENT,(r+1)*t/c.data.BYTES_PER_ELEMENT);l.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,c.width,c.height,1,u,p,n)}n.clearLayerUpdates()}else l.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,c.width,c.height,c.depth,u,p,c.data)}}else l.texImage3D(e.TEXTURE_2D_ARRAY,0,m,c.width,c.height,c.depth,0,u,p,c.data)}else if(n.isData3DTexture)_?(b&&l.texStorage3D(e.TEXTURE_3D,S,m,c.width,c.height,c.depth),x&&l.texSubImage3D(e.TEXTURE_3D,0,0,0,0,c.width,c.height,c.depth,u,p,c.data)):l.texImage3D(e.TEXTURE_3D,0,m,c.width,c.height,c.depth,0,u,p,c.data);else if(n.isFramebufferTexture){if(b){if(_)l.texStorage2D(e.TEXTURE_2D,S,m,c.width,c.height);else{let t=c.width,n=c.height;for(let r=0;r<S;r++)l.texImage2D(e.TEXTURE_2D,r,m,t,n,0,u,p,null),t>>=1,n>>=1}}}else if(n.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let r=e.canvas,i;if(r.getAttribute(`content`)!==`drawable`&&r.setAttribute(`content`,`drawable`),c.hasAttribute(`drawable`)||c.setAttribute(`drawable`,``),c.parentNode!==r){r.appendChild(c),y.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of y)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}try{i=r.getElementImageDefaultSize(c)}catch(e){if(e.name!==`InvalidStateError`)throw e;r.requestPaint();return}let a=Math.ceil(i.width),o=Math.ceil(i.height);if(a===0||o===0)return;(b||t.__width!==a||t.__height!==o)&&(l.texImage2D(e.TEXTURE_2D,0,e.RGBA8,a,o,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=a,t.__height=o),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,c,{width:a,height:o}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&b){let t=et(g[0]);l.texStorage2D(e.TEXTURE_2D,S,m,t.width,t.height)}for(let t=0,n=g.length;t<n;t++)h=g[t],_?x&&l.texSubImage2D(e.TEXTURE_2D,t,0,0,u,p,h):l.texImage2D(e.TEXTURE_2D,t,m,u,p,h);n.generateMipmaps=!1}else if(_){if(b){let t=et(c);l.texStorage2D(e.TEXTURE_2D,S,m,t.width,t.height)}x&&l.texSubImage2D(e.TEXTURE_2D,0,0,0,u,p,c)}else l.texImage2D(e.TEXTURE_2D,0,m,u,p,c);D(n)&&n.mipmapsAutoUpdate===!0&&O(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ye(t,n,r){if(n.image.length!==6)return;let i=z(t,n),a=n.source;l.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=u.get(a);if(a.version!==o.__version||i===!0){l.activeTexture(e.TEXTURE0+r);let t=nt.getPrimaries(nt.workingColorSpace),s=n.colorSpace===``?null:nt.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;l.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),l.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),l.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),l.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let u=n.isCompressedTexture||n.image[0].isCompressedTexture,p=n.image[0]&&n.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!p?m[e]=E(n.image[e],!0,d.maxCubemapSize):m[e]=p?n.image[e].image:n.image[e],m[e]=Ee(n,m[e]);let h=m[0],g=f.convert(n.format,n.colorSpace),_=f.convert(n.type),y=k(n.internalFormat,g,_,n.normalized,n.colorSpace),b=n.isVideoTexture!==!0,x=o.__version===void 0||i===!0,S=a.dataReady,C=j(n,h),w;if(he(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(y=A(n.format===v,n.type),x){if(b)l.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,h.width,h.height);else for(let t=0;t<6;t++)l.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h.width,h.height,0,g,_,null)}}else if(u){b&&x&&l.texStorage2D(e.TEXTURE_CUBE_MAP,C,y,h.width,h.height);for(let t=0;t<6;t++){w=m[t].mipmaps;for(let r=0;r<w.length;r++){let i=w[r];n.format===1023?b?S&&l.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):l.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,g,_,i.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&l.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):l.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(w=n.mipmaps,b&&x){w.length>0&&C++;let t=et(m[0]);l.texStorage2D(e.TEXTURE_CUBE_MAP,C,y,t.width,t.height)}for(let t=0;t<6;t++)if(p){b?S&&l.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):l.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,m[t].width,m[t].height,0,g,_,m[t].data);for(let n=0;n<w.length;n++){let r=w[n].image[t].image;b?S&&l.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):l.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,y,r.width,r.height,0,g,_,r.data)}}else{b?S&&l.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):l.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g,_,m[t]);for(let n=0;n<w.length;n++){let r=w[n];b?S&&l.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):l.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,y,g,_,r.image[t])}}}D(n)&&n.mipmapsAutoUpdate===!0&&O(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function be(t,n,r,i,a,o){let s=f.convert(r.format,r.colorSpace),c=f.convert(r.type),d=k(r.internalFormat,s,c,r.normalized,r.colorSpace),p=u.get(n),h=u.get(r);if(h.__renderTarget=n,!p.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?l.texImage3D(a,o,d,t,r,n.depth,0,s,c,null):l.texImage2D(a,o,d,t,r,0,s,c,null)}l.bindFramebuffer(e.FRAMEBUFFER,t),V(n)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,h.__webglTexture,0,Te(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,h.__webglTexture,o),l.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=A(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;V(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=f.convert(a.format,a.colorSpace),s=f.convert(a.type),c=k(a.internalFormat,o,s,a.normalized,a.colorSpace);V(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ce(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(l.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=u.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?de(n.depthTexture,0):ue(n.depthTexture,0);let s=a.__webglTexture,c=Te(n),d=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,f=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)V(n)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,s,0);else if(n.depthTexture.format===1027)V(n)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function B(t){let n=u.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Ce(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ce(n.__webglFramebuffer[0],t,0):Ce(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(l.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),xe(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?l.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):l.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),xe(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}l.bindFramebuffer(e.FRAMEBUFFER,null)}let we=[];function Te(e){return Math.min(d.maxSamples,e.samples)}function V(e){let t=u.get(e);return e.samples>0&&c.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(nt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function et(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(g.width=e.naturalWidth||e.width,g.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(g.width=e.displayWidth,g.height=e.displayHeight):(g.width=e.width,g.height=e.height),g}this.allocateTextureUnit=function(){let e=se;return e>=d.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+d.maxTextures),se+=1,e},this.resetTextureUnits=function(){se=0},this.getTextureUnits=function(){return se},this.setTextureUnits=function(e){se=e},this.setTexture2D=ue,this.setTexture2DArray=function(t,n){let r=u.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ve(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),l.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=u.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ve(r,t,n):l.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=de,this.rebindTextures=function(t,n,r){let i=u.get(t);n!==void 0&&be(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&B(t)},this.setupRenderTarget=function(t){let n=t.texture,r=u.get(t),i=u.get(n);t.addEventListener(`dispose`,te),N(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,p.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=u.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),p.memory.textures++)}if(t.samples>0&&V(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],l.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=f.convert(i.format,i.colorSpace),s=f.convert(i.type),c=k(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Te(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),xe(r.__webglDepthRenderbuffer,t,!0)),l.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){l.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),he(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)be(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else be(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);D(n)?O(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),l.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=u.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),l.bindTexture(s,o.__webglTexture),he(s,i),be(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),D(i)&&O(s)}l.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),l.bindTexture(a,i.__webglTexture),he(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)be(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else be(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);D(n)?O(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),l.unbindTexture()}t.depthBuffer&&B(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(D(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=u.get(r).__webglTexture;l.bindTexture(t,n),O(t),l.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(V(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=u.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)l.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),l.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);l.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?l.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):l.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=u.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),h===!0&&(we.length=0,we.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&we.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(l.bindFramebuffer(e.READ_FRAMEBUFFER,null),l.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){l.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=u.get(n[t]).__webglTexture;l.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}l.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&h){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=B,this.setupFrameBufferTexture=be,this.useMultisampledRTT=V,this.dispose=function(){for(let e of S){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):I(t))}S.clear(),y.clear()}}function gm(e,t){return{convert:function(n,r=``){let i,a=nt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var _m=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ns(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hs({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new eo(new as(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vm=class extends de{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,l=null,d=null,f=null,p=null,m=null,y=null,b=typeof XRWebGLBinding<`u`,x=new _m,S={},C=t.getContextAttributes(),w=null,T=null,E=[],D=[],O=new Se,ee=null,k=null,A=new yc;A.viewport=new ft;let j=new yc;j.viewport=new ft;let M=[A,j],N=new Sc,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new bn,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new bn,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new bn,E[e]=t),t.getHandSpace()};function te(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}P=null,F=null,x.reset();for(let e in S)delete S[e];if(e.setRenderTarget(w),m=null,p=null,f=null,r=null,T=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return p===null?m:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(d){if((r=d)!==null){if(w=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),C.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),b&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;C.depth&&(o=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=C.stencil?v:_,a=C.stencil?h:u);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};f=this.getBinding(),p=f.createProjectionLayer(s),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),T=new mt(p.textureWidth,p.textureHeight,{format:g,type:c,depthTexture:new es(p.textureWidth,p.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:i};m=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new mt(m.framebufferWidth,m.framebufferHeight,{format:g,type:c,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(s),l=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;x.texture!==null&&(x.depthNear>0&&(t=x.depthNear),x.depthFar>0&&(n=x.depthFar)),N.near=j.near=A.near=t,N.far=j.far=A.far=n,(P!==N.near||F!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,F=N.far),N.layers.mask=e.layers.mask|6,A.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;re(N,i);for(let e=0;e<a.length;e++)re(a[e],i);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,N,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=me*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(p!==null||m!==null)return s},this.setFoveation=function(e){s=e,p!==null&&(p.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(N)},this.getCameraTexture=function(e){return S[e]};let ae=null,oe=new il;oe.setAnimationLoop(function(t,i){if(d=i.getViewerPose(l||a),y=i,d!==null){let t=d.views;m!==null&&(e.setRenderTargetFramebuffer(T,m.framebuffer),e.setRenderTarget(T));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(m!==null)a=m.getViewport(r);else{let t=f.getViewSubImage(p,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=M[n];o===void 0&&(o=new yc,o.layers.enable(n),o.viewport=new ft,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&b){f=n.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&x.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&b){e.state.unbindTexture(),f=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=S[n];e||(e=new ns,S[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],n=E[e];t!==null&&n!==void 0&&n.update(t,i,l||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),y=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}};const ym=/*@__PURE__*/ new gt,bm=/*@__PURE__*/ new V;bm.set(-1,0,0,0,1,0,0,0,1);function xm(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ym.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(bm),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ds(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function Sm(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}const Cm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let wm=null;function Tm(){return wm===null&&(wm=new ho(Cm,16,16,x,f),wm.name=`DFG_LUT`,wm.minFilter=o,wm.magFilter=o,wm.wrapS=n,wm.wrapT=n,wm.generateMipmaps=!1,wm.needsUpdate=!0),wm}var Em=class{constructor(e={}){let{canvas:t=ie(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:g=!1,powerPreference:_=`default`,failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:y=!1,outputBufferType:x=c}=e;this.isWebGLRenderer=!0;let w;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);w=n.getContextAttributes().alpha}else w=a;let T=x,E=/* @__PURE__ */ new Set([C,S,b]),D=/* @__PURE__ */ new Set([c,u,l,h,p,m]),O=/* @__PURE__ */ new Uint32Array(4),ee=/* @__PURE__ */ new Int32Array(4),k={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,N=[],P=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,ne=!1,re=null,ae=null,se=null,ce=null;this._outputColorSpace=A;let ue=0,de=0,fe=null,pe=-1,me=null,he=new ft,z=new ft,ge=null,_e=new Tn(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new ft(0,0,ye,be),Te=new ft(0,0,ye,be),V=!1,Ee=new So,et=new wo,tt=!1,rt=!1,it=new gt,at=new B,ot=new ft,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return fe===null?xe:1}let H=n;function ut(e,n){return t.getContext(e,n)}let dt,pt,U,ht,W,G,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:d,preserveDrawingBuffer:g,powerPreference:_,failIfMajorPerformanceCaveat:v};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,un,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),H===null){let t=`webgl2`;if((H=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),R(`WebGLRenderer: `+e.message),e}function cn(){dt=new iu(H),dt.init(),an=new gm(H,dt),pt=new Sl(H,dt,e,an),U=new mm(H,dt),pt.reversedDepthBuffer&&y&&U.buffers.depth.setReversed(!0),ae=H.createFramebuffer(),se=H.createFramebuffer(),ce=H.createFramebuffer(),ht=new su(H),W=new Cp,G=new hm(H,dt,U,W,pt,an,ht),_t=new ru(I),vt=new al(H),on=new bl(H,vt),yt=new au(H,vt,ht,on),bt=new lu(H,yt,vt,on,ht),tn=new cu(H,pt,G),Tt=new Cl(W),xt=new Sp(I,_t,dt,pt,on,Tt),St=new xm(I,W),Ct=new em,wt=new sm(dt),en=new yl(I,_t,U,bt,w,d),Et=new pm(I,bt,pt),sn=new Sm(H,ht,pt,U),nn=new xl(H,dt,ht),rn=new ou(H,dt,ht),ht.programs=xt.programs,I.capabilities=pt,I.extensions=dt,I.properties=W,I.renderLists=Ct,I.shadowMap=Et,I.state=U,I.info=ht}T!==1009&&(F=new du(T,t.width,t.height,o,r,i));let ln=new vm(I,H);this.xr=ln,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&e!==xe&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){ln.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(T===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),U.viewport(he.copy(we).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),U.scissor(z.copy(Te).multiplyScalar(lt()).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(e){U.setScissorTest(V=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=E.has(t)}if(e){let e=fe.texture.type,t=D.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(O[0]=i,O[1]=a,O[2]=o,O[3]=r,H.clearBufferuiv(H.COLOR,0,O)):(ee[0]=i,ee[1]=a,ee[2]=o,ee[3]=r,H.clearBufferiv(H.COLOR,0,ee))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),re=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),F!==null&&F.dispose(),en.dispose(),Ct.dispose(),wt.dispose(),G.dispose(),W.dispose(),_t.dispose(),bt.dispose(),yt.dispose(),on.dispose(),sn.dispose(),xt.dispose(),ln.dispose(),ln.removeEventListener(`sessionstart`,gn),ln.removeEventListener(`sessionend`,_n),vn.stop()};function un(e){e.preventDefault(),oe(`WebGLRenderer: Context Lost.`),ne=!0}function dn(){oe(`WebGLRenderer: Context Restored.`),ne=!1;let e=ht.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;cn(),ht.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function fn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=W.get(e).programs;t!==void 0&&(t.forEach(function(e){xt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&xt.releaseShaderCache(e)})(e),W.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=rr(e,t,n,r,i);U.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=yt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;on.setup(i,r,s,n,c);let h,g=nn;if(c!==null&&(h=vt.get(c),(g=rn).setIndex(h)),i.isMesh)r.wireframe===!0?(U.setLineWidth(r.wireframeLinewidth*lt()),g.setMode(H.LINES)):g.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),U.setLineWidth(e*lt()),i.isLineSegments?g.setMode(H.LINES):i.isLineLoop?g.setMode(H.LINE_LOOP):g.setMode(H.LINE_STRIP)}else i.isPoints?g.setMode(H.POINTS):i.isSprite&&g.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?vt.get(c).bytesPerElement:1,o=W.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mn(e,t,n,r){re!==null&&e.isNodeMaterial&&re.setObject(r,e),tt===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),re!==null&&re.renderStart(e,t,n),M=wt.get(n),M.init(t),P.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),re!==null&&re.updateLights(M.state.lightsArray),rt=this.localClippingEnabled,(tt=Tt.init(this.clippingPlanes,rt))===!0&&Tt.setGlobalState(this.clippingPlanes,t),re!==null&&Et.render(M.state.shadowsArray,n,t);let r=/* @__PURE__ */ new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),M=P.pop(),re!==null&&re.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=W.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function gn(){vn.stop()}function _n(){vn.start()}let vn=new il;vn.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&vn.setContext(self),this.setAnimationLoop=function(e){hn=e,ln.setAnimationLoop(e),e===null?vn.stop():vn.start()},ln.addEventListener(`sessionstart`,gn),ln.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;re!==null&&re.renderStart(e,t);let n=ln.enabled===!0&&ln.isPresenting===!0,r=F!==null&&(fe===null||n)&&F.begin(I,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ln.enabled===!0&&ln.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ln.cameraAutoUpdate===!0&&ln.updateCamera(t),t=ln.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,fe),M=wt.get(e,P.length),M.init(t),M.state.textureUnits=G.getTextureUnits(),P.push(M),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(it,te,t.reversedDepth),rt=this.localClippingEnabled,tt=Tt.init(this.clippingPlanes,rt),j=Ct.get(e,N.length),j.init(),N.push(j),this.info.render.frame++,ln.enabled===!0&&ln.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&yn(e,t,-1/0,I.sortObjects)}yn(e,t,0,I.sortObjects),j.finish(),re!==null&&re.updateLights(M.state.lightsArray),I.sortObjects===!0&&j.sort(Se,Ce),(ct=ln.enabled===!1||ln.isPresenting===!1||ln.hasDepthSensing()===!1)&&en.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&Tt.beginShadows();let i=M.state.shadowsArray;if(Et.render(i,e,t),tt===!0&&Tt.endShadows(),(r&&F.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xn(n,r,e,i[t]);ct&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bn(j,e,n,n.viewport)}}else r.length>0&&xn(n,r,e,t),ct&&en.render(e),bn(j,e,t)}fe!==null&&de===0&&(G.updateMultisampleRenderTarget(fe),G.updateRenderTargetMipmap(fe)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),on.resetDefaultState(),pe=-1,me=null,P.pop(),P.length>0?(M=P[P.length-1],G.setTextureUnits(M.state.textureUnits),tt===!0&&Tt.setGlobalState(I.clippingPlanes,M.state.camera)):M=null,N.pop(),j=N.length>0?N[N.length-1]:null,re!==null&&re.renderEnd()};function yn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=bt.update(e),a=e.material;a.visible&&j.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=bt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,ot.z,s,t)}}else a.visible&&j.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yn(i[e],t,n,r)}function bn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),tt===!0&&Tt.setGlobalState(I.clippingPlanes,n),r&&U.viewport(he.copy(r)),i.length>0&&Sn(i,t,n),a.length>0&&Sn(a,t,n),o.length>0&&Sn(o,t,n),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function xn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new mt(1,1,{generateMipmaps:!0,type:e?f:c,minFilter:s,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let l=I.getRenderTarget(),u=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(_e),(ve=I.getClearAlpha())<1&&I.setClearColor(0xffffff,.5),I.clear(),ct&&en.render(n);let p=I.toneMapping;I.toneMapping=0;let m=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),tt===!0&&Tt.setGlobalState(I.clippingPlanes,r),Sn(e,n,r),G.updateMultisampleRenderTarget(a),G.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(G.updateMultisampleRenderTarget(a),G.updateRenderTargetMipmap(a))}I.setRenderTarget(l,u,d),I.setClearColor(_e,ve),m!==void 0&&(r.viewport=m),I.toneMapping=p}function Sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cn(o,t,n,s,l,c)}}function Cn(e,t,n,r,i,a){re!==null&&i.isNodeMaterial&&re.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=st);let r=W.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=xt.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=xt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=/* @__PURE__ */ new Map,r.programs=l,r.programVariants=/* @__PURE__ */ new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return nr(e,s),d}else s.uniforms=xt.getUniforms(e),re!==null&&e.isNodeMaterial&&re.build(e,n,s),e.onBeforeCompile(s,I),d=xt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),nr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function er(e,t,n,r,i){let a=W.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function tr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=xf.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nr(e,t){let n=W.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rr(e,t,n,r,i){t.isScene!==!0&&(t=st),G.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=fe===null?I.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:nt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=_t.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(h=I.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=W.get(r),y=M.state.lights;if(tt===!0&&(rt===!0||e!==me)){let t=e===me&&r.id===pe;Tt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Tt.numPlanes||v.numIntersection!==Tt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wn(M.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?er(r,t,i,s,h):En(r,t,i),re&&r.isNodeMaterial&&re.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(U.useProgram(S.program)&&(T=w=C=!0),r.id!==pe&&(pe=r.id,w=!0),C||me!==e){U.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(H,`projectionMatrix`,e.projectionMatrix),E.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(H,at.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&E.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(H,`sunShadowMap`,y.state.sunShadowMap,G),y.state.directionalShadowMap.length>0&&E.setValue(H,`directionalShadowMap`,y.state.directionalShadowMap,G),y.state.spotShadowMap.length>0&&E.setValue(H,`spotShadowMap`,y.state.spotShadowMap,G),y.state.pointShadowMap.length>0&&E.setValue(H,`pointShadowMap`,y.state.pointShadowMap,G)),i.isSkinnedMesh){E.setOptional(H,i,`bindMatrix`),E.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(H,`boneTexture`,e.boneTexture,G))}i.isBatchedMesh&&(E.setOptional(H,i,`batchingTexture`),E.setValue(H,`batchingTexture`,i._matricesTexture,G),E.setOptional(H,i,`batchingIdTexture`),E.setValue(H,`batchingIdTexture`,i._indirectTexture,G),E.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(H,`batchingColorTexture`,i._colorsTexture,G));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&tn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=Tm()),w){if(E.setValue(H,`toneMappingExposure`,I.toneMappingExposure),v.needsLights&&ir(D,T),a&&r.fog===!0&&St.refreshFogUniforms(D,a),St.refreshMaterialUniforms(D,r,xe,be,M.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=k,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution,D.probesIntensity.value=e.intensity}xf.upload(H,tr(v),D,G)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(xf.upload(H,tr(v),D,G),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(H,`center`,i.center),E.setValue(H,`modelViewMatrix`,i.modelViewMatrix),E.setValue(H,`normalMatrix`,i.normalMatrix),E.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,S),sn.bind(n,S)}}return S}function ir(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=W.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),W.get(e.texture).__webglTexture=t,W.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=W.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=W.get(e);if(o.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),z.copy(e.scissor),ge=e.scissorTest,U.viewport(he),U.scissor(z),U.setScissorTest(ge),pe=-1;return}if(o.__webglFramebuffer===void 0)G.setupRenderTarget(e);else if(o.__hasExternalTextures)G.rebindTextures(e,W.get(e.texture).__webglTexture,W.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&W.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);G.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=W.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&G.useMultisampledRTT(e)===!1?W.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),z.copy(e.scissor),ge=e.scissorTest}else he.copy(we).multiplyScalar(xe).round(),z.copy(Te).multiplyScalar(xe).round(),ge=V;if(n!==0&&(r=ae),U.bindFramebuffer(H.FRAMEBUFFER,r)&&U.drawBuffers(e,r),U.viewport(he),U.scissor(z),U.setScissorTest(ge),i){let r=W.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=W.get(e.textures[t]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=W.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}pe=-1};function ar(e){let t=W.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=U.getBoundFramebuffer(H.READ_FRAMEBUFFER);U.bindFramebuffer(H.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=ar(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{U.bindFramebuffer(H.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=U.getBoundFramebuffer(H.READ_FRAMEBUFFER);U.bindFramebuffer(H.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let f=ar(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,p),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),U.bindFramebuffer(H.READ_FRAMEBUFFER,o);let m=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await le(H,m,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,p),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(p),H.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;G.setTexture2D(e,0),U.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,n,0,0,o,s,i,a),U.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(G.setTexture3D(t,0),v=H.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(G.setTexture2DArray(t,0),v=H.TEXTURE_2D_ARRAY):(G.setTexture2D(t,0),v=H.TEXTURE_2D),U.activeTexture(H.TEXTURE0),U.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,t.flipY),U.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),U.pixelStorei(H.UNPACK_ALIGNMENT,t.unpackAlignment);let y=U.getParameter(H.UNPACK_ROW_LENGTH),b=U.getParameter(H.UNPACK_IMAGE_HEIGHT),x=U.getParameter(H.UNPACK_SKIP_PIXELS),S=U.getParameter(H.UNPACK_SKIP_ROWS),C=U.getParameter(H.UNPACK_SKIP_IMAGES);U.pixelStorei(H.UNPACK_ROW_LENGTH,h.width),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,h.height),U.pixelStorei(H.UNPACK_SKIP_PIXELS,l),U.pixelStorei(H.UNPACK_SKIP_ROWS,u),U.pixelStorei(H.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=W.get(e),r=W.get(t),h=W.get(n.__renderTarget),g=W.get(r.__renderTarget);U.bindFramebuffer(H.READ_FRAMEBUFFER,h.__webglFramebuffer),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,W.get(e).__webglTexture,i,d+n),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,W.get(t).__webglTexture,a,m+n)),H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.DEPTH_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||W.has(e)){let n=W.get(e),r=W.get(t);U.bindFramebuffer(H.READ_FRAMEBUFFER,se),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,n.__webglTexture,i),T?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,r.__webglTexture,a),i===0?T?H.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):H.copyTexSubImage2D(v,a,f,p,l,u,o,s):H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.COLOR_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?H.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h);U.pixelStorei(H.UNPACK_ROW_LENGTH,y),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,b),U.pixelStorei(H.UNPACK_SKIP_PIXELS,x),U.pixelStorei(H.UNPACK_SKIP_ROWS,S),U.pixelStorei(H.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&H.generateMipmap(v),U.unbindTexture()},this.initRenderTarget=function(e){W.get(e).__webglFramebuffer===void 0&&G.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?G.setTextureCube(e,0):e.isData3DTexture?G.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?G.setTexture2DArray(e,0):G.setTexture2D(e,0),U.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,U.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return te}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};let eh=e=>`/pics/${e}`;const th=e=>{eh=e},nh=e=>eh(e),rh=/* @__PURE__ */ new Map,ih=/* @__PURE__ */ new Map;function ah(e){let t=nh(e),n=rh.get(t);return n||(n=new Promise((n,r)=>{let i=new Image;i.decoding=`async`,i.onload=()=>{ih.set(t,i),i.decode().then(()=>n(i),()=>n(i))},i.onerror=()=>{rh.delete(t),r(/* @__PURE__ */ Error(`no picture ${e}`))},i.src=t}),rh.set(t,n)),n}const oh=/* @__PURE__ */ new WeakMap,sh=new Se;function ch(e,t,n=Math.floor(Math.log2(Math.max(e,t)))+1){let r=new ho(null,e,t);return r.mipmaps=Array.from({length:n},()=>({data:/* @__PURE__ */ new Uint8Array,width:e,height:t})),r.minFilter=s,r.magFilter=o,r.source.dataReady=!1,r.needsUpdate=!0,r.onUpdate=()=>{r.mipmaps=[]},r}function lh(e,t,n,r){let i={to:t,pieces:[...n],row:0,mips:!n.some(e=>e.level),done:r},a=oh.get(e);if(!a){let t=[i];for(;t.length;)uh(e,t);return()=>{}}return a.push(i),()=>{let e=a.indexOf(i);e>=0&&a.splice(e,1)}}function uh(e,t){let n=t[0],{to:r}=n,i=n.pieces[0],a=i.width*4,o=Math.min(i.height-n.row,Math.max(1,Math.floor(65536/a))),s=n.row+o>=i.height,c=r.generateMipmaps;return e.initTexture(r),r.generateMipmaps=n.mips&&s&&n.pieces.length===1,e.copyTextureToTexture(new ho(typeof i.data==`function`?i.data(n.row,o):i.data.subarray(n.row*a,(n.row+o)*a),i.width,o),r,null,sh.set(i.x??0,(i.y??0)+n.row),0,i.level??0),r.generateMipmaps=c,n.row+=o,s&&(n.row=0,n.pieces.shift()),n.pieces.length||(t.shift(),n.done?.()),o*a}const dh={gold:{sun:[.86,-.4,-.32],warm:[1.1,.93,.74],shade:[.55,.54,.8],rim:[1,.82,.55],sky:`#3f74c4`,haze:`#ffd9a0`,cast:[.1,.05,.18],twin:0},blue:{sun:[.42,-.86,-.3],warm:[1.02,1,.97],shade:[.46,.5,.82],rim:[1,.96,.86],sky:`#1b2f7a`,haze:`#ff9d6b`,cast:[.03,.05,.2],twin:.45},night:{sun:[.42,-.86,-.3],warm:[1.04,1.02,.97],shade:[.42,.46,.76],rim:[1,.98,.9],sky:`#0b1233`,haze:`#25346e`,cast:[.02,.03,.14],twin:.6},day:{sun:[.5,-.78,-.38],warm:[1.03,1,.95],shade:[.62,.68,.92],rim:[1,1,1],sky:`#1c6fce`,haze:`#d9efff`,cast:[.05,.07,.2],twin:0}},fh=`#141c33`,ph={gloves:1,long:2,sleeveL:4,sleeveR:8,bandL:16,bandR:32,tapeL:64,tapeR:128,elbowL:256,elbowR:512,towel:1024,visor:2048,black:4096,card:8192,braceL:16384,braceR:32768,captain:65536},mh=(e,t,n,r)=>({up:e,at:[t,n,r]}),hh={hips:mh(null,0,.87,0),spine:mh(`hips`,0,.97,-.005),chest:mh(`spine`,0,1.13,-.01),neck:mh(`chest`,0,1.335,-.012),head:mh(`neck`,0,1.4,.004),collarL:mh(`chest`,.035,1.3,0),armL:mh(`collarL`,.172,1.285,-.008),foreL:mh(`armL`,.367,1.121,-.008),handL:mh(`foreL`,.547,.97,-.008),collarR:mh(`chest`,-.035,1.3,0),armR:mh(`collarR`,-.172,1.285,-.008),foreR:mh(`armR`,-.367,1.121,-.008),handR:mh(`foreR`,-.547,.97,-.008),thighL:mh(`hips`,.092,.835,0),shinL:mh(`thighL`,.098,.46,.012),footL:mh(`shinL`,.1,.085,-.012),toeL:mh(`footL`,.1,.025,.105),thighR:mh(`hips`,-.092,.835,0),shinR:mh(`thighR`,-.098,.46,.012),footR:mh(`shinR`,-.1,.085,-.012),toeR:mh(`footR`,-.1,.025,.105)},gh=Object.keys(hh),q=(...e)=>e.map(e=>({cut:!1,p:e})),_h=(...e)=>e.map(e=>({cut:!0,p:e})),vh=.52,J=.8,yh=.335,bh=.2,xh=.075,Sh=(e,t,n,r)=>[[e,t],[n,t],[n,r],[e,r]];function Ch(e,t,n,r,i){let[a,o,s,c]=typeof i==`number`?[i,i,i,i]:i,l=[],u=(e,t,n,r,i)=>{n?l.push([e+r[0]*n,t+r[1]*n],[e+i[0]*n,t+i[1]*n]):l.push([e,t])};return u(e,t,a,[0,1],[1,0]),u(n,t,o,[-1,0],[0,1]),u(n,r,s,[0,-1],[-1,0]),u(e,r,c,[1,0],[0,-1]),l}const wh=e=>e.map(e=>({cut:e.cut,p:e.p.map(([e,t])=>[-e,-t])})),Th=e=>e.map(([e,t])=>[-e,t]),Eh=[...q([[vh,.33],[vh,.6000000000000001],[.32,J],[-.32,J],[-.52,.6000000000000001],[-.52,-.6000000000000001],[-.32,-.8],[.32,-.8],[vh,-.6000000000000001],[vh,-.03],[.32,.17],[-.185,.17],[-.185,.425],[-.11,.5],[.11,.5],[.185,.425],[.185,.33]]),..._h(Ch(-.185,-.5,.185,-.12,xh))],eg=[[vh,.15],[.4,0],[vh,-.15]],tg=e=>[...q(Ch(-e,-.8,e,J,bh)),..._h(Ch(-e+yh,-.5,e-yh,.5,xh))],ng=e=>[[vh,e],[vh,.6000000000000001],[.32,J],[-.32,J],[-.52,.6000000000000001]],rg=e=>[[-.185,.425],[-.11,.5],[.11,.5],[.185,.425],[.185,e]],ig=e=>e.map(([e,t])=>[e,-t]),ag=[...q([[-.52,-.8],[-.52,J],[.32,J],[vh,.6000000000000001],[vh,.07],[.32,-.13],[-.185,-.13],[-.185,-.8]]),..._h(Ch(-.185,.16,.185,.5,[0,xh,xh,0]))],og=[tg(vh),q([[-.145,J],[.195,J],[.195,-.8],[-.145,-.8]],[[-.1,J],[-.1,.46],[-.4,.33000000000000007],[-.4,.6000000000000001]],Sh(-.42,-.8,.47,-.53)),q([[-.52,.26],[-.52,.6000000000000001],[-.32,J],[.32,J],[vh,.6000000000000001],[vh,.13],[.45,.02],[-.04,-.5],[vh,-.5],[vh,-.8],[-.52,-.8],[-.52,-.43],[.185,.19],[.185,.425],[.11,.5],[-.11,.5],[-.185,.425],[-.185,.26]]),q([[-.52,.33],[-.52,.6000000000000001],[-.32,J],[.32,J],[vh,.6000000000000001],...eg,[vh,-.6000000000000001],[.32,-.8],[-.32,-.8],[-.52,-.6000000000000001],[-.52,-.33],[-.185,-.33],[-.185,-.425],[-.11,-.5],[.11,-.5],[.185,-.425],[.185,-.22499999999999998],[.11,-.15],[-.16,-.15],[-.16,.15],[.11,.15],[.185,.22499999999999998],[.185,.425],[.11,.5],[-.11,.5],[-.185,.425],[-.185,.33]]),[...q([[0,J],[.4,J],[.4,-.15],[.57,-.15],[.57,-.45],[.4,-.45],[.4,-.8],[.065,-.8],[.065,-.45],[-.57,-.45],[-.57,-.17]]),..._h([[.065,.33],[.065,-.15],[-.205,-.15]])],q([[-.52,J],[.47000000000000003,J],[.47000000000000003,.5],[-.185,.5],[-.185,.2],[.32,.2],[vh,0],[vh,-.6000000000000001],[.32,-.8],[-.32,-.8],[-.52,-.6000000000000001],[-.52,-.34],[-.185,-.34],[-.185,-.425],[-.11,-.5],[.11,-.5],[.185,-.425],[.185,-.175],[.11,-.1],[-.52,-.1]]),Eh,q([[-.52,J],[vh,J],[vh,.45],[.09,-.8],[-.28,-.8],[.13,.5],[-.25,.5],[-.25,.35],[-.52,.35]]),[...q([[-.52,.6000000000000001],[-.32,J],[.32,J],[vh,.6000000000000001],...eg,[vh,-.6000000000000001],[.32,-.8],[-.32,-.8],[-.52,-.6000000000000001],[-.52,-.15],[-.4,0],[-.52,.15]]),..._h(Ch(-.185,.15,.185,.5,xh),Ch(-.185,-.5,.185,-.15,xh))],wh(Eh)],sg={A:[...q([[-.52,-.8],[-.52,.42000000000000004],[-.18,J],[.18,J],[vh,.42000000000000004],[vh,-.8],[.185,-.8],[.185,-.36],[-.185,-.36],[-.185,-.8]]),..._h([[-.185,-.07],[-.185,.33],[-.185+.13,.5],[.185-.13,.5],[.185,.33],[.185,-.07]])],B:[...q([[-.52,-.8],[-.52,J],[.32,J],[vh,.6000000000000001],...eg,[vh,-.6000000000000001],[.32,-.8]]),..._h(Ch(-.185,.15,.185,.5,[0,xh,xh,0]),Ch(-.185,-.5,.185,-.15,[0,xh,xh,0]))],C:q([...ng(.3),...ig(ng(.3)).slice().reverse(),...ig(rg(.3)).slice().reverse(),...rg(.3)]),D:[...q(Ch(-.52,-.8,vh,J,[0,bh,bh,0])),..._h(Ch(-.185,-.5,.185,.5,[0,xh,xh,0]))],E:q(Sh(-.52,-.8,-.185,J),Sh(-.52,.5,.5,J),Sh(-.52,-.15,.34,.15),Sh(-.52,-.8,.5,-.5)),F:q(Sh(-.52,-.8,-.185,J),Sh(-.52,.5,.5,J),Sh(-.52,-.17,.34,.13)),G:q([...ng(.32),[-.52,-.6000000000000001],[-.32,-.8],[.32,-.8],[vh,-.6000000000000001],[vh,.09],[0,.09],[0,-.19],[.185,-.19],[.185,-.425],[.11,-.5],[-.11,-.5],[-.185,-.425],...rg(.32)]),H:q(Sh(-.52,-.8,-.185,J),Sh(.185,-.8,vh,J),Sh(-.52,-.15,vh,.15)),I:q(Sh(-.1675,-.8,yh/2,J),Sh(-.36,.53,.36,J),Sh(-.36,-.8,.36,-.53)),J:q([[.185,J],[vh,J],[vh,-.6000000000000001],[.32,-.8],[-.32,-.8],[-.52,-.6000000000000001],[-.52,-.2],[-.185,-.2],[-.185,-.425],[-.11,-.5],[.11,-.5],[.185,-.425]]),K:q(Sh(-.52,-.8,-.185,J),[[-.21,.12],[.15,J],[.55,J],[-.21,-.36]],[[.115,.2],[.58,-.8],[.18,-.8],[-.13,-.16]]),L:q(Sh(-.52+.04,-.8,-.14500000000000002,J),Sh(-.52+.04,-.8,vh,-.5)),M:q([[-.66,-.8],[-.66,J],[-.37,J],[0,.17],[.37,J],[.66,J],[.66,-.8],[.345,-.8],[.345,.27],[0,-.33],[-.345,.27],[-.345,-.8]]),N:q([[-.55,-.8],[-.55,J],[-.19,J],[.235,-.15],[.235,J],[.55,J],[.55,-.8],[.19,-.8],[-.235,.15],[-.235,-.8]]),O:tg(.54),P:ag,Q:[...tg(.54),...q([[-.03,-.35],[.2,-.14],[.66,-.64],[.43,-.85]])],R:[...ag,...q([[-.06,-.05],[.31,-.05],[.55,-.8],[.18,-.8]])],S:q([[vh,.33],[vh,.6000000000000001],[.32,J],[-.32,J],[-.52,.6000000000000001],[-.52,.05000000000000002],[-.32,-.15],[.11,-.15],[.185,-.22499999999999998],[.185,-.425],[.11,-.5],[-.11,-.5],[-.185,-.425],[-.185,-.33],[-.52,-.33],[-.52,-.6000000000000001],[-.32,-.8],[.32,-.8],[vh,-.6000000000000001],[vh,-.05000000000000002],[.32,.15],[-.11,.15],[-.185,.22499999999999998],[-.185,.425],[-.11,.5],[.11,.5],[.185,.425],[.185,.33]]),T:q(Sh(-.55,.5,.55,J),Sh(-.1675,-.8,yh/2,J)),U:q([[-.52,J],[-.52,-.6000000000000001],[-.32,-.8],[.32,-.8],[vh,-.6000000000000001],[vh,J],[.185,J],[.185,-.425],[.11,-.5],[-.11,-.5],[-.185,-.425],[-.185,J]]),V:q([[-.52-.06,J],[-.215,J],[0,-.3],[.215,J],[.5800000000000001,J],[.2,-.8],[-.2,-.8]]),W:q([[-.72,J],[-.4,J],[-.31,-.24],[-.14,.42],[.14,.42],[.31,-.24],[.4,J],[.72,J],[.49,-.8],[.17,-.8],[0,-.16],[-.17,-.8],[-.49,-.8]]),X:q([[-.52-.05,J],[-.17,J],[.5700000000000001,-.8],[.17,-.8]],[[.5700000000000001,J],[.17,J],[-.52-.05,-.8],[-.17,-.8]]),Y:q([[-.52-.06,J],[-.2,J],[0,.23],[.2,J],[.5800000000000001,J],[yh/2,-.12],[yh/2,-.8],[-.1675,-.8],[-.1675,-.12]]),Z:q([[-.52,J],[vh,J],[vh,.42],[-.05,-.5],[vh,-.5],[vh,-.8],[-.52,-.8],[-.52,-.42],[.05,.5],[-.52,.5]])},cg=(e,t,n=0,r=0)=>{let i=Math.cos(t),a=Math.sin(t);return e.map(([e,t])=>[e*i-t*a+n,e*a+t*i+r])},lg=(e,t,n,r=0,i=360,a=28,o=n)=>Array.from({length:a+ +(i-r<360)},(s,c)=>{let l=(r+(i-r)*c/a)*Math.PI/180;return[e+n*Math.cos(l),t+o*Math.sin(l)]});function Y(e,t,...n){let r=[[e,t]],i=e,a=t;for(let e of n)if(e.length===2)r.push([e[0],e[1]]),[i,a]=e;else{for(let t=1;t<=9;t++){let n=t/9,o=1-n,s=o*o*o,c=3*o*o*n,l=3*o*n*n,u=n*n*n;r.push([s*i+c*e[0]+l*e[2]+u*e[4],s*a+c*e[1]+l*e[3]+u*e[5]])}i=e[4],a=e[5]}return r}const ug=(e,t,n,r=90,i=0,a=0)=>Array.from({length:2*e},(o,s)=>{let c=(r+180*s/e)*Math.PI/180,l=s%2?n:t;return[i+l*Math.cos(c),a+l*Math.sin(c)]}),dg=(e,t,n,r,i)=>cg(Y(0,-n,[r,-n*.45,r*.9,n*.35,0,n],[-r*.9,n*.35,-r,-n*.45,0,-n]).slice(0,-1),i*Math.PI/180,e,t),fg=(...e)=>e.flatMap(e=>[e,Th(e)]);function pg(e,t){let n=[],r=[];return e.forEach(([i,a],o)=>{let[s,c]=e[Math.max(0,o-1)],[l,u]=e[Math.min(e.length-1,o+1)],d=Math.hypot(l-s,u-c)||1,f=o/(e.length-1)*(t.length-1),p=Math.min(t.length-2,Math.floor(f)),m=t[p]+(t[p+1]-t[p])*(f-p);n.push([i-(u-c)/d*m,a+(l-s)/d*m]),r.push([i+(u-c)/d*m,a-(l-s)/d*m])}),[...n,...r.reverse()]}const mg={paw:q(Y(0,.03,[.24,.05,.32,-.14,.45,-.3],[.58,-.48,.45,-.76,.21,-.71],[.09,-.68,-.09,-.68,-.21,-.71],[-.45,-.76,-.58,-.48,-.45,-.3],[-.32,-.14,-.24,.05,0,.03]),...fg(cg(lg(0,0,.145,0,360,22,.215),-.1,.22,.36),cg(lg(0,0,.125,0,360,22,.19),-.42,.58,.06),cg([[-.055,0],[0,.2],[.055,0]],-.1,.25,.64),cg([[-.05,0],[0,.18],[.05,0]],-.42,.685,.27))),wing:[...q(Y(.86,-.1,[.8,.28,.56,.5,.24,.54],[-.2,.6,-.6,.62,-.88,.78],[-.76,.5,-.6,.38,-.4,.3],[-.56,.3,-.68,.3,-.8,.34],[-.66,.12,-.46,.04,-.26,0],[-.4,-.03,-.5,-.03,-.6,0],[-.44,-.2,-.24,-.28,-.02,-.3],[-.14,-.35,-.22,-.37,-.32,-.36],[-.1,-.56,.24,-.62,.5,-.5],[.7,-.42,.84,-.28,.86,-.1])),..._h(pg(Y(.62,.12,[.4,.3,.1,.34,-.2,.36]),[.012,.034,.004]),pg(Y(.64,-.06,[.42,.08,.2,.1,-.04,.08]),[.012,.032,.004]),pg(Y(.62,-.24,[.46,-.16,.32,-.14,.14,-.17]),[.01,.028,.004]))],claw:q(...[[-.6,.02,.62,.15],[-.22,.06,.82,.19],[.17,.03,.8,.19],[.55,-.04,.6,.15]].map(([e,t,n,r])=>cg(Y(-.1,n,[r*1.3,n*.5,r*1.5,-n*.35,-.08,-n],[0,-n*.3,-.02,n*.35,-.1,n]).slice(0,-1),-.3,e,t))),sword:[...q([[-.105,-.3],[-.105,.68],[0,.94],[.105,.68],[.105,-.3]],Y(-.4,-.2,[-.36,-.36,-.2,-.36,0,-.36],[.2,-.36,.36,-.36,.4,-.2],[.44,-.4,.28,-.5,0,-.5],[-.28,-.5,-.44,-.4,-.4,-.2]),Sh(-.065,-.78,.065,-.4),lg(0,-.82,.115,0,360,18)),..._h([[-.022,-.26],[.022,-.26],[.012,.62],[-.012,.62]])].map(e=>({...e,p:cg(e.p,-.72).map(([e,t])=>[e*1.16-.02,t*1.16])})),helm:[...q(Y(0,.6,[.4,.6,.56,.3,.55,-.06],[.55,-.4,.5,-.62,.36,-.84],[.22,-.66,.15,-.44,.13,-.16],[.1,-.08],[.07,-.36],[0,-.44],[-.07,-.36],[-.1,-.08],[-.13,-.16],[-.15,-.44,-.22,-.66,-.36,-.84],[-.5,-.62,-.55,-.4,-.55,-.06],[-.56,.3,-.4,.6,0,.6]),Y(-.5,.44,[-.5,.74,-.24,.9,0,.9],[.24,.9,.5,.74,.5,.44],[.38,.6,.2,.69,0,.69],[-.2,.69,-.38,.6,-.5,.44])),..._h(...fg(Y(.13,.03,[.2,.15,.34,.16,.44,.08],[.4,-.06,.24,-.08,.13,.03])))],feather:[...q(Y(.62,.84,[.06,.74,-.42,.34,-.44,-.3],[-.2,-.46,.56,-.1,.62,.84]),pg([[-.2,-.16],[-.42,-.5],[-.62,-.86]],[.05,.035])),..._h(pg(Y(.44,.62,[.14,.4,-.14,.04,-.34,-.34]),[.004,.026,.026]),[[.62,.22],[.1,0],[.5,.1]],[[.44,-.2],[-.04,-.14],[.42,-.1]],[[-.46,.06],[-.12,.08],[-.42,.17]],[[-.24,.44],[.1,.34],[-.18,.53]])],horse:[...q([[.14,-.82],[0,-.46],[.04,-.3],[.2,-.22],[.36,-.28],[.5,-.44],[.64,-.46],[.78,-.32],[.8,-.18],[.66,.06],[.46,.34],[.36,.52],[.36,.86],[.18,.66],[-.02,.84],[-.06,.62],[-.3,.68],[-.26,.44],[-.5,.42],[-.4,.2],[-.64,.1],[-.5,-.1],[-.74,-.24],[-.58,-.4],[-.78,-.6],[-.62,-.68],[-.72,-.82]]),..._h([[.24,.3],[.42,.25],[.34,.19],[.27,.21]],[[.62,-.2],[.71,-.17],[.69,-.26]],pg(Y(-.02,.5,[-.2,.2,-.32,-.2,-.34,-.66]),[.004,.03,.03,.02]))],hat:[...q(Y(-.9,.14,[-.72,-.24,-.4,-.4,0,-.4],[.4,-.4,.72,-.24,.9,.14],[.7,-.04,.54,-.1,.4,-.12],[-.4,-.12],[-.54,-.1,-.7,-.04,-.9,.14]),Y(-.43,-.16,[-.4,.2,-.36,.56,-.2,.58],[-.1,.59,-.08,.46,0,.46],[.08,.46,.1,.59,.2,.58],[.36,.56,.4,.2,.43,-.16])),..._h([[-.5,-.09],[.5,-.09],[.5,.01],[-.5,.01]]),...q([[-.43,-.075],[.43,-.075],[.42,-.005],[-.42,-.005]].map(([e,t])=>[e*.99,t*.55-.018]))],sting:[...q(Y(0,-.92,[.12,-.62,.32,-.42,.3,-.14],[.28,0,.14,.06,0,.06],[-.14,.06,-.28,0,-.3,-.14],[-.32,-.42,-.12,-.62,0,-.92]),lg(0,.24,.21,0,360,24,.17),lg(0,.53,.17,0,360,22,.14),...fg(Y(.18,.24,[.4,.6,.78,.7,.88,.56],[.92,.36,.56,.16,.18,.18]),Y(.2,.12,[.48,.16,.76,.06,.74,-.08],[.68,-.22,.4,-.08,.2,.06]),pg(Y(.08,.62,[.12,.76,.22,.86,.34,.84]),[.03,.022,.034]))),..._h(...[-.08,-.29,-.49].map(e=>Y(-.4,e+.02,[-.2,e-.07,.2,e-.07,.4,e+.02],[.4,e-.06],[.2,e-.16,-.2,e-.16,-.4,e-.06])),Sh(-.3,.385,.3,.415),Sh(-.3,.058,.3,.085))],shield:[...q(Y(-.68,.62,[-.4,.62,-.2,.7,0,.84],[.2,.7,.4,.62,.68,.62],[.72,-.06,.52,-.6,0,-.88],[-.52,-.6,-.72,-.06,-.68,.62])),..._h(Y(-.56,.51,[-.34,.51,-.17,.57,0,.69],[.17,.57,.34,.51,.56,.51],[.58,-.02,.42,-.49,0,-.73],[-.42,-.49,-.58,-.02,-.56,.51])),...q([[-.47,.42],[-.46,.08],[0,.32],[.46,.08],[.47,.42],[0,.58]],[[-.44,-.04],[-.33,-.36],[0,-.16],[.33,-.36],[.44,-.04],[0,.19]],[[-.24,-.43],[0,-.29],[.24,-.43],[0,-.62]])],crown:[...q([[-.66,-.38],[-.84,.32],[-.42,.04],[0,.6],[.42,.04],[.84,.32],[.66,-.38]],Sh(-.66,-.66,.66,-.46),lg(0,.68,.11,0,360,16),...fg(lg(.84,.4,.09,0,360,16))),..._h([[0,.12],[.12,-.12],[0,-.3],[-.12,-.12]],...fg(lg(.38,-.16,.07,0,360,14)))],spiral:q(Y(-.8,.62,[-.5,.86,.5,.9,.86,.66],[.5,.56,-.3,.42,-.62,.5],[-.74,.54,-.8,.58,-.8,.62]),Y(-.54,.36,[-.2,.36,.4,.46,.7,.5],[.66,.3,.1,.14,-.28,.16],[-.44,.18,-.54,.26,-.54,.36]),Y(-.24,.06,[0,.06,.34,.16,.5,.2],[.52,.02,.2,-.12,-.04,-.12],[-.2,-.12,-.26,-.04,-.24,.06]),Y(-.06,-.22,[.1,-.22,.24,-.16,.34,-.1],[.38,-.26,.2,-.4,.04,-.4],[-.08,-.4,-.1,-.3,-.06,-.22]),Y(.02,-.48,[.1,-.48,.18,-.44,.24,-.38],[.28,-.6,.08,-.72,-.24,-.88],[-.06,-.72,-.04,-.6,.02,-.48])),anchor:[...q(lg(0,.62,.2),Sh(-.085,-.7,.085,.5),Sh(-.42,.2,.42,.34),pg(Y(-.66,-.2,[-.6,-.56,-.32,-.72,0,-.74],[.32,-.72,.6,-.56,.66,-.2]),[.02,.09,.1,.09,.02]),[[-.84,-.3],[-.62,.06],[-.44,-.32]],[[.84,-.3],[.62,.06],[.44,-.32]],[[-.14,-.72],[0,-.92],[.14,-.72]]),..._h(lg(0,.62,.095,0,360,16))],fin:[...q(Y(-.66,-.22,[-.4,.2,-.1,.74,.5,.86],[.3,.52,.32,.08,.6,-.22]),pg(Y(-.88,-.36,[-.66,-.24,-.6,-.24,-.44,-.36],[-.28,-.46,-.16,-.46,0,-.36],[.16,-.24,.28,-.24,.44,-.36],[.6,-.46,.72,-.42,.88,-.32]),[.045,.06,.045]),pg(Y(-.7,-.64,[-.5,-.54,-.42,-.54,-.28,-.64],[-.12,-.74,.04,-.74,.18,-.64],[.34,-.54,.5,-.56,.68,-.62]),[.035,.055,.035])),..._h(pg(Y(.18,.62,[0,.36,-.02,.06,.02,-.2]),[.006,.03,.03]))],wheel:[...q(lg(0,0,.82,0,360,36)),..._h(lg(0,0,.64,0,360,32)),...q(...[0,1,2,3].map(e=>cg([[-.7,-.055],[.7,-.055],[.7,.055],[-.7,.055]],e*Math.PI/4+.2)),lg(0,0,.23,0,360,22)),..._h(lg(0,0,.09,0,360,14))],horns:[...q(Y(0,.3,[.2,.3,.3,.24,.36,.12],[.34,-.2,.2,-.5,.2,-.72],[.14,-.84,-.14,-.84,-.2,-.72],[-.2,-.5,-.34,-.2,-.36,.12],[-.3,.24,-.2,.3,0,.3]),...fg(Y(.2,.36,[.5,.34,.72,.44,.7,.8],[.96,.44,.84,.02,.36,.06]),[[.36,0],[.62,-.08],[.46,-.2],[.33,-.16]])),..._h(...fg([[.28,.02],[.1,-.1],[.24,-.12]],lg(.09,-.66,.045,0,360,12)))],snake:[...q(pg(Y(-.72,-.62,[-.3,-.92,.62,-.84,.6,-.5],[.58,-.16,-.5,-.36,-.5,.02],[-.5,.36,.1,.2,.24,.42]),[.02,.08,.13,.15,.15,.14,.14]),Y(.02,.42,[.06,.72,.34,.86,.56,.72],[.78,.6,.76,.42,.62,.38],[.44,.34,.2,.18,.02,.42]),pg([[.66,.5],[.84,.44]],[.022,.022]),pg([[.82,.45],[.94,.5]],[.02,.012]),pg([[.82,.45],[.92,.36]],[.02,.012])),..._h([[.34,.62],[.52,.6],[.42,.53]],pg([[.36,-.62],[.44,-.44]],[.03,.012]),pg([[-.02,-.42],[.04,-.22]],[.03,.012]),pg([[-.44,0],[-.24,.06]],[.03,.012]))],hammer:[...q(Sh(-.065,-.88,.065,.5),[[-.34,.38],[.24,.38],[.38,.46],[.38,.66],[.24,.74],[-.34,.74]])].flatMap(e=>[{...e,p:cg(e.p,-.72,0,-.02)}]).concat([...q(Sh(-.06,-.88,.06,.56),Y(-.62,.34,[-.4,.62,-.2,.7,0,.7],[.2,.7,.4,.62,.62,.34],[.4,.48,.2,.54,0,.54],[-.2,.54,-.4,.48,-.62,.34]))].map(e=>({...e,p:cg(e.p,.72,0,-.02)}))),antlers:q(...fg(pg(Y(.1,-.62,[.16,-.3,.74,-.2,.72,.3],[.7,.54,.6,.7,.44,.86]),[.1,.075,.07,.05,.012]),pg(Y(.3,-.24,[.2,-.02,.16,.12,.18,.34]),[.06,.045,.01]),pg(Y(.56,0,[.42,.2,.36,.36,.36,.56]),[.055,.045,.01]),pg(Y(.68,.14,[.82,.24,.88,.36,.88,.52]),[.05,.04,.01])),Y(-.22,-.52,[-.12,-.6,.12,-.6,.22,-.52],[.2,-.72,.1,-.86,0,-.88],[-.1,-.86,-.2,-.72,-.22,-.52])),axe:q([[-.06,-.9],[.06,-.9],[.075,.74],[-.075,.74]],Y(.05,.62,[.22,.6,.34,.7,.5,.86],[.7,.56,.7,.14,.5,-.14],[.36,.06,.22,.16,.05,.14]),[[-.05,.56],[-.26,.5],[-.26,.26],[-.05,.2]]).map(e=>({...e,p:cg(e.p,-.42,-.04,-.04)})),arrow:q(Sh(-.05,-.7,.05,.56),[[0,.96],[.25,.46],[.05,.54],[-.05,.54],[-.25,.46]],...fg(...[-.86,-.7,-.54].map(e=>[[.05,e+.06],[.24,e-.06],[.24,e+.1],[.05,e+.22]]))).map(e=>({...e,p:cg(e.p,-.78,0,0)})),anvil:[...q(Y(-.935,.57,[-.684,.593,-.502,.57,-.388,.57],[-.388,.638],[.935,.638],[.935,.296],[.616,.274,.365,.114,.331,-.16],[.433,-.274,.57,-.319,.73,-.342],[.73,-.638],[.251,-.638],[.137,-.502,-.114,-.502,-.228,-.638],[-.684,-.638],[-.684,-.342],[-.502,-.319,-.365,-.251,-.285,-.137],[-.296,.091,-.388,.205,-.547,.251],[-.73,.319,-.866,.41,-.935,.57]))],comet:[...q(Y(.2,.72,[-.18,.62,-.58,.36,-.86,.02],[-.5,.2,-.2,.3,.06,.34]),Y(0,.26,[-.34,.1,-.66,-.2,-.82,-.5],[-.5,-.24,-.16,-.06,.14,0]),Y(.2,-.06,[-.06,-.22,-.3,-.5,-.4,-.78],[-.14,-.5,.22,-.24,.56,-.12]),lg(.4,.33,.43)),..._h(Y(.5,.66,[.7,.58,.76,.3,.64,.12],[.66,.34,.62,.52,.5,.66]))],peak:[...q([[-.88,-.6],[-.26,.7],[-.02,.2],[.2,.5],[.88,-.6]]),..._h([[-.47,.18],[-.36,.02],[-.25,.2],[-.13,0],[-.04,.14],[-.075,.23],[-.13,.15],[-.25,.35],[-.36,.17],[-.42,.29]],[[-.02,.2],[.06,.02],[.36,-.6],[.24,-.6]],[[.06,.31],[.16,.14],[.26,.24],[.36,.1],[.42,.14],[.36,.24],[.26,.38],[.17,.29],[.105,.37]])],wave:[...q(Y(-.88,-.62,[-.62,-.2,-.5,.7,.16,.7],[.56,.7,.8,.42,.76,.02],[.68,.2,.5,.28,.34,.2],[.06,.06,.1,-.26,.34,-.34],[.56,-.42,.76,-.36,.88,-.24],[.88,-.62])),..._h(Y(-.5,-.4,[-.38,.08,-.2,.46,.14,.5],[-.1,.32,-.2,0,-.18,-.28],[-.1,-.44,.1,-.5,.3,-.5],[0,-.54,-.3,-.52,-.5,-.4]))],sun:[...q([...lg(0,-.22,.42,0,180,24)],Sh(-.86,-.46,.86,-.32),Sh(-.58,-.7,.58,-.56)),...q(...[0,30,60,90,120,150,180].map(e=>cg([[.53,-.075],[.9,-.035],[.9,.035],[.53,.075]],e*Math.PI/180,0,e%180?-.22:-.155)))],gear:[...q(lg(0,0,.62),...Array.from({length:9},(e,t)=>cg([[.52,-.17],[.84,-.105],[.84,.105],[.52,.17]],t*2*Math.PI/9+Math.PI/2))),..._h(lg(0,0,.4)),...q(ug(3,.44,.13,90)),..._h(lg(0,0,.1,0,360,14))],lantern:[...q(lg(0,.6,.23)),..._h(lg(0,.6,.135)),...q([[-.17,.52],[.17,.52],[.42,.29],[.42,.22],[-.42,.22],[-.42,.29]],[[-.34,.24],[.34,.24],[.4,-.5],[-.4,-.5]],[[-.5,-.5],[.5,-.5],[.54,-.78],[-.54,-.78]]),..._h([[-.225,.13],[.225,.13],[.27,-.4],[-.27,-.4]]),...q(Y(0,.08,[.03,-.06,.18,-.12,.15,-.27],[.12,-.39,-.12,-.39,-.15,-.27],[-.16,-.17,-.05,-.12,0,.08]))],wheat:q([[-.045,-.84],[.045,-.84],[.045,.4],[-.045,.4]],dg(0,.63,.23,.13,0),...fg(...[.42,.17,-.08,-.33].map((e,t)=>dg(.21+t*.012,e,.23,.13,-34)))),key:[...q(lg(0,.46,.38),Sh(-.095,-.8,.095,.2),Sh(.05,-.78,.36,-.6),Sh(.05,-.5,.29,-.33)),..._h(lg(0,.46,.2))].map(e=>({...e,p:cg(e.p,-.62,.04,.02)})),flame:[...q(Y(-.06,.84,[.02,.5,.5,.3,.54,-.16],[.58,-.56,.3,-.82,0,-.82],[-.32,-.82,-.58,-.56,-.54,-.2],[-.52,.02,-.42,.12,-.36,.3],[-.3,.2,-.24,.12,-.2,.02],[-.06,.24,.04,.5,-.06,.84])),..._h(Y(.06,.08,[.1,-.12,.3,-.2,.28,-.44],[.26,-.6,.14,-.68,0,-.68],[-.16,-.68,-.27,-.58,-.26,-.44],[-.25,-.34,-.2,-.3,-.17,-.2],[-.13,-.26,-.1,-.3,-.07,-.36],[0,-.22,.06,-.12,.06,.08]))],tower:[...q([[-.17,.3],[.17,.3],[.32,-.62],[-.32,-.62]],Sh(-.27,.27,.27,.36),Sh(-.15,.34,.15,.62),[[-.23,.6],[.23,.6],[0,.84]],[[-.62,-.62],[.62,-.62],[.74,-.8],[-.74,-.8]]),..._h(Sh(-.075,.4,.075,.55),[[-.3,.02],[.3,-.12],[.3,-.27],[-.3,-.13]],[[-.34,-.33],[.34,-.48],[.34,-.62],[-.34,-.48]]),...q(...fg([[.25,.53],[.86,.74],[.86,.36],[.25,.44]]))],bell:[...q(lg(0,.7,.12,0,360,16),Y(-.66,-.5,[-.4,-.34,-.44,0,-.4,.22],[-.34,.5,-.18,.62,0,.62],[.18,.62,.34,.5,.4,.22],[.44,0,.4,-.34,.66,-.5]),lg(0,-.62,.17,0,360,18)),..._h(Sh(-.7,-.42,.7,-.345),Y(-.26,.2,[-.22,.38,-.12,.46,-.02,.48],[-.16,.36,-.2,.1,-.2,-.16],[-.27,-.16],[-.28,-.04,-.28,.08,-.26,.2]))],compass:[...q(lg(0,0,.56)),..._h(lg(0,0,.44)),...q(ug(4,.52,.15,45),ug(4,.88,.17)),..._h([[0,.7],[.105,.12],[0,.02]],[[0,-.7],[-.105,-.12],[0,-.02]],[[.7,0],[.12,-.105],[.02,0]],[[-.7,0],[-.12,.105],[-.02,0]])],fox:[...q([[-.68,.84],[-.2,.42],[.2,.42],[.68,.84],[.72,.12],[.88,-.14],[.44,-.42],[.14,-.82],[-.14,-.82],[-.44,-.42],[-.88,-.14],[-.72,.12]]),..._h(...fg([[.57,.58],[.58,.26],[.36,.38]],[[.5,.1],[.15,-.09],[.36,-.12]],[[.72,-.13],[.36,-.2],[.1,-.5],[.13,-.6],[.38,-.36]]))]},hg={disc:q(lg(0,0,.8)),lozenge:q([[0,.86],[.62,0],[0,-.86],[-.62,0]]),star:q(ug(5,.9,.4)),chevron:q([[0,.72],[.74,-.02],[.74,-.62],[0,.1],[-.74,-.62],[-.74,-.02]]),crest:q(Y(-.66,.74,[.66,.74],[.7,.1,.6,-.5,0,-.84],[-.6,-.5,-.7,.1,-.66,.74]).slice(0,-1)),spark:q(ug(4,.92,.3)),ball:[...q(Y(-.86,0,[-.5,.62,.5,.62,.86,0],[.5,-.62,-.5,-.62,-.86,0]).slice(0,-1)),..._h(Sh(-.3,.02,.3,.1),Sh(-.22,-.08,-.14,.2),Sh(-.04,-.08,.04,.2),Sh(.14,-.08,.22,.2))]},gg=Object.keys(mg),_g=Object.keys(hg),vg=[...`0123456789`,...Object.keys(sg),...gg,..._g],yg=[...og,...Object.values(sg),...Object.values(mg),...Object.values(hg)],bg=e=>vg.indexOf(e),xg=e=>{let t=bg(e);return t>=0?[t]:[...e.toUpperCase()].map(bg).filter(e=>e>=0).slice(0,2)},Sg=e=>e in mg,Cg=.25;function wg(e,t){let n=e=>(2*e+1)/128-1,r=e=>((e+1)*128-1)/2,i=Cg*1.1,a=e=>Math.max(0,Math.ceil(r(e-i))),o=e=>Math.min(127,Math.floor(r(e+i))),s=Array.from({length:128},()=>[]);t.fill(i*i);for(let i=0,c=e.length-1;i<e.length;c=i++){let[l,u]=e[c],[d,f]=e[i],p=d-l,m=f-u,h=1/(p*p+m*m||1),g=a(Math.min(l,d)),_=o(Math.max(l,d)),v=a(Math.min(u,f)),y=o(Math.max(u,f));for(let e=v;e<=y;e++){let r=n(e)-u;for(let i=g;i<=_;i++){let a=n(i)-l,o=Math.min(1,Math.max(0,(a*p+r*m)*h)),s=a-p*o,c=r-m*o,u=s*s+c*c,d=e*128+i;u<t[d]&&(t[d]=u)}}for(let e=Math.max(0,Math.ceil(r(Math.min(u,f))));e<128&&n(e)<Math.max(u,f);e++)u>n(e)!=f>n(e)&&s[e].push(l+(n(e)-u)*p/m)}for(let e=0;e<128;e++){let r=s[e].sort((e,t)=>e-t);for(let i=0,a=e*128,o=0;i<128;i++,a++){for(;o<r.length&&r[o]<n(i);)o++;let e=Math.sqrt(t[a]);t[a]=o%2?-e:e}}}function*Tg(){let e=1152,t=new Uint8Array(e*e),n=/* @__PURE__ */ new Float32Array(16384),r=/* @__PURE__ */ new Float32Array(16384);for(let i=0;i<yg.length;i++){n.fill(9);for(let{cut:e,p:t}of yg[i]){wg(t,r);for(let t=0;t<n.length;t++)n[t]=e?Math.max(n[t],-r[t]):Math.min(n[t],r[t])}let a=i%9*128,o=Math.floor(i/9)*128;for(let r=0,i=0;r<128;r++)for(let s=0;s<128;s++,i++)t[(o+r)*e+a+s]=Math.round(255*Math.min(1,Math.max(0,.5-.5/Cg*n[i])));yield}return t}const Eg=`uniform sampler2D signs;
float signAt(vec2 q, float i, float h) { vec2 u = q * 1.6 / h; if (i < 0. || max(abs(u.x), abs(u.y)) > .98) return -.05; return (texture2D(signs, (vec2(mod(i, 9.), floor(i / 9.)) + .5 + .5 * u) / 9.).r - .5) * ${(Cg/.5/1.6).toFixed(5)} * h; }`,e_={y:1.156,h:.186,step:.141},t_={y:1.172,h:.21,step:.159},n_={x:.25,y:1.354,h:.08,step:.06};function r_(e){let t=Math.max(0,Math.min(99,Math.trunc(e))),n=Math.floor(t/10),r=t%10;if(t<10)return[-1,r,0,0];let i=e=>e===1?.84:1,a=(i(n)+i(r))/2;return[n,r,-a/2-(i(r)-i(n))/4,a/2-(i(r)-i(n))/4]}const i_=e=>{let t=parseInt(e.slice(1),16);return[t>>16,t>>8&255,t&255]},a_=e=>`#${e.map(e=>Math.round(Math.min(255,Math.max(0,e))).toString(16).padStart(2,`0`)).join(``)}`,o_=(e,t,n)=>{let r=i_(e),i=i_(t);return a_([0,1,2].map(e=>r[e]+(i[e]-r[e])*n))},s_=e=>{let[t,n,r]=i_(e).map(e=>e/255<=.04045?e/255/12.92:((e/255+.055)/1.055)**2.4);return .2126*t+.7152*n+.0722*r},c_=(e,t)=>{let n=s_(e),r=s_(t);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)},l_=[`#fdd5b1`,`#f6c599`,`#eeb486`,`#dd9e6f`,`#c98a5c`,`#b0744a`,`#93593a`,`#77462f`,`#5f3828`,`#553225`],u_=e=>o_(`#150b0e`,`#3a2326`,Math.min(1,Math.max(0,(s_(e)-.03)/.25)));function d_(e){let t=l_[e],[n,r,i]=i_(t),a=Math.min(1,e/9),o=e=>e.map(e=>Math.round(e)).join(`,`);return{ink:u_(t),line:o_(u_(t),`#7a3534`,.42*(1-a)),red:o([230-112*a,86-52*a,66-36*a]),lip:o([n*.93-8*a,r*(.62+.04*a),i*(.66+.06*a)]),low:o(a<.35?[n*.93-14*a,r*.62,i*.66]:[n+(196-n)*(a-.35)*.62,r*.74+(92-r*.74)*(a-.35)*.6,i*.8+(88-i*.8)*(a-.35)*.6]),wet:o_(`#7c2430`,`#4d1420`,a),deep:1+.5*a}}const f_=e=>o_(l_[e],`#e9b08c`,Math.max(0,e-2)*.045),p_=e=>1+Math.max(0,e-5)*.16,m_=[[`#292a37`,`#1b181e`],[`#352e35`,`#211a1c`],[`#4c342b`,`#2c1d17`],[`#6d4731`,`#3f281a`],[`#926339`,`#5a3b20`],[`#ba8b50`,`#7a5528`],[`#dcb468`,`#966d30`],[`#b5562b`,`#8a401d`],[`#74351f`,`#4f2214`],[`#8b8d97`,`#55565f`],[`#d6d8de`,`#9698a1`]],h_=[[`#170c0a`,`#3a1f15`,`#6e4126`,`#b47a4a`],[`#1c0f08`,`#553219`,`#a06a33`,`#dfa35c`],[`#2a1606`,`#7c4a12`,`#c98a2a`,`#f4c765`],[`#1c1a0c`,`#5a5120`,`#94863b`,`#cfbf6c`],[`#0d201a`,`#2d5c42`,`#5d9c6a`,`#a9d99a`],[`#0c1c38`,`#2b5a98`,`#5f9fd6`,`#b3def5`],[`#161c24`,`#47576a`,`#8496a6`,`#ccd8e0`],[`#22130b`,`#6b452a`,`#ab7b50`,`#e0b98c`]],g_={stripes:1,polo:2,jacket:3,suit:4,band:5,cheer:6,tee:7,hoodie:8,own:9,vest:10,rain:11,letterman:12,gown:13},__=e=>{let t=e.dress??(e.role===`official`?`stripes`:`polo`);return t in g_?t:`polo`},v_=/* @__PURE__ */ new Set([`jacket`,`rain`,`suit`,`band`,`hoodie`,`letterman`,`gown`]),y_=e=>v_.has(__(e)),b_=e=>e.hat??(e.dress===`gown`?`none`:`cap`),x_=e=>(e.gear&ph.long)!==0,S_={official:[`whistle`,`flag`,`bag`]},C_={headset:[`headset`],sheet:[`sheet`],board:[`board`],whistle:[`whistle`],flag:[`flag`],bag:[`bag`],kit:[`kit`],pole:[`pole`],pompons:[`pomL`,`pomR`],ribbon:[`ribbon`],sticks:[`sticks`],mallets:[`mallets`],mace:[`mace`],trumpet:[`trumpet`,`trumpethorn`],clarinet:[`clarinet`],trombone:[`trombone`,`trombonehorn`],sousaphone:[`sousa`,`sousahorn`],snare:[`snare`,`sticks`],bassdrum:[`bassdrum`,`mallets`],cymbals:[`cymbalsL`,`cymbalsR`]};function w_(e,t){let n=__(e),r=[`shirt`],i=v_.has(n),a=e.bottom??`slacks`,o=e=>{r.push(`${e}L`,`${e}R`)};n===`gown`?o(`gown`):i||n===`own`&&x_(e)?o(`coat`):(r.push(`shirtarm`),o(x_(e)||n===`cheer`?`fore`:`bare`)),r.push(...n===`stripes`||n===`polo`||n===`own`||n===`suit`||n===`vest`||n===`gown`?[`polo`]:n===`hoodie`?[`shirtcollar`,`hood`]:n===`letterman`?[`ribs`]:i?[`stand`]:[`shirtcollar`],`under`),n===`band`&&r.push(`boards`),a===`skirt`?r.push(`skirt`,`bareleg`,`anklet`):(r.push(`trousers`,...a===`shorts`?[`bareleg`,`anklet`]:[`slacks`]),n===`gown`?r.push(`robe`):n===`suit`||n===`band`?r.push(`flap`):i?r.push(`hem`):r.push(`shirtbelt`,`shirtloops`,`shirtbuckle`));let s=/* @__PURE__ */ new Set([...S_[e.role]??[],...e.holds??[]]);for(let e of[`headset`,`sheet`,`whistle`,`flag`])t[e]&&s.add(e);for(let e of s)r.push(...C_[e]);return s.has(`headset`)&&r.push(b_(e)===`cap`||b_(e)===`shako`?`spancap`:`spanhair`),r}function T_(e){let t=b_(e);return t===`none`?{names:[],covers:!1}:t===`visor`?{names:[`band_`,`brim`],covers:!1}:t===`shako`?{names:[`shako`,`peak`,`plume`],covers:!0}:{names:[`cap`,e.role===`official`?`peak`:`brim`],covers:!0}}const E_=e=>e.dress===`jacket`||e.dress===`rain`,e1=(e,t)=>e.role!==`player`||!E_(e)?t:[...t.filter(e=>!/^(jersey|lining|belt|loops|buckle|towel|bare[LR]|elbow[LR]|band[LR]|tape[LR]|card[LR])$/.test(e)),`parka`,`parkahem`,`coatL`,`coatR`];function t1(e,t){if(e.role!==`player`||!E_(e))return t;let n=e.suit,r=e.tone??(s_(n.jersey)>.55?n.trim:n.jersey),i=[...t];return i[1]=i[2]=s1(r),i[3]=s1(f1(r,n.trim,n.figure,n.pants,r1)),i}const n1=(e,t)=>e.role!==`player`||!E_(e)?t:{...t,digits:[-1,-1,0,0],worn:[t.worn[0],6,t.worn[2],0],cover:[1,1]},r1=`#f6f7f9`,i1=`#1d2029`,a1=`#e2ac3f`,o1=`#b9a27a`,s1=e=>({colour:e,stuff:`cloth`}),c1=(e,t=0)=>({colour:e,stuff:`thing`,gloss:t}),l1=(e,t,n)=>{let r=(e^Math.imul(t+1,0x9e3779b1))>>>0;return r=Math.imul(r^r>>>15,0x85ebca6b),(((r=Math.imul(r^r>>>13,0xc2b2ae35))^r>>>16)>>>0)%n},u1=[[`#a8463a`,`#33384a`],[`#4d6f94`,`#e8e2d2`],[`#e7dcc3`,`#8a6b4c`],[`#5f7a55`,`#dcd3b4`],[`#c98f3d`,`#5b3b2a`],[`#7a5a7c`,`#e3d3dd`],[`#d9e1ea`,`#6d86a5`],[`#394a5c`,`#a9b7c6`]],d1=[`#3c5478`,`#3c5478`,`#2e3a52`,o1,`#5a5147`,`#3a3d47`],f1=(e,...t)=>t.find(t=>c_(t,e)>1.6)??(s_(e)>.4?i1:r1),p1=e=>[e.jersey,e.trim,e.shell,e.figure,e.edge].find(e=>s_(e)<.32&&c_(e,i1)>1.1)??[e.jersey,e.trim].find(e=>s_(e)<.7)??`#2a3558`,m1=(e,t)=>{let n=[e.trim,e.figure,e.stripe].find(e=>s_(e)>.42&&s_(e)<.86&&c_(e,t)>2.4);return n&&l1(Math.round(s_(e.jersey)*1e6),31,3)===0?n:`#efe4cc`};function h1(e,t,n){let r=e.suit,i=__(e),a=[...n],o=u1[l1(e.look,21,u1.length)],s=e.tone??(i===`stripes`?`#f4f4f0`:i===`suit`?[`#2b3350`,`#4a4d57`,`#6d5a48`,`#33413c`][l1(e.look,22,4)]:i===`own`?o[0]:i===`vest`?r.jersey:i===`letterman`||i===`gown`?p1(r):r.jersey),c=i===`stripes`?i1:i===`suit`||i===`gown`?r1:i===`letterman`||i===`own`||i===`polo`||i===`vest`?s:f1(s,r.trim,r.figure,r.pants),l=e.pants??(e.bottom===`skirt`?`#262932`:i===`stripes`?`#20232b`:i===`gown`?`#262932`:i===`band`?s_(r.jersey)>.6?r.trim:o_(r.jersey,`#10131f`,.45):i===`own`||i===`hoodie`||i===`tee`||i===`letterman`?d1[l1(e.look,23,d1.length)]:i===`suit`?[`#3a3d47`,o1,`#4b4f5c`][l1(e.look,24,3)]:[o1,`#2a2e39`,`#2a2e39`,`#6b707c`][l1(e.look,25,4)]);a[1]=s1(s),a[2]=s1(i===`cheer`?r1:i===`letterman`?m1(r,s):i===`suit`||v_.has(i)?s:x_(e)?i===`stripes`?i1:i===`own`?s:f1(s,r1,i1):i===`stripes`?i1:s),a[3]=s1(c),a[4]=c1(i===`suit`||i===`own`?`#4a3527`:`#23262f`,.12),a[5]=s1(i===`stripes`?i1:r1),a[6]=c1(i===`suit`?`#3b2a20`:i===`stripes`||i===`band`?`#17191f`:i===`cheer`?r1:[`#f1f2f4`,`#23262f`,`#8c8f97`,r.jersey][l1(e.look,26,4)],i===`suit`||i===`band`?.5:.2),a[7]=c1(i===`stripes`||i===`suit`||i===`band`?`#17191f`:`#e7e9ee`);let u=e.role===`official`?i1:[r.jersey,r.shell,r.jersey,r1][l1(e.look,27,4)];a[8]=c1(e.cap??(b_(e)===`shako`?r.jersey:u)),a[9]=c1(b_(e)===`shako`?`#17191f`:e.role===`official`?e.cap??i1:f1(e.cap??u,r.trim,r.jersey,e.cap??u),b_(e)===`shako`?.6:0),b_(e)===`cap`&&e.role!==`official`&&l1(e.look,28,3)&&(a[9]=a[8]);let d=s_(r.jersey)>.75?r.trim:r.jersey;return a[12]=c1(i===`band`?`#a96f24`:`#8a5a35`),a[13]=c1(a1,.55),a[14]=c1(r1),a[15]=s1(f1(d,r.trim,r1)),a[16]=s1(e.role===`official`?`#f4c81e`:i===`vest`?`#f08a24`:d),a[17]=c1(`#22252e`,.35),a[18]=c1(i===`stripes`?i1:`#3a3e49`,.1),a[19]=c1(`#c23b34`,.1),a[20]=c1(`#c9ced6`,.8),a[23]=c1(`#20232d`,.15),a[24]=s1(l),a}function g1(e){if(e.dress===`letterman`||e.dress===`gown`){let t=e.suit,n=e.tone??p1(t),r=[t.trim,t.figure,t.edge,t.stripe,t.jersey].find(e=>c_(e,n)>1.8)??r1,i=m1(t,n);if(e.dress===`gown`)return[s1(r),s1(f1(r,r1,n)),s1(r1),s1(r1),c1(`#17191f`),c1(r1)];let a=[i,r1,r].find(e=>c_(e,n)>2.2&&c_(e,r)>1.45);return[s1(a?r:o_(n,r1,.46)),s1(a??r1),s1(r1),s1(i),c1(f1(r1,t.jersey,t.trim)),c1(r1)]}let t=e.suit,n=__(e),r=e.tone??t.jersey,i=n===`own`||n===`suit`?r1:f1(r,t.trim,t.figure,r1),a=n===`stripes`?`#1a1c22`:n===`suit`?e.woman?r1:t.jersey:n===`own`?u1[l1(e.look,21,u1.length)][1]:n===`vest`?`#f08a24`:n===`band`?f1(r,r1,t.trim):f1(r,t.trim,t.figure,r1),o=n===`band`?a1:r1;return[s1(a),s1(i),s1(n===`band`?f1(`#20232b`,t.trim,r1):r1),s1(o),c1(n===`stripes`||n===`suit`?`#17191f`:f1(r1,t.jersey,t.trim)),c1(r1)]}const _1=(e,t)=>`int kind() { int k = int(tag.x + .5); return k == 0 && ${e}.w < -.5 && ${t} < .87 ? 24 : k; }`;function v1(e){let t=__(e),n=y_(e)||x_(e)||t===`cheer`?1:0,[r=-1]=xg(e.suit.logo),i=t===`stripes`||t===`own`||t===`suit`||e.role===`official`;if(t===`letterman`||t===`gown`){let{letter:n=``,grad:i,pins:a=0}=e,o=n?bg(n.toUpperCase()):-1,s=i===void 0?-1:(i%100+100)%100;return{digits:[s<0?-1:Math.floor(s/10),s<0?-1:s%10,a,0],logo:[-1,-1,0,o<0?r:o],worn:[0,-g_[t],0,e.bottom===`skirt`?-1:0],cover:[1,1]}}return{digits:[-1,-1,t===`suit`&&e.woman?1:0,0],logo:[-1,-1,0,i?-1:r],worn:[0,-g_[t],+(t===`stripes`||t===`band`),e.bottom===`skirt`?-1:0],cover:[n,n]}}const y1=8.6,b1=.0205,x1=`vec3 sticker(vec3 p) {
  float ring = length(vec2(p.x, p.z + ${.01.toFixed(3)})), c = (degrees(atan(abs(p.x), p.z + ${.01.toFixed(3)})) - ${114 .toFixed(1)}) / ${y1.toFixed(1)}, r = (p.y - ${1.5.toFixed(3)}) / ${b1.toFixed(4)};
  if (c < 0. || c >= 7. || r < 0. || r >= 8.) return vec3(-1., 0., 0.);
  float k = 2. * (floor(r) * 7. + 6. - floor(c)) + (p.x < 0. ? 1. : 0.), a = (fract(sin(k * 12.9898 + 4.1) * 43758.5453) - .5) * .34;
  vec2 q = vec2((.5 - fract(c)) * ${(y1*Math.PI/180).toFixed(5)} * ring * sign(p.x), (fract(r) - .5) * ${b1.toFixed(4)}); return vec3(k, q.x * cos(a) - q.y * sin(a), q.x * sin(a) + q.y * cos(a));
}`,X=2.3,S1=.01,C1=.8,w1=e=>{let t=parseInt(e.slice(1),16);return new B((t>>16)/255,(t>>8&255)/255,(t&255)/255)},T1=e=>new B(e[0],e[1],e[2]),E1=()=>({pal:{value:Array.from({length:26},()=>new ft(1,1,1,0))},dim:{value:Array.from({length:26},()=>new B(.7,.7,.9))},ink:{value:Array.from({length:26},()=>w1(fh))},sun:{value:new B(0,1,0)},sunIn:{value:new B(0,1,0)},eyeIn:{value:new B(0,0,1)},skyIn:{value:new B(0,1,0)},warm:{value:new B(1,1,1)},rim:{value:new B(1,1,1)},haze:{value:new B(1,1,1)},gloom:{value:new B(.6,.6,.8)},murk:{value:new ft(0,0,0,0)},glow:{value:.34},fat:{value:0},thin:{value:0},paper:{value:null},strip:{value:null},face:{value:null},sheet:{value:null},signs:{value:null},more:{value:Array.from({length:6},()=>new B(1,1,1))},faint:{value:Array.from({length:6},()=>new B(.7,.7,.9))},digits:{value:new ft(-1,-1,0,0)},logo:{value:new ft(-1,-1,0,0)},bend:{value:new Se},tip:{value:new ft},fold:{value:new ft},worn:{value:new ft},cover:{value:new Se},badges:{value:0},named:{value:0},dirt:{value:0},lamps:{value:0},sunny:{value:1},square:{value:0},joint:{value:/* @__PURE__ */ new Float32Array(432)},from:{value:Array.from({length:5},()=>new ft(0,-9,0,0))},to:{value:Array.from({length:5},()=>new ft(0,-9.1,0,0))},brim:{value:new ft(0,0,0,0)},jaw:{value:0},wink:{value:0},shape:{value:new B},snout:{value:new B(1.537,1,0)},built:{value:new ft},mane:{value:new ft},calm:{value:0},lift:{value:new ft},torso:{value:new gt},arms:{value:Array.from({length:6},()=>new B)},size:{value:new B(800,600,2)},least:{value:0}}),e0={gold:{skin:[.835,.61,.52],hair:[.62,.52,.76],plain:.12,glow:.62,cloth:.12},day:{skin:[.885,.755,.765],hair:[.62,.64,.8],plain:.5,glow:.34,cloth:.2},blue:{skin:[.76,.62,.72],hair:[.56,.56,.84],plain:.4,glow:.58,cloth:.12},night:{skin:[.71,.585,.685],hair:[.54,.55,.82],plain:.4,glow:.64,cloth:.12}};function t0(e,t){let n=T1(dh[t].shade),r=e0[t];if(e.stuff===`skin`)return T1(r.skin);if(e.stuff===`hair`)return T1(r.hair);let i=w1(e.colour);return n.lerp(new B(.8,.59,.5),Math.min(1,1.3*Math.max(0,Math.min(i.x,i.y)-i.z))),n.lerp(new B(.86,.88,1),.45*Math.max(0,1-3.2*Math.max(i.x,i.y,i.z))),e.stuff===`thing`?n.multiplyScalar(.94):n.lerp(new B(1,1,1),r.cloth)}function n0(e,t,n,r=[]){let i=new B(.975,1.09,1.34),a=new B(1.2,1.04,1.1),o=new B(.99,1.1,1.36),s=new B(.7,.74,.9),c=new B(1,1,1),l=n===`gold`,u=e=>{let t=w1(e.colour),r=t0(e,n),u=Math.max(t.x,t.y,t.z,.004),d=Math.min(t.x,t.y,t.z);if(l){if(e.stuff===`skin`)t.multiply(i);else if(e.stuff===`hair`)t.multiply(s),r.divide(s);else{let e=c.clone().lerp(o,Math.min(1,Math.max(0,(d/u-.5)*3.2))*Math.min(1,Math.max(0,u*2.5-1))),n=Math.min(1,Math.max(0,((t.z-t.x)/u-.1)*2));a.z=1.1+.24*u,t.multiply(c.clone().lerp(a,n)).multiply(e),r.divide(e),r.z*=1-.22*n}}return[t,r]};t.forEach((t,n)=>{let[r,i]=u(t);e.pal.value[n].set(r.x,r.y,r.z,t.gloss??0),e.dim.value[n].copy(i),e.ink.value[n].copy(w1(t.stuff===`skin`?u_(t.colour):fh))}),r.forEach((t,n)=>{let[r,i]=u(t);e.more.value[n].copy(r),e.faint.value[n].copy(i)})}const r0=[0,0,0,0];function i0(e,t,n=1,r,i){let a=dh[t],o=e0[t];e.sun.value.copy(T1(a.sun)).negate().normalize(),e.warm.value.copy(T1(a.warm)).lerp(new B(1,1,1),o.plain),e.rim.value.copy(T1(a.rim)),e.glow.value=Math.min(1,o.glow*n),e.haze.value.copy(w1(a.haze)),e.murk.value.set(...i??r0),e.lamps.value=+(t===`night`||t===`blue`),r?e.gloom.value.set(...r):e.gloom.value.set(a.shade[0]/a.warm[0],a.shade[1]/a.warm[1],a.shade[2]/a.warm[2]).multiplyScalar(.86).lerp(T1(a.cast),.06)}const Z=e=>e.toFixed(5),a0=`uniform vec4 lift; uniform mat4 torso; uniform float fat, calm; uniform vec3 arms[6];
float ribs(vec2 q) { float y = q.x - 1.12, z = q.y + .008; return .1571 + fat + .180 * y - 1.37 * y * y - 11.87 * y * y * y + .0801 * z - .822 * y * z + (12.02 * y - 5.147) * z * z; }
/** How much of the crease between a hanging arm and the ribs is drawn as one line: all of it from the front and from behind. From the side one of the two lies clearly before the other, and the ink around everything draws it. */
float met(float h, vec2 e) { return smoothstep(-.82, -.93, h) * smoothstep(-.36, -.18, e.x) * smoothstep(.60, .48, e.x); }
`,o0=`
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
${a0}vec3 pulled(vec3 p) {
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
vec3 hangs(vec3 p, mat3 h, mat3 c) { float k = smoothstep(1.500, 1.385, p.y), l = 1. / dot(h[0], h[0]), side = clamp(dot(c[2], h[0]) * l, -.55, .55), tilt = clamp(dot(c[1], h[0]) * l, -.4, .4), lean = clamp(-c[2].y / length(c[2]) - .06, 0., .7); return k * vec3(1.15 * side * p.z - .07 * tilt, .030 * lean, -1.15 * side * p.x - .085 * lean); }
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
`,s0=`
uniform vec3 haze; uniform vec4 murk;
vec3 air(vec3 c, float d) { return mix(mix(c, haze, .24 * smoothstep(18., 150., d)), murk.rgb, murk.a * (1. - exp(min(0., 7. - d) / 55.))); }
vec4 put(vec3 c, float a) { c = clamp(c, 0., 1.); return vec4(mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)), a); }
`,c0=`
#include <colorspace_fragment>
`,l0=`
vec3 roof(vec3 p) { return normalize(vec3(p.x * (9.3 + 340. * p.x * p.x), 1., 7.2 * p.z - .775)); }
vec3 dome(vec3 p, bool hard) { return hard ? vec3(p.x, p.y - 1.5900, p.z + .0100) * vec3(7.2, 5.9, 6.4) : vec3(p.x, p.y - 1.5870, p.z + .0060) * vec3(9.10, 5.40, 8.00); }
`,u0=`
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
`,d0=`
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
`,f0=`${o0}${l0}${u0}
uniform vec3 sunIn; uniform vec4 brim, worn;${d0}
invariant gl_Position;
attribute vec2 leaf; uniform vec4 pal[26]; uniform vec3 dim[26];
varying vec3 vW, vN, vC, vD, vR, vQ, vF; varying vec4 vU, vT; varying float vK, vL, vP;
/** How far a point is from the shadows of the limbs, and from that of the head; the light on the round form of the shirt, and how much of it counts. */
varying vec4 vS;
/** The way to the sun, for the bone a point hangs on. */
varying vec3 vO;
/** From close by on his head: the light on it, and how far a point is from the shadow of the brim. */
varying vec2 vE;
${_1(`worn`,`spot.y * ${Z(X)}`)}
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
}`,p0=`
precision highp float;${l0}
uniform sampler2D paper, strip, face, sheet; uniform vec3 sunIn, eyeIn, skyIn, warm, rim, more[6], faint[6]; uniform vec4 brim, digits, logo, worn; uniform vec2 cover; uniform vec4 tip; uniform float wink, glow, badges, named, dirt, lamps, sunny;
varying vec4 vS; varying vec3 vW, vN, vC, vD, vR, vQ, vF, vO; varying vec4 vU, vT; varying float vK, vP; varying vec2 vE; uniform vec4 mane; uniform vec3 size, shape, snout, dim[26]; uniform vec4 pal[26];
varying float vL; ${a0}${s0}
/** 0 or 1 with an edge that is always about one and a half pixels wide. */
float cut(float x) { float w = max(fwidth(x) * .8, 1e-5); return smoothstep(-w, w, x); }
/** The same for a drawing on cloth or shell: x in meters, and \`w\` the size of a pixel there, so that no line appears where one piece of the drawing ends and the next begins. */
float drawnAt(float x, float w) { w = clamp(fwidth(x) * .8, .25 * w, w); return smoothstep(-w, w, x); }
/** A line so many meters wide, never thinner than \`least\` pixels. */
float stroke(float x, float wide, float w, float least) { wide = max(wide, least * w); return smoothstep(.5 * w, -.5 * w, abs(x) - .5 * wide); }
${Eg}
${x1}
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
${u0}${d0}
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

struct Dye { vec3 day; vec3 dull; };
void put_(inout vec3 base, inout vec3 dull, Dye c, float k) { base = mix(base, c.day, k); dull = mix(dull, c.dull, k); }
float button(vec2 q, float r, float w) { return drawnAt(r - length(q), w); }
/** Where a sleeve is sewn on, more than zero on the sleeve: from the top of the shoulder down to the armpit in one curve. The trunk and the sleeve ask the same question, so the edge is one clean line wherever the two overlap. */
float armhole(float x, float y) { return x - .1610 + .0060 * smoothstep(1.310, 1.250, y) - .0100 * smoothstep(1.230, 1.170, y); }
/** Leather shines: one long streak of light along the upper side, broken where the sleeve bends, and creases at the elbow. */
void leather(vec3 p, float t, float s, float w, inout vec3 base, inout float pen) {
  float a = atan(p.z + .008, s), c = abs(a - .95) * .055, k = drawnAt((.0052 + .0016 * sin(t * 47.)) * smoothstep(.015, .050, t) * smoothstep(.450, .400, t) * (1. - .92 * smoothstep(.018, .006, abs(t - .247))) * (1. - .8 * smoothstep(.010, .003, abs(t - .118))) - c, w); base = mix(base, vec3(1.), .55 * k);
  pen = max(pen, .55 * smoothstep(.0080, .0035, w) * stroke(t - .236 - .10 * abs(s), .0018, w, .7) * step(0., p.z) * step(s, .030)); pen = max(pen, .55 * smoothstep(.0080, .0035, w) * stroke(t - .262 + .16 * abs(s), .0018, w, .7) * step(0., p.z) * step(-.034, s));
}
void garb(vec3 p, float kind, float sign_, Dye second, Dye third, Dye trim, Dye mark, vec4 own_, float w, inout vec3 base, inout vec3 dull, inout float pen) {
  float g = p.x < 0. ? -1. : 1., x = abs(p.x), y = p.y, u = x, t = dot(vec2(x - .172, y - 1.285), vec2(.7655, -.6434)), s = dot(vec2(x - .172, y - 1.285), vec2(.6434, .7655)), k; bool front = p.z > 0.; if (s < -.098) t = -1.; /* below the armpit it is all trunk */ float fine = .75 * smoothstep(.0100, .0040, w);
  if (x > .06) { vec2 d = vec2(x - .06, abs(p.z) - .01); u = .06 + length(d) * atan(d.x, max(0., d.y)); }
  if (kind < 1.5) { // black and white: down the trunk, and along the sleeve
    float a = smoothstep(.020, .024, t), arm = (atan(p.z + .008, s) + 3.14159) * .0660; k = mix(drawnAt(.0235 - abs(mod(u + .0470, .0940) - .0470), w), drawnAt(.0207 - abs(mod(arm, .08294) - .04147), w), a); put_(base, dull, second, k); return;
  }
  if (kind < 2.5) { // a polo shirt: placket, two buttons, panels down the sides, the mark of the school
    put_(base, dull, mark, drawnAt(min(u - .128, .030 - t), w)); put_(base, dull, mark, drawnAt(.0050 - abs(t - .1880), w) * step(.15, x));
    if (front) { pen = max(pen, fine * max(stroke(abs(p.x) - .0125, .0014, w, .7) * step(1.205, y), stroke(y - 1.205, .0014, w, .7) * step(x, .0125))); put_(base, dull, third, button(vec2(p.x, mod(y - 1.222, .042) - .021), .0042, w) * step(1.222, y) * step(y, 1.306)); k = drawnAt(signAt(vec2(p.x - .078, y - 1.222), sign_, .048), w); put_(base, dull, mark, k); } return;
  }
  if (kind < 3.5) { // a jacket: shoulders in the other color, piping, zipper
    float line = 1.232 + .30 * max(0., .100 - x) * (front ? 1. : .2), f = mix(y - line, .104 - t, smoothstep(.150, .205, x)); if (t < -.5) f = y - line; put_(base, dull, trim, drawnAt(f, w)); put_(base, dull, third, drawnAt(.0036 - abs(f + .0070), w));
    if (front) { pen = max(pen, stroke(p.x, .0026, w, .9)); k = drawnAt(signAt(vec2(p.x - .078, y - 1.185), sign_, .052), w); put_(base, dull, mark, k); pen = max(pen, fine * stroke(dot(vec2(x - .100, y - 1.020), vec2(.90, .43)), .0016, w, .7) * step(abs(y - 1.020), .040)); } return;
  }
  if (kind < 4.5) { // a sport coat: the shirt and the tie in the opening, lapels, a button, pockets
    if (!front) { pen = max(pen, fine * stroke(p.x, .0014, w, .7) * step(y, .93)); return; }
    float h = clamp((y - 1.055) / .300, 0., 1.), v = .064 * h * (1.15 - .15 * h), open = drawnAt(min(v - x, y - 1.055), w), lap = v + .040 * smoothstep(0., .40, h) * (1. - .30 * smoothstep(.72, .74, h)); put_(base, dull, third, open); if (own_.z < .5) put_(base, dull, second, open * drawnAt(.0085 + .0110 * (1. - h) + .0045 * smoothstep(.79, .82, h) - x, w)); pen = max(pen, step(own_.z, .5) * .8 * stroke(y - 1.2990 + .03 * x, .0018, w, .8) * step(x, .0140));
    pen = max(pen, step(y, 1.350) * max(stroke(x - v, .0024, w, .9) * step(1.055, y), .85 * stroke(x - lap, .0018, w, .8) * step(1.075, y))); pen = max(pen, .85 * stroke(y - 1.2720 - .30 * (x - .060), .0018, w, .8) * step(v, x) * step(x, lap + .008)); pen = max(pen, stroke(p.x - .004, .0022, w, .9) * step(y, 1.055)); put_(base, dull, second, button(vec2(p.x - .012, y - 1.040), .0065, w));
    pen = max(pen, fine * max(stroke(y - 1.195 - .10 * (p.x - .085), .0020, w, .8) * step(abs(p.x - .090), .024), stroke(y - .925, .0022, w, .8) * step(abs(x - .088), .036))); return;
  }
  if (kind < 5.5) { // the tunic of the band: a breastplate in the second color, piping, two rows of buttons
    if (!front) { put_(base, dull, third, drawnAt(.0040 - abs(x - .060 - .10 * max(0., y - 1.05)), w) * step(.80, y)); return; }
    float edge = .050 + .060 * smoothstep(1.00, 1.27, y), in_ = min(edge - x, min(y - 1.000, 1.318 - y)); put_(base, dull, second, drawnAt(in_, w)); put_(base, dull, third, drawnAt(.0042 - abs(in_), w)); put_(base, dull, third, button(vec2(x - edge + .020, mod(y - 1.005, .046) - .023), .0078, w) * step(.010, in_)); pen = max(pen, .7 * stroke(p.x, .0018, w, .8) * step(y, 1.0)); put_(base, dull, trim, drawnAt(.0110 - abs(y - .955), w)); return;
  }
  if (kind < 6.5) { // cheerleaders: chevrons across the chest, the letter above them
    float f = y - 1.105 - .62 * min(x, .125); if (t < .03) { put_(base, dull, third, drawnAt(.0130 - abs(f), w)); put_(base, dull, second, drawnAt(.0100 - abs(f + .0300), w)); put_(base, dull, third, drawnAt(.0060 - abs(f + .0530), w)); } put_(base, dull, second, drawnAt(t - .1700, w) * step(.15, x));
    if (front) { k = drawnAt(signAt(vec2(p.x, y - 1.232), sign_, .078) + .0035, w); put_(base, dull, third, k); k = drawnAt(signAt(vec2(p.x, y - 1.232), sign_, .078), w); put_(base, dull, second, k); } return;
  }
  if (kind < 8.5) { // a T-shirt or a hoodie with the mark of the school
    if (front) { k = drawnAt(signAt(vec2(p.x, y - 1.185), sign_, .115), w); put_(base, dull, mark, k); if (kind > 7.5) { pen = max(pen, fine * max(stroke(y - 1.072, .0018, w, .8) * step(x, .062), stroke(x - .062 - .42 * (1.072 - y), .0018, w, .8) * step(y, 1.072) * step(.985, y))); put_(base, dull, third, max(drawnAt(.0030 - abs(x - .0260 - .05 * (1.30 - y)), w) * step(1.225, y) * step(y, 1.302), max(button(vec2(x - .0258, y - 1.3010), .0056, w), drawnAt(min(.0046 - abs(x - .0300), .0095 - abs(y - 1.2220)), w)))); pen = max(pen, stroke(length(vec2(x - .0258, y - 1.3010)) - .0062, .0016, w, .7)); } } return;
  }
  if (kind < 9.5) { // what hangs in a closet: checks, a placket, buttons
    bool arm = t > .02; float a = drawnAt(.0065 - abs(mod(arm ? (atan(p.z + .008, s) + 3.14159) * .0600 : u, arm ? .0471 : .046) - .023), w), b = drawnAt(.0065 - abs(mod(arm ? t : y, .046) - .023), w); if (sign_ < -.5) { put_(base, dull, second, .42 * (a + b)); } if (front) { pen = max(pen, fine * stroke(p.x - .014, .0014, w, .7)); put_(base, dull, third, button(vec2(p.x, mod(y - 1.0, .068) - .034), .0045, w)); pen = max(pen, fine * .8 * max(stroke(y - 1.232, .0016, w, .7) * step(abs(p.x - .082), .030), stroke(abs(p.x - .082) - .030, .0016, w, .7) * step(abs(y - 1.200), .032))); } return;
  }
  if (kind < 10.5) { // the vest of the chain crew
    float f = min(min(.150 - x, .036 - t), 1.330 - y); if (front) f = min(f, x - .008 - .20 * max(0., y - 1.16)); put_(base, dull, second, drawnAt(f, w)); pen = max(pen, .8 * stroke(f, .0020, w, .8)); put_(base, dull, third, drawnAt(min(f - .006, .0120 - min(abs(y - 1.075), abs(x - .080))), w)); return;
  }
  if (kind < 11.5) { // a rain shell
    float f = .0170 - abs(y - 1.120 - .25 * max(0., .10 - x)); put_(base, dull, trim, drawnAt(f, w)); put_(base, dull, third, drawnAt(.0030 - abs(f + .0070), w)); if (front) { pen = max(pen, stroke(p.x, .0028, w, .9)); k = drawnAt(signAt(vec2(p.x - .078, y - 1.215), sign_, .050), w); put_(base, dull, mark, k); } return;
  }
  if (kind < 12.5) { // the jacket of those who have earned their letter: wool, sleeves of leather from the seam of the shoulder on, snaps, the letter in thick wool on felt
    float f = armhole(x, y), k2; if (f > -.004) { put_(base, dull, third, drawnAt(f, w)); if (f > 0.) { leather(p, t, s, w, base, pen); return; } } pen = max(pen, stroke(f, .0022, w, .9));
    if (front) {
      pen = max(pen, .8 * stroke(p.x - .0150, .0018, w, .8) * step(p.x, .03)); vec2 q = vec2(p.x, mod(y - .9870, .0560) - .0280); if (y > .990 && y < 1.322) { pen = max(pen, step(length(q), .0125) * stroke(length(q) - .0076, .0018, w, .9)); put_(base, dull, third, button(q, .0072, w)); k = button(q, .0032, w); base = mix(base, base * .80, k); }
      vec2 c = vec2(p.x - .0630, y - 1.2060); k = signAt(c, sign_, .0740); put_(base, dull, second, drawnAt(k + .0062, w)); pen = max(pen, stroke(k + .0070, .0016, w, .8)); k2 = drawnAt(k - .0002, w); put_(base, dull, mark, k2);
      if (w < .0011) { vec2 l = c / .0034; l.x += .5 * mod(floor(l.y), 2.); l = fract(l) - .5; base = mix(base, base * .86, k2 * smoothstep(.0011, .0006, w) * smoothstep(.20, .34, length(l))); } // loops of wool
      for (int i = 0; i < 4; i++) if (float(i) < own_.z) { q = vec2(p.x - .0700 - .0170 * (float(i) - .5 * (own_.z - 1.)), y - 1.1480); k = min(.0066 - abs(q.x) , .0028 - abs(q.y)); pen = max(pen, stroke(k + .0008, .0014, w, .7)); k = drawnAt(k, w); base = mix(base, vec3(.95, .74, .26), k); dull = mix(dull, vec3(.80, .62, .60), k); }
      vec2 e = vec2(x - .0980, y - 1.0450); e = vec2(dot(e, vec2(.42, .908)), dot(e, vec2(.908, -.42))); k = min(.0050 - abs(e.y), .0400 - abs(e.x)); put_(base, dull, third, drawnAt(k, w)); pen = max(pen, stroke(k, .0018, w, .8) * step(-.004, k));
    } else { // the year he graduates, or the mark of the school
      vec2 q = vec2(-p.x, y - 1.1750); k = own_.x < 0. ? signAt(q, sign_, .150) : max(signAt(q + vec2(.0430, 0.), own_.x, .112), signAt(q - vec2(.0430, 0.), own_.y, .112)); put_(base, dull, second, drawnAt(k + .0062, w)); pen = max(pen, stroke(k + .0070, .0016, w, .8)); put_(base, dull, mark, drawnAt(k, w));
    } return;
  }
  { // the gown: closed in front, folds from the shoulders down, a white collar and a bit of the tie in the opening, the stole over it
    float v = .78 * (y - 1.2320), k2;
    if (front) { k = drawnAt(min(v - x, y - 1.2320), w); put_(base, dull, third, k); put_(base, dull, second, k * drawnAt(.0088 + .0035 * smoothstep(1.288, 1.296, y) - .06 * max(0., 1.250 - y) - x, w)); pen = max(pen, k * .8 * stroke(y - 1.2900, .0016, w, .7) * step(x, .0110)); pen = max(pen, stroke(x - max(0., v), .0026, w, .9)); }
    float wide = .0205, mid_ = front ? .0600 + 1.5 * max(0., y - 1.2300) * max(0., y - 1.2300) + .02 * max(0., 1.10 - y) : .0, b = front ? wide - abs(x - mid_) : wide - abs(y - 1.2460 - .86 * x) * .758; if (front) b = min(b, y - .9300); else b = min(b, .125 - x);
    // Folds: wedges of shade under the shoulders, wider the further down.
    float n = 0., row = (x - .034) / .0290, i = floor(row), at = fract(row) - .5, top = 1.292 - .018 * mod(i, 2.) - .16 * max(0., x - .100); float down = clamp((top - y) / .45, 0., 1.); if (x > .034 && x < .150 && y < top && y > 1.02) { n = drawnAt(.0012 + .0060 * down - abs(at * .0290 - .0020 * sin(y * 13. + i * 2.)), w) * step(.5, mod(i + (front ? 0. : 1.), 2.) + step(3., i)); }
    base = mix(base, base * dull, .60 * n * (1. - drawnAt(b, w)));
    put_(base, dull, second, drawnAt(b, w)); put_(base, dull, mark, drawnAt(.0016 - abs(b - .0050), w)); pen = max(pen, stroke(b, .0022, w, .9) * step(-.004, b)); if (front && p.x > 0. && w < .004) { k2 = drawnAt(signAt(vec2(x - mid_, y - 1.0650), sign_, .0300), w); put_(base, dull, mark, k2); }
    if (front && own_.x > -.5 && p.x < 0. && w < .004) { vec2 q = vec2(p.x + mid_, y - 1.0650); k2 = drawnAt(max(signAt(q + vec2(.0080, 0.), own_.x, .0210), signAt(q - vec2(.0080, 0.), own_.y, .0210)), w); put_(base, dull, mark, k2); }
    pen = max(pen, .8 * stroke(armhole(x, y), .0018, w, .8));
  }
}
/** The same for a sleeve that goes down to the wrist. \`t\`: along the arm from the shoulder, \`s\`: around it. */
void cuffs(vec3 p, float kind, Dye second, Dye third, Dye trim, float w, inout vec3 base, inout vec3 dull, inout float pen) {
  float x = abs(p.x), t = dot(vec2(x - .172, p.y - 1.285), vec2(.7655, -.6434)), s = dot(vec2(x - .172, p.y - 1.285), vec2(.6434, .7655)); if (x < .1) { if (kind > 3.5 && kind < 4.5 || kind > 12.5) { put_(base, dull, third, 1.); put_(base, dull, second, drawnAt(min(.0110 - x, p.z), w)); } if (kind > 11.5 && kind < 12.5 || kind > 2.5 && kind < 3.5 || kind > 4.5 && kind < 5.5 || kind > 10.5 && kind < 11.5) put_(base, dull, trim, 1.); return; }
  if (kind > 2.5 && kind < 3.5) { float f = mix(p.y - 1.232, .104 - t, smoothstep(.150, .205, x)); put_(base, dull, trim, drawnAt(f, w)); put_(base, dull, third, drawnAt(.0036 - abs(f + .0070), w)); }
  if (kind > 11.5 && kind < 12.5) { if (t < .4500) leather(p, t, s, w, base, pen); put_(base, dull, trim, drawnAt(t - .4510, w)); put_(base, dull, second, drawnAt(.0044 - abs(abs(t - .4770) - .0085), w)); pen = max(pen, stroke(t - .4510, .0020, w, .8)); return; }
  if (kind > 12.5) { float a = atan(p.z + .008, s), i = floor(a / .7), n = drawnAt((.0010 + .0060 * smoothstep(.10, .45, t)) - abs(fract(a / .7) - .5) * .040, w) * step(.06, t); base = mix(base, base * dull, .7 * n); return; }
  if (kind < 1.5) { put_(base, dull, third, drawnAt(.0207 - abs(mod((atan(p.z + .008, s) + 3.14159) * .0660, .08294) - .04147), w)); return; }
  if (kind > 3.5 && kind < 4.5) { put_(base, dull, third, drawnAt(t - .4745, w)); return; }
  if (kind > 4.5 && kind < 5.5) { float f = t - .3950 + .030 * abs(s) / .05; put_(base, dull, second, drawnAt(f, w)); put_(base, dull, third, drawnAt(.0036 - abs(f), w)); return; }
  if (kind > 8.5 && kind < 9.5) { float a = (atan(p.z + .008, s) + 3.14159) * .0600; put_(base, dull, second, .42 * (drawnAt(.0065 - abs(mod(a, .0471) - .0236), w) + drawnAt(.0065 - abs(mod(t, .046) - .023), w)) * step(t, .4510)); pen = max(pen, .7 * smoothstep(.0100, .0040, w) * stroke(t - .4510, .0018, w, .7)); return; }
  if (kind > 5.5 && kind < 6.5) { put_(base, dull, second, drawnAt(.0080 - abs(t - .3300), w)); return; }
  if (kind > 2.5 && kind < 3.5 || kind > 7.5 && kind < 8.5 || kind > 10.5) { if (kind < 3.5) put_(base, dull, trim, drawnAt(t - .4520, w)); pen = max(pen, .6 * smoothstep(.0100, .0040, w) * stroke(t - .4510, .0018, w, .7)); }
}
/** The collar of a white shirt in a jacket or a gown: a finger's breadth of it shows above, and its points in the opening. Beyond the lapel what is folded over is the jacket's own collar. More than zero where it is white. */
float shows(vec3 p, float kind) {
  vec2 q = vec2(p.x, p.z + .017); float x = abs(p.x), c = q.y / max(.001, length(q)), up = p.y - 1.3670 + .0075 * smoothstep(-.9, .2, c) + .0435 * pow(max(0., c), 1.6), h = clamp((p.y - 1.055) / .300, 0., 1.), v = p.z < -.005 ? -1. : kind > 12.5 ? .78 * (p.y - 1.2320) - .0040 : .064 * h * (1.15 - .15 * h) - .0040; return max(up - .0085, v - x);
}
/** Two stripes in the knitted collar and in the hem of a letterman jacket. */
void ribs_(vec3 p, Dye second, float w, inout vec3 base, inout vec3 dull) {
  vec2 q = vec2(p.x, p.z + .017); float c = q.y / max(.001, length(q)), up = p.y < 1.1 ? abs(p.y - .9130) : abs(p.y - 1.3670 + .0075 * smoothstep(-.9, .2, c) + .0435 * pow(max(0., c), 1.6) - .0165); put_(base, dull, second, drawnAt(.0024 - abs(up - .0052), w));
}
/** The mark on the front of a cap. */
float badge(vec3 p, float sign_) { return p.z > 0. ? signAt(vec2(p.x, p.y - 1.6640), sign_, .050) : -.05; }

void main() {
  vec3 nn = normalize(vN), v = normalize(cameraPosition - vW), base = vC, dull = vD; bool head = vT.w > 1.; float gloss = head ? vT.w - 2. : vT.w, d = dot(nn, sun), facing = dot(nn, v); bool close = calm > .99;
  float away = 1. - vT.x; place = vW;
  if (abs(vP - 1.) < .5 || abs(vP - 4.) < .5) { d = dot(coat(vR), normalize(vO)); away *= .30; } if (abs(vP - 24.) < .5 || abs(vP - 5.) < .5) { d = dot(leggings(vR), normalize(vO)); away *= .30; } if (abs(vP - 2.) < .5) { d = dot(armed(vR), normalize(vO)); away *= .40; }
  // The points of the model already know where there is light and where there is shade, but not quite where the edge between them runs (far away, with calm below 0, there are too few of them). Only there it is worked out for this very point: for every point of the picture it would cost a slow phone more than all the rest.
  float own = mix(d - .95 * away, vS.z - .019, vS.w) - .05, o = vS.x, self = vS.y; bool all = calm < 0. || vK > .99, edge = all || (own > -.06 && min(abs(o), abs(self)) < (abs(vP - 1.) < .5 || abs(vP - 24.) < .5 || abs(vP - 2.) < .5 ? .036 : ${Z(S1)}) && (head || gloss < 0. || min(o, self) > -${Z(S1)}));
  if (all || (vS.w > 0. && (edge || abs(own) < .06 + .2 * vL))) { if (vQ.z < -.1 && vQ.z > -.5) { float k = calm * max(smoothstep(1.12, 1.21, vR.y), max(smoothstep(.155, .185, abs(vR.x)), min(1., 3. * vL) * smoothstep(1.03, 1.10, vR.y) * smoothstep(.08, .11, abs(vR.x)))); if (k > 0.) { vec4 f = form((torso * vec4(vW, 1.)).xyz); vec3 n = normalize(f.xyz * mat3(torso)); d = mix(d, dot(n, sun) - nook(vR, vL), k); away = mix(away, .02, k); place -= n * f.w * k; } } } else { d = mix(d, vS.z, vS.w); away = mix(away, .02, vS.w); }
  if (edge) { vec2 q = shades(); o = q.x; self = q.y; }
  // The face has a strip with closed eyes below it. To blink is to look there; the size of a step on the screen stays that of the undisturbed face.
  vec4 a = vec4(0.), b = a, s = a; if (vT.y > .995) a = texture2D(paper, vU.xy); if (vF.x > .995) s = texture2D(sheet, vU.zw);
  if (vT.z > .995) {
    float turned = abs(eyeIn.x) / max(.01, length(eyeIn.xz)) * step(0., eyeIn.z); vec2 at = drawn(vU.xy, turned); at.y = 1. - (1. - at.y) * ${Z(C1)}; if (wink > .5 && abs(vU.y - ${Z(.6171875)}) < ${Z(.119140625)}) at.y -= ${Z(.59375)};
    // Of a head that is turned the far eye goes when nothing would be left of it but a splinter. Sweat on the far temple goes much sooner, and so does what runs over the edge of the far cheek: at the outline it is only a white speck.
    float off = abs(at.x - .5) * ${Z(448)}, gone = step((vU.x - .5) * eyeIn.x, 0.) * max(smoothstep(.797, .812, turned) * step(.42, vU.y), smoothstep(.10, .20, turned) * max(step(${Z(189)}, off), (1. - mane.w) * smoothstep(110., 130., off) * step(vU.y, ${Z(1-330/512)}) * smoothstep(.45, .2, facing)));
    b = textureGrad(face, at, dFdx(vU.xy) * vec2(1., ${Z(C1)}), dFdy(vU.xy) * vec2(1., ${Z(C1)})); b.a *= 1. - gone;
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
  float bush = 0.; if (head && mane.w > .5 && vT.z < .995 && vP < .5 && vR.y < 1.560 && vR.z > -.016 && vR.z < .055) { float v = (vR.y - 1.43) / .19, e = smoothstep(-.002, .002, vR.z - .002 + .014 * smoothstep(1.512, 1.496, vR.y) - .10 * max(0., 1.468 - vR.y)); vec4 q = textureGrad(face, vec2(vR.x < 0. ? .006 : .994, 1. - (1. - v) * ${Z(C1)}), vec2(0., dFdx(v)), vec2(0., dFdy(v))); bush = q.a * e; base = mix(base, q.rgb, bush); }
  // ---- what a player wears: his number, stripes, the logo, stickers. All of it from where the point is at rest, in meters.
  float dot1 = max(length(dFdx(vR)), length(dFdy(vR))), shine = 1.;
  if (abs(vP - 1.) < .5) {
    float g = vR.x < 0. ? -1. : 1., a = vR.x * g, t = dot(vec2(a - .172, vR.y - 1.285), vec2(.7655, -.6434)), f = pattern(t, a, vR.y), k; if (worn.y < 4.5) f = min(f, dot(vec2(a - .172, vR.y - 1.285), vec2(.6434, .7655)) + .0722); k = drawnAt(f, dot1) * smoothstep(.02, .06, vT.x); /* none on the lining, where no light gets */ base = mix(base, pal[3].rgb, k); dull = mix(dull, dim[3], k); if (worn.y > 5.5 && vR.z > 0.) s.r = max(s.r, .8 * stroke(vR.x, .0026, dot1, .9) * smoothstep(.02, .06, vT.x));
    bool top = a > .166 || vR.y > 1.300, back = vR.z < 0.; float h = top ? ${Z(n_.h)} : back ? ${Z(t_.h)} : ${Z(e_.h)}, u = vR.x;
    /* A number lies around the ribs: past the flat middle count along the cloth, not across the picture. */ if (a > .06) { vec2 d = vec2(a - .06, abs(vR.z) - .01); u = g * (.06 + length(d) * atan(d.x, max(0., d.y))); }
    f = top ? (vR.y > 1.262 ? number(vec2(-g * (vR.z + .012), .7071 * (vR.y - ${Z(n_.y)} - a + ${Z(n_.x)})), h, ${Z(n_.step)}) : -.05) : number(back ? vec2(-u, vR.y - ${Z(t_.y)}) : vec2(u, vR.y - ${Z(e_.y)}), h, back ? ${Z(t_.step)} : ${Z(e_.step)});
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
  float fold = cut(s.g - .5); vec3 dark = vT.z > .995 ? mix(dull, vec3(.87, .86, .97), b.a * (mane.w > .5 ? .9 : vU.y < .33 ? .45 : 1.)) : mix(mix(dull, .5 * dim[1] + .5, a.a * step(vQ.z, -.5)), vec3(.87, .86, .97), bush * .9), day = mix(mix(dark, vec3(1.), ${Z(.42)}), mix(warm, vec3(1.), vT.z > .995 ? .8 * b.a : vT.y > .995 ? .6 * a.a : .8 * bush), sunny), c = base * mix(dark * (1. - .12 * fold * (1. - l)), day, l * (1. - fold)); c = mix(c, c * mix(vec3(.40, .40, .47), vec3(.50, .32, .32), smoothstep(.10, .25, base.r - base.b)), s.r * .8); c = mix(c, mix(dull, vec3(1.), l * .8) * vec3(.98, .95, .88), s.b * .62);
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
  gl_FragColor = put(air(c, distance(cameraPosition, vW)), 1.);${c0}}`,m0=`${o0}
invariant gl_Position;
void main() { mat4 m = hang(); vec4 w = seen(m, grown()); gl_Position = projectionMatrix * viewMatrix * fore(w); }`,h0=`${o0}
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
${_1(`worn`,`spot.y * ${Z(X)}`)}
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
}`,g0=`precision highp float; uniform vec4 brim, pal[26]; uniform vec3 dim[26]; varying vec3 vC; varying vec4 vL; varying float vZ; ${s0}
/** The inside of a cap: a light band for the sweat, above it six pieces of cloth with a tape over each seam, and the deeper the darker. */
vec3 lining() { vec3 c = pal[8].rgb * dim[8]; float r = length(vL.xz), d = abs(sin(3. * atan(vL.x, vL.z))) * r / 3., w = fwidth(d) + .0006, tape = (1. - smoothstep(.0024, .0024 + w, d)) * min(1., .0024 / w); c *= mix(.92, .56, smoothstep(.02, .115, vL.y)); c = mix(c, c * .6 + .16 * dim[8], tape * smoothstep(.004, .016, r)); return mix(c, mix(pal[8].rgb, vec3(.93, .90, .84), .74) * mix(dim[8], vec3(1.), .3) * .92, smoothstep(.0305, .0285, vL.y)); }
/** The inside of a helmet: dark, with pale pads in a ring and one in the crown. */
vec3 pads() {
  float a = atan(vL.x, vL.z) / 6.2832 * 8., r = length(vL.xz), f = min(.40 - abs(fract(a) - .5), min((vL.y + .115) * 9., (.055 - vL.y) * 9.)), top = .062 - length(vec2(r, max(0., .075 - vL.y))), k = max(smoothstep(-.02, .02, f), smoothstep(-.003, .003, top));
  return mix(pal[23].rgb * dim[23] * .8, vec3(.60, .63, .68) * dim[23] * mix(.95, .72, smoothstep(-.02, .10, vL.y)), k);
}
void main() { gl_FragColor = put(air(vL.w > .001 ? mix(vC, brim.w < 0. ? pads() : lining(), vL.w) : vC, vZ), 1.);${c0}}`,_0=`${o0}
uniform vec3 sun; uniform float sunny;
void main() { vec4 w = seen(hang(), grown()); vec3 to = sunny > .5 ? sun : vec3(.2 * sun.x, .96, .4 * sun.z); vec2 q = w.xz - to.xz * max(0., w.y) / to.y; gl_Position = projectionMatrix * viewMatrix * vec4(q.x, .008, q.y, 1.); }`,v0=(e,t)=>t.reduce((e,[t,n])=>e.split(t).join(n),e),y0=[f0,p0.slice(p0.lastIndexOf(`void main() {`))],b0=[[`abs(tag.x - 1.) < .5`,`false`],[`abs(tag.x - 1.) > .5`,`true`],[`k == 1 && calm > 0.`,`false`],[`k == 1 ?`,`false ?`]],x0=[[`mod(tag.w, 2.) > .5`,`false`],[`mod(tag.y, 8.) > 3.5`,`false`],[`calm > .99 && vR.y > 1.36`,`false`]],S0=[...b0,[`calm < .05`,`true`],[`k == 2 ||`,`false ||`],[`dot(vN, sun), 0.)`,`dot(normalize(mat3(m) * push.xyz), normalize(cameraPosition - vW)), 0.)`]],C0=`float side = facing;`,w0=[[C0,`float side = vS.z;`]],T0=[[`bool head = vT.w > 1.;`,`const bool head = false;`],[`calm < 0.`,`false`],[`vK > .99`,`false`],[`vK < -.5`,`false`],[`vT.z > .995`,`false`],[`vQ.z > .5`,`false`],[`vQ.z < -.5`,`false`],[`vQ.z > -.5`,`true`],[`vQ.x > .004`,`false`],[`gloss < 0.`,`false`],[`gloss >= 0.`,`true`]],E0=[[`head ? vT.w - 2. : vT.w`,`0.`],[`gloss > 0.`,`false`],...T0],ev=`calm > .05 && vQ.z < -.1 && vQ.z > -.5`,tv=`vL * calm > .05`,nv=`abs(vK - .5) < .2`,rv=[[ev,`false`],[tv,`false`],[`vL > 0.`,`false`],[`vQ.z < -.1`,`false`],[`vS.w`,`0.`]],iv=`abs(vP - 1.) < .5`,av=`abs(vP - 2.) < .5`,ov=`abs(vP - 8.) < .5`,sv=[[`abs(vP - 4.) < .5`,`false`],[`abs(vP - 5.) < .5`,`false`]],cv=`dirt > .01`,lv=(...e)=>[iv,av,`abs(vP - 24.) < .5`,ov,`abs(vP - 6.) < .5`].map(t=>[t,String(e.includes(t))]),uv=[...lv(),...sv,[cv,`false`]],dv=[...lv(av).filter(([e])=>e!==av),...sv,[cv,`false`]],fv=[[`abs(vP - 21.5) < .6`,`false`]],pv=(e=[],t=[])=>[[...e,[`int k = kind();`,`const int k = 1;`],[`abs(tag.x - 1.) < .5`,`true`],[`abs(tag.x - 1.) > .5`,`false`],...x0],[...t,...uv,...fv,[nv,`false`],[`vQ.z < -.1`,`true`],[`vF.z > .02`,`false`],[`vT.y > .995`,`false`],...E0]],mv=[[`garbed(1.)`,`false`],[`garbed(2.)`,`false`],[`garbed(3.)`,`false`],[`garbed(8.)`,`false`],[`garbed(14.)`,`false`],[`garbed(24.)`,`false`]],hv={body:[S0,[...mv,[C0,`float side = head ? facing : vS.z;`],[`b > -.026 && dot1 < .004`,`false`],...rv,[nv,`false`],[`vK < -.5`,`false`]]],jersey:[[[`int k = kind();`,`const int k = 1;`],...S0,...x0],[...mv,...w0,...lv(iv),...sv,...fv,...rv,[nv,`false`],[`vF.z > .02`,`false`],[`vT.y > .995`,`false`],...E0]],hands:[[...S0,...x0],[...mv,...uv,...rv,[`vT.y > .995`,`false`],[`vF.x > .995`,`false`],...E0]],limbs:[[...S0,...x0],[...mv,...w0,...fv,[iv,`false`],[ov,`false`],...rv,[nv,`false`],[`vF.z > .02`,`false`],...T0]],shell:[[[`int k = kind();`,`const int k = 8;`],...S0,...x0],[...mv,...lv(ov),...sv,...fv,...rv,[nv,`false`],[`vF.z > .02`,`false`],[`vF.x > .995`,`false`],[`vT.y > .995`,`false`],[`brim.x > 0. && g.y`,`false && g.y`],[`gloss > 0.`,`true`],[`vQ.z < -.5`,`true`],[`vQ.z > -.5`,`false`],...T0.filter(([e])=>!e.startsWith(`vQ.z < -.5`)&&!e.startsWith(`vQ.z > -.5`))]],rest:[S0,[...mv,...uv,...fv,...rv,[nv,`false`],[`calm < 0.`,`false`],[`vK < -.5`,`false`],[`vQ.z < -.5`,`false`]]],civil:[[],[...dv,...fv,[ev,`false`],[`if (vQ.z < -.1 && vQ.z > -.5) { float k = calm`,`if (false) { float k = calm`],[tv,`false`],[nv,`false`],[`vS.w`,`0.`]]],slacks:[[...b0.slice(2),...x0],[...dv,...fv,...rv,[nv,`false`],[`vF.z > .02`,`false`],[`vT.y > .995`,`false`],...T0]],capped:[b0.slice(2),[...uv,...fv,...rv,[nv,`false`],[`calm < 0.`,`false`]]],chest:pv([[`a < .176`,`true`]],[[ev,`false`],[tv,`false`]]),hang:pv([[`h < .001`,`true`]],[[`h < .35`,`true`],[`h > .05`,`false`],[tv,`false`],[`vL > 0.`,`false`],[`.06 + .2 * vL`,`.06`],[`min(1., 3. * vL) * smoothstep(1.03, 1.10, vR.y) * smoothstep(.08, .11, abs(vR.x))`,`0.`]]),shirt:pv([],[[`h < .35`,`true`],[`h < -.82`,`false`]]),lift:pv([[`h < .001`,`false`],[`h > -.01`,`true`]],[[`h < .35`,`false`],[`h > .05`,`true`],[`vL > 0.`,`true`]]),ball:[[...S0,...x0],[...mv,...w0,...uv,...fv,...rv,[nv,`false`],[`vT.y > .995`,`false`],[`vF.x > .995`,`false`],...T0]]};function gv(e){let t=e,n=Object.fromEntries(Object.entries(hv).map(([e,[n,r]])=>[e,new hs({name:e,uniforms:t,vertexShader:v0(f0,n),fragmentShader:p0.replace(y0[1],()=>v0(y0[1],r)),stencilWrite:!0,stencilRef:1,stencilZPass:F})])),r=[...S0,[`k != 1`,`true`],[`k == 1 &&`,`false &&`]],i=(e,n)=>new hs({name:e,uniforms:t,vertexShader:v0(m0,n),fragmentShader:`void main() { gl_FragColor = vec4(1.); }`,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:4}),a=(e,n)=>new hs({name:e,uniforms:t,vertexShader:v0(h0,n),fragmentShader:g0,side:1}),o=(e,n)=>new hs({name:e,uniforms:t,vertexShader:v0(_0,n),fragmentShader:`precision highp float; uniform vec3 gloom; uniform float sunny; void main() { gl_FragColor = vec4(mix(vec3(1.), gloom, sunny > .5 ? 2. * sunny - 1. : .5 - sunny), 1.); }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,blending:5,blendSrc:208,blendDst:200,stencilWrite:!0,stencilFunc:517,stencilRef:1,stencilFail:P,stencilZFail:P,stencilZPass:F}),s={...n,deep:i(`deep`,r),line:a(`line`,r),cast:o(`cast`,r),looseDeep:i(`looseDeep`,[]),looseLine:a(`looseLine`,[]),looseCast:o(`looseCast`,[])};for(let e of[...Object.values(n),s.line,s.looseLine])e.onBeforeCompile=e=>{e.outputColorSpace===`srgb`&&(e.fragmentShader=e.fragmentShader.replace(/vec4 put\(.*/,`vec4 put(vec3 c, float a) { return vec4(clamp(c, 0., 1.), a); }`).replace(c0,`
`))};return s}const _v={cut:[0,4],mark:[4,4],eye:[8,3],brow:[11,3],nose:[14,3],half:[17,1],skin:[18,3],kin:[21,4],mouth:[25,3],jaw:[28,2],form:[30,2]},vv=[`buzz`,`crop`,`crest`,`side`,`fringe`,`curl`,`long`,`fade`,`waves`,`afro`,`twists`,`locs`,`rows`,`braids`,`mullet`,`flow`,`pony`,`bob`,`bald`,`wavy`,`bun`,`coils`],yv=[``,`spot`,`chin`,`freckles`,`tape`,`nose`,`glasses`,`scratch`,`sideburns`,`dimple`,`slit`,`cleft`,`many`,`lip`,`moles`],bv=[``,`down`,`wisps`,`stubble`,`mustache`,`goatee`,`short`,`full`],xv=[0,0,0,0,1,2,3,4,6,7,9,10,11,12,13,14],Sv=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[7,6],[8,9]],Cv=[`AAAAAAAAAAABBBCC`,`AAAAAAABBBBCCCCD`,`AAABBBBBCCCDDDFE`,`BBBCCDDDDDEEFFFF`,`BDDDDDEEEEFFFFFG`,`DDDDEEEFFFFFGGGG`,`DDEFFFFGGGGGGGGG`,`DEFFGGGGGGGGGGGG`],wv=e=>e.split(` `).flatMap(e=>{let[t,n=`1`]=e.split(`*`);return Array(+n).fill(t)}),Tv={A:{cuts:wv(`crop*3 buzz*2 crest*2 side*2 fringe*2 curl long mullet*2 flow*2`),tint:[[6,5],[3,1],[4,4],[5,6],[3,5],[7,4],[2,1],[4,5],[5,5],[8,3],[3,3],[6,4],[2,6]],eyes:[0,3,2,4,6,0,5,7],noses:[0,1,3,7,2,5,0,1],mouths:[0,1,2,3,6,7,2,0]},B:{cuts:wv(`curl*3 fade*3 crop*2 buzz*2 crest side fringe long mullet flow`),tint:[[2,1],[1,0],[3,7],[2,3],[0,0],[1,4],[2,1]],eyes:[0,6,3,4,2,6,5,0],noses:[1,5,0,7,2,1,4,5],mouths:[0,7,3,4,2,1,5,0]},C:{cuts:wv(`fringe*4 crop*3 side*2 buzz*2 crest fade long mullet flow`),tint:[[0,0],[1,0],[0,1],[0,0],[1,1]],eyes:[1,7,6,5,1,0,2,7],noses:[0,3,4,2,0,1,3,4],mouths:[0,1,3,7,4,6,1,2]},D:{cuts:wv(`fade*3 crop*2 fringe*2 buzz*2 curl*2 crest side long mullet flow`),tint:[[0,0],[1,1],[0,1],[2,0],[1,0],[2,3]],eyes:[0,6,5,3,6,1,4,7],noses:[1,5,4,2,0,5,6,3],mouths:[4,0,7,3,5,2,1,4]},E:{cuts:wv(`flow*3 curl*3 fade*3 buzz*2 long*2 crop afro braids`),tint:[[0,0],[1,1],[0,1],[2,0],[1,7]],eyes:[0,5,3,6,2,7,5,0],noses:[4,2,6,1,4,5,2,6],mouths:[4,5,7,3,4,0,5,1]},F:{cuts:wv(`curl*4 fade*3 afro*3 twists*2 buzz rows locs braids`),tint:[[2,3],[1,1],[3,7],[2,2],[0,0],[1,4],[2,1]],eyes:[2,0,3,6,4,0,2,5],noses:[2,4,0,1,6,3,4,5],mouths:[4,7,5,0,1,4,3,7]},G:{cuts:wv(`waves*3 fade*3 buzz*2 afro*2 twists*2 locs*2 rows braids`),tint:[[0,0],[0,1],[1,0],[0,0],[1,1]],eyes:[0,2,3,6,5,4,0,2],noses:[4,6,2,1,4,5,6,0],mouths:[4,5,7,4,1,5,0,7]}},Ev=(e,t)=>e>>>_v[t][0]&(1<<_v[t][1])-1,ey=e=>e*2/3-1,ty=(e,t)=>{let n=(e>>>8^Math.imul(t+1,0x9e3779b1))>>>0;return n=Math.imul(n^n>>>15,0x85ebca6b),(((n=Math.imul(n^n>>>13,0xc2b2ae35))^n>>>16)>>>0)/2**32},ny=[[.7,-.75],[-.75,.6],[.45,.35],[-.2,-.3]];function ry(e){let t=Ev(e,`skin`),n=Ev(e,`kin`),r=Cv[t],i=r[n],a=Tv[i],o=n-r.indexOf(i),[s,c]=a.tint[(o+t*3)%a.tint.length],[l,u]=ny[Ev(e,`form`)],d=Sv[t][Ev(e,`half`)],f=d>6&&s>1&&s<4?1:s,p=xv[Ev(e,`mark`)];return d>4&&(p===3||p===12)&&(p=p===3?14:11),{cut:vv.indexOf(a.cuts[Ev(e,`cut`)]),mark:p,eye:a.eyes[Ev(e,`eye`)],brow:Ev(e,`brow`),nose:a.noses[Ev(e,`nose`)],mouth:a.mouths[Ev(e,`mouth`)],skin:d,hair:f,iris:c,jaw:Math.max(-1,Math.min(1,ey(Ev(e,`jaw`))*.86+(ty(e,3)-.5)*.4)),long:l+(ty(e,4)-.5)*.5,cheek:u+(ty(e,5)-.5)*.5,ear:Math.round((ty(e&33423360,6)*2-1)*100)/100}}const iy={fringe:`side`,curl:`fade`,long:`side`,mullet:`crop`,flow:`crest`,twists:`fade`,locs:`waves`,rows:`waves`,braids:`buzz`,afro:`fade`},ay=[`pony`,`bob`,`wavy`,`wavy`,`pony`,`bob`,`coils`,`bun`],oy=[`pony`,`afro`,`braids`,`coils`,`bun`,`coils`,`locs`,`wavy`],sy={wavy:`bob`,pony:`bun`,braids:`bun`};function cy(e,t,n,r=!1){let i=Math.min(1,Math.max(0,(17.6-n)/3.6)),a=r?0:Math.min(1,Math.max(0,(n-14.6)/3)),o=Math.min(1,Math.max(0,(n-17.6)/8)),s=ty(t,1),c=ty(t,2),l=(e,t=-1.4,n=1.25)=>Math.max(t,Math.min(n,e)),u=n<14.9?0:n<16.9?1:n<21?2:n<38?3:n<55?4:5,d={...e,stage:u,jaw:l(e.jaw-.75*i+.22*a+.38*o-(r?.7:0)),cheek:l(e.cheek+.8*i-.28*a-.25*o+(u>3?.35:0)),long:l(e.long-.55*i+.24*a+.22*o)};if(r&&(d.woman=!0),n<16.4&&c<(n<15.2?.26:.17)&&(d.wire=!0),!r){let t=s+(e.hair<3?.12:-.14);n<21?n>17.4&&t>.82?d.fuzz=2:(n>16.4&&t>.52||n>15.4&&t>.9)&&(d.fuzz=1):d.fuzz=[u>3?0:3,3,0,5,6,3,4,7,3,6][Math.floor(s*10)]}let f=`FG`.includes(Cv[Ev(t,`skin`)][Ev(t,`kin`)]);if(r){let e=(f?oy:ay)[Ev(t,`cut`)&7];d.cut=vv.indexOf(u>4&&c>.35?sy[e]??e:e)}else if(u===3&&c>.45||u>3){let t=vv[e.cut];d.cut=vv.indexOf(u>3&&c>(u>4?.45:.72)?`bald`:iy[t]??t)}return(u>4||u===4&&(r?n>43&&c>.8:s>.55))&&(d.hair=u>4&&!r&&s>.4||u>4&&c>.6?10:9),u>2&&(yv[e.mark]===`tape`||yv[e.mark]===`nose`||yv[e.mark]===`scratch`)&&(d.mark=0),d}function ly(e,t=10){let n=[];for(let r=0;r<e.length-1;r++){let i=e[Math.max(0,r-1)],a=e[r],o=e[r+1],s=e[Math.min(e.length-1,r+2)];for(let e=0;e<t;e++){let r=e/t,c=r*r,l=c*r,u=e=>.5*(2*a[e]+(o[e]-i[e])*r+(2*i[e]-5*a[e]+4*o[e]-s[e])*c+(3*a[e]-i[e]-3*o[e]+s[e])*l);n.push([u(0),u(1)])}}return n.push(e[e.length-1]),n}function Q(e,t,n,r){let i=ly(t),a=i.length-1,o=[],s=[];i.forEach((e,t)=>{let r=i[Math.max(0,t-1)],c=i[Math.min(a,t+1)],l=Math.hypot(c[0]-r[0],c[1]-r[1])||1,u=t/a*(n.length-1),d=Math.min(n.length-2,Math.floor(u)),f=(n[d]+(n[d+1]-n[d])*(u-d))/2,p=-(c[1]-r[1])/l*f,m=(c[0]-r[0])/l*f;o.push([e[0]+p,e[1]+m]),s.push([e[0]-p,e[1]-m])}),e.fillStyle=r,e.beginPath(),o.forEach((t,n)=>n?e.lineTo(t[0],t[1]):e.moveTo(t[0],t[1]));for(let t of s.reverse())e.lineTo(t[0],t[1]);e.closePath(),e.fill()}const uy=(e,t,n,r,i,a,o=0)=>{e.fillStyle=a,e.beginPath(),e.ellipse(t,n,Math.max(.1,r),Math.max(.1,i),o,0,7),e.fill()},dy=.166,fy=[-1,-.8,-.4,.1,.62,1],py=[{w:55,x:105,y:197,up:[11,-12,-30,-33,-23,-3],dn:[11,18,24,25,18,3],lash:1,tip:7,hairs:0,fold:[6,11,9],r:25.5,tall:1.2,under:.5,beams:!0},{w:59,x:107,y:200,up:[13,1,-12,-17,-16,-9],dn:[13,16,17,14,7,-4],lash:1.12,tip:9,hairs:0,r:22.5,tall:1.22,under:.35},{w:53,x:105,y:196,up:[10,-21,-40,-42,-29,3],dn:[10,23,32,33,26,8],lash:.82,tip:5,hairs:0,fold:[6,11,7],r:31.5,tall:1.24,under:.6},{w:56,x:104,y:194,up:[2,-19,-32,-30,-12,15],dn:[2,13,23,27,27,19],lash:.92,tip:6,hairs:0,fold:[6,11,13],r:26.5,tall:1.18,under:.6,beams:!0},{w:58,x:107,y:199,up:[19,-2,-23,-32,-30,-17],dn:[19,23,25,20,9,-9],lash:1.2,tip:10,hairs:0,fold:[5,9,11],r:24.5,tall:1.2,under:.4,beams:!0},{w:57,x:105,y:199,up:[9,-12,-18,-19,-17,-1],dn:[9,18,24,25,19,4],lash:1.28,tip:7,hairs:0,fold:[13,11,6],r:24.5,tall:1.18,under:.55},{w:66,x:111,y:199,up:[14,-4,-21,-26,-20,-6],dn:[14,19,21,19,11,-1],lash:1,tip:11,hairs:0,fold:[12,13,11],r:24.5,tall:1.2,under:.45,beams:!0},{w:41,x:97,y:198,up:[6,-13,-25,-26,-18,1],dn:[6,13,19,20,15,5],lash:1.02,tip:5,hairs:0,r:22,tall:1.16,under:.3}],my=[{w:61,h:15,arch:6,peak:.25,slant:2,y:121},{w:57,h:9.5,arch:13,peak:.15,slant:1,y:117},{w:65,h:24,arch:5,peak:.2,slant:3,y:123,wild:!0},{w:63,h:14,arch:3,peak:.5,slant:13,y:122},{w:43,h:20,arch:6,peak:0,slant:0,y:119},{w:66,h:21,arch:15,peak:.42,slant:7,y:123,wild:!0},{w:58,h:14,arch:9,peak:-.15,slant:-9,y:117},{w:71,h:11.5,arch:2,peak:.3,slant:5,y:125}],hy=[{w:1,full:.5,lift:0,teeth:`up`,like:0,flesh:.3},{w:.86,full:1,lift:1,teeth:`all`,like:1,flesh:.55},{w:1.16,full:.25,lift:5,teeth:`fang`,like:2,flesh:.12},{w:1.06,full:.7,lift:-3,teeth:`all`,like:3,flesh:.35},{w:1,full:1.3,lift:1,teeth:`all`,like:1,flesh:1},{w:1.16,full:1.15,lift:2,teeth:`up`,like:0,flesh:.9},{w:.84,full:.1,lift:0,teeth:`up`,like:0,flesh:0},{w:.93,full:.9,lift:3,teeth:`up`,like:3,flesh:.7}],gy={eye:`open`,open:1,more:0,low:0,knit:0,droop:0,gaze:[0,0],pupil:1,iris:1,lift:0,inner:0,outer:0,close:0,odd:0,blush:0,wet:0,spark:1,free:0},_y={calm:gy,fierce:{...gy,open:.94,low:.2,knit:.7,pupil:.8,iris:.94,lift:15,inner:16,outer:-8,close:8,blush:.22},shout:{...gy,open:1.02,more:2,low:.08,knit:.66,pupil:.66,iris:.88,lift:9,inner:21,outer:-14,close:10,blush:.8},smile:{...gy,eye:`arc`,low:.4,lift:-8,inner:-3,outer:3,blush:.6},sad:{...gy,open:.6,knit:-.66,droop:13,gaze:[2,15],lift:10,inner:-31,outer:11,close:8,blush:.12,wet:.4,spark:.8},shut:{...gy,eye:`shut`,lift:5,inner:-27,outer:12,close:13,blush:.9,wet:1},grit:{...gy,eye:`press`,lift:22,inner:20,outer:-4,close:14,blush:.95},cry:{...gy,open:.94,more:5,low:.06,knit:-.45,droop:7,gaze:[0,-2],pupil:1.05,lift:2,inner:-29,outer:13,close:9,blush:.95,wet:1,spark:1.1},tired:{...gy,open:.26,low:.1,knit:-.2,droop:8,gaze:[0,10],lift:13,inner:-23,outer:7,close:12,blush:.34,spark:.6},joy:{...gy,eye:`arc`,lift:-12,inner:-4,outer:3,blush:.95,wet:1},wow:{...gy,open:1.18,more:13,low:-.12,pupil:.52,iris:.84,lift:-22,inner:-5,outer:2,free:1},sing:{...gy,open:.9,low:.36,knit:.1,gaze:[0,-6],lift:-4,inner:5,outer:-5,close:1,blush:.5,wet:.3,spark:1.35},hum:{...gy},loud:{...gy,eye:`shut`,lift:-9,inner:-5,outer:-2,close:4,blush:.9,wet:.2},moved:{...gy,open:.9,more:2,low:.62,gaze:[0,-5],lift:-9,inner:-8,outer:1,close:3,blush:.95,wet:1,spark:1.5},red:{...gy,open:.8,low:.2,knit:-.34,droop:5,gaze:[0,1],lift:4,inner:-17,outer:6,close:5,blush:.9,wet:.5,spark:1.15},away:{...gy,open:.74,low:.16,knit:-.36,droop:6,gaze:[0,5],aside:17,lift:5,inner:-15,outer:6,close:5,blush:.9,wet:.6,spark:1.1},held:{...gy,open:.8,low:.3,knit:.16,gaze:[0,-2],lift:9,inner:-7,outer:3,close:13,blush:.95,wet:1,spark:1.35},glad:{...gy,open:.8,low:.72,gaze:[0,-3],lift:-3,inner:-19,outer:5,close:4,blush:.95,wet:1,spark:1.5},sure:{...gy,open:.86,low:.3,knit:.24,lift:6,inner:8,outer:-5,close:2,odd:-16,spark:1.1},worry:{...gy,open:1.04,more:2,knit:-.3,droop:5,gaze:[0,2],aside:11,pupil:.8,iris:.95,lift:0,inner:-27,outer:9,close:12,blush:.06,spark:.9},pride:{...gy,open:.86,low:.52,gaze:[0,-3],lift:-8,inner:1,outer:-1,blush:.42,spark:1.35},shame:{...gy,open:.56,low:.06,knit:-.4,droop:9,gaze:[0,17],aside:13,lift:6,inner:-21,outer:8,close:7,blush:1.15,spark:.7}},vy={..._y.cry,eye:`press`,lift:12,inner:-16,outer:9,close:14},yy={..._y.cry,open:.62,more:0,low:.3,gaze:[0,9],droop:11},by={..._y.sing,eye:`shut`,lift:-9,inner:-3,outer:-1,close:2,wet:0},xy={..._y.sing,open:.86,low:.95,knit:0,lift:-11,inner:1,outer:1,blush:.7},Sy={..._y.sad,open:.9,more:2,gaze:[2,9],droop:15},Cy={..._y.smile,eye:`open`,open:.92,low:1.12,lift:-9,inner:2,spark:1.2},wy={smile:{..._y.smile,eye:`arc`,lift:-11,inner:-2,outer:4,blush:.8},pride:{..._y.pride,open:.8,low:.86,lift:-13,inner:3,outer:1,blush:.6},shame:{..._y.shame,open:.5,gaze:[0,24],aside:17,inner:-24}},Ty=(e,t,n)=>e+(t-e)*n,Ey=(e,t)=>{e.beginPath(),t.forEach((t,n)=>n?e.lineTo(t[0],t[1]):e.moveTo(t[0],t[1]))},e2=(e,t,n)=>{Ey(e,t),e.closePath(),e.fillStyle=n,e.fill()},t2=`#19121a`,n2=`#fcfaf5`,r2=`#e2f1ff`,i2=1.05,a2=[0,.8,.64,.3,.04,0],o2=[0,.02,.2,.5,.8,0];function s2(e,t,n,r,i,a){let{x:o,b:s,fine:c}=e,l=t.w,u=Math.min(1,Math.max(0,(s-1.7)/1.2))*Math.min(1,Math.max(0,(e.dark-.4)/.3)),d=t.lash*s*(1-.16*u),f=a&&r.eye===`open`?`shut`:r.eye,p=(t.dn[3]-t.up[3])/60,m=(e,t)=>Ty(t[0],t[5],(fy[e]+1)/2),h=(t,n)=>{e.some&&e2(o,[...ly(t),...ly([...t].reverse().map((e,t)=>[e[0],e[1]-n[5-t]]))],e.line+`1e`)};if(o.save(),o.translate(224+i*t.x,t.y),o.scale(i,1),f===`shut`){let n=fy.map((e,n)=>[e*l*(n===5?1.08:.97),m(n,t.dn)+(t.dn[n]-m(n,t.dn))*.9+3]);h(n,[0,12,19,22,17,2]),Q(o,n,[1.6*d,5*d,8*d,9.6*d,9.4*d,1.4*d],t2);for(let e=0;e<1+t.hairs;e++){let t=.8-e*.22;Q(o,[[l*t,Ty(n[3][1],n[4][1],Math.min(1,(t-.1)/.52))+1],[l*t+5,n[4][1]+7],[l*t+11,n[4][1]+9]],[4*d,3*d,.6*d],t2)}c&&Q(o,n.slice(1).map((e,t)=>[e[0],e[1]-[13,19,22,20,15][t]]),[.6,2.2,2.6,2.2,.6],e.line+`99`),o.restore();return}if(f===`arc`){let n=.7+.34*p,r=(t.up[5]-t.up[0])*.32;Q(o,[[-l*.94,14-r*.3],[-l*.58,-8*n],[-l*.05,-19*n],[l*.52,-12*n+r*.5],[l*1.04,14+r]],[1.8*d,7.6*d,10.8*d,11*d,1.6*d],t2),c&&(Q(o,[[-l*.44,24],[0,28],[l*.52,23]],[.6,2.8,.6],e.line+`88`),t.fold&&Q(o,[[-l*.5,-27*n],[0,-35*n],[l*.6,-27*n]],[.6,2.4,.6],e.line+`80`)),o.restore();return}if(f===`press`){Q(o,[[-l*.92,17],[-l*.5,15],[-l*.05,7],[l*.5,1],[l*1.04,-2]],[2*d,8.4*d,10.8*d,10.4*d,2*d],t2),e.some&&(Q(o,[[l*1.02,-13],[l*1.14,-17],[l*1.3,-26]],[.8,3*s,.6],e.line+`a8`),Q(o,[[l*1.04,11],[l*1.17,15],[l*1.31,24]],[.8,3*s,.6],e.line+`a0`)),c&&(Q(o,[[-l*.86,3],[-l*.35,-4],[l*.4,-13],[l*.92,-16]],[.8,3.4,3,.6],e.line+`b0`),Q(o,[[-l*.7,29],[-l*.1,25],[l*.55,17]],[.6,3,.6],e.line+`99`)),o.restore();return}let g=(r.open<1?1-(1-r.open)*Math.min(1,.6+.4*p):r.open)*(1+u*.85*Math.max(0,.95-p)),_=r.more*(1.4-.4*p),v=r.knit*5,y=Math.max(0,r.knit)*4,b=r.droop+Math.max(0,t.up[0]-t.up[5])*Math.min(.55,r.droop/22),x=(e,t)=>Ty(t[0]+y,t[5]-v+b,(fy[e]+1)/2),S=r.knit>0?a2:o2,C=[0,.7,1,1,.8,0],w=fy.map((e,n)=>[e*l,x(n,t.up)+(t.up[n]-m(n,t.up))*g*(1-Math.abs(r.knit)*S[n])-_*C[n]]),T=fy.map((e,n)=>[e*l,x(n,t.dn)+(t.dn[n]-m(n,t.dn))*(1-r.low)+_*.3*C[n]]),E=ly(w),D=ly(T),O=w[5][1];o.save(),Ey(o,[...E,...[...D].reverse()]),o.closePath(),o.fillStyle=s>2&&e.dark>.5?`#e4dcd8`:`#fbf9f5`,o.fill(),o.clip();let ee=(e,t)=>{Ey(o,[[-l*1.2,-99],...E.map(t=>[t[0],t[1]+e]),[l*1.2,-99]]),o.closePath(),o.fillStyle=t,o.fill()};ee(6+6*p,`#c8c4d9`);let k=t.r*r.iris*(1+(s-1)*.12+(s>2&&e.dark>.5?.12:0)),A=k*t.tall,j=r.gaze[0]-2+i*(r.aside??0),M=Ty(T[3][1]+3-A,(w[3][1]+T[3][1])/2,r.free)+r.gaze[1],N=o.createLinearGradient(0,M-A,0,M+A),P=Math.min(1,Math.max(0,(s-1.7)/1.2));if(N.addColorStop(.08,n[+(P>.5)]),N.addColorStop(.54-.16*P,P>.5?o_(n[1],n[2],.6*P):n[1]),N.addColorStop(1,P>.5?o_(n[2],n[3],.6*P):n[2]),uy(o,j,M,k+1.2,A+1.2,`#120a0d`),uy(o,j,M,k-2.4,A-2.4,N),c){uy(o,j,M+A*.54,k*.6,A*.28,n[2]+`99`),Q(o,[.9,.55,.05,-.45,-.85].map(e=>[j+i*Math.sin(e)*k*.76,M+Math.cos(e)*A*.78]),[.6,4.4,5,3,.6],n[3]+`b0`),o.strokeStyle=n[0]+`70`,o.lineWidth=1.3;for(let e of[-1.1,-.7,-.3,.1,.5,.9])o.beginPath(),o.moveTo(j+Math.sin(e)*k*.48,M+Math.cos(e)*A*.48),o.lineTo(j+Math.sin(e)*k*.84,M+Math.cos(e)*A*.84),o.stroke()}uy(o,j,M-A*.12*P,k*(.45-.06*P)*r.pupil,A*(.45-.08*P)*r.pupil,`#0a0609`),o.save(),o.beginPath(),o.ellipse(j,M,k,A,0,0,7),o.clip(),ee((11+7*p)*(1-.45*P),`rgba(12,7,22,.62)`),c&&uy(o,j+i*k*.1,M-A*.5,k*.7,A*.34,`rgba(122,146,236,.24)`),o.restore(),c&&uy(o,-l*.95,x(0,t.dn),l*.12,5,`rgba(${e.red},.4)`,.5);let F=r.spark*Math.min(1,.45+.55*((T[3][1]-w[3][1])/(1.5*A)));if(s<2.2){let e=Math.max(M-A*.36,Math.max(w[2][1],w[3][1])+k*.4);uy(o,j-i*k*.36,e,k*.26*F,A*.25*F,`#fff`,-.25*i),F>.66&&uy(o,j+i*k*.42,M+A*.44,k*.12*F,A*.12*F,`#ffffffe0`)}else uy(o,j-i*k*.28,Math.max(M-A*.12,w[3][1]+k*.4),k*.24*F,A*.2*F,`#ffffffcc`);if(r.wet){let t=e=>e[1]-(6+4*p)*r.wet*(1-(e[0]/l)**2)-1.5*Math.sin(e[0]*.17);if(e2(o,[...D.map(e=>[e[0],e[1]+3]),...[...D].reverse().map(e=>[e[0],t(e)])],r2+(e.some?`b4`:`88`)),Q(o,D.filter((e,t)=>t%5==0).map(e=>[e[0],t(e)]),[.5,2.6,2.6,.5],`#ffffff`),s<2.2){let e=Math.sqrt(r.wet);uy(o,j+i*k*.5,M-A*.12,k*.17*e,A*.15*e,`#fff`),uy(o,-l*.44,T[2][1]-5*e,7*e,3.2*e,`#fff`,.2),uy(o,l*.5,T[4][1]-5*e,5*e,2.4*e,`#fff`,-.3)}}o.restore();let te=D.length-1,I=(e,t)=>[0,1,2,3].map(n=>{let r=D[Math.round(Ty(e,t,n/3)*te)];return[r[0],r[1]+1.2]});Q(o,I(.97,1-t.under),[.8,3.8*d,3.4*d,.6],`#2c1a20`),c&&Q(o,I(.02,.22),[2.2,2.4,1.6,.6],e.line+`a8`);let ne=o.createLinearGradient(-l,0,l,0);ne.addColorStop(0,`#4a2524`),ne.addColorStop(.34,t2),ne.addColorStop(1,t2);let re=[.4,2,3.8,4.8,5.2,3.6];for(let e=0;e<t.hairs;e++)if(c){let t=.9-e*.2,n=Ty(w[4][1],w[5][1],Math.max(0,(t-.62)/.38))-6*d;Q(o,[[l*t,n+2],[l*t+6,n-2],[l*t+11,n-8]],[4*d,2.6*d,.6*d],t2)}if(Q(o,[...w.map((e,t)=>[e[0],e[1]-re[t]*d]),[l+t.tip,O+t.tip*.3]],[1.2*s,4.2*d,7.8*d,9.8*d,10.8*d,9*d,.8*d],ne),e.some){let n=Math.max(0,1-g)*22*p,i=t.fold??(g<.75?[8,6,4]:null);if(i){let a=e=>9*t.lash+n*[.5,.75,.95,1,.9,.6][e]+(e<3?Ty(i[0],i[1],(fy[e]+1)/1.1):Ty(i[1],i[2],(fy[e]-.1)/.9))*(r.knit>0?1-r.knit*.5:1);g<.8&&h(w,[0,1,2,3,4,5].map(e=>a(e)*[.2,.9,1,1,.92,.2][e])),c&&Q(o,w.slice(1).map((e,t)=>[e[0]*1.02+1,e[1]-a(t+1)]),[.6,2.4,2.9,2.4,.6],e.line+`b8`)}}c&&r.low>1&&Q(o,[[-l*.5,T[2][1]+12],[l*.06,T[3][1]+9],[l*.62,T[4][1]+13]],[.6,3,.6],e.line+`90`),c&&(r.open<.6||r.wet>.5)&&Q(o,[[-l*.5,T[1][1]+15],[-l*.1,T[3][1]+12],[l*.3,T[4][1]+14]],[.6,2.6,.6],e.line+`78`),o.restore()}function c2(e,t,n,r){let{x:i,b:a}=e,o=t.h*(.4+.6*a),s=Math.abs(n.inner)>5&&n.inner*t.slant<0?0:t.slant,c=e=>(n.inner+s)*((1-e)/2)**2+(n.outer-s*.5)*((1+e)/2)**2-t.arch*(1-((e-t.peak)/(e<t.peak?1+t.peak:1-t.peak))**2),l=(e,n=0)=>[e*t.w,c(e)-n];if(i.save(),i.translate(224+r*(107-n.close),t.y+n.lift+(r===1?n.odd:-n.odd*.4)),i.scale(r,1),Q(i,[l(-1.06,-o*.12),l(-.95),l(-.6),l(-.15),l(.3),l(.7),l(1.06)],[o*.12,o*.72,o,o,o*.84,o*.54,o*.04],e.hair),e.fine)for(let[n,r]of(t.wild?[-1.02,-.93,-.82,-.68,-.5,-.28]:[-.98,-.88,-.74]).entries()){let a=o*(t.wild?.7:.6)*(n%2?.78:1),s=l(r),c=l(r+.2),u=Math.hypot(c[0]-s[0],c[1]-s[1]),d=(c[0]-s[0])/u,f=(c[1]-s[1])/u,p=(e,t)=>[s[0]+d*e+f*t,s[1]+f*e-d*t];Q(i,[p(0,o*.1),p(a*.35,o*.44),p(a,o*.44+a*.3)],[o*.24,o*.16,.5],e.hair)}i.restore()}function l2(e,t,n){let{x:r,b:i,line:a}=e,o=n===`shout`||n===`grit`||n===`fierce`;if(r.save(),r.translate(224,303),!e.some)Q(r,t===2?[[-13,6],[0,13],[14,6]]:[[-5,11],[6,13],[15,5]],[1.2*i,3*i,1.2*i],a+`b0`),r.restore();else{if(t===0)Q(r,[[14,-8],[18,3],[11,11],[0,12]],[.8*i,4.4*i,4.4*i,.6*i],a+`d0`),e.fine&&Q(r,[[-16,5],[-12,10],[-8,10]],[.6,2.8,.6],a+`80`);else if(t===1)Q(r,[[10,-54],[12,-36],[17,-13]],[.6,2.2*i,.6],a+`68`),Q(r,[[18,-9],[21,2],[12,10],[1,11]],[1.2*i,4.8*i,4.2*i,.6*i],a+`d0`),e.fine&&Q(r,[[-15,5],[-11,10],[-7,10]],[.6,2.6,.6],a+`80`);else if(t===2){Q(r,[[-10,11],[0,15],[10,11]],[.8*i,4.2*i,.8*i],a+`d0`);for(let e of[1,-1])Q(r,[[e*19,-6],[e*24,3],[e*19,10],[e*14,9]],[.6,3.6*i,3.4*i,.6],a+(e>0?`c0`:`90`))}else if(t===4){for(let e of[1,-1])Q(r,[[e*8,9],[e*15,6],[e*22,9]],[+i,4.8*i,+i],a+`d0`),Q(r,[[e*27,-9],[e*33,2],[e*27,11]],[.6,3.6*i,.6],a+(e>0?`c0`:`98`));Q(r,[[-7,13],[0,15.5],[7,13]],[.6,3.4*i,.6],a+`a0`)}else if(t===5)Q(r,[[8,-66],[15,-50],[16,-32],[21,-12]],[.6,3*i,2*i,.6],a+`88`),Q(r,[[21,-10],[25,2],[15,11],[2,14]],[1.2*i,5*i,4.4*i,.6*i],a+`d0`),e.fine&&Q(r,[[-19,3],[-15,9],[-9,10]],[.6,3,.6],a+`90`);else if(t===6){for(let e of[1,-1])Q(r,[[e*27,-14],[e*36,-3],[e*34,8],[e*24,11],[e*13,7]],[.6,3.8*i,4.8*i,4.2*i,.8*i],a+(e>0?`d0`:`a8`));Q(r,[[-10,13],[0,16],[10,13]],[.6,3.6*i,.6],a+`b0`)}else if(t===7)Q(r,[[8,-60],[10,-34],[13,-14]],[.6,2*i,.6],a+`60`),Q(r,[[14,-10],[16,2],[8,14],[-2,15]],[+i,4.6*i,4.6*i,.6*i],a+`d0`),e.fine&&Q(r,[[-13,2],[-11,8],[-7,10]],[.6,2.4,.6],a+`80`);else{for(let e of[1,-1])Q(r,[[e*5,10],[e*10,7],[e*15,9]],[1.2*i,4.2*i,.8*i],a+(e>0?`d0`:`a0`));Q(r,[[13,-24],[16,-12],[15,-4]],[.6,2.8*i,.6],a+`88`)}if(e.fine&&(uy(r,-4,-6,5,4,`rgba(255,255,255,.36)`,-.4),o&&t!==2&&t!==4&&t!==6))for(let e of[1,-1])Q(r,[[e*22,-13],[e*29,-2],[e*27,9]],[.6,2.8,.6],a+`90`);r.restore()}}const u2={shout:{top:[[-59,-14],[-42,-36],[-9,-44],[27,-41],[58,-18]],low:[[58,-18],[63,14],[51,48],[21,65],[-15,66],[-47,50],[-63,15],[-59,-14]],up:19,down:10,tongue:[-2,62,40]},yell:{top:[[-45,-18],[-31,-39],[-5,-47],[22,-44],[45,-23]],low:[[45,-23],[52,12],[44,47],[19,64],[-13,65],[-40,49],[-52,14],[-45,-18]],up:15,tongue:[0,61,35]},cheer:{top:[[-66,-25],[-38,-31],[-4,-35],[32,-35],[67,-31]],low:[[67,-31],[68,2],[52,38],[22,56],[-14,57],[-46,42],[-66,8],[-66,-25]],up:19,laugh:!0,tongue:[2,58,38]},roar:{top:[[-61,4],[-45,-28],[-11,-41],[27,-39],[60,-2]],low:[[60,-2],[71,22],[63,47],[30,58],[-14,60],[-52,52],[-72,27],[-61,4]],up:18,down:15,tongue:[-2,57,36]},smile:{top:[[-57,-15],[-33,-4],[-4,1],[26,-2],[57,-18]],low:[[57,-18],[50,10],[30,32],[2,40],[-26,34],[-48,12],[-57,-15]],up:15,laugh:!0,tongue:[2,46,27]},grin:{top:[[-58,-18],[-30,-4],[0,0],[30,-4],[58,-20]],low:[[58,-20],[46,8],[22,21],[0,23],[-22,20],[-46,7],[-58,-18]],bite:[[-52,-6],[-26,8],[0,12],[26,8],[52,-8]]},mild:{top:[[-44,-9],[-20,-2],[0,0],[20,-2],[44,-11]],low:[[44,-11],[33,13],[12,24],[-10,23],[-33,12],[-44,-9]],up:12,laugh:!0,tongue:[0,30,18]},joy:{top:[[-63,-26],[-36,-12],[-4,-7],[28,-10],[63,-29]],low:[[63,-29],[58,8],[39,39],[4,52],[-31,43],[-56,14],[-63,-26]],up:17,laugh:!0,tongue:[2,58,34]},glad:{top:[[-55,-22],[-30,-8],[-2,-3],[28,-7],[55,-25]],low:[[55,-25],[48,5],[31,25],[12,31],[-6,28],[-29,31],[-47,9],[-55,-22]],up:14,tongue:[2,38,24]},clench:{top:[[-44,5],[-22,-7],[6,-11],[34,-17],[55,-17]],low:[[55,-17],[58,1],[41,17],[8,21],[-22,19],[-42,13],[-44,5]],bite:[[-43,9],[-20,6],[8,5],[34,1],[57,-8]]},grit:{top:[[-53,11],[-35,-11],[-7,-18],[24,-16],[55,7]],low:[[55,7],[54,23],[32,28],[2,26],[-28,30],[-52,27],[-53,11]],bite:[[-52,18],[-24,7],[2,4],[26,6],[54,15]]},wring:{top:[[-49,17],[-35,-5],[-9,-16],[24,-21],[57,-9]],low:[[57,-9],[60,12],[38,24],[6,27],[-24,31],[-46,30],[-49,17]],bite:[[-49,23],[-23,9],[4,4],[30,-1],[59,1]]},sob:{top:[[-52,14],[-35,-10],[-8,-20],[24,-15],[53,9]],low:[[53,9],[50,27],[30,35],[11,29],[-5,36],[-22,30],[-38,35],[-53,27],[-52,14]],up:11,tongue:[0,40,26]},cry:{top:[[-45,11],[-27,-7],[-3,-13],[23,-9],[46,8]],low:[[46,8],[42,20],[25,24],[10,19],[-4,25],[-19,20],[-33,24],[-45,20],[-45,11]],up:8},tired:{top:[[-39,14],[-25,-6],[-1,-14],[25,-8],[41,11]],low:[[41,11],[40,25],[22,32],[-2,34],[-26,32],[-39,25],[-39,14]],tongue:[1,38,24]},puff:{top:[[-31,8],[-15,-5],[8,-8],[31,5]],low:[[31,5],[29,20],[9,28],[-13,27],[-29,20],[-31,8]],tongue:[0,34,19]},pant:{top:[[-45,7],[-28,-11],[-1,-18],[27,-13],[46,4]],low:[[46,4],[48,25],[28,38],[-2,41],[-30,37],[-46,24],[-45,7]],up:9,tongue:[1,45,28]},sigh:{top:[[-35,8],[-18,-1],[2,-5],[20,-2],[35,7]],low:[[35,7],[23,12],[3,11],[-19,13],[-35,8]]},wow:{top:[[-23,-13],[-9,-22],[9,-22],[24,-12]],low:[[24,-12],[27,11],[14,28],[-10,29],[-24,13],[-23,-13]],up:7,tongue:[0,32,16]},gasp:{top:[[-33,-9],[-14,-16],[11,-16],[34,-11]],low:[[34,-11],[30,9],[14,21],[-12,21],[-30,9],[-33,-9]],up:9,tongue:[0,26,17]},song:{top:[[-33,-9],[-15,-19],[2,-22],[18,-19],[34,-10]],low:[[34,-10],[33,14],[17,34],[-1,38],[-18,34],[-33,14],[-33,-9]],up:9,tongue:[0,41,23]},line:{top:[[-57,-22],[-31,-15],[-2,-12],[30,-15],[59,-24]],low:[[59,-24],[54,8],[33,36],[2,45],[-30,37],[-53,9],[-57,-22]],up:15,laugh:!0,tongue:[1,50,30]}};function d2(e,t,n){if(!e.some)return;let{x:r,b:i}=e;Q(r,t.filter((e,t)=>t%5==0),[+i,1.6*i,1.6*i,+i],`#8b97a8`);let a=e.fine?11:16;for(let e=-Math.floor(n/a)*a+a/2;e<n;e+=a){let n=t.reduce((t,n)=>Math.abs(n[0]-e)<Math.abs(t[0]-e)?n:t);r.fillStyle=`#7f8b9d`,r.fillRect(n[0]-2.5*i,n[1]-2.7*i,5*i,5.4*i),r.fillStyle=`#eef3f8`,r.fillRect(n[0]-1.6*i,n[1]-1.9*i,2.4*i,2.2*i)}}function f2(e,t,n,r){let{x:i,b:a}=e,o=t.top[0][1]>0?0:n.lift,s=e=>[e[0]*r,e[1]-o*(Math.abs(e[0])/55)**2],c=ly(t.top.map(s)),l=ly(t.low.map(s)),u=Math.max(...l.map(e=>e[1])),d=Math.max(...l.map(e=>Math.abs(e[0])))+1;if(e.flesh>0){let t=d*1.03,r=(3+7*n.full)*e.flesh,a=(4+10*n.full)*e.flesh,o=e=>Math.sqrt(Math.max(0,1-(e[0]/t)**2));e2(i,[...c.map(e=>[e[0]*1.03,e[1]-r*o(e)*(1-.3*Math.exp(-((e[0]/9)**2)))]),...l.map(e=>[e[0]*1.03,e[1]+(e[1]>u*.3?a*o(e):0)])],`rgba(${e.lip},${.3+.5*e.flesh})`),e.some&&e.flesh>.4&&uy(i,-d*.12,u+a*.45,d*.26,a*.16,`rgba(255,236,226,.3)`)}i.save(),Ey(i,[...c,...l]),i.closePath(),i.fillStyle=t.bite?n2:`#651722`,i.fill(),i.clip();let f=(e,t)=>e2(i,[...c,...[...c].reverse().map(e=>[e[0],e[1]+t])],e);if(t.bite){let n=ly(t.bite.map(s));e.wire&&d2(e,n.map(e=>[e[0],e[1]-6.5]),d),f(`rgba(120,60,70,.34)`,4*a);for(let e of[1,-1])uy(i,e*d,n[e>0?n.length-1:0][1],8+2*a,16,`rgba(92,30,40,.75)`);if(Q(i,n.filter((e,t)=>t%5==0),[2.2*a,2.8*a,2*a,2.8*a,2.2*a],e.line+(e.fine?`c8`:`a0`)),e.fine)for(let t of[-.3,.26]){let r=n[Math.round((t+1)/2*(n.length-1))];Q(i,[[r[0]+1,r[1]-10],[r[0],r[1]-1]],[.4,2.4],e.line+`70`)}}else{if(uy(i,0,u*.32,d*.76,u*.52,`#33080f`),t.tongue){let[n,a,o]=t.tongue;uy(i,n*r,a,o*r,o*.72,`#c95a59`),e.some&&uy(i,n*r-o*.24,a-o*.36,o*.42,o*.12,`#e78d86`),e.fine&&o>25&&Q(i,[[n*r+2,a-o*.62],[n*r+1,a-o*.1]],[.6,2.6],`#a8433f`)}if(t.up){let r=t.up*(n.teeth===`all`?.9:1)+(a-1)*1.6;if(e2(i,[...c,...[...c].reverse().map(e=>[e[0],e[1]+r*Math.sqrt(Math.max(.05,1-(e[0]/d)**2))])],n2),n.teeth===`fang`&&t.laugh){let e=c[Math.round(c.length*.25)],t=1+(a-1)*.3;e2(i,ly([[e[0]-8*t,e[1]+r*.5],[e[0]-3*t,e[1]+r*.95],[e[0]+.5,e[1]+r*1.36],[e[0]+4*t,e[1]+r*1.02],[e[0]+9*t,e[1]+r*.6]],3),n2)}e.wire&&d2(e,c.map(e=>[e[0],e[1]+r*.52*Math.sqrt(Math.max(.05,1-(e[0]/d)**2))]),d),e.fine&&f(`rgba(120,60,70,.3)`,6)}if(t.down){let e=l.filter(e=>e[1]>u*.62),n=Math.max(...e.map(e=>Math.abs(e[0])))+1;e2(i,[...e,...[...e].reverse().map(e=>[e[0]*.97,e[1]-t.down*Math.sqrt(Math.max(0,1-(e[0]/n)**2))])],`#ebe4de`)}}i.restore(),Q(i,t.top.map(s),[2.6*a,5.4*a,7*a,5.4*a,2.6*a],e.line);let p=t.low.map(s);Q(i,p,e.fine&&p.length<9?[2.6,4.6,4.4,2,1,2,4.4,4.6,2.6]:[2.6*a,4.2*a,4*a,3.4*a,4*a,4.2*a,2.6*a],e.line)}function p2(e,t,n,r,i=0,a=!1){let o=hy[t].like,{x:s,line:c,fine:l}=e,u=e.b<1.5||n===`shout`||n===`joy`||n===`smile`?e.b:e.b*1.18,d=hy[t],f=d.w,p=Ty(1,f,.7),m=c+`70`,h=11+9*d.full,g=e=>e.map(([e,t])=>[e*f,t-d.lift*(Math.abs(e)/45)**2]),_=(9+9*d.full)*Math.min(1,e.flesh*1.4),v=(t,n=h)=>{let r=t<30?Math.max(t,_+5):t+e.flesh*(3+6*d.full);Q(s,[[-n,r],[0,r+2.6],[n,r]],[.6,(2.6+2.2*d.full)*Math.min(u,1.8),.6],m)},y=(t,n=1)=>{if(e.flesh<=0)return;let r=ly(t),i=Math.min(...r.map(e=>e[0])),a=Math.max(...r.map(e=>e[0])),o=(i+a)/2,u=(a-i)/2+1,f=(4.5+7*d.full)*e.flesh*n,p=_*n,m=(e,t)=>Math.max(0,1-((e[0]-o)/u)**2)**t,h=r.map(e=>[e[0],e[1]-f*m(e,.8)*(1-.34*Math.exp(-(((e[0]-o)/8)**2)))]);e2(s,[...h,...[...r].reverse()],`rgba(${e.lip},${.36+.46*e.flesh})`),e2(s,[...r,...[...r].reverse().map(e=>[e[0],e[1]+p*m(e,.62)])],`rgba(${e.dark>.35?e.low:e.lip},${.22+.42*e.flesh+.16*e.dark})`),e.some&&e.flesh>.45&&(uy(s,o-u*.08,r[r.length>>1][1]+p*.56,u*.3,p*.15,`rgba(255,226,214,${.2+.14*e.dark})`),l&&Q(s,h.filter((e,t)=>t%4==0||t===h.length-1),[.5,1.6,1.2,1.6,.5],c+`58`))},b=(t,n,r,i,o)=>{if(a&&o){let[n,r,a]=t,o=5+3.5*u;e2(s,[...ly([n,r,a],6),...ly([a,[r[0]+i*o,r[1]+3],n],6)],c+(e.fine?`3c`:`58`))}Q(s,t,[.6,n*u*(a&&o?1.5:1),.6],c+(a&&o?`d0`:r))},x=(t,r,i,a=1,o=0)=>{if(e.some)for(let e of o?[o]:[1,-1])b([[e*(t-9*a),r-18*a],[e*t,r-3],[e*(t-1),r+13*a]],i,`88`,e,n===`smile`||n===`joy`)},S=e=>{l&&Q(s,[[-15,e+5],[-5,e],[6,e],[15,e+5]],[.6,5,5,.6],c+`38`)},C=()=>{if(Q(s,[[-41,15],[-30,4],[-16,-2],[-4,2],[8,-3],[21,1],[32,5],[42,15]].map(([e,t])=>[e*Ty(1,f,.5),t]),[1.6*u,6*u,5*u,5.6*u,5*u,5.6*u,6*u,1.6*u],c),e.some)for(let e of[1,-1])Q(s,[[e*47*Ty(1,f,.5),6],[e*54*Ty(1,f,.5),15],[e*51*Ty(1,f,.5),26]],[.6,3.6*u,.6],c+`a8`);v(20,15),S(40)};switch(s.save(),s.translate(224,389),n){case`shout`:f2(e,[u2.shout,u2.yell,u2.cheer,u2.roar][o],d,Ty(1,f,.5)),x([84,74,92,90][o],[-10,-12,-18,-2][o],3.4,1.5);break;case`smile`:f2(e,[u2.smile,u2.smile,u2.grin,u2.mild][o],d,p*1.12),x(o===3?68:84*p,-17,3,.9),o!==2&&v(o===3?38:55);break;case`joy`:f2(e,o===3?u2.glad:u2.joy,d,p*1.06),x((o===3?78:86)*p,-22,3.4,1),v(o===3?47:67);break;case`grit`:o%2&&s.scale(r,1),f2(e,o%2?u2.wring:u2.grit,d,p),x(80,-14,5,1.4),v(44,16),S(60);break;case`cry`:i===1?C():(f2(e,i?u2.cry:u2.sob,d,p),v(i?39:47,17),l&&x(i?64:72,i?2:-4,2.6,i?.8:1.1),S(i?54:61));break;case`shut`:C();break;case`tired`:f2(e,[u2.tired,u2.puff,u2.pant,u2.tired][o],d,p),v([46,37,53,46][o],15),l&&x(o===1?52:62,4,2.6,.7);break;case`loud`:f2(e,u2.line,d,Ty(1,f,.5)*1.16),x(86,-16,3,1.2),v(59,15);break;case`sing`:case`moved`:f2(e,u2.line,d,p),x(80*p,-19,3,.9),v(58,15);break;case`hum`:f2(e,u2.song,d,p),x(66*p,-10,2.6,.8),v(51,13);break;case`wow`:f2(e,o%2?u2.wow:u2.gasp,d,p),v(o%2?41:33,12);break;case`fierce`:if(d.teeth!==`all`)s.scale(r,1),f2(e,u2.clench,{...d,lift:0},p),v(38,15),x(73,-18,3.4,1.2,1);else{if(y(g([[-41,5],[-24,0],[-4,1],[18,-1],[42,4]]),.8),Q(s,g([[-41,5],[-24,0],[-4,1],[18,-1],[42,4]]),[1.6*u,6.4*u,4.8*u,6.4*u,1.6*u],c),e.some)for(let e of[1,-1])Q(s,[[e*44*f,1],[e*49*f,8],[e*48*f,16]],[.8,3.6*u,.8],c+`b0`);v(21)}break;case`red`:case`away`:{let t=Ty(1,f,.7),n=[[-35*t,7],[-17*t,1],[1,2.5],[18*t,0],[35*t,6]];if(y(n,.85),Q(s,n,[1.6*u,5.4*u,4*u,5.4*u,1.6*u],c),e.some)for(let e of[1,-1])Q(s,[[e*41*t,2],[e*45*t,9],[e*44*t,16]],[.6,2.8*u,.6],c+`90`);v(22,14);break}case`held`:{let t=Ty(1,f,.6);if(Q(s,[[-45*t,7],[-25*t,0],[0,-1.5],[25*t,0],[45*t,7]],[3*u,7*u,7.6*u,7*u,3*u],c),e.some)for(let e of[1,-1])Q(s,[[e*50*t,-5],[e*56*t,6],[e*51*t,17]],[.6,4*u,.6],c+`b8`);l&&Q(s,[[-20,-12],[0,-15],[20,-12]],[.6,2.6,.6],c+`60`),Q(s,[[-17,17],[0,14],[17,17]],[.6,3.4*u,.6],c+`80`),S(33);break}case`worry`:{s.scale(r,1);let t=Ty(1,f,.6),n=[[-36*t,7],[-19*t,-1],[-2,4.5],[15*t,-2],[35*t,8]];y(n,.8),Q(s,n,[1.6*u,5.8*u,4.8*u,5.8*u,1.6*u],c),e.some&&Q(s,[[42*t,3],[47*t,11],[45*t,19]],[.6,3*u,.6],c+`98`),v(22,13);break}case`shame`:{s.scale(r,1);let t=Ty(1,f,.6),n=[[-22*t,8],[-6*t,1],[12*t,0],[32*t,7]];y(n,.7),Q(s,n,[1.8*u,6*u,5*u,1.8*u],c),e.some&&Q(s,[[39*t,0],[44*t,9],[41*t,18]],[.6,3.4*u,.6],c+`a8`),S(27);break}case`pride`:case`glad`:{let e=Ty(1,f,.7),t=[[-54*e,-12],[-30*e,4],[0,8.5],[30*e,4],[54*e,-12]];y(t,.85),Q(s,t,[2*u,6*u,5.4*u,6*u,2*u],c),x(69*e,-10,3,.8),v(25);break}case`sad`:{let t=Ty(1,f,.8),n=[0,-1.5,1.5,3][o],r=[[-38*t,11+n],[-20*t,2.5],[2,-1.5],[21*t,1],[38*t,11.5+n]];if(y(r),Q(s,r,[1.4*u,5.4*u,3.4*u,5.6*u,1.4*u],c),e.some)for(let e of[1,-1])Q(s,[[e*43*t,6+n],[e*48*t,14+n],[e*46*t,23+n]],[.6,3*u,.6],c+`90`);v(22,14);break}case`sure`:{s.scale(r,1);let t=Math.min(1.35,.8+.2*u),n=[[-35*f,4],[-11*f,8],[15*f,3],[42*f*t,-16*t]];y(n),Q(s,n,[1.4*u,5.4*u,5.4*u,7.8*u*t,2.6*u*t],c),e.some&&b([[47*f*t,-28*t],[53*f*t,-16*t],[49*f*t,-3]],4.4,`b8`,1,!0),v(23);break}default:{let e=[[[-41,-6],[-15,4.4],[10,3.6],[42,-7.5]],[[-34,-3],[-14,.6],[0,3.4],[15,.2],[34,-4]],[[-57,-7],[-28,3],[8,3.4],[58,-9.5]],[[-45,.5],[-22,2.6],[2,3],[24,2.2],[46,-1.5]]][o].map(([e,n])=>[e*(t>3?f*[1.02,1.34,.72,.9][o]:t===1?1.16:1),n]);if(y(e),Q(s,e,e.length>4?[1.8*u,5*u,4*u,5*u,1.8*u]:[1.8*u,5.4*u,2.6*u,5.6*u,1.8*u],c),t===1?Q(s,[[-19,17],[-8,21.5],[8,21.5],[19,17]],[.6,5.4*Math.min(u,1.8),5.4*Math.min(u,1.8),.6],c+`88`):v(22),a&&l){let[t,n]=e[r>0?e.length-1:0];Q(s,[[t+r*4,n-9],[t+r*8.5,n-.5],[t+r*5,n+8]],[.6,3.4*u,.6],c+`a0`)}}}s.restore()}function m2(e,t,n,r,i=0){let{x:a,some:o,b:s}=e,c=s<i2,l=()=>{a.beginPath(),a.moveTo(0,-19),a.bezierCurveTo(3,-8,10,-2,10,6),a.bezierCurveTo(10,19,-10,19,-10,6)},u=e=>{l(),a.bezierCurveTo(-10,-2,-3,-8,0,-19),a.fillStyle=e,a.fill()};if(a.save(),a.translate(t,n),a.rotate(i),a.scale(r,r),a.lineCap=`round`,c){a.save(),a.translate(1.8,2),u(`rgba(112,38,30,.18)`),a.restore();let t=a.createLinearGradient(-4,-19,3,16);for(let[e,n]of[[0,.5],[.5,.3],[.75,.42],[1,.8]])t.addColorStop(e,`rgba(238,247,255,${n})`);u(t),a.strokeStyle=e.line+`70`,a.lineWidth=1.2,a.beginPath(),a.moveTo(-10,7),a.bezierCurveTo(-10,-2,-3,-8,0,-19),a.stroke(),a.strokeStyle=e.line+`b8`,a.lineWidth=1.9,l(),a.stroke(),Q(a,[[-5,11],[1,12.4],[6.4,7.6]],[.6,3.4,.6],`rgba(255,255,255,.9)`),uy(a,-3.8,1.6,2.2,4.8,`#ffffff`,.22)}else u(e.fine?r2+`dc`:r2),o&&(uy(a,1.5,9.5,5.4,3.6,`rgba(255,255,255,.75)`),a.strokeStyle=`rgba(70,96,158,.78)`,a.lineWidth=2.1,l(),a.stroke(),uy(a,-3.6,3,2.3,4.4,`#fff`,.2));a.restore()}function h2(e,t,n,r,i=!1){let{x:a,b:o}=e,s=ly(t,8),c=s.length-1,l=n*(.31+.19*o),u=e=>{let t=Math.min(1,Math.max(0,e))*c,n=Math.min(c-1,Math.floor(t));return[Ty(s[n][0],s[n+1][0],t-n),Ty(s[n][1],s[n+1][1],t-n)]},d=o<i2,f=e=>{let t=i?.12+.5*Math.min(1,e/.5):d?Math.min(1,.3+e/.07)*(.42+.3*Math.exp(-((e/.16)**2))+.07*Math.sin(e*13+n)):.55+.95*Math.exp(-((e/.13)**2))+.08*Math.sin(e*15+n);for(let n of r){let r=(e-n)/(e<n?i?.24:n===1?.1:.12:.03);t+=(n===1?i?1.5:d?1:1.25:d?.45:.75)*Math.exp(-r*r)}return t*l},p=(e,t)=>{let n=u(e-.02),r=u(e+.02),i=u(e),a=Math.hypot(r[0]-n[0],r[1]-n[1])||1,o=f(e)*t,s=r[1]<n[1]?-1:1;return[i[0]+s*(r[1]-n[1])*o/a,i[1]-s*(r[0]-n[0])*o/a]},m=(e,t,n,r=9)=>Array.from({length:r},(i,a)=>p(Ty(e,t,a/(r-1)),n)),[h,g]=u(1),_=f(1),v=e=>[.35,.8,1.3,1.84,2.34,2.79].map(t=>[h+Math.cos(t)*_*e,g+Math.sin(t)*_*1.12*e]),y=[...m(0,1,1,48),...v(1),...m(1,0,-1,48)];if(d){a.save(),a.translate(2,2.4),e2(a,y,`rgba(112,38,30,.13)`),a.restore();let t=a.createLinearGradient(...s[0],h,g+_);for(let[e,n]of i?[[0,0],[.5,.2],[1,.5]]:[[0,.36],[.12,.22],[.5,.12],[.84,.2],[1,.46]])t.addColorStop(e,`rgba(240,248,255,${n})`);e2(a,y,t),Q(a,m(.05,.86,.96,14),[.4,1,.7,1,.4],e.line+`50`),Q(a,[...m(.86,1,.97,4),...v(.98).slice(0,5)],[.4,1.2,2,2.4,1.9,.5],e.line+`a8`),Q(a,m(.03,.34,-.6,8),[.6,1.9,1.4,.5],`rgba(255,255,255,.8)`),Q(a,m(.44,.9,-.6,10),[.5,1.2,1.7,.6],`rgba(255,255,255,.66)`),Q(a,v(.62),[.6,1.8,2.4,2,1.2,.6],`rgba(255,255,255,.72)`);for(let e of r){let[t,n]=p(e,-.34),r=f(e);uy(a,t,n-r*.35,r*.24,r*.42,`#ffffff`,.2)}return}if(e.fine&&(a.save(),a.translate(2.6,1.8),e2(a,y,`rgba(112,38,30,.2)`),a.restore()),e2(a,y,`rgba(${o<1.15?`220,237,255`:`232,244,255`},${Math.min(.96,.76+(o-1))*(i?.62:1)})`),!e.some)return;let b=`rgba(70,92,170,${o<1.15?.72:.5})`;Q(a,m(.03,.46,.96),[.6,1.9*o,1.5*o,.6],b),Q(a,[...m(.55,1,.96),...v(1).slice(0,5)],[.6,1.7*o,1.7*o,2.3*o,2*o,.6],b);for(let[t,n]of e.fine?[[0,.24],[.31,.58],[.66,.9]]:[[0,.9]])Q(a,m(t,n,-.42,6),[.8,3.6*o,2.8*o,.8],`#ffffff`);for(let e of r){let[t,n]=p(e,-.3);uy(a,t,n-(e===1?0:3),l*.42,l*.66,`#ffffff`,.15)}}const g2=[[88,262],[104,275],[121,263],[138,279],[112,251],[97,285],[76,273],[148,262],[126,290],[62,260]],_2=[[34,268],[48,282],[118,306],[146,298],[84,306],[160,284],[40,232],[128,236],[64,82],[110,70],[28,96],[22,296],[92,330]];function v2(e,t){let{x:n,b:r,fine:i,some:a}=e;if(t===`freckles`&&a)for(let[e,[t,i]]of g2.entries())for(let a of[1,-1])uy(n,224+a*(t+(a>0?0:4)),i+(a>0?0:3),(e%3?2.6:3.4)*Math.sqrt(r),(e%3?2.3:2.8)*Math.sqrt(r),`rgba(140,66,38,.5)`);else if(t===`spot`&&r<3)uy(n,315,262,4.3*Math.sqrt(r),4.3*Math.sqrt(r),`#3a2020`);else if(t===`chin`&&r<3)uy(n,164,424,4*Math.sqrt(r),4*Math.sqrt(r),`#3a2020`);else if(t===`scratch`&&r<3){let t=n.createRadialGradient(354,268,2,354,268,30),i=`${Math.round(214-60*e.dark)},${Math.round(72-12*e.dark)},54`;t.addColorStop(0,`rgba(${i},${.38-.24*e.dark})`),t.addColorStop(1,`rgba(${i},0)`),n.fillStyle=t,n.fillRect(320,236,70,64);for(let[t,i,o]of[[108,262,40],[114,271,44],[122,281,30]])Q(n,[[224+t,i],[224+t+o*.5,i-7],[224+t+o,i-10]],[.8,3.4*r,.8],(e.dark>.6?`#a4553f`:`#9c3b30`)+(a?`e0`:`b0`))}else if(t===`many`&&a)for(let[e,[t,i]]of[...g2,..._2].entries())for(let a of[1,-1])uy(n,224+a*(t+(a>0?0:5)),i+(a>0?0:4),(e%3?2.5:3.5)*Math.sqrt(r),(e%3?2.2:2.9)*Math.sqrt(r),e%2?`rgba(150,74,40,.46)`:`rgba(150,74,40,.62)`);else if(t===`moles`&&r<3)for(let[t,i,a]of[[-118,300,3.8],[72,352,3.2]])uy(n,224+t,i,a*Math.sqrt(r),a*Math.sqrt(r),e.dark>.5?`#1c0f10`:`#3a2020`);else if(t===`cleft`&&a)Q(n,[[225,436],[223,446],[225,456]],[.6,4*r,.6],e.line+`a0`);else if(t===`lip`&&r<3)Q(n,[[257,349],[253,360],[255,374]],[.6,3.2*r,1.2*r],e.dark>.5?`rgba(190,132,112,.6)`:`rgba(255,226,212,.75)`),i&&Q(n,[[260,350],[256.4,361],[258,373]],[.4,1.8,.4],e.line+`80`);else if((t===`tape`||t===`nose`)&&r<4){if(n.save(),t===`tape`?(n.translate(96,292),n.rotate(-.22)):(n.translate(225,262),n.rotate(.05),n.scale(1.16,.96)),n.fillStyle=`#efd0a2`,n.strokeStyle=`#8f5a3c`,n.lineWidth=2.4*r,n.beginPath(),n.roundRect(-34,-13,68,26,11),n.fill(),n.stroke(),a&&(n.fillStyle=`#dcb27c`,n.beginPath(),n.roundRect(-11,-9,22,18,3),n.fill()),i){for(let e of[-25,-19,19,25])for(let t of[-4,4])uy(n,e,t,1.4,1.4,`#b08256`);Q(n,[[-28,-8],[-10,-9],[6,-9]],[.6,2.4,.6],`rgba(255,255,255,.6)`)}n.restore()}}function y2(e,t,n){let r=bv[t.fuzz??0];if(!r)return;let i=r===`down`||r===`wisps`,{x:a,b:o}=e,s=i?e.hair:o_(e.hair,m_[t.hair][0],t.hair>8?.72:.42),c=[`shout`,`smile`,`joy`,`sing`,`loud`,`hum`,`moved`,`cry`,`wow`,`tired`].includes(n),l=e=>{let n=Math.sin(e*91.7+t.mouth*7.3)*43758.5;return n-Math.floor(n)},u=(e,t,n)=>ly([[-t,372+n],[-34,356-e*.3],[-11,347-e*.2],[0,352-e*.1],[11,347-e*.2],[34,356-e*.3],[t,372+n],[36,370],[0,c?356:368],[-36,370],[-t,372+n]].map(([e,t])=>[224+e,t]),6),d=(t,n,r)=>{if(e.fine)for(let e=0;e<t;e++){let[t,i,o,c]=n(e);Q(a,[[224+t,i],[224+t+o*.5,i+c*.6],[224+t+o,i+c]],[2.2,1.8,.4],s+r)}};if(r===`down`||r===`wisps`){let t=Math.round((s_(s)>.03?34:44)+30*e.dark+(r===`wisps`?14:0)).toString(16);for(let e of[1,-1]){a.save(),a.translate(224+e*25,361),a.rotate(e*.13),a.scale(1,.34);let n=a.createRadialGradient(0,0,2,0,0,30);n.addColorStop(0,s+t),n.addColorStop(.55,s+Math.round(parseInt(t,16)*.6).toString(16).padStart(2,`0`)),n.addColorStop(1,s+`00`),a.fillStyle=n,a.fillRect(-30,-30,60,60),a.restore()}d(18,e=>{let t=e%2?1:-1,n=8+(e>>1)*4.6+l(e)*2;return[t*n,353+n*.13+l(e+20)*4,t*(2.4+n*.05),8+l(e+60)*3]},r===`wisps`?`70`:`4c`),r===`wisps`&&(d(9,e=>[-16+e*4,432+l(e+9)*7,(e-4)*.7,13],`80`),e.fine||uy(a,224,440,18,9,s+`38`));return}let f=(e,t)=>ly([[-232,180],[-218,240],[-199,e-26],[-166,e+6],[-120,e+t],[-66,372],[-40,366],[0,360],[40,366],[66,372],[120,e+t],[166,e+6],[199,e-26],[218,240],[232,180],[232,520],[0,520],[-232,520],[-232,180]].map(([e,t])=>[224+e,t]),8);if(r===`stubble`){for(let t=0;t<5;t++)e2(a,f(316+9*t,24+2*t).map(e=>[e[0]+(e[1]<330?(e[0]<224?-1:1)*t*2:0),e[1]]),s+(e.dark<.25?`10`:`13`));if(e2(a,u(2,48,2),s+`22`),e.fine)for(let e=0;e<190;e++){let t=(l(e)*2-1)*190,n=348+l(e+300)*160;Math.abs(t)<52&&n>372&&n<412||n<330+Math.abs(t)*.1||Q(a,[[224+t,n],[224+t*1.01,n+5]],[1.6,.6],s+`80`)}return}let p=s+(r===`short`?`cc`:`f2`),m=(t,n,r)=>{if(e.some)for(let e=1;e<n;e++){let i=t[Math.round(e/n*(t.length-1))],s=i[0]<224?-1:1;Q(a,[[i[0],i[1]+5],[i[0]+s*1,i[1]-r*.4],[i[0]-s*3,i[1]-r*(.7+.5*l(e))]],[5*Math.min(o,1.6),3.4*o,.5],p)}};if(r===`mustache`){e2(a,u(9,58,7),s+`e8`),e.fine&&d(20,e=>{let t=-50+e*5.2;return[t,348+Math.abs(t)*.2,t*.16,15]},`ff`);return}if(r===`goatee`){e2(a,u(6,60,8),p);let t=ly([[-62,372],[-66,400],[-58,434],[-34,470],[0,482],[34,470],[58,434],[66,400],[62,372],[47,384],[46,408],[24,424],[0,420],[-24,424],[-46,408],[-47,384],[-62,372]].map(([e,t])=>[224+e,t+(c&&t>395?26:0)]),6);e2(a,t,p),e.fine&&d(16,e=>[-46+e*6,462-Math.abs(e-7.5)*4,(e-7.5)*.4,16],`c0`);return}let h=f(r===`full`?312:326,r===`full`?20:26);a.save(),Ey(a,h),a.closePath(),b2(a,ly([[-50,384],[-26,374],[0,377],[26,374],[50,384],[40,c?440:408],[0,c?452:414],[-40,c?440:408],[-50,384]].map(([e,t])=>[224+e,t]),6));let g=a.createLinearGradient(0,200,0,236);if(g.addColorStop(0,s+`00`),g.addColorStop(1,p),a.fillStyle=g,a.fill(`evenodd`),a.restore(),m(h.slice(10,48),13,10),m(h.slice(64,102),13,10),e2(a,u(r===`full`?9:5,60,8),p),e.fine&&d(26,e=>{let t=-156+e*12.5;return[t,420+l(e)*40-Math.abs(t)*.35,t*.04,17]},r===`full`?`ff`:`b0`),e.fine)for(let t=0;t<34;t++){let n=-186+t*11.3,r=392+l(t+80)*74-Math.abs(n)*.22;Math.abs(n)<54&&r<424||Q(a,[[224+n,r],[224+n*1.012,r+9],[224+n*1.014,r+17]],[.4,2.2,.4],e.hair+(t%3?`66`:`a0`))}}const b2=(e,t)=>{t.forEach((t,n)=>n?e.lineTo(t[0],t[1]):e.moveTo(t[0],t[1])),e.closePath()};function x2(e,t,n){let r=t.stage??2;if(r<3||!e.some)return;let{x:i,b:a,line:o}=e,s=!!t.woman&&r<5,c=s?r===3?`40`:`70`:r===3?`78`:r===4?`a0`:t.woman?`b8`:`d0`,l=(t.woman?r>4?3.4:2.4:r>3?4:3.2)*a,u=n.x+n.w;if(r===3&&!t.woman)for(let t of[1,-1])Q(i,[[224+t*158,300],[224+t*141,322],[224+t*118,337]],[.6,l*1.05,.6],o+`60`),e.fine&&Q(i,[[224+t*(n.x-n.w*.62),n.y+n.dn[2]+12],[224+t*n.x,n.y+n.dn[3]+15],[224+t*(n.x+n.w*.5),n.y+n.dn[4]+13]],[.6,2.4,.6],o+`70`);for(let t of[1,-1])if(Q(i,s?[[224+t*44,322],[224+t*(60+3*r),337],[224+t*(67+3*r),350]]:[[224+t*38,318],[224+t*(62+3*r),342],[224+t*(71+3*r),366+4*(r-3)]],[.6,l,.6],o+c),!(r<4)){if(e.fine)for(let[e,a]of s?[[-5,20],[7,21]]:[[-9,25],[3,28],[15,23]])Q(i,[[224+t*(u+9),n.y+e*.6],[224+t*(u+a),n.y+e*1.5]],[r>4?3.4:2.4,.5],o+c);(e.fine||r>4)&&Q(i,[[224+t*(n.x-n.w*.6),n.y+n.dn[2]+13],[224+t*n.x,n.y+n.dn[3]+17],[224+t*(n.x+n.w*.62),n.y+n.dn[4]+13]],[.6,(r>4?3.6:2.8)*Math.min(a,1.6),.6],o+c),r>4&&Q(i,[[224+t*62,404],[224+t*67,420],[224+t*62,438]],[.6,l,.6],o+`80`)}if(e.fine&&r>3&&!s)for(let[e,t]of r>4?[[58,74],[78,88],[40,52]]:[[70,76],[50,58]])Q(i,[[224-t,e+5],[224-t*.4,e],[224+t*.3,e+2],[224+t,e+6]],[.5,2.6,2.2,.5],o+`58`)}function S2(e,t,n){let{x:r,b:i}=e,a=n===`cry`||n===`tired`||w2.has(n),o=t.y+47;for(let e of[1,-1]){let n=(n,r)=>[224+e*(t.x+n),o+r+(e>0?0:2)];if(e2(r,ly([n(-35,-6),n(-8,-9),n(22,-8),n(43,-3),n(41,8),n(12,11),n(-20,10),n(-37,5),n(-35,-6)],5),`rgba(18,20,30,.86)`),i<2.2)for(let[e,t,a]of[[43,0,9],[40,6,6],[-37,1,-7]])Q(r,[n(e,t),n(e+a,t+1)],[3*i,.6],`rgba(18,20,30,.7)`);if(a)for(let[t,a]of e>0?[[-12,34],[16,20]]:[[4,28]])Q(r,[n(t,8),n(t+2,8+a*.6),n(t+1,8+a)],[4*i,3*i,.6],`rgba(18,20,30,.5)`)}}const C2=e=>e.eye===2||e.eye===6||vv[e.cut]===`long`||vv[e.cut]===`flow`,w2=/* @__PURE__ */ new Set([`red`,`away`,`held`,`glad`]);function*T2(e,t,n,r,i=!1){let a=t.stage??2,o=py[t.eye],s=t.caged&&wy[n]?wy[n]:n===`smile`&&o.beams?Cy:_y[n],c=d_(t.skin),l=t.skin/9,u=hy[t.mouth],d=[1.12,1.05,.96,t.woman?.9:.84,.82,.75][a],f={...o,w:o.w*[1.05,1.02,.99,.96,.94,.93][a],up:o.up.map((e,t)=>Ty(o.up[0],o.up[5],(fy[t]+1)/2)+(e-Ty(o.up[0],o.up[5],(fy[t]+1)/2))*d),r:o.r*[1.08,1.03,.97,.91,.88,.86][a],...t.woman&&{lash:o.lash*1.16,hairs:3,tip:o.tip+4}},p={x:e,b:r,fine:r<1.6,some:r<2.2,line:c.line,hair:m_[t.hair][1],red:c.red,low:c.low,lip:t.woman?c.lip.split(`,`).map((e,t)=>Math.round(Math.min(255,+e*(a>2?[1.08,.74,.86]:[1.02,.84,.93])[t]))).join(`,`):c.lip,flesh:Math.max(l>.7?.55:0,Math.min(1.1,u.flesh+(t.woman?a>2?.62:.45:0)+(l>.6?.08:0))),wire:!!t.wire,dark:l},m=yv[t.mark],h=(t.mouth+t.brow)%2?1:-1,g=(t.brow+t.mouth)%3,_=t.caged?{...p,b:r*1.2}:p,v={...my[t.brow],y:my[t.brow].y+(t.woman?0:[-3,-1,1,5,6,6][a]),h:my[t.brow].h*(t.woman?a>2?.5:.6:[.78,.92,1.05,1.16,1.22,1.26][a])*(s_(m_[t.hair][1])>.1?1.12:1)},y=m===`glasses`&&v.h<15?{...v,h:15}:(t.brow===1||t.brow===6)&&C2(t)&&!t.woman?{...v,h:v.h*1.5}:v,b=(t,n,r,i,a)=>{let o=e.createRadialGradient(0,0,3,0,0,r);o.addColorStop(0,`rgba(${p.red},${a})`),o.addColorStop(.5,`rgba(${p.red},${a*.55})`),o.addColorStop(1,`rgba(${p.red},0)`),e.save(),e.translate(t,n),e.scale(1,i),e.fillStyle=o,e.fillRect(-r,-r,2*r,2*r),e.restore()};for(let t of[1,-1])if(b(224+t*122,272,58,.56,.04+.34*s.blush),p.fine&&s.blush>.65)for(let n of[-1,0,1])Q(e,[[224+t*122+n*16+6,263],[224+t*122+n*16-5,282]],[.8,3,.8],`rgba(${p.red},.55)`);if((n===`cry`||n===`grit`||n===`shut`||n===`joy`||n===`moved`||w2.has(n))&&b(224,297,34,.8,n===`joy`?.2:n===`moved`?.3:.42),w2.has(n))for(let e of[1,-1])b(224+e*f.x,f.y+6,78,.62,s.wet<1?.62:.46),b(224+e*(f.x+6),f.y+30,50,.42,s.wet<1?.5:.34);if(t.black&&S2(p,f,n),y2(p,t,n),x2(p,t,f),l2(p,t.nose,n),v2(p,m),yield,n===`fierce`||n===`shout`||n===`grit`){if(p.some)for(let t of[1,-1])Q(e,[[224+t*13,118],[224+t*7,135],[224+t*12,152]],[.6,4*r,.6],p.line+`b0`);if(p.fine&&n!==`fierce`)for(let[t,r]of n===`grit`?[[176,17],[190,20],[204,15]]:[[186,14]])Q(e,[[224-r,t+3],[224,t-2],[224+r,t+3]],[.6,3.4,.6],p.line+`90`)}if(p.fine&&(n===`cry`||n===`sad`||n===`shut`||n===`tired`||n===`worry`))for(let t of[1,-1])Q(e,[[224+t*29,104],[224+t*21,90],[224+t*24,78]],[.6,3.4,.6],p.line+`80`);for(let e of[1,-1]){let r=n===`cry`?[vy,yy,s][g]:n===`sing`||n===`hum`?[_y.sing,by,xy][g]:n===`sad`&&f.dn[3]-f.up[3]<51?Sy:s;s2(_,f,h_[t.iris],r,e,i),yield;let a=t.caged?1.3:1;c2(_,y,{...r,lift:r.lift*a,inner:r.inner*a,outer:r.outer*a,odd:r.odd*h*a},e)}if(m===`slit`){e.save(),e.globalCompositeOperation=`destination-out`;let t=v.y+s.lift;Q(e,[[358,t-30],[350,t-4],[345,t+24]],[2*r,6.5*r,2*r],`#000`),e.restore(),p.fine&&Q(e,[[361,t-34],[354,t-8]],[.5,2,.5],p.line+`60`)}i||p2(p,t.mouth,n,h,g,m===`dimple`),yield;let x=f.x+f.w,S=.7+.3*r,C=(e,t)=>t.map(([t,n])=>[224+e*t,n]),w=e=>Math.min(191+11*e,222-11*e);if(n===`cry`){let e=f.y+(g?f.dn[5]+7:6),t=f.y+Ty(f.dn[3],f.dn[4],.5)+4,n=t=>[[x-7,e],[x-5,e+40],[x-10,e+92],[x-22,Ty(e+92,t,.5)],[x-38,t]],r=e=>[[f.x-f.w*.86,f.y+f.dn[0]+8],[f.x-f.w*.95,f.y+58],[54,298],[66,Ty(298,e,.5)],[71,e]];g===0?(h2(p,C(h,n(424)),9.5,[.36,1]),h2(p,C(-h,r(344)),7.5,[1])):g===1?(h2(p,C(h,[[f.x+18,t],[f.x+23,t+44],[f.x+17,t+104],[f.x+1,410]]),9.5,[.42,1]),h2(p,C(-h,r(322)),7.5,[1])):(h2(p,C(h,r(414)),9.5,[.4,1]),h2(p,C(-h,n(318).slice(0,4)),7.5,[1]))}else if(n===`shut`){let e=f.y+Ty(f.dn[3],f.dn[4],.4)+6;h2(p,C(h,[[f.x+17,e],[f.x+24,e+46],[f.x+19,e+108],[f.x+4,396]]),11,[.38,1]),m2(p,224-h*(x-6),f.y+f.dn[5]+24,.85*S,h*.25)}else if(n===`grit`){for(let e of[1,-1])h2(p,C(e,[[x-9,f.y+3],[x-1,f.y+30],[x-6,f.y+80],[x-20,f.y+(e===h?156:122)]]),11.5,e===h?[.2,.62,1]:[.22,1]);h2(p,C(-h,[[f.x-f.w*.94,f.y+20],[f.x-f.w*.98,f.y+48],[47,282]]),7.5,[.3,1])}else if(n===`glad`)h2(p,C(h,[[x-6,f.y+5],[x-3,f.y+40],[x-9,f.y+92],[x-24,366]]),9,[.4,1]),m2(p,224-h*(x-3),f.y+21,.95*S,h*.4);else if(n===`worry`)m2(p,224-h*w(S),150,S,h*.12);else if(n===`held`)m2(p,224+h*(x-1),f.y+20,S,-h*.4);else if(n===`red`||n===`away`)h2(p,C(h,[[x-8,f.y+12],[x-6,f.y+46],[x-12,f.y+92]]),6,[1]);else if(n===`moved`)h2(p,C(h,[[x-6,f.y+5],[x-3,f.y+40],[x-9,f.y+92],[x-24,372]]),9,[.4,1]),m2(p,224-h*(x-3),f.y+20,.95*S,h*.4);else if(n===`joy`)for(let e of[1,-1]){let t=e===h;m2(p,224+e*(x+3),f.y+22,(t?1.3:1.05)*S,-e*.5),p.some&&t&&m2(p,224+e*(x+12),f.y+66,.66*S,-e*.16)}else n===`tired`?(h2(p,C(h,[[203,98],[208,142],[205,192]]),11.5,[1],!0),h2(p,C(-h,[[190,338],[179,378],[156,416]]),9.5,[1],!0),r<3.4&&(m2(p,224-h*w(.9*S),152,.9*S,h*.12),m2(p,224+h*118,58,.72*S,-h*.06))):(n===`shout`||n===`fierce`&&t.mouth%2==0)&&(m2(p,224+h*w(S),158,S,-h*.12),p.some&&m2(p,224-h*146,62,.66*S,h*.08))}function E2(e,t){return e.onUpdate=()=>{for(let e of t)e.width=e.height=0},e}const e4=Object.keys(_y);function t4(e,t,n=t){let r=n*1.72,i=Math.floor(r),a=r-i,o=i%8==7,s=o?.12:Math.sin(Math.PI*Math.min(1,a*1.12))**.7;return e===`sing`||e===`hum`?{jaw:-.004+.0135*s,blinks:!0,as:(i*5+(i>>3))%8>4&&!o?`hum`:`sing`}:e===`moved`?{jaw:-.003+.0085*s+7e-4*Math.sin(t*29)*Math.max(0,Math.sin(t*1.9)),blinks:!0}:{jaw:e===`shout`?.0165+.0016*Math.sin(t*23)+.0012*Math.sin(t*9.7):e===`smile`||e===`joy`?.003:e===`cry`?.0012+9e-4*Math.sin(t*31)*Math.max(0,Math.sin(t*2.1)):e===`tired`?.0016+.0012*Math.sin(t*4.2):e===`wow`?.003:e===`loud`?-.002+.018*s+6e-4*Math.sin(t*21):0,blinks:e!==`shout`&&e!==`smile`&&e!==`joy`&&e!==`shut`&&e!==`grit`&&e!==`loud`}}function n4(e,t){let n=typeof document>`u`?new OffscreenCanvas(e,t):document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`,{willReadFrequently:!0})]}function*r4(e,t,{scale:n,bold:r},i=0){let a=[];for(let[o,s]of r.entries()){if(o<i)continue;let[r,c]=n4(448*n>>o,640*n>>o);c.scale(r.width/448,r.height/640),c.save(),c.beginPath(),c.rect(0,0,448,512),c.clip(),yield*T2(c,e,t,s),c.restore(),yield,c.beginPath(),c.rect(0,512,448,128),c.clip(),c.translate(0,380),yield*T2(c,e,t,s,!0),a.push(r),yield}return a}const i4=e=>(e.generateMipmaps=!1,e.minFilter=s,e.magFilter=o,e.anisotropy=2,e);function*a4(e,t,n,r=0){let i=yield*r4(e,t,n,r),a=new Eo(i[0]);return a.mipmaps=i,E2(i4(a),i)}const o4={scale:.5,bold:[1.06,1.2,1.7,2.5,3.6,5]},s4={scale:1.5,bold:[1,1,1.1,1.6]},c4={scale:2.5,bold:[1]},l4=s4.scale*448*1.8/dy,u4={scale:.5,bold:[1.2,1.7,2.5,3.6,5,5]},d4=[[e=>e.skin,10],[e=>e.hair,11],[e=>e.mark,yv.length],[e=>e.iris,8],[e=>e.mouth,8],[e=>e.nose,8],[e=>e.brow,8],[e=>e.eye,8],[e=>+C2(e),2],[e=>+!!e.black,2],[e=>e.stage??2,6],[e=>e.fuzz??0,bv.length],[e=>+!!e.wire,2],[e=>+!!e.woman,2],[e=>+!!e.caged,2]];function f4(e,t){let n=e4.indexOf(t),r=32;for(let[t,i]of d4)n+=t(e)*r,r*=i;return n}const p4=2**46;var m4=class{limit=64e6;safe=1500;twice=!1;live=!1;hand;sent=/* @__PURE__ */ new Map;count=0;wet=[];of(e){return e===2?c4:e?s4:this.twice?u4:o4}small=/* @__PURE__ */ new Map;large=/* @__PURE__ */ new Map;ahead=[];later=[];fresh=[];used=0;open=!0;busy=!1;pace=6;from=0;spent=0;has(e,t,n){return(n?this.large:this.small).get(f4(e,t)+(n===2?p4:0))}quick(e){let t=performance.now();t-this.from>14&&(this.from=t,this.spent=0);let n=this.of(e).scale;return this.spent+this.pace*n*n*.38<8}draw(e,t,n){let r=a4(e,t,this.of(n)),i=performance.now();for(;;){let a=r.next();if(a.done)return this.took(performance.now()-i,n),this.keep(e,t,n,a.value)}}took(e,t){let n=this.of(t).scale;this.spent+=e,this.pace+=(e/(n*n*.38)-this.pace)*.2}keep(e,t,n,r,i=0){let a=this.of(n).scale/2**i,o=performance.now(),s={t:r,from:i,seen:o,worn:0,bytes:286720*a*a*4*1.33};(n?this.large:this.small).set(f4(e,t)+(n===2?p4:0),s),this.used+=s.bytes;for(let e of[this.safe,Math.min(this.safe,120)])if(this.used>this.limit)for(let[t,n,r]of[...this.small].map(([e,t])=>[this.small,e,t]).concat([...this.large].map(([e,t])=>[this.large,e,t])).sort((e,t)=>e[2].seen-t[2].seen)){if(this.used<=this.limit||o-r.seen<e||r===s)break;r.t.dispose(),t.delete(n),this.used-=r.bytes;let i=this.fresh.indexOf(r.t);i>=0&&this.fresh.splice(i,1)}return s}get(e,t,n){if(n===2){let n=this.has(e,t,2);if(n)return this.wear(n)}if(n){let n=this.has(e,t,!0);if(n)return this.wear(n);if(!this.live&&this.quick(!0))return this.wear(this.draw(e,t,!0));this.want(e,t,!0)}let r=this.has(e,t,!1),i;if(r)return this.wear(r);if(!this.live&&this.quick(!1))return this.wear(this.draw(e,t,!1));this.want(e,t,!1);for(let t of[this.large,this.small])for(let n=f4(e,e4[0]),r=0;r<e4.length;r++){let e=t.get(n+r);e&&(!i||e.worn>i.worn)&&(i=e)}if(i||!this.live||n)return this.wear(i??this.draw(e,t,!1));let a=e=>Math.floor(e/32)%110,o=a(f4(e,t));for(let[e,t]of this.small)a(e)!==o||i&&e%32!==e4.indexOf(`calm`)||(i=t);return this.wear(i??this.draw(e,t,!1))}wear(e){return e.seen=e.worn=performance.now(),e.t}crisp(e,t){return!!(this.has(e,t,2)??this.has(e,t,!0))}soon(e,t=!1){for(let[n,r]of e){let e=this.has(n,r,t);e?e.seen=performance.now():this.want(n,r,t,!1)}}expect(e){for(let[t,n]of e)this.has(t,n,!1)||this.later.push({t,l:n,close:!1});this.live&&this.helper()&&this.post()}sheet(e,t){let n=this.has(e,t,!1);return n?n.seen=performance.now():this.want(e,t,!1,!0),n?.t}want(e,t,n,r=!!n){n===2&&(this.limit=Math.max(this.limit,9e7));let i=f4(e,t),a=e=>e.close===n&&f4(e.t,e.l)===i;if(r){let e=this.ahead.findIndex(a);e>0&&!this.busy&&this.ahead.unshift(...this.ahead.splice(e,1))}this.ahead.some(a)||[...this.sent.values()].some(a)||this.wet.some(a)||(r?this.ahead.unshift({t:e,l:t,close:n}):this.ahead.push({t:e,l:t,close:n}),this.live&&this.helper()?this.post():this.work())}helper(){if(this.hand!==void 0)return this.hand;if(this.hand=null,typeof Worker<`u`&&typeof OffscreenCanvas<`u`&&typeof document<`u`)try{let e=new Worker(new URL(
/* @vite-ignore */
new URL(`face-worker-rKqfMVxr.js`,import.meta.url).href,``+import.meta.url),{type:`module`});this.hand=e,e.onmessage=e=>this.got(e.data),e.onerror=()=>{e.terminate(),this.hand=null,this.ahead.unshift(...this.sent.values()),this.sent.clear(),this.work()}}catch{}return this.hand}post(){for(;this.sent.size<2;){let e=this.ahead.shift()??(this.sent.size?void 0:this.later.shift());if(!e)return;this.has(e.t,e.l,e.close)||(this.sent.set(++this.count,e),this.hand.postMessage({n:this.count,...e}))}}got({n:e,sheets:t}){let n=this.sent.get(e);this.sent.delete(e),this.open&&this.hand&&(n&&!this.has(n.t,n.l,n.close)&&this.wet.push({...n,sheets:t}),this.post())}next(e){let t=this.fresh.shift();t&&e.initTexture(t);for(let t of this.wet)if(t.sheets){let{t:n,l:r,close:i,sheets:a}=t,o=i4(ch(a[0].width,a[0].height,a.length));t.sheets=void 0,lh(e,o,a.map((e,t)=>({...e,level:t})),()=>{this.wet.splice(this.wet.indexOf(t),1),this.open?this.keep(n,r,i,o):o.dispose()})}}async work(){if(this.busy)return;this.busy=!0;let e=()=>new Promise(e=>setTimeout(e,14));await e();for(let t;this.open&&(t=this.ahead[0]);this.ahead.splice(this.ahead.indexOf(t),1)){if(this.has(t.t,t.l,t.close))continue;let n=a4(t.t,t.l,this.of(t.close)),r=0;for(let i=performance.now();;){let a=n.next(),o=performance.now();if(a.done){this.took(r+o-i,t.close),this.has(t.t,t.l,t.close)?a.value.dispose():this.fresh.push(this.keep(t.t,t.l,t.close,a.value).t);break}if(o-i>5){if(r+=o-i,await e(),!this.open)return;i=performance.now()}}await e()}this.busy=!1}async ready(e,t,n,r=0){let i=this.of(n),a=r?Math.max(0,Math.min(i.bold.length-2,Math.floor(Math.log2(i.scale*448/dy/r)))):0,o=this.has(e,t,n);if(o){if(o.from<=a)return;o.t.dispose(),this.used-=o.bytes,(n?this.large:this.small).delete(f4(e,t)+(n===2?p4:0))}let s=a4(e,t,i,a);for(let r=performance.now(),i=0;;){let o=s.next(),c=performance.now();if(o.done){a||this.took(i+c-r,n),this.open&&this.keep(e,t,n,o.value,a);return}if(c-r>9){if(i+=c-r,await new Promise(e=>setTimeout(e)),!this.open)return;r=performance.now()}}}dispose(){this.open=!1,this.hand?.terminate(),this.hand=null,this.sent.clear();for(let e of[this.small,this.large]){for(let t of e.values())t.t.dispose();e.clear()}this.fresh.length=this.ahead.length=0,this.used=0}};const h4=1024,g4=`#ff0000`,_4=`#900000`,v4=`#00ff00`,y4=`#0000ff`,b4={front:[0,683,256,341,-.16,.945,.32,.42625],back:[256,683,256,341,.16,.945,-.32,.42625]},x4=[[[[11.8,118.6],[9.1,120.6],[6.7,125.2]],.81,!0],[[[11.8,116.4],[9.5,115.2],[7.2,110.6]],.78,!0],[[[11.7,111.6],[10.2,108.6],[9.7,103.8]],.59,!0],[[[-11.8,119.4],[-9.2,121],[-7.5,125.8]],.71,!0],[[[-11.8,117.4],[-9,115.4],[-6.8,112.2]],.87,!0],[[[-11.6,111.2],[-10.5,107.8],[-10.5,103]],.59,!0],[[[4.6,131.6],[6.6,128.4],[7,124.2]],.43,!0],[[[-11.9,96.2],[-10.5,100.6],[-11,106.4]],1.5],[[[-7.2,96.2],[-7.9,99.6],[-9.6,103.2]],1.25],[[[-3.4,96.2],[-2.9,98.4],[-3.7,101]],.8],[[[2.9,96.2],[3.7,98.8],[3.1,102.6]],1],[[[6.6,96.2],[6.9,100.4],[8.9,106]],1.5],[[[11.4,96.2],[11.1,99.4],[12.6,103.2]],1.1]],S4=[[[[11.8,118.8],[9.3,117],[7.5,112]],.84,!0],[[[-11.8,118.4],[-9.6,115.8],[-8.1,110.2]],.81,!0],[[[11.8,121.4],[9.5,123.4],[7.7,127.4]],.62,!0],[[[-11.8,121.8],[-9.6,123.2],[-7.9,126.4]],.59,!0],[[[11.6,109.6],[9.8,106.6],[9.1,102.6]],.56,!0],[[[-11.6,108.2],[-10.1,105.6],[-9.7,102]],.53,!0],[[[10.6,96.2],[9.7,101.2],[11.2,107]],1.6],[[[5.8,96.2],[5.4,99.2],[3.7,102.8]],1.25],[[[1,96.2],[.4,98.4],[1.3,101.2]],.85],[[[-3.8,96.2],[-4.8,100],[-3.5,105]],1.35],[[[-8.4,96.2],[-9,99.8],[-11.8,103.8]],1.45],[[[-12.6,96.2],[-12.7,98.4],[-13.4,100.6]],.8]],C4=[[[[6.6,94.2],[6.2,91.4],[7.1,88.4]],.8],[[[11.4,94.2],[11.5,90.8],[10.4,87]],.95],[[[-5.2,94.2],[-5.4,91.6],[-4.5,89.2]],.7],[[[-9.8,94.2],[-9.5,90.6],[-10.9,86.6]],1],[[[2.4,94.2],[2.4,92.2],[1.7,90.4]],.5],[[[0,79],[4.2,82.2],[9.6,83.4]],1.2,!0],[[[0,77.4],[5.4,79],[12.4,77.8]],1.35,!0],[[[.8,75.6],[5.2,75.2],[10.4,72.2]],1.05,!0],[[[1.8,72.4],[4.8,70.2],[7.1,65.8]],.8,!0],[[[0,78.6],[-4.6,81],[-10.8,80.4]],1.3,!0],[[[0,76.8],[-4.7,77.6],[-9,75.8]],.95,!0],[[[-.8,75],[-5.6,73.4],[-11.6,69.2]],1.3,!0],[[[-2,71.4],[-4.2,68.2],[-5.6,63.8]],.75,!0],[[[15.4,71],[13.9,63.6],[14.3,56]],.95,!0],[[[-15.6,67],[-14,60.4],[-13.7,54.4]],.9,!0],[[[4,53.6],[8.2,51.6],[13,53]],.95,!0],[[[16.4,49.6],[12.4,47.6],[8.6,48.2]],1.1,!0],[[[3.6,46],[6.8,44.3],[10.8,44.8]],.95,!0],[[[-4,52],[-8.2,50.1],[-12.4,52]],.95,!0],[[[-16.4,48.4],[-12.8,46.6],[-9.4,47.4]],1,!0],[[[-3.8,44.8],[-7.2,43.6],[-10.4,44.4]],.85,!0],[[[6.2,32.8],[6.8,35.6],[5.9,39.8]],.95],[[[9.4,32.8],[9.2,35],[10,37.8]],.7],[[[12.2,32.8],[12.7,36],[12,40.6]],1],[[[14.8,32.8],[14.5,35],[15.2,37.4]],.6],[[[-5.8,32.8],[-6.1,35.4],[-7.3,38.8]],.85],[[[-9.2,32.8],[-8.9,36],[-10,40.9]],1],[[[-12.6,32.8],[-12.2,35.2],[-13,38]],.7],[[[-15,32.8],[-14.8,35.2],[-15.6,38]],.6]],w4=[[[[4.6,94.2],[4.9,91.6],[3.8,89]],.8],[[[12.6,94.2],[12.3,91],[13.5,87.6]],.9],[[[-3.8,94.2],[-3.6,91.8],[-4.6,89.4]],.7],[[[-12.2,94.2],[-12.5,91.2],[-11.6,88.2]],.8],[[[.8,78.4],[5.6,75.2],[12.6,76.8]],1.6,!0],[[[1,75.2],[6,72.2],[11.6,72.6]],1.05,!0],[[[-.8,78.8],[-5.4,75.8],[-11.8,78]],1.5,!0],[[[-1,74.8],[-6.6,71.8],[-12.8,73.4]],1.1,!0],[[[1.4,71.2],[3.8,67.2],[4.9,62.4]],.75,!0],[[[-1.6,70.8],[-3.6,67.4],[-4.3,63.4]],.7,!0],[[[15,71],[12.8,64.2],[12.9,56.6]],.95,!0],[[[-15,68],[-13,61.4],[-13.4,54.8]],.95,!0],[[[3.8,51],[8.4,48.9],[14,50.6]],1.05,!0],[[[16.2,47.8],[11.4,46],[6,47.2]],1.2,!0],[[[3.8,44.8],[7.6,43.5],[11.8,44.6]],.9,!0],[[[-3.8,50.2],[-8.2,48.4],[-13.6,50.4]],1.05,!0],[[[-16.2,47.2],[-11.8,45.6],[-6.8,46.6]],1.2,!0],[[[-4,44],[-7.4,43],[-11,44]],.8,!0],[[[5.6,32.8],[6,36],[5,40.2]],.95],[[[8.8,32.8],[8.5,35.2],[9.4,38]],.75],[[[12,32.8],[12.4,35.6],[11.6,39.8]],.95],[[[15,32.8],[14.6,35.4],[15.4,38.2]],.65],[[[-6,32.8],[-6.4,35.2],[-7.4,38.4]],.85],[[[-9,32.8],[-8.8,35.8],[-9.8,40.4]],.95],[[[-12.4,32.8],[-12.2,35.2],[-13.2,38.6]],.75],[[[-15.2,32.8],[-14.9,35],[-15.7,37.4]],.6]],T4=[[[[8.4,152],[11.4,112],[13.6,66]],1,!0],[[[8.4,172],[13,142],[16.8,114]],.9,!0],[[[8.4,-150],[11.8,-112],[14.4,-62]],1,!0],[[[8.4,-172],[13.4,-144],[17.2,-116]],.9,!0],[[[20.6,96],[17.6,86],[15.2,94]],.85,!0],[[[20.6,18],[18.2,27],[16.4,16]],.6,!0],[[[20.6,-68],[17.8,-78],[15.6,-66]],.85,!0]],E4=[[[[17.6,117.6],[13.6,114.2],[11,108.6]],1.25],[[[17.8,113.4],[14.8,109.4],[13.6,103.6]],1],[[[-17.6,118],[-13.2,114.8],[-10.2,109.6]],1.3],[[[-17.8,112.8],[-15,108.8],[-14.2,103]],.95],[[[17.4,121.2],[14,121.6],[11.4,124.4]],.85],[[[-17.4,120.6],[-14.6,118.8],[-13.2,115.4]],.8],[[[15.8,130.4],[13.4,127.6],[13.2,124.2]],.75,!0],[[[-17.2,127.2],[-12.8,125.8],[-8.2,126.8]],.7,!0],[[[-12.8,95.4],[-11.2,99.4],[-11.8,104.6]],1.35],[[[-7.8,95.4],[-8.4,98.4],[-10.2,101.4]],1.05],[[[-3.6,95.4],[-3,97.8],[-3.9,100.6]],.8],[[[2.6,95.4],[3.4,98.2],[2.7,102]],.95],[[[7,95.4],[7.3,99.2],[9.4,103.8]],1.35],[[[12.4,95.4],[12,98.2],[13.6,101.6]],1],[[[4.4,103.2],[8.4,101.7],[12.6,103.4]],.7,!0],[[[-17,109.8],[-12.8,105.6],[-6.4,103.9]],.95]],e3=[[[[17.6,118.6],[13.4,116.2],[10.2,111.2]],1.3],[[[-17.6,118],[-13.6,115],[-11.2,109.8]],1.3],[[[17.4,112.6],[14.6,108.6],[13.4,103.4]],.95],[[[-17.4,111.8],[-14.6,107.6],[-13.8,102.6]],.9],[[[8.2,126.2],[12.6,125],[17.2,126.8]],.7,!0],[[[-16.4,130.6],[-14,127.4],[-14.2,123.6]],.75,!0],[[[11.4,95.4],[10.5,99.8],[12,105]],1.45],[[[6.2,95.4],[5.8,98.4],[4,101.8]],1.1],[[[1.2,95.4],[.5,97.6],[1.5,100.4]],.8],[[[-4.2,95.4],[-5.2,99],[-3.8,103.4]],1.25],[[[-9.2,95.4],[-9.8,98.8],[-12.6,102.6]],1.3],[[[-13.6,95.4],[-13.7,97.6],[-14.4,99.8]],.7],[[[-1.2,124],[.4,117],[-.6,109]],.7,!0]],t3=[[[[.2,80.6],[4.6,83],[10.8,83.4]],1.15,!0],[[[.4,78.6],[5.2,79.9],[11.6,78.6]],1,!0],[[[-.2,80],[-4.4,81.4],[-8.6,80.6]],1.05,!0],[[[-.4,77.6],[-6.2,78.2],[-13.4,75.4]],1.15,!0],[[[5.2,93.2],[5,90.4],[6.2,87.2]],.7],[[[-9,93.2],[-8.6,91],[-9.8,88.6]],.6],[[[4.4,60.2],[7.2,57.6],[6.4,53.6]],.75,!0],[[[-4.6,59.4],[-7.4,56.8],[-6.8,53]],.7,!0],[[[15.6,57.6],[13.2,55.4],[13.6,52.6]],.7,!0],[[[-15.6,58.2],[-13.2,55.8],[-13.8,52.8]],.7,!0],[[[4.6,40.2],[6.2,41],[8.4,40.6]],.6,!0],[[[-4.6,40.2],[-6.6,41.1],[-8.6,40.6]],.6,!0]],n3=[[[[.6,79.2],[6,76.2],[13.4,77.6]],1.55,!0],[[[1.2,76],[6.2,73.4],[11.2,74]],.9,!0],[[[-.6,79.4],[-5.8,76.6],[-13,78.2]],1.5,!0],[[[-1.2,75.8],[-6.6,73],[-11.8,74]],.95,!0],[[[3.8,49.8],[8.6,47.8],[14.4,49.4]],1.2,!0],[[[16,46.6],[11.2,45],[6.2,46]],1.2,!0],[[[4.2,43.8],[7.8,42.8],[11.6,43.6]],.85,!0],[[[-3.8,49.2],[-8.4,47.4],[-14.2,49.2]],1.2,!0],[[[-16,46.2],[-11.4,44.6],[-6.8,45.6]],1.2,!0],[[[-4.4,43.4],[-7.6,42.4],[-11.4,43.2]],.85,!0],[[[14.8,68],[13,62],[13.4,55]],.8,!0],[[[-14.8,66.6],[-13,60.4],[-13.6,54]],.8,!0]];function*r3(e){let t=document.createElement(`canvas`);t.width=t.height=h4;let n=t.getContext(`2d`,{willReadFrequently:!0});n.fillStyle=`#000`,n.fillRect(0,0,h4,h4),n.globalCompositeOperation=`lighter`,n.lineCap=`round`;let r=(t,r,a,o)=>{let[s,c,l,u,d,f,p,m]=b4[t]??e[t];i=e=>[s+(e[0]/r-d)/p*l,c+u-(e[1]/a-f)/m*u],n.save(),n.beginPath(),n.rect(s,c,l,u),n.clip(),o(Math.abs(l/p/r)),n.restore()},i=e=>e,a=(e,t,r=g4)=>Q(n,e.map(i),[t*.6,t,t,t*.5],r),c=(e,t,r,a=y4)=>{n.strokeStyle=a,n.lineWidth=t,n.setLineDash([...r]),n.beginPath(),e.map(i).forEach((e,t)=>t?n.lineTo(e[0],e[1]):n.moveTo(e[0],e[1])),n.stroke(),n.setLineDash([])},l=(e,t)=>e.forEach(([e,r,a])=>Q(n,e.map(i),a?[0,r*t*.4,r*t*.85,r*t,r*t*.72,r*t*.34,0]:[r*t,r*t*.92,r*t*.6,r*t*.26,0],v4)),u=(e,t)=>{n.fillStyle=t,n.beginPath(),e.map(i).forEach((e,t)=>t?n.lineTo(e[0],e[1]):n.moveTo(e[0],e[1])),n.closePath(),n.fill()},d=(e,t,r)=>{let a=i(e);n.fillStyle=r,n.beginPath(),n.arc(a[0],a[1],t,0,7),n.fill()};yield,r(`front`,100,100,e=>l(x4,e)),yield,r(`back`,100,100,e=>l(S4,e)),yield,r(`sleeve`,100,1,()=>{l(T4,7),c([[19.1,-180],[19.1,180]],1.2,[900,1],_4)}),yield,r(`slaF`,100,100,e=>{l(C4,e),a([[0,94.4],[.1,87],[0,80.4]],1.5),c([[3.1,94],[3.1,88],[2.6,85],[1.5,82.8],[.2,81.9]],1.1,[3,2.4],_4);for(let e of[1,-1])a([[e*9.4,94.2],[e*11.2,90.4],[e*13.4,86.4]],1.6),c([[e*8.8,94],[e*10.6,90.2],[e*12.8,86.2]],1,[3,2.4],_4)}),yield,r(`slaB`,100,100,e=>{l(w4,e),a([[0,94.4],[0,86],[0,76.6]],1.6);for(let e of[1,-1]){let t=e*.3;a([[e*5,88.6+t],[e*8.6,88.3],[e*12.2,88.8+t]],1.8),a([[e*5,88.6+t],[e*5.2,84],[e*5.5,80.6]],1.2,_4),a([[e*12.2,88.8+t],[e*12.2,84],[e*11.9,80.9]],1.2,_4),a([[e*5.5,80.6],[e*8.7,79.2],[e*11.9,80.9]],1.2,_4),d([e*8.6,87.2],1.7,g4)}}),yield,r(`jerF`,100,100,e=>{l(E4,e);for(let e of[1,-1])a([[e*17.2,94],[e*16.6,104],[e*17.2,116]],1.5,_4),c([[e*16.6,94],[e*16,104],[e*16.6,115.6]],1,[3,2.4],_4)}),yield,r(`jerB`,100,100,e=>{l(e3,e),a([[-17.6,130.6],[-9,129.9],[0,129.8],[9,129.9],[17.6,130.6]],1.4,_4),c([[-17.6,129.9],[-9,129.2],[0,129.1],[9,129.2],[17.6,129.9]],1,[3,2.4],_4);for(let e of[1,-1])a([[e*17.2,94],[e*16.6,104],[e*17.2,116]],1.5,_4)});let f=(e,t,r,o,s)=>{let c=(n,i=1)=>{let a=Math.cos(n),s=Math.sin(n),c=(Math.abs(a)**3.2+Math.abs(s)**3.2)**-.3125;return[e+a*c*r*i,t+s*c*o*i]},l=(e,t,n=1)=>Array.from({length:15},(r,i)=>c((e+(t-e)*i/14)*Math.PI/180,n));a(l(185,355),1.7),a(l(20,150),1.1,_4),Q(n,l(200,342,1.045).map(i),[0,.75*s,+s,.75*s,0],v4)};yield,r(`legF`,100,100,e=>{l(t3,e),a([[0,93.8],[.1,88],[0,82]],1.5);for(let e=0;e<4;e++){let t=92.2-e*1.7;a([[-1,t],[1,t+.9]],1.5,y4),a([[1,t],[-1,t+.9]],1.5,y4)}for(let t of[1,-1])f(t*10.4,69,4.4,8,e),f(t*9.95,46.6,3.7,5,e),c([[t*4.2,40.3],[t*10,40],[t*15.8,40.3]],1.1,[900,1],_4)}),yield,r(`legB`,100,100,e=>{l(n3,e),a([[0,93.8],[0,86],[0,77.4]],1.6);for(let e of[1,-1])a([[+e,90.6],[e*7.4,88.2],[e*14,88.9]],1.3,_4),c([[e*4.2,40.3],[e*10,40],[e*15.8,40.3]],1.1,[900,1],_4)}),yield,r(`ear`,100,100,()=>{u(ly([[-.32,155.35],[-.95,155.7],[-1.6,155.4],[-1.92,154.6],[-1.75,153.7],[-1.2,153.05],[-.5,152.85],[.02,153.15],[-.22,153.8],[.02,154.55],[-.32,155.35]],6),v4);for(let e=-4;e<5;e++)Q(n,[[.1,155.5],[-.12,156.3],[-.8,156.88],[-1.65,156.85],[-2.34,156.2],[-2.62,155.2],[-2.5,154.15],[-2.02,153.2]].map(i),[.4,3.8,4.8,5,4.6,4,2.8,.4].map(t=>Math.max(0,t+e)),`#1c0000`)}),yield,r(`cap`,1,1,()=>{c([[1,-.1],[1,1.1]],3,[900,1],g4),c([[.93,0],[.92,.6],[.86,.9]],1.3,[3.4,2.6],_4),c([[-.1,.055],[1.1,.055]],1.3,[3.4,2.6],_4),d([0,.52],4.6,_4),d([0,.52],2.6,g4)});let p=e=>{let t=e[0][0],r=e[e.length-1][0],[a]=i([t,0]),[o]=i([r,0]),s=n.createLinearGradient(a,0,o,0);for(let[n,i]of e)s.addColorStop((n-t)/(r-t),`rgb(0,${Math.round(i*255)},0)`);n.fillStyle=s,n.fillRect(a,0,o-a,h4)};yield,r(`scalp`,1,1,()=>{let e=-6,t=[[e,.46]];for(let n of[15,11,17,12,14,18,11,15,12,17,13,16,12,15])t.push([e+n*.6,.02],[e+n,.46]),e+=n;p(t);for(let[e,t,r,a,o]of[[9,74,20,2,2.2],[34,66,26,-3,1.8],[52,70,8,3,2.2],[79,60,4,2,2],[97,72,34,-2,1.8],[118,58,-8,3,2.2],[139,70,10,-2,2],[160,52,-14,2,2]])Q(n,[[e,t],[e+a*.3,(t+r)/2],[e+a,r]].map(i),[.2,o,.2],`#b00000`)}),yield,r(`lock`,1,1,()=>{p([[0,.44],[.46,0],[1,.46]]),Q(n,[[.3,1.02],[.36,.62],[.47,.3]].map(i),[2.6,2.2,.3],`#b00000`),Q(n,[[.7,.92],[.68,.66],[.62,.44]].map(i),[.3,1.9,.3],`#a00000`)}),yield,r(`shoe`,100,100,()=>{a([[5.6,9.8],[7.6,12.6],[10.3,13.6],[13,12.4],[15,9.6]],2.4),c([[5.8,9],[7.8,11.7],[10.3,12.7],[12.8,11.5],[14.8,8.8]],1.4,[3.6,3]),a([[8,1.2],[7.9,5.4],[8.8,9.6],[10.2,10.4],[11.6,9.6],[12.5,5.4],[12.4,1.2]],2);for(let e=0;e<5;e++){let t=2.4+e*1.5;for(let e of[1,-1])Q(n,[[10.2-e*1.7,t-.35],[10.2,t+.35],[10.2+e*1.7,t+.9]].map(i),[3,4.6,3],y4)}for(let e of[1,-1])c([[10.2+e*2.7,-1.6],[10.2+e*3.2,2.4],[10.2+e*3,6.8]],1.4,[3.6,3])});let m=new Eo(t);return m.minFilter=s,m.magFilter=o,m.anisotropy=4,E2(m,[t])}function i3(e,t){return{...cy(e,t.look,t.frame.age,t.woman),black:(t.gear&ph.black)!==0}}const a3=[[1.537,1,0],[1.552,1.05,1],[1.533,1.25,.2],[1.5285,.9,0],[1.532,1.42,.1],[1.555,1.15,.8],[1.53,1.5,0],[1.549,.86,1]],o3=e=>a3[e.nose]??a3[0],s3=[[0,0,0],[0,.25,.25],[.45,0,-.1],[-.05,-.15,-.5],[.75,-.2,0],[.12,.6,.35],[.95,.05,-.1],[-.25,.35,.55]],c3=[.1,.35,0,.15,.85,.75,-.1,.45];function l3(e){let[t,n,r]=s3[e.nose]??s3[0],i=[.72,.86,1,1.1,1.15,1.2][e.stage??2];return[t,n*i-(1-i)*.9,r*i,(c3[e.mouth]??0)+(e.woman?.12:0)]}const u3=[`hip`,`knee`,`shoulder`,`sleeve`,`elbow`,`twist`],d3=[`palm`,`belly`,`hat`],f3={hip:[`thigh`,`hips`],knee:[`shin`,`thigh`],shoulder:[`arm`,`collar`],sleeve:[`arm`,`collar`],elbow:[`fore`,`arm`],twist:[`hand`,`fore`]};[...gh,...[`L`,`R`].flatMap(e=>u3.map(t=>`${t}${e}`)),...d3];const p3=e=>`${f3[e.slice(0,-1)][0]}${e.slice(-1)}`;function m3(e){if(e in hh)return hh[e].up;if(e===`palm`)return`handR`;if(e===`belly`)return`spine`;if(e===`hat`)return`head`;let t=f3[e.slice(0,-1)][1];return t===`hips`?t:`${t}${e.slice(-1)}`}const h3=[0,1.02,.02];function g3(e){return e in hh?hh[e].at:e===`palm`?[0,0,0]:e===`belly`?h3:e===`hat`?hh.head.at:hh[p3(e)].at}const _3={arm:.107,thigh:.062,short:.034,ahead:.01},v3=(e,t,n)=>e<t?t:e>n?n:e;function y3(e){let t=e.inches*.0254,n=(t+.04)/1.735,r=Math.sqrt(e.lb*.4536/(t*t)/(20.8*n)),i=v3(1+(r-1)*(r>1?1.45:1.2),.86,1.52),a=e.slight?b3(e,i):0;return{tall:n,thick:a?i+a*1e-6:i,...e.woman&&{woman:!0},...a&&{slight:a}}}const b3=(e,t)=>(e.slight??0)*(1-.42*v3((e.age-16)/10,0,1))*(1-.55*v3((t-1.06)/.26,0,1))*(e.woman?.3:1),x3={hips:1.22,spine:1.9,belly:1.9,chest:.92,neck:1.25,collar:.86,arm:1.3,fore:1,hand:.35,thigh:1.42,shin:.95,foot:.3,toe:.3,hip:1.42,knee:1.15,shoulder:.95,sleeve:1.1,elbow:1.18,twist:.65},S3={hips:1.03,spine:.85,belly:.86,chest:.87,neck:.84,collar:.86,arm:.78,fore:.82,hand:.88,thigh:1.02,shin:.93,foot:.88,toe:.88,hip:1.03,knee:.97,shoulder:.82,sleeve:.83,elbow:.79,twist:.84},C3={chest:.085,neck:.06,collar:.12,arm:.13,fore:.06,shoulder:.17,sleeve:.13,elbow:.1,twist:.04,spine:.03},w3=e=>e in hh||!d3.includes(e)?e.replace(/[LR]$/,``):e,T3=(e,t)=>(1+(t.thick-1)*(x3[w3(e)]??0))*(t.woman?S3[w3(e)]??1:1)*(1-(t.slight??0)*(C3[w3(e)]??0)),E3=(e,t)=>{let n=w3(e),r=n===`arm`||n===`shoulder`||n===`sleeve`,i=n===`thigh`||n===`hip`;return((t.thick-1)*(r?_3.arm:i?_3.thigh:0)+(t.woman?r?-.0215:i?.0025:0:0)+(r?(t.slight??0)*-.027:0))*(e.endsWith(`R`)?-1:1)},e6=e=>.055*v3((e.thick-1.08)/.26,0,1.25);function t6(e,t){let n=m3(e),r=g3(e),i=n?g3(n):[0,0,0];if(e===`palm`)return[0,0,0];let a=r[0]-i[0]+E3(e,t);if(e===`neck`||e===`hat`)return[a,r[1]-i[1],r[2]-i[2]];if(e===`head`)return[a,r[1]-i[1]-_3.short,r[2]-i[2]+_3.ahead];if(e===`belly`){let e=e6(t);return[a,r[1]-i[1]-e*.35,r[2]-i[2]+e]}return[a,r[1]-i[1],r[2]-i[2]]}const n6=(e,t)=>t.tall**-.72*(1+.075*v3((17.5-e.age)/3.5,0,1))*(1+.1*v3(t.thick-1,0,.5)),r6=[.7655,-.64344,0];function i6(e,t,n,r,i,a=0,o=!1){let s=w3(e),c=g3(e),l=o&&s===`sleeve`?T3(`armL`,t)*(o===!0?1.07:o):T3(e,t),u=l,d=0,f=1,p=l;if(s===`head`||s===`hat`)u=f=p=n;else if(s===`palm`)u=f=p=1/t.tall;else if(s===`arm`||s===`fore`||s===`sleeve`||s===`elbow`||s===`twist`||s===`shoulder`||s===`hand`){let t=e.endsWith(`R`)?-1:1;u=l+(1-l)*r6[0]*r6[0],f=l+(1-l)*r6[1]*r6[1],d=(1-l)*r6[0]*r6[1]*t}t.woman&&s===`chest`&&(p=l/S3.chest),i[a]=u*r,i[a+1]=d*r,i[a+2]=0,i[a+3]=0,i[a+4]=d*r,i[a+5]=f*r,i[a+6]=0,i[a+7]=0,i[a+8]=0,i[a+9]=0,i[a+10]=p*r,i[a+11]=0,i[a+12]=-(u*c[0]+d*c[1]),i[a+13]=-(d*c[0]+f*c[1]),i[a+14]=-p*c[2],i[a+15]=1}const a6=(e,t)=>(e.gear&ph[t])!==0,o6=e=>e.role===`player`;function s6(e,t,n){let r=(e^Math.imul(t+1,0x9e3779b1))>>>0;return r=Math.imul(r^r>>>15,0x85ebca6b),(((r=Math.imul(r^r>>>13,0xc2b2ae35))^r>>>16)>>>0)%n}const c6=(e,t={})=>({low:[`low${e}`],top:[`top${e}`],tail:e>3?[`tail${e}`]:[],...e>1&&{peek:`peek${e}`},...e>4&&{wide:`wide${e}`},...t}),l6=(e,t=[])=>({low:[`low0`],top:[`top${e}`],tail:t,whole:!0}),u6=[c6(0,{whole:!0}),c6(1),c6(2,{whole:!0}),c6(3),c6(4),c6(5),c6(6),l6(7),{low:[`low0`],top:[`top0`],tail:[],whole:!0},l6(9),l6(10),l6(11,[`tail11`]),{low:[`low0`],top:[`top18`,`top12`],tail:[]},{low:[`low0`],top:[`top18`,`top12`],tail:[`tail13`]},{low:[`low1`],top:[`top1`],tail:[`tail14`]},{low:[`low3`],top:[`top3`],tail:[`tail15`],peek:`peek3`},{low:[`low3`],top:[`top16`],tail:[`tail16`],whole:!0},{low:[`low6`],top:[`top17`],tail:[`tail17`],whole:!0},{low:[`low0`],top:[`top18`],tail:[]},{low:[`low6`],top:[`top17`],tail:[`tail19`],whole:!0},{low:[`low3`],top:[`top16`,`top20`],tail:[],whole:!0},{low:[`low6`],top:[`top17`],tail:[`tail21`],whole:!0}],d6=e=>e.throws===`R`?`L`:`R`;function f6(e,t,n,r){let i=yv[t.mark],a=(...e)=>e.flatMap(e=>[`${e}L`,`${e}R`]),o=[`neck`,`face`,`shoes`,`soles`,`hand_${r.L}L`,`hand_${r.R}R`],s=u6[t.cut],c=n.lid===`head`,l=e=>{o.push(`ears`,...e||!s.whole?s.low:[],...s.tail,...e?[]:s.top)};if(o6(e)){o.push(`pants`,`jersey`,`collar`,`lining`,`belt`,`loops`,`buckle`,`socks`,`studs`,...a(`bare`)),c?(o.push(...s.tail),n.chin&&o.push(`chin`)):l(!1),n.lid!==`none`&&(o.push(`shell`,`edge`,`cage_${e.mask}`),a6(e,`visor`)&&o.push(`visor`));for(let t of[`L`,`R`])for(let n of[`band`,`tape`,`elbow`,`brace`])a6(e,`${n}${t}`)&&o.push(n+t);a6(e,`towel`)&&o.push(`towel`),a6(e,`card`)&&o.push(`card${d6(e)}`)}else{let t=n.cap?T_(e):null;o.push(...w_(e,n)),l(!!t?.covers),t&&o.push(...t.names,...t.covers&&s.peek?[s.peek]:[],...t.covers&&s.wide?[s.wide]:[])}return n.ball&&o.push(`ball`),i===`glasses`&&o.push(`glasses`),i===`sideburns`&&!c&&o.push(`burns`),e1(e,o)}const p6=/^(pants|collar|lining|belt|loops|buckle|towel|socks|shoes|soles|studs|brace|bare|elbow|band[LR]|tape|card|trousers|slacks|cuffs|shirt.+|under|fore|coat|gown|anklet)/,m6=e=>e===`jersey`||e===`shirt`||e===`shirtarm`||e.startsWith(`parka`)||e===`robe`?0:e.startsWith(`hand_`)?1:p6.test(e)?2:e===`shell`?3:4,h6=`#f6f7f9`,g6=`#1d2029`,_6=e=>[`rows`,`braids`].includes(vv[e.cut])?o_(l_[e.skin],o_(m_[e.hair][0],`#17171f`,.45),.52):l_[e.skin],v6=e=>[`buzz`,`waves`,`bald`].includes(vv[e.cut]),y6={fade:-.36,afro:-.36,twists:-.36,locs:-.36,rows:-.43,braids:-.43},b6=e=>[e.jersey,e.trim,e.shell,e.figure,e.pants].find(e=>s_(e)<.12)??`#222838`,x6=e=>({colour:e,stuff:`cloth`}),S6=(e,t=0)=>({colour:e,stuff:`thing`,gloss:t}),C6=e=>[b6(e.suit),h6,g6,s_(e.suit.jersey)>.5?e.suit.trim:e.suit.jersey][s6(e.look,1,4)],w6=(e,t)=>{let n=a6(e,`long`)||a6(e,`sleeveL`)||a6(e,`sleeveR`)?[t,C6(e)]:[t],r=[h6,g6,b6(e.suit)][s6(e.look,6,3)];return[r,h6,g6].find(e=>n.every(t=>c_(e,t)>1.5))??[r,h6,g6].find(e=>c_(e,n[n.length-1])>1.5)??h6},T6=e=>[h6,g6,h6,b6(e.suit)][s6(e.look,3,4)];function E6(e,t){let n=eb(e,t);return o6(e)?t1(e,n):h1(e,t,n)}function eb(e,t){let n=e.suit,r=l_[t.skin],i=m_[t.hair][0],a=v6(t),o={colour:r,stuff:`skin`},s=o6(e),c=s&&a6(e,`gloves`),l=b6(n),u=(t,...n)=>n[s6(e.look,t,n.length)],d=u(2,h6,g6,l,s_(n.trim)>.9?l:n.trim),f=c_(n.side,n.pants)>1.5?n.side:c_(n.trim,n.pants)>1.5?n.trim:o_(n.pants,`#141a2a`,.55);return[o,x6(n.jersey),x6(s||a6(e,`long`)?C6(e):h6),x6(n.trim),S6(s?f:`#23262f`,.12),x6(n.socks),S6(T6(e),.25),S6(u(4,`#e7e9ee`,`#3b404c`)),S6(n.shell,s?.82:0),S6(n.stripe,s?.82:0),{colour:a?o_(o_(i,`#17171f`,.45),r,.12):[`rows`,`braids`].includes(vv[t.cut])?o_(i,m_[t.hair][1],.55):i,stuff:`hair`,gloss:a?-.3:y6[vv[t.cut]]??-.5},S6(`#8b4527`,.1),S6(`#f7f5ef`),S6(`#dfeaf6`,1),S6(`#f3f0e7`),x6(n.edge),x6(h6),S6(n.cage,.45),S6(u(5,h6,h6,g6),.2),x6(w6(e,r)),S6(`#c3c9d2`,.8),c?S6(d):o,c?S6(o_(d,s_(d)>.4?`#aab2c0`:`#8d97a8`,.5)):{colour:f_(t.skin),stuff:`skin`},S6(`#20232d`),x6(s?n.pants:`#2a2e39`),{colour:_6(t),stuff:`skin`,gloss:-.02}]}function tb(e){if(!o6(e))return g1(e);let t=e.suit,n=t.award??t.ink,r=c_(n,`#f5f5ee`)>1.6?`#f5f5ee`:g6,i=T6(e),a=[t.jersey,t.trim,t.side,t.stripe,g6,h6].find(e=>c_(e,i)>1.7)??h6;return[x6(t.figure),S6(t.ink,.8),x6(t.side),S6(n),S6(a),S6(r)]}const nb=e=>[...e].reduce((e,t)=>Math.imul(e,31)+t.charCodeAt(0)>>>0,7),rb=e=>bg(_g[nb(e.logo)%_g.length]);function ib(e){let t=e.suit;if(!o6(e))return v1(e);let[n=-1,r=-1]=xg(t.logo),i=a6(e,`long`);return n1(e,{digits:r_(e.number),logo:[n,r,+!!Sg(t.logo),rb(t)],worn:[t.stripes,t.sleeve,+(c_(t.side,t.pants)>1.12),+!!a6(e,`captain`)],cover:[i||a6(e,`sleeveL`)?1:0,i||a6(e,`sleeveR`)?1:0]})}var ab={about:`Kalam Bold, SIL Open Font License 1.1. Written by art/helmet/letters.py`,cap:380,x:270,g:/* @__PURE__ */ JSON.parse(`{" ":[192],"!":[239,[2053,64,2076,90,2099,90,2130,36,130,23,2130,16,2113,0,105,0,2090,0,2053,38],[104,397,2104,412,2136,412,2187,368,187,358,2187,324,2140,118,124,118,2110,118,2084,146,84,161,2082,166,2092,220,2104,332]],"\\"":[242,[172,434,2172,441,2188,441,2221,416,221,412,2221,382,2202,264,188,264,2182,264,2163,280,163,287,2163,288,2172,392],[68,434,2068,441,2084,441,2116,416,116,412,2116,381,2098,264,82,264,2076,264,2058,280,58,287,2058,288,2068,392]],"#":[390,[214,292,2246,294,258,294,2266,334,266,360,2266,374,282,374,2295,374,2336,341,336,322,2336,314,332,294,334,294,2370,294,2382,285,2384,280,384,275,2384,256,318,246,2310,214,292,150,312,150,2335,150,2358,144,2362,138,362,130,2362,109,278,98,2264,48,2240,-2,228,-2,2218,-2,2207,24,206,40,2203,48,213,92,2175,87,155,84,2142,38,2126,-2,116,-2,2105,-2,2090,30,89,52,2087,56,90,74,2058,69,53,69,2044,68,2031,96,31,109,2031,128,106,139,2120,196,126,221,2080,214,2066,214,2052,240,52,254,2052,274,140,285,2149,332,149,360,2150,374,2178,374,2219,341,219,322,2219,314],[172,146,2204,148,226,148,2239,200,247,238,2234,236,197,231,2192,210]],"$":[296,[105,64,2120,128,126,154,2087,180,2043,223,2043,262,2052,298,59,306,2074,324,2146,360,180,370,2200,422,214,422,2231,421,230,394,2230,383,227,372,2240,364,2256,325,2256,294,245,294,2242,294,2226,299,2213,299,206,298,2191,245,179,200,2266,142,266,87,2267,48,2179,-2,126,-7,2114,-44,104,-44,2098,-44,2088,-30,2088,-21,90,-6,2056,0,2016,48,2016,106,29,106,2044,106,60,85,2066,77,2088,64,100,64],[109,253,2109,246,142,225,2144,238,154,282,2109,263],[199,92,2199,105,161,131,2150,92,144,66,2199,72]],"%":[496,[388,204,2408,204,2438,170,2451,130,451,115,2451,74,2389,0,348,0,2324,0,2290,55,2290,120,2350,204],[350,90,2350,60,362,60,2369,60,2394,90,394,112,2394,128,2385,144,383,144,2374,144,2350,104],[378,397,2388,397,2412,355,2406,330,2386,300,372,283,2316,210,276,155,2184,34,2148,-6,143,-4,2132,-2,2116,18,2120,36,2144,76,2191,142,210,168,2279,263,305,298,2279,285,2220,272,202,276,2203,266,203,260,2203,218,2140,144,100,144,2075,144,2042,199,2042,264,2102,348,140,348,2152,348,2166,340,170,338,2181,331,190,328,2209,324,2271,344,298,358,2370,397],[102,234,2102,204,114,204,2121,204,2146,235,146,256,2146,274,2136,288,134,288,2126,288,2102,248]],"&":[393,[246,78,2278,56,2337,56,2357,49,357,40,2357,23,2324,4,294,4,2246,4,198,48,2115,-2,74,-2,2050,-2,2002,50,2,70,2002,86,31,114,2056,138,2098,174,2103,178,105,179,2083,229,2082,308,2144,363,190,363,2231,363,248,326,2256,306,256,288,2256,240,177,166,2186,148,200,126,2218,138,255,164,2322,210,330,210,2354,210,354,184,2354,170,2292,111],[186,276,2186,302,170,302,2161,302,156,292,2146,272,156,226,2186,257],[73,58,2092,58,154,96,2146,106,133,126,2081,80,2070,65,2070,58]],"'":[110,[74,434,2074,441,2091,441,2129,416,129,412,2129,401,2116,328,2092,260,84,264,2078,264,2060,280,60,287,2060,288,2074,395]],"(":[239,[2267,444,2288,425,2288,403,2261,376,2220,347,2173,301,2132,250,2106,172,2106,97,2132,46,2169,16,2206,-8,2232,-28,232,-38,2232,-50,216,-50,2172,-50,2090,-2,2036,86,2036,187,2071,284,2123,358,2183,414,2236,444]],")":[265,[228,308,2228,246,2189,128,2132,44,2066,-20,2012,-52,1,-52,1981,-52,-19,-40,1981,-26,27,16,2070,57,112,120,2132,150,2158,233,2158,304,2142,342,2119,364,2096,380,2080,397,2080,427,2102,446,121,446,2161,446,2228,359]],"*":[188,[116,347,114,394,2114,403,2127,403,2148,387,2148,378,2140,352,140,349,2148,354,2179,381,2187,381,2201,370,2201,356,147,331,2152,326,2177,312,2194,301,194,298,2194,294,2186,288,2174,288,2146,303,136,312,2133,294,2122,258,2112,258,2102,268,2102,275,2106,292,2111,312,112,314,2102,306,2067,288,2056,288,2046,298,46,302,2046,304,2070,315,2100,328,106,332,2087,340,2048,371,2048,384,54,384,2066,384,2094,376,94,370,2094,366,2108,351]],"+":[300,[140,286,2140,302,155,302,2170,302,2216,260,2216,238,208,199,2240,200,258,200,2316,200,316,186,2316,154,194,141,193,134,2178,72,2166,36,158,36,2146,36,2116,65,116,79,2116,80,126,136,2090,134,66,134,2050,134,2028,163,2028,190,43,190,2079,190,126,195,136,196,2140,239]],",":[131,[110,10,2110,-30,2050,-112,25,-112,2010,-112,10,-102,2010,-97,20,-82,2052,-38,52,-15,2052,-4,2034,12,2016,24,2016,42,2045,71,2079,71,2110,32]],"-":[266,[248,168,2248,154,218,146,2194,139,2132,126,111,121,2067,110,2047,110,2025,138,25,150,2025,164,2142,184,210,184,2248,184]],".":[118,[72,-2,2056,-2,2016,36,2016,65,2042,94,2067,94,2099,38,99,23,2099,16,2080,-2]],"/":[141,[36,-40,2026,-40,1998,-5,1998,23,2055,175,2135,374,2149,414,150,418,2152,426,154,426,2159,428,162,428,2172,428,2210,380,210,364,2210,350,2189,296,180,276,2144,192,126,146,2049,-40]],"0":[256,[188,260,2188,308,174,308,2166,308,2138,272,2110,219,2090,147,90,115,2090,67,106,67,2120,67,2158,134,2188,227],[2197,61,2138,6,2070,6,2016,78,2016,162,2046,257,2090,328,2147,374,174,374,2213,374,2259,318,259,266,2259,230,2236,141]],"1":[151,[148,324,2148,292,2130,214,2114,153,2102,96,2094,60,88,42,2077,6,64,6,2052,6,2023,36,2023,60,2045,146,2068,286,68,361,2068,376,2097,376,2148,334]],"2":[292,[90,74,2180,91,2272,91,272,71,2272,52,2114,8,72,8,2054,8,2004,53,4,70,2004,82,68,134,2094,156,2148,205,2185,256,2185,296,166,296,2152,296,2129,275,2116,254,114,254,2100,254,2061,282,61,292,2061,321,2122,372,2207,372,2256,320,256,280,2256,225,2162,115]],"3":[274,[76,178,76,180,2076,186,82,190,2088,198,2126,226,2160,250,2187,284,187,300,2187,306,182,306,2166,306,2105,274,2088,274,2051,309,51,318,2051,332,2098,358,2158,372,182,372,2214,372,2263,324,2263,272,2218,215,186,192,2256,177,256,129,2256,98,2185,40,2085,6,40,6,1986,6,-14,30,1986,42,76,69,2110,78,2166,112,166,129,2166,138,2146,149,134,150,2096,155,84,164,2076,169]],"4":[272,[209,290,2222,290,2264,252,264,240,2264,212,2193,-9,175,-9,2166,-9,2142,20,2142,40,2147,62,2152,82,2164,118,168,128,2132,116,2062,116,2024,154,24,186,2024,209,2073,303,2133,378,2158,378,2186,353,2186,332,2092,198,92,186,2092,182,2096,178,104,178,2120,178,2184,206,187,206,2194,242,194,274,2194,290]],"5":[253,[196,370,2288,370,288,348,2288,338,272,331,2254,322,2202,310,2170,303,2152,298,2134,262,2134,240,2154,218,2182,196,196,184,2230,155,230,126,2230,80,2140,4,2054,4,1994,51,-6,80,1994,90,2000,104,2012,104,22,95,2052,67,2098,67,2151,105,151,124,2151,141,118,164,2104,173,2076,195,2056,229,2056,277,2104,362,2144,370]],"6":[271,[2188,216,2256,172,2256,116,2206,52,2125,8,2050,8,2006,55,2006,122,2053,222,2114,308,2175,371,2205,371,2237,354,237,344,2237,338,2212,305,2159,242,144,222],[94,73,2126,73,2176,116,176,139,2176,152,2142,174,112,178,2077,126,77,94,2077,73]],"7":[236,[167,304,88,297,2075,297,2042,340,42,352,2042,370,150,370,2210,370,218,363,2230,352,2250,311,250,294,2250,284,2228,244,2216,222,2194,184,2176,153,2144,94,2123,55,112,36,2091,0,2068,0,2046,28,2046,60,2090,140,115,180,2184,286,184,299,2184,304]],"8":[295,[296,298,2296,252,213,179,2253,138,253,98,2253,64,2160,8,113,8,2092,8,2035,50,35,74,2035,118,113,182,2090,200,2063,223,2039,254,2039,282,2048,314,56,314,2062,314,2073,304,2090,284,2100,274,2120,258,2130,248,2160,226,162,223,2194,248,2228,283,2228,310,211,310,2188,310,2134,280,2116,280,2090,300,90,310,2090,334,2158,372,212,372,2250,372,2296,336],[183,110,2183,122,165,140,2118,103,109,90,2104,84,2104,77,2117,67,120,67,2138,67,2183,93]],"9":[253,[250,248,2250,232,237,214,2222,178,2211,144,2186,48,2168,-2,159,-2,2136,-2,136,56,2136,94,150,148,2128,140,110,140,2087,140,2033,196,33,218,2033,254,2072,329,2132,378,2193,378,2225,330,225,301,2225,284,222,274,2244,270,248,254,2250,252],[164,254,166,288,2166,298,2160,314,156,314,2144,314,2094,242,94,218,2094,210,2107,197,2126,197,2152,214,2166,228,178,244,2164,246]],":":[123,[2120,160,2108,143,2084,143,2046,202,2046,234,2064,268,72,268,2091,268,2120,194],[2098,12,2086,-5,2062,-5,2024,54,2024,86,2041,120,50,120,2068,120,2098,46,98,24]],";":[153,[111,13,2111,-26,2050,-109,26,-109,2010,-109,10,-98,2010,-94,21,-79,2052,-34,52,-12,2052,4,2017,25,2017,46,2046,74,2080,74,2111,36],[112,143,2098,143,2060,202,2060,234,2077,268,86,268,2099,268,2122,228,2134,184,2134,160,2122,143]],"<":[238,[218,303,2230,303,2250,273,2250,254,238,247,2198,228,2086,158,2086,140,2126,108,150,93,2213,54,2213,23,2168,23,2080,63,2005,120,5,140,2005,150,2014,184,20,189,2052,218,2188,303]],"=":[336,[241,156,2294,156,2294,126,2226,100,2110,85,60,85,2051,85,2031,117,31,128,2031,136,2210,156],[208,244,2258,244,2310,236,310,222,2310,199,197,188,2119,181,81,181,2072,181,2052,213,52,224,2052,244]],">":[308,[64,290,2064,304,76,304,2121,304,2226,242,263,205,2284,184,284,170,2284,152,2245,114,2139,48,2088,24,2046,24,46,41,2046,54,2098,96,129,114,2211,163,211,174,2211,181,2133,230,108,238,2098,242,2064,281]],"?":[304,[140,0,2126,0,2088,38,2088,64,2112,90,2134,90,2165,36,165,23,2165,16,2148,0],[2115,354,2170,401,2240,401,2286,359,286,322,2286,300,2262,257,246,242,2199,200,188,176,2174,146,169,138,2161,123,151,123,2133,123,133,170,2133,188,2151,224,2177,250,190,262,2221,292,221,314,2221,322,2209,332,2189,332,2174,319,2174,295,167,292,2155,286,2144,286,2115,316,115,325]],"@":[539,[331,384,2404,384,2502,293,502,218,2502,181,2468,111,2420,64,2367,36,346,36,2310,36,300,78,2252,31,224,31,2202,31,2152,78,2152,124,2192,202,2263,266,298,266,2320,266,2372,220,372,193,2372,181,364,166,2376,154,2376,132,2368,106,2368,104,2372,104,2385,114,2404,134,2422,158,2434,195,434,214,2434,264,2378,317,2286,317,2198,273,2136,204,2098,119,2098,30,2140,-18,2228,-18,2314,2,317,2,2328,2,328,-10,2328,-29,2282,-64,2218,-82,193,-82,2126,-82,2024,12,24,78,2024,164,79,244,2140,331,228,365,2278,384],[220,91,2234,91,2306,146,313,180,2314,182,316,186,2309,203,302,203,2284,203,2242,158,2214,110,2214,91]],"A":[315,[254,194,2274,194,2292,186,292,176,2292,163,248,149,2250,111,2250,42,2238,7,2214,7,2201,32,2192,88,188,134,2137,122,114,115,2076,7,62,7,2052,7,2018,35,18,50,2018,58,37,103,2028,108,2016,129,16,138,2016,155,66,170,2070,180,2078,206,2112,300,122,331,2127,346,2180,372,196,372,2213,372,2240,275,246,194],[139,186,2154,188,182,190,2181,205,2174,275,173,290,2164,262]],"B":[312,[282,130,2282,99,2214,39,2116,4,72,4,2054,4,2002,50,2,65,2002,74,2010,84,2020,84,2054,67,2072,67,80,68,2068,74,2043,98,43,110,2043,115,2076,250,77,298,2068,307,2054,332,54,338,2054,352,2098,368,130,368,2200,368,2285,332,285,291,2285,266,2242,212,207,190,212,189,2242,181,2282,150],[194,304,2178,304,121,294,2139,274,2139,247,130,212,2138,218,2180,240,2190,248,199,256,2216,269,2216,304],[220,132,2220,142,2162,156,143,156,2132,156,120,172,2098,80,94,70,2136,80,2220,116]],"C":[308,[220,374,2234,374,2266,324,2266,292,260,292,2257,292,2238,296,230,296,2206,296,2138,232,2091,143,91,110,2091,94,2101,80,114,80,2148,80,2220,101,2266,122,2272,122,2278,111,278,103,2278,86,2224,40,2148,6,2086,6,2018,82,18,116,2018,163,2078,284,2175,374]],"D":[333,[55,374,2094,374,2186,342,2266,290,2320,216,320,179,2320,151,2229,68,2110,6,72,6,2064,6,2026,51,26,62,2026,82,2080,270,87,304,2069,316,2045,350,2045,374],[248,193,2248,209,2188,262,150,279,2146,242,107,118,2105,112,2096,82,94,78,2144,94,2248,172]],"E":[276,[124,216,2150,216,2212,222,2226,222,2234,215,234,210,2234,188,2152,162,104,160,2085,100,85,84,2085,75,94,75,2150,75,211,90,2232,96,234,96,2244,96,244,82,2244,64,2191,30,2111,10,72,10,2050,10,2012,44,2012,91,2064,278,66,326,2065,327,65,332,2065,338,67,342,2072,356,2122,364,188,364,2296,364,296,340,2296,324,269,318,2251,314,220,311,2171,306,133,295,2133,261,121,216]],"F":[271,[2078,358,2132,367,2239,367,2296,350,296,334,2296,326,2284,320,2276,316,2262,313,2250,310,2230,308,2216,307,2193,304,2174,302,134,296,134,296,2134,278,118,200,2124,200,2159,200,2215,205,2232,205,2244,196,244,190,2244,177,2212,156,188,150,2140,138,104,137,2089,74,2082,45,79,32,2072,6,67,6,2056,6,2020,54,20,65,2020,85,2070,299,72,326,72,330,2072,337,73,342]],"G":[298,[2138,180,2186,194,2242,194,2272,148,2272,94,2226,-41,208,-41,2202,-41,2192,-32,192,-26,2192,10,212,77,2188,47,2133,10,2074,10,2010,61,10,92,2010,146,2074,277,2172,370,216,370,2231,370,2264,323,264,304,2264,294,257,294,2256,294,2239,298,226,298,2193,298,2123,230,2079,130,79,86,2079,73,96,73,2120,73,2188,115,206,141,2196,140,2164,140,2138,160]],"H":[326,[74,6,2063,6,2025,54,2025,80,40,144,2028,156,28,174,2028,184,52,194,2084,322,84,356,2084,372,98,372,2110,372,2148,324,148,304,2148,290,130,214,2174,221,216,222,2240,323,240,356,2240,372,254,372,2266,372,2305,324,305,304,2305,293,286,218,2310,212,310,198,2310,182,274,174,2256,104,2244,60,2239,38,236,27,2230,6,226,6,2214,6,2180,44,180,64,2180,74,201,161,2144,152,112,144,2097,84,2087,38,84,27,2078,6]],"I":[154,[2059,6,2025,48,2025,67,2074,326,76,356,2076,372,91,372,2103,372,2143,324,143,304,2143,294,2116,177,2106,130,2099,94,97,84,2083,20,75,10,2072,6,69,6]],"J":[243,[6,103,2006,116,2012,128,2026,128,2050,100,2081,72,96,72,2108,72,2130,136,2156,236,160,253,2168,292,172,301,2158,298,2096,290,2074,290,2062,302,62,312,2062,330,2138,358,2214,370,229,370,2257,370,257,352,2257,344,2221,234,217,218,2190,103,176,70,2156,17,122,8,2114,6,106,6,2071,6,2006,75]],"K":[301,[60,6,58,6,2048,6,2014,47,2014,78,2073,320,73,352,2073,372,88,372,2100,372,2134,325,134,304,2134,290,120,237,2162,292,2234,365,2260,365,2287,342,2287,326,2236,278,2161,204,140,172,2140,134,185,94,2198,83,2244,58,2269,41,269,32,2269,6,2197,6,2114,65,94,114,2080,76,2074,43,2072,32,2070,26,2068,18,2066,13,65,11,2062,6]],"L":[273,[109,380,2122,380,2158,347,158,330,2158,282,108,144,2091,95,91,76,2091,74,2093,72,2128,72,2190,83,2228,93,232,93,2244,93,244,77,2244,46,2148,7,86,7,2061,7,2020,44,2020,88,2094,328,94,364,2094,380]],"M":[378,[90,372,2099,372,2154,332,154,322,2154,304,2178,224,192,192,2208,210,2279,304,2328,359,2352,359,2378,332,2378,305,2370,262,2360,226,2343,163,2334,126,2324,85,2318,62,2312,36,2306,22,304,17,2298,6,2278,6,2258,46,258,68,2258,120,289,208,2280,197,2248,154,2233,135,222,122,2201,100,182,100,2156,100,144,120,2139,130,2120,204,116,218,2110,166,2088,82,2081,56,75,38,2065,6,57,6,2048,6,2016,54,2016,81,2075,324,75,356,2075,372]],"N":[316,[262,375,2276,375,2312,345,312,336,2312,304,2282,148,2236,6,218,6,2210,6,2186,23,2178,46,167,81,2140,162,117,216,2114,201,2102,146,2095,114,2085,70,2078,44,73,31,2065,6,58,6,2048,6,2016,43,2016,70,2074,322,76,354,2078,372,88,372,2096,372,2122,352,2142,324,2193,167,208,133,2228,191,244,308,2250,354,2254,375]],"O":[310,[2190,118,2232,197,2232,269,2214,308,2182,308,2131,250,2090,158,90,115,2090,94,2102,67,110,67,2132,67],[111,6,2074,6,2016,79,16,115,2016,161,2051,258,2104,328,2166,374,193,374,2242,374,2304,291,2304,188,2252,82,2160,6]],"P":[274,[54,9,2043,9,2011,48,2011,72,23,109,2060,224,62,310,2046,328,46,339,2046,356,2124,385,160,385,2220,385,2289,329,289,286,2289,230,2180,140,98,124,2074,39,2060,9],[218,284,2218,300,2195,320,2156,320,122,302,2132,284,132,270,2132,243,117,189,2162,207,2218,258]],"Q":[330,[2243,374,2322,289,2322,188,2274,82,235,47,2239,36,2252,0,2259,-19,263,-31,2270,-54,2270,-77,2262,-86,252,-86,2222,-86,182,14,2160,6,140,6,2100,6,2016,81,16,115,2016,161,2051,258,2104,328,2166,374,193,374],[199,308,198,308,2188,301,188,294,2188,210,212,123,2251,179,251,230,2251,266,2216,308],[127,231,127,237,2090,174,90,115,2090,96,2127,67,2149,67,162,74,2146,122,2127,212]],"R":[300,[284,24,2284,4,255,4,2216,4,2130,85,112,129,2104,105,2098,88,2086,51,2080,33,76,23,2068,4,62,4,2050,4,2018,42,2018,66,29,99,2063,198,68,280,2058,288,2044,315,44,324,2044,339,2121,372,2222,372,2290,324,290,286,2290,257,2257,204,2218,175,2184,151,184,148,2184,136,2200,114,2229,86,2250,66,2264,53,270,46,2284,33],[214,280,2214,302,172,302,2153,302,126,290,2138,272,138,256,2138,226,130,192,2136,196,2166,216,2182,228,193,238,2214,258]],"S":[276,[250,110,2250,68,2168,6,2064,6,2001,58,2001,113,16,113,2028,113,2054,89,2087,65,2128,65,2180,99,2180,122,2124,176,2067,234,2067,265,2078,302,87,309,2114,336,2200,374,232,374,2251,374,2276,342,276,324,2276,317,2254,308,2211,300,189,291,2138,272,138,259,2138,253,2173,222,2214,187,2250,134]],"T":[272,[122,302,2068,298,64,298,2052,298,2028,328,28,344,2028,368,170,368,2243,368,2312,338,312,317,2312,310,2297,299,2274,299,2213,302,188,302,2190,296,2190,280,2178,234,2158,150,2132,32,2123,9,118,9,2108,9,2076,48,2076,72,2118,246]],"U":[298,[85,374,2098,374,2136,338,2136,303,2100,159,2100,104,2114,76,2138,76,2171,111,2202,168,2222,246,2222,314,2216,354,216,358,2216,374,228,374,2244,374,2295,320,2295,246,2269,149,2225,63,2158,6,2087,6,2030,80,2030,157,2050,258,2070,340,2070,374]],"V":[266,[256,372,2270,372,2298,352,2298,333,2291,310,2274,276,2258,243,2231,190,2211,150,2186,94,2170,58,162,41,2144,7,128,7,2120,7,2094,29,89,40,2074,78,2026,322,2026,372,40,372,2057,372,2093,344,103,320,2107,310,2114,245,2125,150,131,116,2182,252,2240,372]],"W":[392,[76,6,2066,6,2029,38,29,54,2029,90,2050,269,50,352,2050,372,63,372,2081,372,2132,332,132,312,2132,306,2098,149,96,102,2120,150,2186,215,206,215,2222,215,226,148,2228,124,2240,82,250,82,2270,82,2300,166,300,210,2300,306,248,306,2232,306,2206,338,206,351,2206,374,233,374,2270,374,2326,346,341,322,2372,274,372,205,2372,158,2339,66,2280,6,248,6,2186,6,178,110,162,88,2108,6]],"X":[292,[267,368,2276,368,2309,332,309,320,2309,314,2299,306,2282,296,276,288,2214,212,184,173,2196,152,2240,76,2260,40,2260,20,2244,6,234,6,2208,6,143,114,2110,65,2061,6,2030,6,2000,28,0,38,2000,44,2,46,2009,54,11,56,2054,106,106,180,2078,236,2041,331,2041,374,50,374,2071,374,2118,356,118,344,2118,308,148,242,2198,319,2247,368]],"Y":[280,[151,202,2160,202,2206,288,2252,374,264,374,2281,374,2304,342,304,321,2304,306,2252,220,2172,94,150,50,2144,36,2114,6,101,6,2081,6,81,38,2081,58,119,127,2125,138,128,144,2106,152,2070,191,59,216,2037,267,37,316,2037,346,2050,374,72,374,2082,374,2094,343,2102,286,2119,242,2144,202]],"Z":[323,[2256,340,2282,292,2282,257,2245,207,2193,161,2142,120,2105,88,105,83,2105,76,112,76,2137,76,2225,88,246,88,2280,88,280,70,2280,55,2211,24,2122,6,86,6,2062,6,2024,58,2024,100,2085,164,2157,219,2218,268,218,275,2218,298,156,298,2135,298,2106,292,101,292,2088,292,2060,330,60,342,2060,356,89,362,2105,366,130,366,2184,366,240,345]],"[":[232,[126,378,2126,393,2136,404,2170,410,212,410,2299,410,299,386,2299,370,278,364,2267,362,243,358,2206,352,196,348,2194,290,138,128,2109,43,109,28,2109,24,2130,24,2194,32,199,32,2212,32,2212,2,2128,-41,2073,-41,2032,-8,2032,29,2077,172,2124,336,126,374]],"\\\\":[300,[2213,175,2270,23,2270,-5,2242,-40,232,-40,2219,-40,142,146,2124,192,2079,296,71,315,2058,350,2058,380,2096,428,106,428,2114,428,117,421,2129,384]],"]":[260,[249,357,249,351,2248,300,2222,170,2210,111,2189,18,187,8,2180,-18,2147,-39,2079,-39,2011,-4,11,16,2011,32,30,32,2042,32,2082,26,2110,26,111,34,2111,36,2123,80,2140,146,148,183,2168,274,168,324,159,324,102,322,2066,322,66,338,2066,358,2121,384,2202,384,2244,376,248,361,2249,358]],"^":[211,[212,276,2212,264,199,264,2177,264,118,366,2092,340,72,296,2067,284,64,277,2056,262,2034,262,2008,280,8,288,2008,306,2045,380,2094,441,108,441,2129,441,154,424,2158,421,2166,402,2180,358,2212,285]],"_":[310,[295,14,2295,1,2228,-10,2130,-16,2106,-18,2056,-23,42,-23,2032,-23,2012,5,12,19,2012,40,156,40,2248,40,276,31,2295,26]],"\`":[129,[5,396,2005,411,2027,438,38,438,2048,438,58,426,2062,422,2080,404,2110,374,2124,356,2124,338,2112,325,2099,325,2088,331,2066,347,2052,356,2040,363,2034,367,2024,372,2020,376,2013,382,2010,386,8,388,2005,392]],"a":[255,[225,148,2234,140,2234,127,2222,86,2218,64,2216,50,2214,43,2212,32,2210,26,2208,17,2205,12,203,10,2200,6,2186,6,2166,34,160,54,2114,6,82,6,2060,6,2010,54,2010,101,2053,189,2128,264,164,264,2185,264,2240,215,2240,174],[80,69,2100,69,2166,124,174,165,2174,171,182,172,2181,200,173,200,2153,200,2104,148,2072,90,72,76,2072,72,2074,69]],"b":[284,[206,264,2230,264,2271,212,2271,166,2250,104,2215,46,2162,6,2104,6,68,34,2058,6,52,6,2041,6,2009,41,2009,63,26,124,2075,307,75,389,2075,404,90,404,2101,404,2140,360,140,342,2140,297,114,203,2172,264],[126,64,2153,64,2210,150,210,192,2210,194,2208,196,202,196,2175,196,2112,130,88,80,2110,64]],"c":[244,[12,84,2012,120,2056,204,2128,264,162,264,2180,264,2217,218,217,200,2217,187,205,187,2199,187,2178,198,2156,198,2116,160,2084,108,2084,78,2096,69,2140,69,2176,77,2194,86,201,86,2215,86,215,74,2215,52,2138,6,100,6,2075,6,2012,60]],"d":[270,[226,404,2238,404,2277,360,277,342,2277,332,2242,193,238,178,2198,6,180,6,2170,6,2144,31,144,43,2144,46,144,47,2094,6,2050,6,2010,52,2010,90,2020,137,2042,189,2071,234,2112,264,133,264,2165,264,186,232,2212,350,212,389,2212,404],[78,70,2091,70,2150,112,165,146,2164,150,2164,176,2146,200,139,200,2124,200,2096,168,88,146,2072,100,72,76,2072,72,2074,70]],"e":[244,[2236,146,2170,107,2100,107,78,112,2073,98,2073,72,2082,60,100,60,2138,60,2191,74,192,74,2212,74,212,60,2212,41,2148,6,2064,6,2012,59,2012,132,2055,210,2119,264,2182,264,2236,202,236,170],[2178,184,2158,202,2139,202,2110,176,97,155,2102,154,110,154,2178,154,178,178]],"f":[218,[2204,316,2195,334,2182,334,2170,316,164,296,2154,264,145,222,2183,224,2222,224,2240,212,240,204,2240,188,2184,172,132,164,2106,59,2086,6,74,6,2065,6,2040,38,2040,54,43,65,2058,108,66,149,2052,145,2028,145,2005,166,5,182,2005,200,77,213,2092,309,2144,396,192,396,2216,396,2255,350,255,318,2255,298,2242,274,2221,274,2208,293]],"g":[240,[210,156,2218,148,2218,124,208,106,2195,76,2176,-13,2158,-66,2136,-104,2099,-130,75,-130,2042,-130,1988,-86,1988,-54,2006,-28,2020,-28,2034,-44,2045,-63,2064,-79,2087,-79,2106,-49,111,-32,2124,10,126,27,2092,6,2050,6,2010,52,2010,94,2032,156,2068,219,2122,264,150,264,2168,264,2194,246,200,230,2211,203,211,169,2211,164],[72,76,2072,69,77,69,2092,69,2156,122,168,148,168,158,2168,190,162,197,2158,200,154,200,2130,200,2072,100]],"h":[282,[75,383,2075,404,92,404,2105,404,2140,359,2140,327,2127,269,2114,221,2086,132,82,115,2114,181,2186,264,211,264,2226,264,2266,210,2266,166,2250,83,2210,6,190,6,2173,6,173,30,2173,46,183,85,2198,142,2198,168,194,168,2164,168,108,71,2090,38,2064,6,2041,6,2008,43,2008,64,2017,104,2034,178,2075,372]],"i":[130,[2062,340,2085,367,2108,367,2138,313,2138,288,2122,276,114,276,2100,276,2062,314],[69,264,2086,264,2114,224,114,206,2114,196,2080,78,62,26,2056,6,38,6,2027,6,2010,23,2010,50,2036,155,2050,230,2061,264]],"j":[130,[-46,-74,1970,-74,2006,34,2046,202,2060,249,2070,264,76,264,2092,264,2121,225,121,204,2121,194,54,-36,2040,-84,1984,-128,-53,-128,1921,-128,1870,-85,-130,-68,1870,-57,1887,-28,1904,-28,-79,-49,1926,-54,-74,-56,1942,-74],[2099,367,2122,367,2152,313,152,297,2152,289,2136,276,128,276,2114,276,2076,314,2076,340]],"k":[246,[59,6,2048,6,2013,43,13,54,2013,57,2046,170,2080,329,80,388,2080,404,94,404,2106,404,2146,360,146,342,2146,314,2106,161,86,117,2093,126,2116,154,2130,172,2150,198,2164,214,2181,235,2194,248,200,253,2212,264,218,264,2231,264,2261,230,261,218,2261,213,2218,177,2176,133,2176,98,2196,66,2220,49,2241,32,241,26,2241,6,214,6,2183,6,131,59,119,71,2074,6]],"l":[133,[2095,404,2133,360,2133,320,2121,218,114,187,2073,6,56,6,2046,6,2013,42,13,53,2013,54,2040,156,2068,316,68,390,2068,404,83,404]],"m":[410,[349,264,2368,264,2394,212,2394,169,2378,84,2342,6,322,6,2306,6,2306,51,2332,153,2332,185,326,185,2316,185,2287,139,2246,62,2236,40,2230,27,226,20,2210,-6,184,20,2170,34,170,44,2170,46,2186,119,186,166,2186,185,182,185,2176,185,2160,161,2127,98,115,78,2073,6,51,6,2040,6,2008,43,2008,62,2030,137,2036,221,2042,268,51,268,2070,268,2106,236,106,224,2106,194,84,120,2119,204,143,234,2168,264,192,264,2205,264,2244,216,2244,174,243,159,2258,198,2322,264]],"n":[277,[196,264,2222,264,2262,218,262,191,2262,148,2234,56,2202,6,2168,6,168,30,2168,48,185,102,2198,147,2198,186,192,186,2186,186,2174,173,2166,163,2155,148,2148,135,2136,116,2129,103,124,93,2077,6,50,6,2040,6,2008,42,8,51,2008,56,2022,93,2029,112,2034,134,2036,160,2038,174,39,189,2044,254,2050,268,54,268,2073,268,2108,236,108,224,2108,192,92,134,2124,192,2178,264]],"o":[228,[2110,69,2150,142,2150,206,141,218,2120,206,2077,126,2077,65,83,57],[2010,152,2088,264,2164,264,2216,211,2216,136,2180,58,2114,6,78,6,2050,6,2010,55,10,90]],"p":[269,[194,264,2212,264,2255,198,255,164,2255,144,2221,90,2170,41,2102,7,72,7,66,7,2034,-124,21,-124,2010,-124,1987,-89,1987,-66,2,-7,2044,168,44,257,2044,272,59,272,2071,272,2108,245,112,224,2155,264],[2120,74,2190,145,2190,197,175,197,2154,197,130,173,2121,163,2098,124,90,98,81,66]],"q":[260,[174,-32,2198,-21,2222,-21,2236,-36,2236,-50,2220,-64,2184,-86,2148,-114,2126,-128,2110,-128,2090,-99,2090,-74,130,24,2102,6,2060,6,2014,56,2014,98,2040,160,2082,220,2142,264,2194,264,2238,217,238,196,2238,182,225,182,2220,182,2192,203,184,203,2162,203,2108,150,2072,89,72,76,2072,71,2074,69,80,69,2100,70,2166,127,176,168,2178,177,2198,177,2240,150,2240,134,2222,86,2186,-1]],"r":[181,[40,180,37,236,2037,264,54,264,2064,264,2084,249,89,233,2106,248,2146,266,162,266,2198,266,198,249,2198,240,2192,232,2188,228,2180,221,178,220,2166,212,162,209,2139,195,2107,156,99,120,2086,63,2060,6,2028,6,2013,36,2013,63,2032,116,2040,154]],"s":[234,[172,264,2191,264,2228,218,228,200,2228,188,218,188,2212,188,2188,198,2165,198,2120,182,120,169,2120,164,2146,145,2178,125,2206,90,2206,48,2145,6,2064,6,2006,43,2006,82,22,82,2028,82,37,77,2062,62,2136,62,2136,82,2108,107,2074,128,2046,158,46,173,2046,200,2144,264]],"t":[226,[2138,191,2122,142,2100,70,2100,65,2116,65,2178,88,184,88,2196,88,2196,54,2130,6,93,6,2077,6,2033,41,33,59,2033,74,2064,170,69,188,2050,183,2030,183,2008,210,8,223,2008,239,85,250,2094,296,94,330,2094,346,110,346,2122,346,2163,314,2163,284,156,256,2180,257,193,257,2230,257,230,240,2230,229,2187,214,142,204]],"u":[243,[188,252,2192,264,2216,264,2248,223,248,208,2248,202,2202,66,189,27,2182,6,166,6,2156,6,2142,20,2142,52,148,80,2096,6,66,6,2050,6,2005,48,5,67,2005,115,2060,264,84,264,2098,264,2120,238,120,222,2120,216,108,189,2070,106,70,72,2070,70,72,70,2080,70,2122,117,2173,206]],"v":[211,[188,264,2200,264,2225,246,225,236,2225,218,2166,86,2115,6,101,6,2094,6,2065,26,61,36,2049,66,2015,222,2015,264,29,264,2046,264,64,250,2094,228,98,189,2099,171,2101,118,104,100,2116,122,2152,213,2177,264]],"w":[355,[2326,264,2360,245,2360,224,2326,103,2254,6,236,6,2229,6,2201,26,195,39,2184,60,184,159,2163,89,2108,6,91,6,2084,6,2055,26,51,36,2040,64,2020,216,20,244,2020,264,34,264,2053,264,2093,218,93,205,2093,132,94,90,2114,120,2147,211,2167,264,178,264,2200,264,2243,222,243,200,2243,190,2236,126,2236,94,238,84,2255,100,2280,164,285,193,2299,264]],"x":[237,[202,24,2202,6,186,6,2158,6,114,72,2058,6,38,6,2024,6,2000,32,0,42,2000,45,10,55,2052,94,80,130,2058,168,2028,240,2028,255,29,258,2030,264,38,264,2059,264,2106,248,106,236,2106,219,120,186,2151,228,2190,264,2214,264,2244,236,244,224,2244,218,2236,208,2218,195,2201,178,154,121,169,96,2202,38]],"y":[260,[199,252,2202,264,2229,264,2258,230,258,208,2258,196,2240,142,2232,119,2218,80,2206,46,2187,-10,179,-34,2164,-79,2119,-128,2048,-128,1992,-90,-8,-72,1992,-60,2012,-32,2027,-32,2050,-56,2076,-79,85,-79,2092,-79,2100,-67,2106,-58,2112,-41,2116,-27,2124,-4,126,5,2134,32,140,53,2124,32,2089,6,2060,6,2016,50,2016,104,2040,194,2074,264,88,264,2104,264,2131,238,2131,213,2106,159,2082,95,82,72,2082,70,84,70,2090,70,2132,118,2185,208]],"z":[240,[86,70,196,74,2206,74,2222,64,222,54,2222,31,2133,6,67,6,2043,6,2000,48,2000,76,2051,118,2112,154,2162,186,2162,197,2108,197,2074,191,2054,191,2026,226,26,236,2026,250,2077,264,2139,264,176,256,2192,251,2222,209,222,198,2222,176,2179,130,2127,99,2084,74,84,71,2084,70]],"{":[231,[78,213,2099,213,99,234,2099,244,92,260,2072,306,2072,390,2129,440,174,440,2204,440,2252,394,252,366,2252,356,2228,322,218,322,2210,322,209,332,2208,342,208,360,2208,380,182,380,2138,380,138,324,2138,292,2160,232,160,220,2160,199,2130,164,104,160,104,154,2104,136,2080,63,80,36,2080,19,2104,5,2150,5,2169,-5,2169,-32,2134,-58,113,-58,2072,-58,2014,-1,2014,72,2045,150,45,174,2045,177,39,186,2026,202,26,217,2026,222,2030,232,2040,232,60,220,2074,213]],"|":[228,[94,-83,2083,-83,2048,-45,2048,-29,2126,396,126,422,2126,438,140,438,2152,438,2194,394,194,375,2194,366,2188,332,2183,308,2173,262,2168,242,149,140,2106,-83]],"}":[313,[190,198,222,200,2238,200,238,192,2238,172,216,160,2192,144,188,69,2186,40,2176,-17,2142,-54,2078,-54,2035,-20,35,0,2035,14,46,14,2054,14,2080,-5,102,-5,2116,-5,2123,48,2129,134,142,158,2108,174,108,208,2108,224,2137,268,2172,302,2200,342,2200,370,2182,386,2154,386,2136,372,130,365,2116,344,2097,344,2072,376,72,385,2072,402,2134,440,2202,440,2270,386,2270,338,2240,292,221,276,2172,232,172,214,2172,206,2182,198]],"~":[293,[36,135,2036,162,2087,220,114,220,2143,220,160,202,2166,195,172,187,2186,166,194,163,2202,166,2216,192,2234,213,248,213,2269,213,2269,160,2222,102,2184,102,2142,139,127,168,2116,163,2100,142,2092,124,2077,109,66,109,2036,109]],"¡":[212,[2179,234,2156,208,2133,208,2102,262,102,276,2102,282,2119,298,127,298,2142,298,2179,261],[128,-98,2128,-113,2096,-113,2045,-69,45,-59,2045,-26,2092,180,108,180,2122,180,2148,152,148,138,2150,132,2140,78,2128,-33]],"¿":[198,[148,298,2163,298,2200,261,2200,234,2177,208,2154,208,2124,262,124,276,2124,282,2140,298],[2174,-56,2118,-102,2048,-102,2002,-60,2,-24,2002,-2,2027,42,43,56,2090,98,101,122,2115,153,120,161,2128,176,138,176,2156,176,156,128,2156,110,2138,75,2112,48,98,36,2068,6,68,-16,2068,-24,2080,-33,2100,-33,2114,-20,2114,3,122,7,2134,13,2145,13,2174,-18,174,-26]],"À":[316,[254,194,2274,194,2292,186,292,176,2292,163,248,149,2249,111,2249,42,2238,7,2214,7,2200,32,2192,88,188,134,2136,122,114,115,2075,7,62,7,2052,7,2017,35,17,50,2017,58,36,103,2028,108,2016,129,16,138,2016,155,65,170,2069,180,2078,206,2112,300,122,331,2126,346,2180,372,195,372,2212,372,2240,275,246,194],[138,186,2154,188,182,190,2180,205,2174,275,172,290,2164,262],[103,466,2103,481,2125,508,136,508,2146,508,156,496,2160,492,2178,474,2208,444,2222,426,2222,408,2210,395,2197,395,2186,401,2164,417,2150,426,2138,433,2132,437,2122,442,2118,446,2111,452,2108,456,106,458,2103,462]],"Á":[316,[254,194,2274,194,2292,186,292,176,2292,163,248,149,2249,111,2249,42,2238,7,2214,7,2200,32,2192,88,188,134,2136,122,114,115,2075,7,62,7,2052,7,2017,35,17,50,2017,58,36,103,2028,108,2016,129,16,138,2016,155,65,170,2069,180,2078,206,2112,300,122,331,2126,346,2180,372,195,372,2212,372,2240,275,246,194],[138,186,2154,188,182,190,2180,205,2174,275,172,290,2164,262],[2193,399,2184,395,2170,395,2159,410,2159,429,2171,448,2196,468,2214,484,2223,492,2234,501,237,503,2244,507,250,507,2262,507,2282,480,2282,458,2278,448,2266,439,2254,433,2227,420,2210,410]],"Â":[316,[254,194,2274,194,2292,186,292,176,2292,163,248,149,2249,111,2249,42,2238,7,2214,7,2200,32,2192,88,188,134,2136,122,114,115,2075,7,62,7,2052,7,2017,35,17,50,2017,58,36,103,2028,108,2016,129,16,138,2016,155,65,170,2069,180,2078,206,2112,300,122,331,2126,346,2180,372,195,372,2212,372,2240,275,246,194],[138,186,2154,188,182,190,2180,205,2174,275,172,290,2164,262],[2144,413,2128,403,2110,403,2098,417,98,428,2098,452,135,472,2140,476,2156,486,2166,492,172,494,2184,500,2195,500,2205,490,2220,467,2230,456,2255,432,2266,416,2266,402,2256,394,250,394,2237,394,2196,422,182,440,2168,432]],"Ã":[316,[254,194,2274,194,2292,186,292,176,2292,163,248,149,2249,111,2249,42,2238,7,2214,7,2200,32,2192,88,188,134,2136,122,114,115,2075,7,62,7,2052,7,2017,35,17,50,2017,58,36,103,2028,108,2016,129,16,138,2016,155,65,170,2069,180,2078,206,2112,300,122,331,2126,346,2180,372,195,372,2212,372,2240,275,246,194],[138,186,2154,188,182,190,2180,205,2174,275,172,290,2164,262],[2135,416,2120,397,2097,397,2082,410,82,421,2082,444,2125,492,2168,492,2193,474,2210,449,214,446,2219,449,225,460,2240,487,258,487,2278,487,2278,441,2239,392,2204,392,2170,420,158,444,2148,440]],"Ä":[316,[254,194,2274,194,2292,186,292,176,2292,163,248,149,2249,111,2249,42,2238,7,2214,7,2200,32,2192,88,188,134,2136,122,114,115,2075,7,62,7,2052,7,2017,35,17,50,2017,58,36,103,2028,108,2016,129,16,138,2016,155,65,170,2069,180,2078,206,2112,300,122,331,2126,346,2180,372,195,372,2212,372,2240,275,246,194],[138,186,2154,188,182,190,2180,205,2174,275,172,290,2164,262],[148,400,2135,400,2103,432,2103,456,2124,480,2144,480,2172,432,2172,414,2156,400],[238,400,2224,400,2192,432,2192,456,2213,480,2234,480,2260,432,2260,414,2245,400]],"Å":[316,[254,194,2274,194,2292,186,292,176,2292,163,248,149,2249,111,2249,42,2238,7,2214,7,2200,32,2192,88,188,134,2136,122,114,115,2075,7,62,7,2052,7,2017,35,17,50,2017,58,36,103,2028,108,2016,129,16,138,2016,155,65,170,2069,180,2078,206,2112,300,122,331,2126,346,2180,372,195,372,2212,372,2240,275,246,194],[138,186,2154,188,182,190,2180,205,2174,275,172,290,2164,262],[2246,428,2210,393,2166,393,2138,423,2138,470,2173,505,2217,505,2246,475],[2198,467,2186,467,2178,455,2178,439,2186,429,2196,429,2204,442,2204,458]],"Æ":[450,[470,332,2470,320,2392,306,333,306,308,306,2310,300,310,297,2310,262,300,220,2324,220,346,220,2409,220,409,198,2409,190,2396,182,2386,178,2370,174,2356,171,2334,168,326,167,2310,164,282,161,2262,98,262,84,2262,75,271,75,2328,75,388,90,2409,96,412,96,2422,96,422,82,2422,64,2368,30,2288,10,250,10,2227,10,2190,44,2190,90,206,148,2148,138,124,136,2074,8,59,8,2048,8,2017,36,17,50,2017,58,2068,180,75,200,2117,314,2148,356,2216,368,2348,368,2413,362,432,358,2470,348],[223,212,2237,266,242,303,2204,299,196,292,2180,275,150,202,2191,209]],"Ç":[314,[280,103,2280,78,2178,12,132,7,2128,0,120,-14,2135,-16,2168,-34,168,-46,2168,-67,2102,-102,63,-102,2048,-102,2028,-89,2028,-76,2052,-70,2094,-62,108,-55,2104,-52,2082,-46,2066,-42,2066,-31,88,16,2061,30,2018,90,18,116,2018,163,2080,284,2176,374,220,374,2234,374,2268,324,2268,292,261,292,2258,292,2238,296,232,296,2206,296,2140,232,2092,143,92,110,2092,94,2102,80,115,80,2150,80,2220,101,2266,122,2273,122,2280,111]],"È":[276,[124,216,2150,216,2212,222,2226,222,2234,215,234,210,2234,188,2152,162,104,160,2085,100,85,84,2085,75,94,75,2150,75,211,90,2232,96,234,96,2244,96,244,82,2244,64,2191,30,2111,10,72,10,2050,10,2012,44,2012,91,2064,278,66,326,2065,327,65,332,2065,338,67,342,2072,356,2122,364,188,364,2296,364,296,340,2296,324,269,318,2251,314,220,311,2171,306,133,295,2133,261,121,216],[108,466,2108,481,2130,508,142,508,2151,508,162,496,2166,492,2184,474,2214,444,2228,426,2228,408,2215,395,2202,395,2192,401,2170,417,2156,426,2144,433,2138,437,2128,442,2123,446,2116,452,2113,456,112,458,2108,462]],"É":[276,[124,216,2150,216,2212,222,2226,222,2234,215,234,210,2234,188,2152,162,104,160,2085,100,85,84,2085,75,94,75,2150,75,211,90,2232,96,234,96,2244,96,244,82,2244,64,2191,30,2111,10,72,10,2050,10,2012,44,2012,91,2064,278,66,326,2065,327,65,332,2065,338,67,342,2072,356,2122,364,188,364,2296,364,296,340,2296,324,269,318,2251,314,220,311,2171,306,133,295,2133,261,121,216],[2198,399,2189,395,2176,395,2164,410,2164,429,2176,448,2201,468,2220,484,2228,492,2240,501,242,503,2250,507,256,507,2268,507,2288,480,2288,458,2284,448,2272,439,2260,433,2232,420,2216,410]],"Ê":[276,[124,216,2150,216,2212,222,2226,222,2234,215,234,210,2234,188,2152,162,104,160,2085,100,85,84,2085,75,94,75,2150,75,211,90,2232,96,234,96,2244,96,244,82,2244,64,2191,30,2111,10,72,10,2050,10,2012,44,2012,91,2064,278,66,326,2065,327,65,332,2065,338,67,342,2072,356,2122,364,188,364,2296,364,296,340,2296,324,269,318,2251,314,220,311,2171,306,133,295,2133,261,121,216],[2149,413,2134,403,2116,403,2104,417,104,428,2104,452,140,472,2146,476,2162,486,2172,492,178,494,2190,500,2200,500,2210,490,2225,467,2235,456,2260,432,2271,416,2271,402,2262,394,256,394,2242,394,2202,422,188,440,2174,432]],"Ë":[276,[124,216,2150,216,2212,222,2226,222,2234,215,234,210,2234,188,2152,162,104,160,2085,100,85,84,2085,75,94,75,2150,75,211,90,2232,96,234,96,2244,96,244,82,2244,64,2191,30,2111,10,72,10,2050,10,2012,44,2012,91,2064,278,66,326,2065,327,65,332,2065,338,67,342,2072,356,2122,364,188,364,2296,364,296,340,2296,324,269,318,2251,314,220,311,2171,306,133,295,2133,261,121,216],[154,400,2140,400,2108,432,2108,456,2130,480,2150,480,2177,432,2177,414,2162,400],[243,400,2230,400,2198,432,2198,456,2218,480,2239,480,2266,432,2266,414,2250,400]],"Ì":[154,[54,466,2054,481,2076,508,88,508,2097,508,108,496,2112,492,2130,474,2160,444,2174,426,2174,408,2161,395,2148,395,2138,401,2116,417,2102,426,2090,433,2084,437,2074,442,2069,446,2062,452,2059,456,58,458,2054,462],[2059,6,2025,48,2025,67,2074,326,76,356,2076,372,91,372,2103,372,2143,324,143,304,2143,294,2116,177,2106,130,2099,94,97,84,2083,20,75,10,2072,6,69,6]],"Í":[154,[2122,395,2110,410,2110,429,2122,448,2147,468,2166,484,2174,492,2186,501,188,503,2196,507,202,507,2214,507,2234,480,2234,458,2230,448,2218,439,2206,433,2178,420,2162,410,153,405,2138,395],[2059,6,2025,48,2025,67,2074,326,76,356,2076,372,91,372,2103,372,2143,324,143,304,2143,294,2116,177,2106,130,2099,94,97,84,2083,20,75,10,2072,6,69,6]],"Î":[154,[2130,498,2138,500,2146,500,2156,490,2171,467,2181,456,2206,432,2217,416,2217,402,2208,394,202,394,2188,394,2148,422,134,440,2120,432,2095,413,2080,403,2062,403,2050,417,50,428,2050,452,86,472,2092,476,2108,486,2118,492],[2059,6,2025,48,2025,67,2074,326,76,356,2076,372,91,372,2103,372,2143,324,143,304,2143,294,2116,177,2106,130,2099,94,97,84,2083,20,75,10,2072,6,69,6]],"Ï":[154,[2144,456,2164,480,2185,480,2212,432,2212,414,2196,400,189,400,2176,400,2144,432],[2054,456,2076,480,2096,480,2123,432,2123,414,2108,400,100,400,2086,400,2054,432],[2059,6,2025,48,2025,67,2074,326,76,356,2076,372,91,372,2103,372,2143,324,143,304,2143,294,2116,177,2106,130,2099,94,97,84,2083,20,75,10,2072,6,69,6]],"Ð":[324,[76,377,2116,377,2208,345,2288,293,2341,220,341,182,2341,154,2250,71,2132,10,94,10,2085,10,2048,54,48,65,2048,84,64,142,2054,140,52,140,2034,140,2008,162,8,178,2008,199,36,202,2053,204,83,208,2100,268,108,308,2090,320,2066,354,2066,377],[269,196,2269,212,2210,265,171,282,2170,262,158,217,2178,217,2208,198,208,184,2208,166,174,159,2161,156,138,152,2127,118,2118,86,116,81,2165,98,2269,176]],"Ñ":[316,[106,421,2106,444,2150,492,2193,492,2218,474,2234,449,240,446,2244,449,250,460,2265,487,284,487,2304,487,2304,441,2264,392,2230,392,2195,420,182,444,2174,440,2160,416,2145,397,2122,397,2106,410],[262,375,2276,375,2312,345,312,336,2312,304,2282,148,2236,6,218,6,2210,6,2186,23,2178,46,167,81,2140,162,117,216,2114,201,2102,146,2095,114,2085,70,2078,44,73,31,2065,6,58,6,2048,6,2016,43,2016,70,2074,322,76,354,2078,372,88,372,2096,372,2122,352,2142,324,2193,167,208,133,2228,191,244,308,2250,354,2254,375]],"Ò":[310,[164,466,2164,481,2186,508,198,508,2207,508,218,496,2222,492,2240,474,2270,444,2284,426,2284,408,2271,395,2258,395,2248,401,2226,417,2212,426,2200,433,2194,437,2184,442,2179,446,2172,452,2169,456,168,458,2164,462],[2190,118,2232,197,2232,269,2214,308,2182,308,2131,250,2090,158,90,115,2090,94,2102,67,110,67,2132,67],[111,6,2074,6,2016,79,16,115,2016,161,2051,258,2104,328,2166,374,193,374,2242,374,2304,291,2304,188,2252,82,2160,6]],"Ó":[310,[2232,395,2220,410,2220,429,2232,448,2257,468,2276,484,2284,492,2296,501,298,503,2306,507,312,507,2324,507,2344,480,2344,458,2340,448,2328,439,2316,433,2288,420,2272,410,263,405,2248,395],[2190,118,2232,197,2232,269,2214,308,2182,308,2131,250,2090,158,90,115,2090,94,2102,67,110,67,2132,67],[111,6,2074,6,2016,79,16,115,2016,161,2051,258,2104,328,2166,374,193,374,2242,374,2304,291,2304,188,2252,82,2160,6]],"Ô":[310,[2240,498,2248,500,2256,500,2266,490,2281,467,2291,456,2316,432,2327,416,2327,402,2318,394,312,394,2298,394,2258,422,244,440,2230,432,2205,413,2190,403,2172,403,2160,417,160,428,2160,452,196,472,2202,476,2218,486,2228,492],[2190,118,2232,197,2232,269,2214,308,2182,308,2131,250,2090,158,90,115,2090,94,2102,67,110,67,2132,67],[111,6,2074,6,2016,79,16,115,2016,161,2051,258,2104,328,2166,374,193,374,2242,374,2304,291,2304,188,2252,82,2160,6]],"Õ":[310,[143,421,2143,444,2186,492,2230,492,2254,474,2271,449,276,446,2280,449,286,460,2302,487,320,487,2340,487,2340,441,2300,392,2266,392,2232,420,219,444,2210,440,2196,416,2182,397,2158,397,2143,410],[2190,118,2232,197,2232,269,2214,308,2182,308,2131,250,2090,158,90,115,2090,94,2102,67,110,67,2132,67],[111,6,2074,6,2016,79,16,115,2016,161,2051,258,2104,328,2166,374,193,374,2242,374,2304,291,2304,188,2252,82,2160,6]],"Ö":[310,[2254,456,2274,480,2295,480,2322,432,2322,414,2306,400,299,400,2286,400,2254,432],[2164,456,2186,480,2206,480,2233,432,2233,414,2218,400,210,400,2196,400,2164,432],[2190,118,2232,197,2232,269,2214,308,2182,308,2131,250,2090,158,90,115,2090,94,2102,67,110,67,2132,67],[111,6,2074,6,2016,79,16,115,2016,161,2051,258,2104,328,2166,374,193,374,2242,374,2304,291,2304,188,2252,82,2160,6]],"Ø":[310,[311,236,2311,188,2259,82,2168,6,118,6,2089,6,61,31,2039,6,2024,6,2016,17,2016,30,37,58,2016,88,16,115,2016,161,2051,258,2104,328,2166,374,193,374,2236,374,269,340,2297,369,310,369,2318,369,2328,360,328,352,2328,338,306,314,296,302,2311,270],[225,292,2214,308,2187,308,2152,275,2118,224,2092,156,90,125,2098,134,2128,171,2197,258],[240,230,2240,238,240,241,2174,167,100,78,2109,67,118,67,2139,67,2197,118,2240,197]],"Ù":[289,[87,466,2087,481,2109,508,120,508,2130,508,140,496,2144,492,2162,474,2192,444,2206,426,2206,408,2194,395,2181,395,2170,401,2148,417,2134,426,2122,433,2116,437,2106,442,2102,446,2095,452,2092,456,90,458,2087,462],[78,374,2090,374,2129,338,2129,303,2093,159,2093,104,2106,76,2131,76,2164,111,2194,168,2215,246,2215,314,2208,354,208,358,2208,374,222,374,2238,374,2288,320,2288,246,2262,149,2218,63,2150,6,2080,6,2023,80,2023,157,2043,258,2063,340,2063,374]],"Ú":[289,[2154,395,2143,410,2143,429,2155,448,2180,468,2198,484,2207,492,2218,501,221,503,2228,507,234,507,2246,507,2266,480,2266,458,2262,448,2250,439,2238,433,2211,420,2194,410,186,405,2171,395],[78,374,2090,374,2129,338,2129,303,2093,159,2093,104,2106,76,2131,76,2164,111,2194,168,2215,246,2215,314,2208,354,208,358,2208,374,222,374,2238,374,2288,320,2288,246,2262,149,2218,63,2150,6,2080,6,2023,80,2023,157,2043,258,2063,340,2063,374]],"Û":[289,[2162,498,2170,500,2179,500,2189,490,2204,467,2214,456,2239,432,2250,416,2250,402,2240,394,234,394,2221,394,2180,422,166,440,2152,432,2128,413,2112,403,2094,403,2082,417,82,428,2082,452,119,472,2124,476,2140,486,2150,492],[78,374,2090,374,2129,338,2129,303,2093,159,2093,104,2106,76,2131,76,2164,111,2194,168,2215,246,2215,314,2208,354,208,358,2208,374,222,374,2238,374,2288,320,2288,246,2262,149,2218,63,2150,6,2080,6,2023,80,2023,157,2043,258,2063,340,2063,374]],"Ü":[289,[2176,456,2197,480,2218,480,2244,432,2244,414,2229,400,222,400,2208,400,2176,432],[2087,456,2108,480,2128,480,2156,432,2156,414,2140,400,132,400,2119,400,2087,432],[78,374,2090,374,2129,338,2129,303,2093,159,2093,104,2106,76,2131,76,2164,111,2194,168,2215,246,2215,314,2208,354,208,358,2208,374,222,374,2238,374,2288,320,2288,246,2262,149,2218,63,2150,6,2080,6,2023,80,2023,157,2043,258,2063,340,2063,374]],"Ý":[280,[2173,395,2162,410,2162,429,2174,448,2198,468,2216,484,2226,492,2236,501,240,503,2247,507,252,507,2264,507,2284,480,2284,458,2281,448,2268,439,2257,433,2230,420,2213,410,204,405,2190,395],[151,202,2160,202,2206,288,2252,374,264,374,2281,374,2304,342,304,321,2304,306,2252,220,2172,94,150,50,2144,36,2114,6,101,6,2081,6,81,38,2081,58,119,127,2125,138,128,144,2106,152,2070,191,59,216,2037,267,37,316,2037,346,2050,374,72,374,2082,374,2094,343,2102,286,2119,242,2144,202]],"Þ":[268,[146,310,146,308,2160,310,165,310,2198,310,2261,243,261,218,2261,178,2192,115,138,102,2119,97,95,96,2082,41,2070,5,2046,5,2020,44,2020,68,32,120,2070,276,70,359,2070,376,2100,376,2146,338],[195,221,2195,228,2171,240,2145,240,132,236,2129,224,2114,170,110,156,2120,157,132,160,2195,178]],"ß":[300,[131,64,152,62,2181,62,199,78,2210,87,2210,118,2191,144,180,150,2151,168,151,185,2151,192,2182,215,2214,242,2214,272,2184,298,2153,298,2134,262,128,229,2082,5,48,5,2038,5,2014,30,2014,52,2032,120,2059,218,66,254,2085,362,176,362,2216,362,2277,292,277,260,2277,246,2262,218,252,210,2228,187,228,180,2228,176,2242,164,2260,148,2274,117,274,97,2274,62,2212,6,170,6,2144,6,2114,30,2114,64]],"à":[259,[168,264,2190,264,2244,215,2244,174,230,148,2238,140,2238,127,2226,86,2222,64,2220,50,2219,43,2216,32,2215,26,2212,17,2210,12,208,10,2204,6,2190,6,2170,34,165,54,2118,6,86,6,2064,6,2014,54,2014,101,2058,189,2132,264],[84,69,2104,69,2170,124,178,165,2179,171,187,172,2186,200,178,200,2158,200,2108,148,2076,90,76,76,2076,72,2079,69],[129,348,2129,363,2151,390,162,390,2172,390,182,378,2186,374,2204,356,2234,326,2248,308,2248,290,2236,277,2223,277,2212,283,2190,299,2176,308,2164,315,2158,319,2148,324,2144,328,2137,334,2134,338,132,340,2129,344]],"á":[259,[276,389,2288,389,2308,362,2308,340,2304,330,2292,321,2280,315,2253,302,2236,292,228,287,2213,277,2196,277,2185,292,2185,311,2197,330,2222,350,2240,366,2249,374,2260,383,263,385,2270,389],[168,264,2190,264,2244,215,2244,174,230,148,2238,140,2238,127,2226,86,2222,64,2220,50,2219,43,2216,32,2215,26,2212,17,2210,12,208,10,2204,6,2190,6,2170,34,165,54,2118,6,86,6,2064,6,2014,54,2014,101,2058,189,2132,264],[84,69,2104,69,2170,124,178,165,2179,171,187,172,2186,200,178,200,2158,200,2108,148,2076,90,76,76,2076,72,2079,69]],"â":[259,[2281,314,2292,298,2292,284,2282,276,276,276,2263,276,2222,304,208,322,2194,314,2170,295,2154,285,2136,285,2124,299,124,310,2124,334,161,354,2166,358,2182,368,2192,374,198,376,2210,382,2221,382,2231,372,2246,349,2256,338],[168,264,2190,264,2244,215,2244,174,230,148,2238,140,2238,127,2226,86,2222,64,2220,50,2219,43,2216,32,2215,26,2212,17,2210,12,208,10,2204,6,2190,6,2170,34,165,54,2118,6,86,6,2064,6,2014,54,2014,101,2058,189,2132,264],[84,69,2104,69,2170,124,178,165,2179,171,187,172,2186,200,178,200,2158,200,2108,148,2076,90,76,76,2076,72,2079,69]],"ã":[259,[284,369,2304,369,2304,323,2265,274,2230,274,2196,302,184,326,2174,322,2161,298,2146,279,2123,279,2108,292,108,303,2108,326,2151,374,2194,374,2219,356,2236,331,240,328,2245,331,251,342,2266,369],[168,264,2190,264,2244,215,2244,174,230,148,2238,140,2238,127,2226,86,2222,64,2220,50,2219,43,2216,32,2215,26,2212,17,2210,12,208,10,2204,6,2190,6,2170,34,165,54,2118,6,86,6,2064,6,2014,54,2014,101,2058,189,2132,264],[84,69,2104,69,2170,124,178,165,2179,171,187,172,2186,200,178,200,2158,200,2108,148,2076,90,76,76,2076,72,2079,69]],"ä":[259,[2218,338,2239,362,2260,362,2286,314,2286,296,2271,282,264,282,2250,282,2218,314],[168,264,2190,264,2244,215,2244,174,230,148,2238,140,2238,127,2226,86,2222,64,2220,50,2219,43,2216,32,2215,26,2212,17,2210,12,208,10,2204,6,2190,6,2170,34,165,54,2118,6,86,6,2064,6,2014,54,2014,101,2058,189,2132,264],[84,69,2104,69,2170,124,178,165,2179,171,187,172,2186,200,178,200,2158,200,2108,148,2076,90,76,76,2076,72,2079,69],[174,282,2161,282,2129,314,2129,338,2150,362,2170,362,2198,314,2198,296,2182,282]],"å":[259,[2164,352,2199,387,2243,387,2272,357,2272,310,2236,275,2192,275,2164,305],[2204,321,2212,311,2222,311,2230,324,2230,340,2224,349,2212,349,2204,337],[168,264,2190,264,2244,215,2244,174,230,148,2238,140,2238,127,2226,86,2222,64,2220,50,2219,43,2216,32,2215,26,2212,17,2210,12,208,10,2204,6,2190,6,2170,34,165,54,2118,6,86,6,2064,6,2014,54,2014,101,2058,189,2132,264],[84,69,2104,69,2170,124,178,165,2179,171,187,172,2186,200,178,200,2158,200,2108,148,2076,90,76,76,2076,72,2079,69]],"æ":[385,[180,200,2150,200,2076,99,76,76,2076,69,2100,69,2153,101,170,126,2175,150,190,176,2187,200],[2332,186,2313,202,2292,202,2262,175,249,154,2254,154,263,154,2332,154,332,178],[2066,6,2014,54,2014,100,2059,189,2134,264,170,264,2183,264,2218,244,232,230,2268,264,2336,264,2390,202,390,170,2390,146,2323,107,2252,107,230,112,2226,98,2226,72,2235,60,253,60,2290,60,2344,74,345,74,2366,74,366,60,2366,41,2301,6,264,6,2198,6,173,58,2120,6,88,6]],"ç":[246,[201,86,2215,86,215,74,2215,54,2150,12,114,7,2108,-7,103,-14,2118,-16,2150,-35,150,-46,2150,-68,2085,-102,46,-102,2031,-102,2010,-90,2010,-76,2034,-70,2076,-62,90,-56,2086,-52,2064,-47,2049,-42,49,-38,2049,-29,70,15,2048,26,2012,67,12,84,2012,120,2056,204,2128,264,162,264,2180,264,2217,218,217,200,2217,187,205,187,2199,187,2178,198,2156,198,2116,160,2084,108,2084,78,2096,69,2140,69,2176,77,2194,86]],"è":[227,[2232,146,2165,107,2095,107,72,112,2068,98,2068,72,2077,60,95,60,2132,60,2186,74,187,74,2208,74,208,60,2208,41,2143,6,2058,6,2008,59,2008,132,2050,210,2114,264,2178,264,2232,202,232,170],[2174,184,2152,202,2134,202,2105,176,92,155,2096,154,105,154,2174,154,174,178],[64,348,2064,363,2086,390,98,390,2106,390,118,378,2122,374,2139,356,2169,326,2183,308,2183,290,2170,277,2158,277,2147,283,2126,299,2112,308,2100,315,2093,319,2084,324,2078,328,2072,334,2068,338,67,340,2064,344]],"é":[227,[211,389,2223,389,2243,362,2243,340,2240,330,2227,321,2216,315,2188,302,2172,292,163,287,2148,277,2132,277,2120,292,2120,311,2132,330,2156,350,2175,366,2184,374,2195,383,198,385,2206,389],[2050,210,2114,264,2178,264,2232,202,232,170,2232,146,2165,107,2095,107,72,112,2068,98,2068,72,2077,60,95,60,2132,60,2186,74,187,74,2208,74,208,60,2208,41,2143,6,2058,6,2008,59,2008,132],[105,154,2174,154,174,178,2174,184,2152,202,2134,202,2105,176,92,155,2096,154]],"ê":[227,[2232,146,2165,107,2095,107,72,112,2068,98,2068,72,2077,60,95,60,2132,60,2186,74,187,74,2208,74,208,60,2208,41,2143,6,2058,6,2008,59,2008,132,2050,210,2114,264,2178,264,2232,202,232,170],[2174,184,2152,202,2134,202,2105,176,92,155,2096,154,105,154,2174,154,174,178],[2104,295,2090,285,2072,285,2060,299,60,310,2060,334,96,354,2102,358,2118,368,2128,374,133,376,2144,382,2156,382,2166,372,2180,349,2190,338,2216,314,2226,298,2226,284,2217,276,212,276,2198,276,2158,304,144,322,2130,314]],"ë":[227,[2232,146,2165,107,2095,107,72,112,2068,98,2068,72,2077,60,95,60,2132,60,2186,74,187,74,2208,74,208,60,2208,41,2143,6,2058,6,2008,59,2008,132,2050,210,2114,264,2178,264,2232,202,232,170],[2174,184,2152,202,2134,202,2105,176,92,155,2096,154,105,154,2174,154,174,178],[110,282,2096,282,2064,314,2064,338,2085,362,2106,362,2132,314,2132,296,2117,282],[198,282,2185,282,2153,314,2153,338,2174,362,2194,362,2222,314,2222,296,2206,282]],"ì":[130,[29,348,2029,363,2051,390,62,390,2072,390,82,378,2086,374,2104,356,2134,326,2148,308,2148,290,2136,277,2123,277,2112,283,2090,299,2076,308,2064,315,2058,319,2048,324,2044,328,2037,334,2034,338,32,340,2029,344],[80,264,2098,264,2125,224,125,206,2125,196,2090,78,74,26,2068,6,48,6,2037,6,2022,23,2022,44,2028,74,2040,126,2046,154,2054,194,2058,220,62,234,2070,264]],"í":[130,[80,264,2098,264,2125,224,125,206,2125,196,2090,78,74,26,2068,6,48,6,2037,6,2022,23,2022,44,2028,74,2040,126,2046,154,2054,194,2058,220,62,234,2070,264],[2096,277,2085,292,2085,311,2097,330,2122,350,2140,366,2149,374,2160,383,163,385,2170,389,176,389,2188,389,2208,362,2208,340,2204,330,2192,321,2180,315,2153,302,2136,292,128,287,2113,277]],"î":[130,[80,264,2098,264,2125,224,125,206,2125,196,2090,78,74,26,2068,6,48,6,2037,6,2022,23,2022,44,2028,74,2040,126,2046,154,2054,194,2058,220,62,234,2070,264],[2104,380,2112,382,2121,382,2131,372,2146,349,2156,338,2181,314,2192,298,2192,284,2182,276,176,276,2163,276,2122,304,108,322,2094,314,2070,295,2054,285,2036,285,2024,299,24,310,2024,334,61,354,2066,358,2082,368,2092,374]],"ï":[130,[80,264,2098,264,2125,224,125,206,2125,196,2090,78,74,26,2068,6,48,6,2037,6,2022,23,2022,44,2028,74,2040,126,2046,154,2054,194,2058,220,62,234,2070,264],[2118,338,2139,362,2160,362,2186,314,2186,296,2171,282,164,282,2150,282,2118,314],[2029,338,2050,362,2070,362,2098,314,2098,296,2082,282,74,282,2061,282,2029,314]],"ð":[226,[236,318,2236,308,200,290,2222,250,2222,154,2189,64,2122,6,78,6,2050,6,2004,56,4,90,2004,150,2075,232,116,232,2133,232,150,218,2148,245,140,267,2100,254,2068,254,68,266,2068,276,2093,288,2118,296,2118,296,2120,296,122,297,2120,299,116,303,2104,316,91,316,2088,316,2070,310,66,310,2055,310,2055,340,2088,364,2123,364,2165,339,182,317,2216,329,2228,329,2236,322],[86,57,2102,57,2148,130,150,177,2142,186,133,186,2117,186,2071,132,71,99,2071,85,2080,57]],"ñ":[276,[196,264,2222,264,2262,218,262,191,2262,148,2234,56,2202,6,2168,6,168,30,2168,48,184,102,2197,147,2197,186,192,186,2186,186,2173,173,2165,163,2154,148,2147,135,2136,116,2128,103,123,93,2076,6,50,6,2040,6,2008,42,8,51,2008,56,2022,93,2028,112,2033,134,2036,160,2038,174,38,189,2043,254,2050,268,54,268,2072,268,2108,236,108,224,2108,192,92,134,2124,192,2178,264],[2112,298,2098,279,2074,279,2059,292,59,303,2059,326,2102,374,2146,374,2170,356,2187,331,192,328,2196,331,202,342,2218,369,236,369,2256,369,2256,323,2216,274,2182,274,2148,302,135,326,2126,322]],"ò":[226,[81,348,2081,363,2103,390,114,390,2124,390,134,378,2138,374,2156,356,2186,326,2200,308,2200,290,2188,277,2175,277,2164,283,2142,299,2128,308,2116,315,2110,319,2100,324,2096,328,2089,334,2086,338,84,340,2081,344],[2110,69,2150,142,2150,206,141,218,2120,206,2077,126,2077,65,83,57],[2010,152,2088,264,2164,264,2216,211,2216,136,2180,58,2114,6,78,6,2050,6,2010,55,10,90]],"ó":[226,[2110,69,2150,142,2150,206,141,218,2120,206,2077,126,2077,65,83,57],[2010,152,2088,264,2164,264,2216,211,2216,136,2180,58,2114,6,78,6,2050,6,2010,55,10,90],[2148,277,2137,292,2137,311,2149,330,2174,350,2192,366,2201,374,2212,383,215,385,2222,389,228,389,2240,389,2260,362,2260,340,2256,330,2244,321,2232,315,2205,302,2188,292,180,287,2165,277]],"ô":[226,[2110,69,2150,142,2150,206,141,218,2120,206,2077,126,2077,65,83,57],[2010,152,2088,264,2164,264,2216,211,2216,136,2180,58,2114,6,78,6,2050,6,2010,55,10,90],[2156,380,2164,382,2173,382,2183,372,2198,349,2208,338,2233,314,2244,298,2244,284,2234,276,228,276,2215,276,2174,304,160,322,2146,314,2122,295,2106,285,2088,285,2076,299,76,310,2076,334,113,354,2118,358,2134,368,2144,374]],"õ":[226,[60,303,2060,326,2103,374,2146,374,2171,356,2188,331,192,328,2197,331,203,342,2218,369,236,369,2256,369,2256,323,2217,274,2182,274,2148,302,136,326,2126,322,2113,298,2098,279,2075,279,2060,292],[2110,69,2150,142,2150,206,141,218,2120,206,2077,126,2077,65,83,57],[2010,152,2088,264,2164,264,2216,211,2216,136,2180,58,2114,6,78,6,2050,6,2010,55,10,90]],"ö":[226,[2110,69,2150,142,2150,206,141,218,2120,206,2077,126,2077,65,83,57],[2010,152,2088,264,2164,264,2216,211,2216,136,2180,58,2114,6,78,6,2050,6,2010,55,10,90],[2170,338,2191,362,2212,362,2238,314,2238,296,2223,282,216,282,2202,282,2170,314],[2081,338,2102,362,2122,362,2150,314,2150,296,2134,282,126,282,2113,282,2081,314]],"ø":[226,[246,176,2246,139,2200,60,2126,6,90,6,2070,6,47,23,2025,5,2005,5,5,14,2005,20,25,46,2010,67,10,90,2010,128,2054,210,2124,264,2186,264,209,248,2228,264,2248,264,2256,256,256,250,2256,236,238,214,237,214,2246,196],[66,94,174,212,2168,218,160,218,2144,218,2100,172,2068,112],[90,50,2120,50,2180,127,190,164,2126,96,82,54,2086,50]],"ù":[240,[186,252,2190,264,2214,264,2246,223,246,208,2246,202,2200,66,188,27,2180,6,164,6,2154,6,2140,20,2140,52,146,80,2095,6,64,6,2048,6,2004,48,4,67,2004,115,2058,264,82,264,2096,264,2119,238,119,222,2119,216,106,189,2068,104,68,72,2068,70,71,70,2078,70,2120,117,2172,206],[80,348,2080,363,2102,390,113,390,2122,390,133,378,2137,374,2154,356,2184,326,2198,308,2198,290,2186,277,2174,277,2162,283,2141,299,2127,308,2115,315,2108,319,2099,324,2094,328,2088,334,2084,338,82,340,2080,344]],"ú":[240,[226,389,2238,389,2258,362,2258,340,2255,330,2242,321,2231,315,2204,302,2187,292,178,287,2164,277,2147,277,2136,292,2136,311,2148,330,2172,350,2190,366,2200,374,2210,383,214,385,2221,389],[186,252,2190,264,2214,264,2246,223,246,208,2246,202,2200,66,188,27,2180,6,164,6,2154,6,2140,20,2140,52,146,80,2095,6,64,6,2048,6,2004,48,4,67,2004,115,2058,264,82,264,2096,264,2119,238,119,222,2119,216,106,189,2068,104,68,72,2068,70,71,70,2078,70,2120,117,2172,206]],"û":[240,[186,252,2190,264,2214,264,2246,223,246,208,2246,202,2200,66,188,27,2180,6,164,6,2154,6,2140,20,2140,52,146,80,2095,6,64,6,2048,6,2004,48,4,67,2004,115,2058,264,82,264,2096,264,2119,238,119,222,2119,216,106,189,2068,104,68,72,2068,70,71,70,2078,70,2120,117,2172,206],[2120,295,2105,285,2087,285,2075,299,75,310,2075,334,112,354,2117,358,2133,368,2143,374,149,376,2160,382,2172,382,2182,372,2196,349,2206,338,2232,314,2242,298,2242,284,2232,276,227,276,2214,276,2173,304,159,322,2145,314]],"ü":[240,[186,252,2190,264,2214,264,2246,223,246,208,2246,202,2200,66,188,27,2180,6,164,6,2154,6,2140,20,2140,52,146,80,2095,6,64,6,2048,6,2004,48,4,67,2004,115,2058,264,82,264,2096,264,2119,238,119,222,2119,216,106,189,2068,104,68,72,2068,70,71,70,2078,70,2120,117,2172,206],[125,282,2112,282,2080,314,2080,338,2100,362,2121,362,2148,314,2148,296,2132,282],[214,282,2200,282,2168,314,2168,338,2190,362,2210,362,2237,314,2237,296,2222,282]],"ý":[260,[240,389,2252,389,2272,362,2272,340,2268,330,2256,321,2244,315,2216,302,2200,292,191,287,2176,277,2160,277,2148,292,2148,311,2160,330,2185,350,2204,366,2212,374,2224,383,226,385,2234,389],[199,252,2202,264,2229,264,2258,230,258,208,2258,196,2240,142,2232,119,2218,80,2206,46,2187,-10,179,-34,2164,-79,2119,-128,2048,-128,1992,-90,-8,-72,1992,-60,2012,-32,2027,-32,2050,-56,2076,-79,85,-79,2092,-79,2100,-67,2106,-58,2112,-41,2116,-27,2124,-4,126,5,2134,32,140,53,2124,32,2089,6,2060,6,2016,50,2016,104,2040,194,2074,264,88,264,2104,264,2131,238,2131,213,2106,159,2082,95,82,72,2082,70,84,70,2090,70,2132,118,2185,208]],"þ":[263,[2151,256,2195,256,2259,192,2259,132,2202,73,2129,40,102,40,2088,40,75,46,2038,-100,28,-100,2018,-100,1986,-65,1986,-44,2029,120,2072,326,72,388,2072,404,86,404,2098,404,2138,360,2138,322,122,246],[98,92,2114,92,2160,112,2200,148,200,167,2200,179,2178,193,2153,193,2117,178,106,170,2092,114,86,92]],"ÿ":[260,[199,252,2202,264,2229,264,2258,230,258,208,2258,196,2240,142,2232,119,2218,80,2206,46,2187,-10,179,-34,2164,-79,2119,-128,2048,-128,1992,-90,-8,-72,1992,-60,2012,-32,2027,-32,2050,-56,2076,-79,85,-79,2092,-79,2100,-67,2106,-58,2112,-41,2116,-27,2124,-4,126,5,2134,32,140,53,2124,32,2089,6,2060,6,2016,50,2016,104,2040,194,2074,264,88,264,2104,264,2131,238,2131,213,2106,159,2082,95,82,72,2082,70,84,70,2090,70,2132,118,2185,208],[138,282,2124,282,2092,314,2092,338,2114,362,2134,362,2161,314,2161,296,2146,282],[227,282,2214,282,2182,314,2182,338,2202,362,2223,362,2250,314,2250,296,2234,282]],"Ā":[316,[254,194,2274,194,2292,186,292,176,2292,163,248,149,2249,111,2249,42,2238,7,2214,7,2200,32,2192,88,188,134,2136,122,114,115,2075,7,62,7,2052,7,2017,35,17,50,2017,58,36,103,2028,108,2016,129,16,138,2016,155,65,170,2069,180,2078,206,2112,300,122,331,2126,346,2180,372,195,372,2212,372,2240,275,246,194],[138,186,2154,188,182,190,2180,205,2174,275,172,290,2164,262],[89,436,2089,450,2158,457,228,457,2268,457,268,442,2268,432,2236,424,2173,413,156,410,2126,404,2107,404,2089,427]],"ā":[259,[254,339,2294,339,294,324,2294,314,2262,306,2199,295,182,292,2152,286,2133,286,2115,309,115,318,2115,332,2184,339],[168,264,2190,264,2244,215,2244,174,230,148,2238,140,2238,127,2226,86,2222,64,2220,50,2219,43,2216,32,2215,26,2212,17,2210,12,208,10,2204,6,2190,6,2170,34,165,54,2118,6,86,6,2064,6,2014,54,2014,101,2058,189,2132,264],[84,69,2104,69,2170,124,178,165,2179,171,187,172,2186,200,178,200,2158,200,2108,148,2076,90,76,76,2076,72,2079,69]],"Ă":[316,[254,194,2274,194,2292,186,292,176,2292,163,248,149,2249,111,2249,42,2238,7,2214,7,2200,32,2192,88,188,134,2136,122,114,115,2075,7,62,7,2052,7,2017,35,17,50,2017,58,36,103,2028,108,2016,129,16,138,2016,155,65,170,2069,180,2078,206,2112,300,122,331,2126,346,2180,372,195,372,2212,372,2240,275,246,194],[138,186,2154,188,182,190,2180,205,2174,275,172,290,2164,262],[2277,440,2218,394,2154,394,2110,437,2110,480,2134,501,145,501,2155,501,162,472,2165,462,2182,444,2210,444,2234,462,2252,480,2268,480,2277,470,277,464]],"ă":[259,[2260,344,2278,362,2294,362,2303,352,303,346,2303,322,2244,276,2180,276,2136,319,2136,362,2160,383,171,383,2181,383,188,354,2191,344,2208,326,2236,326],[168,264,2190,264,2244,215,2244,174,230,148,2238,140,2238,127,2226,86,2222,64,2220,50,2219,43,2216,32,2215,26,2212,17,2210,12,208,10,2204,6,2190,6,2170,34,165,54,2118,6,86,6,2064,6,2014,54,2014,101,2058,189,2132,264],[84,69,2104,69,2170,124,178,165,2179,171,187,172,2186,200,178,200,2158,200,2108,148,2076,90,76,76,2076,72,2079,69]],"Ą":[316,[200,42,2194,69,188,134,2136,122,114,115,2075,7,62,7,2052,7,2017,35,17,50,2017,58,36,103,2028,108,2016,129,16,138,2016,155,65,170,2069,180,2078,206,2112,300,122,331,2126,346,2180,372,195,372,2212,372,2240,275,246,194,254,194,2274,194,2292,186,292,176,2292,163,248,149,2249,111,249,88,2249,19,234,10,2229,3,2210,-14,2197,-26,197,-30,2197,-36,212,-36,231,-34,2239,-34,2254,-49,254,-56,2254,-84,178,-84,2160,-84,2134,-66,134,-54,2134,-33,2178,30],[138,186,2154,188,182,190,2180,205,2174,275,172,290,2164,262]],"ą":[259,[186,-36,204,-34,2212,-34,2227,-49,227,-56,2227,-85,151,-85,2134,-85,2107,-66,107,-54,2107,-34,2148,25,170,40,2166,46,165,54,2118,6,86,6,2064,6,2014,54,2014,101,2058,189,2132,264,168,264,2190,264,2244,215,2244,174,230,148,2238,140,2238,127,2226,86,2216,30,214,21,2211,10,2170,-26,2170,-36],[84,69,2104,69,2170,124,178,165,2179,171,187,172,2186,200,178,200,2158,200,2108,148,2076,90,76,76,2076,72,2079,69]],"Ć":[314,[2225,395,2214,410,2214,429,2226,448,2250,468,2268,484,2278,492,2288,501,292,503,2299,507,304,507,2316,507,2336,480,2336,458,2333,448,2320,439,2309,433,2282,420,2265,410,256,405,2242,395],[220,374,2234,374,2268,324,2268,292,261,292,2258,292,2238,296,232,296,2206,296,2140,232,2092,143,92,110,2092,94,2102,80,115,80,2150,80,2220,101,2266,122,2273,122,2280,111,280,103,2280,86,2226,40,2149,6,2087,6,2018,82,18,116,2018,163,2080,284,2176,374]],"ć":[246,[18,84,2018,120,2062,204,2134,264,168,264,2186,264,2222,218,222,200,2222,187,210,187,2204,187,2184,198,2162,198,2121,160,2090,108,2090,78,2101,69,2146,69,2182,77,2200,86,206,86,2220,86,220,74,2220,52,2144,6,105,6,2080,6,2018,60],[2156,277,2144,292,2144,311,2156,330,2180,350,2199,366,2208,374,2219,383,222,385,2230,389,235,389,2247,389,2267,362,2267,340,2264,330,2251,321,2240,315,2212,302,2196,292,187,287,2172,277]],"Č":[314,[299,482,2318,482,318,464,2318,456,2302,442,2292,435,2276,424,2266,416,2250,404,246,400,2236,391,228,391,2216,391,2152,454,152,472,2152,484,2165,499,2185,499,2200,488,2223,461,234,452,2276,482],[220,374,2234,374,2268,324,2268,292,261,292,2258,292,2238,296,232,296,2206,296,2140,232,2092,143,92,110,2092,94,2102,80,115,80,2150,80,2220,101,2266,122,2273,122,2280,111,280,103,2280,86,2226,40,2149,6,2087,6,2018,82,18,116,2018,163,2080,284,2176,374]],"č":[246,[18,84,2018,120,2062,204,2134,264,168,264,2186,264,2222,218,222,200,2222,187,210,187,2204,187,2184,198,2162,198,2121,160,2090,108,2090,78,2101,69,2146,69,2182,77,2200,86,206,86,2220,86,220,74,2220,52,2144,6,105,6,2080,6,2018,60],[230,364,2248,364,248,346,2248,338,2232,324,2222,317,2206,306,2196,298,2181,286,177,282,2166,273,158,273,2146,273,2083,336,83,354,2083,366,2096,381,2116,381,2130,370,2154,343,164,334,2206,364]],"Ď":[333,[55,374,2094,374,2186,342,2266,290,2320,216,320,179,2320,151,2229,68,2110,6,72,6,2064,6,2026,51,26,62,2026,82,2080,270,87,304,2069,316,2045,350,2045,374],[248,193,2248,209,2188,262,150,279,2146,242,107,118,2105,112,2096,82,94,78,2144,94,2248,172],[222,361,2210,361,2147,424,147,442,2147,454,2160,469,2180,469,2194,458,2218,431,228,422,2270,452,294,452,2312,452,312,434,2312,426,2296,412,2286,405,2270,394,2260,386,2245,374,241,370,2230,361]],"ď":[390,[340,396,2360,396,2390,368,390,353,2390,327,2335,275,306,275,2288,275,288,290,2288,300,2328,332,334,342,2302,342,302,364,2302,374,2330,396],[154,43,154,46,2105,6,2060,6,2020,52,2020,90,2030,137,2052,189,2081,234,2122,264,143,264,2175,264,196,231,2222,345,222,389,2222,404,236,404,2248,404,2287,360,287,342,2287,332,2252,193,248,178,2208,6,190,6,2180,6,2154,31],[88,70,2101,70,2160,112,175,146,2174,150,2174,176,2156,200,149,200,2134,200,2106,168,98,146,2082,100,82,76,2082,72,2084,70]],"Đ":[333,[55,374,2094,374,2186,342,2266,290,2320,216,320,179,2320,151,2229,68,2110,6,72,6,2064,6,2026,51,26,62,2026,80,44,141,2028,144,2009,162,9,178,2009,199,36,202,2040,202,2059,204,62,205,2080,266,87,304,2069,316,2045,350,2045,374],[248,193,2248,209,2188,262,150,279,2148,260,136,216,2148,217,151,217,2175,217,2208,200,208,183,2208,174,2190,161,2168,158,117,149,2106,116,2096,82,94,78,2144,94,2248,172]],"đ":[254,[316,338,2355,338,355,323,2355,314,2324,304,278,297,2252,194,248,178,2208,6,190,6,2180,6,2154,31,154,43,2154,46,154,47,2104,6,2060,6,2020,52,2020,90,2030,137,2052,189,2081,234,2122,264,143,264,2175,264,196,232,2204,268,207,285,204,285,2194,286,2176,308,176,318,2176,331,216,335,2222,370,2222,404,236,404,2248,404,2287,360,287,342,2287,340,286,338],[88,70,2101,70,2160,112,175,146,2174,150,2174,176,2156,200,149,200,2134,200,2106,168,98,146,2082,100,82,76,2082,72,2084,70]],"Ē":[276,[124,216,2150,216,2212,222,2226,222,2234,215,234,210,2234,188,2152,162,104,160,2085,100,85,84,2085,75,94,75,2150,75,211,90,2232,96,234,96,2244,96,244,82,2244,64,2191,30,2111,10,72,10,2050,10,2012,44,2012,91,2064,278,66,326,2065,327,65,332,2065,338,67,342,2072,356,2122,364,188,364,2296,364,296,340,2296,324,269,318,2251,314,220,311,2171,306,133,295,2133,261,121,216],[94,436,2094,450,2164,457,234,457,2273,457,273,442,2273,432,2242,424,2178,413,162,410,2132,404,2112,404,2094,427]],"ē":[227,[2232,146,2165,107,2095,107,72,112,2068,98,2068,72,2077,60,95,60,2132,60,2186,74,187,74,2208,74,208,60,2208,41,2143,6,2058,6,2008,59,2008,132,2050,210,2114,264,2178,264,2232,202,232,170],[2174,184,2152,202,2134,202,2105,176,92,155,2096,154,105,154,2174,154,174,178],[50,318,2050,332,2119,339,189,339,2228,339,228,324,2228,314,2197,306,2134,295,117,292,2087,286,2068,286,2050,309]],"Ė":[276,[124,216,2150,216,2212,222,2226,222,2234,215,234,210,2234,188,2152,162,104,160,2085,100,85,84,2085,75,94,75,2150,75,211,90,2232,96,234,96,2244,96,244,82,2244,64,2191,30,2111,10,72,10,2050,10,2012,44,2012,91,2064,278,66,326,2065,327,65,332,2065,338,67,342,2072,356,2122,364,188,364,2296,364,296,340,2296,324,269,318,2251,314,220,311,2171,306,133,295,2133,261,121,216],[196,392,2182,392,2150,424,2150,448,2170,472,2191,472,2218,425,2218,407,2203,392]],"ė":[227,[2232,146,2165,107,2095,107,72,112,2068,98,2068,72,2077,60,95,60,2132,60,2186,74,187,74,2208,74,208,60,2208,41,2143,6,2058,6,2008,59,2008,132,2050,210,2114,264,2178,264,2232,202,232,170],[2174,184,2152,202,2134,202,2105,176,92,155,2096,154,105,154,2174,154,174,178],[151,274,2138,274,2106,306,2106,330,2126,354,2146,354,2174,307,2174,289,2158,274]],"Ę":[276,[234,11,253,12,2261,12,2276,-2,276,-10,2276,-38,200,-38,2182,-38,2156,-19,2156,6,165,24,2119,10,72,10,2050,10,2012,44,2012,91,2064,278,66,326,2065,327,65,332,2065,338,67,342,2072,356,2122,364,188,364,2296,364,296,340,2296,324,269,318,2251,314,220,311,2171,306,133,295,2133,261,121,216,124,216,2150,216,2212,222,2226,222,2234,215,234,210,2234,188,2152,162,104,160,2085,100,85,84,2085,75,94,75,2150,75,211,90,2232,96,2237,96,239,94,2248,94,2262,80,2262,64,2249,46,241,40,2219,24,219,16,2219,11]],"ę":[227,[188,-9,206,-8,2214,-8,2229,-22,229,-30,2229,-58,153,-58,2136,-58,2109,-39,2109,-14,120,7,2110,6,106,6,2058,6,2008,59,2008,132,2050,210,2114,264,2178,264,2232,202,232,170,2232,146,2165,107,2095,107,72,112,2068,98,2068,72,2077,60,2122,60,2161,66,172,70,2184,74,2199,74,2216,60,2216,42,2194,20,2172,1,2172,-9],[2174,184,2152,202,2134,202,2105,176,92,155,2096,154,105,154,2174,154,174,178]],"Ě":[276,[124,216,2150,216,2212,222,2226,222,2234,215,234,210,2234,188,2152,162,104,160,2085,100,85,84,2085,75,94,75,2150,75,211,90,2232,96,234,96,2244,96,244,82,2244,64,2191,30,2111,10,72,10,2050,10,2012,44,2012,91,2064,278,66,326,2065,327,65,332,2065,338,67,342,2072,356,2122,364,188,364,2296,364,296,340,2296,324,269,318,2251,314,220,311,2171,306,133,295,2133,261,121,216],[178,391,2167,391,2104,454,104,472,2104,484,2116,499,2136,499,2151,488,2174,461,185,452,2226,482,250,482,2268,482,268,464,2268,456,2252,442,2243,435,2226,424,2216,416,2202,404,197,400,2186,391]],"ě":[227,[2232,146,2165,107,2095,107,72,112,2068,98,2068,72,2077,60,95,60,2132,60,2186,74,187,74,2208,74,208,60,2208,41,2143,6,2058,6,2008,59,2008,132,2050,210,2114,264,2178,264,2232,202,232,170],[2174,184,2152,202,2134,202,2105,176,92,155,2096,154,105,154,2174,154,174,178],[134,273,2122,273,2059,336,59,354,2059,366,2072,381,2092,381,2106,370,2130,343,140,334,2182,364,206,364,2224,364,224,346,2224,338,2208,324,2198,317,2182,306,2172,298,2157,286,153,282,2142,273]],"Ğ":[298,[2298,452,2318,470,2334,470,2342,460,342,454,2342,430,2284,384,2219,384,2176,427,2176,470,2199,491,210,491,2220,491,227,462,2230,452,2246,434,2274,434],[2138,180,2186,194,2242,194,2272,148,2272,94,2226,-41,208,-41,2202,-41,2192,-32,192,-26,2192,10,212,77,2188,47,2133,10,2074,10,2010,61,10,92,2010,146,2074,277,2172,370,216,370,2231,370,2264,323,264,304,2264,294,257,294,2256,294,2239,298,226,298,2193,298,2123,230,2079,130,79,86,2079,73,96,73,2120,73,2188,115,206,141,2196,140,2164,140,2138,160]],"ğ":[236,[2226,344,2244,362,2260,362,2269,352,269,346,2269,322,2210,276,2146,276,2102,319,2102,362,2126,383,137,383,2147,383,154,354,2157,344,2174,326,2202,326],[204,156,2212,148,2212,124,202,106,2190,76,2170,-13,2152,-66,2130,-104,2094,-130,70,-130,2036,-130,1983,-86,1983,-54,2000,-28,2014,-28,2028,-44,2040,-63,2058,-79,2082,-79,2100,-49,106,-32,2118,10,121,27,2087,6,2044,6,2004,52,2004,94,2027,156,2062,219,2117,264,144,264,2163,264,2189,246,195,230,2206,203,206,169,2206,164],[66,76,2066,69,72,69,2086,69,2151,122,162,148,162,158,2162,190,156,197,2153,200,148,200,2124,200,2066,100]],"Ģ":[298,[2138,180,2186,194,2242,194,2272,148,2272,94,2226,-41,208,-41,2202,-41,2192,-32,192,-26,2192,10,212,77,2188,47,2133,10,2074,10,2010,61,10,92,2010,146,2074,277,2172,370,216,370,2231,370,2264,323,264,304,2264,294,257,294,2256,294,2239,298,226,298,2193,298,2123,230,2079,130,79,86,2079,73,96,73,2120,73,2188,115,206,141,2196,140,2164,140,2138,160],[108,-6,2127,-6,2156,-35,156,-50,2156,-76,2102,-128,73,-128,2056,-128,56,-112,2056,-102,2094,-72,101,-62,2088,-64,2070,-49,2070,-29,2097,-6]],"ģ":[236,[204,156,2212,148,2212,122,200,102,2194,84,2177,14,2162,-41,150,-69,2124,-130,70,-130,2036,-130,1983,-86,1983,-54,2000,-28,2014,-28,2028,-44,2040,-63,2058,-79,2078,-79,2092,-66,100,-47,2109,-22,121,26,2086,6,2044,6,2004,52,2004,94,2027,156,2062,219,2117,264,144,264,2206,264,206,169,2206,164],[66,76,2066,69,72,69,2086,69,2150,119,162,146,2162,149,2162,166,2161,178,160,185,2158,200,148,200,2124,200,2066,100],[165,276,2146,276,2116,304,116,320,2116,346,2170,398,200,398,2217,398,217,382,2217,372,2178,341,172,331,2186,331,2203,318,2203,298,2176,276]],"Ī":[154,[219,442,2219,432,2188,424,2124,413,108,410,2078,404,2058,404,2040,427,40,436,2040,450,2110,457,180,457,2219,457],[2059,6,2025,48,2025,67,2074,326,76,356,2076,372,91,372,2103,372,2143,324,143,304,2143,294,2116,177,2106,130,2099,94,97,84,2083,20,75,10,2072,6,69,6]],"ī":[130,[194,324,2194,314,2162,306,2099,295,82,292,2052,286,2033,286,2015,309,15,318,2015,332,2084,339,154,339,2194,339],[80,264,2098,264,2125,224,125,206,2125,196,2090,78,74,26,2068,6,48,6,2037,6,2022,23,2022,44,2028,74,2040,126,2046,154,2054,194,2058,220,62,234,2070,264]],"Į":[154,[53,-36,72,-34,2079,-34,2094,-49,94,-56,2094,-84,18,-84,2000,-84,1974,-66,-26,-54,1974,-34,2013,22,34,38,2025,52,2025,67,2074,326,76,356,2076,372,91,372,2103,372,2143,324,143,304,2143,294,2116,177,2106,130,2096,84,2092,60,88,46,2081,17,2070,4,2050,-14,2038,-26,38,-30,2038,-36]],"į":[130,[41,-36,60,-34,2067,-34,2082,-49,82,-56,2082,-85,6,-85,1988,-85,1962,-66,-38,-54,1962,-35,2001,22,22,38,2022,54,2040,126,2046,154,2054,194,2058,220,62,234,2070,264,80,264,2098,264,2125,224,125,206,2125,196,2090,78,74,26,2071,17,64,12,2060,4,2040,-13,2026,-26,26,-30,2026,-36]],"İ":[154,[142,392,2128,392,2096,424,2096,448,2116,472,2137,472,2164,425,2164,407,2149,392],[2059,6,2025,48,2025,67,2074,326,76,356,2076,372,91,372,2103,372,2143,324,143,304,2143,294,2116,177,2106,130,2099,94,97,84,2083,20,75,10,2072,6,69,6]],"ı":[130,[80,264,2098,264,2125,224,125,206,2125,196,2090,78,74,26,2068,6,48,6,2037,6,2022,23,2022,44,2028,74,2040,126,2046,154,2054,194,2058,220,62,234,2070,264]],"Ķ":[301,[60,6,58,6,2048,6,2014,47,2014,78,2073,320,73,352,2073,372,88,372,2100,372,2134,325,134,304,2134,290,120,237,2162,292,2234,365,2260,365,2287,342,2287,326,2236,278,2161,204,140,172,2140,134,185,94,2198,83,2244,58,2269,41,269,32,2269,6,2197,6,2114,65,94,114,2080,76,2074,43,2072,32,2070,26,2068,18,2066,13,65,11,2062,6],[121,-6,2140,-6,2170,-35,170,-50,2170,-76,2116,-128,86,-128,2069,-128,69,-112,2069,-102,2108,-72,114,-62,2101,-64,2083,-49,2083,-29,2110,-6]],"ķ":[248,[59,6,2048,6,2013,43,13,54,2013,57,2046,170,2080,329,80,388,2080,404,94,404,2106,404,2146,360,146,342,2146,314,2106,161,86,117,2093,126,2116,154,2130,172,2150,198,2164,214,2181,235,2194,248,200,253,2212,264,218,264,2231,264,2261,230,261,218,2261,213,2218,177,2176,133,2176,98,2196,66,2220,49,2241,32,241,26,2241,6,214,6,2183,6,131,59,119,71,2074,6],[134,-4,2154,-4,2183,-32,183,-47,2183,-74,2128,-125,100,-125,2082,-125,82,-110,2082,-100,2122,-69,128,-58,2112,-58,2096,-46,2096,-26,2124,-4]],"Ĺ":[273,[2174,395,2162,410,2162,429,2174,448,2199,468,2218,484,2226,492,2238,501,240,503,2248,507,254,507,2266,507,2286,480,2286,458,2282,448,2270,439,2258,433,2230,420,2214,410,205,405,2190,395],[109,380,2122,380,2158,347,158,330,2158,282,108,144,2091,95,91,76,2091,74,2093,72,2128,72,2190,83,2228,93,232,93,2244,93,244,77,2244,46,2148,7,86,7,2061,7,2020,44,2020,88,2094,328,94,364,2094,380]],"ĺ":[117,[2094,404,2132,360,2132,320,2120,218,114,187,2072,6,56,6,2045,6,2012,42,12,53,2012,54,2040,156,2067,316,67,390,2067,404,82,404],[2125,390,2114,404,2114,424,2126,442,2150,463,2168,480,2178,487,2188,496,192,498,2199,502,204,502,2216,502,2236,474,2236,452,2233,443,2220,434,2209,428,2182,414,2165,406,156,400,2142,390]],"Ļ":[273,[109,380,2122,380,2158,347,158,330,2158,282,108,144,2091,95,91,76,2091,74,2093,72,2128,72,2190,83,2228,93,232,93,2244,93,244,77,2244,46,2148,7,86,7,2061,7,2020,44,2020,88,2094,328,94,364,2094,380],[54,-112,2054,-102,2092,-72,99,-62,2086,-64,2068,-49,2068,-29,2095,-6,106,-6,2125,-6,2154,-35,154,-50,2154,-76,2100,-128,71,-128,2054,-128]],"ļ":[117,[2095,404,2133,360,2133,320,2121,218,114,187,2073,6,56,6,2046,6,2013,42,13,53,2013,54,2040,156,2068,316,68,390,2068,404,83,404],[72,-64,2072,-91,2018,-142,-11,-142,1972,-142,-28,-127,1972,-117,2011,-86,17,-76,2002,-76,1986,-63,1986,-44,2013,-21,24,-21,2043,-21,2072,-50]],"Ľ":[273,[109,380,2122,380,2158,347,158,330,2158,282,108,144,2091,95,91,76,2091,74,2093,72,2128,72,2190,83,2228,93,232,93,2244,93,244,77,2244,46,2148,7,86,7,2061,7,2020,44,2020,88,2094,328,94,364,2094,380],[172,272,2172,282,2212,312,218,323,2202,323,2186,336,2186,356,2214,378,224,378,2244,378,2273,350,273,334,2273,308,2218,256,190,256,2172,256]],"ľ":[250,[2095,404,2133,360,2133,320,2121,218,114,187,2073,6,56,6,2046,6,2013,42,13,53,2013,54,2040,156,2068,316,68,390,2068,404,83,404],[242,353,2242,326,2187,275,158,275,2140,275,140,290,2140,300,2180,331,186,342,2171,342,2154,354,2154,374,2182,396,192,396,2212,396,2242,368]],"Ł":[273,[232,93,2244,93,244,77,2244,46,2148,7,86,7,2061,7,2020,44,2020,87,46,170,2032,168,30,168,2019,168,2000,189,0,196,2000,210,62,224,2094,330,94,364,2094,380,109,380,2122,380,2158,347,158,330,2158,296,140,238,2170,242,178,242,2200,242,2200,220,2166,204,124,190,2122,182,2091,95,91,76,2091,74,2093,72,2128,72,2190,83,2228,93]],"ł":[192,[86,6,2074,6,2042,42,42,53,2042,56,46,71,2064,142,72,175,2058,171,54,171,2042,171,2023,192,23,200,2023,214,82,228,2096,315,96,390,2096,404,112,404,2124,404,2162,360,162,341,2162,308,152,240,2175,244,182,244,2204,244,204,233,2204,224,2177,209,146,199,144,187,2102,6]],"Ń":[316,[2196,395,2184,410,2184,429,2196,448,2220,468,2239,484,2248,492,2259,501,262,503,2270,507,275,507,2287,507,2307,480,2307,458,2304,448,2291,439,2280,433,2252,420,2236,410,227,405,2212,395],[262,375,2276,375,2312,345,312,336,2312,304,2282,148,2236,6,218,6,2210,6,2186,23,2178,46,167,81,2140,162,117,216,2114,201,2102,146,2095,114,2085,70,2078,44,73,31,2065,6,58,6,2048,6,2016,43,2016,70,2074,322,76,354,2078,372,88,372,2096,372,2122,352,2142,324,2193,167,208,133,2228,191,244,308,2250,354,2254,375]],"ń":[276,[196,264,2222,264,2262,218,262,191,2262,148,2234,56,2202,6,2168,6,168,30,2168,48,184,102,2197,147,2197,186,192,186,2186,186,2173,173,2165,163,2154,148,2147,135,2136,116,2128,103,123,93,2076,6,50,6,2040,6,2008,42,8,51,2008,56,2022,93,2028,112,2033,134,2036,160,2038,174,38,189,2043,254,2050,268,54,268,2072,268,2108,236,108,224,2108,192,92,134,2124,192,2178,264],[2170,281,2161,277,2148,277,2136,292,2136,311,2148,330,2173,350,2192,366,2200,374,2212,383,214,385,2222,389,228,389,2240,389,2260,362,2260,340,2256,330,2244,321,2232,315,2204,302,2188,292]],"Ņ":[316,[262,375,2276,375,2312,345,312,336,2312,304,2282,148,2236,6,218,6,2210,6,2186,23,2178,46,167,81,2140,162,117,216,2114,201,2102,146,2095,114,2085,70,2078,44,73,31,2065,6,58,6,2048,6,2016,43,2016,70,2074,322,76,354,2078,372,88,372,2096,372,2122,352,2142,324,2193,167,208,133,2228,191,244,308,2250,354,2254,375],[68,-112,2068,-102,2106,-72,113,-62,2100,-64,2082,-49,2082,-29,2109,-6,120,-6,2139,-6,2168,-35,168,-50,2168,-76,2114,-128,85,-128,2068,-128]],"ņ":[276,[196,264,2222,264,2262,218,262,191,2262,148,2234,56,2202,6,2168,6,168,30,2168,48,185,102,2198,147,2198,186,192,186,2186,186,2174,173,2166,163,2155,148,2148,135,2136,116,2129,103,124,93,2077,6,50,6,2040,6,2008,42,8,51,2008,56,2022,93,2029,112,2034,134,2036,160,2038,174,39,189,2044,254,2050,268,54,268,2073,268,2108,236,108,224,2108,192,92,134,2124,192,2178,264],[112,-4,2132,-4,2161,-32,161,-47,2161,-74,2106,-125,78,-125,2060,-125,60,-110,2060,-100,2100,-69,106,-58,2090,-58,2074,-46,2074,-26,2102,-4]],"Ň":[316,[270,482,2288,482,288,464,2288,456,2272,442,2262,435,2246,424,2236,416,2221,404,217,400,2206,391,198,391,2186,391,2123,454,123,472,2123,484,2136,499,2156,499,2170,488,2194,461,204,452,2246,482],[262,375,2276,375,2312,345,312,336,2312,304,2282,148,2236,6,218,6,2210,6,2186,23,2178,46,167,81,2140,162,117,216,2114,201,2102,146,2095,114,2085,70,2078,44,73,31,2065,6,58,6,2048,6,2016,43,2016,70,2074,322,76,354,2078,372,88,372,2096,372,2122,352,2142,324,2193,167,208,133,2228,191,244,308,2250,354,2254,375]],"ň":[276,[196,264,2222,264,2262,218,262,191,2262,148,2234,56,2202,6,2168,6,168,30,2168,48,184,102,2197,147,2197,186,192,186,2186,186,2173,173,2165,163,2154,148,2147,135,2136,116,2128,103,123,93,2076,6,50,6,2040,6,2008,42,8,51,2008,56,2022,93,2028,112,2033,134,2036,160,2038,174,38,189,2043,254,2050,268,54,268,2072,268,2108,236,108,224,2108,192,92,134,2124,192,2178,264],[150,273,2139,273,2076,336,76,354,2076,366,2088,381,2108,381,2123,370,2146,343,157,334,2198,364,222,364,2240,364,240,346,2240,338,2224,324,2215,317,2198,306,2188,298,2174,286,169,282,2158,273]],"Ō":[310,[329,442,2329,432,2298,424,2234,413,218,410,2188,404,2168,404,2150,427,150,436,2150,450,2220,457,290,457,2329,457],[2190,118,2232,197,2232,269,2214,308,2182,308,2131,250,2090,158,90,115,2090,94,2102,67,110,67,2132,67],[111,6,2074,6,2016,79,16,115,2016,161,2051,258,2104,328,2166,374,193,374,2242,374,2304,291,2304,188,2252,82,2160,6]],"ō":[226,[2110,69,2150,142,2150,206,141,218,2120,206,2077,126,2077,65,83,57],[2010,152,2088,264,2164,264,2216,211,2216,136,2180,58,2114,6,78,6,2050,6,2010,55,10,90],[246,324,2246,314,2214,306,2151,295,134,292,2104,286,2085,286,2067,309,67,318,2067,332,2136,339,206,339,2246,339]],"Ő":[310,[320,508,2334,508,2351,486,2351,464,2348,454,2340,444,2335,438,2320,426,2314,421,2304,412,2300,409,2292,402,2288,400,284,398,2278,394,2266,394,2258,408,258,416,2258,432,277,462,2280,466,2288,480,2292,486,2298,496,2302,500,2307,504,309,505,2316,508],[2198,490,2215,514,2240,514,2258,490,2258,468,2254,454,2249,448,2233,431,2214,408,2197,394,2182,394,2174,408,2174,428],[2190,118,2232,197,2232,269,2214,308,2182,308,2131,250,2090,158,90,115,2090,94,2102,67,110,67,2132,67],[111,6,2074,6,2016,79,16,115,2016,161,2051,258,2104,328,2166,374,193,374,2242,374,2304,291,2304,188,2252,82,2160,6]],"ő":[226,[2110,69,2150,142,2150,206,141,218,2120,206,2077,126,2077,65,83,57],[2010,152,2088,264,2164,264,2216,211,2216,136,2180,58,2114,6,78,6,2050,6,2010,55,10,90],[236,390,2250,390,2268,368,2268,346,2265,336,2257,326,2252,320,2236,308,2230,303,2220,294,2216,291,2208,284,2204,282,201,280,2194,276,2182,276,2175,290,175,298,2175,314,194,344,2196,348,2205,362,2209,368,2215,378,2218,382,2224,386,226,387,2232,390],[2114,372,2132,396,2156,396,2175,372,2175,350,2170,336,2166,330,2150,313,2130,290,2114,276,2098,276,2090,290,2090,310]],"Œ":[475,[310,216,2336,216,2397,222,2412,222,2420,215,420,210,2420,188,2337,162,290,160,2270,100,270,84,2270,75,279,75,2336,75,396,90,2417,96,420,96,2430,96,430,82,2430,64,2376,30,2296,10,258,10,2242,10,2212,28,204,43,2160,6,111,6,2074,6,2016,79,16,115,2016,161,2051,258,2104,328,2166,374,193,374,2230,374,257,349,2266,358,2316,364,373,364,2481,364,481,340,2481,324,454,318,2436,314,405,311,2356,306,318,295,2318,261,306,216],[232,230,2232,269,2214,308,2182,308,2131,250,2090,158,90,115,2090,94,2102,67,110,67,2137,67,2210,146,226,192,2232,217]],"œ":[453,[303,178,2303,184,2282,202,2263,202,2234,176,221,155,2226,154,234,154,2303,154],[2110,70,2150,137,2150,206,141,218,2120,206,2077,126,2077,65,83,57],[2238,264,2307,264,2361,202,361,170,2361,146,2294,107,2223,107,203,112,2198,100,2198,72,2206,60,224,60,2262,60,2316,74,316,74,2337,74,337,60,2337,41,2272,6,235,6,2183,6,156,40,2119,6,78,6,2050,6,2010,55,10,90,2010,152,2088,264,126,264,2172,264,199,226]],"Ŕ":[288,[284,286,2284,257,2250,204,2211,175,2178,151,178,148,2178,136,2194,114,2222,86,2244,66,2257,53,264,46,2277,33,277,24,2277,4,248,4,2210,4,2124,85,106,129,2098,105,2092,88,2080,51,2074,33,70,23,2062,4,55,4,2044,4,2011,42,2011,66,22,99,2056,198,62,280,2052,288,2037,315,37,324,2037,339,2114,372,2216,372,2284,324],[207,280,2207,302,166,302,2146,302,120,290,2132,272,132,256,2132,226,124,192,2130,196,2160,216,2176,228,186,238,2207,258],[2198,399,2188,395,2176,395,2164,410,2164,429,2176,448,2200,468,2219,484,2228,492,2239,501,242,503,2250,507,255,507,2267,507,2287,480,2287,458,2284,448,2271,439,2260,433,2232,420,2216,410]],"ŕ":[163,[188,389,2200,389,2220,362,2220,340,2216,330,2204,321,2192,315,2165,302,2148,292,140,287,2125,277,2108,277,2097,292,2097,311,2109,330,2134,350,2152,366,2161,374,2172,383,175,385,2182,389],[40,180,37,236,2037,264,54,264,2064,264,2084,249,89,233,2106,248,2146,266,162,266,2198,266,198,249,2198,240,2192,232,2188,228,2180,221,178,220,2166,212,162,209,2139,195,2107,156,99,120,2086,63,2060,6,2028,6,2013,36,2013,63,2032,116,2040,154]],"Ŗ":[288,[277,24,2277,4,248,4,2210,4,2124,85,106,129,2098,105,2092,88,2080,51,2074,33,70,23,2062,4,55,4,2044,4,2011,42,2011,66,22,99,2056,198,62,280,2052,288,2037,315,37,324,2037,339,2114,372,2216,372,2284,324,284,286,2284,257,2250,204,2211,175,2178,151,178,148,2178,136,2194,114,2222,86,2244,66,2257,53,264,46,2277,33],[207,280,2207,302,166,302,2146,302,120,290,2132,272,132,256,2132,226,124,192,2130,196,2160,216,2176,228,186,238,2207,258],[124,-6,2144,-6,2174,-35,174,-50,2174,-76,2119,-128,90,-128,2072,-128,72,-112,2072,-102,2112,-72,118,-62,2104,-64,2086,-49,2086,-29,2114,-6]],"ŗ":[163,[40,180,37,236,2037,264,54,264,2064,264,2084,249,89,233,2106,248,2146,266,162,266,2198,266,198,249,2198,240,2192,232,2188,228,2180,221,178,220,2166,212,162,209,2139,195,2107,156,99,120,2086,63,2060,6,2028,6,2013,36,2013,63,2032,116,2040,154],[34,-4,2053,-4,2082,-32,82,-47,2082,-74,2028,-125,-1,-125,1982,-125,-18,-110,1982,-100,2021,-69,27,-58,2012,-58,1996,-46,1996,-26,2023,-4]],"Ř":[288,[277,24,2277,4,248,4,2210,4,2124,85,106,129,2098,105,2092,88,2080,51,2074,33,70,23,2062,4,55,4,2044,4,2011,42,2011,66,22,99,2056,198,62,280,2052,288,2037,315,37,324,2037,339,2114,372,2216,372,2284,324,284,286,2284,257,2250,204,2211,175,2178,151,178,148,2178,136,2194,114,2222,86,2244,66,2257,53,264,46,2277,33],[207,280,2207,302,166,302,2146,302,120,290,2132,272,132,256,2132,226,124,192,2130,196,2160,216,2176,228,186,238,2207,258],[178,391,2166,391,2103,454,103,472,2103,484,2116,499,2136,499,2150,488,2174,461,184,452,2226,482,250,482,2268,482,268,464,2268,456,2252,442,2242,435,2226,424,2216,416,2201,404,197,400,2186,391]],"ř":[163,[40,180,37,236,2037,264,54,264,2064,264,2084,249,89,233,2106,248,2146,266,162,266,2198,266,198,249,2198,240,2192,232,2188,228,2180,221,178,220,2166,212,162,209,2139,195,2107,156,99,120,2086,63,2060,6,2028,6,2013,36,2013,63,2032,116,2040,154],[111,273,2100,273,2036,336,36,354,2036,366,2048,381,2068,381,2084,370,2106,343,118,334,2159,364,182,364,2201,364,201,346,2201,338,2185,324,2176,317,2159,306,2149,298,2134,286,130,282,2119,273]],"Ś":[270,[2205,395,2194,410,2194,429,2206,448,2230,468,2248,484,2258,492,2268,501,272,503,2279,507,284,507,2296,507,2316,480,2316,458,2313,448,2300,439,2289,433,2262,420,2245,410,236,405,2222,395],[250,110,2250,68,2168,6,2064,6,2001,58,2001,113,16,113,2028,113,2054,89,2087,65,2128,65,2180,99,2180,122,2124,176,2067,234,2067,265,2078,302,87,309,2114,336,2200,374,232,374,2251,374,2276,342,276,324,2276,317,2254,308,2211,300,189,291,2138,272,138,259,2138,253,2173,222,2214,187,2250,134]],"ś":[234,[172,264,2191,264,2228,218,228,200,2228,188,218,188,2212,188,2188,198,2165,198,2120,182,120,169,2120,164,2146,145,2178,125,2206,90,2206,48,2145,6,2064,6,2006,43,2006,82,22,82,2028,82,37,77,2062,62,2136,62,2136,82,2108,107,2074,128,2046,158,46,173,2046,200,2144,264],[2136,277,2124,292,2124,311,2136,330,2160,350,2179,366,2188,374,2199,383,202,385,2210,389,215,389,2227,389,2247,362,2247,340,2244,330,2231,321,2220,315,2192,302,2176,292,167,287,2152,277]],"Ş":[270,[2167,283,2138,266,2138,253,2173,222,2214,187,2250,134,250,110,2250,70,2176,10,124,7,2118,-6,111,-18,2126,-20,2158,-38,158,-50,2158,-71,2093,-106,54,-106,2039,-106,2018,-93,2018,-80,2042,-74,2084,-66,98,-59,2094,-56,2072,-50,2057,-46,57,-42,2057,-34,78,10,2043,20,2001,64,2001,113,16,113,2028,113,2054,89,2087,65,2128,65,2180,99,2180,122,2124,176,2067,234,2067,265,2078,302,87,309,2114,336,2200,374,232,374,2251,374,2276,342,276,324,2276,317,2254,308,2211,300]],"ş":[234,[172,264,2191,264,2228,218,228,200,2228,188,218,188,2212,188,2188,198,2165,198,2120,182,120,169,2120,164,2146,145,2178,125,2206,90,2206,49,2149,8,111,6,2108,-2,100,-14,2115,-16,2148,-35,148,-46,2148,-68,2082,-102,43,-102,2028,-102,2008,-90,2008,-76,2032,-70,2074,-62,88,-56,2084,-52,2062,-47,2046,-42,46,-38,2046,-29,66,11,2039,18,2006,48,6,61,2006,82,22,82,2028,82,37,77,2062,62,2136,62,2136,82,2108,107,2074,128,2046,158,46,173,2046,200,2144,264]],"Š":[270,[279,482,2298,482,298,464,2298,456,2282,442,2272,435,2256,424,2246,416,2230,404,226,400,2216,391,208,391,2196,391,2132,454,132,472,2132,484,2145,499,2165,499,2180,488,2203,461,214,452,2256,482],[250,110,2250,68,2168,6,2064,6,2001,58,2001,113,16,113,2028,113,2054,89,2087,65,2128,65,2180,99,2180,122,2124,176,2067,234,2067,265,2078,302,87,309,2114,336,2200,374,232,374,2251,374,2276,342,276,324,2276,317,2254,308,2211,300,189,291,2138,272,138,259,2138,253,2173,222,2214,187,2250,134]],"š":[234,[172,264,2191,264,2228,218,228,200,2228,188,218,188,2212,188,2188,198,2165,198,2120,182,120,169,2120,164,2146,145,2178,125,2206,90,2206,48,2145,6,2064,6,2006,43,2006,82,22,82,2028,82,37,77,2062,62,2136,62,2136,82,2108,107,2074,128,2046,158,46,173,2046,200,2144,264],[210,364,2228,364,228,346,2228,338,2212,324,2202,317,2186,306,2176,298,2161,286,157,282,2146,273,138,273,2126,273,2063,336,63,354,2063,366,2076,381,2096,381,2110,370,2134,343,144,334,2186,364]],"Ţ":[252,[122,302,2068,298,64,298,2052,298,2028,328,28,344,2028,368,170,368,2243,368,2312,338,312,317,2312,310,2297,299,2274,299,2213,302,188,302,2190,296,2190,280,2178,234,2158,150,2132,31,128,20,2124,5,110,-18,2125,-20,2158,-38,158,-50,2158,-71,2092,-106,53,-106,2038,-106,2018,-93,2018,-80,2042,-74,2084,-66,98,-59,2094,-56,2072,-50,2056,-46,56,-42,2056,-33,2082,22,2086,30,90,32,2076,50,2076,72,2118,246]],"ţ":[182,[2138,191,2122,142,2100,70,2100,65,2116,65,2178,88,184,88,2196,88,2196,54,2130,6,93,6,2085,6,74,12,2070,2,61,-14,2076,-16,2108,-35,108,-46,2108,-68,2043,-102,4,-102,1989,-102,1968,-90,1968,-76,1992,-70,2034,-62,48,-56,2044,-52,2022,-47,2007,-42,7,-38,2007,-30,2033,25,35,30,2036,34,42,36,2033,49,2033,69,2042,104,2064,170,69,188,2050,183,2030,183,2008,210,8,223,2008,239,85,250,2094,296,94,330,2094,346,110,346,2122,346,2163,314,2163,284,156,256,2180,257,193,257,2230,257,230,240,2230,229,2187,214,142,204]],"Ť":[252,[104,302,2050,298,45,298,2033,298,2009,328,9,344,2009,368,152,368,2224,368,2294,338,294,317,2294,310,2278,299,2256,299,2194,302,170,302,2172,296,2172,280,2160,234,2139,150,2114,32,2104,9,100,9,2090,9,2058,48,2058,72,2099,246],[153,391,2142,391,2078,454,78,472,2078,484,2090,499,2110,499,2126,488,2148,461,160,452,2201,482,224,482,2243,482,243,464,2243,456,2227,442,2218,435,2201,424,2191,416,2176,404,172,400,2161,391]],"ť":[261,[220,394,2240,394,2270,366,270,351,2270,324,2215,273,186,273,2168,273,168,288,2168,298,2208,329,214,340,2199,340,2182,352,2182,372,2210,394],[176,257,2214,257,214,240,2214,229,2170,214,126,204,2122,191,114,167,2084,72,84,68,2084,65,2100,65,2162,88,168,88,2180,88,2180,54,2113,6,76,6,2060,6,2016,41,16,59,2016,74,2047,170,52,188,2033,183,2013,183,1991,210,-9,223,1991,239,68,250,2078,296,78,330,2078,346,93,346,2106,346,2146,314,2146,284,140,256,2164,257]],"Ū":[289,[252,442,2252,432,2220,424,2157,413,140,410,2110,404,2091,404,2073,427,73,436,2073,450,2142,457,212,457,2252,457],[78,374,2090,374,2129,338,2129,303,2093,159,2093,104,2106,76,2131,76,2164,111,2194,168,2215,246,2215,314,2208,354,208,358,2208,374,222,374,2238,374,2288,320,2288,246,2262,149,2218,63,2150,6,2080,6,2023,80,2023,157,2043,258,2063,340,2063,374]],"ū":[240,[186,252,2190,264,2214,264,2246,223,246,208,2246,202,2200,66,188,27,2180,6,164,6,2154,6,2140,20,2140,52,146,80,2095,6,64,6,2048,6,2004,48,4,67,2004,115,2058,264,82,264,2096,264,2119,238,119,222,2119,216,106,189,2068,104,68,72,2068,70,71,70,2078,70,2120,117,2172,206],[66,318,2066,332,2134,339,204,339,2244,339,244,324,2244,314,2212,306,2150,295,132,292,2102,286,2084,286,2066,309]],"Ů":[289,[2180,429,2188,442,2188,458,2182,467,2170,467,2162,455,2162,439,2170,429],[2150,393,2122,423,2122,470,2157,505,2201,505,2230,475,2230,428,2194,393],[78,374,2090,374,2129,338,2129,303,2093,159,2093,104,2106,76,2131,76,2164,111,2194,168,2215,246,2215,314,2208,354,208,358,2208,374,222,374,2238,374,2288,320,2288,246,2262,149,2218,63,2150,6,2080,6,2023,80,2023,157,2043,258,2063,340,2063,374]],"ů":[240,[186,252,2190,264,2214,264,2246,223,246,208,2246,202,2200,66,188,27,2180,6,164,6,2154,6,2140,20,2140,52,146,80,2095,6,64,6,2048,6,2004,48,4,67,2004,115,2058,264,82,264,2096,264,2119,238,119,222,2119,216,106,189,2068,104,68,72,2068,70,71,70,2078,70,2120,117,2172,206],[2222,310,2186,275,2142,275,2114,305,2114,352,2150,387,2194,387,2222,357],[2174,349,2163,349,2154,337,2154,321,2162,311,2172,311,2181,324,2181,340]],"Ű":[289,[242,508,2256,508,2274,486,2274,464,2271,454,2263,444,2258,438,2242,426,2236,421,2226,412,2222,409,2214,402,2210,400,207,398,2200,394,2188,394,2181,408,181,416,2181,432,200,462,2202,466,2211,480,2215,486,2221,496,2224,500,2230,504,232,505,2238,508],[2120,490,2138,514,2162,514,2181,490,2181,468,2176,454,2172,448,2156,431,2136,408,2120,394,2104,394,2096,408,2096,428],[78,374,2090,374,2129,338,2129,303,2093,159,2093,104,2106,76,2131,76,2164,111,2194,168,2215,246,2215,314,2208,354,208,358,2208,374,222,374,2238,374,2288,320,2288,246,2262,149,2218,63,2150,6,2080,6,2023,80,2023,157,2043,258,2063,340,2063,374]],"ű":[240,[235,390,2248,390,2266,368,2266,346,2264,336,2256,326,2250,320,2234,308,2228,303,2219,294,2215,291,2207,284,2202,282,199,280,2193,276,2181,276,2174,290,174,298,2174,314,192,344,2195,348,2204,362,2208,368,2214,378,2217,382,2222,386,224,387,2231,390],[186,252,2190,264,2214,264,2246,223,246,208,2246,202,2200,66,188,27,2180,6,164,6,2154,6,2140,20,2140,52,146,80,2095,6,64,6,2048,6,2004,48,4,67,2004,115,2058,264,82,264,2096,264,2119,238,119,222,2119,216,106,189,2068,104,68,72,2068,70,71,70,2078,70,2120,117,2172,206],[2112,276,2097,276,2089,290,2089,310,2112,372,2130,396,2155,396,2174,372,2174,350,2168,336,2164,330,2148,313,2128,290]],"Ų":[272,[116,-32,135,-31,2143,-31,2158,-46,158,-53,2158,-82,82,-82,2064,-82,2038,-62,2038,-37,2059,2,75,20,2053,36,2023,91,23,114,2023,178,53,299,2063,340,2063,374,78,374,2090,374,2129,338,2129,303,2093,159,2093,104,2106,76,2131,76,2164,111,2194,168,2215,246,2215,314,2208,354,208,358,2208,374,222,374,2238,374,2288,320,288,287,2288,235,2251,116,2178,19,135,8,2130,3,121,-5,2101,-22,2101,-32]],"ų":[240,[154,-40,173,-38,2181,-38,2196,-53,196,-60,2196,-88,120,-88,2102,-88,2076,-70,76,-58,2076,-38,2119,24,140,38,2142,58,146,80,2095,6,64,6,2048,6,2004,48,4,67,2004,115,2058,264,82,264,2096,264,2119,238,119,222,2119,216,106,189,2068,104,68,72,2068,70,71,70,2078,70,2120,117,2172,206,186,252,2190,264,2214,264,2246,223,246,208,2246,202,2200,66,2185,18,181,14,2177,4,2139,-29,2139,-40]],"Ÿ":[280,[2194,456,2216,480,2236,480,2263,432,2263,414,2248,400,240,400,2226,400,2194,432],[2106,456,2126,480,2147,480,2174,432,2174,414,2158,400,151,400,2138,400,2106,432],[151,202,2160,202,2206,288,2252,374,264,374,2281,374,2304,342,304,321,2304,306,2252,220,2172,94,150,50,2144,36,2114,6,101,6,2081,6,81,38,2081,58,119,127,2125,138,128,144,2106,152,2070,191,59,216,2037,267,37,316,2037,346,2050,374,72,374,2082,374,2094,343,2102,286,2119,242,2144,202]],"Ź":[323,[2194,395,2182,410,2182,429,2194,448,2219,468,2238,484,2246,492,2258,501,260,503,2268,507,274,507,2286,507,2306,480,2306,458,2302,448,2290,439,2278,433,2250,420,2234,410,225,405,2210,395],[2256,340,2282,292,2282,257,2245,207,2193,161,2142,120,2105,88,105,83,2105,76,112,76,2137,76,2225,88,246,88,2280,88,280,70,2280,55,2211,24,2122,6,86,6,2062,6,2024,58,2024,100,2085,164,2157,219,2218,268,218,275,2218,298,156,298,2135,298,2106,292,101,292,2088,292,2060,330,60,342,2060,356,89,362,2105,366,130,366,2184,366,240,345]],"ź":[230,[87,70,196,74,2206,74,2222,64,222,54,2222,31,2134,6,68,6,2044,6,2000,48,0,62,2000,80,2082,137,2163,185,163,192,2163,197,2109,197,2075,191,2054,191,2027,226,27,236,2027,250,2078,264,2140,264,176,256,2192,251,2223,209,223,198,2223,176,2180,130,2128,99,2084,74,84,71,2084,70],[2134,277,2122,292,2122,311,2134,330,2159,350,2178,366,2186,374,2198,383,200,385,2208,389,214,389,2226,389,2246,362,2246,340,2242,330,2230,321,2218,315,2190,302,2174,292,165,287,2150,277]],"Ż":[323,[214,392,2200,392,2168,424,2168,448,2188,472,2209,472,2236,425,2236,407,2221,392],[2256,340,2282,292,2282,257,2245,207,2193,161,2142,120,2105,88,105,83,2105,76,112,76,2137,76,2225,88,246,88,2280,88,280,70,2280,55,2211,24,2122,6,86,6,2062,6,2024,58,2024,100,2085,164,2157,219,2218,268,218,275,2218,298,156,298,2135,298,2106,292,101,292,2088,292,2060,330,60,342,2060,356,89,362,2105,366,130,366,2184,366,240,345]],"ż":[230,[154,274,2140,274,2108,306,2108,330,2128,354,2149,354,2176,307,2176,289,2161,274],[87,70,196,74,2206,74,2222,64,222,54,2222,31,2134,6,68,6,2044,6,2000,48,0,62,2000,80,2082,137,2163,185,163,192,2163,197,2109,197,2075,191,2054,191,2027,226,27,236,2027,250,2078,264,2140,264,176,256,2192,251,2223,209,223,198,2223,176,2180,130,2128,99,2084,74,84,71,2084,70]],"Ž":[323,[268,482,2286,482,286,464,2286,456,2270,442,2261,435,2244,424,2234,416,2220,404,215,400,2204,391,196,391,2185,391,2122,454,122,472,2122,484,2134,499,2154,499,2169,488,2192,461,203,452,2244,482],[2256,340,2282,292,2282,257,2245,207,2193,161,2142,120,2105,88,105,83,2105,76,112,76,2137,76,2225,88,246,88,2280,88,280,70,2280,55,2211,24,2122,6,86,6,2062,6,2024,58,2024,100,2085,164,2157,219,2218,268,218,275,2218,298,156,298,2135,298,2106,292,101,292,2088,292,2060,330,60,342,2060,356,89,362,2105,366,130,366,2184,366,240,345]],"ž":[230,[86,70,196,74,2206,74,2222,64,222,54,2222,31,2133,6,67,6,2043,6,2000,48,2000,76,2051,118,2112,154,2162,186,2162,197,2108,197,2074,191,2054,191,2026,226,26,236,2026,250,2077,264,2139,264,176,256,2192,251,2222,209,222,198,2222,176,2179,130,2127,99,2084,74,84,71,2084,70],[208,364,2226,364,226,346,2226,338,2210,324,2200,317,2184,306,2174,298,2159,286,155,282,2144,273,136,273,2124,273,2061,336,61,354,2061,366,2074,381,2094,381,2108,370,2132,343,142,334,2184,364]],"‘":[176,[2071,264,2038,301,2038,364,2094,441,2141,441,141,421,2141,412,2104,360,2104,326,2131,304,2131,284,2110,264,97,264]],"’":[176,[2105,441,2138,404,2138,341,2082,264,2035,264,35,284,2035,293,2072,344,2072,379,2045,401,2045,421,2066,441,79,441]],"“":[303,[2198,264,2164,301,2164,364,2221,441,2268,441,268,421,2268,412,2231,360,2231,326,2258,304,2258,284,2237,264,224,264],[2071,264,2038,301,2038,364,2094,441,2141,441,141,421,2141,412,2104,360,2104,326,2131,304,2131,284,2110,264,97,264]],"”":[298,[2105,441,2138,404,2138,341,2082,264,2035,264,35,284,2035,293,2072,344,2072,379,2045,401,2045,421,2066,441,79,441],[2226,441,2260,404,2260,341,2204,264,2156,264,156,284,2156,293,2194,344,2194,379,2166,401,2166,421,2188,441,200,441]],"…":[398,[371,-2,2355,-2,2316,36,2316,65,2340,94,2366,94,2398,38,398,23,2398,16,2380,-2],[220,-2,2204,-2,2166,36,2166,65,2190,94,2216,94,2248,38,248,23,2248,16,2230,-2],[72,-2,2056,-2,2016,36,2016,65,2042,94,2067,94,2099,38,99,23,2099,16,2080,-2]]}`),c:{}};function $(e,t,n=0){let r=Math.imul(e^0x9e3779b9,0x85ebca6b)^Math.imul(t+0x3c6ef372,0xc2b2ae35)^Math.imul(n+521288629,668265263);return r=Math.imul(r^r>>>15,739982445),(((r=Math.imul(r^r>>>12,695872825))^r>>>15)>>>0)/4294967296}const ob=(e,t=7)=>{let n=t;for(let t=0;t<e.length;t++)n=Math.imul(n,31)+e.charCodeAt(t)|0;return n>>>0},sb=(e,t,n=0)=>$(e,t,n)*2-1,cb=ab;cb.g.Z=[...cb.g.Z.slice(0,2),[42,167,39,211,278,228,284,184]];const lb=e=>e.replace(/[\u2018\u02bb\u2019`]/g,`'`).replace(/\bMc(?=\p{Lu})/gu,``).toUpperCase().replace(/\u0001/g,`Mc`),ub=e=>cb.g[e]?e:cb.g[e.normalize(`NFD`)[0]]?e.normalize(`NFD`)[0]:e.trim()?`?`:` `,db=e=>[...e].some(e=>e!==`?`&&ub(e)===`?`);function fb(e,t,n,r,i,a,o=0){e.save(),e.translate(n,r+a),e.transform(1,o,-.1,1,0,0),e.font=`800 ${a*1.28}px system-ui, sans-serif`,e.textAlign=`left`,e.textBaseline=`alphabetic`;let s=Math.min(1,i/Math.max(1,e.measureText(t).width));e.scale(s,s),e.fillText(t,0,0),e.restore()}function pb(e){let t=0;for(let n of e)t+=n===` `?.36:db(n)?/\p{M}|\u200d/u.test(n)?0:/[\u1100-\u11ff\u2e80-\ud7a3\uf900-\ufaff\uff00-\uffef]|\p{Extended_Pictographic}/u.test(n)?1.32:.92:cb.g[ub(n)][0]/cb.cap+.035;return Math.max(.1,t-.035)}function mb(e,t){let n=[];for(let t=0;t<e.length;t+=2)n.push(e[t]>1200?[e[t]-2e3,e[t+1],!1]:[e[t],e[t+1],!0]);let r=[];n.forEach((e,t)=>{r.push(e);let i=n[(t+1)%n.length];!e[2]&&!i[2]&&r.push([(e[0]+i[0])/2,(e[1]+i[1])/2,!0])});let i=r.findIndex(e=>e[2]),a=[...r.slice(i),...r.slice(0,i)],o=[];for(let e=0;e<a.length;e++){let n=a[e],r=a[(e+1)%a.length];if(n[2]){if(r[2]){let e=Math.max(1,Math.round(Math.hypot(r[0]-n[0],r[1]-n[1])/(150/t)));for(let t=0;t<e;t++)o.push(n[0]+(r[0]-n[0])*t/e,n[1]+(r[1]-n[1])*t/e)}else{let i=a[(e+2)%a.length];for(let e=0;e<t;e++){let a=e/t,s=1-a;o.push(s*s*n[0]+2*s*a*r[0]+a*a*i[0],s*s*n[1]+2*s*a*r[1]+a*a*i[1])}}}}return o}const hb=/* @__PURE__ */ new Map,gb=(e,t)=>{let n=t+e,r=hb.get(n);return r||hb.set(n,r=cb.g[e].slice(1).map(e=>mb(e,t))),r};function _b(e,t,n,r=1,i=!1){let a=[],o=[],s=n/cb.cap,c={},l=0,u=0,d=i?7:4,f=sb(t,3)*.02;for(let p of e){if(p===` `){l+=.36*n*r,u++;continue}let e=ub(p),m=c[e]=(c[e]??0)+1,h=t+u*7919+m*104729,g=cb.g[e][0]/cb.cap,_=e===`'`||e===`-`||e===`.`,v=m%2?1:-1,y=1+.05*sb(h,1)+(u===0?.05:0),b=1+.065*sb(h,2),x=.045*sb(h,3)+.028*v-.01,S=.04*sb(h,4)+.012*v,C=(.03*sb(h,5)+.018*Math.sin(u*.9+t))*n,w=.011*sb(h,6)+.006*v,T=$(h,11)*6.3,E=$(h,12)*6.3,D=$(h,13)*6.3,O=.02+.016*$(h,14),ee=.05*sb(h,15),k=g*cb.cap/2,A=cb.cap/2;for(let t of gb(e,d)){let e=t.length/2,c=Array(t.length);for(let a=0;a<e;a++){let o=t[2*a],u=t[2*a+1],d=(a+e-1)%e,p=(a+1)%e,m=t[2*p]-t[2*d],g=t[2*p+1]-t[2*d+1],_=Math.hypot(m,g)||1,v=o/cb.cap,j=u/cb.cap,M=(w+.013*Math.sin(5.1*j+2.3*v+D)+.01*(.5-j)+(i?.0045*sb(h,a+100)+.004*sb(h,(a>>1)+700):0))*cb.cap;o+=g/_*-M,u+=m/_*M,o+=(O*Math.sin(3.4*j+T)+.012*Math.sin(6.2*j+2*v+E)+ee*(j-.5)*(j-.5))*cb.cap,u+=(O*.8*Math.sin(3.9*v+E)+.01*Math.sin(6*v-3*j+T))*cb.cap,o=(o-k)*b,u=(u-A)*y;let N=o+u*x-u*S,P=u+o*S;c[2*a]=l+(N*r+k*b*r)*s,c[2*a+1]=n-(P+A)*s-C-l*f}a.push(c),o.push(u)}l+=(g*b*r+.035*r*(1+(_?-.6:0))+.02*sb(h,8))*n,u++}return{shapes:a,of:o,w:l-.035*n*r,h:n,letters:u}}const vb={A:`0,0 2.9,10 6,0|1,3.5 5,3.4;~0,0 .7,6.4 2.8,10 5,6.6 5.8,0|.6,4 5.4,4.2;.2,0 3.4,10|3.2,10 5.8,-.3|1.2,3 5.4,3.4`,B:`0,0 0,10|~0,10 4,9.8 4.5,7.4 3,5.6 0,5.3|~0,5.3 4,5.2 5.3,2.8 3.7,.4 0,0;~.2,10 .1,5 0,0 3.6,.3 5.2,2.6 3.2,5.2 .4,5.3|~.2,10 3.4,10 4.2,7.6 2.6,5.6 .4,5.3`,C:`~5.4,8.3 3.7,10 1.2,9 .1,5 1.2,1.1 3.6,0 5.5,1.6;~5,9.2 1.8,9.6 .1,5.4 1.4,.7 5.2,.7`,D:`0,0 0,10|~0,10 3.9,9.6 5.8,5.4 4.2,.9 0,0;~.4,10 .2,5 0,.1 4,.6 6,5 3.6,9.6 -.4,9.8`,E:`4.9,10 0,10 0,0 5.1,0|0,5.2 4,5.2;0,10.1 .1,0|0,10 4.8,10.3|.1,5.3 4.3,5.5|.1,0 5,-.2;~4.8,9.2 2.4,10.1 .6,8.2 2.8,5.5|~2.8,5.5 .1,3.9 .6,.7 3,0 5,1.2`,F:`4.8,10 0,10 0,0|0,5.3 3.9,5.3;0,10 .2,0|-.4,9.8 4.9,10.4|.1,5 3.8,5.4`,G:`~5.4,8.5 3.6,10 1.1,8.8 .1,4.8 1.2,1 3.5,0 5.5,1.5 5.6,4.4|5.8,4.4 3.3,4.4;~5,9.4 1.6,9 .1,4.6 2.2,.1 5.2,1.6 5.4,4.6 3,4.5`,H:`0,10 0,0|5.3,10 5.3,0|0,5.2 5.3,5.2;.3,10 0,0|5.6,10.2 5.1,-.2|0,4.8 5.4,5.6`,I:`.6,10 .6,0;0,10 3,10|1.5,10 1.5,0|0,0 3,0`,J:`~4.3,10 4.3,3 3.2,.4 1.3,.2 0,2;2,10 5.4,10|~3.9,10 3.8,2.6 2.4,.1 .2,1.4`,K:`0,10 0,0|5,10 .2,4.4|1.5,5.7 5.2,0;.2,10.2 0,-.2|~4.9,9.8 2.2,6.2 .2,5|~.2,5 3,3.6 5.3,-.2`,L:`0,10 0,0 4.7,0;~.4,10 0,4 .2,.2 2.6,0 4.9,.4`,M:`0,0 .3,10 3.4,3.4 6.5,10 6.8,0;~0,0 .8,8 1.4,10 2.8,6 3.4,3.6 4.4,6.6 5.8,10 6.3,7 6.8,0`,N:`0,0 0,10 5.3,0 5.3,10;~0,0 .3,9 .8,10 3,4.6 5,.2 5.4,1.4 5.6,10`,O:`~3.1,10 .8,8.4 .1,5 1,1.2 3.1,0 5.2,1.4 6,5 5.1,8.7 2.8,10;~3.6,9.8 .8,8.6 .2,3.6 2.6,.1 5.6,2.4 5.6,7.4 2.8,10.2`,P:`0,0 0,10|~0,10 3.9,9.8 5.1,7.3 3.8,5 0,4.6;~.2,0 .3,6 0,9.8 3.4,10.2 5,7.8 3.4,5 .1,4.8`,Q:`~3.1,10 .8,8.4 .1,5 1,1.2 3.1,0 5.2,1.4 6,5 5.1,8.7 2.8,10|3.7,2.6 6.3,-.8`,R:`0,0 0,10|~0,10 3.8,9.8 5,7.5 3.6,5.3 0,5|2.4,5 5.4,0;~.1,0 .2,5 0,9.8 3.6,10 4.8,7.6 3,5.2 .3,4.9|~2.2,4.9 3.6,2.4 5.6,-.2`,S:`~4.8,8.6 3.2,10 .9,9 .6,7 2.8,5.3 4.9,3.4 4.4,.9 2.2,0 0,1.5;~4.9,9.3 1.6,9.8 .5,7.2 3.8,4.8 4.6,1.4 .2,.4`,T:`0,10 5.6,10|2.8,10 2.8,0;-.2,9.7 5.9,10.3|2.6,10 3,-.2`,U:`~0,10 0,3.6 1,.6 2.8,0 4.6,.7 5.4,3.6 5.4,10;~.2,10 .2,2.4 2.4,-.1 5,2.4 5.3,10|~5.3,4 5.4,1 5.8,0`,V:`0,10 2.7,0 5.5,10;~0,10 1.6,4 2.6,.1 3.8,4.6 5.8,10.4`,W:`0,10 1.9,0 3.9,7.6 5.9,0 7.8,10;~0,10 .8,2 2,.1 3.4,3 3.9,7 4.6,2 5.9,.1 7,3 7.6,10`,X:`0,10 5.3,0|5.2,10 -.1,0`,Y:`0,10 2.7,5 5.4,10|2.7,5 2.7,0;0,10 2.9,5.2|5.6,10.2 1.4,-.4`,Z:`0,10 5,10 -.1,0 5.3,0;0,9.8 5.1,10.2 0,0 5.4,.2|.8,5 4.2,5.2`,0:`~2.6,10 .6,8.4 .1,5 .8,1.2 2.6,0 4.5,1.4 5.1,5 4.4,8.7 2.4,10`,1:`.9,0 .9,10;0,8 1.8,10 1.8,0|.2,0 3.4,0`,2:`~.2,7.8 1.2,9.7 3.2,9.9 4.6,8 3.8,5.4 .1,.1|0,0 5,0;~0,8 2.4,10.2 4.4,7.6 1.8,2 0,.1 2,.6 5.2,0`,3:`~.3,8.7 2.2,10 4.3,8.9 4,6.4 1.8,5.4|~1.8,5.4 4.4,4.7 4.8,2 2.9,.1 .1,1.2;0,10 4.6,10 1.8,6|~1.8,6 4.6,5 4.6,1.4 2.2,-.1 0,1.4`,4:`3.8,0 3.8,10 0,3.1 5.4,3.1;.6,10 0,4.6 5,4.8|4,8.6 3.8,-.2`,5:`4.6,10 .6,10 .3,5.6|~.3,5.6 2.7,6.3 4.8,4.4 4.4,1.2 2.2,0 0,1.2`,6:`~4.2,9.5 1.6,7.8 .1,3.8 .9,.6 2.8,0 4.7,1.4 4.5,4.4 2.4,5.4 .4,3.8`,7:`0,10 5,10 1.6,0;0,9.8 4.9,10 1.9,-.1|1.2,5.2 4.7,5.5`,8:`~2.6,5.3 .5,7.3 1,9.4 2.7,10 4.4,9 4.4,7 2.6,5.3 .3,3.6 .5,.9 2.6,0 4.8,1.1 4.9,3.7 2.4,5.4`,9:`~4.6,7.6 3.2,5 1,5.2 .2,7.6 1.4,9.8 3.4,9.7 4.6,7.6|~4.6,8.4 4.4,3.4 3.4,0;~4.4,8.6 2,10 .2,7.8 1.6,5.4 4.3,7.2|4.4,9.4 4.1,-.2`,a:`~4,4.9 2.4,6.1 .5,4.8 .2,2 1.5,.1 3.2,.8 4.1,3|~4.2,6 4.1,2 4.9,.1`,b:`.1,10 0,.2|~.1,3.6 1.6,6 3.8,5 4.2,2.4 2.8,.1 .8,.2 .1,1.6`,c:`~4,5 2.3,6.1 .5,4.6 .3,1.8 1.9,0 4.1,1`,d:`~4,4.8 2.4,6 .5,4.8 .2,2 1.6,.1 3.4,.9 4.1,3|4.3,10 4.2,0`,e:`~.4,3.1 3.9,3.6 3.4,5.7 1.9,6.1 .3,4 .5,1.2 2,0 4.1,.9`,f:`~3.6,9.4 2.3,10 1.4,8.4 1.3,0|0,5.8 3.2,6`,g:`~4,4.8 2.4,6 .5,4.8 .3,2.2 1.7,.3 3.4,1.2 4.1,3|~4.2,6 4.1,-1 3,-3.2 .4,-2.6`,h:`.1,10 0,0|~0,3.4 1.8,5.9 3.6,5.2 3.9,0`,i:`.3,6 .2,0|.4,8.4 .5,8.7`,j:`~2,6 1.9,-1.4 .9,-3.2 -.6,-2.4|2.1,8.4 2.2,8.7`,k:`0,10 0,0|3.6,5.8 .1,2.6|1.3,3.6 3.9,0`,l:`.3,10 .3,0;~.4,10 .2,2 .8,.1 1.8,.4`,m:`.1,6 0,0|~0,3.6 1.5,5.9 2.9,5.2 3.1,0|~3.1,3.6 4.6,5.9 6,5.2 6.2,0`,n:`.1,6 0,0|~0,3.4 1.8,5.9 3.6,5.1 3.9,0`,o:`~2.2,6.1 .5,5 .2,2.4 1.7,.1 3.6,.8 4.2,3.4 3.1,5.8 1.9,6.1`,p:`.1,6 -.1,-3.4|~.1,3.8 1.7,6 3.8,5 4.1,2.4 2.6,.1 .8,.4 0,1.6`,q:`~4,4.8 2.4,6 .5,4.8 .2,2.2 1.6,.1 3.4,.9 4.1,3|4.2,6 4.1,-3.4`,r:`.1,6 .1,0|~.1,3.4 1.3,5.6 3.1,5.8`,s:`~3.6,5.2 2.1,6.1 .5,5 1.6,3.4 3.5,2 2.9,.3 1.3,-.1 0,.8`,t:`~1.6,8.6 1.4,2 2.2,.1 3.6,.6|0,5.9 3.4,6.1`,u:`~0,6 .1,1.6 1.5,0 3.2,.9 4,3.2|4,6 4.1,0`,v:`0,6 1.9,0 3.9,6.1`,w:`0,6 1.4,0 2.9,4.8 4.4,0 5.8,6.1`,x:`0,6 3.9,0|3.8,6 0,0`,y:`0,6 2.1,.6|~4.1,6 2,.2 .9,-2.8 -.3,-3.2`,z:`0,5.9 3.7,6 0,.1 3.9,0`,"'":`.4,10.4 .1,8;`,".":`.2,.1 .4,.3`,",":`~.6,.6 .6,-.6 0,-1.8`,"!":`.4,10 .4,3|.4,.2 .5,.4`,"?":`~.1,8.2 1.8,10 4,8.6 3.4,6.2 1.9,4.8 1.9,3|1.9,.2 2,.4`,"-":`0,4.6 3,4.7`,"+":`0,5 4.4,5|2.2,7.3 2.2,2.7`,":":`.3,5 .4,5.2|.3,1 .4,1.2`,"#":`1.4,9.4 .8,.4|4,9.6 3.4,.6|0,6.6 5,6.8|-.2,3.2 4.7,3.4`,"&":`~5.2,.2 1.4,6.8 1.6,9.4 3,9.8 3.6,8 .4,3.6 .6,.8 2.4,0 4.4,1.8 5,4`,"/":`0,-.4 3.4,10.4`,"=":`0,6.2 4,6.3|0,3.6 4,3.7`,"%":`0,0 5,10|~1,10 0,8.8 1,7.6 2,8.8 .9,10|~4.4,2.4 3.4,1.2 4.4,0 5.4,1.2 4.3,2.4`,$:`~4.6,8.4 2.6,9.2 .7,7.6 2.6,5 4.4,2.8 2.4,.8 0,1.8|2.6,10.6 2.4,-.6`,"(":`~1.8,10.6 .2,6 .3,3 1.8,-.8`,")":`~.2,10.6 1.8,7 1.7,3 .2,-.8`,'"':`.3,10.4 .1,8.2|1.8,10.4 1.6,8.2`,"*":`2,9.6 2,5.2|.2,8.6 3.8,6.2|3.8,8.6 .2,6.2`,"@":`~4.2,6.4 2.6,7 2,4 3.4,3 4.4,6 4.6,3.4 6,4.6 5,8.4 2,8.8 .2,5 1.6,1.2 5,1`},yb=[{slant:.02,wide:1.02,small:1,caps:1,line:.135,press:.12,shaky:.5,gap:1.7,way:0,climb:0,hook:0,round:0},{slant:.34,wide:.92,small:1,caps:1,line:.115,press:.42,shaky:.9,gap:1.3,way:1,climb:.05,hook:.7,round:.35},{slant:.05,wide:.86,small:.95,caps:0,line:.095,press:.1,shaky:.3,gap:1.5,way:0,climb:0,hook:0,round:.1},{slant:-.02,wide:1.26,small:1,caps:1,line:.185,press:.22,shaky:.7,gap:1.8,way:0,climb:.01,hook:0,round:.15},{slant:.1,wide:1.06,small:1.04,caps:0,line:.125,press:.2,shaky:.5,gap:1.7,way:1,climb:.01,hook:.2,round:.3},{slant:-.22,wide:.98,small:1,caps:1,line:.125,press:.25,shaky:.8,gap:1.6,way:2,climb:-.03,hook:.1,round:.2},{slant:.07,wide:.66,small:1,caps:1,line:.105,press:.16,shaky:.45,gap:1.35,way:1,climb:0,hook:0,round:0},{slant:0,wide:1.2,small:1.12,caps:0,line:.145,press:.1,shaky:.4,gap:1.5,way:1,climb:0,hook:0,round:.6},{slant:.12,wide:.98,small:.76,caps:2,line:.12,press:.2,shaky:.35,gap:1.6,way:0,climb:.01,hook:0,round:.05},{slant:.22,wide:.94,small:.92,caps:0,line:.13,press:.5,shaky:1.7,gap:1.05,way:1,climb:.04,hook:.9,round:.5},{slant:.28,wide:.98,small:1,caps:0,line:.105,press:.3,shaky:.4,gap:.55,way:1,climb:.02,hook:.3,round:.5,join:!0},{slant:.16,wide:.88,small:1,caps:1,line:.082,press:.35,shaky:1.05,gap:1.75,way:2,climb:-.01,hook:.5,round:0}],bb=/* @__PURE__ */ new Map;function xb(e,t){let n=e+t,r=bb.get(n);if(!r){let i=vb[e].split(`;`).filter(Boolean);r=i[t%i.length].split(`|`).map(e=>({soft:e[0]===`~`,p:e.replace(`~`,``).trim().split(` `).map(e=>e.split(`,`).map(Number))})),bb.set(n,r)}return r}const Sb=e=>vb[e]?e:vb[e.normalize(`NFD`)[0]]?e.normalize(`NFD`)[0]:vb[e.toUpperCase()]?e.toUpperCase():e===`’`||e===`‘`?`'`:e===`⁄`?`/`:``;function Cb(e,t,n){if(!t||e.length<3){let t=[];for(let r=0;r+1<e.length;r++){let i=Math.max(2,Math.round(Math.hypot(e[r+1][0]-e[r][0],e[r+1][1]-e[r][1])/10*n*2));for(let n=0;n<i;n++)t.push([e[r][0]+(e[r+1][0]-e[r][0])*n/i,e[r][1]+(e[r+1][1]-e[r][1])*n/i])}return t.push(e[e.length-1]),t}let r=[],i=t=>e[Math.max(0,Math.min(e.length-1,t))];for(let t=0;t+1<e.length;t++){let e=i(t-1),a=i(t),o=i(t+1),s=i(t+2);for(let t=0;t<n;t++){let i=t/n,c=i*i,l=c*i;r.push([0,1].map(t=>.5*(2*a[t]+(o[t]-e[t])*i+(2*e[t]-5*a[t]+4*o[t]-s[t])*c+(3*a[t]-e[t]-3*o[t]+s[t])*l)))}}return r.push(e[e.length-1]),r}function wb(e,t){if(!t||e.length<5)return e;let n=e;for(let e=0;e<Math.ceil(t*4);e++)n=n.map((e,t)=>t===0||t===n.length-1?e:[(n[t-1][0]+2*e[0]+n[t+1][0])/4,(n[t-1][1]+2*e[1]+n[t+1][1])/4]);return n}function Tb(e,t,n){let r=yb[t%yb.length],i=[],a={},o=0,s=0,c=null,l=0,u=0,d=t>=yb.length?e:r.caps?e.toUpperCase():e===e.toUpperCase()?e.toLowerCase().replace(/(^|[\s\-/.])(\p{Ll})/gu,(t,n,r,i)=>n+(i===0||$(ob(e),i)<.5?r.toUpperCase():r)).replace(/\bi\b/g,`I`):e;for(let e of d){let f=Sb(e);if(e===` `||!f){o+=(r.join?3.6:3.1)*r.wide,c=null,s++;continue}let p=a[f]=(a[f]??0)+1,m=n+s*977+p*6151,h=r.shaky,g=s===0||d[s-1]===` `,_=/[A-Z]/.test(f),v=/[a-z]/.test(f),y=(r.caps===2&&!g&&_||v?r.small:1)*(1+.055*h*sb(m,1)),b=r.wide*(r.caps===2&&!g&&_?.9:1)*(1+.07*h*sb(m,2)),x=r.slant+.05*h*sb(m,3),S=.35*h*sb(m,4),C=xb(f,/[0-9]/.test(f)?r.way+t%3:r.way+ +(h>.85&&$(m,21)>.72)),w=1e9,T=-1e9;for(let e of C)for(let t of e.p)w=Math.min(w,t[0]),T=Math.max(T,t[0]);C.forEach((e,t)=>{let n=wb(Cb(e.p.map(([e,n],r)=>[(e-w)*b*y+.22*h*sb(m,30+t*9+r),n*y+S+.24*h*sb(m,60+t*9+r)]),e.soft,7),r.round);if(r.hook&&n.length>3){let e=n[n.length-1],t=n[n.length-3],i=Math.hypot(e[0]-t[0],e[1]-t[1])||1;n=[...n,[e[0]+(e[0]-t[0])/i*.5*r.hook+.35*r.hook,e[1]+(e[1]-t[1])/i*.4*r.hook+.45*r.hook]]}let a=n.map(([e,t])=>[o+e+t*x,t+o*r.climb]);if(r.join&&c&&t===0&&v){let e=c,t=a[0],n=[e[0]*.55+t[0]*.45,Math.min(e[1],t[1])-.25];a.unshift(...Cb([e,n,t],!0,4).slice(0,-1))}i.push({p:a,i:s});for(let e of a)l=Math.min(l,e[0]),u=Math.max(u,e[0]);t===(r.join&&C.length>1&&/[ij]/.test(f)?0:C.length-1)&&(c=v&&!/[gjyqfts]/.test(f)?a[a.length-1]:null)}),o+=(T-w)*b*y+(r.gap+r.line*7-(r.join?.55:.2)+(r.join?.3:.55)*h+1.1*Math.abs(r.slant)+(f===`I`&&T===w?.35:0))*(1+.18*h*sb(m,7)),s++}for(let e of i)e.p=e.p.map(([e,t])=>[e-l,t]);return{lines:i,w:u-l,letters:s}}function Eb(e,t,n,r,i=1,a=1){let o=yb[t%yb.length],{lines:s,w:c,letters:l}=Tb(e,t,n),u=r/10,d=[],f=[],p=o.line*r*a/2;return s.forEach(({p:e,i:t},a)=>{let s=e.map(([e,t])=>[e*u*i,r-t*u]),c=s.length,l=[],m=[],h=0,g=$(n+a*331,1)*6.3,_=0;for(let e=1;e<c;e++)_+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);let v=e=>{let t=_?e/_:0;return p*(1+o.press*(.55*Math.sin(g+t*4.4)-.65*t*t+.35*Math.exp(-t*9))+.05*Math.sin(g*3+e/p))};if(_<p*1.2){let e=[];for(let t=0;t<12;t++)e.push(s[0][0]+Math.cos(t/12*6.283)*p*1.25,s[0][1]-Math.sin(t/12*6.283)*p*1.15);d.push(e),f.push(t);return}for(let e=0;e<c;e++){e&&(h+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]));let t=s[Math.max(0,e-1)],n=s[Math.min(c-1,e+1)],r=n[0]-t[0],i=n[1]-t[1],a=Math.hypot(r,i)||1,o=v(h);l.push([s[e][0]-i/a*o,s[e][1]+r/a*o]),m.push([s[e][0]+i/a*o,s[e][1]-r/a*o])}let y=(e,t,n)=>{let r=Math.atan2(t[1]-e[1],t[0]-e[0]);return[1,2,3,4].map(t=>[e[0]+Math.cos(r-t*Math.PI/5)*n,e[1]+Math.sin(r-t*Math.PI/5)*n])};d.push([...l,...y(s[c-1],l[c-1],v(_)),...m.reverse(),...y(s[0],m[c-1],v(0))].flat()),f.push(t)}),{shapes:d,of:f,w:c*u*i,h:r,letters:l}}function e8(e,t,n,r,i,a=1/0){t.shapes.forEach((o,s)=>{if(!(t.of[s]>=a)){for(let t=0;t<o.length;t+=2){let a=i?i(n+o[t],r+o[t+1]):[n+o[t],r+o[t+1]];t?e.lineTo(a[0],a[1]):e.moveTo(a[0],a[1])}e.closePath()}})}const t8=[[0,`#f8f6f0`,`#d9d5df`,`#ffffff`,`#23212b`],[3,`#f6f1e4`,`#d8d1d4`,`#fffdf5`,`#27242d`],[9,`#f3ead3`,`#d5c9bd`,`#fdf7e6`,`#302a31`],[20,`#efe3c4`,`#cfbd9f`,`#faf1d8`,`#3f3638`],[40,`#e3cf9f`,`#c0a67a`,`#f2e4c0`,`#54463f`],[60,`#d8be8a`,`#b0935f`,`#ead8ae`,`#5d4d42`]],n8=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),r8=(e,t,n)=>{let r=n8(e),i=n8(t);return`rgb(${r.map((e,t)=>Math.round(e+(i[t]-e)*n)).join(`,`)})`};function i8(e=0){let t=Math.max(1,t8.findIndex(t=>t[0]>=Math.min(59.9,e))),n=t8[t-1],r=t8[t],i=Math.min(1,Math.max(0,(e-n[0])/(r[0]-n[0])));return{body:r8(n[1],r[1],i),shade:r8(n[2],r[2],i),light:r8(n[3],r[3],i),ink:r8(n[4],r[4],i)}}const a8=`#141c33`;let o8,s8;const c8=()=>s8??=ah(`helmet/cloth.webp`).then(e=>{o8=e},()=>{s8=void 0}),l8=[];function u8(e,t,n){let r=l8[e];t=Math.max(1,Math.ceil(t)),n=Math.max(1,Math.ceil(n)),(!r||r.width<t||r.height<n)&&(r=l8[e]=new OffscreenCanvas(Math.max(t,r?.width??0),Math.max(n,r?.height??0)));let i=r.getContext(`2d`);return i.setTransform(1,0,0,1,0,0),i.globalAlpha=1,i.globalCompositeOperation=`source-over`,i.clearRect(0,0,r.width,r.height),i}function d8(e,t,n,r,i,a,o,s=n){if(!o8||n*i<34)return;let c=n/o8.height,l=e.createPattern(o8,`repeat`);l&&(l.setTransform(new DOMMatrix([c,0,0,c,-$(r,40)*o8.width*c,0])),e.save(),e.globalCompositeOperation=a,e.globalAlpha=o*Math.min(1,(n*i-34)/50+.45),e.fillStyle=l,e.fillRect(-.1*n,-.2*n,t+.2*n,s+.4*n),e.restore())}function f8(e,t,n,r,i=1){let a=t*r,o=Math.max(t*.03,1.3/r),s=Math.max(6,Math.round(e/o)),c=[],l=$(n,1)*6.3,u=$(n,2)*6.3,d=(e,n)=>t*(.012*Math.sin(e/t*.9+l+n*1.7)+.008*Math.sin(e/t*2.3+u+n)),f=a<60?.01:a<150?.012:.0065,p=r=>{let o=Math.max(9,Math.min(34,Math.round(a/3.2))),s=[],c=n*2+r,u=(a<90?.085:.066)*i,d=($(c,3)-.5)*.1,f=0;for(let n=0;n<=o;n++){let i=n/o;$(c,10+n)<.62&&(f=($(c,50+n)-.5)*2*u*(.45+.8*$(c,90+(n>>2))));let a=f+u*.35*Math.sin(i*4+l)+d*(i-.5);s.push([(r?e-.06*t:.06*t)+(r?1:-1)*a*t,i*t])}return s},m=p(0),h=p(1);for(let e=0;e<=s;e++){let n=m[0][0]+(h[0][0]-m[0][0])*e/s;c.push([n,d(n,0)+(e%2?f:-f)*t*.5])}h.slice(1,-1).forEach(e=>c.push(e));let g=m[m.length-1],_=h[h.length-1];for(let e=s;e>=0;e--){let n=g[0]+(_[0]-g[0])*e/s;c.push([n,t+d(n,1)+(e%2?f:-f)*t*.5])}return m.slice(1,-1).reverse().forEach(e=>c.push(e)),c}const p8=(e,t,n=0,r=0)=>{e.beginPath(),t.forEach((t,i)=>i?e.lineTo(t[0]+n,t[1]+r):e.moveTo(t[0]+n,t[1]+r)),e.closePath()};function m8(e,t,n,r,i){let{seed:a,age:o=0,dirt:s=`clean`,shadow:c=!0,px:l=2,rough:u=1}=r,d=i8(o),f=f8(t,n,a,l,u),p=n*l>54,m=1/l,h=Math.min(1,o/50),g=o>11&&$(a,5)<.22+.35*h,_=Math.floor($(a,6)*4),v=n*(.2+.2*$(a,7))*Math.min(1,.5+o/40),y=_%2==1,b=_>1,x=y?t-.06*n:.06*n,S=b?n:0,C=y?-1:1,w=b?-1:1;e.save(),c&&(e.fillStyle=`rgba(24,16,52,.34)`,p8(e,f,.03*n,.075*n),e.fill(),p&&(e.fillStyle=`rgba(24,16,52,.10)`,p8(e,f,.055*n,.13*n),e.fill())),e.save(),g&&(e.beginPath(),e.rect(-n,-n,t+2*n,3*n),e.moveTo(x-C*n,S+w*0),e.moveTo(x+C*v,S-w*n),e.lineTo(x-C*n,S-w*n),e.lineTo(x-C*n,S+w*v),e.lineTo(x,S+w*v),e.lineTo(x+C*v,S),e.closePath(),e.clip(`evenodd`)),e.lineJoin=`round`,e.strokeStyle=a8,e.globalAlpha=.86-.25*h,e.lineWidth=Math.max(m*1.1,n*.022),p8(e,f),e.stroke(),e.fillStyle=a8,p8(e,f,Math.max(.5*m,.01*n),Math.max(.8*m,.02*n)),e.fill(),e.globalAlpha=1,e.fillStyle=d.body,p8(e,f),e.fill(),e.save(),p8(e,f),e.clip(),e.fillStyle=d.shade,e.globalAlpha=.55,e.beginPath(),e.moveTo(-n,n*1.2),e.lineTo(-n,n*.9);for(let r=0;r<=8;r++)e.lineTo(t*r/8,n*(.925+.03*Math.sin(r*1.7+a)));if(e.lineTo(t+n,n*1.2),e.fill(),e.globalAlpha=1,d8(e,t,n,a,l,`source-over`,.4-.18*Math.min(1,o/20)),o>3){let r=p?7:3;e.save(),e.strokeStyle=r8(`#a98250`,`#7c5428`,h),e.lineJoin=`round`;for(let t=0;t<r;t++){let i=.018+.105*((t+.6)/r)**1.5;e.setLineDash([n*(1.1+2.2*$(a,300+t)),n*(.12+.5*$(a,310+t))]),e.lineDashOffset=-n*9*$(a,320+t),e.globalAlpha=(.045+.075*h)*7/r*(1.25-t/r*.6),e.lineWidth=2*i*n,p8(e,f),e.stroke()}if(e.restore(),p)for(let r=0;r<4*h;r++){e.fillStyle=`#8a5a24`;let i=$(a,60+r)*t,o=$(a,70+r)<.5?n*.06:n*.95,s=n*(.08+.16*$(a,80+r));for(let t of[1,.72,.45])e.globalAlpha=.028+.03*h,e.beginPath(),e.ellipse(i,o,s*2.2*t,s*t,$(a,61+r)*.4,0,6.3),e.fill()}e.globalAlpha=1}let T=1+Math.floor($(a,8)*2.6)+(s===`rain`?2:0)+ +(o>24),E=1-.5*Math.min(1,o/20);for(let r=0;r<T;r++){let i=a+r*53,o=($(i,20)<.7?$(i,21)<.5?.05+.16*$(i,22):.95-.16*$(i,22):.2+.6*$(i,22))*t,s=($(i,23)-.5)*.9*n,c=$(i,24)<.5?0:1,l=.45+.6*$(i,25),u=c?n:0,f=c?n*(1-l):n*l,h=o+s*l,g=n*(.03+.03*$(i,26)),_=(o+h)/2+n*.06*($(i,27)-.5),v=(u+f)/2,y=t=>{e.beginPath(),e.moveTo(o,u),e.quadraticCurveTo(_,v,h,f),e.quadraticCurveTo(_+t,v,o+t*1.2,u),e.closePath(),e.fill()};e.fillStyle=d.shade,e.globalAlpha=.95*E,y(g*1.5),e.fillStyle=d.light,e.globalAlpha=.9*E,y(-g*.8),e.globalAlpha=1,p&&(e.strokeStyle=a8,e.globalAlpha=.3*E,e.lineWidth=Math.max(m*.8,n*.01),e.beginPath(),e.moveTo(o,u),e.quadraticCurveTo(_,v,o+(h-o)*.8,u+(f-u)*.8),e.stroke(),e.globalAlpha=1)}if(s===`rain`){let r=Math.max(.12,1-o/4);e.fillStyle=o>4?`#7a5a34`:`#7f86a8`,e.globalAlpha=.16*r,e.fillRect(0,0,t,n);let i=o>4?`122,90,52`:`104,112,156`;for(let r=0;r<4;r++){e.save(),e.globalAlpha=.55;let o=n*(.25+.4*$(a,34+r));e.translate($(a,30+r)*t,n*(.2+.7*$(a,38+r))),e.scale(1.6,1);let s=e.createRadialGradient(0,0,0,0,0,o);s.addColorStop(0,`rgba(${i},.06)`),s.addColorStop(.8,`rgba(${i},.12)`),s.addColorStop(.95,`rgba(${i},.30)`),s.addColorStop(1,`rgba(${i},0)`),e.fillStyle=s,e.fillRect(-o,-o,2*o,2*o),e.restore()}e.globalAlpha=1}if(s===`grass`&&h8(e,t,n,a,!1),i?.(e,d),s===`grass`&&h8(e,t,n,a,!0),s===`mud`&&g8(e,t,n,a),e.restore(),e.restore(),g){let t=[x+C*v,S],r=[x,S+w*v],i=[x+C*v*.8,S+w*v*.72];e.fillStyle=`rgba(24,16,52,.30)`,e.beginPath(),e.moveTo(t[0],t[1]),e.lineTo(i[0]+.05*n,i[1]+.09*n),e.lineTo(r[0],r[1]),e.fill(),e.fillStyle=r8(`#c9a468`,`#8f6a3c`,h),e.strokeStyle=a8,e.lineWidth=Math.max(m,n*.022),e.lineJoin=`round`,e.beginPath(),e.moveTo(t[0],t[1]),e.quadraticCurveTo((t[0]+i[0])/2+C*n*.02,(t[1]+i[1])/2,i[0],i[1]),e.quadraticCurveTo((r[0]+i[0])/2,(r[1]+i[1])/2+w*n*.02,r[0],r[1]),e.closePath(),e.fill(),e.globalAlpha=.8,e.stroke(),e.globalAlpha=1}if(n*l>40&&u>.6)for(let r=0;r<7;r++){let i=a+r*17,o=r%2,s=n*(.06+.88*$(i,31)),c=o?t-.05*n:.05*n,l=o?1:-1,u=n*(.06+.15*$(i,32));if(!(g&&o===+!!y)){e.lineCap=`round`;for(let[t,r]of[[`rgba(20,28,51,.45)`,.024],[d.body,.013]])e.strokeStyle=t,e.lineWidth=Math.max(m*(r>.02?1.5:.8),n*r),e.beginPath(),e.moveTo(c-l*n*.03,s),e.quadraticCurveTo(c+l*u*.6,s+n*.04*($(i,33)-.5),c+l*u,s+n*.16*($(i,34)-.4)),e.stroke()}}e.restore()}function h8(e,t,n,r,i){for(let a=0;a<3;a++){let o=r+a*101,s=t*(.08+.84*$(o,41)),c=n*(.25+.6*$(o,42)),l=-.35+.5*$(o,43),u=9+Math.floor($(o,44)*9);if(i===(a===0))for(let t=0;t<u;t++){let r=($(o,200+t)-.5)*n*1.5,a=($(o,230+t)-.5)*n*.62,u=n*(.1+.34*$(o,260+t)),d=n*(.012+.028*$(o,290+t));e.globalAlpha=(i?.42:.62)*(.5+.5*$(o,320+t)),e.fillStyle=$(o,350+t)<.3?`#7f9a45`:`#5d7a3a`,e.beginPath();let f=s+r,p=c+a+r*l*.4;e.moveTo(f-u,p-u*l),e.quadraticCurveTo(f,p-d,f+u,p+u*l),e.quadraticCurveTo(f,p+d,f-u,p-u*l),e.fill()}}e.globalAlpha=1}function g8(e,t,n,r){let i=$(r,45)<.5,a=i?t*(.62+.2*$(r,46)):t*(.18+.15*$(r,46)),o=(e,t)=>.42*Math.sin(t*6.2832*3+9*$(e,400))+.36*Math.sin(t*6.2832*5+9*$(e,401))+.3*Math.sin(t*6.2832*8+9*$(e,402)),s=(t,n,r,i,a)=>{e.beginPath();for(let s=0;s<=80;s++){let c=s/80*6.2832,l=r*(1+.34*o(a,s/80)),u=t+Math.cos(c)*l*i,d=n+Math.sin(c)*l;s?e.lineTo(u,d):e.moveTo(u,d)}e.closePath(),e.fill()},c=i?-1:1,l=new Path2D;{let e=a,t=n*.94,i=n*.44,s=r;for(let n=0;n<=80;n++){let r=n/80*6.2832,a=i*(1+.34*o(s,n/80)),c=e+Math.cos(r)*a*1.9,u=t+Math.sin(r)*a;n?l.lineTo(c,u):l.moveTo(c,u)}l.closePath()}for(let e=0;e<4;e++){let t=n*(.56+.115*e)+n*.03*$(r,78+e),i=n*(.8+1.1*$(r,60+e)),o=a+c*n*(.05+.24*$(r,72+e)),s=n*(.028+.022*$(r,66+e)),u=[[o,t-s],[o+c*i*.6,t-s*1.15-n*.03],[o+c*i,t-n*.06],[o+c*i*.62,t+s*.8],[o,t+s]],d=c>0?u:[...u].reverse();l.moveTo(d[0][0],d[0][1]),l.quadraticCurveTo(d[1][0],d[1][1],d[2][0],d[2][1]),l.quadraticCurveTo(d[3][0],d[3][1],d[4][0],d[4][1]),l.quadraticCurveTo(o-c*s*2.4,t,d[0][0],d[0][1]),l.closePath()}e.fillStyle=`#8a6a4c`,e.globalAlpha=.46,e.fill(l),e.fillStyle=`#5a4334`,e.globalAlpha=.8,s(a+n*.1,n*1.04,n*.33,1.7,r+1),e.globalAlpha=.78;for(let e=0;e<13;e++){let t=r+e*29,i=n*(.012+.05*$(t,47)**3);s(a+($(t,48)-.5)*n*5.2,n*(.08+.86*$(t,49)),i,1.15,t)}e.globalAlpha=1}let _8;function v8(){if(_8)return _8;let e=_8=new OffscreenCanvas(320,80),t=e.getContext(`2d`);for(let e=0;e<80;e++)for(let n=0,r=0;n<320;r++){let i=5+26*$(e,900+r);$(e,1e3+r)<.27&&(t.globalAlpha=.35+.65*$(e,1100+r),t.fillRect(n,e,Math.min(i,320-n),1)),n+=i}return e}function y8(e,t,n,r,i,a){let{px:o=2,seed:s,dirt:c}=r,l=n*o<60||!!r.plain;if(l&&c!==`rain`){e.fillStyle=i,a(e,0);return}let u=u8(0,t*o,n*o*1.2);if(u.setTransform(o,0,0,o,0,0),u.fillStyle=i,n*o>110){u.globalAlpha=.3;for(let e of[-.02,-.011,.011,.02])a(u,e*n);u.globalAlpha=1;let e=u.createPattern(v8(),`repeat`);if(e){let r=n/80;e.setTransform(new DOMMatrix([r*1.6,0,0,r,-$(s,41)*200*r,0])),u.globalCompositeOperation=`destination-in`,u.fillStyle=e,u.fillRect(-n,-n,t+2*n,3*n),u.globalCompositeOperation=`source-over`}u.fillStyle=i}if(a(u,0),u.globalAlpha=1,!l){u.globalCompositeOperation=`destination-out`;let e=u.createLinearGradient(0,n*.2,0,n*.86);e.addColorStop(0,`rgba(0,0,0,0)`),e.addColorStop(1,`rgba(0,0,0,.09)`),u.fillStyle=e,u.fillRect(-n,0,t+2*n,n*1.2);for(let e=0;e<6;e++){let r=$(s,800+e)*t,i=n*(.2+.7*$(s,810+e)),a=n*(.25+.5*$(s,820+e)),o=u.createRadialGradient(r,i,0,r,i,a);o.addColorStop(0,`rgba(0,0,0,.10)`),o.addColorStop(1,`rgba(0,0,0,0)`),u.fillStyle=o,u.fillRect(r-a,i-a,2*a,2*a)}u.globalCompositeOperation=`source-over`}if(d8(u,t,n,s,o,`destination-out`,.62),c===`rain`){let i=Math.max(1,n*o/60),a=Math.ceil(t*o/i),c=Math.ceil(n*o*1.2/i),l=u.canvas,d=u8(1,a,c);d.imageSmoothingQuality=`high`,d.drawImage(l,0,0,t*o,n*o*1.2,0,0,a,c),d.globalCompositeOperation=`source-in`,d.fillStyle=(r.age??0)>4?`#6a5a62`:`#44478a`,d.fillRect(0,0,a,c);let f=(e,t,n)=>{let r=e/72*n,i=Math.floor(r),a=r-i,o=a*a*(3-2*a);return $(s+t,500+i)*(1-o)+$(s+t,501+i)*o};e.save(),e.imageSmoothingQuality=`high`;for(let[r,i,o]of[[.3,.62,0],[.3,.24,1]]){let s=u8(5,a,c);for(let e=0;e<a;e++)s.drawImage(d.canvas,e,0,1,c,e,.8,1,c+c*i*(.06+.94*f(e,o,13)**2.6));e.globalAlpha=r,e.drawImage(s.canvas,0,0,a,c,0,0,t,n*1.2)}e.globalAlpha=.8,e.drawImage(l,0,0,t*o,n*o*1.2,0,0,t,n*1.2),e.restore()}else e.drawImage(u.canvas,0,0,t*o,n*o*1.2,0,0,t,n*1.2)}function b8(e,t,n,r,i=.6,a=.3){let o=lb(e.trim()||` `),s=t-2*a*n-r,c=(e,t,n=.7)=>{let r=pb(e)*t,i=s/r;return i>=1?{cap:t,wide:1,full:r}:i>=n?{cap:t,wide:i,full:s}:{cap:t*i/n,wide:n,full:s}},l=c(o,n*i,i>.6?.56:.7),u=[...o].map((e,t)=>e===`-`?t+1:e===` `?t:0).filter(Boolean).sort((e,t)=>Math.abs(e-o.length/2)-Math.abs(t-o.length/2))[0];if(l.cap<n*.4&&u){let e=[o.slice(0,u),o.slice(u).trim()],t=e.map(e=>c(e,n*.385,.62));return e.map((e,r)=>({text:e,cap:t[r].cap,wide:t[r].wide,x:n*a+(s-t[r].full)/2,y:n*(r?.535:.085)+(n*.385-t[r].cap)/2}))}return[{text:o,cap:l.cap,wide:l.wide,x:n*a+(s-l.full)/2,y:(n-l.cap)/2}]}function x8(e,t,n,r){let i=r.px??2,a=r.number!==void 0||r.year!==void 0,o=a?n*1.02:0,s=n*i>110,c=r.large?.5:.3;m8(e,t,n,r,(e,i)=>y8(e,t,n,r,i.ink,(e,i)=>{let l=b8(r.name,t,n,o,r.large?.7:.6,c);for(let a of l)db(a.text)&&fb(e,r.written===void 0?a.text:[...a.text].slice(0,r.written).join(``),a.x+i,a.y,t-a.x-(c-.02)*n-o,a.cap,($(r.seed,9)-.5)*.03);e.beginPath();let u=0;for(let a of l){if(db(a.text)){u+=a.text.length;continue}let l=_b(a.text,r.seed+u,a.cap,a.wide,s),d=($(r.seed,9)-.5)*.03,f=t/2,p=Math.min(1,(t-2*(c-.02)*n-o)/l.w),m=Math.min(a.x,t-n*(c-.02)-o-l.w*p)+i;e8(e,l,0,a.y+($(r.seed,12)-.5)*n*.05,(e,t)=>(e=m+e*p,[e-(t-n/2)*d,t+(e-f)*d]),(r.written??1e9)-u),u+=a.text.length}if(a&&(r.written??1e9)>=u){let a=[r.number===void 0?``:String(r.number),r.year===void 0?``:`'${String(r.year%100).padStart(2,`0`)}`].filter(Boolean);a.forEach((o,c)=>{let l=n*(a.length>1?.33:.44),u=pb(o)*l;e8(e,_b(o,r.seed+77+c,l,1,s),t-n*.3-u+i,a.length>1?n*(.13+.42*c):(n-l)/2)})}e.fill()}))}const S8=e=>{let t=e.split(/\s*[/\n]\s*(?=\S)/).slice(0,2).filter(Boolean);if(t.length!==1||t[0].length<8)return t;let n=t[0].trim(),r=[...n].map((e,t)=>e===` `?t:0).filter(Boolean).sort((e,t)=>Math.abs(e-n.length/2)-Math.abs(t-n.length/2))[0];return r?[n.slice(0,r),n.slice(r).trim()]:t};function C8(e,t,n,r,i,a=0,o=S8(e)){if(!o.length)return[];let s=i*(o.length>1?.385:.6),c=o.map((e,i)=>{let a=Tb(e,t,n+i*31).w/10,o=r/Math.max(.1,a*s);return{q:a,cap:o>=1||o>.88?s:s*o/.88}}),l=Math.min(...c.map(e=>e.cap));return o.map((e,s)=>{let u=Math.min(1,r/(c[s].q*l)),d=Eb(e,t,n+s*31,l,u,Math.max(1+.25*Math.max(0,1-l/(i*.5)),Math.min(1.9,a/(yb[t%yb.length].line*l))));return{ink:d,x:(r-d.w)/2+($(n,90+s)-.5)*Math.min(r-d.w,i*.5),y:o.length>1?i*(s?.54:.075)+(i*.385-l)/2:(i-l)/2}})}const w8={w:512,h:256},T8={w:800,h:138,edge:12};let E8=!1;function ex(e,t,n,r){let{w:i,h:a,edge:o}=T8,s=()=>{e.clearRect(0,0,i,a),e.save(),e.translate(o,o),x8(e,i-2*o,a-2*o,{name:t,seed:n,large:!0,px:1,shadow:!1}),e.restore()};s(),E8||c8().then(()=>{E8=!0,s(),r()})}const tx=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return(t-Math.floor(t))*2-1};function nx(e,t,n,r){let{w:i,h:a}=w8,o=a/2;e.clearRect(0,0,i,a),e.strokeStyle=`rgba(122,116,104,.55)`,e.lineWidth=2;for(let[t,n]of[[.3,.38],[.66,.58]])e.beginPath(),e.moveTo(0,t*o),e.bezierCurveTo(i*.3,(t+.05)*o,i*.7,(n-.05)*o,i,n*o),e.stroke();let s=.33*i,c=o-12;e.fillStyle=`#232634`;for(let a of C8(t,n,r,s,c,3.2))e.beginPath(),e8(e,a.ink,(i-s)/2+a.x,6+a.y),e.fill();e.fillStyle=`#fbfaf4`,e.fillRect(0,o,i,o);let l=i/3,u=o/9;for(let t=0;t<3;t++){e.fillStyle=[`#2c4f8f`,`#a63a36`,`#2f7650`][t],e.fillRect(t*l+3,o+3,l-6,u-4);for(let n=0;n<8;n++){let r=o+(n+1)*u,i=tx(t*17+n*3.7);i>.35&&(e.fillStyle=i>.72?`#ffe27a`:`#cfe6f7`,e.fillRect(t*l+3,r,l-6,u-2)),e.fillStyle=`#2a2f3d`,e.fillRect(t*l+9,r+u*.3,14,u*.36);let a=t*l+32,s=a+(l-48)*(.62+.36*Math.abs(tx(t*5.1+n*9.3)));for(let i=0;a<s;i++){let o=Math.min(s-a,14+20*Math.abs(tx(t+n*7.9+i*2.3)));e.fillRect(a,r+u*.32,o,u*.32),a+=o+7}}}e.strokeStyle=`rgba(42,47,61,.5)`,e.lineWidth=2;for(let t=1;t<3;t++)e.beginPath(),e.moveTo(t*l,o),e.lineTo(t*l,a),e.stroke()}const rx={waves:1,locs:2,twists:2.5,fade:3,buzz:4,afro:5,rows:6,braids:6},ix=new Set(vv.filter(e=>![`buzz`,`waves`,`rows`,`braids`,`bald`].includes(e))),ax=(e=0)=>new Promise(t=>setTimeout(t,e)),ox=()=>new Promise(e=>typeof requestIdleCallback==`function`?requestIdleCallback(e,{timeout:4e3}):setTimeout(e,80)),sx=e=>{let t=performance.now();return()=>performance.now()-t<e?void 0:ax().then(()=>{t=performance.now()})},cx=(e,t)=>t>1?1:e.plain?0:t,lx=/^(loops|buckle|soles|studs|card|visor|shirtloops|shirtbuckle|whistle|flag)/,ux=/^(face|neck)$/,dx=/^(low|tail|top|peek|wide|burns)/,fx=/* @__PURE__ */ new Set([1,2,3,4,8,9,11,12,14,15,16,19,23,24]),px=e=>ux.test(e)||dx.test(e)||/^(ears|glasses|cap|brim|peak|shirtcollar|shirt|shell|jersey|ball|bare[LR])$/.test(e);async function mx(){let e=await fetch(nh(`stage/player.glb`));if(!e.ok)throw Error(`no player.glb`);let t=await e.arrayBuffer(),n=sx(4),r=new DataView(t).getUint32(12,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,20,r)));if(i.extras.bones.length>36)throw Error(`too many joints in player.glb`);let{bones:a,points:o,parts:s}=i.extras,c=s.flatMap(e=>e.side?[{...e,first:e.first??0,points:e.points??0}]:[]),l=/* @__PURE__ */ new Map,u=a.map(e=>a.indexOf(e.replace(/L$/,`R`))),d=o+c.reduce((e,t)=>e+t.points,0),f=(e,t,n,r,i)=>{l.set(e,[...l.get(e)??[],{start:n,count:t.count,far:r,farCount:i,edges:t.edges,place:d,fine:[],work:null,plain:/^(ears|collar|edge)$/.test(e)||t.count>780&&!/^(shell|bare[LR])$/.test(e)&&!ux.test(e)&&!dx.test(e)}]),lx.test(e)||(d+=t.edges+(px(e)?2*t.edges+t.count:0))},p=e=>{let t=i.bufferViews[i.extras.views[e]];return[28+r+t.byteOffset,t.byteLength]},[m,h]=p(`index`),g=new Uint16Array(t,m,h>>1),_=new Uint16Array(g.length+c.reduce((e,t)=>e+t.count+t.farCount,0));_.set(g);let v=g.length,y=o;for(let e of s)f(e.side?`${e.name}L`:e.name,e,e.start,e.farStart,e.farCount);for(let e of c){let t=(t,n)=>{let r=v,i=y-e.first;for(let e=t;e<t+n;e+=3,v+=3)_[v]=g[e]+i,_[v+1]=g[e+2]+i,_[v+2]=g[e+1]+i;return r},n=t(e.start,e.count),r=t(e.farStart,e.farCount);f(`${e.name}R`,e,n,r,e.farCount),y+=e.points}await n();let b=async(e,r,i,a=!1)=>{let s=r.length/d,l=[t,p(e)[0],o*s];if(!a)r.set(new r.constructor(...l));else{let e=new Int8Array(...l);for(let t=0;t<e.length;t++)r[t]=e[t]*258}let u=o;for(let e of c){if(r.copyWithin(u*s,e.first*s,(e.first+e.points)*s),i)for(let t=0;t<e.points;t++)i(r,(u+t)*s);u+=e.points}return await n(),r},x=(e,t)=>{e[t]=-e[t]},S=await b(`position`,new Int16Array(d*4),x);for(let e of l.get(`shirt`)??[]){let t=[[],[],[]];for(let n=e.start;n<e.start+e.count;n+=3){let e=[_[n],_[n+1],_[n+2]];t[e.every(e=>Math.abs(S[4*e])<=1389.0358695652176)?0:S[4*e[0]]>0?1:2].push(...e)}_.set(t.flat(),e.start),e.sides=t.map(e=>e.length)}return{index:_,parts:l,bones:a,cells:i.extras.sheet,told:/* @__PURE__ */ new Set,spot:S,nor:await b(`normal`,new Int16Array(d*4),x,!0),push:await b(`push`,new Int8Array(d*4),x),leaf:await b(`uv`,new Uint16Array(d*2)),tag:await b(`tag`,new Uint8Array(d*4)),bone:await b(`skinIndex`,new Uint8Array(d*4),(e,t)=>{for(let n=0;n<4;n++)e[t+n]=u[e[t+n]]}),weight:await b(`skinWeight`,new Uint8Array(d*4))}}function hx({index:e,tag:t},n){let r=e.subarray(n.start,n.start+n.count),i=e=>t[4*e+3]&12;if(!i(r[0]))return null;let a=r[0],o=a;for(let e of r)a=Math.min(a,e),o=Math.max(o,e);let s=o-a+1,c=s+n.edges,l=new Int32Array(c).fill(-1),u=new Int32Array(c).fill(-1),d=new Uint8Array(c);for(let e=o,t=o;e>=a;e--)i(e)>4?t=e:u[e-a]=Math.min(e+3,t);for(let e=a,t=0;e<=o;e++)i(e)>4?(d[e-a]=9,t=0):(d[e-a]=t%3*4,t>2&&(l[e-a]=e-3),t++);return{at:e=>e<n.place?e-a:e-n.place+s,own:s,before:l,after:u,column:d}}function*gx(e,t,n,r,i=null){let{spot:a,nor:o,push:s,tag:c,leaf:l,bone:u,weight:d}=e,f=/* @__PURE__ */ new Map,p=/* @__PURE__ */ new Map,m=[],h=[],g=c[4*t[0]]===10,_=e=>{let t=f.get(e);if(t!==void 0)return t;t=m.length,f.set(e,t);let n=4*e,r=((a[n]+32768)*65536+a[n+1]+32768)*65536+a[n+2]+32768,i=p.get(r);i===void 0&&p.set(r,t),m.push(i??t);let l=o[n]/258,u=o[n+1]/258,d=o[n+2]/258,_=(l*s[n]+u*s[n+1]+d*s[n+2])/16129,v=g?1:c[n+3]&2?0:Math.min(1,Math.max(0,(_-.84)*8)),y=s[n]+(l-s[n])*v,b=s[n+1]+(u-s[n+1])*v,x=s[n+2]+(d-s[n+2])*v,S=Math.hypot(y,b,x)||1;return h.push(y/S,b/S,x/S),t},v=(e,t)=>e<t?e*32768+t:t*32768+e,y=/* @__PURE__ */ new Map,b=/* @__PURE__ */ new Map,x=new Int32Array(r),S=new Int32Array(r),C=new Int32Array(r),w=new Uint8Array(r),T=new Uint32Array(t.length*4),E=new Int32Array(t.length),D=new Float32Array(r*4),O=0;for(let e=0;e<t.length;e++){let r=t[e],i=t[e%3==2?e-2:e+1],o=_(r),s=_(i),c=v(o,s),l=y.get(c);if(l!==void 0){E[e]=n+l,w[l]=0;continue}let u=O++;y.set(c,u),E[e]=n+u,x[u]=r,S[u]=i,w[u]=1;let d=0,f=0;for(let e=0;e<3;e++){let t=a[4*i+e]-a[4*r+e];d+=t*h[3*o+e],f-=t*h[3*s+e]}let p=v(m[o],m[s]),g=b.get(p);g===void 0&&b.set(p,g=u),C[u]=g;for(let e=0;e<3;e++)D[4*g+e]-=(d*h[3*o+e]+f*h[3*s+e])/8;D[4*g+3]++,O&15||(yield)}yield;let ee=(e,t,n,r,i,a)=>{let o=e[4*n+a],s=e[4*r+a];return t<0?i<0?0:(2*s-o-e[4*i+a])/8:i<0?(2*o-s-e[4*t+a])/8:(o+s-e[4*t+a]-e[4*i+a])/16},k=new Int32Array(g?2*r:0).fill(-2),A=(e,t,n,r,i)=>{let o=4*C[e];for(let e=0;e<3;e++)D[o+e]=ee(a,t,n,r,i,e);D[o+3]=1};if(i)for(let e=0;e<O;e++){let{at:t,before:n,after:r,column:a}=i,o=x[e],s=S[e],c=t(o),l=t(s),u=a[c],d=a[l];if(e&31||(yield),r[c]===s||r[l]===o){r[c]!==s&&(x[e]=s,S[e]=o);let i=x[e],a=S[e],l=n[t(i)],u=r[t(a)];k[2*e]=l,k[2*e+1]=u,A(e,l,i,a,u)}else(u===10||d===10||Math.abs(u-d)===8)&&D.set([0,0,0,1],4*C[e])}else if(g){let e=/* @__PURE__ */ new Map,t=/* @__PURE__ */ new Map;for(let n=0;n<O;n++)w[n]&&(e.set(x[n],S[n]),t.set(S[n],x[n]));for(let n=0;n<O;n++)w[n]&&A(n,t.get(x[n])??-1,x[n],S[n],e.get(S[n])??-1);yield}else if(fx.has(c[4*t[0]])){let e=new Float32Array(3*r),i=new Uint8Array(r),o=/* @__PURE__ */ new Map,s=e=>m[f.get(e)],c=(e,t,n)=>{for(let r=0;r<3;r++)e[r]=a[4*n+r]-a[4*t+r];return Math.hypot(e[0],e[1],e[2])},l=/* @__PURE__ */ new Float32Array(3),u=/* @__PURE__ */ new Float32Array(3),d=/* @__PURE__ */ new Float32Array(3);for(let r=0;r<t.length;r+=3){c(l,t[r],t[r+1]),c(u,t[r],t[r+2]);let a=l[1]*u[2]-l[2]*u[1],o=l[2]*u[0]-l[0]*u[2],s=l[0]*u[1]-l[1]*u[0],d=Math.hypot(a,o,s)||1;for(let t=0;t<3;t++){let c=C[E[r+t]-n],l=3*c;i[c]++?(a*e[l]+o*e[l+1]+s*e[l+2])/d>.766&&(i[c]=9):(e[l]=a/d,e[l+1]=o/d,e[l+2]=s/d)}r%48==0&&(yield)}for(let t=0;t<O;t++)if(C[t]===t&&i[t]===9){let n=f.get(x[t]),r=f.get(S[t]),i=3*t,a=t=>h[3*t]*e[i]+h[3*t+1]*e[i+1]+h[3*t+2]*e[i+2]>.94,o=a(n),s=a(r);if(t&31||(yield),o&&s)continue;c(l,x[t],S[t]);let u=3*(o?n:r),d=o||s?(l[0]*h[u]+l[1]*h[u+1]+l[2]*h[u+2])/4:0;for(let e=0;e<3;e++)D[4*t+e]=(o?-d:d)*h[u+e];D[4*t+3]=1}let p=(e,t)=>{let n=o.get(e);n?n.push(t):o.set(e,[t])};for(let e=0;e<O;e++)C[e]===e&&i[e]<9&&(p(s(x[e]),S[e]),p(s(S[e]),x[e]));yield;let g=(e,t,n,r,i)=>{let a=o.get(s(t));if(a.length!==2)return!1;let u=c(e,t,s(a[0])===s(n)?a[1]:a[0]),d=i*r/(u||1);for(let t=0;t<3;t++)e[t]*=d;return e[0]*l[0]+e[1]*l[1]+e[2]*l[2]>.64*r*r};for(let e=0;e<O;e++)if(C[e]===e&&i[e]<9){let t=x[e],n=S[e],r=c(l,t,n),i=g(u,t,n,r,-1),a=g(d,n,t,r,1);if(e&15||(yield),!i&&!a)continue;for(let t=0;t<3;t++)D[4*e+t]=i&&a?(u[t]-d[t])/16:i?(u[t]-l[t])/8:(l[t]-d[t])/8;D[4*e+3]=1}}let j=new Int8Array(e.bones.length).fill(-1),M=0;for(let e of f.keys())for(let t=0;t<4;t++){let n=u[4*e+t];d[4*e+t]&&j[n]<0&&(j[n]=M++)}let N=M>1&&!g?new Float32Array(3*m.length*M):null,P=e=>m[f.get(e)];if(N){let e=new Float32Array(6*m.length),t=new Float32Array(M);yield;for(let n=0;n<O;n++)if(C[n]===n){let r=x[n],i=S[n],o=[P(r),P(i)],s=a[4*i]-a[4*r],c=a[4*i+1]-a[4*r+1],l=a[4*i+2]-a[4*r+2],f=1/(s*s+c*c+l*l||1);t.fill(0),n&15||(yield);for(let e=0;e<4;e++){let n=d[4*r+e],a=d[4*i+e];n&&(t[j[u[4*r+e]]]-=n),a&&(t[j[u[4*i+e]]]+=a)}for(let n of o){let r=6*n;e[r]+=s*s*f,e[r+1]+=s*c*f,e[r+2]+=s*l*f,e[r+3]+=c*c*f,e[r+4]+=c*l*f,e[r+5]+=l*l*f;for(let e=0;e<M;e++)if(t[e]){let r=t[e]*f,i=3*(n*M+e);N[i]+=s*r,N[i+1]+=c*r,N[i+2]+=l*r}}}for(let t=0;t<m.length;t++)if(m[t]===t){let n=6*t,r=(e[n]+e[n+3]+e[n+5])*.02||1,i=e[n]+r,a=e[n+1],o=e[n+2],s=e[n+3]+r,c=e[n+4],l=e[n+5]+r,u=s*l-c*c,d=o*c-a*l,f=a*c-o*s,p=i*l-o*o,m=a*o-i*c,h=i*s-a*a,g=i*u+a*d+o*f;for(let e=0;e<M;e++){let n=3*(t*M+e),r=N[n]/g,i=N[n+1]/g,a=N[n+2]/g;N[n]=u*r+d*i+f*a,N[n+1]=d*r+p*i+m*a,N[n+2]=f*r+m*i+h*a}t&31||(yield)}}let F=new Float32Array(e.bones.length),te=[],I=/* @__PURE__ */ new Float32Array(3),ne=(e,t,n,r,i,a=-1)=>{let o=a>=0&&k[2*a]>-2,s=0;for(let r=0;r<3;r++){let i=e[4*t+r]+e[4*n+r]+(o?2*ee(e,k[2*a],t,n,k[2*a+1],r):0);I[r]=i,s+=i*i}s=Math.sqrt(s);for(let n=0;n<3;n++)e[4*r+n]=s<i*.16?e[4*t+n]:Math.round(I[n]/s*i);e[4*r+3]=(e[4*t+3]+e[4*n+3])/2};for(let e=0;e<O;e++){let t=x[e],r=S[e],i=n+e,f=4*C[e],p=Math.min(t,r);for(let e=0;e<4;e++)a[4*i+e]=Math.round((a[4*t+e]+a[4*r+e])/2+(e<3?D[f+e]/D[f+3]:0));ne(o,t,r,i,32766,g?e:-1),ne(s,t,r,i,127),l[2*i]=(l[2*t]+l[2*r])/2,l[2*i+1]=(l[2*t+1]+l[2*r+1])/2,c[4*i]=c[4*p],c[4*i+1]=c[4*t+1]&c[4*r+1],c[4*i+2]=(c[4*t+2]+c[4*r+2])/2,c[4*i+3]=c[4*t+3]&c[4*r+3],te.length=0;for(let e of[t,r])for(let t=0;t<4;t++){let n=u[4*e+t],r=d[4*e+t];r&&(F[n]||te.push(n),F[n]+=r)}if(N&&te.length>1){let e=3*P(t)*M,n=3*P(r)*M;for(let i of te){let o=3*j[i],s=0;for(let i=0;i<3;i++)s+=(N[e+o+i]-N[n+o+i])*(a[4*r+i]-a[4*t+i]);F[i]=Math.max(.01,F[i]+s/4)}}te.length>1&&te.sort((e,t)=>F[t]-F[e]);let m=0,h=255;for(let e=0;e<4&&e<te.length;e++)m+=F[te[e]];for(let e=3;e>=0;e--){let t=te[e],n=t===void 0?0:e?Math.floor(F[t]/m*255):h;u[4*i+e]=n?t:0,d[4*i+e]=n,h-=n}for(let e of te)F[e]=0;e&15||(yield)}for(let e=0,n=0;e<t.length;e+=3,n+=12){let r=t[e],i=t[e+1],a=t[e+2],o=E[e],s=E[e+1],c=E[e+2];T[n]=r,T[n+1]=o,T[n+2]=c,T[n+3]=o,T[n+4]=i,T[n+5]=s,T[n+6]=c,T[n+7]=s,T[n+8]=a,T[n+9]=o,T[n+10]=s,T[n+11]=c}return i&&O<=i.before.length-i.own&&(yield,_x(i,x,S,O,n)),T}function _x({at:e,own:t,before:n,after:r,column:i},a,o,s,c){let l=new Int32Array(t).fill(-1),u=t=>Math.abs(i[e(a[t])]-i[e(o[t])]);for(let t=0;t<s;t++)u(t)===4&&Math.abs(a[t]-o[t])===1&&(l[e(Math.min(a[t],o[t]))]=c+t);for(let d=0;d<s;d++){let s=a[d],f=o[d],p=e(s),m=e(f),h=c+d,g=t+d,_=(t,i)=>{n[g]=t,r[g]=i,t>=0&&(r[e(t)]=h),i>=0&&(n[e(i)]=h)};r[p]===f?(i[g]=i[p],_(s,f)):u(d)===4?(i[g]=(i[p]+i[m])/2,Math.abs(s-f)>1&&_(l[Math.min(p,m)],l[Math.max(p,m)-1])):i[g]=10}}var vx=class{s;ahead=/* @__PURE__ */ new Map;waiting=[];busy=!1;resting=!1;constructor(e){this.s=e}*smooth(e,t){let{index:n,told:r}=this.s,i=2*t.edges+t.count,a=(e,t)=>{for(let n of r)n(e,t)},o=dx.test(e)?hx(this.s,t):null,s=yield*gx(this.s,n.subarray(t.start,t.start+t.count),t.place,t.edges,o);a(t.place,t.edges),px(e)?(ux.test(e)||(t.fine[0]=s,yield),t.fine[1]=yield*gx(this.s,s,t.place+t.edges,i,o),t.fine[0]??=t.fine[1],a(t.place+t.edges,i)):t.fine=[s,s]}step(e,t,n,r){let i=cx(t,n);for(;!t.fine[i]&&performance.now()<r;)(t.work??=this.smooth(e,t)).next().done&&(t.work=null);return!!t.fine[i]}want(e,t=0){let n=!0;for(let r of e)!lx.test(r)&&this.s.parts.get(r)?.some(e=>!e.fine[cx(e,t)])&&(this.ahead.set(r,Math.max(t,this.ahead.get(r)??0)),n=!1);return n||this.work(),n}done(){return this.ahead.size?new Promise(e=>{this.waiting.push(e)}):Promise.resolve()}async work(){if(this.busy)return;this.busy=!0,await ax();let e=performance.now()+4;for(let[t]of this.ahead){let n=this.s.parts.get(t),r=()=>n.find(e=>!e.fine[cx(e,this.ahead.get(t))]);for(let n=r();n;n=r())this.step(t,n,this.ahead.get(t),e)||(await ax(),e=performance.now()+4);this.ahead.delete(t)}this.busy=!1;for(let e of this.waiting.splice(0))e()}async idle(){if(!this.resting){this.resting=!0,await ax(3e3);for(let e of[0,1])for(let t of[`ball`,...this.s.parts.keys()])if(!lx.test(t)&&!(e&&t.startsWith(`top`)))for(let n of this.s.parts.get(t))for(;!n.fine[cx(n,e)];)await ox(),this.step(t,n,e,performance.now()+3)}}};let yx;const bx=()=>yx??=mx().then(e=>({s:e,smith:new vx(e)})).catch(e=>{throw yx=void 0,e});async function xx(e){let{s:t,smith:n}=await bx(),r=sx(5),i=r3(t.cells),a=i.next();for(;!a.done;)await r(),a=i.next();let s=Tg(),c=s.next();for(;!c.done;)await r(),c=s.next();let l=new ho(c.value,1152,1152,y);l.magFilter=l.minFilter=o,l.unpackAlignment=1,l.needsUpdate=!0;let u={spot:new si(t.spot,4,!0),nor:new si(t.nor,4,!0),push:new si(t.push,4,!0),leaf:new si(t.leaf,2,!0),tag:new si(t.tag,4),skinIndex:new si(t.bone,4),skinWeight:new si(t.weight,4,!0)},d=(e,t)=>{for(let n of Object.values(u))n.addUpdateRange(e*n.itemSize,t*n.itemSize),n.needsUpdate=!0};t.told.add(d),n.idle();let f=new m4,p=f.ready.bind(f),m=E1(),h=/* @__PURE__ */ new Set;return f.ready=async(e,t,r,i)=>{await p(e,t,r,i);for(let e of h)e.fit(!!r);await n.done()},{attributes:u,index:t.index,parts:t.parts,smith:n,bones:t.bones,sheet:a.value,signs:l,scraps:/* @__PURE__ */ new Map,day:`gold`,spare:[],balls:[],traits:e,faces:f,frame:-1,trial:!1,plain:!1,people:h,close:/* @__PURE__ */ new Map,ink:m,cel:gv(m),forget(){t.told.delete(d)}}}function Sx(e,t,n,r=0){let i=[...n].sort((e,t)=>m6(e)-m6(t)),a=i.flatMap(t=>(e.parts.get(t)??[]).map(()=>m6(t))),o=i.flatMap(t=>e.parts.get(t)??[]),s=o.map(t=>e.index.subarray(t.start,t.start+t.count)),c=[r?o.map((e,t)=>e.fine[cx(e,r-1)]??e.fine[0]??s[t]):[],s,o.map(t=>e.index.subarray(t.far,t.far+t.farCount))],l=c.map(e=>e.reduce((e,t)=>e+t.length,0)),u=l[0]+l[1]+l[2],d=[c[0],c[1]].map(e=>{let t=[0,0,0,0,0,0];return e.forEach((e,n)=>{let{sides:r,count:i}=o[n];r?r.forEach((n,r)=>{t[r]+=n*e.length/i}):a[n]<4&&(t[a[n]&&a[n]+2]+=e.length)}),t}),f=u+1500,p=l[0]>0,m=e=>e.count>=u&&e.count<=u*2+1500&&p===e.array instanceof Uint32Array,h=t.index;if(!h||!m(h)){h&&e.spare.push(h);let n=e.spare.findIndex(m);h=n<0?new si(p?new Uint32Array(f):new Uint16Array(f),1).setUsage(35048):e.spare.splice(n,1)[0],t.setIndex(h)}let g=0;for(let e of c)for(let t of e)h.array.set(t,g),g+=t.length;return h.needsUpdate=!0,{size:l,apart:d}}function Cx(e,t,{w:n,h:r},i){let a=e.scraps.get(t);if(a)return a;let[o,s]=n4(n,r),c=new Eo(o);if(a=c,a.anisotropy=4,i(s,()=>{c.needsUpdate=!0}),e.scraps.size>40){let t=new Set([...e.people].flatMap(e=>[e.u.paper.value,e.u.strip.value]));for(let[n,r]of e.scraps)t.has(r)||(r.dispose(),e.scraps.delete(n))}return e.scraps.set(t,a),a}function wx(e){let t=new wi;t.boundingSphere=new mi;for(let[n,r]of Object.entries(e.attributes))t.setAttribute(n,r);return t.setAttribute(`position`,e.attributes.spot),t}const Tx=new Ce,Ex=new Ce,e5=new B,t5=new B,n5=new B,r5=new Se,i5=new gt,a5=new gt;var o5=class extends _n{updateMatrixWorld(e){e&&super.updateMatrixWorld(!0)}},s5=class extends mo{of;constructor(e){super(),this.of=e}updateMatrixWorld(e){this.position.copy(this.of.position),this.quaternion.slerpQuaternions(Tx,this.of.quaternion,.5),super.updateMatrixWorld(e)}},c5=class extends mo{of;axis;constructor(e,t){super(),this.of=e,this.axis=t}updateMatrixWorld(e){let t=this.of.quaternion,n=this.axis,r=t.x*n.x+t.y*n.y+t.z*n.z;Ex.set(n.x*r,n.y*r,n.z*r,t.w),Ex.lengthSq()<1e-8?Ex.identity():Ex.normalize(),this.position.copy(this.of.position),this.quaternion.slerpQuaternions(Tx,Ex,.5),super.updateMatrixWorld(e)}};const l5=({x:e,y:t,z:n},r,i=.66,a=1.34)=>{let o=.7655*r*e-.6434*t;return d5((2*(e*e+t*t+n*n-o*o)-i)/(a-i))},u5=({x:e,z:t},n)=>d5((n-1+2*(e*e+t*t))/.6),d5=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},f5=e=>d5(e.y),p5=e=>d5((e.y+.45)/.8);var m5=class extends mo{of;axis;share;loose=!1;constructor(e,t,n){super(),this.of=e,this.axis=t,this.share=n}updateMatrixWorld(e){if(Ex.setFromUnitVectors(this.axis,e5.copy(this.axis).applyQuaternion(this.of.quaternion)),this.quaternion.slerpQuaternions(Tx,Ex,this.share),this.position.copy(this.of.position).addScaledVector(e5,-(this.loose?.03:.042)*this.share*f5(e5)),!this.loose){let{x:e,y:t}=this.axis;this.position.addScaledVector(t5.set(e<0?t:-t,Math.abs(e),0).applyQuaternion(Ex),-.02*this.share*p5(e5))}super.updateMatrixWorld(e)}};const h5={hip:e=>new s5(e),knee:e=>new s5(e),elbow:e=>new s5(e),shoulder:(e,t)=>new m5(e,t,.5),sleeve:(e,t)=>new m5(e,t,1),twist:(e,t)=>new c5(e,t)},g5=[.7662,-.6426,0],_5=[.6426,.7662,0],v5=(e,t,n,r,i)=>i.set((g5[0]*t+_5[0]*n)*(e===`L`?1:-1),g5[1]*t+_5[1]*n,r),y5=[.078,-.099,-.035],b5=[.08,-.025,0],x5=[.07,-.0285,0],S5=[0,.092,.166],C5=[0,.12,-.01],w5=[[`head`,`head`],[`armL`,`foreL`],[`foreL`,`handL`],[`armR`,`foreR`],[`foreR`,`handR`]],T5=[[0,.09,.004],[0,.2,-.004],.1],E5=[[0,.095,-.004],[0,.15,-.012],.128],e7={shirt:[.05,.036,.026],pads:[.058,.04,.028]};var t7=class{pool;root=new o5;bone={};build={tall:1,thick:1};spot={palm:new _n};palm=new mo;hat=new mo;joints={};u=E1();geometry;skeleton;is={lid:`head`,chin:!0,ball:!1,cap:!0,headset:!1,sheet:!1,whistle:!1,flag:!1};stare=!1;thrift=0;deep;kit;own;pads=!0;words=``;pen=0;text=``;mood=`calm`;past=`calm`;since=-9;last=-9;want={L:null,R:null};idle={L:`rest`,R:`rest`};keeps={L:null,R:null};away=`hand`;full=[0,0,0];apart=[];worn=[];frame=-1;near=!0;close=!1;level=0;got=0;best=!1;lacks=!1;wink=0;main;line;cast;constructor(e,t){this.pool=e;let{bone:n,root:r,u:i,joints:a}=this;for(let e of gh){let{up:t}=hh[e],i=a[e]=n[e]=new mo;i.name=e,(t?n[t]:r).add(i)}for(let e of[`L`,`R`])for(let t of u3){let r=`${t}${e}`,i=n[p3(r)],o=t===`twist`?`hand${e}`:t===`shoulder`||t===`sleeve`?`fore${e}`:null,s=o?new B(...t6(o,{tall:1,thick:1})).normalize():new B;a[r]=h5[t](i,s),n[m3(r)].add(a[r])}a.palm=this.palm,a.hat=this.hat,a.belly=new mo,this.palm.name=`palm`,this.hat.name=`hat`,n.spine.add(a.belly),n.head.add(this.hat),this.palm.add(this.spot.palm),this.skeleton=new vo(e.bones.map(e=>a[e]),e.bones.map(()=>new gt)),this.geometry=wx(e),i.sheet.value=e.sheet,i.signs.value=e.signs,this.wink=Math.random()*4;let o=(e,t,n=!1)=>{let r=new po(this.geometry,e);return r.bindMode=`detached`,r.bind(this.skeleton,new gt),r.boundingSphere=new mi(new B(0,.9,0),t),r.onBeforeRender=(e,t,i)=>{this.before(e,i.position,i.projectionMatrix.elements[5],n),r.material.uniformsNeedUpdate=!0},r};this.main=o(e.cel.body,1.9),this.line=o(e.cel.line,1.9),this.cast=o(e.cel.cast,3.2,!0),this.cast.renderOrder=-1;let s=o(e.cel.deep,1.9);s.frustumCulled=!1,s.renderOrder=-2,this.deep=s,this.pieces(this.main),r.add(this.main,this.line,this.cast),this.wear(t)}pieces(e){let{geometry:t,pool:{cel:n}}=this,r=e.onBeforeRender,i=t.drawRange,a=(e=.1)=>e<=0?n.hang:e>=.35?n.lift:n.shirt,o=[],s=0;e.onBeforeRender=(c,l,u,d,f,p)=>{r.call(e,c,l,u,d,f,p),o.length=0;let{pads:m}=this,h=m?n.body:n.civil,g=m?n.rest:n.capped,_=this.near&&this.u.calm.value>0&&(m||!this.pool.plain);if(e.material=_?g:h,s=i.start,!_){f!==h&&(o.push([h,i.count]),t.setDrawRange(s,0));return}let[v,y,b,x,S,C]=this.apart[this.level&&this.full[0]?0:1],w=v+y+b+x+S+C;if(m)o.push([n.jersey,v],[n.hands,x],[n.limbs,S],[n.shell,C]);else{let{x:e,y:t}=this.u.lift.value,r=a(e),i=a(t);o.push([n.chest,v]),r===i?o.push([r,y+b]):o.push([r,y],[i,b]),o.push([n.hands,x],[n.slacks,S+C])}f===g||f===h?t.setDrawRange(s+w,i.count-w):(o.push([g,i.count-w]),t.setDrawRange(s,0))},e.onAfterRender=(n,r,i)=>{for(let[a,c]of o)c&&(t.setDrawRange(s,c),n.renderBufferDirect(i,r,t,a,e,null)),s+=c}}get shirt(){return!this.pads}samples(e=!1){let{cel:t,people:n,plain:r}=this.pool,i=[];if(!e&&(r&&!this.pads||[...n].some(e=>e!==this&&e.pads===this.pads)))return i;for(let e of this.pads?[t.rest,t.limbs,t.hands,t.jersey,t.shell]:[t.capped,t.slacks,t.hands,t.chest,t.hang,t.shirt,t.lift]){if(this.main.children.some(t=>t.material===e))continue;let t=new po(this.geometry,e);t.bindMode=`detached`,t.bind(this.skeleton,new gt),t.visible=!1,this.main.add(t),i.push(t)}return i}before(e,t,n,r){let{u:i,bone:a,pads:o,build:s}=this,c=e.info.render.frame;if(c!==this.frame){this.frame=c,this.pool.frame!==c&&(this.pool.frame=c,this.pool.faces.next(e)),e.getDrawingBufferSize(r5),i.size.value.set(r5.x,r5.y,e.getPixelRatio());let r=(this.thrift?.2:1)*r5.y*.5*n/t5.setFromMatrixPosition(a.neck.matrixWorld).distanceTo(t);this.near=r>210;let l=!this.pool.trial;this.close=l&&(r>l4&&!this.pool.faces.twice?2:r>950),this.level=l?this.pool.faces.twice?r<480?0:this.best?2:1:r>950?2:+(r>620):0,this.level&&this.closeUp(),i.thin.value=Math.max(0,1.1*(this.thrift?.2:1)/r-.0045);let u=this.skeleton.boneMatrices,d=i.joint.value;for(let e=0,t=0;t<d.length&&e<u.length;e+=16)for(let n=0;n<3;n++)d[t++]=u[e+n],d[t++]=u[e+n+4],d[t++]=u[e+n+8],d[t++]=u[e+n+12];let[f,p,m]=this.is.lid===`head`&&o?E5:T5,h=o?e7.pads:e7.shirt,g=s.tall*T3(`armL`,s);w5.forEach(([e,t],n)=>{let r=i.from.value[n],o=i.to.value[n];if(e===`head`){t5.set(...f).applyMatrix4(a.head.matrixWorld),r.set(t5.x,t5.y,t5.z,m*s.tall),t5.set(...p).applyMatrix4(a.head.matrixWorld),o.set(t5.x,t5.y,t5.z,m*s.tall);return}let c=a[e].matrixWorld.elements,l=a[t].matrixWorld.elements,u=n%2;r.set(c[12],c[13],c[14],h[+!u]*g),o.set(l[12],l[13],l[14],h[u?1:2]*g)}),i.sunIn.value.copy(i.sun.value).transformDirection(i5.copy(a.head.matrixWorld).transpose()),i.eyeIn.value.set(...T5[0]).applyMatrix4(a.head.matrixWorld).sub(t).negate().transformDirection(i5),i.skyIn.value.set(0,1,0).transformDirection(i5),i.torso.value.copy(a.chest.matrixWorld).invert().premultiply(i5.makeTranslation(...hh.chest.at)),i.calm.value=this.near?Math.min(1,Math.max(0,(r-400)/300)):-1,i.bend.value.set(l5(a.foreL.quaternion,1),l5(a.foreR.quaternion,-1)),i.tip.value.set(l5(a.foreL.quaternion,1,.18,1.5),l5(a.foreR.quaternion,-1,.18,1.5),this.pads?f5(e5.set(.7655,-.6434,0).applyQuaternion(a.armL.quaternion)):0,this.pads?f5(e5.set(-.7655,-.6434,0).applyQuaternion(a.armR.quaternion)):0),i.fold.value.set(u5(a.thighL.quaternion,.75),u5(a.thighR.quaternion,.75),u5(a.shinL.quaternion,.34),u5(a.shinR.quaternion,.34)),o||(e5.setFromMatrixColumn(a.chest.matrixWorld,1).normalize(),i.lift.value.set(this.raised(1),this.raised(3),this.across(1),this.across(3)),i.calm.value>0&&([a.armL,a.foreL,a.armR,a.foreR].forEach((e,t)=>i.arms.value[t].setFromMatrixPosition(e.matrixWorld).applyMatrix4(i.torso.value)),this.pit(`L`,i.lift.value.x,i.arms.value[4]),this.pit(`R`,i.lift.value.y,i.arms.value[5])));let _=performance.now()/1e3,v=_+this.wink,y=v%3.7,b=r>480?_-this.since:9,x=b<.03?this.past:this.mood,S=t4(x,v,_);this.last=_,i.face.value=this.pool.faces.get(this.own,S.as??x,this.close),i.jaw.value=this.is.lid===`head`&&this.is.chin&&o?S.jaw*.6:S.jaw,i.wink.value=!this.stare&&(b<.07||S.blinks&&(y<.11||y>.3&&y<.4&&Math.floor(v/3.7)%3==0))?1:0,this.feel()&&this.dress()}let[l,u,d]=this.full;!this.near||r?this.geometry.setDrawRange(l+u,d):this.level&&l?this.geometry.setDrawRange(0,l):this.geometry.setDrawRange(l,u);let f=this.pool.ink,p=i;for(let e in p)f[e].value=p[e].value}feel(){let{bone:e,build:{tall:t}}=this,n=!1;e5.setFromMatrixPosition(e.chest.matrixWorld);let r=e5.clone(),i=e.head.matrixWorld.elements[13],a=this.root.position.y,o=[t5.setFromMatrixPosition(e.handL.matrixWorld).clone(),n5.setFromMatrixPosition(e.handR.matrixWorld).clone()],s=o[0].distanceTo(o[1])<.224*t,c=this.pool.balls.find(e=>e.visible&&e.parent&&e.matrixWorld.elements[13]>-5&&e5.setFromMatrixPosition(e.matrixWorld).distanceToSquared(r)<1.7);for(let[l,u]of[`L`,`R`].entries()){let d=e[`hand${u}`].matrixWorld,f=o[l],p=null;if(this.is.ball&&u===this.kit.throws)p=`claw`;else if(c){let e=t5.setFromMatrixPosition(c.matrixWorld),t=v5(u,...b5,n5).applyMatrix4(d),n=t.distanceTo(e);if(n<.3){let r=v5(u,...y5,e5).applyMatrix4(d).distanceTo(e);e5.setFromMatrixColumn(c.matrixWorld,2).normalize().multiplyScalar(.135);let i=Math.min(e5.clone().add(e).distanceTo(t),e.clone().sub(e5).distanceTo(t));p=r<.055?`claw`:i<.105?`cradle`:n<.19?`claw`:`open`}}p!==this.keeps[u]&&(this.keeps[u]=p,n=!0);let m=e[`fore${u}`],h=Math.abs(m.quaternion.w)<(this.idle[u]===`fist`?.9:.8),g=m.matrixWorld.elements[13],_=f.y-a<.2*t&&g-f.y>.16*t,v=f.y>i+.06*t,y=_?`prop`:v?`open`:h?s||f.distanceToSquared(r)<.036?`open`:`fist`:`rest`;y!==this.idle[u]&&(this.idle[u]=y,n=!0)}return n}pit(e,t,n){let r=this.skeleton.boneMatrices;t5.set(e===`L`?.1735:-.1735,1.191+.0245*d5((.45-t)/.35),-.005).divideScalar(X),n.set(0,0,0);for(let[t,i]of[[`chest`,.46],[`shoulder${e}`,.36],[`sleeve${e}`,.18]])n.addScaledVector(n5.copy(t5).applyMatrix4(i5.fromArray(r,this.pool.bones.indexOf(t)*16)),i);n.applyMatrix4(this.u.torso.value)}across(e){let t=this.u.from.value[e],n=this.u.to.value[e],r=this.bone.chest.matrixWorld.elements,i=n.x-t.x,a=n.y-t.y,o=n.z-t.z;return d5((.1-(e<2?1:-1)*(i*r[0]+a*r[1]+o*r[2])/Math.hypot(i,a,o))/.42)}raised(e){let t=this.u.from.value[e],n=this.u.to.value[e],r=n.x-t.x,i=n.y-t.y,a=n.z-t.z,o=(r*e5.x+i*e5.y+a*e5.z)/Math.hypot(r,i,a);return d5((o+.5)/1.4)-d5((-.62-o)/.33)}wear(e){let t=JSON.stringify(e),{is:n,u:r,want:i}=this;if(Object.assign(n,{lid:`head`,chin:!0,ball:!1,cap:!0,headset:!1,sheet:!1,whistle:!1,flag:!1}),i.L=i.R=null,this.away=`hand`,this.lifted=1,this.flat=!1,t!==this.text){this.text=t,this.kit=e,this.pads=o6(e),this.own=i3(this.pool.traits(e.look),e),this.build=y3(e.frame),this.fitted();let{cel:n}=this.pool,i=ib(e),{own:a,pads:o}=this;this.main.material=o?n.body:n.civil,this.line.material=o?n.line:n.looseLine,this.cast.material=o?n.cast:n.looseCast,this.deep.material=o?n.deep:n.looseDeep,this.samples(),r.shape.value.set(a.jaw,a.long,a.cheek),r.snout.value.set(...o3(a)),r.built.value.set(...l3(a)),r.mane.value.set(rx[vv[a.cut]]??0,0,a.ear,+!![`stubble`,`short`,`full`].includes(bv[a.fuzz??0])),r.fat.value=o?0:.157*(T3(`chest`,this.build)-1),r.digits.value.set(...i.digits),r.logo.value.set(...i.logo),r.worn.value.set(...i.worn),r.cover.value.set(...i.cover),this.light(this.pool.day)}this.written(),this.hold(),this.dress(),this.look(this.mood,!0)}fitted(){let{build:e,joints:t,skeleton:n,pool:{bones:r}}=this,i=n6(this.kit.frame,e),a=[];for(let[n,r]of Object.entries(t))n!==`palm`&&n!==`hat`&&r.position.set(...t6(n,e));r.forEach((t,r)=>{i6(t,e,i,X,a,0,this.pads?!1:!y_(this.kit)||1),n.boneInverses[r].fromArray(a)});for(let e of Object.values(t))e instanceof m5&&(e.loose=!this.pads);this.root.scale.setScalar(e.tall),this.spot.palm.scale.setScalar(1/e.tall)}badge(e){this.u.badges.value=Math.max(0,Math.min(112,Math.floor(e)))}dirt(e){this.u.dirt.value=Math.max(0,Math.min(1,e))}wrote(e,t=this.kit.look%12){this.words=e,this.pen=t,this.written()}written(){let e=this.kit;if(a6(e,`tapeL`)||a6(e,`tapeR`)||a6(e,`card`)){let t=a6(e,`tapeL`)?this.words:``;this.u.paper.value=Cx(this.pool,t&&`${this.pen} ${e.look} ${t}`,w8,n=>nx(n,t,this.pen,e.look))}}named(e){let{u:t,kit:{look:n}}=this;t.named.value=+!!e,t.strip.value=e?Cx(this.pool,`strip ${n} ${e}`,T8,(t,r)=>ex(t,e,n,r)):null}closeUp(){let{close:e,smith:t,faces:n}=this.pool,r=performance.now(),i=n.twice?this.level:Math.min(this.level,this.got+1);e.set(this,r),(this.got<i?t.want(this.worn,this.grade(i)-1):this.lacks&&t.want(this.worn,this.grade(this.got)-1))&&(this.got=Math.max(this.got,i),this.dress());for(let[t,n]of e)r-n>2e3&&(e.delete(t),t.got=0,t.dress())}fit(e){this.best=e;let t=e?2:1;this.got>t&&(this.got=t,this.dress()),this.pool.smith.want(this.worn,this.grade(t)-1)}grade(e){return e>1&&this.pool.faces.twice?3:e}hold(){let{bone:e,hat:t,palm:n,is:r,pads:i,u:a}=this,o=this.kit.throws,s=new B,c=new B,l=new B,u=e=>{e.quaternion.setFromRotationMatrix(a5.makeBasis(s.crossVectors(c,l),c,l))};e[`hand${o}`].add(n),v5(o,...y5,n.position),v5(o,.8,.6,0,c),l.set(0,0,-1),u(n);let d=i?r.lid:r.cap?`head`:`hand`;if(t.scale.setScalar(1),t.position.set(0,0,0),t.quaternion.identity(),d===`head`){if(e.head.add(t),i)a.brim.value.set(.112,.15,1.612,.1);else{let e=b_(this.kit);e===`none`?a.brim.value.set(0,1,0,0):a.brim.value.set(.108,e===`shako`||this.kit.role===`official`?.155:.198,1.612,.16)}return}a.brim.value.set(0,1,0,i?-1:0);let f=n6(this.kit.frame,this.build),p=(e,n)=>{t.position.copy(e).sub(n5.set(...n).multiplyScalar(f).applyQuaternion(t.quaternion))};i?d===`arm`?(e.foreL.add(t),v5(`L`,.92,.1,0,l).normalize(),c.set(0,0,1).addScaledVector(l,-l.z).normalize(),u(t),p(v5(`L`,.118,-.118-.02*(this.build.thick-1),.01,t5),C5)):d===`knee`?(e.thighR.add(t),c.set(0,.1,1).normalize(),l.set(0,-1,.1).normalize(),u(t),p(t5.set(0,-.335,.085*T3(`thighR`,this.build)+.075),C5)):(e.handL.add(t),v5(`L`,-.97,-.24,0,l).normalize(),v5(`L`,-.24,.97,0,c).normalize(),u(t),p(v5(`L`,...x5,t5),S5)):(e[`hand${o}`].add(t),v5(o,0,1,0,c),v5(o,-1,0,0,l),u(t),t.scale.y=.6,t.position.copy(v5(o,.083,-.026,.006,t5)).sub(n5.set(0,.1176,.166).multiplyScalar(f).applyQuaternion(t.quaternion)))}shape(e){let{is:t,pads:n,kit:r}=this;return(n?e===`L`&&t.lid===`hand`:e===r.throws&&!t.cap)?`grip`:n&&e===`L`&&t.lid===`arm`?`cradle`:this.keeps[e]??this.want[e]??this.idle[e]}dress(){let e=this.pads&&this.is.lid===`head`;!!this.own.caged!==e&&(this.own={...this.own,caged:e}),this.u.mane.value.y=this.pads&&!e&&ix.has(vv[this.own.cut])?this.sweat:0;let{is:t,kit:n,own:r}=this,i=this.board?{...t,cap:!0}:t,a=f6(this.board?{...n,hat:`cap`}:n,r,this.flat?{...i,lid:t.lid===`head`?`head`:t.lid}:i,{L:this.shape(`L`),R:this.shape(`R`)});if(this.u.square.value=this.board?1:!this.pads&&a.includes(`cap`)&&!a.includes(`spancap`)&&t.cap?2:0,this.board)for(let e of[`cap`,`brim`,`peak`]){let t=a.indexOf(e);t>=0&&a.splice(t,1)}if(this.flat)for(let[e,t]of a.entries())t.startsWith(`top`)&&this.pool.parts.has(`peek${t.slice(3)}`)&&(a[e]=`peek${t.slice(3)}`);this.worn=a,this.pool.faces.twice&&this.pool.smith.want(a),this.lacks=this.got>0&&!this.pool.smith.want(a,this.grade(this.got)-1),{size:this.full,apart:this.apart}=Sx(this.pool,this.geometry,a,this.grade(this.got))}hand(e,t){this.want[e]!==t&&(this.want[e]=t,this.dress())}look(e,t=!1){let n=performance.now()/1e3;this.past=this.mood,this.since=t||e===this.mood||n-this.last>.09?-9:n,this.mood=e,this.soon([e])}crisp(e){return this.pool.faces.crisp(this.own,e)}soon(e,t=!1){this.pool.faces.soon(e.flatMap(e=>e===`sing`?[e,`hum`]:[e]).map(e=>[this.own,e]),t)}prime(e,t){let{faces:n}=this.pool,r=n.sheet(this.own,t);return n.next(e),!!r}show(e,t){let{is:n}=this;if(e===`helmet`){let e=t?`head`:this.away;if(n.lid===e)return;n.lid=e}else{if(n[e]===t)return;n[e]=t}this.lifted=1,this.flat=!1,this.hold(),this.dress()}park(e){this.away=e,this.is.lid!==`head`&&this.is.lid!==e&&(this.is.lid=e,this.hold(),this.dress())}sweat=.75;board=!1;lifted=1;flat=!1;lid(e){let{is:t,pads:n,bone:r,hat:i}=this;if((n?t.lid===`head`:t.cap)||e===1&&this.lifted===1||(this.hold(),this.lifted=e,this.flat!==e<.2&&(this.flat=e<.2,this.dress()),e===1))return;let a=i.parent,o=n6(this.kit.frame,this.build),s=new B(...n?S5:[0,.196,.166]).multiplyScalar(o);for(let e of[a,r.head])e.updateWorldMatrix(!0,!1);let c=s.clone().multiply(i.scale).applyQuaternion(i.quaternion).add(i.position);i5.copy(a.matrixWorld).invert().multiply(r.head.matrixWorld).decompose(t5,Ex,n5),t5.add(n5.copy(s).applyQuaternion(Ex)).sub(c).multiplyScalar(Math.max(0,1-2.6*e)).add(c),i.quaternion.slerp(Ex,1-e),i.scale.y=1+(i.scale.y-1)*e,i.position.copy(t5).sub(s.multiply(i.scale).applyQuaternion(i.quaternion))}shaded(e){this.u.sunny.value=e}light(e,t,n){this.pool.day=e,i0(this.u,e,p_(this.own.skin),t,n),n0(this.u,E6(this.kit,this.own),e,tb(this.kit))}async pack(e){for(let t of[this.u.paper.value,this.u.strip.value])t&&e.initTexture(t);let t=this.pool.faces;await t.ready(this.own,this.mood,!1),e.initTexture(t.get(this.own,this.mood,!1))}dispose(){this.pool.close.delete(this);let e=this.geometry;e.index&&this.pool.spare.push(e.index),e.setIndex(null);for(let t of Object.keys(e.attributes))e.deleteAttribute(t);e.dispose(),this.skeleton.dispose(),this.root.removeFromParent()}};const n7={role:`player`,suit:{shell:`#1b2f63`,stripe:`#ffffff`,stripes:0,cage:`#ffffff`,logo:``,ink:`#ffffff`,jersey:`#1b2f63`,trim:`#ffffff`,figure:`#ffffff`,edge:`#ffffff`,sleeve:0,pants:`#ffffff`,side:`#1b2f63`,socks:`#1b2f63`},number:0,mask:`open`,look:0,frame:{inches:72,lb:170,age:17},gear:0,throws:`R`};function r7(e,t,n,r){let i=E1(),a=gv(i),o=wx(e),s=new _n;i.sheet.value=e.sheet,i.signs.value=e.signs;let c=null,l=0,u=n=>{l=n,o.setDrawRange(0,Sx(e,o,[t],Math.max(1,n)).size[0])};u(0),i.least.value=r;let d=(n,r)=>{n.getDrawingBufferSize(r5);let i=r5.y*.5*r.projectionMatrix.elements[5]/t5.setFromMatrixPosition(s.matrixWorld).distanceTo(e5.setFromMatrixPosition(r.matrixWorld))>950?2:1;l<i&&e.smith.want([t],i-1)?u(i):!l&&e.smith.want([t])&&u(1)},f=(t,n)=>{let r=new eo(o,t);r.frustumCulled=!1,r.renderOrder=n,r.onBeforeRender=(n,r,a)=>{d(n,a),c!==e.day&&(c=e.day,i0(i,c),n0(i,E6(n7,ry(0)),c)),i.size.value.set(r5.x,r5.y,n.getPixelRatio()),t.uniformsNeedUpdate=!0},s.add(r)};return f(a.ball,0),f(a.line,0),n&&f(a.cast,-1),{it:s,dispose(){o.dispose();for(let e of Object.values(a))e.dispose();s.removeFromParent()}}}const i7=(async(e=ry)=>{let t=await xx(e),n=[],{people:r}=t,i=e=>(n.push(e),e.it);return{make(e){let n=new t7(t,e),i=n.dispose.bind(n);return n.dispose=()=>{r.delete(n),i()},r.add(n),n},live(){t.faces.live=!0},expect(e,n){t.faces.expect(e.map(e=>[{...i3(t.traits(e.look),e),caged:o6(e)},n]))},paint(e,n,r){let{faces:i}=t,a=i.sheet({...i3(t.traits(n.look),n),caged:o6(n)},r);return i.next(e),!!a},plain(){t.plain=!0},missing(){return[...r].find(e=>e.shirt)?.samples(!0)??[]},fine(){t.plain=!1},mark(){return Object.values(t.cel).reduce((e,t)=>Math.imul(e,31)+t.vertexShader.length+t.fragmentShader.length*7|0,0)},ball(){let e=i(r7(t,`ball`,!1,1.7));return t.balls.push(e),e},async ready(e,i,a){let o=[...r];e.initTexture(t.sheet),e.initTexture(t.signs),await ax();for(let t of o)await t.pack(e),await ax();await e.compileAsync(i,a);let s=e.getScissor(new ft),c=e.getScissorTest(),l=(t,n)=>{let r=t.children.map(e=>[e,e.visible,e.frustumCulled]),i=t.visible;t.visible=!0;for(let e of t.children)e.isMesh&&(e.visible=n.includes(e),e.frustumCulled=!1);e.setScissor(0,0,1,1),e.setScissorTest(!0),e.render(t,a),e.setScissor(s),e.setScissorTest(c),t.visible=i;for(let[e,t,n]of r)e.visible=t,e.frustumCulled=n},u=Object.values(t.cel);if(t.trial=!0,o[0]){for(let e of u)e.visible=!1;l(o[0].root,o[0].root.children);for(let e of u)e.visible=!0;await ax()}for(let[e,t]of[...o.map(e=>e.root),...n.flatMap(e=>`it`in e?[e.it]:[])].entries())for(let n of e?[t.children]:t.children.filter(e=>e.isMesh).map(e=>[e]))l(t,n),await ax();t.trial=!1,await a7(e),e.clear()},dispose(){for(let e of[...r])e.dispose();for(let e of n)e.dispose();t.forget();for(let e of Object.values(t.cel))e.dispose();t.sheet.dispose(),t.signs.dispose();for(let e of t.scraps.values())e.dispose();t.faces.dispose()}}});async function a7(e){let t=e.getContext(),n=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(n){t.flush();for(let e=0;e<600&&!t.isContextLost()&&t.getSyncParameter(n,t.SYNC_STATUS)!==t.SIGNALED;e++)await ax(8);t.deleteSync(n)}}const o7=e=>({inches:e.inches,lb:e.lb,age:e.age,...e.woman&&{woman:!0},...e.dress!==`jersey`&&{slight:e.dress===`suit`?.85:1}});function s7(e){return e.dress===`jersey`?{}:e.dress===`letterman`?{dress:`letterman`,hat:`none`,letter:e.letter,pins:Math.max(0,Math.min(3,Math.floor(e.age-14.4)))}:e.dress===`gown`?{dress:`gown`,hat:`cap`,tone:o_(p1(e.suit),`#141a2c`,.18)}:{dress:e.dress,hat:`none`}}const c7={rim:1.606,wide:.1175,deep:1.17,high:.1115,half:.2,top:1.7235,lean:.24,back:-.009};function l7(e){let t=new vn,n=hh.head.at,r=e=>e-n[1],i={hue:{value:new B},dull:{value:new B(.6,.6,.85)}},a={hue:{value:w1(`#f0b93a`)},dull:{value:new B(.8,.6,.55)}},o={value:w1(`#141c33`)},s=(n,r,i=1)=>{for(let a of[0,1.15*i]){let s=new eo(n,new hs({vertexShader:`varying vec3 vN; uniform float out_; uniform vec3 size; void main() { vec4 w = modelMatrix * vec4(position, 1.); vN = mat3(modelMatrix) * normal; vec4 c = projectionMatrix * viewMatrix * w; if (out_ > 0.) { vec4 e = projectionMatrix * viewMatrix * vec4(w.xyz + normalize(vN) * .01, 1.); vec2 d = (e.xy / e.w - c.xy / c.w) * size.xy; c.xy += d / max(length(d), 1e-4) * out_ * size.z * 2. / size.xy * c.w; } gl_Position = c; }`,fragmentShader:`precision highp float; varying vec3 vN; uniform float out_; uniform vec3 sun, warm, hue, dull, pen; void main() { vec3 n = normalize(gl_FrontFacing ? vN : -vN); float l = dot(n, sun) - .06, w = max(fwidth(l), 1e-4); gl_FragColor = vec4(out_ > 0. ? pen : hue * mix(dull, warm, smoothstep(-w, w, l)), 1.); }`,side:a?1:i<1?2:0,uniforms:{...r,sun:e.sun,warm:e.warm,size:e.size,pen:o,out_:{value:a}}}));s.frustumCulled=!1,t.add(s)}},{rim:c,wide:l,deep:u,high:d,half:f,top:p,lean:m,back:h}=c7,g=e=>r(p)-Math.tan(m)*(e-h),_=new is(Array.from({length:19},(e,t)=>{let n=t/18*Math.PI/2,r=Math.cos(n),i=Math.sin(n);return new Se(l*r**.72,d*i**.92-.004*!t)}),48);_.scale(1,1,u),_.translate(0,r(c),h),s(_,i);let v=new rs(f*Math.SQRT2,.006,f*Math.SQRT2,1,1,1);v.rotateY(Math.PI/4),v.rotateX(m),v.translate(0,r(p),h),s(v,i);let y=new os(.01,14,8);y.scale(1,.55,1),y.translate(0,g(h)+.0045,h),s(y,a,.7);let[b,x]=[f*.62,h+f*.44],S=[[0,g(h)+.0062,h],[b*.5,g(h+(x-h)*.5)+.0062,h+(x-h)*.5],[b*.94,g(x)+.006,x-.004],[b+.004,g(x)+5e-4,x],[b+.0055,g(x)-.02,x+.001],[b+.0055,g(x)-.044,x+.001]],C=[],w=[],T=[];S.forEach((e,t)=>{for(let n=0;n<6;n++){let r=n/6*2*Math.PI,i=.0027,a=t<3?[0,Math.cos(r),Math.sin(r)]:[Math.cos(r),0,Math.sin(r)];if(C.push(e[0]+a[0]*i,e[1]+a[1]*i,e[2]+a[2]*i),w.push(...a),t){let e=t*6+n,r=t*6+(n+1)%6;T.push(e-6,r-6,e,r-6,r,e)}}});let E=new wi;E.setAttribute(`position`,new ui(C,3)),E.setAttribute(`normal`,new ui(w,3)),E.setIndex(T),s(E,a,.55);let D=new is([[0,0],[.0052,-.001],[.0064,-.007],[.005,-.013],[.007,-.02],[.0098,-.066],[.0088,-.072],[0,-.072]].map(([e,t])=>new Se(e,t)).reverse(),14);return D.translate(b+.0055,g(x)-.04,x+.001),s(D,a,.8),t.visible=!1,{hat:t,dress(e,n,r,a){t.visible=e.dress===`gown`,t.visible&&i.hue.value.copy(w1(s7(e).tone))}}}const u7=e=>({felt:g1({role:`coach`,suit:e.suit,dress:`letterman`})[0].colour});function d7(e,t,n){if(t.dress!==`letterman`||!t.name)return;let r=T3(`chest`,y3(o7(t))),i=(e,t,n)=>[e*r,t,n*r],a=n(i(-.076,1.198,.1)),o=n(i(-.066,1.1995,.103)),s=n(i(-.076,1.188,.1015));if(Math.hypot(s[0]-a[0],s[1]-a[1])*2<7)return;let{felt:c}=u7(t);e.save(),e.transform(o[0]-a[0],o[1]-a[1],s[0]-a[0],s[1]-a[1],a[0],a[1]),e.rotate(-.06),e.textAlign=`center`,e.textBaseline=`middle`,e.font=`700 2.5px Kalam, 'Snell Roundhand', cursive`;let l=e.measureText(t.name).width,u=Math.min(1,7.6/Math.max(1,l));e.scale(u,u),e.fillStyle=`rgba(16,22,44,.45)`,e.fillText(t.name,.06,.16),e.fillStyle=c,e.fillText(t.name,0,0),e.lineWidth=.16,e.strokeStyle=c,e.lineCap=`round`,e.beginPath(),e.moveTo(-l/2*.8,1.45),e.quadraticCurveTo(0,1.15,l/2,1.25),e.stroke(),e.restore()}const f7=`#f8f9fb`,p7=`#1b1d24`,m7=`#b3bac4`,h7=e=>[...e].reduce((e,t)=>Math.imul(e,31)+t.charCodeAt(0)>>>0,7),g7=(e,t,...n)=>n.find(n=>c_(n,e)>=t)??n.reduce((t,n)=>c_(n,e)>c_(t,e)?n:t);function _7(e,t){let n=[t.jersey,t.trim,t.ink,t.stripe,...e.colors,p7,f7];return n.find(e=>c_(e,`#f5f5ee`)>2.2&&c_(e,t.shell)>1.35&&e!==p7)??n.find(e=>c_(e,t.shell)>1.8)??f7}function v7(e,t){let[n,r]=e.colors,i=e=>[n,r,f7,p7,m7][e]??f7,a=i(e.shell),o=h7(e.logo+n+r),s=g7(a,1.6,e.shell===0?r:n,r,f7,p7),c=g7(a,2.6,...e.shell===0?[r,f7]:[n,r],p7,f7),l={shell:a,stripe:s,stripes:e.stripes,cage:i(e.cage),logo:e.logo,ink:c,sleeve:e.sleeve};if(t){let t=e.pants===2?o%3?n:f7:i(e.pants);return{...l,jersey:f7,trim:n,figure:g7(f7,4,n,p7),edge:c_(r,f7)>1.35?r:m7,pants:t,side:g7(t,1.5,t===n?r:n,r,f7),socks:t===n?g7(n,1.6,r,f7):n,award:v7(e,!1).award}}let u=c_(r,n)>=4.2&&s_(r)<.8&&o%5<2,d=u?r:g7(n,3.6,f7,r),f=i(e.pants),p={...l,jersey:n,trim:g7(n,1.5,r,f7),figure:d,edge:u?f7:c_(r,n)>1.4&&c_(r,d)>1.25?r:n,pants:f,side:g7(f,1.5,f===n?r:n,r,f7),socks:f===n?g7(n,1.6,r,f7):o%4==0?g7(f,1.3,r,n):n};return{...p,award:_7(e,p)}}const y7={calm:[{look:`calm`,head:[-3,6,0],chest:[0,16,0],up:4},{look:`calm`,head:[-1,-10,3],chest:[1,22,0],up:3},{look:`calm`,head:[-3,11,-3],chest:[0,11,0],up:3}],happy:[{look:`smile`,head:[-9,2,7],chest:[-3,18,0],up:2},{look:`smile`,head:[-4,-13,-7],chest:[2,26,0],up:3,shrug:5},{look:`pride`,head:[1,10,8],chest:[3,12,0],up:9}],proud:[{look:`pride`,head:[-9,6,2],chest:[-6,18,0],up:8,lid:`arm`},{look:`pride`,head:[-8,-9,3],chest:[-5,26,0],up:9},{look:`pride`,head:[-5,11,-4],chest:[-6,12,0],up:7,lid:`arm`}],sad:[{look:`sad`,head:[12,13,5],chest:[9,8,0],up:8},{look:`sad`,head:[13,-12,-6],chest:[11,20,0],up:10,shrug:-2},{look:`sad`,head:[16,5,5],chest:[10,15,0],up:13,shrug:-2}],tired:[{look:`tired`,head:[-9,-10,-8],chest:[9,16,0],up:3,shrug:6},{look:`tired`,head:[4,8,9],chest:[14,12,0],up:16,shrug:3},{look:`tired`,head:[-5,12,-6],chest:[12,10,0],up:8,shrug:7}],worried:[{look:`worry`,head:[4,-9,4],chest:[5,20,0],up:5,shrug:5},{look:`worry`,head:[2,10,-3],chest:[4,8,0],up:4,shrug:4},{look:`worry`,head:[7,6,-5],chest:[7,15,0],up:8,shrug:6}],ashamed:[{look:`shame`,head:[15,14,4],chest:[10,6,0],up:10,shrug:3},{look:`shame`,head:[17,-8,-4],chest:[12,18,0],up:14,shrug:2},{look:`shame`,head:[13,11,-5],chest:[11,11,0],up:9,shrug:5,lid:`arm`}],sure:[{look:`sure`,head:[-7,-11,4],chest:[-1,28,0],up:5},{look:`sure`,head:[-4,5,-5],chest:[2,17,0],up:5},{look:`sure`,head:[-7,11,5],chest:[-1,11,0],up:3,lid:`arm`}],set:[{look:`calm`,head:[5,4,0],chest:[9,12,0],up:9,lid:`on`},{look:`sure`,head:[3,-9,2],chest:[8,20,0],up:8,lid:`on`},{look:`calm`,head:[6,9,-2],chest:[10,10,0],up:10,lid:`on`}],hunting:[{look:`fierce`,head:[9,4,-2],chest:[13,14,0],up:12,lid:`on`},{look:`fierce`,head:[8,-10,4],chest:[12,24,0],up:10,shrug:3,lid:`on`},{look:`sure`,head:[10,9,-4],chest:[14,10,0],up:13,lid:`on`}],fired:[{look:`fierce`,head:[7,3,-3],chest:[8,20,0],up:9},{look:`fierce`,head:[-2,-14,5],chest:[7,30,0],up:7,shrug:4},{look:`fierce`,head:[10,12,-5],chest:[12,11,0],up:12,lid:`on`}],shout:[{look:`shout`,head:[-14,4,-6],chest:[-8,18,0],up:0},{look:`shout`,head:[-5,-12,8],chest:[12,24,0],up:7,shrug:9,lid:`on`},{look:`shout`,head:[-9,11,6],chest:[2,11,0],up:3,shrug:5}],afraid:[{look:`worry`,head:[-3,5,3],chest:[3,14,0],up:1,shrug:8,lid:`on`},{look:`wow`,head:[2,-9,-3],chest:[5,20,0],up:2,shrug:7},{look:`worry`,head:[5,10,4],chest:[6,9,0],up:4,shrug:9,lid:`on`}],hurt:[{look:`worry`,head:[10,8,9],chest:[15,12,0],up:12,shrug:8},{look:`tired`,head:[-7,-8,-9],chest:[12,18,0],up:5,shrug:9},{look:`worry`,head:[14,-10,7],chest:[16,20,0],up:16,shrug:7}],breath:[{look:`tired`,head:[-12,5,3],chest:[2,14,0],up:2,shrug:7,lid:`arm`},{look:`tired`,head:[6,-9,-5],chest:[18,18,0],up:18,shrug:6},{look:`tired`,head:[-8,11,6],chest:[8,10,0],up:6,shrug:8,lid:`on`}],wow:[{look:`wow`,head:[-14,8,0],chest:[-3,14,0],up:2},{look:`wow`,head:[-6,-10,4],chest:[3,24,0],up:3,shrug:4}],joy:[{look:`joy`,head:[-12,4,8],chest:[-5,17,0],up:0},{look:`joy`,head:[-3,-12,-8],chest:[6,24,0],up:4,shrug:8,lid:`arm`},{look:`joy`,head:[-8,11,7],chest:[0,11,0],up:2,shrug:3,lid:`on`}],gutted:[{look:`sad`,head:[13,5,5],chest:[12,18,0],up:9,shrug:8},{look:`shame`,head:[12,-9,-6],chest:[13,20,0],up:21,shrug:9,lid:`on`},{look:`sad`,head:[9,10,6],chest:[10,11,0],up:13,shrug:8}],grief:[{look:`shut`,head:[18,4,4],chest:[15,12,0],up:16,shrug:4},{look:`red`,head:[14,-10,-5],chest:[13,20,0],up:14,shrug:3},{look:`shut`,head:[-10,9,5],chest:[3,10,0],up:2,shrug:5}],cry:[{look:`cry`,head:[10,-8,6],chest:[9,18,0],up:9,shrug:9},{look:`cry`,head:[4,8,-7],chest:[9,13,0],up:7,shrug:10},{look:`cry`,head:[-13,11,-4],chest:[1,11,0],up:1}],bye:[{look:`red`,head:[3,3,0],chest:[2,15,0],up:5,lid:`arm`},{look:`held`,head:[9,-6,-4],chest:[7,20,0],up:9,shrug:4},{look:`glad`,head:[-4,5,6],chest:[1,15,0],up:3,shrug:3,lid:`arm`},{look:`away`,head:[8,14,5],chest:[6,7,0],up:7,shrug:2},{look:`held`,head:[-9,8,-5],chest:[-1,13,0],up:1,shrug:3,lid:`arm`},{look:`glad`,head:[6,-9,-6],chest:[5,24,0],up:8}],thanks:[{look:`glad`,head:[-4,5,6],chest:[1,15,0],up:3,shrug:3,lid:`arm`},{look:`glad`,head:[6,-9,-6],chest:[5,24,0],up:8},{look:`sure`,head:[-5,4,4],chest:[0,16,0],up:2,lid:`arm`}]},b7=e=>{let t=Math.imul(e^e>>>16,73244475);return((t=Math.imul(t^t>>>13,859157353))^t>>>16)>>>0},x7=(e,t)=>{let n=y7[e];return n[b7(t)%n.length]},S7={foreL:[0,-14,-6],foreR:[0,14,6],handL:[0,0,-4],handR:[0,0,4]},C7=new wt,w7=new B,T7=new gt,E7=new B(0,1,0),e9=Math.PI/180,t9=hh.neck.at[1]-hh[hh.neck.up].at[1],n9={day:{day:`day`,sun:[.56,-.74,-.38],light:[1,1,1],shade:[1.06,1.04,1]},gold:{day:`gold`,sun:[.84,-.36,-.42],light:[1,1,1],shade:[1.22,1.14,1]},blue:{day:`blue`,sun:[-.6,-.62,-.5],light:[1,1,1],shade:[1.18,1.12,1]},night:{day:`night`,sun:[-.6,-.62,-.5],light:[1,1,1],shade:[1.24,1.16,1.02]},room:{day:`day`,sun:[.82,-.5,-.42],light:[1,.97,.91],shade:[1.02,.96,.88]}},r9=[`fired`,`gutted`,`grief`,`sad`],i9={face:{tall:.372,head:1.1,margin:.93},bust:{tall:.5,head:1.06,margin:.9},half:{tall:.7,head:1,margin:.88}},a9=(e,t)=>e.set(e.x*t[0],e.y*t[1],e.z*t[2]);function o9(e,t,n,r,i){let{index:a,attributes:{spot:o,skinIndex:s}}=e.geometry,c=o.array,l=s.array,[u,d]=e.full,f=a.array,[p,m,h]=hh.head.at,g=X/32767,_=9,v=-9,y=-9,b=9;for(let[i,a]of[[`head`,t],[`hat`,e.hat]]){if(a!==t&&a.parent!==t)continue;let o=e.pool.bones.indexOf(i),s=T7.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).multiply(a.matrixWorld).elements;for(let e=u,t=-1;e<u+d;e++){let r=f[e]*4;if(r===t||l[r]!==o)continue;t=r;let i=(c[r]*g-p)*n,a=(c[r+1]*g-m)*n,u=(c[r+2]*g-h)*n;if(a<-.03)continue;let d=1/(s[3]*i+s[7]*a+s[11]*u+s[15]),x=(s[0]*i+s[4]*a+s[8]*u+s[12])*d,S=(s[1]*i+s[5]*a+s[9]*u+s[13])*d;_=Math.min(_,x),v=Math.max(v,x),y=Math.max(y,S),b=Math.min(b,S)}}if(i?.visible)for(let[e,t]of[[1,0],[-1,0],[0,1],[0,-1]])w7.set(e*c7.half,c7.top+.01-Math.tan(c7.lean)*t*c7.half-m,t*c7.half+c7.back).applyMatrix4(i.matrixWorld).project(r),_=Math.min(_,w7.x),v=Math.max(v,w7.x),y=Math.max(y,w7.y);return[_,v,y,b]}const s9=e=>({role:e.dress===`jersey`?`player`:`coach`,suit:e.suit,number:e.num,mask:e.lb>235?`full`:e.lb>190?`jaw`:`open`,look:e.look,frame:o7(e),gear:0,throws:`R`,woman:e.woman,...s7(e)}),c9={look:0,age:17,inches:70,lb:170,woman:!1,num:7,letter:``,name:``,dress:`jersey`,suit:v7({colors:[`#11565f`,`#dd8a4e`],shell:0,stripes:0,cage:2,logo:`anvil`,pants:2,sleeve:2},!1),mood:`calm`,lamp:`day`,crop:`face`,helmet:!1,wet:!1,to:1};async function l9(){let e=new MessageChannel,t=()=>new Promise(t=>{e.port1.onmessage=t,e.port2.postMessage(0)}),n=await i7();await t();let r=new Em({alpha:!0,antialias:!0,stencil:!0}),i=new er,a=new yc(10,1,.5,8),o=new _n;i.add(o),r.setClearColor(0,0),r.setPixelRatio(1),await t();let s=1,c=0,l=Promise.resolve();r.getDrawingBufferSize=e=>e.set(s,s),r.getPixelRatio=()=>Math.min(3,s<660?1.3+s/330:1.3+s/750);let u=0,d=async(e=5)=>{performance.now()-u>e&&(await t(),u=performance.now())},f=n.make(s9(c9)),p=f,{u:m,pool:{faces:h}}=p;for(let e of[...f.root.children])e.renderOrder===-1&&f.root.remove(e);for(let e of[m.from,m.to])for(let t of e.value.slice(1))t.set=()=>t;let g=l7(m);f.bone.head.add(g.hat),g.dress(c9),o.add(f.root),h.limit=16e6,h.safe=0,h.twice=!0,await t(),await n.ready(r,i,a),await t();async function _(e,t){await d(),p.board=e.dress===`gown`,f.wear(s9(e)),g.hat.scale.setScalar(n6(s9(e).frame,f.build)),await d();let n=b7(e.look),l=x7(e.mood,e.look),u=l.look,_=(e,t)=>((n>>>e&15)/15-.5)*t,v=e.helmet&&e.dress===`jersey`,y=u===`away`?1:e.to||(n&1?1:-1),b=f.bone,x=i9[e.crop],S=(e,[t,n,r])=>{b[e].quaternion.setFromEuler(C7.set(t*e9,n*e9*y,r*e9*y,`YXZ`))},C=n9[e.lamp],w=C.sun[0]*y>0;f.light(C.day),g.dress(e,f.kit,p.own,C.day),m.sun.value.set(...C.sun).negate().normalize(),w&&m.sun.value.applyAxisAngle(E7,Math.sign(C.sun[0])*e9*38*(r9.includes(e.mood)?.4:1)),a9(m.warm.value,C.light);for(let e of m.dim.value)a9(e,C.shade);p.sweat=e.wet?.85:0,f.park(`none`),f.show(`helmet`,v),f.show(`cap`,!1),f.look(u,!0);for(let e of Object.values(b))e.quaternion.identity();for(let[e,t]of Object.entries(S7))b[e].quaternion.setFromEuler(C7.set(t[0]*e9,t[1]*e9,t[2]*e9,`YXZ`));b.hips.position.set(0,hh.hips.at[1],0);let T=e.dress===`jersey`,E=(l.shrug??0)-(T?0:e.woman?5:3+7*(f.build.slight??0)),D=T?0:(e.dress===`letterman`||e.dress===`gown`||e.dress===`suit`?3:1)+20*Math.max(0,f.build.thick-1);for(let[e,t]of[[`L`,1],[`R`,-1]])b[`collar${e}`].quaternion.setFromEuler(C7.set(0,-t*E*.6*e9,t*E*e9,`YXZ`)),b[`arm${e}`].quaternion.setFromEuler(C7.set(0,0,-t*(36+E-D)*e9,`YXZ`));let[O,ee,k]=v?[Math.max(3,Math.min(9,l.head[0])),Math.max(-5,Math.min(5,l.head[1])),l.head[2]*.6]:l.head,A=[(O+_(4,4))/2,(ee+_(8,6))/2,(k+_(12,4))/2];S(`chest`,[v?Math.max(4,l.chest[0]):l.chest[0],l.chest[1]*.5,0]),S(`neck`,A),S(`head`,A),f.root.rotation.y=l.chest[1]*.5*e9*y,b.neck.position.y=t9-(e.dress===`jersey`?0:.008),b.head.scale.setScalar(v?1:x.head),o.updateMatrixWorld(!0),(s=t*(t<330?2:1))>c&&(c=s,r.setSize(c,c,!1)),r.setViewport(0,0,s,s),r.setScissor(0,0,s,s),r.setScissorTest(!0);let j=x.tall*f.build.tall,M=2.6,N=(v?Math.max(8,l.up??0):l.up??0)*e9*(e.crop===`half`?.6:1),P=n6(s9(e).frame,f.build),F=w7.set(0,.1*P,.04*P).applyMatrix4(b.head.matrixWorld),te=F.x*(e.crop===`half`?.5:.85),I=F.y,ne=e=>{a.fov=2*Math.atan(e/2/M)/e9,a.updateProjectionMatrix()};a.aspect=1,ne(j),a.position.set(te,I-Math.sin(N)*M,Math.cos(N)*M),a.lookAt(te,I,0),a.updateMatrixWorld(!0);let re=x.margin,[ie,ae,oe,se]=o9(p,b.head,P,a,g.hat),L=Math.max((ae-ie)/2/re,e.crop===`face`?(oe-se+(u===`shout`?.06:0))/(re+.8):0),R=e.crop===`face`?1.13:9;L>1&&(ne(j*Math.min(L,R)),[ie,ae,oe,se]=o9(p,b.head,P,a,g.hat));let ce=a.projectionMatrix.elements,le=e.crop===`face`?Math.max(0,(re+.8-(oe-se))*.4):0;ce[8]=Math.min(0,ie+re)+Math.max(0,ae-re),ce[9]=e.crop===`face`&&L>R?se+.82:oe-re+le,a.projectionMatrixInverse.copy(a.projectionMatrix).invert();let ue=s*.5*ce[5]/M;await d(),await h.ready(p.own,u,ue>900,ue*1.1),await d(2),p.wink=1.5-performance.now()/1e3;let de=()=>{p.wink=1.5-performance.now()/1e3,r.setScissorTest(!1),r.clear(),r.setScissorTest(!0),r.render(i,a)};de(),(p.lacks||p.got<p.level)&&(await p.pool.smith.done(),de(),de());let fe=document.createElement(`canvas`);fe.width=fe.height=t;let pe=fe.getContext(`2d`);pe.imageSmoothingQuality=`high`,pe.drawImage(r.domElement,0,c-s,s,s,0,0,t,t);let me=b.chest.matrixWorld;return d7(pe,e,e=>(w7.set(e[0]-hh.chest.at[0],e[1]-hh.chest.at[1],e[2]-hh.chest.at[2]).applyMatrix4(me).project(a),[(w7.x+1)*t/2,(1-w7.y)*t/2])),fe}return{shoot(e,t){let n=l.then(()=>_(e,t));return l=n.catch(()=>{}),n},close(){n.dispose(),r.dispose(),r.forceContextLoss()}}}const u9=(e,t=[])=>self.postMessage(e,t);let d9=null;const f9=e=>!e.getContext(`2d`).getImageData(e.width>>1,Math.round(e.height*.6),1,1).data[3];async function p9(e){for(let t=0;;t++){d9??=await l9();let n=await d9.shoot(e.s,e.w);if(!f9(n))return n.transferToImageBitmap();if(d9.close(),d9=null,t)throw Error(`no picture`)}}addEventListener(`message`,async e=>{let t=e.data;if(`pics`in t)try{if(th(e=>{let n=t.pics[e];if(!n)throw Error(`no picture ${e}`);return n}),t.hand)try{let e=await new FontFace(`Kalam`,`url(${t.hand})`,{weight:`700`}).load();self.fonts.add(e)}catch{}d9=await l9(),u9({open:!0})}catch{u9({open:!1})}else try{let e=await p9(t);u9({n:t.n,shot:e},[e])}catch{u9({n:t.n})}});