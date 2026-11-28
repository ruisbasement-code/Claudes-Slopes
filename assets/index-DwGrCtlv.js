(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=new class{map=new Map;on(e,t){let n=this.map.get(e);return n||this.map.set(e,n=new Set),n.add(t),()=>n.delete(t)}once(e,t){let n=this.on(e,e=>{n(),t(e)});return n}emit(e,t){let n=this.map.get(e);if(n)for(let r of[...n])try{r(t)}catch(t){console.error(`[bus] ${String(e)} handler failed`,t)}}},t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,ee=1031,te=1033,j=33776,M=33777,ne=33778,N=33779,re=35840,ie=35841,ae=35842,oe=35843,se=36196,ce=37492,le=37496,P=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,De=36492,Oe=36494,ke=36495,Ae=36283,je=36284,Me=36285,Ne=36286,Pe=2300,F=2301,Fe=2302,Ie=2303,Le=2400,I=2401,Re=2402,L=3200,ze=`srgb`,Be=`srgb-linear`,Ve=`linear`,He=`srgb`,Ue=7680,We=35044,Ge=35048,Ke=2e3;function qe(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Je(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ye(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Xe(){let e=Ye(`canvas`);return e.style.display=`block`,e}var Ze={};function Qe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function $e(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=$e(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=$e(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function et(...e){let t=e.join(` `);t in Ze||(Ze[t]=!0,R(...e))}function tt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var nt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},rt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},it=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),at=1234567,ot=Math.PI/180,st=180/Math.PI;function ct(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(it[e&255]+it[e>>8&255]+it[e>>16&255]+it[e>>24&255]+`-`+it[t&255]+it[t>>8&255]+`-`+it[t>>16&15|64]+it[t>>24&255]+`-`+it[n&63|128]+it[n>>8&255]+`-`+it[n>>16&255]+it[n>>24&255]+it[r&255]+it[r>>8&255]+it[r>>16&255]+it[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function lt(e,t){return(e%t+t)%t}function ut(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function dt(e,t,n){return e===t?0:(n-e)/(t-e)}function ft(e,t,n){return(1-n)*e+n*t}function pt(e,t,n,r){return ft(e,t,1-Math.exp(-n*r))}function mt(e,t=1){return t-Math.abs(lt(e,t*2)-t)}function ht(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function gt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function _t(e,t){return e+Math.floor(Math.random()*(t-e+1))}function vt(e,t){return e+Math.random()*(t-e)}function yt(e){return e*(.5-Math.random())}function bt(e){e!==void 0&&(at=e);let t=at+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xt(e){return e*ot}function St(e){return e*st}function Ct(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function wt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Tt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Et(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Dt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ot(e,t){if(t.constructor===Float32Array)return e;let n=Dt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function kt(e,t){if(t.constructor===Float32Array)return e;let n=Dt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var V={DEG2RAD:ot,RAD2DEG:st,generateUUID:ct,clamp:B,euclideanModulo:lt,mapLinear:ut,inverseLerp:dt,lerp:ft,damp:pt,pingpong:mt,smoothstep:ht,smootherstep:gt,randInt:_t,randFloat:vt,randFloatSpread:yt,seededRandom:bt,degToRad:xt,radToDeg:St,isPowerOfTwo:Ct,ceilPowerOfTwo:wt,floorPowerOfTwo:Tt,setQuaternionFromProperEuler:Et,normalize:kt,denormalize:Ot},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jt.copy(this).projectOnVector(e),this.sub(jt)}reflect(e){return this.sub(jt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jt=new U,Mt=new At,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return et(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Nt.makeScale(e,t)),this}rotate(e){return et(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Nt.makeRotation(-e)),this}translate(e,t){return et(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Nt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nt=new W,Pt=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ft=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function It(){let e={enabled:!0,workingColorSpace:Be,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Rt(e.r),e.g=Rt(e.g),e.b=Rt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=zt(e.r),e.g=zt(e.g),e.b=zt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ve:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Be]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:Pt,fromXYZ:Ft,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:r,transfer:He,toXYZ:Pt,fromXYZ:Ft,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),e}var Lt=It();function Rt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function zt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Bt,Vt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bt===void 0&&(Bt=Ye(`canvas`)),Bt.width=e.width,Bt.height=e.height;let t=Bt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Bt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ye(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Rt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Rt(t[e]/255)*255):t[e]=Rt(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ht=0,Ut=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ht++}),this.uuid=ct(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Wt(r[t].image)):e.push(Wt(r[t]))}else e=Wt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Wt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Vt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var Gt=0,Kt=new U,qt=class e extends rt{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gt++}),this.uuid=ct(),this.name=``,this.source=new Ut(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kt).x}get height(){return this.source.getSize(Kt).y}get depth(){return this.source.getSize(Kt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null,qt.DEFAULT_MAPPING=300,qt.DEFAULT_ANISOTROPY=1;var Jt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yt=class extends rt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new qt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ut(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Xt=class extends Yt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zt=class extends qt{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Qt=class extends qt{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},G=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/$t.setFromMatrixColumn(e,0).length(),i=1/$t.setFromMatrixColumn(e,1).length(),a=1/$t.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tn,e,nn)}lookAt(e,t,n){let r=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),rn.crossVectors(n,on),rn.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),rn.crossVectors(n,on)),rn.normalize(),an.crossVectors(on,rn),r[0]=rn.x,r[4]=an.x,r[8]=on.x,r[1]=rn.y,r[5]=an.y,r[9]=on.y,r[2]=rn.z,r[6]=an.z,r[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*j,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*te+c*N,i[1]=l*x+u*T+d*k+f*j,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*te+f*N,i[2]=p*x+m*T+h*k+g*j,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*te+g*N,i[3]=_*x+v*T+y*k+b*j,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*te+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=$t.set(r[0],r[1],r[2]).length(),o=$t.set(r[4],r[5],r[6]).length(),s=$t.set(r[8],r[9],r[10]).length();i<0&&(a=-a),en.copy(this);let c=1/a,l=1/o,u=1/s;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=l,en.elements[5]*=l,en.elements[6]*=l,en.elements[8]*=u,en.elements[9]*=u,en.elements[10]*=u,t.setFromRotationMatrix(en),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ke,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ke,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$t=new U,en=new G,tn=new U(0,0,0),nn=new U(1,1,1),rn=new U,an=new U,on=new U,sn=new G,cn=new At,ln=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cn.setFromEuler(this),this.setFromQuaternion(cn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER=`XYZ`;var un=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},dn=0,fn=new U,pn=new At,mn=new G,hn=new U,gn=new U,_n=new U,vn=new At,yn=new U(1,0,0),bn=new U(0,1,0),xn=new U(0,0,1),Sn={type:`added`},Cn={type:`removed`},wn={type:`childadded`,child:null},Tn={type:`childremoved`,child:null},En=class e extends rt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dn++}),this.uuid=ct(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new ln,r=new At,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new G},normalMatrix:{value:new W}}),this.matrix=new G,this.matrixWorld=new G,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new un,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pn.setFromAxisAngle(e,t),this.quaternion.multiply(pn),this}rotateOnWorldAxis(e,t){return pn.setFromAxisAngle(e,t),this.quaternion.premultiply(pn),this}rotateX(e){return this.rotateOnAxis(yn,e)}rotateY(e){return this.rotateOnAxis(bn,e)}rotateZ(e){return this.rotateOnAxis(xn,e)}translateOnAxis(e,t){return fn.copy(e).applyQuaternion(this.quaternion),this.position.add(fn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yn,e)}translateY(e){return this.translateOnAxis(bn,e)}translateZ(e){return this.translateOnAxis(xn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hn.copy(e):hn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),gn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(gn,hn,this.up):mn.lookAt(hn,gn,this.up),this.quaternion.setFromRotationMatrix(mn),r&&(mn.extractRotation(r.matrixWorld),pn.setFromRotationMatrix(mn),this.quaternion.premultiply(pn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sn),wn.child=e,this.dispatchEvent(wn),wn.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cn),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sn),wn.child=e,this.dispatchEvent(wn),wn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gn,e,_n),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gn,vn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};En.DEFAULT_UP=new U(0,1,0),En.DEFAULT_MATRIX_AUTO_UPDATE=!0,En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var K=class extends En{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Dn={type:`move`},On=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new K,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new K,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new K,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new K;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},An={h:0,s:0,l:0},jn={h:0,s:0,l:0};function Mn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Lt.workingColorSpace){if(e=lt(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Mn(i,r,e+1/3),this.g=Mn(i,r,e),this.b=Mn(i,r,e-1/3)}return Lt.colorSpaceToWorking(this,r),this}setStyle(e,t=ze){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ze){let n=kn[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rt(e.r),this.g=Rt(e.g),this.b=Rt(e.b),this}copyLinearToSRGB(e){return this.r=zt(e.r),this.g=zt(e.g),this.b=zt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ze){return Lt.workingToColorSpace(Nn.copy(this),e),Math.round(B(Nn.r*255,0,255))*65536+Math.round(B(Nn.g*255,0,255))*256+Math.round(B(Nn.b*255,0,255))}getHexString(e=ze){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,r=Nn.g,i=Nn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=ze){Lt.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,r=Nn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(An),this.setHSL(An.h+e,An.s+t,An.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(An),e.getHSL(jn);let n=ft(An.h,jn.h,t),r=ft(An.s,jn.s,t),i=ft(An.l,jn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new q;q.NAMES=kn;var Pn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new q(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fn=class extends En{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},In=new U,Ln=new U,Rn=new U,zn=new U,Bn=new U,Vn=new U,Hn=new U,Un=new U,Wn=new U,Gn=new U,Kn=new Jt,qn=new Jt,Jn=new Jt,Yn=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),In.subVectors(e,t),r.cross(In);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){In.subVectors(r,t),Ln.subVectors(n,t),Rn.subVectors(e,t);let a=In.dot(In),o=In.dot(Ln),s=In.dot(Rn),c=Ln.dot(Ln),l=Ln.dot(Rn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,zn)!==null&&zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,zn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,zn.x),s.addScaledVector(a,zn.y),s.addScaledVector(o,zn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Kn.setScalar(0),qn.setScalar(0),Jn.setScalar(0),Kn.fromBufferAttribute(e,t),qn.fromBufferAttribute(e,n),Jn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Kn,i.x),a.addScaledVector(qn,i.y),a.addScaledVector(Jn,i.z),a}static isFrontFacing(e,t,n,r){return In.subVectors(n,t),Ln.subVectors(e,t),In.cross(Ln).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),In.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Bn.subVectors(r,n),Vn.subVectors(i,n),Un.subVectors(e,n);let s=Bn.dot(Un),c=Vn.dot(Un);if(s<=0&&c<=0)return t.copy(n);Wn.subVectors(e,r);let l=Bn.dot(Wn),u=Vn.dot(Wn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Bn,a);Gn.subVectors(e,i);let f=Bn.dot(Gn),p=Vn.dot(Gn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Vn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Hn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Hn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Bn,a).addScaledVector(Vn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Qn):Qn.fromBufferAttribute(r,t),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),$n.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),$n.copy(e.boundingBox)),$n.applyMatrix4(e.matrixWorld),this.union($n)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),sr.subVectors(this.max,or),er.subVectors(e.a,or),tr.subVectors(e.b,or),nr.subVectors(e.c,or),rr.subVectors(tr,er),ir.subVectors(nr,tr),ar.subVectors(er,nr);let t=[0,-rr.z,rr.y,0,-ir.z,ir.y,0,-ar.z,ar.y,rr.z,0,-rr.x,ir.z,0,-ir.x,ar.z,0,-ar.x,-rr.y,rr.x,0,-ir.y,ir.x,0,-ar.y,ar.x,0];return!ur(t,er,tr,nr,sr)||(t=[1,0,0,0,1,0,0,0,1],!ur(t,er,tr,nr,sr))?!1:(cr.crossVectors(rr,ir),t=[cr.x,cr.y,cr.z],ur(t,er,tr,nr,sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new U,new U,new U,new U,new U,new U,new U,new U],Qn=new U,$n=new Xn,er=new U,tr=new U,nr=new U,rr=new U,ir=new U,ar=new U,or=new U,sr=new U,cr=new U,lr=new U;function ur(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){lr.fromArray(e,a);let o=i.x*Math.abs(lr.x)+i.y*Math.abs(lr.y)+i.z*Math.abs(lr.z),s=t.dot(lr),c=n.dot(lr),l=r.dot(lr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var dr=new U,fr=new H,pr=0,mr=class extends rt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=We,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:Dt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXY(t,fr.x,fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix4(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyNormalMatrix(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.transformDirection(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ot(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?kt(e,this.array):Math.round(e*t)}},hr=class extends mr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},gr=class extends mr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},J=class extends mr{constructor(e,t,n){super(new Float32Array(e),t,n)}},_r=new Xn,vr=new U,yr=new U,br=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?_r.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vr.subVectors(e,this.center);let t=vr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(vr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vr.copy(e.center).add(yr)),this.expandByPoint(vr.copy(e.center).sub(yr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xr=0,Sr=new G,Cr=new En,wr=new U,Tr=new Xn,Er=new Xn,Dr=new U,Or=class e extends rt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=ct(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(qe(e)?gr:hr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sr.makeRotationFromQuaternion(e),this.applyMatrix4(Sr),this}rotateX(e){return Sr.makeRotationX(e),this.applyMatrix4(Sr),this}rotateY(e){return Sr.makeRotationY(e),this.applyMatrix4(Sr),this}rotateZ(e){return Sr.makeRotationZ(e),this.applyMatrix4(Sr),this}translate(e,t,n){return Sr.makeTranslation(e,t,n),this.applyMatrix4(Sr),this}scale(e,t,n){return Sr.makeScale(e,t,n),this.applyMatrix4(Sr),this}lookAt(e){return Cr.lookAt(e),Cr.updateMatrix(),this.applyMatrix4(Cr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new J(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Tr.setFromBufferAttribute(n),this.morphTargetsRelative?(Dr.addVectors(this.boundingBox.min,Tr.min),this.boundingBox.expandByPoint(Dr),Dr.addVectors(this.boundingBox.max,Tr.max),this.boundingBox.expandByPoint(Dr)):(this.boundingBox.expandByPoint(Tr.min),this.boundingBox.expandByPoint(Tr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new br);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(Tr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Er.setFromBufferAttribute(n),this.morphTargetsRelative?(Dr.addVectors(Tr.min,Er.min),Tr.expandByPoint(Dr),Dr.addVectors(Tr.max,Er.max),Tr.expandByPoint(Dr)):(Tr.expandByPoint(Er.min),Tr.expandByPoint(Er.max))}Tr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Dr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Dr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Dr.fromBufferAttribute(a,t),o&&(wr.fromBufferAttribute(e,t),Dr.add(wr)),r=Math.max(r,n.distanceToSquared(Dr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new mr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new mr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dr.fromBufferAttribute(e,t),Dr.normalize(),e.setXYZ(t,Dr.x,Dr.y,Dr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new mr(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},kr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=We,this.updateRanges=[],this.version=0,this.uuid=ct()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ar(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ar(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ar(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ct()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var jr=new U,Mr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Dt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix4(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyNormalMatrix(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.transformDirection(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Qe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new mr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Qe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ot(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?kt(e,this.data.array):Math.round(e*t)}},Nr=new U,Pr=new U,Fr=new W,Ir=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Nr.subVectors(n,t).cross(Pr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Nr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fr.getNormalMatrix(e),r=this.coplanarPoint(Nr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Lr=0,Rr=class extends rt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lr++}),this.uuid=ct(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ue,this.stencilZFail=Ue,this.stencilZPass=Ue,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Ir().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},zr=class extends Rr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Br,Vr=new U,Hr=new U,Ur=new U,Wr=new H,Gr=new H,Kr=new G,qr=new U,Jr=new U,Yr=new U,Xr=new H,Zr=new H,Qr=new H,$r=class extends En{constructor(e=new zr){if(super(),this.isSprite=!0,this.type=`Sprite`,Br===void 0){Br=new Or;let e=new kr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Br.setIndex([0,1,2,0,2,3]),Br.setAttribute(`position`,new Mr(e,3,0,!1)),Br.setAttribute(`uv`,new Mr(e,2,3,!1))}this.geometry=Br,this.material=e,this.center=new H(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Hr.setFromMatrixScale(this.matrixWorld),Kr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ur.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hr.multiplyScalar(-Ur.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ei(qr.set(-.5,-.5,0),Ur,a,Hr,r,i),ei(Jr.set(.5,-.5,0),Ur,a,Hr,r,i),ei(Yr.set(.5,.5,0),Ur,a,Hr,r,i),Xr.set(0,0),Zr.set(1,0),Qr.set(1,1);let o=e.ray.intersectTriangle(qr,Jr,Yr,!1,Vr);if(o===null&&(ei(Jr.set(-.5,.5,0),Ur,a,Hr,r,i),Zr.set(0,1),o=e.ray.intersectTriangle(qr,Yr,Jr,!1,Vr),o===null))return;let s=e.ray.origin.distanceTo(Vr);s<e.near||s>e.far||t.push({distance:s,point:Vr.clone(),uv:Yn.getInterpolation(Vr,qr,Jr,Yr,Xr,Zr,Qr,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ei(e,t,n,r,i,a){Wr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Gr.copy(Wr):(Gr.x=a*Wr.x-i*Wr.y,Gr.y=i*Wr.x+a*Wr.y),e.copy(t),e.x+=Gr.x,e.y+=Gr.y,e.applyMatrix4(Kr)}var ti=new U,ni=new U,ri=class extends En{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type=`LOD`,Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let e=0,n=t.length;e<n;e++){let n=t[e];this.addLevel(n.object.clone(),n.distance,n.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,i=0;for(;i<r.length&&!(t<r[i].distance);i++);return r.splice(i,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let e=t.splice(n,1);return this.remove(e[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){ti.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(ti);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){ti.setFromMatrixPosition(e.matrixWorld),ni.setFromMatrixPosition(this.matrixWorld);let n=ti.distanceTo(ni)/e.zoom;t[0].object.visible=!0;let r,i;for(r=1,i=t.length;r<i;r++){let e=t[r].distance;if(t[r].object.visible&&(e-=e*t[r].hysteresis),n>=e)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}for(this._currentLevel=r-1;r<i;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.levels=[];let n=this.levels;for(let e=0,r=n.length;e<r;e++){let r=n[e];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}},ii=new U,ai=new U,oi=new U,si=new U,ci=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ai.copy(e).add(t).multiplyScalar(.5),oi.copy(t).sub(e).normalize(),si.copy(this.origin).sub(ai);let i=e.distanceTo(t)*.5,a=-this.direction.dot(oi),o=si.dot(this.direction),s=-si.dot(oi),c=si.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ai).addScaledVector(oi,d),f}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),r=ii.dot(ii)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,te,j;if(y>=b&&y>=x?(w=s,D=u,A=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,te=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,te=_)):b>=x?(w=c,D=d,A=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,te=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,te=v)):(w=l,D=f,A=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,te=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,te=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*j,ce=te-ne*j,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=N*(le*D+P*A+ue*j);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},li=class extends Rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ui=new G,di=new ci,fi=new br,pi=new U,mi=new U,hi=new U,gi=new U,_i=new U,vi=new U,yi=new U,bi=new U,Y=class extends En{constructor(e=new Or,t=new li){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){vi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(_i.fromBufferAttribute(s,e),a?vi.addScaledVector(_i,r):vi.addScaledVector(_i.sub(t),r))}t.add(vi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fi.copy(n.boundingSphere),fi.applyMatrix4(i),di.copy(e.ray).recast(e.near),fi.containsPoint(di.origin)===!1&&(di.intersectSphere(fi,pi)===null||di.origin.distanceToSquared(pi)>(e.far-e.near)**2)||(ui.copy(i).invert(),di.copy(e.ray).applyMatrix4(ui),(n.boundingBox===null||di.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,di)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Si(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Si(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Si(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Si(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function xi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;bi.copy(s),bi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(bi);return l<n.near||l>n.far?null:{distance:l,point:bi.clone(),object:e}}function Si(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,mi),e.getVertexPosition(c,hi),e.getVertexPosition(l,gi);let u=xi(e,t,n,r,mi,hi,gi,yi);if(u){let e=new U;Yn.getBarycoord(yi,mi,hi,gi,e),i&&(u.uv=Yn.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=Yn.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=Yn.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};Yn.getNormal(mi,hi,gi,t.normal),u.face=t,u.barycoord=e}return u}var Ci=class extends qt{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wi=class extends mr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ti=new G,Ei=new G,Di=[],Oi=new Xn,ki=new G,Ai=new Y,ji=new br,Mi=class extends Y{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ki)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ti),Oi.copy(e.boundingBox).applyMatrix4(Ti),this.boundingBox.union(Oi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new br),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ti),ji.copy(e.boundingSphere).applyMatrix4(Ti),this.boundingSphere.union(ji)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ai.geometry=this.geometry,Ai.material=this.material,Ai.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ji.copy(this.boundingSphere),ji.applyMatrix4(n),e.ray.intersectsSphere(ji)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ti),Ei.multiplyMatrices(n,Ti),Ai.matrixWorld=Ei,Ai.raycast(e,Di);for(let e=0,n=Di.length;e<n;e++){let n=Di[e];n.instanceId=i,n.object=this,t.push(n)}Di.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ci(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ni=new br,Pi=new H(.5,.5),Fi=new U,Ii=class{constructor(e=new Ir,t=new Ir,n=new Ir,r=new Ir,i=new Ir,a=new Ir){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ke,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(e){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476+Pi.distanceTo(e.center),Ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Fi.x=r.normal.x>0?e.max.x:e.min.x,Fi.y=r.normal.y>0?e.max.y:e.min.y,Fi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Li=new G,Ri=class e{constructor(){this.coordinateSystem=Ke,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Li.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ii),n[e].setFromProjectionMatrix(Li,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ii),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},zi=class extends Rr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bi=new U,Vi=new U,Hi=new G,Ui=new ci,Wi=new br,Gi=new U,Ki=new U,qi=class extends En{constructor(e=new Or,t=new zi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Bi.fromBufferAttribute(t,e-1),Vi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Bi.distanceTo(Vi);e.setAttribute(`lineDistance`,new J(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wi.copy(n.boundingSphere),Wi.applyMatrix4(r),Wi.radius+=i,e.ray.intersectsSphere(Wi)===!1)return;Hi.copy(r).invert(),Ui.copy(e.ray).applyMatrix4(Hi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Ji(this,e,Ui,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Ji(this,e,Ui,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Ji(this,e,Ui,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Ji(this,e,Ui,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ji(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Bi.fromBufferAttribute(s,i),Vi.fromBufferAttribute(s,a),n.distanceSqToSegment(Bi,Vi,Gi,Ki)>r)return;Gi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Gi);if(!(c<t.near||c>t.far))return{distance:c,point:Ki.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Yi=class extends Rr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xi=new G,Zi=new ci,Qi=new br,$i=new U,ea=class extends En{constructor(e=new Or,t=new Yi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qi.copy(n.boundingSphere),Qi.applyMatrix4(r),Qi.radius+=i,e.ray.intersectsSphere(Qi)===!1)return;Xi.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(Xi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);$i.fromBufferAttribute(l,n),ta($i,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)$i.fromBufferAttribute(l,a),ta($i,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ta(e,t,n,r,i,a,o){let s=Zi.distanceSqToPoint(e);if(s<n){let n=new U;Zi.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var na=class extends qt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ra=class extends qt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ia=class extends qt{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ut(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},aa=class extends ia{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},oa=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},X=class e extends Or{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},sa=class e extends Or{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new J(o,3)),this.setAttribute(`normal`,new J(s,3)),this.setAttribute(`uv`,new J(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ca=class e extends Or{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new J(a,3)),this.setAttribute(`normal`,new J(o,3)),this.setAttribute(`uv`,new J(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},la=class e extends Or{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function _(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ua=class e extends la{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},da=class e extends Or{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new J(i,3)),this.setAttribute(`normal`,new J(i.slice(),3)),this.setAttribute(`uv`,new J(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},fa=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new G;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(B(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(B(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},pa=class extends fa{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ma=class extends pa{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ha(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ga=new U,_a=new U,va=new ha,ya=new ha,ba=new ha,xa=class extends fa{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(_a.subVectors(r[0],r[1]).add(r[0]),c=_a);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ga.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ga),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),va.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),ya.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ba.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(va.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),ya.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ba.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(va.calc(s),ya.calc(s),ba.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sa(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Ca(e,t){let n=1-e;return n*n*t}function wa(e,t){return 2*(1-e)*e*t}function Ta(e,t){return e*e*t}function Ea(e,t,n,r){return Ca(e,t)+wa(e,n)+Ta(e,r)}function Da(e,t){let n=1-e;return n*n*n*t}function Oa(e,t){let n=1-e;return 3*n*n*e*t}function ka(e,t){return 3*(1-e)*e*e*t}function Aa(e,t){return e*e*e*t}function ja(e,t,n,r,i){return Da(e,t)+Oa(e,n)+ka(e,r)+Aa(e,i)}var Ma=class extends fa{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ja(e,r.x,i.x,a.x,o.x),ja(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Na=class extends fa{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ja(e,r.x,i.x,a.x,o.x),ja(e,r.y,i.y,a.y,o.y),ja(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pa=class extends fa{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends fa{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends fa{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ea(e,r.x,i.x,a.x),Ea(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends fa{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ea(e,r.x,i.x,a.x),Ea(e,r.y,i.y,a.y),Ea(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends fa{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Sa(o,s.x,c.x,l.x,u.x),Sa(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},za=Object.freeze({__proto__:null,ArcCurve:ma,CatmullRomCurve3:xa,CubicBezierCurve:Ma,CubicBezierCurve3:Na,EllipseCurve:pa,LineCurve:Pa,LineCurve3:Fa,QuadraticBezierCurve:Ia,QuadraticBezierCurve3:La,SplineCurve:Ra}),Ba=class extends fa{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new za[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new za[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Va=class extends Ba{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Pa(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Ia(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Ma(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Ra([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new pa(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ha=class extends Va{constructor(e){super(e),this.uuid=ct(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Va().fromJSON(n))}return this}};function Ua(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Wa(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Za(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ka(a,o,n,s,c,l,0),o}function Wa(e,t,n,r,i){let a;if(i===So(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=yo(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=yo(i/r|0,e[i],e[i+1],a);return a&&uo(a,a.next)&&(bo(a),a=a.next),a}function Ga(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(uo(n,n.next)||lo(n.prev,n,n.next)===0)){if(bo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ka(e,t,n,r,i,a,o){if(!e)return;!o&&a&&no(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ja(e,r,i,a):qa(e))t.push(c.i,e.i,l.i),bo(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Ya(Ga(e),t),Ka(e,t,n,r,i,a,2)):o===2&&Xa(e,t,n,r,i,a):Ka(Ga(e),t,n,r,i,a,1);break}}}function qa(e){let t=e.prev,n=e,r=e.next;if(lo(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&so(i,s,a,c,o,l,m.x,m.y)&&lo(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ja(e,t,n,r){let i=e.prev,a=e,o=e.next;if(lo(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=io(p,m,t,n,r),v=io(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&so(s,u,c,d,l,f,y.x,y.y)&&lo(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&so(s,u,c,d,l,f,b.x,b.y)&&lo(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&so(s,u,c,d,l,f,y.x,y.y)&&lo(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&so(s,u,c,d,l,f,b.x,b.y)&&lo(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ya(e,t){let n=e;do{let r=n.prev,i=n.next.next;!uo(r,i)&&fo(r,n,n.next,i)&&go(r,i)&&go(i,r)&&(t.push(r.i,n.i,i.i),bo(n),bo(n.next),n=e=i),n=n.next}while(n!==e);return Ga(n)}function Xa(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&co(o,e)){let s=vo(o,e);o=Ga(o,o.next),s=Ga(s,s.next),Ka(o,t,n,r,i,a,0),Ka(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Za(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Wa(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(ao(o))}i.sort(Qa);for(let e=0;e<i.length;e++)n=$a(i[e],n);return n}function Qa(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function $a(e,t){let n=eo(e,t);if(!n)return t;let r=vo(n,e);return Ga(r,r.next),Ga(n,n.next)}function eo(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(uo(e,n))return n;do{if(uo(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&oo(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);go(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&to(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function to(e,t){return lo(e.prev,e,t.prev)<0&&lo(t.next,e,e.next)<0}function no(e,t,n,r){let i=e;do i.z===0&&(i.z=io(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,ro(i)}function ro(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function io(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function ao(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function oo(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function so(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&oo(e,t,n,r,i,a,o,s)}function co(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ho(e,t)&&(go(e,t)&&go(t,e)&&_o(e,t)&&(lo(e.prev,e,t.prev)||lo(e,t.prev,t))||uo(e,t)&&lo(e.prev,e,e.next)>0&&lo(t.prev,t,t.next)>0)}function lo(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function uo(e,t){return e.x===t.x&&e.y===t.y}function fo(e,t,n,r){let i=mo(lo(e,t,n)),a=mo(lo(e,t,r)),o=mo(lo(n,r,e)),s=mo(lo(n,r,t));return!!(i!==a&&o!==s||i===0&&po(e,n,t)||a===0&&po(e,r,t)||o===0&&po(n,e,r)||s===0&&po(n,t,r))}function po(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function mo(e){return e>0?1:e<0?-1:0}function ho(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&fo(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function go(e,t){return lo(e.prev,e,e.next)<0?lo(e,t,e.next)>=0&&lo(e,e.prev,t)>=0:lo(e,t,e.prev)<0||lo(e,e.next,t)<0}function _o(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function vo(e,t){let n=xo(e.i,e.x,e.y),r=xo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function yo(e,t,n,r){let i=xo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function bo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function xo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function So(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Co=class{static triangulate(e,t,n=2){return Ua(e,t,n)}},wo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];To(e),Eo(n,e);let a=e.length;t.forEach(To);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Eo(n,t[e]);let o=Co.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function To(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Eo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Do=class e extends Or{constructor(e=new Ha([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new J(r,3)),this.setAttribute(`uv`,new J(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Oo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new U,b=new U,x=new U}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!wo.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];wo.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||z(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new H(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new H(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let te=[],j,M=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];j=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),j[e]=A(t[e],t[r],t[i]);te.push(j),M=M.concat(j)}let ne;if(p===0)ne=wo.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);se(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];j=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],j[e],a);se(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=wo.triangulateShape(e,t)}let N=ne.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],M[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),se(x.x,x.y,x.z)):se(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],M[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),se(x.x,x.y,x.z)):se(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);se(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=te[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],j[e],r);_?se(i.x,i.y+g[s-1].y,g[s-1].x+n):se(i.x,i.y,c+n)}}}ie(),ae();function ie(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<N;e++){let n=ne[e];ce(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<N;e++){let n=ne[e];ce(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=ne[e];ce(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=ne[e];ce(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ae(){let e=r.length/3,t=0;oe(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];oe(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function oe(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);le(t+r+n,t+i+n,t+i+a,t+r+a)}}}function se(e,t,n){a.push(e),a.push(t),a.push(n)}function ce(e,t,i){P(e),P(t),P(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function le(e,t,i,a){P(e),P(t),P(a),P(t),P(i),P(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function P(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ko(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new za[i.type]().fromJSON(i)),new e(r,t.options)}},Oo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new H(a,o),new H(s,c),new H(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new H(o,1-c),new H(l,1-d),new H(f,1-m),new H(h,1-_)]:[new H(s,1-c),new H(u,1-d),new H(p,1-m),new H(g,1-_)]}};function ko(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Ao=class e extends da{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},jo=class e extends da{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Mo=class e extends Or{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},No=class e extends Or{constructor(e=new Ha([new H(0,.5),new H(-.5,-.5),new H(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new J(r,3)),this.setAttribute(`normal`,new J(i,3)),this.setAttribute(`uv`,new J(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;wo.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];wo.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=wo.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Po(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Po(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Fo=class e extends Or{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Io=class e extends Or{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Lo=class e extends Or{constructor(e=new La(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new za[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Ro=class extends Rr{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new q(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function zo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Vo(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Vo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Bo(e){let t={};for(let n=0;n<e.length;n++){let r=zo(e[n]);for(let e in r)t[e]=r[e]}return t}function Vo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ho(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Uo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Lt.workingColorSpace}var Wo={clone:zo,merge:Bo},Go=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ko=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qo=class extends Rr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Go,this.fragmentShader=Ko,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zo(e.uniforms),this.uniformsGroups=Ho(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Jt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new G().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jo=class extends qo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Yo=class extends Rr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xo=class extends Yo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return B(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return et(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){et(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Zo=class extends Rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=L,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qo=class extends Rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $o(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function es(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ts=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ns=class extends ts{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Le,endingEnd:Le}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case I:i=e,o=2*t-n;break;case Re:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case I:a=e,s=2*n-t;break;case Re:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},rs=class extends ts{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},is=class extends ts{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},as=class extends ts{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=cs(n,t,g,y,r);i[p]=os(x,o,_,b,m)}return i}};function os(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ss(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function cs(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=os(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ss(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ls=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=$o(t,this.TimeBufferType),this.values=$o(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$o(e.times,Array),values:$o(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),es(e.settings)&&(n.settings={inTangents:$o(e.settings.inTangents,Array),outTangents:$o(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new is(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ns(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new as(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pe:t=this.InterpolantFactoryMethodDiscrete;break;case F:t=this.InterpolantFactoryMethodLinear;break;case Fe:t=this.InterpolantFactoryMethodSmooth;break;case Ie:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pe;case this.InterpolantFactoryMethodLinear:return F;case this.InterpolantFactoryMethodSmooth:return Fe;case this.InterpolantFactoryMethodBezier:return Ie}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;es(this.settings)&&(us(this.settings.inTangents,e),us(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;es(this.settings)&&(ds(this.settings.inTangents,e),ds(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Je(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Fe,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,es(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function us(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ds(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ls.prototype.ValueTypeName=``,ls.prototype.TimeBufferType=Float32Array,ls.prototype.ValueBufferType=Float32Array,ls.prototype.DefaultInterpolation=F;var fs=class extends ls{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName=`bool`,fs.prototype.ValueBufferType=Array,fs.prototype.DefaultInterpolation=Pe,fs.prototype.InterpolantFactoryMethodLinear=void 0,fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends ls{constructor(e,t,n,r){super(e,t,n,r)}};ps.prototype.ValueTypeName=`color`;var ms=class extends ls{constructor(e,t,n,r){super(e,t,n,r)}};ms.prototype.ValueTypeName=`number`;var hs=class extends ts{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)At.slerpFlat(i,0,a,c-o,a,c,s);return i}},gs=class extends ls{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new hs(this.times,this.values,this.getValueSize(),e)}};gs.prototype.ValueTypeName=`quaternion`,gs.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends ls{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName=`string`,_s.prototype.ValueBufferType=Array,_s.prototype.DefaultInterpolation=Pe,_s.prototype.InterpolantFactoryMethodLinear=void 0,_s.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends ls{constructor(e,t,n,r){super(e,t,n,r)}};vs.prototype.ValueTypeName=`vector`;var ys=class extends En{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bs=class extends ys{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xs=new G,Ss=new U,Cs=new U,ws=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new G,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ii,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ss.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ss),Cs.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cs),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){xs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xs,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(xs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ts=new U,Es=new At,Ds=new U,Os=class extends En{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new G,this.projectionMatrix=new G,this.projectionMatrixInverse=new G,this.coordinateSystem=Ke,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ts,Es,Ds),Ds.x===1&&Ds.y===1&&Ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ts,Es,Ds.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ts,Es,Ds),Ds.x===1&&Ds.y===1&&Ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ts,Es,Ds.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ks=new U,As=new H,js=new H,Ms=class extends Os{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=st*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ot*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return st*2*Math.atan(Math.tan(ot*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ks.x,ks.y).multiplyScalar(-e/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ks.x,ks.y).multiplyScalar(-e/ks.z)}getViewSize(e,t){return this.getViewBounds(e,As,js),t.subVectors(js,As)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ot*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ns=class extends ws{constructor(){super(new Ms(90,1,.5,500)),this.isPointLightShadow=!0}},Ps=class extends ys{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Ns}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Fs=class extends Os{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Is=class extends ws{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new Is}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Rs=-90,zs=1,Bs=class extends En{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ms(Rs,zs,e,t);r.layers=this.layers,this.add(r);let i=new Ms(Rs,zs,e,t);i.layers=this.layers,this.add(i);let a=new Ms(Rs,zs,e,t);a.layers=this.layers,this.add(a);let o=new Ms(Rs,zs,e,t);o.layers=this.layers,this.add(o);let s=new Ms(Rs,zs,e,t);s.layers=this.layers,this.add(s);let c=new Ms(Rs,zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Vs=class extends Ms{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Hs=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Us.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Us(){this._document.hidden===!1&&this.reset()}var Ws=`\\[\\]\\.:\\/`,Gs=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ks=`[^\\[\\]\\.:\\/]`,qs=`[^`+Ws.replace(`\\.`,``)+`]`,Js=`((?:WC+[\\/:])*)`.replace(`WC`,Ks),Ys=`(WCOD+)?`.replace(`WCOD`,qs),Xs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ks),Zs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ks),Qs=RegExp(`^`+Js+Ys+Xs+Zs+`$`),$s=[`material`,`materials`,`bones`,`map`],ec=class{constructor(e,t,n){let r=n||tc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Gs,``)}static parseTrackName(e){let t=Qs.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);$s.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tc.Composite=ec,tc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},tc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},tc.prototype.GetterByBindingType=[tc.prototype._getValue_direct,tc.prototype._getValue_array,tc.prototype._getValue_arrayElement,tc.prototype._getValue_toArray],tc.prototype.SetterByBindingTypeAndVersioning=[[tc.prototype._setValue_direct,tc.prototype._setValue_direct_setNeedsUpdate,tc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tc.prototype._setValue_array,tc.prototype._setValue_array_setNeedsUpdate,tc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tc.prototype._setValue_arrayElement,tc.prototype._setValue_arrayElement_setNeedsUpdate,tc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tc.prototype._setValue_fromArray,tc.prototype._setValue_fromArray_setNeedsUpdate,tc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function nc(e,t,n,r){let i=rc(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case ee:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case oe:return Math.max(e,16)*Math.max(t,8)/4;case re:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case P:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case De:case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Me:case Ne:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function rc(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function ic(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ac(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var oc={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				#ifdef ENVMAP_TYPE_PMREM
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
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
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
}`},Z={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},sc={basic:{uniforms:Bo([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:oc.meshbasic_vert,fragmentShader:oc.meshbasic_frag},lambert:{uniforms:Bo([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:oc.meshlambert_vert,fragmentShader:oc.meshlambert_frag},phong:{uniforms:Bo([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oc.meshphong_vert,fragmentShader:oc.meshphong_frag},standard:{uniforms:Bo([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oc.meshphysical_vert,fragmentShader:oc.meshphysical_frag},toon:{uniforms:Bo([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new q(0)}}]),vertexShader:oc.meshtoon_vert,fragmentShader:oc.meshtoon_frag},matcap:{uniforms:Bo([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:oc.meshmatcap_vert,fragmentShader:oc.meshmatcap_frag},points:{uniforms:Bo([Z.points,Z.fog]),vertexShader:oc.points_vert,fragmentShader:oc.points_frag},dashed:{uniforms:Bo([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oc.linedashed_vert,fragmentShader:oc.linedashed_frag},depth:{uniforms:Bo([Z.common,Z.displacementmap]),vertexShader:oc.depth_vert,fragmentShader:oc.depth_frag},normal:{uniforms:Bo([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:oc.meshnormal_vert,fragmentShader:oc.meshnormal_frag},sprite:{uniforms:Bo([Z.sprite,Z.fog]),vertexShader:oc.sprite_vert,fragmentShader:oc.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oc.background_vert,fragmentShader:oc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:oc.backgroundCube_vert,fragmentShader:oc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oc.cube_vert,fragmentShader:oc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oc.equirect_vert,fragmentShader:oc.equirect_frag},distance:{uniforms:Bo([Z.common,Z.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oc.distance_vert,fragmentShader:oc.distance_frag},shadow:{uniforms:Bo([Z.lights,Z.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:oc.shadow_vert,fragmentShader:oc.shadow_frag}};sc.physical={uniforms:Bo([sc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:oc.meshphysical_vert,fragmentShader:oc.meshphysical_frag};var cc={r:0,b:0,g:0},lc=new G,uc=new W;uc.set(-1,0,0,0,1,0,0,0,1);function dc(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Y(new X(1,1,1),new qo({name:`BackgroundCubeMaterial`,uniforms:zo(sc.backgroundCube.uniforms),vertexShader:sc.backgroundCube.vertexShader,fragmentShader:sc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(lc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(uc),l.material.toneMapped=Lt.getTransfer(i.colorSpace)!==He,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Y(new Mo(2,2),new qo({name:`BackgroundMaterial`,uniforms:zo(sc.background.uniforms),vertexShader:sc.background.vertexShader,fragmentShader:sc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Lt.getTransfer(i.colorSpace)!==He,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(cc,Uo(e)),n.buffers.color.setClear(cc.r,cc.g,cc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function fc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function pc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function mc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(R(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function hc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ir,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var gc=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new na(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new X(5,5,5),i=new qo({name:`CubemapFromEquirect`,uniforms:zo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Y(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new Bs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},_c=256,vc=3,yc=20,bc=256,xc=16,Sc=3,Cc=new U,wc=new q,Tc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new Y(new X(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Cc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(wc));let h=new Bs(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_c,Tt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?_c:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ec(e,!1,!1),n=Math.log2(e)-vc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ec(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Oc(),this._integrationMaterial=kc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/xc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Sc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(bc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ac());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Ec(e,t,n){return new gc(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:Be,depthBuffer:n})}function Dc(e,t,n){return new qo({name:e,uniforms:t,vertexShader:oc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Oc(){return Dc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bc}u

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
	`)}function kc(){return Dc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xc}},`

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
	`)}function Ac(){return Dc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yc}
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
	`)}function jc(){return Dc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Mc(){return Dc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Nc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new gc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Tc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Tc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Pc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Fc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?gr:hr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Ic(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Lc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Rc(e,t,n){let r=new WeakMap,i=new Jt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new Zt(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new H(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function zc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Bc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Vc(e,t,n,r,i,a){let o=new Xt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Or;u.setAttribute(`position`,new J([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new J([0,2,0,0,2,0],2));let d=new Jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Y(u,d),p=new Fs(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Xt(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new Xt(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ia(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Lt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Bc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Hc=new qt,Uc=new ia(1,1),Wc=new aa(1),Gc=new Zt,Kc=new Qt,qc=new na,Jc=[],Yc=[],Xc=new Float32Array(16),Zc=new Float32Array(9),Qc=new Float32Array(4);function $c(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Jc[i];if(a===void 0&&(a=new Float32Array(i),Jc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function el(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function tl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function nl(e,t){let n=Yc[t];n===void 0&&(n=new Int32Array(t),Yc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function rl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function il(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(el(n,t))return;e.uniform2fv(this.addr,t),tl(n,t)}}function al(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(el(n,t))return;e.uniform3fv(this.addr,t),tl(n,t)}}function ol(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(el(n,t))return;e.uniform4fv(this.addr,t),tl(n,t)}}function sl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(el(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),tl(n,t)}else{if(el(n,r))return;Qc.set(r),e.uniformMatrix2fv(this.addr,!1,Qc),tl(n,r)}}function cl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(el(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),tl(n,t)}else{if(el(n,r))return;Zc.set(r),e.uniformMatrix3fv(this.addr,!1,Zc),tl(n,r)}}function ll(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(el(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),tl(n,t)}else{if(el(n,r))return;Xc.set(r),e.uniformMatrix4fv(this.addr,!1,Xc),tl(n,r)}}function ul(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function dl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(el(n,t))return;e.uniform2iv(this.addr,t),tl(n,t)}}function fl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(el(n,t))return;e.uniform3iv(this.addr,t),tl(n,t)}}function pl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(el(n,t))return;e.uniform4iv(this.addr,t),tl(n,t)}}function ml(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function hl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(el(n,t))return;e.uniform2uiv(this.addr,t),tl(n,t)}}function gl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(el(n,t))return;e.uniform3uiv(this.addr,t),tl(n,t)}}function _l(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(el(n,t))return;e.uniform4uiv(this.addr,t),tl(n,t)}}function vl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function yl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?vl(Uc):Hc,n.setTexture2D(t||a,i)}function bl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Kc,i)}function xl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?vl(Wc):qc,n.setTextureCube(t||a,i)}function Sl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Gc,i)}function Cl(e){switch(e){case 5126:return rl;case 35664:return il;case 35665:return al;case 35666:return ol;case 35674:return sl;case 35675:return cl;case 35676:return ll;case 5124:case 35670:return ul;case 35667:case 35671:return dl;case 35668:case 35672:return fl;case 35669:case 35673:return pl;case 5125:return ml;case 36294:return hl;case 36295:return gl;case 36296:return _l;case 35678:case 36198:case 36298:case 36306:case 35682:return yl;case 35679:case 36299:case 36307:return bl;case 35680:case 36300:case 36308:case 36293:return xl;case 36289:case 36303:case 36311:case 36292:return Sl}}function wl(e,t){e.uniform1fv(this.addr,t)}function Tl(e,t){let n=$c(t,this.size,2);e.uniform2fv(this.addr,n)}function El(e,t){let n=$c(t,this.size,3);e.uniform3fv(this.addr,n)}function Dl(e,t){let n=$c(t,this.size,4);e.uniform4fv(this.addr,n)}function Ol(e,t){let n=$c(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function kl(e,t){let n=$c(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Al(e,t){let n=$c(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function jl(e,t){e.uniform1iv(this.addr,t)}function Ml(e,t){e.uniform2iv(this.addr,t)}function Nl(e,t){e.uniform3iv(this.addr,t)}function Pl(e,t){e.uniform4iv(this.addr,t)}function Fl(e,t){e.uniform1uiv(this.addr,t)}function Il(e,t){e.uniform2uiv(this.addr,t)}function Ll(e,t){e.uniform3uiv(this.addr,t)}function Rl(e,t){e.uniform4uiv(this.addr,t)}function zl(e,t,n){let r=this.cache,i=t.length,a=nl(n,i);el(r,a)||(e.uniform1iv(this.addr,a),tl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?vl(Uc):Hc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Bl(e,t,n){let r=this.cache,i=t.length,a=nl(n,i);el(r,a)||(e.uniform1iv(this.addr,a),tl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Kc,a[e])}function Vl(e,t,n){let r=this.cache,i=t.length,a=nl(n,i);el(r,a)||(e.uniform1iv(this.addr,a),tl(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?vl(Wc):qc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Hl(e,t,n){let r=this.cache,i=t.length,a=nl(n,i);el(r,a)||(e.uniform1iv(this.addr,a),tl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Gc,a[e])}function Ul(e){switch(e){case 5126:return wl;case 35664:return Tl;case 35665:return El;case 35666:return Dl;case 35674:return Ol;case 35675:return kl;case 35676:return Al;case 5124:case 35670:return jl;case 35667:case 35671:return Ml;case 35668:case 35672:return Nl;case 35669:case 35673:return Pl;case 5125:return Fl;case 36294:return Il;case 36295:return Ll;case 36296:return Rl;case 35678:case 36198:case 36298:case 36306:case 35682:return zl;case 35679:case 36299:case 36307:return Bl;case 35680:case 36300:case 36308:case 36293:return Vl;case 36289:case 36303:case 36311:case 36292:return Hl}}var Wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cl(t.type)}},Gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ul(t.type)}},Kl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ql=/(\w+)(\])?(\[|\.)?/g;function Jl(e,t){e.seq.push(t),e.map[t.id]=t}function Yl(e,t,n){let r=e.name,i=r.length;for(ql.lastIndex=0;;){let a=ql.exec(r),o=ql.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Jl(n,l===void 0?new Wl(s,e,t):new Gl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Kl(s),Jl(n,e)),n=e}}}var Xl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Yl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Zl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ql=37297,$l=0;function eu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var tu=new W;function nu(e){Lt._getMatrix(tu,Lt.workingColorSpace,e);let t=`mat3( ${tu.elements.map(e=>e.toFixed(4))} )`;switch(Lt.getTransfer(e)){case Ve:return[t,`LinearTransferOETF`];case He:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ru(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+eu(e.getShaderSource(t),r)}return i}function iu(e,t){let n=nu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var au={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ou(e,t){let n=au[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var su=new U;function cu(){return Lt.getLuminanceCoefficients(su),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${su.x.toFixed(4)}, ${su.y.toFixed(4)}, ${su.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function lu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(fu).join(`
`)}function uu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function du(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function fu(e){return e!==``}function pu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hu=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(e){return e.replace(hu,_u)}function _u(e,t){let n=oc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return gu(n)}var vu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(e){return e.replace(vu,bu)}function bu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function xu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Su={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Cu(e){return Su[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var wu={302:`ENVMAP_MODE_REFRACTION`};function Tu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:wu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Eu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Du(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Eu[e.combine]||`ENVMAP_BLENDING_NONE`}function Ou(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Cu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Tu(n),d=Du(n),f=lu(n),p=uu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fu).join(`
`),g.length>0&&(g+=`
`)):(h=[xu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(fu).join(`
`),g=[xu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:oc.tonemapping_pars_fragment,n.toneMapping===0?``:ou(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,oc.colorspace_pars_fragment,iu(`linearToOutputTexel`,n.outputColorSpace),cu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(fu).join(`
`)),o=gu(o),o=pu(o,n),o=mu(o,n),s=gu(s),s=pu(s,n),s=mu(s,n),o=yu(o),s=yu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Zl(i,i.VERTEX_SHADER,v),x=Zl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ru(i,b,`vertex`),n=ru(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Xl(i,m),w=du(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Ql)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=$l++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ku=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ju(e),t.set(e,n)),n}},ju=class{constructor(e){this.id=ku++,this.code=e,this.usedTimes=0}};function Mu(e){return e===1030||e===37490||e===36285}function Nu(e,t,n,r,i,a){let o=new un,s=new Au,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=sc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=ve&&!!i.transmissionMap,Me=ve&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,F=i.alphaTest>0,Fe=!!i.alphaHash,Ie=!!i.extensions,Le=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=e.toneMapping);let I=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Lt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?I.length-1:null,envMapSize:re?I[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Mu(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:ve,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:F,alphaHash:Fe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:Ae&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:Me&&p(i.thicknessMap.channel),alphaMapUv:Pe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Pe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&Lt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=sc[t];n=Wo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Ou(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Pu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Fu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Iu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Lu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Fu),r.length>1&&r.sort(t||Iu),i.length>1&&i.sort(t||Iu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Ru(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Lu,e.set(t,[i])):n>=r.length?(i=new Lu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function zu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new q};break;case`SpotLight`:n={position:new U,direction:new U,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function Bu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Vu=0;function Hu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Uu(e){let t=new zu,n=Bu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new G,o=new G;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Hu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Vu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Wu(e){let t=new Uu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Gu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Wu(e),t.set(n,[a])):r>=i.length?(a=new Wu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ku=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qu=`uniform sampler2D shadow_pass;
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
}`,Ju=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Yu=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Xu=new G,Zu=new U,Qu=new U;function $u(e,t,n){let r=new Ii,a=new H,o=new H,c=new Jt,l=new Zo,u=new Qo,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new qo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:Ku,fragmentShader:qu}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new Or;y.setAttribute(`position`,new mr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Y(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Xt(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ia(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new gc(a.x),p.map.depthTexture=new aa(a.x,h)):(p.map=new Xt(a.x,a.y),p.map.depthTexture=new ia(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Zu.setFromMatrixPosition(d.matrixWorld),e.position.copy(Zu),Qu.copy(e.position),Qu.add(Ju[t]),e.up.copy(Yu[t]),e.lookAt(Qu),e.updateMatrixWorld(),n.makeTranslation(-Zu.x,-Zu.y,-Zu.z),Xu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Xu,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Xt(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ed(e,t){function n(){let t=!1,n=new Jt,r=null,i=new Jt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,M=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),j=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ne)[1]),j=M>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Jt().fromArray(ie),se=new Jt().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),P(e.CULL_FACE),ge(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(j&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+te-1),N!==t&&(e.activeTexture(t),N=t)}function we(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+te-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function F(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function I(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function L(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:F,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:Re,uniformBlockBinding:L,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Le,viewport:I,reset:ze}}function td(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Ye(`canvas`)}function O(e,t,n){let r=1,i=je(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function te(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&(s=u.get(`EXT_texture_norm16`),s||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?Ve:Lt.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function j(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function le(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ae(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let P=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(t,n){let r=f.get(t);if(t.isVideoTexture&&ke(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function fe(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?xe(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let pe={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},me={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},he={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ge(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,pe[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,pe[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,pe[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,me[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,me[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,he[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function _e(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),ne(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=ue(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ce(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=ve(r.start,n.width,4),c=ve(t.start,n.width,4);r.start<=i+1&&s===c&&ve(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function be(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=_e(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Lt.getPrimaries(Lt.workingColorSpace),r=n.colorSpace===``?null:Lt.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=O(n.image,!1,p.maxTextureSize);t=Ae(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=te(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);ge(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=M(n,t);if(n.isDepthTexture)u=j(n.format===D,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&ye(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=nc(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=nc(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=je(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=je(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function xe(t,n,r){if(n.image.length!==6)return;let i=_e(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=Lt.getPrimaries(Lt.workingColorSpace),s=n.colorSpace===``?null:Lt.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=Ae(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=te(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=M(n,h);ge(e.TEXTURE_CUBE_MAP,n);let C;if(n.isDepthTexture){if(v=j(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=je(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Se(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=te(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),Oe(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,De(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=j(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Oe(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=te(a.internalFormat,o,s,a.normalized,a.colorSpace);Oe(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function we(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?fe(n.depthTexture,0):de(n.depthTexture,0);let s=a.__webglTexture,c=De(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Oe(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)Oe(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)we(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?we(n.__webglFramebuffer[0],t,0):we(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),Ce(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),Ce(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let Ee=[];function De(e){return Math.min(p.maxSamples,e.samples)}function Oe(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function ke(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ae(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Lt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function je(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=P;return e>=p.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=de,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?be(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?be(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=fe,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&Se(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Te(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,ie),ne(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Oe(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=te(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=De(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),Ce(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),ge(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)Se(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else Se(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),ge(s,i),Se(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),ge(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)Se(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else Se(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&Te(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Oe(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Ee.length=0,Ee.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ee.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ee))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Oe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function nd(e,t){function n(n,r=``){let i,a=Lt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var rd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,id=`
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

}`,ad=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new oa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qo({vertexShader:rd,fragmentShader:id,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Y(new Mo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},od=class extends rt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new ad,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new H,k=null,A=null,ee=new Ms;ee.viewport=new Jt;let te=new Ms;te.viewport=new Jt;let j=[ee,te],M=new Vs,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getHandSpace()};function re(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Xt(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new ia(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Xt(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=ee.near=t,M.far=te.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=st*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null;function le(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new Ms,o.layers.enable(n),o.viewport=new Jt,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new oa,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let P=new ic;P.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},sd=new G,cd=new W;cd.set(-1,0,0,0,1,0,0,0,1);function ld(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Uo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(sd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(cd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function ud(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var dd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fd=null;function pd(){return fd===null&&(fd=new Ci(dd,16,16,A,_),fd.name=`DFG_LUT`,fd.minFilter=s,fd.magFilter=s,fd.wrapS=n,fd.wrapT=n,fd.generateMipmaps=!1,fd.needsUpdate=!0),fd}var md=class{constructor(e={}){let{canvas:t=Xe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([te,ee,k]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,A=null,j=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=ze;let ce=0,le=0,P=null,ue=-1,de=null,fe=new Jt,pe=new Jt,me=null,he=new q(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new Jt(0,0,_e,ve),Ce=new Jt(0,0,_e,ve),we=!1,Te=new Ii,Ee=new Ri,De=!1,Oe=!1,ke=new G,Ae=new U,je=new Jt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return P===null?ye:1}let F=n;function Fe(e,n){return t.getContext(e,n)}let Ie,Le,I,Re,L,Be,Ve,He,Ue,We,Ge,qe,Je,Ye,Ze,$e,et,nt,rt,it,at,ot,st;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,lt,!1),t.addEventListener(`webglcontextrestored`,ut,!1),t.addEventListener(`webglcontextcreationerror`,dt,!1),F===null){let t=`webgl2`;if(F=Fe(t,e),F===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ct()}catch(e){throw t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),z(`WebGLRenderer: `+e.message),e}function ct(){Ie=new Pc(F),Ie.init(),at=new nd(F,Ie),Le=new mc(F,Ie,e,at),I=new ed(F,Ie),Le.reversedDepthBuffer&&m&&I.buffers.depth.setReversed(!0),ae=F.createFramebuffer(),oe=F.createFramebuffer(),se=F.createFramebuffer(),Re=new Lc(F),L=new Pu,Be=new td(F,Ie,I,L,Le,at,Re),Ve=new Nc(N),He=new ac(F),ot=new fc(F,He),Ue=new Fc(F,He,Re,ot),We=new zc(F,Ue,He,ot,Re),nt=new Rc(F,Le,Be),Ze=new hc(L),Ge=new Nu(N,Ve,Ie,Le,ot,Ze),qe=new ld(N,L),Je=new Ru,Ye=new Gu(Ie),et=new dc(N,Ve,I,We,x,s),$e=new $u(N,We,Le),st=new ud(F,Re,Le,I),rt=new pc(F,Ie,Re),it=new Ic(F,Ie,Re),Re.programs=Ge.programs,N.capabilities=Le,N.extensions=Ie,N.properties=L,N.renderLists=Je,N.shadowMap=$e,N.state=I,N.info=Re}S!==1009&&(ne=new Vc(S,t.width,t.height,o,r,i));let B=new od(N,F);this.xr=B,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){B.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=C.has(t)}if(e){let e=P.texture.type,t=w.has(e),n=et.getClearColor(),r=et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferuiv(F.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferiv(F.COLOR,0,E))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),et.dispose(),Je.dispose(),Ye.dispose(),Be.dispose(),L.dispose(),Ve.dispose(),We.dispose(),Ue.dispose(),ot.dispose(),st.dispose(),Ge.dispose(),B.dispose(),B.removeEventListener(`sessionstart`,vt),B.removeEventListener(`sessionend`,yt),bt.stop()};function lt(e){e.preventDefault(),Qe(`WebGLRenderer: Context Lost.`),re=!0}function ut(){Qe(`WebGLRenderer: Context Restored.`),re=!1;let e=Re.autoReset,t=$e.enabled,n=$e.autoUpdate,r=$e.needsUpdate,i=$e.type;ct(),Re.autoReset=e,$e.enabled=t,$e.autoUpdate=n,$e.needsUpdate=r,$e.type=i}function dt(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ft(e){let t=e.target;t.removeEventListener(`dispose`,ft),pt(t)}function pt(e){mt(e),L.remove(e)}function mt(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Ge.releaseProgram(e)}),e.isShaderMaterial&&Ge.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=H(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ue.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ot.setup(i,r,s,n,c);let h,g=rt;if(c!==null&&(h=He.get(c),g=it,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?He.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ht(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),De===!0&&Ze.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Dt(e,t,r),e.side=0,e.needsUpdate=!0,Dt(e,t,r),e.side=2):Dt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),A=Ye.get(n),A.init(t),M.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),ie!==null&&ie.updateLights(A.state.lightsArray),Oe=this.localClippingEnabled,De=Ze.init(this.clippingPlanes,Oe),De===!0&&Ze.setGlobalState(this.clippingPlanes,t),ie!==null&&$e.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ht(o,n,t,e),r.add(o)}else ht(i,n,t,e),r.add(i)}}),A=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gt=null;function _t(e){gt&&gt(e)}function vt(){bt.stop()}function yt(){bt.start()}let bt=new ic;bt.setAnimationLoop(_t),typeof self<`u`&&bt.setContext(self),this.setAnimationLoop=function(e){gt=e,B.setAnimationLoop(e),e===null?bt.stop():bt.start()},B.addEventListener(`sessionstart`,vt),B.addEventListener(`sessionend`,yt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=B.enabled===!0&&B.isPresenting===!0,r=ne!==null&&(P===null||n)&&ne.begin(N,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(B.cameraAutoUpdate===!0&&B.updateCamera(t),t=B.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,P),A=Ye.get(e,M.length),A.init(t),A.state.textureUnits=Be.getTextureUnits(),M.push(A),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,Ke,t.reversedDepth),Oe=this.localClippingEnabled,De=Ze.init(this.clippingPlanes,Oe),O=Je.get(e,j.length),O.init(),j.push(O),this.info.render.frame++,B.enabled===!0&&B.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&xt(e,t,-1/0,N.sortObjects)}xt(e,t,0,N.sortObjects),O.finish(),ie!==null&&ie.updateLights(A.state.lightsArray),N.sortObjects===!0&&O.sort(be,xe),Ne=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,Ne&&et.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&Ze.beginShadows();let i=A.state.shadowsArray;if($e.render(i,e,t),De===!0&&Ze.endShadows(),(r&&ne.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Ct(n,r,e,i[t]);Ne&&et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];St(O,e,n,n.viewport)}}else r.length>0&&Ct(n,r,e,t),Ne&&et.render(e),St(O,e,t)}P!==null&&le===0&&(Be.updateMultisampleRenderTarget(P),Be.updateRenderTargetMipmap(P)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),ot.resetDefaultState(),ue=-1,de=null,M.pop(),M.length>0?(A=M[M.length-1],Be.setTextureUnits(A.state.textureUnits),De===!0&&Ze.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,j.pop(),O=j.length>0?j[j.length-1]:null,ie!==null&&ie.renderEnd()};function xt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=We.update(e),a=e.material;a.visible&&O.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=We.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,je.z,s,t)}}else a.visible&&O.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xt(i[e],t,n,r)}function St(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),De===!0&&Ze.setGlobalState(N.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&wt(i,t,n),a.length>0&&wt(a,t,n),o.length>0&&wt(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Ct(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new Xt(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,Le.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Lt.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(he),ge=N.getClearAlpha(),ge<1&&N.setClearColor(0xffffff,.5),N.clear(),Ne&&et.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),De===!0&&Ze.setGlobalState(N.clippingPlanes,r),wt(e,n,r),Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,d),N.setClearColor(he,ge),p!==void 0&&(r.viewport=p),N.toneMapping=f}function wt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tt(o,t,n,s,l,c)}}function Tt(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Et(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Dt(e,t,n){t.isScene!==!0&&(t=Me);let r=L.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=Ge.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=Ge.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ft),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return V(e,s),d}else s.uniforms=Ge.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=Ge.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ze.uniform),V(e,s),r.needsLights=jt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Et(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ot(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Dt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function kt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Xl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function V(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function H(e,t,n,r,i){t.isScene!==!0&&(t=Me),Be.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?N.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Lt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=A.state.lights;if(De===!0&&(Oe===!0||e!==de)){let t=e===de&&r.id===ue;Ze.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ze.numPlanes||v.numIntersection!==Ze.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Et(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Ot(r,t,i,s,h):Dt(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(I.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(F,`projectionMatrix`,e.projectionMatrix),E.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(F,Ae.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&E.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(F,`sunShadowMap`,y.state.sunShadowMap,Be),y.state.directionalShadowMap.length>0&&E.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,Be),y.state.spotShadowMap.length>0&&E.setValue(F,`spotShadowMap`,y.state.spotShadowMap,Be),y.state.pointShadowMap.length>0&&E.setValue(F,`pointShadowMap`,y.state.pointShadowMap,Be)),i.isSkinnedMesh){E.setOptional(F,i,`bindMatrix`),E.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(F,`boneTexture`,e.boneTexture,Be))}i.isBatchedMesh&&(E.setOptional(F,i,`batchingTexture`),E.setValue(F,`batchingTexture`,i._matricesTexture,Be),E.setOptional(F,i,`batchingIdTexture`),E.setValue(F,`batchingIdTexture`,i._indirectTexture,Be),E.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(F,`batchingColorTexture`,i._colorsTexture,Be));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&nt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=pd()),w){if(E.setValue(F,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&At(O,T),a&&r.fog===!0&&qe.refreshFogUniforms(O,a),qe.refreshMaterialUniforms(O,r,ye,ve,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Xl.upload(F,kt(v),O,Be)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Xl.upload(F,kt(v),O,Be),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(F,`center`,i.center),E.setValue(F,`modelViewMatrix`,i.modelViewMatrix),E.setValue(F,`normalMatrix`,i.normalMatrix),E.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];st.update(n,S),st.bind(n,S)}}return S}function At(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function jt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)Be.setupRenderTarget(e);else if(o.__hasExternalTextures)Be.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Be.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Be.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ae),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Mt(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Mt(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,at.convert(c),at.convert(l),a)}finally{let e=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=Mt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,at.convert(l),at.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await tt(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Be.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=at.convert(t.format),_=at.convert(t.type),v;t.isData3DTexture?(Be.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Be.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(Be.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,oe),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&Be.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Be.setTextureCube(e,0):e.isData3DTexture?Be.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Be.setTexture2DArray(e,0):Be.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,I.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ke}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}},hd=new class{mode=`boot`;locationId=``;time=0;timeOfDay=11;player={position:new U,velocity:new U,heading:0,speedKmh:0,grounded:!0,mode:`ski`,equipment:`ski`,cameraMode:`third`,impact:0,altitude:0};anchor=null;setMode(t){let n=this.mode;n!==t&&(this.mode=t,e.emit(`mode:changed`,{from:n,to:t}))}},gd={forward:`KeyW`,back:`KeyS`,left:`KeyA`,right:`KeyD`,jump:`Space`,crouch:`ShiftLeft`,camera:`KeyC`,checkpoint:`KeyF`,gotoCheckpoint:`KeyR`,reset:`Backspace`,map:`KeyM`,interact:`KeyE`,toggleSkis:`KeyT`,pause:`Escape`,skip:`Tab`},_d={graphics:{quality:`high`,shadows:!0,viewDistance:1,resolutionScale:1,postFX:!0,fov:70,vegetationDensity:1},controls:{mouseSensitivity:1,invertY:!1,keys:{...gd}},audio:{master:.8,music:.5,sfx:.8},character:{}},vd=`claudes-slopes.settings.v1`;function yd(e,t){if(!t||typeof t!=`object`)return e;let n=Array.isArray(e)?[...e]:{...e};for(let r of Object.keys(t)){let i=e[r];n[r]=i&&typeof i==`object`&&!Array.isArray(i)?yd(i,t[r]):t[r]}return n}var bd=new class{data;constructor(){let e=null;try{e=JSON.parse(localStorage.getItem(vd)||`null`)}catch{}this.data=yd(structuredClone(_d),e)}get graphics(){return this.data.graphics}get controls(){return this.data.controls}set(t,n){let r=t.split(`.`),i=this.data;for(let e=0;e<r.length-1;e++)i=i[r[e]]??={};i[r[r.length-1]]=n,this.save(),e.emit(`settings:changed`,{path:t})}reset(t){t?this.data[t]=structuredClone(_d[t]):this.data=structuredClone(_d),this.save(),e.emit(`settings:changed`,{path:t??`*`})}save(){try{localStorage.setItem(vd,JSON.stringify(this.data))}catch{}}},xd=new class{checkpoints=[];safe=[];lastSafeAt=-1/0;seq=0;setCheckpoint(t,n){let r=this.make(t,n,`checkpoint`);return this.checkpoints.push(r),this.checkpoints.length>20&&this.checkpoints.shift(),e.emit(`checkpoint:set`,r),r}recordSafeSpot(e,t,n=3){hd.time-this.lastSafeAt<n||(this.lastSafeAt=hd.time,this.safe.push(this.make(e,t,`safe`)),this.safe.length>30&&this.safe.shift())}latestCheckpoint(){return[...this.checkpoints].reverse().find(e=>e.locationId===hd.locationId)??null}latestSafeSpot(e=0){let t=this.safe.filter(e=>e.locationId===hd.locationId);return t[t.length-1-e]??null}listCheckpoints(){return this.checkpoints.filter(e=>e.locationId===hd.locationId)}clearForLocation(){this.safe=this.safe.filter(e=>e.locationId!==hd.locationId)}make(e,t,n){return{id:`${n}-${++this.seq}`,position:[e.x,e.y,e.z],heading:t,locationId:hd.locationId,createdAt:hd.time,kind:n}}},Sd=new class{down=new Set;pressed=new Set;released=new Set;downAt=new Map;mouseDX=0;mouseDY=0;wheel=0;mouseButtons=0;enabled=!0;constructor(){addEventListener(`keydown`,e=>{e.target?.tagName!==`INPUT`&&((e.code===`Tab`||e.code===`Space`)&&e.preventDefault(),this.down.has(e.code)||(this.pressed.add(e.code),this.downAt.set(e.code,performance.now())),this.down.add(e.code))}),addEventListener(`keyup`,e=>{this.down.delete(e.code),this.released.add(e.code)}),addEventListener(`blur`,()=>this.down.clear()),addEventListener(`mousemove`,e=>{document.pointerLockElement&&(this.mouseDX+=e.movementX,this.mouseDY+=e.movementY)}),addEventListener(`mousedown`,e=>{this.mouseButtons|=1<<e.button}),addEventListener(`mouseup`,e=>{this.mouseButtons&=~(1<<e.button)}),addEventListener(`wheel`,e=>{this.wheel+=Math.sign(e.deltaY)},{passive:!0})}code(e){return bd.controls.keys[e]??e}held(e){return this.enabled&&this.down.has(this.code(e))}justPressed(e){return this.enabled&&this.pressed.has(this.code(e))}justReleased(e){return this.enabled&&this.released.has(this.code(e))}heldFor(e){let t=this.code(e);return this.down.has(t)?(performance.now()-(this.downAt.get(t)??0))/1e3:0}endFrame(){this.pressed.clear(),this.released.clear(),this.mouseDX=0,this.mouseDY=0,this.wheel=0}},Cd=class{renderer;scene=new Fn;camera;container;pipeline=null;timeScale=1;systems=[];last=0;running=!1;fps=60;dynamicScale=1;perfTimer=0;constructor(t){this.container=t,this.renderer=new md({antialias:!0,powerPreference:`high-performance`,logarithmicDepthBuffer:!1}),this.renderer.outputColorSpace=ze,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=.34,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,t.appendChild(this.renderer.domElement),this.camera=new Ms(bd.graphics.fov,1,.05,6e4),this.scene.add(this.camera),addEventListener(`resize`,()=>this.resize()),e.on(`settings:changed`,()=>this.resize()),this.resize()}addSystem(e){return this.systems.push(e),this.systems.sort((e,t)=>e.order-t.order),()=>{this.systems=this.systems.filter(t=>t!==e)}}getSystem(e){return this.systems.find(t=>t.name===e)}resize(){let e=this.container.clientWidth||innerWidth,t=this.container.clientHeight||innerHeight,n=Math.min(devicePixelRatio,2)*bd.graphics.resolutionScale*this.dynamicScale;this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.fov=bd.graphics.fov,this.camera.updateProjectionMatrix(),this.pipeline?.setSize(e,t)}start(){if(this.running)return;this.running=!0,this.last=performance.now();let e=t=>{if(!this.running)return;requestAnimationFrame(e);let n=Math.min((t-this.last)/1e3,.1);if(this.last=t,this.fps+=(1/Math.max(n,1e-4)-this.fps)*.05,this.perfTimer+=n,this.perfTimer>2.5&&hd.mode===`playing`){this.perfTimer=0;let e=this.fps<45?Math.max(.6,this.dynamicScale-.1):this.fps>58?Math.min(1,this.dynamicScale+.05):this.dynamicScale;Math.abs(e-this.dynamicScale)>.001&&(this.dynamicScale=e,this.resize())}let r=n*this.timeScale;hd.time+=r;for(let e of this.systems)try{e.update(r,hd.time)}catch(t){console.error(`[engine] system ${e.name} failed`,t)}this.pipeline?this.pipeline.render(r):this.renderer.render(this.scene,this.camera),Sd.endFrame()};requestAnimationFrame(e)}stop(){this.running=!1}},wd=110574;function Td(e){return 111320*Math.cos(e*Math.PI/180)}function Ed(e,t,n,r){return[(t-r)*Td(n),-(e-n)*wd]}function Dd(e){return{...e,heightmap:e.heightmap??`terrain/${e.id}.bin`,spawns:e.spawns.map(({lat:t,lon:n,...r})=>{let[i,a]=Ed(t,n,e.lat,e.lon);return{...r,x:i,z:a,fastTravel:r.fastTravel??!0}}),runs:[],lifts:[],lodges:[]}}var Od=[Dd({id:`whistler`,name:`Whistler Blackcomb`,region:`British Columbia`,country:`Canada`,resort:!0,blurb:`Two giant mountains, 200+ marked runs, glaciers and endless tree skiing above the village.`,lat:50.088,lon:-122.91,size:12e3,treeLine:1800,snowLine:600,spawns:[{id:`roundhouse`,name:`Roundhouse Lodge`,lat:50.0675,lon:-122.9468,kind:`lodge`},{id:`whistler-peak`,name:`Whistler Peak`,lat:50.0597,lon:-122.9553,kind:`peak`},{id:`blackcomb-peak`,name:`7th Heaven (Horstman Hut)`,lat:50.0826,lon:-122.8695,kind:`peak`},{id:`blackcomb-glacier`,name:`Blackcomb Glacier`,lat:50.07,lon:-122.8565,kind:`viewpoint`},{id:`rendezvous`,name:`Rendezvous Lodge`,lat:50.0856,lon:-122.897,kind:`lodge`},{id:`glacier-creek`,name:`Glacier Creek`,lat:50.0762,lon:-122.8868,kind:`lift`},{id:`crystal`,name:`Crystal Ridge`,lat:50.0945,lon:-122.884,kind:`lift`},{id:`symphony`,name:`Symphony Bowl`,lat:50.0562,lon:-122.93,kind:`lift`},{id:`creekside`,name:`Whistler Creekside`,lat:50.0953,lon:-122.9872,kind:`base`},{id:`village`,name:`Whistler Village`,lat:50.1152,lon:-122.9548,kind:`base`}]})];function kd(e){return Od.find(t=>t.id===e)}function Ad(e,t,n=0){let r=e*374761393+t*668265263+n*0x7fffffff|0;return r=Math.imul(r^r>>>13,0x4bf19f61),r^=r>>>16,(r>>>0)/0xffffffff}function jd(e){return e*e*e*(e*(e*6-15)+10)}function Md(e,t,n=0){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=(e,t,r,i)=>{let a=Ad(e,t,n)*Math.PI*2;return Math.cos(a)*r+Math.sin(a)*i},c=jd(a),l=jd(o),u=s(r,i,a,o),d=s(r+1,i,a-1,o),f=s(r,i+1,a,o-1),p=s(r+1,i+1,a-1,o-1);return(u+c*(d-u)+l*(f-u)+c*l*(u-d-f+p))*1.4142}function Nd(e,t,n=5,r=0,i=2,a=.5){let o=1,s=1,c=0,l=0;for(let u=0;u<n;u++)c+=o*Md(e*s,t*s,r+u*17),l+=o,o*=a,s*=i;return c/l}function Pd(e,t,n=5,r=0){let i=1,a=1,o=0,s=0;for(let c=0;c<n;c++)o+=i*(1-Math.abs(Md(e*a,t*a,r+c*31))),s+=i,i*=.5,a*=2;return o/s}function Fd(e){return()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Id=class{size;res;data;minHeight;maxHeight;half;cell;runs=[];runGrid=new Map;runCell=64;snowLine;detail=1;pads=[];quiet=new Map;quietCell=64;featCache=new Map;treeLine;constructor(e,t,n,r){this.size=e,this.res=t,this.data=n,this.half=e/2,this.cell=e/(t-1);let i=1/0,a=-1/0;for(let e=0;e<n.length;e++){let t=n[e];t<i&&(i=t),t>a&&(a=t)}this.minHeight=i,this.maxHeight=a,this.snowLine=r.snowLine,this.treeLine=r.treeLine,this.setRuns(r.runs)}baseHeight(e,t){let n=this.res,r=(e+this.half)/this.cell,i=(t+this.half)/this.cell;r=Math.min(Math.max(r,0),n-1.0001),i=Math.min(Math.max(i,0),n-1.0001);let a=r|0,o=i|0,s=r-a,c=i-o,l=this.data,u=o*n+a,d=l[u],f=l[u+1],p=l[u+n],m=l[u+n+1];return d+(f-d)*s+(p-d)*c+(d-f-p+m)*s*c}addPads(e){let t=this.res,n=this.cell;for(let r of e){let e=Math.hypot(r.dirX,r.dirZ)||1,i={...r,y:r.y??this.baseHeight(r.x,r.z),ux:r.dirX/e,uz:r.dirZ/e,r2:(Math.hypot(r.halfLength,r.halfWidth)+r.blend)**2},a=Math.sqrt(i.r2),o=Math.max(0,Math.floor((r.x-a+this.half)/n)),s=Math.min(t-1,Math.ceil((r.x+a+this.half)/n)),c=Math.max(0,Math.floor((r.z-a+this.half)/n)),l=Math.min(t-1,Math.ceil((r.z+a+this.half)/n));for(let e=c;e<=l;e++)for(let r=o;r<=s;r++){let a=Ud(i,r*n-this.half,e*n-this.half);a>0&&(this.data[e*t+r]+=(i.y-this.data[e*t+r])*a)}this.pads.push(i)}}heightAt(e,t){return this.padded(e,t,this.rawHeightAt(e,t)+this.featuresAt(e,t))}smoothHeightAt(e,t){return this.padded(e,t,this.rawHeightAt(e,t))}padded(e,t,n){for(let r=0;r<this.pads.length;r++){let i=this.pads[r],a=e-i.x,o=t-i.z;if(a*a+o*o>i.r2)continue;let s=Ud(i,e,t);s>0&&(n+=(i.y-n)*s)}return n}rawHeightAt(e,t){let n=this.baseHeight(e,t);if(this.detail>0){let r=this.groomFactor(e,t),i=(1-.8*r)*this.detail;n+=(Nd(e*.012,t*.012,2,7)*2.2+Md(e*.04,t*.04,3)*.4)*i;let a=this.coarseSlope(e,t);if(a>.6){let i=Math.min(1,(a-.6)/.6)*(1-r),o=Pd(e*.03,t*.03,2,5);n+=(o*o-.4)*5*i}}return n}addQuietZone(e,t,n,r,i){let a=this.quietCell,o={ax:e,az:t,bx:n,bz:r,r:i},s=Math.floor((Math.min(e,n)-i)/a),c=Math.floor((Math.max(e,n)+i)/a),l=Math.floor((Math.min(t,r)-i)/a),u=Math.floor((Math.max(t,r)+i)/a);for(let e=l;e<=u;e++)for(let t=s;t<=c;t++){let n=zd(t,e),r=this.quiet.get(n);r||this.quiet.set(n,r=[]),r.push(o)}this.featCache.clear()}quietness(e,t){let n=this.quiet.get(zd(Math.floor(e/this.quietCell),Math.floor(t/this.quietCell)));if(!n)return 0;let r=0;for(let i of n){let n=Bd(e,t,i.ax,i.az,i.bx,i.bz)-i.r;n<15&&(r=Math.max(r,n<=0?1:1-n/15))}return r}featuresAt(e,t){if(this.detail<=0)return 0;let n=Rd,r=(e+this.half)/n,i=(t+this.half)/n,a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=this.featureNode(a,o);if(s<1e-6&&c<1e-6)return l;let u=this.featureNode(a+1,o),d=this.featureNode(a,o+1),f=this.featureNode(a+1,o+1);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}featureNode(e,t){let n=e*65536+t,r=this.featCache.get(n);if(r!==void 0)return r;this.featCache.size>4e5&&this.featCache.clear();let i=this.computeFeature(e*Rd-this.half,t*Rd-this.half);return this.featCache.set(n,i),i}computeFeature(e,t){let n=this.quietness(e,t);if(n>=1)return 0;let r=this.runInfo(e,t),i=r?r.d:9,a=r&&r.run.groomed!==!1?1-V.smoothstep(i,.6,1):0,o=V.smoothstep(i,1,1.5),s=this.coarseSlope(e,t),c=0;c+=Md(e*.022,t*.022,41)*.8*(1-.5*a),c+=Md(e*.085,t*.085,43)*.32*(1-.85*a);let l=V.smoothstep(Md(e*.005,t*.005,47),.05,.35)*o;if(r){let e=r.run,t=1-o;e.groomed===!1?l=Math.max(l,.95*t):(e.difficulty===`black`||e.difficulty===`double-black`)&&(l=Math.max(l,.85*V.smoothstep(i,.55,.85)*t))}if(l*=(1-a)*V.smoothstep(s,.2,.34)*(1-V.smoothstep(s,.95,1.2)),l>.01){let n=e+Md(e*.06,t*.06,49)*2.2,r=t+Md(e*.06,t*.06,50)*2.2,i=.83,a=.56,o=(n*i-r*a)*.85,s=(n*a+r*i)*.95+o*.15,u=(.5+.5*Math.sin(o))*(.5+.5*Math.sin(s)),d=.75+.5*(Md(Math.floor(o/6.283)*1.7,Math.floor(s/6.283)*1.3,51)*.5+.5);c+=(u-.25)*1.6*l*d}let u=o*V.smoothstep(Md(e*.004,t*.004,53),.1,.4)*V.smoothstep(s,.25,.4)*(1-V.smoothstep(s,.8,1));if(u>.01){let n=(Md(e*.011,t*.011,59)*.5+.5)*7,r=n-Math.floor(n);c+=(V.smoothstep(r,.84,1)-r+.42)*1.3*u}return c*(1-n)}iceAt(e,t){let n=this.coarseSlope(e,t),r=this.nearestRun(e,t),i=0;if(r&&r.run.groomed!==!1)i=V.smoothstep(Md(e*.016,t*.016,61),.3,.5)*V.smoothstep(n,.22,.38);else if(!r){let r=this.baseHeight(e,t);i=V.smoothstep(Md(e*.009,t*.009,67),.35,.55)*V.smoothstep(n,.3,.5)*V.smoothstep(r,this.treeLine-100,this.treeLine+150);let a=V.smoothstep(this.terrainSlopeAt(e,t),34,40)*V.smoothstep(r,this.snowLine+500,this.snowLine+700);i=Math.max(i,a)}return i*(1-this.quietness(e,t))}normalAt(e,t,n=new U){let r=this.heightAt(e-1,t),i=this.heightAt(e+1,t),a=this.heightAt(e,t-1),o=this.heightAt(e,t+1);return n.set(r-i,2,a-o).normalize()}slopeAt(e,t){let n=this.normalAt(e,t,Ld);return V.radToDeg(Math.acos(Math.min(1,n.y)))}coarseSlope(e,t){let n=this.res,r=this.cell,i=Math.min(Math.max((e+this.half)/r,1),n-3),a=Math.min(Math.max((t+this.half)/r,1),n-3),o=i|0,s=a|0,c=i-o,l=a-s,u=this.data,d=(e,t)=>{let i=t*n+e,a=u[i+1]-u[i-1],o=u[i+n]-u[i-n];return Math.sqrt(a*a+o*o)/(2*r)},f=d(o,s),p=d(o+1,s),m=d(o,s+1),h=d(o+1,s+1);return f+(p-f)*c+(m-f)*l+(f-p-m+h)*c*l}terrainSlopeAt(e,t){let n=this.baseHeight(e+8,t)-this.baseHeight(e-8,t),r=this.baseHeight(e,t+8)-this.baseHeight(e,t-8);return V.radToDeg(Math.atan(Math.hypot(n,r)/16))}surfaceAt(e,t){let n=this.runAt(e,t);return n?this.iceAt(e,t)>.5?`ice`:n.groomed===!1?`packed`:`groomed`:this.terrainSlopeAt(e,t)>48?`rock`:this.iceAt(e,t)>.5?`ice`:`powder`}difficultyAt(e,t){let n=this.runAt(e,t);return n?n.difficulty:Vd(this.terrainSlopeAt(e,t))}inBounds(e,t,n=0){let r=this.half-n;return e>-r&&e<r&&t>-r&&t<r}raycast(e,t,n=5e3){let r=2,i=0,a=e.y-this.heightAt(e.x,e.z);if(a<0)return 0;for(;i<n;){let n=i+r,o=e.y+t.y*n,s=e.x+t.x*n,c=e.z+t.z*n,l=o-this.heightAt(s,c);if(l<0){let r=i,a=n;for(let n=0;n<12;n++){let n=(r+a)/2;e.y+t.y*n-this.heightAt(e.x+t.x*n,e.z+t.z*n)<0?a=n:r=n}return(r+a)/2}a=l,i=n,r=Math.min(50,Math.max(1,l*.5))}return null}setRuns(e){this.runs=e,this.runGrid.clear();for(let t of e)for(let e=0;e<t.path.length-1;e++){let[n,r]=t.path[e],[i,a]=t.path[e+1],o=t.width*1.6,s=Math.floor((Math.min(n,i)-o)/this.runCell),c=Math.floor((Math.max(n,i)+o)/this.runCell),l=Math.floor((Math.min(r,a)-o)/this.runCell),u=Math.floor((Math.max(r,a)+o)/this.runCell);for(let n=l;n<=u;n++)for(let r=s;r<=c;r++){let i=zd(r,n),a=this.runGrid.get(i);a||this.runGrid.set(i,a=[]),a.push({run:t,i:e})}}}nearestRun(e,t){let n=this.runGrid.get(zd(Math.floor(e/this.runCell),Math.floor(t/this.runCell)));if(!n)return null;let r=null,i=1/0;for(let{run:a,i:o}of n){let[n,s]=a.path[o],[c,l]=a.path[o+1],u=Bd(e,t,n,s,c,l);u<a.width&&u/a.width<i&&(i=u/a.width,r=a)}return r?{run:r,d:i}:null}runInfo(e,t){let n=this.runGrid.get(zd(Math.floor(e/this.runCell),Math.floor(t/this.runCell)));if(!n)return null;let r=null,i=1/0;for(let{run:a,i:o}of n){let[n,s]=a.path[o],[c,l]=a.path[o+1],u=Bd(e,t,n,s,c,l)/a.width;u<1.5&&u<i&&(i=u,r=a)}return r?{run:r,d:i}:null}runAt(e,t){return this.nearestRun(e,t)?.run??null}groomFactor(e,t){let n=this.nearestRun(e,t);return!n||n.run.groomed===!1?0:1-V.smoothstep(n.d,.6,1)}get allRuns(){return this.runs}},Ld=new U,Rd=2,zd=(e,t)=>(e+32768)*65536+(t+32768);function Bd(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s||1,l=((e-n)*o+(t-r)*s)/c;l=Math.max(0,Math.min(1,l));let u=n+o*l-e,d=r+s*l-t;return Math.sqrt(u*u+d*d)}function Vd(e){return e<14?`green`:e<24?`blue`:e<34?`black`:`double-black`}function Hd(e,t){let n=e.procedural??{seed:1,base:1e3,amplitude:1200,peaks:[]},r=new Float32Array(t*t),i=e.size/2,a=e.size/(t-1);for(let e=0;e<t;e++)for(let o=0;o<t;o++){let s=-i+o*a,c=-i+e*a,l=n.base+Pd(s/3e3,c/3e3,6,n.seed)*n.amplitude*.6+Nd(s/6e3,c/6e3,4,n.seed+9)*n.amplitude*.4;for(let[e,t,r]of n.peaks){let n=Math.hypot(s-e,c-t);l+=r*Math.exp(-(n*n)/648e4)}r[e*t+o]=l}return r}function Ud(e,t,n){let r=t-e.x,i=n-e.z,a=Math.abs(r*e.ux+i*e.uz)-e.halfLength,o=Math.abs(-r*e.uz+i*e.ux)-e.halfWidth,s=Math.hypot(Math.max(0,a),Math.max(0,o));if(s>=e.blend)return 0;let c=1-s/e.blend;return c*c*(3-2*c)}var Wd=`
float tHash(vec2 p){ p = mod(p, 512.0); p = fract(p*vec2(0.1031,0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float tNoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(tHash(i), tHash(i+vec2(1,0)), u.x), mix(tHash(i+vec2(0,1)), tHash(i+vec2(1,1)), u.x), u.y);
}
float tFbm(vec2 p){ float s=0., a=.5; for(int i=0;i<4;i++){ s+=a*tNoise(p); p*=2.03; a*=.5;} return s; }
`;function Gd(){let e={uSnowLine:{value:0},uTreeLine:{value:2e3},uTime:{value:0},uSunDir:{value:new U(0,1,0)},uDetail:{value:1},uNormalTex:{value:null},uTerrainSize:{value:1e4}},t=new Yo({color:0xffffff,roughness:.8,metalness:0});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aGroom;
attribute float aForest;
attribute float aIce;
varying float vIce;
varying vec3 vWPos;
varying vec3 vWNormal;
varying float vGroom;
varying float vForest;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vWNormal = normalize(mat3(modelMatrix) * objectNormal);
vGroom = aGroom;
vForest = aForest;
vIce = aIce;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uSnowLine;
uniform float uTreeLine;
uniform float uTime;
uniform vec3 uSunDir;
uniform float uDetail;
uniform sampler2D uNormalTex;
uniform float uTerrainSize;
varying vec3 vWPos;
varying vec3 vWNormal;
varying float vGroom;
varying float vForest;
varying float vIce;
${Wd}
float tRock; float tIce; float tSparkle;
// Full-resolution DEM normal (sharp ridges at any LOD), blended in with distance.
vec3 terrainNormal(){
  vec2 uv = (vWPos.xz + uTerrainSize * 0.5) / uTerrainSize;
  vec3 tn = normalize(texture2D(uNormalTex, uv).xyz * 2.0 - 1.0);
  float d = length(vWPos - cameraPosition);
  float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
  return normalize(mix(normalize(vWNormal), tn, smoothstep(120.0, 500.0, d) * inside));
}`).replace(`#include <color_fragment>`,`#include <color_fragment>
{
  vec3 n = terrainNormal();
  float slope = 1.0 - n.y;                  // 0 flat .. 1 vertical
  vec2 wp = vWPos.xz;
  float dist = length(vWPos - cameraPosition);
  // Only broad, soft variation: no small-scale mottling, so the snow reads as
  // clean painted shapes instead of a noisy photo texture.
  float big = tFbm(wp * 0.0025);
  float soft = tNoise(wp * 0.012);
  // Rock shows on steep faces (snow can't stick past ~45 deg) and below the snow line.
  float rockSlope = smoothstep(0.15 + big * 0.06, 0.22 + big * 0.06, slope + (soft - 0.5) * 0.04);
  float belowSnow = 1.0 - smoothstep(uSnowLine - 150.0, uSnowLine + 150.0, vWPos.y + (big - 0.5) * 300.0);
  tRock = clamp(max(rockSlope, belowSnow * 0.85) * (1.0 - vGroom), 0.0, 1.0);
  // A hint of glacier blue on steep high faces.
  tIce = smoothstep(0.18, 0.3, slope) * smoothstep(uSnowLine + 1200.0, uSnowLine + 2200.0, vWPos.y) * (1.0 - tRock) * smoothstep(0.4, 0.6, big);
  // Icy patches from the terrain (slick in the physics too): soft-edged, glossy.
  float icePatch = smoothstep(0.3, 0.6, vIce) * (1.0 - tRock);
  tIce = max(tIce, icePatch);

  // Cozy snow: soft cream where the sun hits, gentle lavender-blue in the shade.
  float sunN = clamp(dot(n, normalize(uSunDir)), 0.0, 1.0);
  vec3 snowSun = vec3(1.0, 0.99, 0.98);
  vec3 snowShade = vec3(0.86, 0.91, 1.0);
  vec3 snow = mix(snowShade, snowSun, smoothstep(0.05, 0.65, sunN));
  // Very soft, large drifts so big open slopes aren't perfectly flat.
  snow *= 0.97 + 0.03 * smoothstep(0.2, 0.8, big);
  // Groomed corduroy, only right under the skis and very gentle.
  vec2 fall = normalize(n.xz + 1e-4);
  float across = dot(wp, vec2(-fall.y, fall.x));
  float cord = 0.5 + 0.5 * sin(across * 7.0);
  snow *= 1.0 - vGroom * 0.035 * cord * (1.0 - smoothstep(15.0, 60.0, dist));
  // Under the trees: a soft cool tint rather than dirty speckles.
  snow = mix(snow, snow * vec3(0.9, 0.93, 0.97), vForest * 0.5);

  // Rock: warm, smooth two-tone bands (stylized strata) instead of gritty noise.
  vec3 rockA = vec3(0.30, 0.27, 0.26), rockB = vec3(0.45, 0.41, 0.38);
  float band = smoothstep(0.3, 0.7, sin(vWPos.y * 0.09 + soft * 3.0) * 0.5 + 0.5);
  vec3 rock = mix(rockA, rockB, band * 0.6 + big * 0.4);
  // Snow caps on gentler rock ledges, broad shapes only.
  float ledge = smoothstep(0.45, 0.7, soft) * (1.0 - smoothstep(0.3, 0.55, slope));
  rock = mix(rock, snow, ledge * 0.75);

  // Polished ice: clean pale blue, a touch lighter on the broad swells.
  vec3 ice = mix(vec3(0.58, 0.76, 0.98), vec3(0.72, 0.86, 1.0), big);
  vec3 col = mix(snow, rock, tRock);
  col = mix(col, ice, tIce * 0.9);
  diffuseColor.rgb *= col;
  tSparkle = (1.0 - tRock) * (1.0 - vForest) * (1.0 + tIce);
}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(0.85, 0.95, tRock);
roughnessFactor = mix(roughnessFactor, 0.22, tIce);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal = normalize((viewMatrix * vec4(terrainNormal(), 0.0)).xyz);
{
  // Gentle, low-frequency undulation only (soft drifts on snow, chunky facets on
  // rock). The old high-frequency micro normal made the snow look grainy.
  vec3 wn = normalize(vWNormal);
  vec2 wp = mix(vWPos.xz, vec2(dot(vWPos.xz, normalize(vec2(-wn.z, wn.x) + 1e-4)), vWPos.y), smoothstep(0.3, 0.6, 1.0 - wn.y));
  float camDist = length(vWPos - cameraPosition);
  float fade = (1.0 - smoothstep(40.0, 250.0, camDist)) * uDetail;
  float e = 0.8;
  float s = mix(0.12, 0.35, tRock);
  float h0 = tNoise(wp * s);
  float hx = tNoise((wp + vec2(e, 0.0)) * s);
  float hz = tNoise((wp + vec2(0.0, e)) * s);
  vec3 dn = vec3(h0 - hx, 0.0, h0 - hz) * mix(0.25, 0.9, tRock) * fade;
  vec3 dnView = (viewMatrix * vec4(dn, 0.0)).xyz;
  normal = normalize(normal + dnView);
}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{
  // Sun glints: sparse bright sparkles that shimmer as the view moves.
  float camDist = length(vWPos - cameraPosition);
  vec3 V = normalize(cameraPosition - vWPos);
  vec2 sp = vWPos.xz * 14.0;
  vec2 cell = floor(sp);
  float r = tHash(cell + floor(dot(V, vec3(13.1, 7.7, 5.3)) * 3.0));
  vec2 off = vec2(tHash(cell + 7.1), tHash(cell + 3.7)) * 0.6 + 0.2;
  float dot_ = smoothstep(0.12, 0.0, length(fract(sp) - off));
  float g = step(0.985, r) * dot_ * tSparkle * (1.0 - smoothstep(2.0, 14.0, camDist));
  float sunFacing = clamp(dot(normalize(vWNormal), normalize(uSunDir)), 0.0, 1.0);
  totalEmissiveRadiance += vec3(1.0, 0.97, 0.9) * g * sunFacing * 2.5;
}`)},t.customProgramCacheKey=()=>`terrain-v4-features`,{material:t,uniforms:e}}var Kd=256,qd=128,Jd=6,Yd=4;function Xd(e){let t=e+1,n=[];for(let r=0;r<e;r++)for(let i=0;i<e;i++){let e=r*t+i,a=e+1,o=e+t,s=o+1;i+r&1?n.push(e,o,a,a,o,s):n.push(e,o,s,e,s,a)}let r=t*t;return[Array.from({length:t},(e,t)=>t),Array.from({length:t},(e,n)=>(t-1)*t+n),Array.from({length:t},(e,n)=>n*t),Array.from({length:t},(e,n)=>n*t+t-1)].forEach((i,a)=>{let o=r+a*t;for(let t=0;t<e;t++){let e=i[t],r=i[t+1],a=o+t,s=o+t+1;n.push(e,a,r,r,a,s,e,r,a,r,s,a)}}),new mr(t*t+4*t>65535?new Uint32Array(n):new Uint16Array(n),1)}var Zd=class{engine;world;chunks=[];macros=[];material;uniforms;indices=[];group=new K;far=null;budgetMs=6;constructor(e,t){this.engine=e,this.world=t;let{material:n,uniforms:r}=Gd();this.material=n,this.uniforms=r;for(let e=0;e<Jd;e++)this.indices.push(Xd(qd>>e));this.group.name=`terrain-chunks`}async build(e){this.dispose();let t=this.world.terrain,n=this.world.location;this.uniforms.uSnowLine.value=n.snowLine,this.uniforms.uTreeLine.value=n.treeLine,this.buildNormalTexture();let r=Math.ceil(t.size/(Kd*Yd)),i=-t.size/2;for(let e=0;e<r;e++)for(let t=0;t<r;t++){let n={cx:t,cz:e,size:Kd*Yd,seg0:64,x0:i+t*Kd*Yd,z0:i+e*Kd*Yd,lod:-1,want:1,mesh:null,minY:0,maxY:0,subs:[],active:!0};for(let r=0;r<Yd;r++)for(let a=0;a<Yd;a++){let o=n.x0+a*Kd,s=n.z0+r*Kd;if(o>=-i||s>=-i)continue;let c={cx:t*Yd+a,cz:e*Yd+r,size:Kd,seg0:qd,x0:o,z0:s,lod:-1,want:5,mesh:null,minY:0,maxY:0,macro:n};n.subs.push(c),this.chunks.push(c)}this.macros.push(n)}this.world.groups.terrain.add(this.group);let a=0;for(let t of this.macros){this.buildChunk(t,1);for(let e of t.subs)e.minY=t.minY,e.maxY=t.maxY;++a%20==0&&(e(a/this.macros.length*.7),await new Promise(e=>setTimeout(e)))}this.buildFar(),e(1)}normalTex=null;buildNormalTexture(){let e=this.world.terrain,t=e.res,r=e.data,i=e.size/(t-1),a=new Uint8Array(t*t*4);for(let e=0;e<t;e++)for(let n=0;n<t;n++){let o=r[e*t+Math.max(0,n-1)],s=r[e*t+Math.min(t-1,n+1)],c=r[Math.max(0,e-1)*t+n],l=r[Math.min(t-1,e+1)*t+n],u=o-s,d=2*i,f=c-l,p=1/Math.hypot(u,d,f),m=(e*t+n)*4;a[m]=(u*p*.5+.5)*255,a[m+1]=(d*p*.5+.5)*255,a[m+2]=(f*p*.5+.5)*255,a[m+3]=255}this.normalTex?.dispose();let o=new Ci(a,t,t,T);o.magFilter=s,o.minFilter=l,o.generateMipmaps=!0,o.wrapS=o.wrapT=n,o.anisotropy=4,o.needsUpdate=!0,this.normalTex=o,this.uniforms.uNormalTex.value=o,this.uniforms.uTerrainSize.value=e.size}dispose(){for(let e of[...this.chunks,...this.macros])e.mesh?.geometry.setIndex(null),e.mesh?.geometry.dispose();this.chunks=[],this.macros=[],this.group.clear(),this.far?.geometry.dispose(),this.far=null}lodFor(e,t,n){let r=e.size/2,i=e.x0+r,a=e.z0+r,o=t=>{let n=Math.max(Math.abs(t.x-i)-r,0),o=Math.max(Math.abs(t.z-a)-r,0),s=Math.max(0,t.y-e.maxY)*.5;return Math.hypot(n,o,s)},s=n?Math.min(o(t),o(n)):o(t),c=bd.graphics.quality,l=c===`ultra`?1.6:c===`high`?1:c===`medium`?.65:.4;if(s<140)return 0;let u=300*l;return s<u?1:s<u*2.4?2:s<u*5.5?3:s<u*12?4:5}buildChunk(e,t){let n=this.world.terrain,r=e.seg0>>t,i=r+1,a=e.size/r,o=this.indices[Math.round(Math.log2(qd/r))],s=i+2,c=new Float32Array(s*s),l=t===0?(e,t)=>n.heightAt(e,t):(e,t)=>n.smoothHeightAt(e,t);for(let t=0;t<s;t++)for(let n=0;n<s;n++)c[t*s+n]=l(e.x0+(n-1)*a,e.z0+(t-1)*a);let u=i*i+4*i,d=new Float32Array(u*3),f=new Float32Array(u*3),p=new Float32Array(u),m=new Float32Array(u),h=new Float32Array(u),g=1/0,_=-1/0,v=this.world.location.treeLine;for(let t=0;t<i;t++)for(let r=0;r<i;r++){let o=t*i+r,l=e.x0+r*a,u=e.z0+t*a,y=c[(t+1)*s+(r+1)];d[o*3]=l,d[o*3+1]=y,d[o*3+2]=u;let b=c[(t+1)*s+r],x=c[(t+1)*s+r+2],S=c[t*s+r+1],C=c[(t+2)*s+r+1],w=b-x,T=2*a,E=S-C,D=1/Math.hypot(w,T,E);f[o*3]=w*D,f[o*3+1]=T*D,f[o*3+2]=E*D,p[o]=n.groomFactor(l,u),m[o]=y<v?1-V.smoothstep(y,v-250,v):0,h[o]=n.iceAt(l,u),y<g&&(g=y),y>_&&(_=y)}let y=4+a*1.5,b=(e,t)=>e===0?t:e===1?(i-1)*i+t:e===2?t*i:t*i+i-1;for(let e=0;e<4;e++)for(let t=0;t<i;t++){let n=b(e,t),r=i*i+e*i+t;d[r*3]=d[n*3],d[r*3+1]=d[n*3+1]-y,d[r*3+2]=d[n*3+2],f[r*3]=f[n*3],f[r*3+1]=f[n*3+1],f[r*3+2]=f[n*3+2],p[r]=p[n],m[r]=m[n],h[r]=h[n]}let x=new Or;x.setAttribute(`position`,new mr(d,3)),x.setAttribute(`normal`,new mr(f,3)),x.setAttribute(`aGroom`,new mr(p,1)),x.setAttribute(`aForest`,new mr(m,1)),x.setAttribute(`aIce`,new mr(h,1)),x.setIndex(o),x.boundingBox=new Xn(new U(e.x0,g-y,e.z0),new U(e.x0+e.size,_,e.z0+e.size)),x.boundingSphere=x.boundingBox.getBoundingSphere(new br),e.mesh?(e.mesh.geometry.setIndex(null),e.mesh.geometry.dispose(),e.mesh.geometry=x):(e.mesh=new Y(x,this.material),e.mesh.matrixAutoUpdate=!1,e.mesh.receiveShadow=!0,this.group.add(e.mesh)),e.mesh.castShadow=!1,e.lod=t,e.minY=g,e.maxY=_}farMat=Gd();farNormal=null;buildFar(){let e=this.world.terrain,t=e.size/2,n=this.world.far,r=n?n.size/2:e.size*2.5,i=(r,i)=>{if(!n)return e.baseHeight(Qd(r,t),Qd(i,t));let a=n.res,o=n.size/(a-1),s=Math.min(Math.max((r+n.size/2)/o,0),a-1.001),c=Math.min(Math.max((i+n.size/2)/o,0),a-1.001),l=s|0,u=c|0,d=s-l,f=c-u,p=n.data,m=u*a+l;return p[m]*(1-d)*(1-f)+p[m+1]*d*(1-f)+p[m+a]*(1-d)*f+p[m+a+1]*d*f},a=new Mo(r*2,r*2,256,256);a.rotateX(-Math.PI/2);let o=a.attributes.position;for(let n=0;n<o.count;n++){let r=o.getX(n),a=o.getZ(n),s=Math.max(Math.abs(r),Math.abs(a)),c=i(r,a);s<t-300?c=Math.min(c,e.baseHeight(r,a))-120:s<t+400&&(c=Math.min(c,e.baseHeight(r,a))-25),o.setY(n,c)}if(a.computeVertexNormals(),a.setAttribute(`aGroom`,new mr(new Float32Array(o.count),1)),a.setAttribute(`aForest`,new mr(new Float32Array(o.count),1)),a.setAttribute(`aIce`,new mr(new Float32Array(o.count),1)),n){let e=n.res,t=n.data,r=n.size/(e-1),i=new Uint8Array(e*e*4);for(let n=0;n<e;n++)for(let a=0;a<e;a++){let o=t[n*e+Math.max(0,a-1)]-t[n*e+Math.min(e-1,a+1)],s=t[Math.max(0,n-1)*e+a]-t[Math.min(e-1,n+1)*e+a],c=2*r,l=1/Math.hypot(o,c,s),u=(n*e+a)*4;i[u]=(o*l*.5+.5)*255,i[u+1]=(c*l*.5+.5)*255,i[u+2]=(s*l*.5+.5)*255,i[u+3]=255}this.farNormal?.dispose();let a=new Ci(i,e,e,T);a.magFilter=s,a.minFilter=l,a.generateMipmaps=!0,a.needsUpdate=!0,this.farNormal=a,this.farMat.uniforms.uNormalTex.value=a,this.farMat.uniforms.uTerrainSize.value=n.size}else this.farMat.uniforms.uNormalTex.value=this.normalTex,this.farMat.uniforms.uTerrainSize.value=e.size;let c=this.world.location;this.farMat.uniforms.uSnowLine.value=c.snowLine,this.farMat.uniforms.uTreeLine.value=c.treeLine,this.far=new Y(a,this.farMat.material),this.far.receiveShadow=!1,this.world.groups.terrain.add(this.far)}update(e){if(!this.chunks.length)return;this.uniforms.uTime.value+=e,this.uniforms.uSunDir.value.copy(this.world.sunDirection),this.farMat.uniforms.uSunDir.value.copy(this.world.sunDirection),this.uniforms.uDetail.value=bd.graphics.quality===`low`?0:1;let t=this.engine.camera.position,n=hd.mode===`menu`||hd.mode===`loading`?void 0:hd.player.position,r=[];for(let e of this.macros){let i=Jd;for(let r of e.subs)r.want=this.lodFor(r,t,n),r.want<i&&(i=r.want);if(i>=4){if(e.want=i===4?0:1,e.want!==e.lod&&r.push(e),!e.active){e.active=!0,e.mesh.visible=!0;for(let t of e.subs)t.mesh&&(t.mesh.visible=!1)}}else{let t=!0;for(let n of e.subs)n.want!==n.lod&&r.push(n),n.lod<0&&(t=!1);if(t&&e.active){e.active=!1,e.mesh.visible=!1;for(let t of e.subs)t.mesh.visible=!0}}}if(!r.length)return;r.sort((e,t)=>(e.lod<0?-1:0)-(t.lod<0?-1:0)||e.want-e.lod-(t.want-t.lod)||e.want-t.want);let i=performance.now();for(let e of r)if(this.buildChunk(e,e.want),e.mesh&&e.macro&&(e.mesh.visible=!e.macro.active),performance.now()-i>this.budgetMs)break}warmup(e,t){let n=new U(e,this.world.terrain.heightAt(e,t)+2,t);for(let e of this.macros)if(e.subs.some(e=>this.lodFor(e,n)<=3)){for(let t of e.subs){let e=this.lodFor(t,n);e!==t.lod&&(e<=1||t.lod<0)&&this.buildChunk(t,e)}e.active=!1,e.mesh.visible=!1;for(let t of e.subs)t.mesh.visible=!0}}};function Qd(e,t){let n=t*2,r=(e+t)%(n*2);return r<0&&(r+=n*2),r>n&&(r=n*2-r),r-t}var $d=new W().set(.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777),ef=new W().set(1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602),tf=$d.clone().invert(),nf=ef.clone().invert(),rf=e=>(e*(e+.0245786)-90537e-9)/(e*(.983729*e+.432951)+.238081);function af(e){let t=0,n=64;for(let r=0;r<40;r++){let r=(t+n)/2;rf(r)<e?t=r:n=r}return(t+n)/2}function of(e,t,n=new q){let r=new q(e),i=new U(r.r,r.g,r.b).applyMatrix3(nf);i.set(af(Math.max(0,i.x)),af(Math.max(0,i.y)),af(Math.max(0,i.z))).applyMatrix3(tf);let a=.6/t;return n.setRGB(Math.max(0,i.x)*a,Math.max(0,i.y)*a,Math.max(0,i.z)*a,Be)}var sf={top:0xc9c3ea,mid:0xf3bfbd,horizon:0xfbdcc0,below:0xc9c3e3,sun:0xfdf3d8,glow:0xfde6c8,cloud:0xfcd9c4},cf=class extends Y{constructor(){let e=new qo({side:1,depthWrite:!1,fog:!1,uniforms:{sunPosition:{value:new U(0,1,0)},uTop:{value:new q},uMid:{value:new q},uHorizon:{value:new q},uBelow:{value:new q},uSun:{value:new q},uGlow:{value:new q},uCloud:{value:new q},uTime:{value:0}},vertexShader:`
        varying vec3 vDir;
        void main(){
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vDir = wp.xyz - cameraPosition;
          gl_Position = projectionMatrix * viewMatrix * wp;
          gl_Position.z = gl_Position.w; // always at the far plane
        }`,fragmentShader:`
        uniform vec3 sunPosition, uTop, uMid, uHorizon, uBelow, uSun, uGlow, uCloud;
        uniform float uTime;
        varying vec3 vDir;
        float h(vec2 p){ p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(mix(h(i), h(i + vec2(1, 0)), u.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), u.x), u.y); }
        void main(){
          vec3 d = normalize(vDir);
          float y = d.y;
          vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.18, y));
          col = mix(col, uTop, smoothstep(0.25, 0.9, y));
          col = mix(col, uBelow, smoothstep(0.0, -0.12, y));
          vec3 s = normalize(sunPosition);
          float sd = dot(d, s);
          // Warm halo around the sun.
          col = mix(col, uGlow, pow(max(sd, 0.0), 12.0) * 0.6);
          // Long flat cloud streaks, like brush strokes.
          if (y > 0.02) {
            vec2 uv = d.xz / (y + 0.08);
            float t = uTime * 0.004;
            float c = n(vec2(uv.x * 0.35 + t, uv.y * 3.2)) * 0.65 + n(vec2(uv.x * 0.9 - t, uv.y * 7.0)) * 0.35;
            float band = smoothstep(0.02, 0.12, y) * (1.0 - smoothstep(0.35, 0.6, y));
            float cl = smoothstep(0.58, 0.66, c) * band;
            col = mix(col, uCloud, cl * 0.8);
          }
          // Big pale sun disc with a soft edge.
          float disc = smoothstep(0.99885, 0.99915, sd);
          col = mix(col, uSun, disc);
          gl_FragColor = vec4(col, 1.0);
        }`});super(new X(1,1,1),e),this.frustumCulled=!1,this.renderOrder=-10}setPalette(e,t){let n=this.material.uniforms;of(e.top,t,n.uTop.value),of(e.mid,t,n.uMid.value),of(e.horizon,t,n.uHorizon.value),of(e.below,t,n.uBelow.value),of(e.sun,t,n.uSun.value),of(e.glow,t,n.uGlow.value),of(e.cloud,t,n.uCloud.value)}},lf={whistler:{fog:0xc4bddf,fogNear:600,fogFar:14e3,snow:.2,wind:[1,.5],sun:1,timeOfDay:14.8}},uf=class{engine;world;sun=new Ls(0xfff0e0,3.2);hemi=new bs(0xdde8ff,0xe2eeff,.9);sky=new cf;fog=new Pn(0xcfe0f2,800,14e3);weather=lf.whistler;pmrem;envRT=null;snow;snowMat;lastEnvSun=new U;constructor(t,n){this.engine=t,this.world=n;let r=t.scene;this.sky.scale.setScalar(8e4),n.groups.persistent.add(this.sky),this.sun.castShadow=!0,this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.5,n.groups.persistent.add(this.sun,this.sun.target,this.hemi),r.fog=this.fog,this.pmrem=new Tc(t.renderer),this.applyShadowSettings(),e.on(`settings:changed`,()=>this.applyShadowSettings());let i=9e3,a=new Float32Array(i*3),o=new Float32Array(i);for(let e=0;e<i;e++)a[e*3]=Math.random()*60,a[e*3+1]=Math.random()*60,a[e*3+2]=Math.random()*60,o[e]=Math.random();let s=new Or;s.setAttribute(`position`,new mr(a,3)),s.setAttribute(`aRnd`,new mr(o,1)),this.snowMat=new qo({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uCam:{value:new U},uWind:{value:new H},uBox:{value:60},uDensity:{value:.3},uPR:{value:1}},vertexShader:`
        attribute float aRnd;
        uniform float uTime, uBox, uDensity, uPR;
        uniform vec3 uCam;
        uniform vec2 uWind;
        varying float vA;
        void main(){
          vec3 p = position;
          float fall = 0.8 + aRnd * 0.9;
          p.y -= uTime * fall;
          p.x += uTime * uWind.x * (0.7 + aRnd * 0.6) + sin(uTime * 0.7 + aRnd * 40.0) * 0.6;
          p.z += uTime * uWind.y * (0.7 + aRnd * 0.6) + cos(uTime * 0.5 + aRnd * 30.0) * 0.6;
          // wrap around the camera
          p = mod(p - uCam + uBox * 0.5, uBox) + uCam - uBox * 0.5;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          float d = -mv.z;
          vA = step(aRnd, uDensity) * smoothstep(0.3, 2.0, d) * (1.0 - smoothstep(uBox * 0.3, uBox * 0.5, d));
          gl_PointSize = uPR * (1.0 + aRnd * 2.2) * 40.0 / max(d, 0.5);
        }`,fragmentShader:`
        varying float vA;
        void main(){
          vec2 c = gl_PointCoord - 0.5;
          float a = smoothstep(0.5, 0.15, length(c)) * vA * 0.85;
          if (a < 0.01) discard;
          gl_FragColor = vec4(vec3(2.8), a); // HDR: survives exposure/tone mapping as white
        }`}),this.snow=new ea(s,this.snowMat),this.snow.frustumCulled=!1,this.snow.renderOrder=10,n.groups.persistent.add(this.snow)}applyShadowSettings(){let e=bd.graphics.quality,t=e===`ultra`?4096:e===`high`?2048:1024;this.sun.shadow.mapSize.x!==t&&(this.sun.shadow.mapSize.set(t,t),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null);let n=this.sun.shadow.camera,r=e===`ultra`?160:110;n.left=-r,n.right=r,n.top=r,n.bottom=-r,n.near=100,n.far=5e3,n.updateProjectionMatrix(),this.engine.renderer.shadowMap.enabled=bd.graphics.shadows}setLocation(e){let t=this.weather=lf[e.id]??lf.whistler;hd.timeOfDay=t.timeOfDay;let n=this.engine.renderer.toneMappingExposure;this.sky.setPalette(sf,n),of(t.fog,n,this.fog.color);let r=bd.graphics.viewDistance;this.fog.near=t.fogNear*r,this.fog.far=t.fogFar*r,this.engine.camera.far=Math.max(3e4,this.fog.far*1.5),this.engine.camera.updateProjectionMatrix(),this.updateSun(!0)}updateSun(e=!1){let t=(hd.timeOfDay-6)/12,n=Math.max(.04,Math.sin(Math.PI*t))*V.degToRad(this.world.location?Math.max(22,75-Math.abs(this.world.location.lat)):35),r=Math.PI*(t-.5),i=this.world.sunDirection.set(Math.sin(r)*Math.cos(n),Math.sin(n),Math.cos(r)*Math.cos(n)).normalize();this.sky.material.uniforms.sunPosition.value.copy(i);let a=V.smoothstep(i.y,.05,.5);if(this.sun.color.setRGB(1,.9+.06*a,.8+.12*a),this.sun.intensity=3.2*this.weather.sun*(.55+.45*a),this.hemi.intensity=2.3+.4*(1-this.weather.sun),e||this.lastEnvSun.distanceToSquared(i)>.002){this.lastEnvSun.copy(i);let e=new Fn,t=new cf;t.scale.setScalar(1e3),t.material.uniforms=Wo.clone(this.sky.material.uniforms),e.add(t),this.envRT?.dispose(),this.envRT=this.pmrem.fromScene(e,0,.1,2e3),this.engine.scene.environment=this.envRT.texture,this.engine.scene.environmentIntensity=.12,t.geometry.dispose(),t.material.dispose()}}update(e){this.updateSun();let t=this.engine.camera.position,n=this.world.sunDirection,r=Math.round(t.x/2)*2,i=Math.round(t.y/2)*2,a=Math.round(t.z/2)*2;this.sun.position.set(r,i,a).addScaledVector(n,2500),this.sun.target.position.set(r,i,a),this.sun.target.updateMatrixWorld(),this.sun.castShadow=bd.graphics.shadows,this.sky.position.copy(t),this.sky.material.uniforms.uTime.value+=e;let o=this.snowMat.uniforms;o.uTime.value+=e,o.uCam.value.copy(t),o.uWind.value.set(this.weather.wind[0],this.weather.wind[1]),o.uDensity.value=this.weather.snow*(bd.graphics.quality===`low`?.4:1),o.uPR.value=this.engine.renderer.getPixelRatio(),this.snow.visible=this.weather.snow>0}};function df(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Or;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ff(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ff(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function ff(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new mr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var pf={whistler:[{id:`whistler-village`,name:`Whistler Village`,spine:[[50.1152,-122.9548],[50.116,-122.956],[50.117,-122.9572],[50.1181,-122.9578],[50.1191,-122.9572]],clearing:55,shops:[`Ski & Board Rentals`,`Mountain Coffee`,`Hot Chocolate Hut`,`Outfitters`,`Bakery`,`Gift Shop`]}]};function mf(e){return(pf[e.id]??[]).map(t=>({path:t.spine.map(([t,n])=>Ed(t,n,e.lat,e.lon)),r:t.clearing}))}var hf=[3096156,9067068,0xe6d8c0,0xa0524a,7178874,4083566,0xb07a52],gf=3811874,_f=9407378,vf=4864565,yf=0xf6f7fb,bf=[0xc85a54,4025231,6130282,0xd99a4e],xf=new G,Sf=new At,Cf=new U(0,1,0);function wf(e,t){let n=e.index?e.toNonIndexed():e;n.deleteAttribute(`uv`);let r=new q(t),i=n.attributes.position.count,a=new Float32Array(i*3);for(let e=0;e<i;e++)a[e*3]=r.r,a[e*3+1]=r.g,a[e*3+2]=r.b;return n.setAttribute(`color`,new mr(a,3)),n}function Tf(e,t,n){let r=new Ha;return r.moveTo(-t/2,0),r.lineTo(t/2,0),r.lineTo(0,n),r.closePath(),new Do(r,{depth:e,bevelEnabled:!1}).translate(0,0,-e/2).rotateY(Math.PI/2)}function Ef(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s||1,l=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/c));return Math.hypot(e-n-o*l,t-r-s*l)}var Df=class{world;def;group=new K;shops=[];solid=[];glow=[];constructor(e,t){this.world=e,this.def=t,this.group.name=`village.${t.id}`}build(){let e=this.world.location,t=this.world.terrain,n=this.def.spine.map(([t,n])=>Ed(t,n,e.lat,e.lon)),r=Fd(7331),i=e.lifts.map(e=>e.path),a=(t,n,r)=>{for(let e of i){for(let i=0;i<e.length-1;i++)if(Ef(t,n,e[i][0],e[i][1],e[i+1][0],e[i+1][1])<r+14)return!0;let i=e[0];if(Math.hypot(t-i[0],n-i[1])<r+30)return!0}for(let i of e.lodges)if(Math.hypot(t-i.x,n-i.z)<r+18)return!0;for(let i of e.runs)for(let e=0;e<i.path.length-1;e++){let a=i.path;if(Ef(t,n,a[e][0],a[e][1],a[e+1][0],a[e+1][1])<r+i.width*.6)return!0}return!1},o=[],s=0,c=0;for(let e=0;e<n.length-1;e++){let[i,l]=n[e],[u,d]=n[e+1],f=Math.hypot(u-i,d-l),p=(u-i)/f,m=(d-l)/f,h=-m,g=p;for(let e=8;e<f;e+=19+r()*4){let n=i+p*e,u=l+m*e;for(let e of[-1,1]){let i=11+r()*6,l=9+r()*4,d=6.5+l/2,f=n+h*e*d,p=u+g*e*d,m=Math.hypot(i,l)/2;if(a(f,p,m)||o.some(e=>Math.hypot(e.x-f,e.z-p)<e.r+m-2))continue;o.push({x:f,z:p,r:m});let _=Math.atan2(-h*e,-g*e),v=this.def.shops?.[s];if(this.building(f,p,i,l,_,r,c++,v),v){let r=new U(n+h*e*5,0,u+g*e*5);r.y=t.heightAt(r.x,r.z),this.shops.push({id:`${this.def.id}.shop${s}`,name:v,door:r,heading:_+Math.PI}),s++}}if(r()<.75){let e=r()<.5?-1:1;this.lamp(n+h*5.5*e,u+g*5.5*e)}}}let[l,u]=n[0],[d,f]=n[1],p=Math.hypot(d-l,f-u)||1;this.plazaTree(l+(d-l)/p*14,u+(f-u)/p*14);let m=new Y(df(this.solid),new Yo({vertexColors:!0,roughness:.85}));m.castShadow=m.receiveShadow=!0;let h=new Y(df(this.glow),new Yo({color:0,emissive:0xffc46b,emissiveIntensity:2.2,vertexColors:!1}));return this.group.add(m,h),this.solid=[],this.glow=[],console.info(`[world] ${this.def.name}: ${o.length} buildings, ${this.shops.length} shops`),this.group}push(e,t,n,r){e.push(wf(t,n).applyMatrix4(r))}building(e,t,n,r,i,a,o,s){let c=this.world.terrain,l=Math.cos(i),u=Math.sin(i),d=-1/0,f=1/0;for(let[i,a]of[[-n/2,-r/2],[n/2,-r/2],[-n/2,r/2],[n/2,r/2],[0,0]]){let n=c.heightAt(e+i*l+a*u,t-i*u+a*l);d=Math.max(d,n),f=Math.min(f,n)}let p=d+.4,m=2+ +(a()<.45),h=3.1,g=m*h,_=hf[o%hf.length],v=new G().compose(new U(e,0,t),Sf.setFromAxisAngle(Cf,i),new U(1,1,1)),y=(e,t,n)=>xf.makeTranslation(e,t,n).premultiply(v),b=p-f+1;this.push(this.solid,new X(n+.4,b,r+.4),_f,y(0,p-b/2,0)),this.push(this.solid,new X(n,g,r),_,y(0,p+g/2,0));for(let[e,t]of[[-n/2,-r/2],[n/2,-r/2],[-n/2,r/2],[n/2,r/2]])this.push(this.solid,new X(.35,g,.35),gf,y(e,p+g/2,t));for(let e=1;e<m;e++)this.push(this.solid,new X(n+.1,.22,r+.1),gf,y(0,p+e*h,0));let x=1.1,S=r*.42;if(this.push(this.solid,Tf(n+x*2,r+x*2,S),vf,y(0,p+g,0)),this.push(this.solid,Tf(n+x*2+.1,r+x*2+.2,S+.1),yf,y(0,p+g+.32,0)),a()<.6){let e=(a()-.5)*n*.6;this.push(this.solid,new X(.9,2.2,.9),_f,y(e,p+g+S*.6,-r*.12)),this.push(this.solid,new X(1.05,.25,1.05),yf,y(e,p+g+S*.6+1.15,-r*.12))}let C=Math.max(2,Math.floor(n/3));for(let e=0;e<m;e++)for(let t=0;t<C;t++){let i=-n/2+(t+.5)*(n/C),a=e===0,o=a?1.9:1.1,s=a?1.7:1.3,c=p+e*h+(a?1.35:1.6);for(let e of[1,-1])a&&e===1&&t===Math.floor(C/2)||(this.push(this.solid,new X(o+.24,s+.24,.12),gf,y(i,c,e*(r/2+.03))),this.glow.push(wf(new X(o,s,.14),0xffffff).applyMatrix4(y(i,c,e*(r/2+.05)))))}let w=-n/2+(Math.floor(C/2)+.5)*(n/C);this.push(this.solid,new X(1.3,2.3,.14),5913386,y(w,p+1.15,r/2+.05)),this.glow.push(wf(new X(.9,.35,.16),0xffffff).applyMatrix4(y(w,p+2.05,r/2+.06))),this.push(this.solid,new X(n*.8,.12,1.4).rotateX(.25),bf[o%bf.length],y(0,p+2.75,r/2+.7));let T=Math.max(1,Math.ceil((p-f)/.3));for(let e=0;e<Math.min(T,6);e++)this.push(this.solid,new X(2,.3,.5),_f,y(w,p-.15-e*.3,r/2+.45+e*.5));s&&this.group.add(this.shopSign(s,v,p,r));let E=Math.max(1,Math.ceil(n/r));for(let i=0;i<E;i++){let a=-n/2+(i+.5)*(n/E);this.world.obstacles.add({kind:`building`,x:e+a*l,y:p,z:t-a*u,radius:r/2+.3,height:g+S})}}shopSign(e,t,n,r){let i=document.createElement(`canvas`);i.width=512,i.height=128;let a=i.getContext(`2d`);a.fillStyle=`#6e4a2f`,a.fillRect(0,0,512,128),a.fillStyle=`#f7efdf`,a.beginPath(),a.roundRect(10,10,492,108,14),a.fill(),a.fillStyle=`#2d2320`,a.textAlign=`center`,a.textBaseline=`middle`;let o=54;for(a.font=`bold ${o}px Georgia, serif`;a.measureText(e).width>460&&o>24;)o-=2,a.font=`bold ${o}px Georgia, serif`;a.fillText(e,256,66);let s=new ra(i);s.colorSpace=ze,s.anisotropy=4;let c=new Y(new Mo(3.6,.9),new Yo({map:s,roughness:.8,emissive:3351057,emissiveIntensity:.4}));return c.applyMatrix4(new G().makeTranslation(0,n+3.4,r/2+.12).premultiply(t)),c}lamp(e,t){let n=this.world.terrain.heightAt(e,t),r=new G().makeTranslation(e,n,t),i=(e,t,n)=>xf.makeTranslation(e,t,n).premultiply(r);this.push(this.solid,new la(.07,.1,3.4,6),2829107,i(0,1.7,0)),this.push(this.solid,new ua(.32,.3,6),2829107,i(0,3.75,0)),this.push(this.solid,new ua(.34,.12,6),yf,i(0,3.9,0)),this.glow.push(wf(new Fo(.2,10,8),0xffffff).applyMatrix4(i(0,3.45,0)))}plazaTree(e,t){let n=this.world.terrain.heightAt(e,t),r=new G().makeTranslation(e,n,t),i=(e,t,n)=>xf.makeTranslation(e,t,n).premultiply(r);this.push(this.solid,new la(.35,.45,2,8),5124898,i(0,1,0));let a=Fd(99);for(let e=0;e<5;e++){let t=3.4-e*.6,n=2.6,r=1.6+e*1.6;this.push(this.solid,new ua(t,n,12),5209992,i(0,r+n/2,0)),this.push(this.solid,new ua(t*.75,n*.45,12),yf,i(0,r+n*.8,0));for(let o=0;o<8+(4-e)*3;o++){let e=a()*Math.PI*2,o=a(),s=t*(1-o)*.98,c=r+o*n;this.glow.push(wf(new Fo(.09,6,5),0xffffff).applyMatrix4(i(Math.cos(e)*s,c,Math.sin(e)*s)))}}this.glow.push(wf(new jo(.45),0xffffff).applyMatrix4(i(0,10.2,0))),this.world.obstacles.add({kind:`tree`,x:e,y:n,z:t,radius:2.2,height:10})}};function Of(e){let t=new K;t.name=`villages`;for(let n of pf[e.location.id]??[])try{t.add(new Df(e,n).build())}catch(e){console.error(`[world] village failed`,n.id,e)}return t}function kf(e,t){let n=e.attributes.position,r=e.attributes.normal,i=new Float32Array(n.count*3);for(let e=0;e<n.count;e++){let[a,o,s]=t(n.getX(e),n.getY(e),n.getZ(e),r.getY(e));i[e*3]=a,i[e*3+1]=o,i[e*3+2]=s}return e.setAttribute(`color`,new mr(i,3)),e}function Af(e){let t=[],n=new la(.018,.03,.25,e?6:4).translate(0,.12,0);t.push(kf(n.toNonIndexed(),()=>[.23,.16,.11]));let r=e?5:2,i=Fd(7);for(let n=0;n<r;n++){let a=n/r,o=.32-a*.27,s=e?.3:.6,c=.14+a*(e?.8:.4)+s/2,l=e?14:6,u=new ua(o,s,l,e?2:1,!0).translate(0,c,0);if(e){let e=u.attributes.position;for(let t=0;t<e.count;t++){let r=e.getX(t),a=e.getY(t),s=e.getZ(t),c=Math.hypot(r,s);if(c<1e-4)continue;let u=1+.12*Math.max(0,Math.cos(l/2*Math.atan2(s,r)+n)),d=c/o;e.setXYZ(t,r*u*(1+(i()-.5)*.08),a-d*d*.05+(i()-.5)*.02,s*u*(1+(i()-.5)*.08))}u.rotateY(i()*Math.PI)}u.computeVertexNormals(),u=u.toNonIndexed(),t.push(kf(u,(e,t,n,r)=>{let i=(t-(c-s/2))/s,a=Math.min(1,V.smoothstep(i,.45,.62)*.8+(r>.65?.2:0)),o=[.06,.15+.01*Math.sin(e*40+n*30),.19];return[o[0]+(.86-o[0])*a,o[1]+(.91-o[1])*a,o[2]+(1-o[2])*a]}))}return df(t.map(e=>(e.deleteAttribute(`uv`),e)))}function jf(e){let t=[],n=new la(.012,.025,.9,e?7:4).translate(0,.45,0).toNonIndexed();t.push(kf(n,(e,t)=>Math.sin(t*60)>.75?[.15,.14,.13]:[.86,.84,.8]));let r=e?7:2,i=Fd(5);for(let e=0;e<r;e++){let e=i()*Math.PI*2,n=.45+i()*.45,r=new la(.004,.008,.35,3).translate(0,.17,0).rotateZ(.7+i()*.4).rotateY(e).translate(0,n,0).toNonIndexed();t.push(kf(r,()=>[.35,.3,.28]))}if(!e){let e=new ua(.2,.6,5,1,!0).translate(0,.65,0).toNonIndexed();t.push(kf(e,()=>[.38,.34,.32]))}return df(t.map(e=>(e.deleteAttribute(`uv`),e)))}function Mf(){let e=new Ao(1,1),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=.75+.5*Ad(Math.round(n*10),Math.round(r*10)+Math.round(i*10)*7,3);t.setXYZ(e,n*a*1.2,r*a*.7,i*a)}return e=e.toNonIndexed(),e.computeVertexNormals(),kf(e,(e,t,n,r)=>r>.6?[.92,.94,.97]:[.36,.34,.32]),e.deleteAttribute(`uv`),e}var Nf=128,Pf=class{engine;world;items=[];grid=new Map;nearTrees;farTrees;rocks;kind=`fir`;lastCam=new U(1e9,0,0);mat=new Yo({vertexColors:!0,roughness:.9,metalness:0,side:2});dummy=new En;constructor(e,t){this.engine=e,this.world=t}async build(e){let t=this.world.location,n=this.world.terrain;this.items=[],this.grid.clear(),this.kind=t.id===`niseko`?`birch`:`fir`,this.lastCam.set(1e9,0,0);let r=t.lifts.map(e=>{let t=e.path.map(e=>[e[0],e[1]]);if(t.length>=2){let e=(e,t)=>{let n=e[0]-t[0],r=e[1]-t[1],i=Math.hypot(n,r)||1;return[e[0]+n/i*30,e[1]+r/i*30]};t[0]=e(t[0],t[1]),t[t.length-1]=e(t[t.length-1],t[t.length-2])}return t}),i=t.lodges,a=mf(t),o=(e,t)=>{for(let n of r)for(let r=0;r<n.length-1;r++)if(Ff(e,t,n[r][0],n[r][1],n[r+1][0],n[r+1][1])<18)return!0;for(let n of i)if(Math.hypot(e-n.x,t-n.z)<25)return!0;for(let n of a)for(let r=0;r<n.path.length-1;r++)if(Ff(e,t,n.path[r][0],n.path[r][1],n.path[r+1][0],n.path[r+1][1])<n.r)return!0;return!1},s=bd.graphics.vegetationDensity,c=n.size/2-20,l=Fd(t.id.length*7919+13),u=0,d=Math.ceil(c*2/11);for(let r=-c;r<c;r+=11){for(let e=-c;e<c;e+=11){let i=e+(l()-.5)*11,a=r+(l()-.5)*11,c=n.baseHeight(i,a),u=l();if(c<t.treeLine){let e=1-V.smoothstep(c,t.treeLine-300,t.treeLine);if(u<V.smoothstep(Nd(i*.0018,a*.0018,3,11),-.15,.25)*e*.55*s&&this.slope(i,a)<40&&!n.runAt(i,a)&&!o(i,a)&&!this.nearRun(i,a,6)){let t=(this.kind===`birch`?11:13)+l()*12*(.5+e*.5);this.add({x:i,y:n.heightAt(i,a)-.3,z:a,s:t,r:l()*Math.PI*2,kind:0})}}else if(u<.012*s){let e=this.slope(i,a);if(e>18&&e<45&&!n.runAt(i,a)){let e=.8+l()*l()*4;this.add({x:i,y:n.heightAt(i,a)-e*.3,z:a,s:e,r:l()*Math.PI*2,kind:1})}}}++u%60==0&&(e(u/d*.9),await new Promise(e=>setTimeout(e)))}for(let e of this.items)e.kind===0?this.world.obstacles.add({kind:`tree`,x:e.x,y:e.y,z:e.z,radius:Math.max(.25,e.s*.022),height:e.s}):this.world.obstacles.add({kind:`rock`,x:e.x,y:e.y,z:e.z,radius:e.s*.95,height:e.s*.8});this.makeMeshes(),e(1)}slope(e,t){let n=this.world.terrain,r=n.baseHeight(e+4,t)-n.baseHeight(e-4,t),i=n.baseHeight(e,t+4)-n.baseHeight(e,t-4);return V.radToDeg(Math.atan(Math.hypot(r,i)/8))}nearRun(e,t,n){let r=this.world.terrain;return!!(r.runAt(e+n,t)||r.runAt(e-n,t)||r.runAt(e,t+n)||r.runAt(e,t-n))}add(e){this.items.push(e);let t=(Math.floor(e.x/Nf)+1e3)*4096+Math.floor(e.z/Nf)+1e3,n=this.grid.get(t);n||this.grid.set(t,n=[]),n.push(e)}makeMeshes(){let e=this.world.groups.props;e.clear(),this.nearTrees?.geometry.dispose(),this.farTrees?.geometry.dispose();let t=this.kind===`birch`?jf(!0):Af(!0),n=this.kind===`birch`?jf(!1):Af(!1);this.nearTrees=new Mi(t,this.mat,7e3),this.farTrees=new Mi(n,this.mat,4e4),this.rocks=new Mi(Mf(),this.mat,6e3),this.nearTrees.castShadow=!0,this.rocks.castShadow=!0,this.nearTrees.receiveShadow=this.rocks.receiveShadow=!0;for(let t of[this.nearTrees,this.farTrees,this.rocks])t.count=0,t.frustumCulled=!1,e.add(t)}update(e){if(!this.nearTrees)return;let t=this.engine.camera.position;if(t.distanceToSquared(this.lastCam)<900)return;this.lastCam.copy(t);let n=bd.graphics.quality,r=n===`ultra`?650:n===`high`?450:n===`medium`?300:180,i=(n===`low`?1800:3500)*bd.graphics.viewDistance,a=0,o=0,s=0,c=this.dummy,l=Math.floor((t.x-i)/Nf),u=Math.floor((t.x+i)/Nf),d=Math.floor((t.z-i)/Nf),f=Math.floor((t.z+i)/Nf);for(let e=d;e<=f;e++)for(let n=l;n<=u;n++){let l=this.grid.get((n+1e3)*4096+e+1e3);if(l)for(let e of l){let n=e.x-t.x,l=e.z-t.z,u=n*n+l*l;u>i*i||(c.position.set(e.x,e.y,e.z),c.rotation.set(0,e.r,0),c.scale.setScalar(e.s),c.updateMatrix(),e.kind===1?u<i*i*.25&&s<this.rocks.instanceMatrix.count&&this.rocks.setMatrixAt(s++,c.matrix):u<r*r?a<this.nearTrees.instanceMatrix.count&&this.nearTrees.setMatrixAt(a++,c.matrix):o<this.farTrees.instanceMatrix.count&&this.farTrees.setMatrixAt(o++,c.matrix))}}this.nearTrees.count=a,this.farTrees.count=o,this.rocks.count=s,this.nearTrees.instanceMatrix.needsUpdate=!0,this.farTrees.instanceMatrix.needsUpdate=!0,this.rocks.instanceMatrix.needsUpdate=!0}refresh(){this.lastCam.set(1e9,0,0)}};function Ff(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s||1,l=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/c));return Math.hypot(n+o*l-e,r+s*l-t)}var If={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Lf=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Rf=new Fs(-1,1,1,-1,0,1),zf=new class extends Or{constructor(){super(),this.setAttribute(`position`,new J([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new J([0,2,0,0,2,0],2))}},Bf=class{constructor(e){this._mesh=new Y(zf,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Rf)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Vf=class extends Lf{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof qo?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Wo.clone(e.uniforms),this.material=new qo({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Bf(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Hf=class extends Lf{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Uf=class extends Lf{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Wf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new H);this._width=n.width,this._height=n.height,t=new Xt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vf(If),this.copyPass.material.blending=0,this.timer=new Hs}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}Hf!==void 0&&(r instanceof Hf?n=!0:r instanceof Uf&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new H);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Gf=class extends Lf{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new q}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Kf={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new q(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},qf=class e extends Lf{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new H(256,256):new H(e.x,e.y),this.clearColor=new q(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Xt(i,a,{type:_,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Xt(i,a,{type:_,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Xt(i,a,{type:_,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Kf;this.highPassUniforms=Wo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qo({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Wo.clone(If.uniforms),this.blendMaterial=new qo({uniforms:this.copyUniforms,vertexShader:If.vertexShader,fragmentShader:If.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new q,this._oldClearAlpha=1,this._basic=new li,this._fsQuad=new Bf(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new qo({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new H(.5,.5)},direction:{value:new H(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new qo({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};qf.BlurDirectionX=new H(1,0),qf.BlurDirectionY=new H(0,1);var Jf={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Yf=class extends Lf{constructor(){super(),this.isOutputPass=!0,this.uniforms=Wo.clone(Jf.uniforms),this.material=new Jo({name:Jf.name,uniforms:this.uniforms,vertexShader:Jf.vertexShader,fragmentShader:Jf.fragmentShader}),this._fsQuad=new Bf(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Lt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Xf={uniforms:{tDiffuse:{value:null},uImpact:{value:0},uSpeed:{value:0},uTime:{value:0},uFlash:{value:0},uVignette:{value:.35}},vertexShader:`
    varying vec2 vUv;
    void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uImpact, uSpeed, uTime, uFlash, uVignette;
    varying vec2 vUv;
    void main(){
      vec2 c = vUv - 0.5;
      float r = length(c);
      // Speed: subtle chromatic split towards the edges.
      float ab = uSpeed * 0.004 * r * r * 4.0 + uImpact * 0.006 * r;
      vec3 col;
      col.r = texture2D(tDiffuse, vUv + c * ab).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, vUv - c * ab).b;
      // Gentle filmic grade: lift shadows slightly blue, warm highlights.
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(col, col * vec3(0.95, 0.98, 1.06), 1.0 - smoothstep(0.0, 0.5, l));
      col = mix(col, col * vec3(1.03, 1.0, 0.97), smoothstep(0.6, 1.0, l));
      col = (col - 0.5) * 1.04 + 0.5;
      // Hurt: desaturate towards grey, pulse red at the edges.
      float imp = clamp(uImpact, 0.0, 1.0);
      col = mix(col, vec3(l), imp * 0.85);
      float pulse = 0.75 + 0.25 * sin(uTime * 6.0);
      float edge = smoothstep(0.25, 0.75, r);
      col = mix(col, vec3(0.55, 0.02, 0.02), edge * imp * 0.75 * pulse);
      col *= 1.0 - imp * 0.25 * edge;
      // Vignette.
      col *= 1.0 - uVignette * smoothstep(0.35, 0.9, r);
      // White flash (hard landing).
      col = mix(col, vec3(1.0), uFlash);
      gl_FragColor = vec4(col, 1.0);
    }`},Zf=class{engine;composer;bloom;grade;enabled=!0;flash=0;impactSmooth=0;constructor(t){this.engine=t;let n=t.renderer,r=n.getSize(new H),i=new Xt(r.x,r.y,{type:_,samples:4});this.composer=new Wf(n,i),this.composer.addPass(new Gf(t.scene,t.camera)),this.bloom=new qf(r,.18,.5,2.2),this.composer.addPass(this.bloom),this.grade=new Vf(Xf),this.composer.addPass(this.grade),this.composer.addPass(new Yf),e.on(`player:impact`,e=>{e.kind===`landing`&&e.strength>.6&&(this.flash=Math.max(this.flash,.25*e.strength))}),e.on(`settings:changed`,()=>this.applySettings()),this.applySettings()}applySettings(){let e=bd.graphics;this.enabled=e.postFX,this.bloom.enabled=e.quality!==`low`,this.composer.setPixelRatio(this.engine.renderer.getPixelRatio())}setSize(e,t){this.composer.setPixelRatio(this.engine.renderer.getPixelRatio()),this.composer.setSize(e,t)}render(e){let t=hd.player;if(this.impactSmooth+=(t.impact-this.impactSmooth)*Math.min(1,e*6),this.flash=Math.max(0,this.flash-e*1.5),!this.enabled){this.engine.renderer.render(this.engine.scene,this.engine.camera);return}let n=this.grade.uniforms;n.uImpact.value=this.impactSmooth,n.uSpeed.value=V.clamp((t.speedKmh-50)/70,0,1),n.uTime.value+=e,n.uFlash.value=this.flash,this.composer.render(e)}},Qf={green:`#1f9d55`,blue:`#1f63d1`,black:`#111111`,"double-black":`#111111`,"terrain-park":`#f07a1a`},$f={green:`Easier`,blue:`More difficult`,black:`Most difficult`,"double-black":`Experts only`,"terrain-park":`Terrain park`};function ep(e,t,n,r,i){e.save(),e.fillStyle=Qf[t],e.strokeStyle=`#fff`,e.lineWidth=i*.08;let a=t=>{e.beginPath(),e.moveTo(t,r-i/2),e.lineTo(t+i/2.6,r),e.lineTo(t,r+i/2),e.lineTo(t-i/2.6,r),e.closePath(),e.fill(),e.stroke()};t===`green`?(e.beginPath(),e.arc(n,r,i/2.3,0,Math.PI*2),e.fill(),e.stroke()):t===`blue`?(e.fillRect(n-i/2.5,r-i/2.5,i/1.25,i/1.25),e.strokeRect(n-i/2.5,r-i/2.5,i/1.25,i/1.25)):t===`black`?a(n):t===`double-black`?(a(n-i*.36),a(n+i*.36)):(e.beginPath(),e.roundRect(n-i/2,r-i/3,i,i/1.5,i*.12),e.fill(),e.stroke()),e.restore()}var tp=`#7a5233`,np=`#4e3322`,rp=`#f7efdf`,ip=`#2d2320`;function ap(e,t=!1){let n=document.createElement(`canvas`);n.width=512,n.height=256;let r=n.getContext(`2d`);r.fillStyle=tp,r.fillRect(0,0,512,256),r.fillStyle=np;for(let e=6;e<256;e+=22)r.fillRect(0,e,512,2);r.fillStyle=rp,r.beginPath(),r.roundRect(18,18,476,220,22),r.fill(),ep(r,e.difficulty,96,128,120),r.fillStyle=ip,r.textBaseline=`middle`;let i=50;for(r.font=`bold ${i}px system-ui, sans-serif`;r.measureText(e.name).width>290&&i>26;)i-=2,r.font=`bold ${i}px system-ui, sans-serif`;r.fillText(e.name,178,t?128:108),t||(r.font=`28px system-ui, sans-serif`,r.fillStyle=`#6d5d52`,r.fillText($f[e.difficulty],178,168));let a=new ra(n);return a.colorSpace=ze,a.anisotropy=4,a}function op(e){let t=document.createElement(`canvas`);t.width=512,t.height=112;let n=t.getContext(`2d`);n.fillStyle=rp,n.fillRect(0,0,512,112),ep(n,e.difficulty,56,56,64),n.fillStyle=ip,n.textBaseline=`middle`;let r=46;for(n.font=`bold ${r}px system-ui, sans-serif`;n.measureText(e.name).width>400&&r>22;)r-=2,n.font=`bold ${r}px system-ui, sans-serif`;n.fillText(e.name,100,58);let i=new ra(t);return i.colorSpace=ze,i.anisotropy=4,i}var sp=new Yo({color:7227951,roughness:.85}),cp=new Map;function lp(e,t){let n=cp.get(e);return n||cp.set(e,n=new Yo({map:t(),roughness:.8})),n}function up(){for(let e of cp.values())e.map?.dispose(),e.dispose();cp.clear()}var dp=new Yo({color:0xf4f6fb,roughness:.9});function fp(e,t,n,r,i,a,o){let s=new K,c=1.9*a,l=.95*a,u=1.4+l,d=new la(.07,.08,u+.4,7);for(let e of[-c*.42,c*.42]){let t=new Y(d,sp);t.position.set(e,(u+.4)/2-.4,-.06),t.castShadow=!0,s.add(t)}let f=lp(`${e.id}:${o?`c`:`f`}`,()=>ap(e,o)),p=new Y(new X(c,l,.07),[sp,sp,sp,sp,f,f]);p.position.set(0,1.4+l/2,0),p.castShadow=!0;let m=new Y(new X(c+.08,.08,.16).translate(0,.04,0),dp);return m.position.set(0,1.4+l,0),s.add(p,m),s.position.set(t,n-.15,r),s.rotation.y=i,s}function pp(e){let t=1.5,n=.3,r=new Ha;r.moveTo(0,-.15),r.lineTo(t,-.15),r.lineTo(1.72,0),r.lineTo(t,n/2),r.lineTo(0,n/2),r.closePath();let i=new Do(r,{depth:.06,bevelEnabled:!1}).translate(0,0,-.03),a=new K,o=new Y(i,sp);o.castShadow=!0,a.add(o);let s=lp(`${e.id}:p`,()=>op(e)),c=new Mo(1.38,.24),l=new Y(c,s);l.position.set(.77,0,.033);let u=new Y(c,s);return u.position.set(.77,0,-.033),u.rotation.y=Math.PI,a.add(l,u),a}function mp(e,t,n,r,i){let a=new ri;return a.position.set(t,n,r),e.position.sub(a.position),a.addLevel(e,0),a.addLevel(new En,i),a}function hp(e){up();let t=new K;t.name=`run-markers`;let n=e.terrain,r=e.location.runs;if(!r.length)return t;let i=(e,t)=>Math.atan2(-e,-t)+Math.PI,a=[],o=(e,t,n=4)=>a.some(([r,i])=>Math.hypot(r-e,i-t)<n),s=(r,i,o,s,c,l)=>{if(!n.inBounds(i,o,5))return;a.push([i,o]);let u=n.heightAt(i,o);t.add(mp(fp(r,i,u,o,s,c,l),i,u,o,l?260:420)),e.obstacles.add({kind:`building`,x:i,y:u,z:o,radius:.6*c,height:2.6})};for(let e of r){if(e.path.length<2)continue;{let[t,n]=e.path[0],[r,a]=e.path[1],c=Math.hypot(r-t,a-n)||1,l=(r-t)/c,u=(a-n)/c,d=e.width+2,f=Math.min(18,c*.5),p=t+l*f-u*d,m=n+u*f+l*d;for(let e=0;e<6&&o(p,m);e++){f=Math.min(c,f+9);let r=e%2?-1:1;p=t+l*f-u*d*r,m=n+u*f+l*d*r}s(e,p,m,i(l,u),1.15,!1)}let t=0,n=350,r=1;for(let a=0;a<e.path.length-1;a++){let[o,c]=e.path[a],[l,u]=e.path[a+1],d=Math.hypot(l-o,u-c);if(d<1)continue;let f=(l-o)/d,p=(u-c)/d;for(;t+d>=n;){let a=n-t,l=o+f*a,u=c+p*a,d=(e.width+1.5)*r;s(e,l-p*d,u+f*d,i(f,p),.75,!0),r=-r,n+=350}t+=d}}let c=new Set,l=(r,i,a)=>{if(a.length&&n.inBounds(r,i,5)){for(let o=0;o<a.length;o+=10){let s=a.slice(o,o+10),c=r+o/10*1.4,l=i,u=n.heightAt(c,l),d=1.75+s.length*.36,f=new K;f.position.set(c,u-.2,l);let p=new Y(new la(.08,.1,d,8),sp);p.position.y=d/2,p.castShadow=!0;let m=new Y(new ua(.16,.18,8),dp);m.position.y=d+.05,f.add(p,m),s.forEach((e,t)=>{let n=Math.min(e.path.length-1,2),r=e.path[n][0],i=e.path[n][1],a=pp(e);a.position.y=d-.25-t*.36,a.rotation.y=Math.atan2(-(i-l),r-c),f.add(a)}),t.add(mp(f,c,u,l,420)),e.obstacles.add({kind:`building`,x:c,y:u,z:l,radius:.3,height:d})}for(let e of a)c.add(e)}},u=(e,t,n)=>r.map(n=>({run:n,d:Math.hypot(n.path[0][0]-e,n.path[0][1]-t)})).filter(e=>e.d<n&&e.run.path.length>1).sort((e,t)=>e.d-t.d).map(e=>e.run);for(let t of e.location.lifts){if(t.path.length<2)continue;let[e,n]=t.path[t.path.length-1],[r,i]=t.path[t.path.length-2],a=Math.hypot(e-r,n-i)||1,o=(e-r)/a,s=(n-i)/a,c=e+o*28-s*10,d=n+s*28+o*10;l(c,d,u(c,d,350))}for(let e of r){if(c.has(e)||e.path.length<2)continue;let[t,n]=e.path[0],[r,i]=e.path[1],a=Math.hypot(r-t,i-n)||1,o=(r-t)/a,s=(i-n)/a,d=-(e.width+4);l(t+o*4-s*d,n+s*4+o*d,u(t,n,150).filter(e=>!c.has(e)))}return t}function gp(e){return new qo({transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,blending:5,blendSrc:208,blendDst:200,defines:e.widen?{WIDEN:``}:{},uniforms:{uTime:{value:0},uLife:{value:e.life},uFar:{value:e.far},uPix:{value:.002}},vertexShader:`
      attribute float aBorn;
      attribute float aDepth;
      attribute float aSide;
      attribute float aSkid;
      uniform float uTime, uLife, uPix;
      #ifdef WIDEN
      attribute vec3 aAcross;
      #endif
      varying float vFade;
      varying float vSide;
      varying float vSkid;
      varying float vDist;
      void main(){
        float age = uTime - aBorn;
        vFade = aDepth * (1.0 - smoothstep(uLife * 0.4, uLife, age));
        vSide = aSide;
        vSkid = aSkid;
        vec3 p = position;
        #ifdef WIDEN
        float d0 = length((modelViewMatrix * vec4(p, 1.0)).xyz);
        float want = max(aAcross.y, d0 * uPix * 0.8);
        p.xz += aAcross.xz * (want - aAcross.y);
        vFade *= pow(aAcross.y / want, 0.55);
        #endif
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vDist = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uFar;
      varying float vFade;
      varying float vSide;
      varying float vSkid;
      varying float vDist;
      void main(){
        float x = abs(vSide - 0.5) * 2.0;
        // Carved line: a crisp rounded groove. Skid: a wide, flat, softer smear
        // with faint streaks along it where the edges scraped.
        float groove = 1.0 - x * x;
        float smear = (1.0 - smoothstep(0.6, 1.0, x)) * (0.55 + 0.12 * sin(vSide * 40.0));
        float prof = mix(groove, smear, vSkid);
        float a = prof * vFade * (1.0 - smoothstep(uFar * 0.45, uFar, vDist));
        // Strong enough to read from the chase camera, still soft and blue, not grey.
        vec3 tint = mix(vec3(0.42, 0.52, 0.84), vec3(0.64, 0.72, 0.92), vSkid);
        gl_FragColor = vec4(mix(vec3(1.0), tint, clamp(a, 0.0, 1.0)), 1.0);
      }`})}var _p=1600,vp=6.5,yp=1400,bp=.35,xp=90,Sp={powder:1.6,groomed:1,packed:.85,trail:.85,ice:.25,tree:.7,rock:0},Cp={powder:1,groomed:.8,packed:.85,trail:.85,ice:.25,tree:.8,rock:0},wp=e=>Math.atan2(Math.sin(e),Math.cos(e)),Tp=(e,t)=>e+Math.random()*(t-e),Ep=class{points;pos=new Float32Array(_p*3);vel=new Float32Array(_p*3);age=new Float32Array(_p);life=new Float32Array(_p);size0=new Float32Array(_p);size=new Float32Array(_p);alpha=new Float32Array(_p);alive=0;geo=new Or;mat;constructor(){this.geo.setAttribute(`position`,new mr(this.pos,3).setUsage(Ge)),this.geo.setAttribute(`aSize`,new mr(this.size,1).setUsage(Ge)),this.geo.setAttribute(`aAlpha`,new mr(this.alpha,1).setUsage(Ge)),this.mat=new qo({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:500},uSun:{value:new U(0,1,0)}},vertexShader:`
        attribute float aSize;
        attribute float aAlpha;
        uniform float uScale;
        varying float vA;
        void main(){
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          float d = max(-mv.z, 0.05);
          vA = aAlpha * smoothstep(0.25, 1.2, d);
          gl_PointSize = aSize * uScale / d;
        }`,fragmentShader:`
        varying float vA;
        void main(){
          vec2 c = gl_PointCoord - 0.5;
          float r = length(c);
          float a = smoothstep(0.5, 0.0, r);
          a = a * a * vA;
          if (a < 0.01) discard;
          // Soft "lit from above" shading so each puff reads as a little cloud.
          float top = 0.5 - c.y;
          vec3 col = mix(vec3(1.55, 1.62, 1.85), vec3(2.3, 2.25, 2.15), smoothstep(0.1, 0.9, top));
          gl_FragColor = vec4(col, a);
        }`}),this.points=new ea(this.geo,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=9}clear(){this.alive=0,this.geo.setDrawRange(0,0)}emit(e,t,n,r,i,a,o,s){if(this.alive>=_p)return;let c=this.alive++,l=c*3;this.pos[l]=e,this.pos[l+1]=t,this.pos[l+2]=n,this.vel[l]=r,this.vel[l+1]=i,this.vel[l+2]=a,this.age[c]=0,this.life[c]=s,this.size0[c]=o}update(e,t){let n=Math.exp(-2.4*e),r=0;for(;r<this.alive;){let i=this.age[r]+=e,a=this.life[r];if(i>=a){let e=--this.alive;if(r!==e){let t=r*3,n=e*3;for(let e=0;e<3;e++)this.pos[t+e]=this.pos[n+e],this.vel[t+e]=this.vel[n+e];this.age[r]=this.age[e],this.life[r]=this.life[e],this.size0[r]=this.size0[e]}continue}let o=r*3;if(this.vel[o]*=n,this.vel[o+2]*=n,this.vel[o+1]=this.vel[o+1]*n-vp*e,this.pos[o]+=this.vel[o]*e,this.pos[o+1]+=this.vel[o+1]*e,this.pos[o+2]+=this.vel[o+2]*e,this.vel[o+1]<0){let e=t(this.pos[o],this.pos[o+2])+.05;this.pos[o+1]<e&&(this.pos[o+1]=e,this.vel[o]*=.5,this.vel[o+1]=0,this.vel[o+2]*=.5)}let s=i/a;this.size[r]=this.size0[r]*(.6+1.6*Math.sqrt(s)),this.alpha[r]=Math.min(1,i*12)*(1-s)*(1-s)*.9,r++}this.geo.setDrawRange(0,this.alive);for(let e of[`position`,`aSize`,`aAlpha`]){let t=this.geo.getAttribute(e);t.clearUpdateRanges(),t.addUpdateRange(0,this.alive*t.itemSize),t.needsUpdate=!0}}},Dp=class{mesh;pos=new Float32Array(yp*4*3);born=new Float32Array(yp*4);depth=new Float32Array(yp*4);skid=new Float32Array(yp*4);side=new Float32Array(yp*4);geo=new Or;head=0;last=null;constructor(e){let t=new Uint32Array(yp*6);for(let e=0;e<yp;e++){let n=e*4,r=e*6;t[r]=n,t[r+1]=n+2,t[r+2]=n+1,t[r+3]=n+1,t[r+4]=n+2,t[r+5]=n+3}for(let e=0;e<yp;e++)this.side[e*4]=this.side[e*4+2]=0,this.side[e*4+1]=this.side[e*4+3]=1;this.born.fill(-1e9),this.geo.setIndex(new mr(t,1)),this.geo.setAttribute(`position`,new mr(this.pos,3).setUsage(Ge)),this.geo.setAttribute(`aBorn`,new mr(this.born,1).setUsage(Ge)),this.geo.setAttribute(`aDepth`,new mr(this.depth,1).setUsage(Ge)),this.geo.setAttribute(`aSkid`,new mr(this.skid,1).setUsage(Ge)),this.geo.setAttribute(`aSide`,new mr(this.side,1)),this.mesh=new Y(this.geo,e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1}clear(){this.born.fill(-1e9),this.head=0,this.last=null,this.geo.getAttribute(`aBorn`).needsUpdate=!0}break(){this.last=null}add(e,t,n,r,i,a,o,s,c){let l=i*.5,u=e-n*l,d=t-r*l,f=e+n*l,p=t+r*l,m={lx:u,ly:c(u,d)+.03,lz:d,rx:f,ry:c(f,p)+.03,rz:p,x:e,z:t,t:s,d:a,k:o},h=this.last;if(!h){this.last=m;return}let g=e-h.x,_=t-h.z,v=g*g+_*_;if(v>25){this.last=m;return}if(v<bp*bp)return;let y=this.head,b=y*4,x=b*3,S=this.pos;S[x]=h.lx,S[x+1]=h.ly,S[x+2]=h.lz,S[x+3]=h.rx,S[x+4]=h.ry,S[x+5]=h.rz,S[x+6]=m.lx,S[x+7]=m.ly,S[x+8]=m.lz,S[x+9]=m.rx,S[x+10]=m.ry,S[x+11]=m.rz,this.born[b]=this.born[b+1]=h.t,this.born[b+2]=this.born[b+3]=m.t,this.depth[b]=this.depth[b+1]=h.d,this.depth[b+2]=this.depth[b+3]=m.d,this.skid[b]=this.skid[b+1]=h.k,this.skid[b+2]=this.skid[b+3]=m.k,this.head=(y+1)%yp,this.last=m;for(let[e,t]of[[`position`,12],[`aBorn`,4],[`aDepth`,4],[`aSkid`,4]]){let n=this.geo.getAttribute(e);n.addUpdateRange(b*n.itemSize,t),n.needsUpdate=!0}}},Op=class{engine;world;parts=new Ep;grooves;trackMat;time=0;lastDir=0;lastSpeed=0;turnRate=0;decel=0;wasActive=!1;carry={cruise:0,carve:0,stop:0};surface=`powder`;surfaceTimer=0;constructor(t,n){this.engine=t,this.world=n,this.trackMat=gp({life:xp,far:140}),this.grooves=[new Dp(this.trackMat),new Dp(this.trackMat)];let r=n.groups.persistent;r.add(this.parts.points);for(let e of this.grooves)r.add(e.mesh);e.on(`location:loaded`,()=>{this.parts.clear();for(let e of this.grooves)e.clear();this.wasActive=!1}),e.on(`player:impact`,e=>{e.kind===`landing`&&this.landing(e.strength)})}ground=(e,t)=>this.world.terrain.heightAt(e,t);landing(e){let t=hd.player;if(!this.world.terrain||t.mode!==`ski`&&t.mode!==`snowboard`)return;let n=Sp[this.surface],r=Math.round((12+30*Math.min(1,e))*n*this.quality()),i=this.ground(t.position.x,t.position.z)+.1;for(let e=0;e<r;e++){let e=Math.random()*Math.PI*2,n=Tp(1.5,3.5);this.parts.emit(t.position.x+Math.cos(e)*.3,i,t.position.z+Math.sin(e)*.3,Math.cos(e)*n+t.velocity.x*.3,Tp(1,2.5),Math.sin(e)*n+t.velocity.z*.3,Tp(.25,.5),Tp(.7,1.3))}}quality(){return bd.graphics.quality===`low`?.5:1}update(e){if(!this.world.terrain||e<=0)return;this.time+=e,this.trackMat.uniforms.uTime.value=this.time;let t=this.engine.camera,n=this.engine.renderer.domElement.height||window.innerHeight;this.parts.mat.uniforms.uScale.value=n*.5*t.projectionMatrix.elements[5];let r=hd.player,i=hd.mode===`playing`&&(r.mode===`ski`||r.mode===`snowboard`),a=i&&r.grounded,o=r.velocity.x,s=r.velocity.z,c=Math.hypot(o,s);if(this.surfaceTimer-=e,i&&this.surfaceTimer<=0&&(this.surfaceTimer=.2,this.surface=this.world.terrain.surfaceAt(r.position.x,r.position.z)),!a){if(this.wasActive)for(let e of this.grooves)e.break();this.wasActive=!1,this.lastSpeed=c,this.turnRate=this.decel=0,this.parts.update(e,this.ground);return}let l=c>.5?Math.atan2(-o,-s):this.lastDir,u=this.wasActive&&c>.5?wp(l-this.lastDir)/e:0,d=this.wasActive?Math.max(0,(this.lastSpeed-c)/e):0,f=1-Math.exp(-10*e);this.turnRate+=(u-this.turnRate)*f,this.decel+=(d-this.decel)*f,this.lastDir=l,this.lastSpeed=c,this.wasActive=!0;let p=Sp[this.surface]*this.quality(),m=r.mode===`snowboard`,h=r.heading,g=-Math.sin(h),_=-Math.cos(h),v=-_,y=g,b=c>.3?o/c:g,x=c>.3?s/c:_,S=r.position.x,C=r.position.z,w=this.ground(S,C)+.06,T=Math.abs(this.turnRate)*c;for(this.carry.cruise+=e*Math.min(c,25)*2.2*p;this.carry.cruise>=1;){--this.carry.cruise;let e=m?Tp(-.2,.2):Math.random()<.5?-.13:.13;this.parts.emit(S-b*.7+v*e,w,C-x*.7+y*e,o*.25+Tp(-.4,.4),Tp(.4,1.2)+c*.03,s*.25+Tp(-.4,.4),Tp(.12,.22)*(this.surface===`powder`?1.4:1),Tp(.5,.9))}let E=Math.max(0,Math.min(1,(T-1.5)/8))*Math.min(1,c/5),D=this.turnRate>0?1:-1,O=-x*D,k=b*D;for(this.carry.carve+=e*E*120*p;this.carry.carve>=1;){--this.carry.carve;let e=Tp(-.6,.5),t=Tp(1.5,3.5)*(.6+E);this.parts.emit(S+b*e+O*.25,w,C+x*e+k*.25,O*t+o*.45,Tp(1.2,2.8)*(.7+E*.6),k*t+s*.45,Tp(.12,.26),Tp(.6,1.1))}let A=Math.max(0,Math.min(1,(this.decel-1.5)/6))*Math.min(1,c/2.5);for(this.carry.stop+=e*A*160*p;this.carry.stop>=1;){--this.carry.stop;let e=Tp(-.7,.7),t=b+O*e*.8,n=x+k*e*.8,r=Tp(1.5,4)*(.5+A)+c*.35;this.parts.emit(S+b*.4+v*Tp(-.35,.35),w,C+x*.4+y*Tp(-.35,.35),t*r,Tp(1.4,3.4)*(.6+A*.6),n*r,Tp(.16,.34),Tp(.7,1.4))}this.parts.update(e,this.ground);let ee=Cp[this.surface]*.9;if(ee<=0){for(let e of this.grooves)e.break();return}let te=c>1?Math.abs(Math.sin(wp(h-l))):0,j=Math.min(1,Math.max(Math.max(0,te-.12)*1.2,A*.95,E>.7?(E-.7)*.6:0)),M=.1+j*.85,ne=ee*(1-.35*j);m?(this.grooves[0].add(S,C,-x,b,.28+j*.9,ne,j,this.time,this.ground),this.grooves[1].break()):(this.grooves[0].add(S-v*.12,C-y*.12,-x,b,M,ne,j,this.time,this.ground),this.grooves[1].add(S+v*.12,C+y*.12,-x,b,M,ne,j,this.time,this.ground))}},kp=128,Ap=8,jp=2,Mp=560,Np=760,Pp=7;function Fp(e){return()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ip(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}function Lp(e){let t=[];if(e.length<2)return t;let n=t=>e[Math.max(0,Math.min(e.length-1,t))];for(let r=0;r<e.length-1;r++){let e=n(r-1),i=n(r),a=n(r+1),o=n(r+2),s=Math.hypot(a[0]-i[0],a[1]-i[1]),c=Math.max(1,Math.ceil(s/jp));for(let n=0;n<c;n++){let r=n/c,s=r*r,l=s*r,u=(e,t,n,i)=>.5*(2*t+(-e+n)*r+(2*e-5*t+4*n-i)*s+(-e+3*t-3*n+i)*l);t.push([u(e[0],i[0],a[0],o[0]),u(e[1],i[1],a[1],o[1])])}}return t.push(e[e.length-1]),t}var Rp=class{world;tracks=[];cells=new Map;built=new Map;mat=gp({life:1,far:520,widen:!0});group=new K;timer=0;constructor(e){this.world=e,this.group.name=`skier-tracks`}build(){this.clear(),this.world.groups.props.add(this.group);for(let e of this.world.location.runs)this.addRun(e);this.addFreeride();for(let e=0;e<this.tracks.length;e++){let t=this.tracks[e];for(let n=0;n+Pp<t.length;n+=Pp){let r=`${Math.floor(t[n]/kp)},${Math.floor(t[n+1]/kp)}`,i=this.cells.get(r);i||this.cells.set(r,i=[]),i.push([e,n])}}}clear(){for(let e of this.built.values())e.geometry.dispose(),e.removeFromParent();this.built.clear(),this.cells.clear(),this.tracks=[]}addRun(e){let t=Lp(e.path);if(t.length<10)return;let n=Fp(Ip(e.id)),r=t.length*jp,i=Math.max(3,Math.min(9,Math.round(r/350)+3)),a=e.groomed===!1?.9:.75;for(let r=0;r<i;r++)this.addRider(t,e.width,a,n,!0)}addFreeride(){let e=this.world.terrain,t=this.world.location,n=Fp(Ip(t.id+`:freeride`)),r=e.size/2-60,i=[];for(let e of t.lifts){let[t,r]=e.path[e.path.length-1];for(let e=0;e<24;e++){let e=n()*Math.PI*2,a=30+n()*500;i.push([t+Math.cos(e)*a,r+Math.sin(e)*a])}}for(let e of t.spawns)for(let t=0;t<8;t++){let t=n()*Math.PI*2,r=20+n()*300;i.push([e.x+Math.cos(t)*r,e.z+Math.sin(t)*r])}for(let e=0;e<600;e++)i.push([(n()*2-1)*r,(n()*2-1)*r]);let a=new U;for(let[t,r]of i){if(!e.inBounds(t,r,80))continue;let i=e.surfaceAt(t,r);if(i===`rock`||i===`ice`)continue;let o=[],s=t,c=r,l=0,u=0,d=Math.floor((250+n()*650)/jp);for(let t=0;t<d;t++){a.set(e.smoothHeightAt(s-3,c)-e.smoothHeightAt(s+3,c),6,e.smoothHeightAt(s,c-3)-e.smoothHeightAt(s,c+3)).normalize();let n=Math.hypot(a.x,a.z),r=Math.asin(Math.min(1,n))*57.3;if(r<6&&t>20||r>50||!e.inBounds(s,c,60)||n<1e-4)break;let i=a.x/n,d=a.z/n;l=l*.93+i*.07,u=u*.93+d*.07,t===0&&(l=i,u=d);let f=Math.hypot(l,u)||1;s+=l/f*jp,c+=u/f*jp,o.push([s,c])}if(!(o.length<30)){for(let e=0;e<3;e++)o=o.map((e,t)=>{if(t===0||t===o.length-1)return e;let n=o[t-1],r=o[t+1];return[(n[0]+e[0]*2+r[0])/4,(n[1]+e[1]*2+r[1])/4]});this.addRider(o,6+n()*10,.95,n,!1)}}}addRider(e,t,n,r,i){let a=r(),o=a<.42?`carver`:a<.82?`skidder`:`board`,s=i?Math.floor(r()*e.length*.35):0,c=i?Math.floor(e.length*(.6+r()*.4)):e.length,l=o===`skidder`?14+r()*12:20+r()*22,u=(r()-.5)*t*.6,d=Math.min(t*(.25+r()*.45),l*.22,t*.88-Math.abs(u)),f=r()*Math.PI*2,p=[],m=NaN,h=NaN;for(let i=s;i<c;i++){let a=e[Math.max(0,i-1)],g=e[Math.min(e.length-1,i+1)],_=g[0]-a[0],v=g[1]-a[1],y=Math.hypot(_,v)||1;_/=y,v/=y;let b=i*jp,x=Math.sin(b/l*Math.PI*2+f),S=Math.max(-t*.9,Math.min(t*.9,u+d*x)),C=e[i][0]-v*S,w=e[i][1]+_*S,T=o===`skidder`?Math.abs(x)**6*.85:0,E=Math.min(1,(i-s)/6,(c-i)/6);if(!Number.isNaN(m)){let e=C-m,t=w-h,i=Math.hypot(e,t)||1;e/=i,t/=i,p.push(C,w,e,t,T,n*E*(.8+r()*.2),+(o===`board`))}m=C,h=w}p.length>28&&this.tracks.push(new Float32Array(p))}buildCell(e){let t=this.cells.get(e);if(!t)return null;let n=this.world.terrain,r=[],i=[],a=[],o=[],s=[],c=[],l=(e,t,l,u,d,f,p,m,h,g,_,v)=>{let y=r.length/3,b=[[e-d[0]*p,t-d[1]*p],[e+d[0]*p,t+d[1]*p],[l-f[0]*m,u-f[1]*m],[l+f[0]*m,u+f[1]*m]];for(let[e,t]of b)r.push(e,n.heightAt(e,t)+.03,t);a.push(0,1,0,1),i.push(-d[0],p,-d[1],d[0],p,d[1],-f[0],m,-f[1],f[0],m,f[1]),o.push(h,h,g,g),s.push(_,_,v,v),c.push(y,y+2,y+1,y+1,y+2,y+3)};for(let[e,n]of t){let t=this.tracks[e],r=n+Pp;if(r+Pp>t.length)continue;let i=t[n],a=t[n+1],o=t[r],s=t[r+1],c=[-t[n+3],t[n+2]],u=[-t[r+3],t[r+2]],d=t[n+4],f=t[r+4],p=t[n+5]*(1-.35*d),m=t[r+5]*(1-.35*f);if(t[n+6]>.5)l(i,a,o,s,c,u,.15+d*.45,.15+f*.45,p,m,d,f);else{let e=(.1+d*.85)/2,t=(.1+f*.85)/2;for(let n of[-.12,.12])l(i+c[0]*n,a+c[1]*n,o+u[0]*n,s+u[1]*n,c,u,e,t,p,m,d,f)}}if(!r.length)return null;let u=new Or;u.setAttribute(`position`,new J(r,3)),u.setAttribute(`aSide`,new J(a,1)),u.setAttribute(`aAcross`,new J(i,3)),u.setAttribute(`aDepth`,new J(o,1)),u.setAttribute(`aSkid`,new J(s,1)),u.setAttribute(`aBorn`,new J(new Float32Array(r.length/3).fill(1e9),1)),u.setIndex(c),u.computeBoundingSphere();let d=new Y(u,this.mat);return d.renderOrder=1,d}update(e,t,n){if(!this.cells.size)return;this.mat.uniforms.uPix.value=2*Math.tan(V.degToRad(t.fov)/2)/Math.max(1,n);let r=t.position;if(this.timer-=e,this.timer>0)return;this.timer=.4;let i=Math.floor(r.x/kp),a=Math.floor(r.z/kp),o=Math.ceil(Mp/kp),s=0;for(let e=-5;e<=o&&s<Ap;e++)for(let t=-5;t<=o&&s<Ap;t++){let n=`${i+t},${a+e}`;if(this.built.has(n)||!this.cells.has(n))continue;let o=(i+t+.5)*kp-r.x,c=(a+e+.5)*kp-r.z;if(Math.hypot(o,c)>Mp)continue;let l=this.buildCell(n);l&&(this.built.set(n,l),this.group.add(l),s++)}for(let[e,t]of this.built){let[n,i]=e.split(`,`).map(Number);Math.hypot((n+.5)*kp-r.x,(i+.5)*kp-r.z)>Np&&(t.geometry.dispose(),t.removeFromParent(),this.built.delete(e))}}},zp=class{cell=32;grid=new Map;k(e,t){return(e+32768)*65536+(t+32768)}clear(){this.grid.clear()}add(e){let t=this.k(Math.floor(e.x/this.cell),Math.floor(e.z/this.cell)),n=this.grid.get(t);n||this.grid.set(t,n=[]),n.push(e)}nearby(e,t,n,r=[]){r.length=0;let i=this.cell,a=Math.floor((e-n)/i),o=Math.floor((e+n)/i),s=Math.floor((t-n)/i),c=Math.floor((t+n)/i),l=n*n;for(let n=s;n<=c;n++)for(let i=a;i<=o;i++){let a=this.grid.get(this.k(i,n));if(a)for(let n of a){let i=n.x-e,a=n.z-t;i*i+a*a<=l&&r.push(n)}}return r}},Bp=class{engine;terrain;far=null;location;locations=Od;obstacles=new zp;groups={terrain:new K,props:new K,resort:new K,persistent:new K};sunDirection=new U(.4,.6,.3).normalize();env;terrainRenderer;props;spray;skierTracks;providers=[];padProviders=[];lastZone=void 0;zoneTimer=0;constructor(t){this.engine=t;for(let[e,n]of Object.entries(this.groups))n.name=`world.${e}`,t.scene.add(n);this.env=new uf(t,this),this.terrainRenderer=new Zd(t,this),this.props=new Pf(t,this),this.spray=new Op(t,this),this.skierTracks=new Rp(this),t.pipeline=new Zf(t),t.resize(),t.addSystem({name:`world`,order:200,update:e=>this.update(e)}),e.on(`player:teleport`,e=>this.warmup(e.x,e.z)),e.on(`checkpoint:teleport`,e=>this.warmup(e.position[0],e.position[2]))}addLocationDataProvider(e){this.providers.push(e)}addTerrainPadProvider(e){this.padProviders.push(e)}warmup(e,t){this.terrain&&(this.terrainRenderer.warmup(e,t),this.props.refresh())}async loadLocation(t,n){let r=kd(t);if(!r)throw Error(`Unknown location ${t}`);let i=r=>{n?.(r),e.emit(`location:loading`,{id:t,progress:r})};hd.setMode(`loading`),i(.02);let a=513,o=null,s=null;try{let[e,n]=await Promise.all([fetch(`./terrain/${t}.json`),fetch(`./terrain/${t}.bin`)]);if(e.ok&&n.ok){s=await e.json();let t=await n.arrayBuffer(),r=new Uint16Array(t);a=s.res,o=new Float32Array(r.length);let i=s.maxH-s.minH;for(let e=0;e<r.length;e++)o[e]=s.minH+r[e]/65535*i}}catch(e){console.warn(`[world] baked terrain missing, using procedural`,e)}if(this.far=null,s?.far)try{let e=await fetch(`./terrain/${t}.far.bin`);if(e.ok){let t=new Uint16Array(await e.arrayBuffer()),n=s.far,r=new Float32Array(t.length),i=n.maxH-n.minH;for(let e=0;e<t.length;e++)r[e]=n.minH+t[e]/65535*i;this.far={res:n.res,size:n.size,data:r}}}catch{}if(i(.35),o||=Hd(r,a),s){let e=e=>Ed(e[0],e[1],r.lat,r.lon);r.runs=(s.runs??[]).map(t=>({id:t.id,name:t.name,difficulty:t.difficulty,path:t.ll.map(e),width:t.width??22,groomed:t.groomed})),r.lifts.length||(r.lifts=(s.lifts??[]).map(t=>({id:t.id,name:t.name,type:t.type,path:t.ll.map(e)}))),r.lodges.length||(r.lodges=(s.lodges??[]).map(t=>{let[n,r]=e([t.lat,t.lon]);return{id:t.id,name:t.name,x:n,z:r}}))}for(let e of this.providers)try{let t=e(r);t?.runs?.length&&(r.runs=t.runs),t?.lifts?.length&&(r.lifts=t.lifts),t?.lodges?.length&&(r.lodges=t.lodges)}catch(e){console.error(`[world] location data provider failed`,e)}this.groups.terrain.clear(),this.groups.props.clear(),this.groups.resort.clear(),this.obstacles.clear(),this.location=r,this.terrain=new Id(r.size,a,o,r);for(let e of this.padProviders)try{let t=e(r);t?.length&&this.terrain.addPads(t)}catch(e){console.error(`[world] terrain pad provider failed`,e)}for(let e of mf(r))for(let t=0;t<e.path.length-1;t++)this.terrain.addQuietZone(e.path[t][0],e.path[t][1],e.path[t+1][0],e.path[t+1][1],40);for(let e of r.lodges)this.terrain.addQuietZone(e.x,e.z,e.x,e.z,35);for(let e of r.lifts)for(let[t,n]of[e.path[0],e.path[e.path.length-1]])this.terrain.addQuietZone(t,n,t,n,35);for(let e of r.spawns)this.terrain.addQuietZone(e.x,e.z,e.x,e.z,20);hd.locationId=t,xd.clearForLocation(),this.env.setLocation(r),i(.5),await this.terrainRenderer.build(e=>i(.5+e*.3)),await this.props.build(e=>i(.8+e*.19)),this.groups.props.add(hp(this)),this.groups.props.add(Of(this)),this.skierTracks.build();let c=this.spawnPosition();this.warmup(c.x,c.z),this.lastZone=void 0,i(1),e.emit(`location:loaded`,{id:t})}spawnPosition(e){let t=this.location.spawns.find(t=>t.id===e)??this.location.spawns[0],{x:n,z:r}=this.safeSpot(t?.x??0,t?.z??0);return{x:n,y:this.terrain.heightAt(n,r),z:r,heading:t?.heading??this.downhillHeading(n,r)}}safeSpot(e,t,n=220){let r=this.terrain;if(!r)return{x:e,z:t};let i=[],a={x:e,z:t},o=1/0;for(let s=0;s<=n;s+=s<20?4:8){let n=s===0?1:Math.max(8,Math.round(2*Math.PI*s/8));for(let c=0;c<n;c++){let l=c/n*Math.PI*2,u=e+Math.cos(l)*s,d=t+Math.sin(l)*s;if(!r.inBounds(u,d,30))continue;let f=r.slopeAt(u,d);for(let[e,t]of[[6,0],[-6,0],[0,6],[0,-6]])f=Math.max(f,r.slopeAt(u+e,d+t));let p=r.groomFactor(u,d)>.35?26:17,m=!1;for(let e of this.obstacles.nearby(u,d,8,i))if(Math.hypot(e.x-u,e.z-d)<e.radius+3){m=!0;break}if(!m&&f<=p)return{x:u,z:d};let h=f+(m?100:0)+s*.05;h<o&&(o=h,a={x:u,z:d})}}return a}downhillHeading(e,t){let n=this.terrain.normalAt(e,t);return Math.atan2(-n.x,-n.z)}update(t){if(this.terrain){if(this.zoneTimer-=t,this.zoneTimer<=0&&hd.mode===`playing`){this.zoneTimer=.25;let t=hd.player.position,n=this.terrain.runAt(t.x,t.z),r=this.terrain.difficultyAt(t.x,t.z),i=n?n.id:`off:${r}`;i!==this.lastZone&&(this.lastZone=i,e.emit(`zone:entered`,{runId:n?.id??null,difficulty:r,name:n?.name??null}))}this.env.update(t),this.terrainRenderer.update(t),this.props.update(t),this.spray.update(t),this.skierTracks.update(t,this.engine.camera,this.engine.renderer.domElement.height)}}};function Vp(e){let{engine:t,input:n,state:r}=e,i=0,a=-.2,o=!0,s=t.camera;t.renderer.domElement.addEventListener(`click`,()=>{o&&t.renderer.domElement.requestPointerLock()}),e.bus.on(`location:loaded`,()=>{let t=e.world.spawnPosition();s.position.set(t.x,t.y+40,t.z),i=t.heading});let c=new U,l=new U;return t.addSystem({name:`debug-fly`,order:450,update(t){if(!o||r.mode!==`playing`)return;i-=n.mouseDX*.0022,a=V.clamp(a-n.mouseDY*.0022,-1.5,1.5),s.quaternion.setFromEuler(new ln(a,i,0,`YXZ`));let u=(n.held(`ShiftLeft`)?400:60)*t;s.getWorldDirection(c),l.crossVectors(c,s.up).normalize(),n.held(`KeyW`)&&s.position.addScaledVector(c,u),n.held(`KeyS`)&&s.position.addScaledVector(c,-u),n.held(`KeyD`)&&s.position.addScaledVector(l,u),n.held(`KeyA`)&&s.position.addScaledVector(l,-u),n.held(`KeyE`)&&(s.position.y+=u),n.held(`KeyQ`)&&(s.position.y-=u);let d=e.world.terrain.heightAt(s.position.x,s.position.z)+1.7;s.position.y<d&&(s.position.y=d),r.player.position.copy(s.position),r.player.altitude=s.position.y,r.player.heading=i}}),{setEnabled(e){o=e}}}function Q(e,t=null,...n){let[r,...i]=e.split(`.`),[a,o]=r.split(`#`),s=document.createElement(a||`div`);if(o&&(s.id=o),i.length&&(s.className=i.join(` `)),t)for(let[e,n]of Object.entries(t))n!=null&&n!==!1&&(e.startsWith(`on`)&&typeof n==`function`?s.addEventListener(e.slice(2),n):e===`html`?s.innerHTML=n:e===`style`&&typeof n==`object`?Object.assign(s.style,n):e===`class`?s.className+=` `+n:s.setAttribute(e,n===!0?``:String(n)));for(let e of n)e!=null&&e!==!1&&s.append(typeof e==`string`?document.createTextNode(e):e);return s}function Hp(){return new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(()=>e())))}function Up(e){return new Promise(t=>setTimeout(t,e))}function Wp(e,t){let n=Q(`button.cs-toggle`,{role:`switch`,"aria-checked":String(e)}),r=t=>{e=t,n.classList.toggle(`is-on`,t),n.setAttribute(`aria-checked`,String(t))};return r(e),n.addEventListener(`click`,()=>{r(!e),t(e)}),n}function Gp(e,t,n){let r=e.map(e=>typeof e==`string`?{value:e,label:e.replace(/-/g,` `)}:e),i=Q(`div.cs-seg`),a=Q(`i.cs-seg-thumb`);i.append(a);let o=r.map(e=>{let t=Q(`button`,{type:`button`,onclick:()=>{i.set(e.value),n(e.value)}},e.label);return i.append(t),t});return i.set=e=>{t=e,o.forEach((t,n)=>t.classList.toggle(`is-on`,r[n].value===e));let n=r.findIndex(t=>t.value===e),i=()=>{let e=o[n];e?(a.style.left=e.offsetLeft+`px`,a.style.width=e.offsetWidth+`px`):a.style.width=`0`};i(),requestAnimationFrame(i)},requestAnimationFrame(()=>i.set(t)),new ResizeObserver(()=>i.set(t)).observe(i),i}function Kp(e,t,n){let r=t.format??(e=>String(Math.round(e*100))+`%`),i=Q(`input`,{type:`range`,min:t.min,max:t.max,step:t.step??.01,value:e}),a=Q(`output`),o=Q(`div.cs-slider`,null,i,a);return o.set=e=>{i.value=String(e);let n=(e-t.min)/(t.max-t.min)*100;i.style.setProperty(`--p`,n+`%`),a.textContent=r(e)},o.set(e),i.addEventListener(`input`,()=>{let e=parseFloat(i.value);o.set(e),n(e)}),o}function qp(e,t,n){return Q(`div.cs-row`,null,Q(`div.cs-row-label`,null,e,n?Q(`small`,null,n):null),t)}var Jp=(e,t=`0 0 400 260`)=>`<svg viewBox="${t}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${e}</svg>`,Yp={play:Jp(`
    <defs>
      <linearGradient id="pSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1b2a4a"/><stop offset=".55" stop-color="#e9876a"/><stop offset="1" stop-color="#ffd3a1"/>
      </linearGradient>
      <linearGradient id="pSnow" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#b9c8de"/>
      </linearGradient>
      <linearGradient id="pFar" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7b6a8f"/><stop offset="1" stop-color="#c49aa0"/>
      </linearGradient>
    </defs>
    <rect width="400" height="260" fill="url(#pSky)"/>
    <circle cx="300" cy="120" r="26" fill="#fff1d6" opacity=".9"/>
    <path d="M0 170 L70 105 L120 140 L190 70 L250 130 L310 95 L400 150 L400 260 L0 260Z" fill="url(#pFar)"/>
    <path d="M190 70 L215 95 L200 92 L185 104 L172 90Z" fill="#fff" opacity=".85"/>
    <path d="M0 260 L0 200 Q120 150 230 120 Q320 100 400 135 L400 260Z" fill="url(#pSnow)"/>
    <path d="M335 128 C300 150 250 160 230 185 C210 210 150 220 90 260" fill="none" stroke="#9fb3cf" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/>
    <g transform="translate(330 118) rotate(-18)">
      <rect x="-14" y="10" width="28" height="2.5" rx="1" fill="#1d1d1d"/>
      <path d="M-4 -14 L4 -14 L6 2 L2 10 L-4 10 L-6 0Z" fill="#e2483d"/>
      <circle cx="0" cy="-19" r="5" fill="#f2f2f2"/>
      <path d="M-6 -4 L-16 6 M6 -4 L14 8" stroke="#222" stroke-width="2" stroke-linecap="round"/>
    </g>`),settings:Jp(`
    <defs>
      <linearGradient id="sBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0f1a2b"/><stop offset="1" stop-color="#22395a"/>
      </linearGradient>
    </defs>
    <rect width="400" height="260" fill="url(#sBg)"/>
    <g opacity=".18" stroke="#9cc4ff" fill="none">
      ${Array.from({length:9},(e,t)=>`<path d="M0 ${40+t*26} Q200 ${10+t*26} 400 ${50+t*26}"/>`).join(``)}
    </g>
    <g transform="translate(200 130)">
      <g fill="#dfe9f7">
        ${Array.from({length:8},(e,t)=>`<rect x="-11" y="-74" width="22" height="26" rx="4" transform="rotate(${t*45})"/>`).join(``)}
        <circle r="56"/>
      </g>
      <circle r="24" fill="#22395a"/>
      <circle r="24" fill="none" stroke="#7fb0ff" stroke-width="3"/>
    </g>
    <g fill="#fff" opacity=".7">
      <circle cx="60" cy="50" r="2"/><circle cx="330" cy="70" r="1.5"/><circle cx="90" cy="200" r="1.5"/><circle cx="350" cy="210" r="2"/>
    </g>`),customize:Jp(`
    <defs>
      <linearGradient id="cBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#2a1b3d"/><stop offset="1" stop-color="#55306b"/>
      </linearGradient>
      <linearGradient id="cLens" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffd166"/><stop offset=".5" stop-color="#ff7b54"/><stop offset="1" stop-color="#b5179e"/>
      </linearGradient>
    </defs>
    <rect width="400" height="260" fill="url(#cBg)"/>
    <circle cx="200" cy="150" r="150" fill="#fff" opacity=".04"/>
    <path d="M110 150 Q110 52 200 52 Q290 52 290 150 L290 166 L110 166Z" fill="#f4f4f6"/>
    <path d="M128 96 Q200 70 272 96" stroke="#d0d0d8" stroke-width="4" fill="none"/>
    <rect x="112" y="128" width="176" height="60" rx="28" fill="#1b1b22"/>
    <rect x="120" y="134" width="160" height="48" rx="24" fill="url(#cLens)"/>
    <path d="M136 146 Q160 138 190 142" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55" fill="none"/>
    <rect x="96" y="150" width="18" height="12" rx="3" fill="#1b1b22"/><rect x="286" y="150" width="18" height="12" rx="3" fill="#1b1b22"/>
    <g opacity=".9">
      <circle cx="330" cy="40" r="9" fill="#e2483d"/><circle cx="330" cy="66" r="9" fill="#3a86ff"/>
      <circle cx="356" cy="40" r="9" fill="#ffbe0b"/><circle cx="356" cy="66" r="9" fill="#06d6a0"/>
    </g>`),map:Jp(`
    <defs>
      <linearGradient id="mBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e8eef5"/><stop offset="1" stop-color="#c7d5e6"/>
      </linearGradient>
    </defs>
    <rect width="400" height="260" fill="url(#mBg)"/>
    <g fill="none" stroke="#7d93ad" stroke-width="1.4" opacity=".7">
      <path d="M150 130 m-110 0 a110 80 0 1 0 220 0 a110 80 0 1 0 -220 0"/>
      <path d="M150 130 m-85 0 a85 60 0 1 0 170 0 a85 60 0 1 0 -170 0"/>
      <path d="M155 125 m-60 0 a60 42 0 1 0 120 0 a60 42 0 1 0 -120 0"/>
      <path d="M160 120 m-36 0 a36 25 0 1 0 72 0 a36 25 0 1 0 -72 0"/>
      <path d="M163 117 m-14 0 a14 10 0 1 0 28 0 a14 10 0 1 0 -28 0"/>
      <path d="M310 200 m-80 0 a80 55 0 1 0 160 0 a80 55 0 1 0 -160 0"/>
      <path d="M315 196 m-50 0 a50 34 0 1 0 100 0 a50 34 0 1 0 -100 0"/>
      <path d="M318 192 m-22 0 a22 15 0 1 0 44 0 a22 15 0 1 0 -44 0"/>
    </g>
    <path d="M60 230 C120 200 140 160 163 117" stroke="#2a9d5c" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M210 240 C230 190 200 160 163 117" stroke="#1f6feb" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M163 117 C250 120 290 160 318 192" stroke="#111" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="7 5"/>
    <g transform="translate(318 170)">
      <path d="M0 22 C-14 4 -14 -4 -14 -8 A14 14 0 1 1 14 -8 C14 -4 14 4 0 22Z" fill="#e2483d"/>
      <circle cy="-8" r="5" fill="#fff"/>
    </g>`),resume:Jp(`
    <defs>
      <linearGradient id="rBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5aa9e6"/><stop offset="1" stop-color="#d7ecff"/>
      </linearGradient>
    </defs>
    <rect width="400" height="260" fill="url(#rBg)"/>
    <path d="M0 260 L0 160 L90 90 L160 150 L240 60 L320 140 L400 100 L400 260Z" fill="#fff"/>
    <path d="M240 60 L262 86 L248 82 L232 96 L222 80Z" fill="#dbe8f7"/>
    <circle cx="200" cy="120" r="34" fill="#0f1a2b" opacity=".55"/><path d="M190 104 L218 120 L190 136Z" fill="#fff"/>`),quit:Jp(`
    <rect width="400" height="260" fill="#2b2f36"/>
    <path d="M0 260 L0 190 L120 120 L200 170 L300 110 L400 170 L400 260Z" fill="#3a404a"/>
    <path d="M170 90 L230 90 M200 70 L200 150" stroke="#fff" stroke-width="0" />
    <g transform="translate(200 120)" stroke="#e9eef5" stroke-width="10" stroke-linecap="round" fill="none">
      <path d="M-20 -40 A44 44 0 1 0 20 -40"/><path d="M0 -56 L0 -14"/>
    </g>`)},Xp=e=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,Zp={back:Xp(`<path d="M15 18l-6-6 6-6"/>`),close:Xp(`<path d="M6 6l12 12M18 6L6 18"/>`),monitor:Xp(`<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>`),keyboard:Xp(`<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>`),speaker:Xp(`<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13"/>`),sliders:Xp(`<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>`),pin:Xp(`<path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>`),flag:Xp(`<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>`),mountain:Xp(`<path d="M3 20l6-10 4 6 3-4 5 8z"/><path d="M8 12l1-2 1.5 2.2"/>`),reset:Xp(`<path d="M3 12a9 9 0 109-9 9.7 9.7 0 00-6.7 2.8L3 8"/><path d="M3 3v5h5"/>`),ski:Xp(`<path d="M4 20L20 4M8 21L21 8"/>`),board:Xp(`<rect x="3" y="9" width="18" height="6" rx="3" transform="rotate(-30 12 12)"/>`),boot:Xp(`<path d="M7 3h6v8l6 3v5H5V3z"/><path d="M5 17h14"/>`),camera:Xp(`<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>`),lift:Xp(`<path d="M2 4l20 3M12 5.5V12"/><rect x="7" y="12" width="10" height="6" rx="1.5"/>`)},Qp={green:{label:`Beginner`,svg:`<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="11" fill="#2bb24c" stroke="#fff" stroke-width="2"/></svg>`},blue:{label:`Intermediate`,svg:`<svg viewBox="0 0 30 30"><rect x="5" y="5" width="20" height="20" rx="2" fill="#1f6feb" stroke="#fff" stroke-width="2"/></svg>`},black:{label:`Advanced`,svg:`<svg viewBox="0 0 30 30"><rect x="7" y="7" width="16" height="16" fill="#111" stroke="#fff" stroke-width="2" transform="rotate(45 15 15)"/></svg>`},"double-black":{label:`Expert`,svg:`<svg viewBox="0 0 30 30"><g stroke="#fff" stroke-width="1.6" fill="#111"><rect x="2" y="9" width="11" height="11" transform="rotate(45 7.5 14.5)"/><rect x="16" y="9" width="11" height="11" transform="rotate(45 21.5 14.5)"/></g></svg>`},"terrain-park":{label:`Terrain park`,svg:`<svg viewBox="0 0 30 30"><rect x="4" y="6" width="22" height="18" rx="4" fill="#ff8a00" stroke="#fff" stroke-width="2"/><path d="M9 19h12M11 19c0-4 8-4 8 0" stroke="#fff" stroke-width="2" fill="none"/></svg>`},"off-piste":{label:`Off-piste`,svg:`<svg viewBox="0 0 30 30"><path d="M15 3L28 26H2z" fill="#f4d03f" stroke="#111" stroke-width="2" stroke-linejoin="round"/><path d="M15 11v7M15 21v.5" stroke="#111" stroke-width="2.4" stroke-linecap="round"/></svg>`}},$p={green:`Green circle`,blue:`Blue square`,black:`Black diamond`,"double-black":`Double black`,"terrain-park":`Park`,"off-piste":`Backcountry`},em={forward:`Lean forward / Walk`,back:`Brake / Backflip in air`,left:`Carve left`,right:`Carve right`,jump:`Jump (hold to charge)`,crouch:`Crouch / Tuck`,camera:`First / third person`,checkpoint:`Set checkpoint`,gotoCheckpoint:`Go to checkpoint`,reset:`Reset to safe spot`,map:`Map & fast travel`,interact:`Interact / board lift`,toggleSkis:`Take off / put on skis`,pause:`Pause`,skip:`Skip / time-lapse lift`},tm=[{title:`Riding`,actions:[`forward`,`back`,`left`,`right`,`crouch`,`jump`]},{title:`Mountain`,actions:[`checkpoint`,`gotoCheckpoint`,`reset`,`toggleSkis`,`interact`,`skip`]},{title:`Interface`,actions:[`camera`,`map`,`pause`]}],nm={low:{shadows:!1,viewDistance:.6,resolutionScale:.6,postFX:!1,vegetationDensity:.4},medium:{shadows:!0,viewDistance:.85,resolutionScale:.8,postFX:!0,vegetationDensity:.7},high:{shadows:!0,viewDistance:1,resolutionScale:1,postFX:!0,vegetationDensity:1},ultra:{shadows:!0,viewDistance:1.6,resolutionScale:1,postFX:!0,vegetationDensity:1.4}};function rm(e){return e?e.startsWith(`Key`)?e.slice(3):e.startsWith(`Digit`)?e.slice(5):{Space:`Space`,ShiftLeft:`L Shift`,ShiftRight:`R Shift`,ControlLeft:`L Ctrl`,ControlRight:`R Ctrl`,AltLeft:`L Alt`,AltRight:`R Alt`,Escape:`Esc`,Tab:`Tab`,Enter:`Enter`,Backspace:`Backspace`,ArrowUp:`↑`,ArrowDown:`↓`,ArrowLeft:`←`,ArrowRight:`→`,CapsLock:`Caps`}[e]??e:`—`}var im=270,am=56,om=2*Math.PI*am,sm=om*im/360,cm=class{ctx;el;speedNum;speedUnit;arc;run;runName;runSub;runIcon;chips;alt;charge;chargeFill;crosshair;prompt;toasts;trick;fps;shownSpeed=0;lastDiff=``;lastRun=``;lastChips=``;visible=!1;zoneTimer=0;constructor(e){this.ctx=e,this.speedNum=Q(`b`,null,`0`),this.speedUnit=Q(`span`,null,`km/h`);let t=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);t.setAttribute(`viewBox`,`0 0 132 132`);let n=135*Math.PI/180,r=405*Math.PI/180,i=e=>`${66+am*Math.cos(e)} ${66+am*Math.sin(e)}`,a=`M ${i(n)} A ${am} ${am} 0 1 1 ${i(r)}`;t.innerHTML=`
      <defs><linearGradient id="csSpeedGrad" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#7fb7ff"/><stop offset=".7" stop-color="#ffffff"/><stop offset="1" stop-color="#ffb36b"/></linearGradient></defs>
      <path class="arc-bg" d="${a}" fill="none" stroke-width="5" stroke-linecap="round"/>
      <path class="arc-fg" d="${a}" fill="none" stroke-width="5" stroke-linecap="round" stroke-dasharray="${sm} ${om}" stroke-dashoffset="${sm}"/>`,this.arc=t.querySelector(`.arc-fg`);let o=Q(`div.cs-speedo`,null,Q(`div.cs-speedo-read`,null,this.speedNum,this.speedUnit));o.prepend(t),this.runIcon=Q(`div.cs-diff`),this.runName=Q(`div.cs-run-name`),this.runSub=Q(`div.cs-run-sub`),this.run=Q(`div.cs-run.is-empty`,null,this.runIcon,Q(`div`,null,this.runName,this.runSub)),this.chips=Q(`div.cs-chips`),this.alt=Q(`div.cs-alt`),this.chargeFill=Q(`i`),this.charge=Q(`div.cs-charge`,null,this.chargeFill),this.crosshair=Q(`div.cs-crosshair`),this.prompt=Q(`div.cs-prompt`),this.toasts=Q(`div.cs-toasts`),this.trick=Q(`div.cs-trick`),this.fps=Q(`div.cs-fps`),this.el=Q(`div.cs-hud.is-hidden`,null,this.run,this.chips,this.alt,o,this.charge,this.crosshair,this.prompt,this.trick,this.fps);let{bus:s}=e;s.on(`ui:toast`,e=>this.toast(e.text,e.ms)),s.on(`checkpoint:set`,()=>this.toast(`Checkpoint set`,1800,Zp.flag)),s.on(`checkpoint:teleport`,()=>this.toast(`Back at checkpoint`,1600,Zp.reset)),s.on(`player:reset`,()=>this.toast(`Back to last safe spot`,1600,Zp.reset)),s.on(`player:trick`,e=>this.showTrick(e.name,e.score)),s.on(`zone:entered`,()=>{this.zoneTimer=0}),s.on(`lift:board`,()=>this.showPrompt(`<span class="cs-kbd">${rm(e.settings.controls.keys.skip)}</span> Hold to time-lapse the ride`,5e3))}get toastLayer(){return this.toasts}setVisible(e){this.visible=e,this.el.classList.toggle(`is-hidden`,!e)}toast(e,t=2200,n=``){let r=Q(`div.cs-toast`,{html:n},e);for(this.toasts.append(r);this.toasts.childElementCount>3;)this.toasts.firstElementChild.remove();setTimeout(()=>{r.classList.add(`is-out`),setTimeout(()=>r.remove(),380)},t)}showPrompt(e,t=3e3){this.prompt.innerHTML=e,this.prompt.classList.add(`is-on`),clearTimeout(this.prompt._t),this.prompt._t=setTimeout(()=>this.prompt.classList.remove(`is-on`),t)}showTrick(e,t){this.trick.innerHTML=``,this.trick.append(e,Q(`small`,null,t?`+${Math.round(t)}`:``)),this.trick.classList.remove(`is-pop`),this.trick.offsetWidth,this.trick.classList.add(`is-pop`)}update(e){if(!this.visible)return;let{state:t,world:n,settings:r,input:i,engine:a}=this.ctx,o=t.player,s=r.data.ui?.units===`imperial`,c=1-Math.exp(-e*10);this.shownSpeed+=(o.speedKmh-this.shownSpeed)*c;let l=s?this.shownSpeed*.621371:this.shownSpeed;this.speedNum.textContent=String(Math.round(l)),this.speedUnit.textContent=s?`mph`:`km/h`;let u=Math.min(1,this.shownSpeed/120);if(this.arc.setAttribute(`stroke-dashoffset`,String(sm*(1-u))),this.zoneTimer-=e,this.zoneTimer<=0){if(this.zoneTimer=.2,(o.mode===`ski`||o.mode===`snowboard`||o.mode===`air`)&&t.locationId){let e=n.terrain.runAt(o.position.x,o.position.z),t=e?.difficulty??n.terrain.difficultyAt(o.position.x,o.position.z),r=t,i=e?.name||(e?$p[t]:`Off-piste`);(r!==this.lastDiff||i!==this.lastRun)&&(this.lastDiff=r,this.lastRun=i,this.runIcon.innerHTML=Qp[t]?.svg??``,this.runName.textContent=i,this.runSub.textContent=e?$p[t]:`${$p[t]} terrain`,this.run.animate([{opacity:.4,transform:`translateY(-4px)`},{opacity:1,transform:`none`}],{duration:350,easing:`cubic-bezier(.22,1,.36,1)`})),this.run.classList.remove(`is-empty`)}else this.run.classList.add(`is-empty`);let e=s?Math.round(o.altitude*3.28084).toLocaleString()+` ft`:Math.round(o.altitude).toLocaleString()+` m`;this.alt.innerHTML=`<b>${e}</b>${n.location?.name??``}`;let i=o.equipment===`snowboard`?Zp.board:Zp.ski,c=`${o.mode}|${o.equipment}|${o.cameraMode}`;if(c!==this.lastChips){this.lastChips=c;let e=o.mode===`walk`?`On foot`:o.mode===`lift`?`On lift`:o.mode===`lodge`?`Lodge`:o.equipment===`snowboard`?`Board`:`Ski`,t=o.mode===`walk`?Zp.boot:o.mode===`lift`?Zp.lift:i;this.chips.replaceChildren(Q(`div.cs-chip`,{html:t},e),Q(`div.cs-chip`,{html:Zp.camera},o.cameraMode===`first`?`1st`:`3rd`))}this.fps.textContent=r.data.ui?.showFps?`${a.fps.toFixed(0)} fps`:``}let d=i.heldFor(`jump`),f=d>.12&&o.grounded&&o.mode!==`walk`;this.charge.classList.toggle(`is-on`,f),f&&(this.chargeFill.style.width=Math.min(1,+d)*100+`%`),this.crosshair.classList.toggle(`is-on`,o.cameraMode===`first`)}},lm=[`Hold Space to charge a jump. Release at the lip for more air.`,`Hold S in the air to throw a backflip.`,`Press C to drop a checkpoint anywhere on the mountain.`,`Press R to return to your last safe spot after a wipeout.`,`Press T to click out of your skis and explore on foot.`,`Press V to switch between first and third person.`,`Press M to open the map and fast travel.`,`Press F on a chairlift to skip ahead.`],um=`
<svg viewBox="0 0 1600 500" preserveAspectRatio="none" aria-hidden="true">
  <defs>
    <linearGradient id="csLf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3d63"/><stop offset="1" stop-color="#16233d"/></linearGradient>
    <linearGradient id="csLn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9f1fb"/><stop offset="1" stop-color="#8ea6c6"/></linearGradient>
  </defs>
  <g class="far"><path d="M-100 500 L-100 300 L120 170 L260 260 L460 90 L640 240 L820 130 L1000 250 L1180 110 L1380 230 L1700 140 L1700 500Z" fill="url(#csLf)" opacity=".85"/>
  <path d="M460 90 L500 130 L478 126 L455 144 L432 120Z M1180 110 L1218 146 L1196 142 L1175 160 L1152 136Z" fill="#cfdcef" opacity=".6"/></g>
  <g class="near"><path d="M-100 500 L-100 380 L200 300 L420 360 L700 250 L980 350 L1250 280 L1700 360 L1700 500Z" fill="url(#csLn)"/></g>
</svg>`,dm=`<svg class="cs-logo-mark" viewBox="0 0 64 40" aria-hidden="true"><path d="M2 38L22 8l9 13 7-9 24 26z" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/><path d="M17 16l5-8 5 7" fill="none" stroke="#7fb7ff" stroke-width="2.4" stroke-linejoin="round"/></svg>`,fm=class{el;fill;pct;status;hint;footer;hintTimer=0;shown=0;constructor(){this.fill=Q(`div.cs-progress-fill`),this.pct=Q(`span`,null,`0%`),this.status=Q(`span`,null,`Preparing`),this.hint=Q(`div.cs-hint`),this.footer=Q(`div`,{style:{height:`60px`,display:`grid`,placeItems:`center`}},Q(`div.cs-progress`,null,Q(`div.cs-progress-track`,null,this.fill),Q(`div.cs-progress-label`,null,this.status,this.pct))),this.el=Q(`div.cs-screen.cs-loading`,null,Q(`div.cs-backdrop`),Q(`div.cs-loading-peaks`,{html:um}),Q(`div.cs-logo`,{html:`${dm}<h1>Claude's Slopes</h1><p>Free-roam mountain</p>`}),this.footer,this.hint),this.rotateHint()}rotateHint(){let e=lm[Math.floor(Math.random()*lm.length)];this.hint.style.opacity=`0`,setTimeout(()=>{this.hint.textContent=e,this.hint.style.opacity=`1`},400),this.hintTimer=window.setTimeout(()=>this.rotateHint(),4200)}setProgress(e,t){let n=Math.max(this.shown,Math.min(1,e));this.shown=n,this.fill.style.width=n*100+`%`,this.pct.textContent=Math.round(n*100)+`%`,t&&(this.status.textContent=t)}waitForStart(){return this.footer.replaceChildren(Q(`div.cs-press`,null,`Press any key`)),new Promise(e=>{let t=()=>{window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`pointerdown`,t,!0),e()};window.addEventListener(`keydown`,t,!0),window.addEventListener(`pointerdown`,t,!0)})}dispose(){clearTimeout(this.hintTimer)}};function pm(e){let t=Q(`div.cs-tiles`+(e.pause?`.is-pause`:``));return e.tiles.forEach((e,n)=>{let r=Q(`button.cs-tile`+(e.big?`.is-big`:``),{type:`button`,"data-id":e.id,onclick:e.onClick},Q(`div.cs-tile-art`,{html:e.art}),Q(`div.cs-tile-label`,null,Q(`strong`,null,e.title),Q(`span`,null,e.sub)));r.style.transitionDelay=`${80+n*60}ms`,r.addEventListener(`transitionend`,()=>{r.style.transitionDelay=`0ms`},{once:!0}),t.append(r)}),Q(`div.cs-screen.cs-menu`,null,Q(`div.cs-backdrop`+(e.pause?``:`.is-solid`)),Q(`div.cs-menu-head`,null,Q(`h1`,null,e.title),Q(`p`,null,e.subtitle)),e.footer?Q(`div.cs-menu-foot`,null,e.footer):null,t)}function mm(e,t,n,r){return Q(`div.cs-screen`,null,Q(`div.cs-backdrop`),Q(`div.cs-panel`,null,Q(`div.cs-panel-head`,null,Q(`button.cs-icon-btn`,{type:`button`,"aria-label":`Back`,html:Zp.back,onclick:t}),Q(`h2`,null,e),r??null,Q(`button.cs-icon-btn`,{type:`button`,"aria-label":`Close`,html:Zp.close,onclick:t})),n))}var hm=class{settings;onBack;el;content;nav;tab=`graphics`;listening=null;constructor(e,t){this.settings=e,this.onBack=t,this.content=Q(`div.cs-content`),this.nav=Q(`nav.cs-nav`);let n=[{id:`graphics`,label:`Graphics`,icon:Zp.monitor},{id:`controls`,label:`Controls`,icon:Zp.keyboard},{id:`audio`,label:`Audio`,icon:Zp.speaker},{id:`interface`,label:`Interface`,icon:Zp.sliders}];for(let e of n)this.nav.append(Q(`button`,{type:`button`,"data-tab":e.id,onclick:()=>this.show(e.id)},Q(`span.cs-nav-thumb`,{html:e.icon}),e.label));this.el=mm(`Settings`,()=>this.close(),Q(`div.cs-panel-body`,null,this.nav,this.content)),this.show(`graphics`),window.addEventListener(`keydown`,this.onKey,!0)}close(){this.stopListening(),this.onBack()}dispose(){window.removeEventListener(`keydown`,this.onKey,!0)}show(e){this.stopListening(),this.tab=e,this.nav.querySelectorAll(`button`).forEach(t=>t.classList.toggle(`is-active`,t.dataset.tab===e));let t=Q(`div.cs-page`);e===`graphics`&&this.graphics(t),e===`controls`&&this.controls(t),e===`audio`&&this.audio(t),e===`interface`&&this.iface(t),this.content.replaceChildren(t),this.content.scrollTop=0}graphics(e){let t=this.settings,n=t.graphics;e.append(Q(`div.cs-group-title`,null,`Quality`),qp(`Preset`,Gp([`low`,`medium`,`high`,`ultra`],n.quality,e=>{t.set(`graphics.quality`,e);for(let[n,r]of Object.entries(nm[e]))t.set(`graphics.${n}`,r);setTimeout(()=>this.show(`graphics`),180)}),`Sets everything below in one go`),qp(`Render scale`,Kp(n.resolutionScale,{min:.5,max:1,step:.05,format:e=>Math.round(e*100)+`%`},e=>t.set(`graphics.resolutionScale`,e)),`Lower for a smoother frame rate`),qp(`View distance`,Kp(n.viewDistance,{min:.5,max:2,step:.05,format:e=>e.toFixed(2)+`×`},e=>t.set(`graphics.viewDistance`,e))),qp(`Trees & vegetation`,Kp(n.vegetationDensity,{min:0,max:1.5,step:.05},e=>t.set(`graphics.vegetationDensity`,e))),Q(`div.cs-group-title`,null,`Effects`),qp(`Shadows`,Wp(n.shadows,e=>t.set(`graphics.shadows`,e))),qp(`Post-processing`,Wp(n.postFX,e=>t.set(`graphics.postFX`,e)),`Bloom, color grading, impact effects`),Q(`div.cs-group-title`,null,`Camera`),qp(`Field of view`,Kp(n.fov,{min:55,max:100,step:1,format:e=>e+`°`},e=>t.set(`graphics.fov`,e))))}controls(e){let t=this.settings,n=t.controls;e.append(Q(`div.cs-group-title`,null,`Mouse`),qp(`Look sensitivity`,Kp(n.mouseSensitivity,{min:.1,max:3,step:.05,format:e=>e.toFixed(2)+`×`},e=>t.set(`controls.mouseSensitivity`,e))),qp(`Invert vertical look`,Wp(n.invertY,e=>t.set(`controls.invertY`,e))));let r=new Set(tm.flatMap(e=>e.actions)),i=Object.keys(gd).filter(e=>!r.has(e)),a=i.length?[...tm,{title:`Other`,actions:i}]:tm;for(let t of a){e.append(Q(`div.cs-group-title`,null,t.title));for(let r of t.actions){let t=Q(`button.cs-key`,{type:`button`,"data-action":r},rm(n.keys[r]));t.addEventListener(`click`,()=>this.listen(r,t)),e.append(qp(em[r]??r,t))}}let o=(e,t)=>qp(e,Q(`span.cs-key`,{style:{opacity:`.75`}},t));e.append(Q(`div.cs-group-title`,null,`Tricks (in the air)`),o(`Backflip`,rm(n.keys.back)),o(`Frontflip`,rm(n.keys.forward)),o(`Spin`,`${rm(n.keys.left)} / ${rm(n.keys.right)}`),o(`Grab`,rm(n.keys.crouch)),Q(`div.cs-group-title`,null,`Other`),o(`Switch skis / snowboard (when stopped)`,`B`),o(`Run (on foot)`,rm(n.keys.crouch)),Q(`div.cs-actions`,null,Q(`button.cs-btn`,{type:`button`,onclick:()=>{t.set(`controls.keys`,{...gd}),this.show(`controls`)}},`Reset keys`))),this.markConflicts()}listen(e,t){this.stopListening(),this.listening={action:e,btn:t},t.classList.add(`is-listening`),t.textContent=`Press a key`}stopListening(){if(!this.listening)return;let{action:e,btn:t}=this.listening;t.classList.remove(`is-listening`),t.textContent=rm(this.settings.controls.keys[e]),this.listening=null}bind(e,t){let n={...this.settings.controls.keys},r=Object.keys(n).find(r=>r!==e&&n[r]===t);r&&(n[r]=n[e]),n[e]=t,this.listening=null,this.settings.set(`controls.keys`,n),this.content.querySelectorAll(`.cs-key`).forEach(e=>{e.classList.remove(`is-listening`),e.textContent=rm(n[e.dataset.action])}),this.markConflicts()}markConflicts(){let e=this.settings.controls.keys,t={};Object.values(e).forEach(e=>t[e]=(t[e]??0)+1),this.content.querySelectorAll(`.cs-key`).forEach(n=>{n.classList.toggle(`is-conflict`,t[e[n.dataset.action]]>1)})}onKey=e=>{this.el.isConnected&&(this.listening?(e.preventDefault(),e.stopPropagation(),e.code===`Escape`&&this.listening.action!==`pause`?this.stopListening():this.bind(this.listening.action,e.code)):e.code===`Escape`&&(e.stopPropagation(),this.close()))};audio(e){let t=this.settings,n=t.data.audio,r=(e,r)=>qp(r,Kp(n[e]??.8,{min:0,max:1},n=>t.set(`audio.${e}`,n)));e.append(Q(`div.cs-group-title`,null,`Volume`),r(`master`,`Master`),r(`music`,`Music`),r(`sfx`,`Effects`),r(`ambience`,`Wind & ambience`))}iface(e){let t=this.settings,n=t.data.ui??{};e.append(Q(`div.cs-group-title`,null,`HUD`),qp(`Units`,Gp([{value:`metric`,label:`km/h · m`},{value:`imperial`,label:`mph · ft`}],n.units??`metric`,e=>t.set(`ui.units`,e))),qp(`Show HUD`,Wp(n.hudVisible!==!1,e=>t.set(`ui.hudVisible`,e))),qp(`Show FPS`,Wp(!!n.showFps,e=>t.set(`ui.showFps`,e))),Q(`div.cs-actions`,null,Q(`button.cs-btn`,{type:`button`,onclick:()=>{t.reset(`graphics`),t.reset(`controls`),t.reset(`audio`),t.set(`ui`,{}),this.show(this.tab)}},`Reset all settings`)))}},gm=[{value:`#f4ece1`,label:`Cream`},{value:`#e8796b`,label:`Cozy coral`},{value:`#f4b183`,label:`Peach`},{value:`#b8a4d9`,label:`Lavender`},{value:`#7fa8e0`,label:`Periwinkle`},{value:`#2f3b5c`,label:`Dusk navy`},{value:`#d7263d`,label:`Race red`},{value:`#f46036`,label:`Sunset orange`},{value:`#f2c14e`,label:`Mustard`},{value:`#3bb273`,label:`Pine green`},{value:`#1b998b`,label:`Glacier teal`},{value:`#2e86de`,label:`Sky blue`},{value:`#2e294e`,label:`Midnight`},{value:`#8e44ad`,label:`Ultraviolet`},{value:`#ff6fb5`,label:`Bubblegum`},{value:`#f5f5f0`,label:`Powder white`},{value:`#8a8d91`,label:`Slate grey`},{value:`#1c1c1e`,label:`Black`}],_m=[{id:`name`,label:`Name`,group:`Rider`,type:`text`,maxLength:16},{id:`equipment`,label:`Ride`,group:`Rider`,type:`choice`,options:[{value:`ski`,label:`Skis`,icon:`ski`},{value:`snowboard`,label:`Snowboard`,icon:`snowboard`}]},{id:`stance`,label:`Board stance`,group:`Rider`,type:`choice`,options:[{value:`regular`,label:`Regular`},{value:`goofy`,label:`Goofy`}]},{id:`build`,label:`Build`,group:`Rider`,type:`choice`,options:[{value:`slim`,label:`Slim`},{value:`regular`,label:`Regular`},{value:`broad`,label:`Broad`}]},{id:`height`,label:`Height`,group:`Rider`,type:`slider`,min:.9,max:1.1,step:.01},{id:`skinTone`,label:`Skin tone`,group:`Rider`,type:`color`,options:[{value:`#f6d7c3`,label:`Porcelain`},{value:`#eac0a0`,label:`Light`},{value:`#d6a07c`,label:`Medium`},{value:`#b97b56`,label:`Tan`},{value:`#8d5a3b`,label:`Brown`},{value:`#5c3a26`,label:`Deep`}]},{id:`hairColor`,label:`Hair`,group:`Rider`,type:`color`,options:[{value:`#1c1714`,label:`Black`},{value:`#3b2a20`,label:`Dark brown`},{value:`#7a4a24`,label:`Brown`},{value:`#c58b4a`,label:`Auburn`},{value:`#e4c27a`,label:`Blonde`},{value:`#9a9a9a`,label:`Grey`}]},{id:`jacketStyle`,label:`Jacket`,group:`Outfit`,type:`choice`,options:[{value:`shell`,label:`Shell`},{value:`puffer`,label:`Puffer`},{value:`anorak`,label:`Anorak`}]},{id:`jacketColor`,label:`Jacket colour`,group:`Outfit`,type:`color`,options:gm},{id:`jacketAccent`,label:`Accent colour`,group:`Outfit`,type:`color`,options:gm},{id:`pantsColor`,label:`Pants colour`,group:`Outfit`,type:`color`,options:[{value:`#4f5f8a`,label:`Twilight blue`},{value:`#2f3b5c`,label:`Dusk navy`},{value:`#1c1c1e`,label:`Black`},{value:`#3a3f47`,label:`Charcoal`},{value:`#5b6b4f`,label:`Olive`},{value:`#c2b280`,label:`Sand`},{value:`#24435e`,label:`Navy`},{value:`#8a8d91`,label:`Slate grey`},{value:`#f5f5f0`,label:`White`},{value:`#d7263d`,label:`Red`},{value:`#2e86de`,label:`Blue`}]},{id:`gloveColor`,label:`Gloves`,group:`Outfit`,type:`color`,options:gm},{id:`bootColor`,label:`Boots`,group:`Outfit`,type:`color`,options:gm},{id:`backpack`,label:`Backpack`,group:`Outfit`,type:`toggle`},{id:`headwear`,label:`Headwear`,group:`Head`,type:`choice`,options:[{value:`helmet`,label:`Helmet`},{value:`beanie`,label:`Beanie`},{value:`none`,label:`None`}]},{id:`headwearColor`,label:`Headwear colour`,group:`Head`,type:`color`,options:gm},{id:`goggleLens`,label:`Goggle lens`,group:`Head`,type:`color`,options:[{value:`#ffc96b`,label:`Sunrise`},{value:`#ff8a00`,label:`Fire`},{value:`#2fa8ff`,label:`Ice blue`},{value:`#36d39a`,label:`Emerald`},{value:`#c86bff`,label:`Violet`},{value:`#ffd23f`,label:`Gold`},{value:`#202428`,label:`Smoke`}]},{id:`skiColor`,label:`Ski colour`,group:`Gear`,type:`color`,options:gm},{id:`boardColor`,label:`Board colour`,group:`Gear`,type:`color`,options:gm}],vm={name:`Rider`,equipment:`ski`,build:`regular`,height:1,skinTone:`#c68863`,hairColor:`#3b2a20`,jacketStyle:`shell`,jacketColor:`#e8796b`,jacketAccent:`#2f3b5c`,pantsColor:`#4f5f8a`,gloveColor:`#2f3b5c`,bootColor:`#f5f5f0`,headwear:`beanie`,headwearColor:`#f4ece1`,goggleLens:`#ffc96b`,backpack:!1,skiColor:`#7fa8e0`,boardColor:`#7fa8e0`,stance:`regular`},ym=[{id:`classic`,label:`Patroller`,config:{equipment:`ski`,jacketColor:`#d7263d`,jacketAccent:`#f5f5f0`,pantsColor:`#1c1c1e`,headwear:`helmet`,headwearColor:`#1c1c1e`,goggleLens:`#ff8a00`,skiColor:`#d7263d`,backpack:!0}},{id:`park`,label:`Park rat`,config:{equipment:`snowboard`,jacketStyle:`anorak`,jacketColor:`#3bb273`,jacketAccent:`#f2c14e`,pantsColor:`#c2b280`,headwear:`beanie`,headwearColor:`#f46036`,goggleLens:`#c86bff`,boardColor:`#8e44ad`,backpack:!1}},{id:`freeride`,label:`Big mountain`,config:{equipment:`ski`,jacketStyle:`shell`,jacketColor:`#f46036`,jacketAccent:`#2e294e`,pantsColor:`#24435e`,headwear:`helmet`,headwearColor:`#f5f5f0`,goggleLens:`#2fa8ff`,skiColor:`#1c1c1e`,backpack:!0}},{id:`retro`,label:`Retro`,config:{equipment:`ski`,jacketStyle:`puffer`,jacketColor:`#ff6fb5`,jacketAccent:`#1b998b`,pantsColor:`#f5f5f0`,headwear:`beanie`,headwearColor:`#1b998b`,goggleLens:`#ffd23f`,skiColor:`#f2c14e`,backpack:!1}},{id:`stealth`,label:`Stealth`,config:{equipment:`snowboard`,jacketStyle:`puffer`,jacketColor:`#1c1c1e`,jacketAccent:`#8a8d91`,pantsColor:`#1c1c1e`,headwear:`helmet`,headwearColor:`#1c1c1e`,goggleLens:`#202428`,boardColor:`#1c1c1e`,backpack:!1}}];function bm(){let e=bd.data.character??{},t={...vm,...e},n=t=>typeof e[t]==`string`?e[t]:void 0;return n(`body`)===`a`&&(t.build=e.build?t.build:`regular`),n(`body`)===`b`&&(t.build=`slim`),n(`helmetColor`)&&(t.headwearColor=n(`helmetColor`)),n(`goggleColor`)&&(t.goggleLens=n(`goggleColor`)),n(`gearColor`)&&(t.skiColor=e.skiColor?t.skiColor:n(`gearColor`),t.boardColor=e.boardColor?t.boardColor:n(`gearColor`)),t.equipment!==`ski`&&t.equipment!==`snowboard`&&(t.equipment=`ski`),t.height=Math.min(1.1,Math.max(.9,Number(t.height)||1)),t}function xm(e){let t={...bm(),...e};return bd.set(`character`,t),t}function Sm(e){let t=ym.find(t=>t.id===e);return xm(t?t.config:{})}function Cm(){let e=e=>e[Math.random()*e.length|0],t=t=>{let n=_m.find(e=>e.id===t);return n&&`options`in n?e(n.options).value:void 0},n={};for(let e of _m)e.type===`color`||e.type===`choice`?n[e.id]=t(e.id):e.type===`toggle`?n[e.id]=Math.random()<.4:e.type===`slider`&&(n[e.id]=+(e.min+Math.random()*(e.max-e.min)).toFixed(2));return xm(n)}function wm(){return`
<svg class="cs-preview-fallback" viewBox="0 0 200 400" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="100" cy="384" rx="70" ry="8" fill="#000" opacity=".3"/>
  <g data-k="gear">
    <rect class="ski-l" x="58" y="366" width="12" height="26" rx="5" fill="var(--gear)" transform="rotate(-4 64 380)"/>
    <rect class="ski-r" x="130" y="366" width="12" height="26" rx="5" fill="var(--gear)" transform="rotate(4 136 380)"/>
    <rect class="board" x="34" y="364" width="132" height="22" rx="11" fill="var(--gear)" style="display:none"/>
  </g>
  <path d="M70 250 L64 368 L88 368 L98 270 L102 270 L112 368 L136 368 L130 250Z" fill="var(--pants)"/>
  <rect x="62" y="356" width="28" height="16" rx="5" fill="#2b2f36"/><rect x="110" y="356" width="28" height="16" rx="5" fill="#2b2f36"/>
  <path d="M62 132 Q100 118 138 132 L146 260 Q100 270 54 260Z" fill="var(--jacket)"/>
  <path d="M100 128 L100 262" stroke="#000" stroke-opacity=".18" stroke-width="2"/>
  <path class="body-b" d="M62 132 Q100 118 138 132 L142 190 Q100 200 58 190Z" fill="#fff" opacity=".0"/>
  <path d="M62 136 L36 232 L50 238 L74 160Z" fill="var(--jacket)"/><path d="M138 136 L164 232 L150 238 L126 160Z" fill="var(--jacket)"/>
  <circle cx="42" cy="240" r="11" fill="var(--glove)"/><circle cx="158" cy="240" r="11" fill="var(--glove)"/>
  <rect x="88" y="104" width="24" height="24" rx="6" fill="var(--skin)"/>
  <ellipse cx="100" cy="82" rx="30" ry="32" fill="var(--skin)"/>
  <path class="hair" d="M72 92 Q66 120 78 128 L78 92Z M128 92 Q134 120 122 128 L122 92Z" fill="var(--hair)"/>
  <path d="M68 80 Q68 42 100 42 Q132 42 132 80 L132 86 L68 86Z" fill="var(--helmet)"/>
  <rect x="68" y="72" width="64" height="22" rx="10" fill="#1b1b22"/>
  <rect x="72" y="75" width="56" height="16" rx="8" fill="var(--goggle)"/>
  <path d="M78 80 Q90 77 102 79" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".55" fill="none"/>
  <path d="M90 104 Q100 110 110 104" stroke="#000" stroke-opacity=".2" stroke-width="2" fill="none"/>
</svg>`}var Tm=class{onBack;el;preview;fallback;side;tabs;group;disposePreview=null;groups;constructor(e,t,n){this.onBack=t,this.groups=[...new Set(_m.map(e=>e.group))],this.group=this.groups[0],this.preview=Q(`div.cs-cust-preview`),this.fallback=Q(`div`,{style:{height:`100%`,display:`grid`,placeItems:`center`},html:wm()});let r=Q(`div.cs-preview-slot`);if(this.preview.append(this.fallback,r),n){let e=n(r);this.disposePreview=typeof e==`function`?e:null,r.childElementCount&&(this.fallback.style.display=`none`)}this.preview.append(Q(`div.cs-preview-hint`,null,n?`Drag to rotate`:``)),this.tabs=Q(`div.cs-cust-tabs`),this.side=Q(`div.cs-cust-side`);let i=Q(`div.cs-cust-right`,null,this.tabs,this.side,Q(`div.cs-cust-foot`,null,Q(`button.cs-btn`,{type:`button`,onclick:()=>{Cm(),this.renderGroup(),this.paint()}},`Randomize`),Q(`button.cs-btn.is-primary`,{type:`button`,onclick:()=>this.onBack()},`Done`)));this.el=mm(`Customize rider`,()=>this.onBack(),Q(`div.cs-cust`,null,this.preview,i)),this.renderTabs(),this.renderGroup(),this.paint()}get cfg(){return bm()}set(e,t=!1){xm(e),this.paint(),t&&this.renderGroup()}renderTabs(){let e=[`Presets`,...this.groups];this.tabs.replaceChildren(Gp(e.map(e=>({value:e,label:e})),this.group,e=>{this.group=e,this.renderGroup()}))}renderGroup(){let e=Q(`div.cs-page`),t=this.cfg;if(this.group===`Presets`){let n=Q(`div.cs-presets`);for(let e of ym){let r={...t,...e.config},i=Q(`button.cs-preset`,{type:`button`,onclick:()=>{Sm(e.id),this.paint()}},Q(`span.cs-preset-dots`,null,...[r.jacketColor,r.pantsColor,r.headwearColor,r.equipment===`snowboard`?r.boardColor:r.skiColor].map(e=>Q(`i`,{style:{background:e}}))),Q(`b`,null,e.label),Q(`small`,null,r.equipment===`snowboard`?`Snowboard`:`Skis`));n.append(i)}e.append(Q(`div.cs-group-title`,null,`Ready-made looks`),n)}else for(let n of _m.filter(e=>e.group===this.group))this.visible(n,t)&&e.append(Q(`div.cs-row`,null,Q(`div.cs-row-label`,null,n.label),this.control(n,t)));this.side.replaceChildren(e)}visible(e,t){return e.id===`stance`||e.id===`boardColor`?t.equipment===`snowboard`:e.id===`skiColor`?t.equipment===`ski`:e.id!==`headwearColor`||t.headwear!==`none`}control(e,t){let n=t[e.id];switch(e.type){case`choice`:return Gp(e.options.map(e=>({value:e.value,label:e.label})),String(n),t=>this.set({[e.id]:t},e.id===`equipment`||e.id===`headwear`));case`color`:{let t=Q(`div.cs-swatches`);for(let r of e.options){let i=Q(`button.cs-swatch`,{type:`button`,title:r.label,"aria-label":`${e.label}: ${r.label}`,style:{background:r.value}});String(n).toLowerCase()===r.value.toLowerCase()&&i.classList.add(`is-on`),i.addEventListener(`click`,()=>{t.querySelectorAll(`.is-on`).forEach(e=>e.classList.remove(`is-on`)),i.classList.add(`is-on`),this.set({[e.id]:r.value})}),t.append(i)}return t}case`slider`:return Kp(Number(n),{min:e.min,max:e.max,step:e.step,format:t=>e.id===`height`?(1.78*t).toFixed(2)+` m`:t.toFixed(2)},t=>this.set({[e.id]:t}));case`toggle`:return Wp(!!n,t=>this.set({[e.id]:t}));case`text`:{let t=Q(`input.cs-text`,{type:`text`,maxlength:e.maxLength,value:String(n??``),spellcheck:`false`});return t.addEventListener(`change`,()=>this.set({[e.id]:t.value.trim()||`Rider`})),t.addEventListener(`keydown`,e=>e.stopPropagation()),t}}}paint(){let e=this.cfg,t=this.fallback.style;t.setProperty(`--skin`,e.skinTone),t.setProperty(`--hair`,e.hairColor),t.setProperty(`--jacket`,e.jacketColor),t.setProperty(`--pants`,e.pantsColor),t.setProperty(`--helmet`,e.headwear===`none`?e.hairColor:e.headwearColor),t.setProperty(`--goggle`,e.goggleLens),t.setProperty(`--glove`,e.gloveColor);let n=e.equipment===`snowboard`;t.setProperty(`--gear`,n?e.boardColor:e.skiColor),this.fallback.querySelectorAll(`.ski-l,.ski-r`).forEach(e=>e.style.display=n?`none`:``),this.fallback.querySelector(`.board`).style.display=n?``:`none`;let r=this.fallback.querySelector(`svg`),i=e.build===`slim`?.9:e.build===`broad`?1.1:1;r.style.transform=`scale(${i}, ${e.height})`,r.style.transition=`transform .4s cubic-bezier(.22,1,.36,1)`}dispose(){this.disposePreview?.()}},Em={whistler:[{name:`Whistler Mountain`,lat:50.07,lon:-122.956,sub:`2182 m`},{name:`Blackcomb Mountain`,lat:50.083,lon:-122.876,sub:`2284 m`},{name:`Fitzsimmons Creek`,lat:50.099,lon:-122.937}]},Dm={green:`#3faa5c`,blue:`#3b7be0`,black:`#232838`,"double-black":`#232838`,"terrain-park":`#f08a2c`},Om=`#d0483f`,km=`#3a3f52`,Am=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},jm=e=>{let t=0;for(let n=1;n<e.length;n++)t+=Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]);return t};function Mm(e,t){let n=jm(e)*t,r=0;for(let t=1;t<e.length;t++){let i=Math.hypot(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]);if(r+i>=n&&i>0){let a=(n-r)/i;return[e[t-1][0]+(e[t][0]-e[t-1][0])*a,e[t-1][1]+(e[t][1]-e[t-1][1])*a]}r+=i}return e[e.length-1]}function Nm(e,t,n){let r=1/0;for(let i=1;i<e.length;i++){let[a,o]=e[i-1],[s,c]=e[i],l=s-a,u=c-o,d=l*l+u*u||1,f=Math.max(0,Math.min(1,((t-a)*l+(n-o)*u)/d));r=Math.min(r,Math.hypot(t-a-l*f,n-o-u*f))}return r}var Pm=e=>e.type===`gondola`||e.type===`tram`,Fm=class e{ctx;on;el;cv;g;labelLayer;arrow;zoomReadout;loc;size;W=1;H=1;dpr=1;view={x:0,z:0,s:.1};target={x:0,z:0,s:.1};fitView={x:0,z:0,s:.1};minS=.02;maxS=2;t1=.14;t2=.26;lod=0;labels=[];runPaths=new Map;liftPaths=new Map;hover=null;selected=null;dirty=!0;raf=0;lastT=0;ro;pointers=new Map;dragMoved=0;fling={vx:0,vz:0};lastMove={t:0,x:0,y:0};pinch=null;placed=!1;static shadeCache=new Map;constructor(e,t){this.ctx=e,this.on=t,this.loc=e.world.location,this.size=e.world.terrain.size||this.loc.size,this.cv=Q(`canvas.cs-tmap-canvas`),this.g=this.cv.getContext(`2d`),this.labelLayer=Q(`div.cs-tmap-labels`),this.arrow=Q(`div.cs-tmap-me`,{html:`<svg viewBox="0 0 20 20" width="22" height="22"><path d="M10 1 L17 18 L10 14 L3 18Z" fill="#fff" stroke="#e2483d" stroke-width="1.8" stroke-linejoin="round"/></svg>`}),this.zoomReadout=Q(`div.cs-tmap-scale`);let n=(e,t,n)=>Q(`button.cs-tmap-btn`,{type:`button`,"aria-label":t,title:t,html:e,onclick:e=>{e.stopPropagation(),n()}}),r=Q(`div.cs-tmap-controls`,null,n(`<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>`,`Zoom in`,()=>this.zoomBy(1.8)),n(`<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>`,`Zoom out`,()=>this.zoomBy(1/1.8)),n(`<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>`,`Whole resort`,()=>this.home()),n(`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>`,`Find me`,()=>this.findMe()));this.el=Q(`div.cs-tmap`,null,this.cv,this.labelLayer,this.arrow,r,this.zoomReadout,this.legend()),this.buildPaths(),this.buildLabels(),this.bindInput(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(this.el),window.addEventListener(`keydown`,this.onKey),this.lastT=performance.now(),this.raf=requestAnimationFrame(this.tick)}dispose(){cancelAnimationFrame(this.raf),this.ro.disconnect(),window.removeEventListener(`keydown`,this.onKey)}setSelected(e,t=!1){if(this.selected=e,this.dirty=!0,this.labels.forEach(t=>t.el.classList.toggle(`is-sel`,!!e&&!!t.sel&&Im(t.sel,e))),t&&e){let t=e.kind===`run`?e.run.path:e.lift.path;this.frame(t,Math.max(this.target.s,this.t2*1.15))}}resize(){let e=this.el.getBoundingClientRect();if(e.width<2||e.height<2)return;this.W=e.width,this.H=e.height,this.dpr=Math.min(2,window.devicePixelRatio||1),this.cv.width=Math.round(this.W*this.dpr),this.cv.height=Math.round(this.H*this.dpr),this.cv.style.width=this.W+`px`,this.cv.style.height=this.H+`px`;let t=[];for(let e of this.loc.runs)t.push(...e.path);for(let e of this.loc.lifts)t.push(...e.path);for(let e of this.loc.spawns)t.push([e.x,e.z]);let n=-this.size/4,r=this.size/4,i=-this.size/4,a=this.size/4;t.length&&(n=Math.min(...t.map(e=>e[0])),r=Math.max(...t.map(e=>e[0])),i=Math.min(...t.map(e=>e[1])),a=Math.max(...t.map(e=>e[1])));let o=1.18,s=Math.min(this.W/((r-n)*o||1),this.H/((a-i)*o||1));this.fitView={x:(n+r)/2,z:(i+a)/2,s},this.minS=Math.min(s*.8,Math.min(this.W,this.H)/this.size),this.t1=Math.max(.14,s*1.35),this.t2=Math.max(.26,this.t1*1.75),this.maxS=Math.max(1.8,this.t2*4),this.placed||(this.placed=!0,this.view={...this.fitView,s:s*.92},this.target={...this.fitView}),this.clampView(this.target),this.clampView(this.view),this.dirty=!0}clampView(e){e.s=Math.min(this.maxS,Math.max(this.minS,e.s));let t=this.size/2;e.x=Math.min(t,Math.max(-t,e.x)),e.z=Math.min(t,Math.max(-t,e.z))}home(){this.target={...this.fitView},this.fling.vx=this.fling.vz=0}findMe(){let e=this.ctx.state.player.position;this.target={x:e.x,z:e.z,s:Math.max(this.target.s,this.t2*1.1)},this.clampView(this.target)}frame(e,t){let n=e.map(e=>e[0]),r=e.map(e=>e[1]),i=Math.min(...n),a=Math.max(...n),o=Math.min(...r),s=Math.max(...r),c=Math.min(this.W*.7/Math.max(1,a-i),this.H*.7/Math.max(1,s-o));this.target={x:(i+a)/2,z:(o+s)/2,s:Math.max(t,Math.min(c,this.maxS))},this.clampView(this.target)}zoomBy(e,t=this.W/2,n=this.H/2){let r=this.target,i=r.x+(t-this.W/2)/r.s,a=r.z+(n-this.H/2)/r.s,o=Math.min(this.maxS,Math.max(this.minS,r.s*e));r.x=i-(t-this.W/2)/o,r.z=a-(n-this.H/2)/o,r.s=o,this.clampView(r)}toScreen(e,t,n=this.view){return[(e-n.x)*n.s+this.W/2,(t-n.z)*n.s+this.H/2]}toWorld(e,t,n=this.view){return[n.x+(e-this.W/2)/n.s,n.z+(t-this.H/2)/n.s]}tick=e=>{let t=Math.min(.05,(e-this.lastT)/1e3);if(this.lastT=e,!this.pointers.size&&(Math.abs(this.fling.vx)>.5||Math.abs(this.fling.vz)>.5)){this.target.x+=this.fling.vx*t,this.target.z+=this.fling.vz*t;let e=Math.exp(-t*5);this.fling.vx*=e,this.fling.vz*=e,this.clampView(this.target)}let n=1-Math.exp(-t*11),r=this.view,i=this.target,a=Math.log(r.s)+(Math.log(i.s)-Math.log(r.s))*n,o=Math.exp(a),s=r.x+(i.x-r.x)*n,c=r.z+(i.z-r.z)*n;Math.abs(o-r.s)/r.s>1e-4||Math.abs(s-r.x)*r.s>.05||Math.abs(c-r.z)*r.s>.05?(r.s=o,r.x=s,r.z=c,this.dirty=!0):(r.s!==i.s||r.x!==i.x||r.z!==i.z)&&(r.s=i.s,r.x=i.x,r.z=i.z,this.dirty=!0),this.dirty&&(this.dirty=!1,this.draw(),this.layoutLabels());let l=this.ctx.state.player.position,[u,d]=this.toScreen(l.x,l.z);this.arrow.style.transform=`translate(${u.toFixed(1)}px,${d.toFixed(1)}px) rotate(${-this.ctx.state.player.heading}rad)`,this.raf=requestAnimationFrame(this.tick)};buildPaths(){for(let e of this.loc.runs){if(e.path.length<2)continue;let t=new Path2D;e.path.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),this.runPaths.set(e,t)}for(let e of this.loc.lifts){if(e.path.length<2)continue;let t=new Path2D;e.path.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),this.liftPaths.set(e,t)}}draw(){let{g:e,view:t,dpr:n}=this,r=t.s;e.setTransform(n,0,0,n,0,0),e.fillStyle=`#e4e9dc`,e.fillRect(0,0,this.W,this.H),e.setTransform(n*r,0,0,n*r,n*(this.W/2-t.x*r),n*(this.H/2-t.z*r)),e.imageSmoothingEnabled=!0,e.imageSmoothingQuality=`high`;let[i,a]=this.shade();e.drawImage(i,-this.size/2,-this.size/2,this.size,this.size),e.globalAlpha=1-.75*Am(this.t2,this.t2*3,r),e.drawImage(a,-this.size/2,-this.size/2,this.size,this.size),e.globalAlpha=1,e.lineCap=`round`,e.lineJoin=`round`;let o=1/r,s=.4+.55*Am(this.t1*.6,this.t1*1.4,r),c=.1+.9*Am(this.t1*.7,this.t1*1.05,r),l=(t,n,r,i)=>{e.globalAlpha=.85,e.strokeStyle=i,e.lineWidth=n+9*o,e.setLineDash([]),e.stroke(r)};for(let[t,n]of this.runPaths){let i=Im(this.selected,{kind:`run`,run:t}),a=Im(this.hover,{kind:`run`,run:t}),c=(r<this.t2?1.6+1.2*Am(this.t1*.75,this.t2,r):Math.min(11,Math.max(3,t.width*r*.55)))*o;(i||a)&&l(null,c,n,i?`rgba(255,196,120,.95)`:`rgba(255,255,255,.9)`),e.globalAlpha=s*.85,e.setLineDash([]),e.strokeStyle=`#fbfaf6`,e.lineWidth=c+2.2*o,e.stroke(n),e.globalAlpha=i||a?1:s,e.strokeStyle=Dm[t.difficulty]??`#fff`,e.lineWidth=c,t.difficulty===`double-black`&&e.setLineDash([7*o,4*o]),e.stroke(n),t.difficulty===`terrain-park`&&r>this.t2&&(e.setLineDash([+o,9*o]),e.strokeStyle=`#fff`,e.lineWidth=c*.5,e.stroke(n))}e.setLineDash([]);let u=[...this.liftPaths].sort((e,t)=>Number(Pm(e[0]))-Number(Pm(t[0])));for(let[t,n]of u){let i=Pm(t),a=Im(this.selected,{kind:`lift`,lift:t}),s=Im(this.hover,{kind:`lift`,lift:t}),u=i?1:c;if(u<.02&&!a)continue;let d=(i?3.2:1.9)*o;(a||s)&&l(null,d,n,a?`rgba(255,196,120,.95)`:`rgba(255,255,255,.9)`),e.globalAlpha=u,e.strokeStyle=`#fff`,e.lineWidth=d+2.4*o,e.stroke(n);let f=i?Om:km;if(e.strokeStyle=f,e.lineWidth=d,e.stroke(n),r>this.t1){let n=jm(t.path),r=Math.max(110,26*o);e.fillStyle=f;for(let a=r;a<n-r*.5;a+=r){let[r,s]=Mm(t.path,a/n);e.beginPath(),e.arc(r,s,(i?2.6:1.9)*o,0,Math.PI*2),e.fill()}}for(let[n,r]of[t.path[0],t.path[t.path.length-1]])e.beginPath(),e.arc(n,r,(i?4.6:3.4)*o,0,Math.PI*2),e.fillStyle=`#fff`,e.fill(),e.lineWidth=1.8*o,e.strokeStyle=f,e.stroke()}e.globalAlpha=1;let d=r>=this.t2?2:+(r>=this.t1);d!==this.lod&&(this.lod=d,this.el.dataset.lod=String(d));let f=[50,100,200,250,500,1e3,2e3,5e3].find(e=>e*r>=70)??5e3;this.zoomReadout.innerHTML=`<i style="width:${(f*r).toFixed(0)}px"></i><span>${f>=1e3?f/1e3+` km`:f+` m`}</span>`}shade(){let t=e.shadeCache.get(this.loc.id);if(t)return t;let n=this.ctx.world.terrain,r=this.loc,i=1024,a=this.size,o=typeof n.baseHeight==`function`?(e,t)=>n.baseHeight(e,t):(e,t)=>n.heightAt(e,t),s=new Float32Array(i*i);for(let e=0;e<i;e++)for(let t=0;t<i;t++)s[e*i+t]=o(((t+.5)/i-.5)*a,((e+.5)/i-.5)*a);let c=document.createElement(`canvas`);c.width=c.height=i;let l=c.getContext(`2d`),u=l.createImageData(i,i),d=a/i,f=n.minHeight;Math.max(n.maxHeight,f+1);let p=[-.62,.6,-.5],m=Math.hypot(p[0],p[1],p[2]),h=[252,249,243],g=[168,176,214],_=[176,202,160],v=[98,128,112],y=[214,222,196];for(let e=0;e<i;e++)for(let t=0;t<i;t++){let n=s[e*i+t],a=s[e*i+Math.max(0,t-1)],o=s[e*i+Math.min(1023,t+1)],c=s[Math.max(0,e-1)*i+t],l=s[Math.min(1023,e+1)*i+t],b=(a-o)/(2*d),x=(c-l)/(2*d),S=Math.hypot(b,1,x),C=(b*p[0]+p[1]+x*p[2])/(S*m),w=Math.max(0,Math.min(1,.25+C*.9)),T=1-1/S,E=Am(r.treeLine+80,r.treeLine-220,n)*(1-Am(.55,.8,T))*.75,D=Am(f+160,f,n)*.5,O=(e*i+t)*4;for(let e=0;e<3;e++){let t=g[e]+(h[e]-g[e])*w,n=t+(v[e]+(_[e]-v[e])*w-t)*E;n+=(y[e]*(.7+.3*w)-n)*D,u.data[O+e]=n}u.data[O+3]=255}l.putImageData(u,0,0);let b=document.createElement(`canvas`);b.width=b.height=i;let x=b.getContext(`2d`),S=x.createImageData(i,i);for(let e=0;e<1023;e++)for(let t=0;t<1023;t++){let n=s[e*i+t],r=s[e*i+t+1],a=s[(e+1)*i+t],o=e=>Math.floor(n/e)!==Math.floor(r/e)||Math.floor(n/e)!==Math.floor(a/e),c=o(500)?70:o(100)?32:0;if(!c)continue;let l=(e*i+t)*4;S.data[l]=60,S.data[l+1]=70,S.data[l+2]=110,S.data[l+3]=c}x.putImageData(S,0,0);let C=[c,b];return e.shadeCache.set(r.id,C),C}addLabel(e){let t={...e,box:e.box??e.el,w:0,h:0,visible:!1};this.labels.push(t),this.labelLayer.append(t.el)}buildLabels(){let e=this.loc;for(let t of Em[e.id]??[]){let[n,r]=Ed(t.lat,t.lon,e.lat,e.lon),i=Q(`div.cs-tmap-area`,null,t.name,t.sub?Q(`small`,null,t.sub):null);this.addLabel({el:i,x:n,z:r,minLod:0,maxLod:1,prio:100,pin:!1,place:`c`})}for(let t of e.spawns.filter(e=>e.fastTravel!==!1)){let e=t.kind===`base`||t.kind===`peak`,n=Q(`span`,null,t.name),r=Q(`button.cs-tmap-pin.k-`+(t.kind??`spot`),{type:`button`,title:`Fast travel to ${t.name}`,onclick:e=>{e.stopPropagation(),this.on.spawn(t)}},Q(`i`,{html:t.kind===`peak`?Zp.mountain:t.kind===`base`?Lm:t.kind===`lodge`?Rm:Zp.pin}),n);this.addLabel({el:r,box:n,x:t.x,z:t.z,minLod:0,maxLod:2,prio:e?95:88,pin:!0,place:`b`})}for(let t of e.lodges){if(e.spawns.some(e=>Math.hypot(e.x-t.x,e.z-t.z)<200))continue;let n=Q(`span`,null,t.name),r=Q(`div.cs-tmap-pin.k-lodge`,null,Q(`i`,{html:Rm}),n);this.addLabel({el:r,box:n,x:t.x,z:t.z,minLod:1,maxLod:2,prio:70,pin:!0,place:`b`})}for(let t of e.lifts){if(t.path.length<2)continue;let e=Pm(t),[n,r]=Mm(t.path,.5),i=[.32,.68,.2,.8].map(e=>Mm(t.path,e)),a={kind:`lift`,lift:t},o=Q(`button.cs-tmap-lift`+(e?`.is-big`:``),{type:`button`,onclick:e=>{e.stopPropagation(),this.pick(a)}},Q(`i`,{html:Zp.lift}),t.name);this.addLabel({el:o,x:n,z:r,alts:i,minLod:+!e,maxLod:2,prio:e?80:60,pin:!1,place:`c`,sel:a})}let t=e.runs.filter(e=>e.path.length>=2&&e.name),n=Math.max(1,...t.map(e=>jm(e.path)));for(let e of t){let t=jm(e.path),r={kind:`run`,run:e},i=Q(`button.cs-tmap-run`,{type:`button`,onclick:e=>{e.stopPropagation(),this.pick(r)}},Q(`i`,{html:Qp[e.difficulty]?.svg??``}),e.name),[a,o]=Mm(e.path,.42),s=[.25,.6,.75,.12].map(t=>Mm(e.path,t));this.addLabel({el:i,x:a,z:o,alts:s,minLod:2,maxLod:2,prio:20+t/n*20,pin:!1,place:`c`,sel:r})}this.labels.sort((e,t)=>t.prio-e.prio)}layoutLabels(){let e=[];for(let t of this.labels){t.w||(t.w=t.box.offsetWidth,t.h=t.box.offsetHeight);let n=this.lod>=t.minLod&&this.lod<=t.maxLod,r=!!t.sel&&Im(t.sel,this.selected),i=[[t.x,t.z],...t.alts??[]],[a,o]=this.toScreen(t.x,t.z),s=!1,c=!1;for(let[l,u]of i){let[i,d]=this.toScreen(l,u);if(!(i>-80&&i<this.W+80&&d>-40&&d<this.H+40))continue;if(s||(s=!0,a=i,o=d),!n||!t.w)break;let f=i-t.w/2,p=t.place===`b`?d+10:t.place===`a`?d-10-t.h:d-t.h/2,m=[f-4,p-4,f+t.w+4,p+t.h+4];if(!e.some(e=>m[0]<e[2]&&m[2]>e[0]&&m[1]<e[3]&&m[3]>e[1])||r){e.push(m),c=!0,a=i,o=d;break}if(t.pin)break}n||(c=!1),t.el.style.transform=`translate(${a.toFixed(1)}px,${o.toFixed(1)}px)`,t.pin?(t.el.classList.toggle(`is-hidden`,!(n&&s)),t.el.classList.toggle(`is-quiet`,n&&s&&!c)):t.el.classList.toggle(`is-hidden`,!c),t.visible=c}}legend(){let e=(e,t)=>Q(`span`,null,Q(`i`,{html:Qp[e].svg}),t),t=(e,t,n=3)=>Q(`span`,null,Q(`b`,{style:{background:e,height:n+`px`}}),t);return Q(`div.cs-tmap-legend`,null,e(`green`,`Easy`),e(`blue`,`Intermediate`),e(`black`,`Advanced`),e(`double-black`,`Expert`),e(`terrain-park`,`Park`),t(Om,`Gondola`,4),t(km,`Chairlift`,2),Q(`em`,null,`Scroll or pinch to zoom · drag to pan`))}pick(e){let t=Im(e,this.selected);this.setSelected(t?null:e,!1),this.on.select(t?null:e)}hitTest(e,t){let[n,r]=this.toWorld(e,t),i=9/this.view.s,a=null,o=i,s=this.view.s;for(let e of this.loc.lifts){if(!Pm(e)&&s<this.t1*.8)continue;let t=Nm(e.path,n,r)*.8;t<o&&(o=t,a={kind:`lift`,lift:e})}if(s>=this.t1*.75)for(let e of this.loc.runs){let t=Nm(e.path,n,r);t<o&&(o=t,a={kind:`run`,run:e})}return a}local(e){let t=this.el.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}bindInput(){let e=this.el;e.addEventListener(`wheel`,e=>{e.preventDefault();let t=this.local(e),n=e.deltaMode===1?e.deltaY*16:e.deltaY;this.zoomBy(Math.exp(-n*.0022),t.x,t.y)},{passive:!1}),e.addEventListener(`dblclick`,e=>{if(e.target.closest(`button`))return;let t=this.local(e);this.zoomBy(e.shiftKey?.5:2.2,t.x,t.y)}),e.addEventListener(`pointerdown`,t=>{if(!t.target.closest(`button`)){if(e.setPointerCapture(t.pointerId),this.pointers.set(t.pointerId,this.local(t)),this.dragMoved=0,this.fling.vx=this.fling.vz=0,this.lastMove={t:performance.now(),...this.local(t)},this.pointers.size===2){let[e,t]=[...this.pointers.values()];this.pinch={d:Math.hypot(e.x-t.x,e.y-t.y),s:this.target.s}}e.classList.add(`is-drag`)}}),e.addEventListener(`pointermove`,t=>{let n=this.local(t),r=this.pointers.get(t.pointerId);if(!r){let t=this.hitTest(n.x,n.y);Im(t,this.hover)||(this.hover=t,this.dirty=!0,e.style.cursor=t?`pointer`:``);return}if(this.pointers.set(t.pointerId,n),this.pointers.size===2&&this.pinch){let[e,t]=[...this.pointers.values()],n=Math.hypot(e.x-t.x,e.y-t.y),r=this.pinch.s*n/this.pinch.d/this.target.s;this.zoomBy(r,(e.x+t.x)/2,(e.y+t.y)/2),this.dragMoved+=10;return}let i=n.x-r.x,a=n.y-r.y;this.dragMoved+=Math.abs(i)+Math.abs(a);let o=this.view.s;this.view.x-=i/o,this.view.z-=a/o,this.target.x=this.view.x,this.target.z=this.view.z,this.clampView(this.view),this.clampView(this.target);let s=performance.now(),c=Math.max(1,s-this.lastMove.t)/1e3;this.fling.vx=this.fling.vx*.6+-(n.x-this.lastMove.x)/o/c*.4,this.fling.vz=this.fling.vz*.6+-(n.y-this.lastMove.y)/o/c*.4,this.lastMove={t:s,...n},this.dirty=!0});let t=t=>{if(this.pointers.has(t.pointerId)&&(this.pointers.delete(t.pointerId),this.pointers.size<2&&(this.pinch=null),!this.pointers.size&&(e.classList.remove(`is-drag`),performance.now()-this.lastMove.t>80&&(this.fling.vx=this.fling.vz=0),this.dragMoved<5&&t.type===`pointerup`))){let e=this.local(t),n=this.hitTest(e.x,e.y);(n||this.selected)&&this.pick(n??this.selected)}};e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t),e.addEventListener(`pointerleave`,()=>{this.hover&&(this.hover=null,this.dirty=!0)})}onKey=e=>{let t=140/this.target.s;switch(e.key){case`+`:case`=`:this.zoomBy(1.6);break;case`-`:case`_`:this.zoomBy(.625);break;case`ArrowLeft`:this.target.x-=t;break;case`ArrowRight`:this.target.x+=t;break;case`ArrowUp`:this.target.z-=t;break;case`ArrowDown`:this.target.z+=t;break;case`Home`:this.home();break;default:return}e.preventDefault(),this.clampView(this.target)}};function Im(e,t){return!e||!t?e===t:e.kind===`run`?t.kind===`run`&&e.run===t.run:t.kind===`lift`&&e.lift===t.lift}var Lm=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 20V11l5-4 5 4v9z"/><path d="M13 20v-7l4-3 4 3v7z"/><path d="M7 20v-4h2v4"/></svg>`,Rm=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/><path d="M16 6V3h2v4.5"/></svg>`;function zm(e,t){let n=t.kind===`run`?t.run.path:t.lift.path,r=e.world.terrain,i=jm(n),a=n.map(([e,t])=>r.heightAt(e,t)),o=t.kind===`run`?n[0]:n[n.length-1];return{length:i,vertical:Math.abs(a[0]-a[a.length-1]),topY:Math.max(...a),top:o,bottom:t.kind===`run`?n[n.length-1]:n[0]}}var Bm=class{ctx;act;el;mapArea;side;headTabs;view;trail=null;constructor(e,t,n=`local`){this.ctx=e,this.act=t,this.view=e.state.locationId?n:`world`,this.mapArea=Q(`div.cs-map`),this.side=Q(`div.cs-map-side`),this.headTabs=Q(`div.cs-seg`);let r=(e,t)=>Q(`button`,{type:`button`,"data-v":e,onclick:()=>this.render(e)},t);this.headTabs.append(r(`local`,`Mountain`),r(`world`,`World`)),this.headTabs.style.marginRight=`6px`,this.el=mm(`Map`,()=>t.close(),Q(`div.cs-map-wrap`,null,this.mapArea,this.side),this.headTabs),this.render(this.view)}dispose(){this.trail?.dispose(),this.trail=null}render(e){e===`local`&&!this.ctx.state.locationId&&(e=`world`),this.view=e,this.headTabs.querySelectorAll(`button`).forEach(t=>{let n=t.dataset.v===e;t.classList.toggle(`is-on`,n),t.style.background=n?`#eaf2ff`:``,t.style.color=n?`#0b1322`:``}),this.trail?.dispose(),this.trail=null,e===`local`?this.renderLocal():this.renderWorld()}renderLocal(){let{world:e,saves:t,state:n}=this.ctx,r=e.location,i=new Fm(this.ctx,{spawn:e=>this.act.toSpawn(e.id),checkpoint:e=>this.act.toCheckpoint(e),select:e=>o(e)});this.trail=i,this.mapArea.replaceChildren(i.el),this.mapArea.style.animation=`cs-page-in .4s var(--ease)`;let a=Q(`div`),o=e=>{if(a.replaceChildren(),!e)return;let t=zm(this.ctx,e),n=t.length>=1e3?(t.length/1e3).toFixed(1)+` km`:Math.round(t.length/10)*10+` m`,r=e.kind===`run`?e.run.name:e.lift.name,o=e.kind===`run`?`${$p[e.run.difficulty]??e.run.difficulty}${e.run.groomed?` · groomed`:e.run.groomed===!1?` · ungroomed`:``}`:`${Hm(e.lift)}${e.lift.seats?` · ${e.lift.seats} seats`:``}`,s=e.kind===`run`?Qp[e.run.difficulty]?.svg??``:Zp.lift,c=e.kind===`lift`&&e.lift.speed?Math.max(1,Math.round(t.length/e.lift.speed/60)):0,[l,u]=t.top,[d,f]=t.bottom;a.append(Q(`div.cs-map-sel`,null,Q(`div.cs-map-sel-head`,null,Q(`span.cs-map-sel-ic`,{html:s}),Q(`div`,null,Q(`h4`,null,r),Q(`small`,null,o))),Q(`div.cs-stats`,null,Q(`div`,null,Q(`b`,null,n),`Length`),Q(`div`,null,Q(`b`,null,Math.round(t.vertical)+` m`),`Vertical`),c?Q(`div`,null,Q(`b`,null,c+` min`),`Ride`):Q(`div`,null,Q(`b`,null,Math.round(t.topY)+` m`),`Top`)),Q(`div.cs-actions`,{style:{justifyContent:`flex-start`,marginTop:`12px`}},e.kind===`run`?Q(`button.cs-btn.is-primary`,{type:`button`,onclick:()=>{let t=Um(e.run.path,l,u);this.act.toPoint(t.x,t.z,t.heading,r)}},`Drop in at the top`):Q(`button.cs-btn.is-primary`,{type:`button`,onclick:()=>this.act.toPoint(d+(d-l)*.02,f+(f-u)*.02,Math.atan2(-(l-d),-(u-f)),r)},`Go to the lift`),Q(`button.cs-btn`,{type:`button`,onclick:()=>i.setSelected(e,!0)},`Show`))))},s=t.listCheckpoints().slice().reverse(),c=Q(`div.cs-cp-list`);c.append(a),c.append(Q(`div.cs-group-title`,{style:{margin:`10px 12px 6px`}},`Fast travel`));for(let e of r.spawns.filter(e=>e.fastTravel!==!1))c.append(Q(`button.cs-cp`,{type:`button`,onclick:()=>this.act.toSpawn(e.id)},Q(`span.cs-nav-thumb`,{html:e.kind===`peak`?Zp.mountain:e.kind===`lodge`||e.kind===`base`?Zp.flag:Zp.pin}),Q(`div`,null,e.name,Q(`small`,null,Vm(e.kind)))));if(c.append(Q(`div.cs-group-title`,{style:{margin:`18px 12px 6px`}},`Your checkpoints`)),!s.length){let e=this.ctx.settings.controls.keys.checkpoint??`KeyF`;c.append(Q(`div.cs-empty`,null,`None yet. Press ${e.replace(`Key`,``)} while riding to drop one.`))}s.forEach((e,t)=>{let r=Math.max(0,Math.round((n.time-e.createdAt)/60));c.append(Q(`button.cs-cp`,{type:`button`,onclick:()=>this.act.toCheckpoint(e)},Q(`span.cs-nav-thumb`,{html:Zp.pin}),Q(`div`,null,`Checkpoint ${s.length-t}`,Q(`small`,null,`${Math.round(e.position[1])} m · ${r?r+` min ago`:`just now`}`))))}),this.side.replaceChildren(this.detail(r,!1),c)}renderWorld(){let{world:e,state:t}=this.ctx,n=Q(`div`,{style:{position:`absolute`,inset:`0`,background:`radial-gradient(80% 80% at 50% 40%, #16294a, #070d18)`},html:`<svg class="cs-world" viewBox="0 0 1000 500" preserveAspectRatio="none"><g stroke="#7fb7ff" stroke-opacity=".08" fill="none">${Array.from({length:11},(e,t)=>`<path d="M${t*100} 0V500" />`).join(``)+Array.from({length:6},(e,t)=>`<path d="M0 ${t*100}H1000" />`).join(``)}</g>
        <path d="M0 250H1000" stroke="#7fb7ff" stroke-opacity=".18" stroke-dasharray="4 6"/></svg>`}),r=Q(`div`,{style:{position:`absolute`,inset:`24px`}}),i=e.locations.map(e=>e.lat),a=e.locations.map(e=>e.lon),o=Math.max(...i)+12,s=Math.min(...i)-12,c=Math.min(...a)-48,l=Math.max(...a)+36,u=e.locations.find(e=>e.id===t.locationId)??e.locations[0],d=[];for(let n of e.locations){let e=Q(`button.cs-map-pin`+(n.id===t.locationId?`.is-current`:``),{type:`button`,style:{left:(n.lon-c)/(l-c)*100+`%`,top:(o-n.lat)/(o-s)*100+`%`},onclick:()=>{u=n,p()},ondblclick:()=>this.act.toLocation(n.id)},Q(`span`,null,n.name),Q(`i`));d.push(e),r.append(e)}let f=e.locations;f.forEach((e,t)=>{let n=f.findIndex((n,r)=>r!==t&&Math.hypot(n.lat-e.lat,n.lon-e.lon)<8);n<0||(e.lat<f[n].lat||e.lat===f[n].lat&&t>n)&&d[t].classList.add(`is-below`)}),this.mapArea.replaceChildren(n,r);let p=()=>{d.forEach((t,n)=>t.classList.toggle(`is-on`,e.locations[n]===u)),this.side.replaceChildren(this.detail(u,!0))};p()}detail(e,t){let n=e.id===this.ctx.state.locationId,r=e.spawns.find(e=>e.kind===`peak`),i=Q(`div.cs-map-detail`,null,Q(`h3`,null,e.name),Q(`p`,null,`${e.region}, ${e.country}`),Q(`div.cs-stats`,null,Q(`div`,null,Q(`b`,null,(e.size/1e3).toFixed(0)+` km`),`Area`),Q(`div`,null,Q(`b`,null,e.resort?`Resort`:`Backcountry`),`Type`),e.runs.length?Q(`div`,null,Q(`b`,null,String(e.runs.length)),`Runs`):null),Q(`p`,{style:{lineHeight:`1.5`}},e.blurb));if(t){i.append(Q(`div.cs-actions`,{style:{justifyContent:`flex-start`}},n?Q(`button.cs-btn`,{type:`button`,onclick:()=>this.render(`local`)},`Open mountain map`):Q(`button.cs-btn.is-primary`,{type:`button`,onclick:()=>this.act.toLocation(e.id,r?.id)},`Travel to ${e.name.split(` `)[0]}`)));let t=Q(`div.cs-cp-list`);t.append(Q(`div.cs-group-title`,{style:{margin:`10px 12px 6px`}},`Drop in at`));for(let r of e.spawns.filter(e=>e.fastTravel!==!1))t.append(Q(`button.cs-cp`,{type:`button`,onclick:()=>n?this.act.toSpawn(r.id):this.act.toLocation(e.id,r.id)},Q(`span.cs-nav-thumb`,{html:r.kind===`peak`?Zp.mountain:Zp.pin}),Q(`div`,null,r.name,Q(`small`,null,Vm(r.kind)))));return Q(`div`,{style:{display:`flex`,flexDirection:`column`,minHeight:`0`,height:`100%`}},i,t)}return i}};function Vm(e){return{peak:`Summit`,base:`Base area`,lodge:`Lodge`,lift:`Lift`,viewpoint:`Viewpoint`}[e??``]??`Spot`}function Hm(e){return{gondola:`Gondola`,tram:`Tram`,chair:`Chairlift`,tbar:`T-bar`}[e.type]??`Lift`}function Um(e,t,n){if(e.length<2)return{x:t,z:n,heading:0};let r=Math.hypot(e[0][0]-t,e[0][1]-n)<=Math.hypot(e[e.length-1][0]-t,e[e.length-1][1]-n)?e:e.slice().reverse(),i=35;for(let e=1;e<r.length;e++){let[t,n]=r[e-1],[a,o]=r[e],s=Math.hypot(a-t,o-n);if(s<=0)continue;let c=(a-t)/s,l=(o-n)/s;if(i<=s||e===r.length-1){let e=Math.min(i,s);return{x:t+c*e,z:n+l*e,heading:Math.atan2(-c,-l)}}i-=s}return{x:t,z:n,heading:0}}var Wm=null;function Gm(e){Wm=e}var Km=[`playing`,`lift`,`lodge`],qm=`claudes-slopes.lastLocation`,Jm=class{ctx;root;screens;stack=[];hud;fade;fadeLabel;busy=!1;baseMode=`menu`;menuOrbit=0;constructor(e){this.ctx=e,this.root=Q(`div.cs-ui`),this.screens=Q(`div.cs-layer`),this.hud=new cm(e),this.fadeLabel=Q(`p`),this.fade=Q(`div.cs-fade`,null,this.fadeLabel),this.root.append(this.hud.el,this.screens,this.hud.toastLayer,this.fade),e.uiRoot.append(this.root),e.engine.addSystem({name:`ui`,order:950,update:e=>this.update(e)}),e.bus.on(`ui:open`,e=>{e.panel===`map`?this.openMap():e.panel===`pause`?this.openPause():e.panel===`settings`?this.push(this.settingsScreen(),this.modeForOverlay()):e.panel===`customize`&&this.push(this.customizeScreen(),this.modeForOverlay())}),e.bus.on(`mode:changed`,()=>this.syncHud()),e.bus.on(`settings:changed`,t=>{(t.path.startsWith(`graphics.resolutionScale`)||t.path.startsWith(`graphics.fov`))&&e.engine.resize(),t.path.startsWith(`ui.`)&&this.syncHud()}),document.addEventListener(`pointerlockchange`,()=>{!document.pointerLockElement&&e.state.mode===`playing`&&!this.busy&&this.openPause()}),window.addEventListener(`keydown`,this.onKey)}async boot(){let{world:e,state:t}=this.ctx,n=new fm;await this.show(n,`loading`);let r=new URLSearchParams(location.search).get(`loc`),i=r??localStorage.getItem(qm)??`whistler`;e.locations.some(e=>e.id===i)||(i=`whistler`);try{await e.loadLocation(i,e=>n.setProgress(e,`Loading ${Ym(this.ctx,i)}`))}catch(e){console.error(`[ui] initial location failed`,e)}n.setProgress(1,`Ready`),await Up(350),r?(await this.closeAll(),this.startPlaying()):(await n.waitForStart(),n.dispose(),t.setMode(`menu`),await this.replaceAll(this.mainMenu(),`menu`))}mainMenu(){let{world:e,state:t}=this.ctx,n=e.locations.find(e=>e.id===t.locationId),r=pm({title:`Claude's Slopes`,subtitle:`Free-roam mountain`,footer:n?`${n.name} · ${n.region}`:``,tiles:[{id:`play`,big:!0,title:`Drop in`,sub:n?`Ride ${n.name}`:`Start riding`,art:Yp.play,onClick:()=>this.play()},{id:`locations`,title:`Locations`,sub:`Whistler Blackcomb`,art:Yp.map,onClick:()=>this.push(this.mapScreen(`world`),`menu`)},{id:`customize`,title:`Customize`,sub:`Gear, colors and your setup`,art:Yp.customize,onClick:()=>this.push(this.customizeScreen(),`menu`)},{id:`settings`,title:`Settings`,sub:`Graphics, controls, audio`,art:Yp.settings,onClick:()=>this.push(this.settingsScreen(),`menu`)}]});return r.querySelector(`[data-id="locations"]`).style.gridColumn=`span 2`,t.locationId&&r.querySelector(`.cs-backdrop`).classList.remove(`is-solid`),t.locationId&&(r.querySelector(`.cs-backdrop`).style.cssText=`background:linear-gradient(180deg,rgba(6,10,18,.55),rgba(6,10,18,.15) 40%,rgba(6,10,18,.8));backdrop-filter:none`),{el:r}}pauseMenu(){let{world:e}=this.ctx;return{el:pm({title:`Paused`,subtitle:e.location?.name??``,pause:!0,tiles:[{id:`resume`,big:!0,title:`Resume`,sub:`Back to the mountain`,art:Yp.resume,onClick:()=>this.resume()},{id:`map`,title:`Map`,sub:`Fast travel & checkpoints`,art:Yp.map,onClick:()=>this.push(this.mapScreen(`local`),`map`)},{id:`customize`,title:`Customize`,sub:`Change your gear`,art:Yp.customize,onClick:()=>this.push(this.customizeScreen(),`paused`)},{id:`settings`,title:`Settings`,sub:`Graphics, controls, audio`,art:Yp.settings,onClick:()=>this.push(this.settingsScreen(),`paused`)},{id:`quit`,title:`Main menu`,sub:`Leave this run`,art:Yp.quit,onClick:()=>this.quitToMenu()}]})}}settingsScreen(){return new hm(this.ctx.settings,()=>this.pop())}customizeScreen(){return new Tm(this.ctx.settings,()=>this.pop(),Wm)}mapScreen(e){return new Bm(this.ctx,{close:()=>this.pop(),toSpawn:e=>this.travel(this.ctx.state.locationId,e),toCheckpoint:e=>this.toCheckpoint(e),toLocation:(e,t)=>this.travel(e,t),toPoint:(e,t,n,r)=>this.toPoint(e,t,n,r)},e)}openPause(){Km.includes(this.ctx.state.mode)&&(this.baseMode=this.ctx.state.mode,document.exitPointerLock?.(),this.push(this.pauseMenu(),`paused`))}openMap(){let e=this.ctx.state.mode;(Km.includes(e)||e===`paused`)&&(e!==`paused`&&(this.baseMode=e),document.exitPointerLock?.(),this.push(this.mapScreen(`local`),`map`))}modeForOverlay(){return this.ctx.state.mode===`menu`?`menu`:`paused`}async play(){if(!this.ctx.state.locationId)return this.push(this.mapScreen(`world`),`menu`);await this.closeAll(),this.startPlaying()}startPlaying(){localStorage.setItem(qm,this.ctx.state.locationId),this.baseMode=`playing`,this.ctx.state.setMode(`playing`),this.ctx.bus.emit(`ui:toast`,{text:`${this.ctx.world.location.name}`,ms:2400})}async resume(){await this.closeAll(),this.ctx.state.setMode(this.resumeMode())}async quitToMenu(){await this.fadeTo(!0,``),await this.closeAll(!0),this.ctx.state.setMode(`menu`),await this.replaceAll(this.mainMenu(),`menu`,!0),await this.fadeTo(!1)}async travel(e,t){if(this.busy)return;this.busy=!0;let{world:n,bus:r}=this.ctx;try{if(e!==this.ctx.state.locationId){let i=new fm;if(await this.closeAll(),await this.show(i,`loading`),await n.loadLocation(e,t=>i.setProgress(t,`Travelling to ${Ym(this.ctx,e)}`)),i.setProgress(1,`Ready`),t){let e=n.spawnPosition(t);r.emit(`player:teleport`,{x:e.x,y:e.y,z:e.z,heading:e.heading})}await Up(300),await this.closeAll(),i.dispose(),this.startPlaying()}else{let e=n.location.spawns.find(e=>e.id===t);await this.fadeTo(!0,e?e.name:``),await this.closeAll(!0);let i=n.spawnPosition(t);r.emit(`player:teleport`,{x:i.x,y:i.y,z:i.z,heading:i.heading}),this.baseMode=`playing`,this.ctx.state.setMode(`playing`),await Up(250),await this.fadeTo(!1)}}catch(e){console.error(`[ui] travel failed`,e),r.emit(`ui:toast`,{text:`Could not load that location`})}finally{this.busy=!1}}async toPoint(e,t,n,r){if(this.busy)return;this.busy=!0;let{bus:i,world:a}=this.ctx;await this.fadeTo(!0,r),await this.closeAll(!0);let o=a.safeSpot(e,t);Math.hypot(o.x-e,o.z-t)>1&&(n=a.downhillHeading(o.x,o.z)),{x:e,z:t}=o,i.emit(`player:teleport`,{x:e,y:a.terrain.heightAt(e,t),z:t,heading:n}),this.baseMode=`playing`,this.ctx.state.setMode(`playing`),await Up(250),await this.fadeTo(!1),this.busy=!1}async toCheckpoint(e){this.busy||=(this.busy=!0,await this.fadeTo(!0,`Checkpoint`),await this.closeAll(!0),this.ctx.bus.emit(`checkpoint:teleport`,e),this.ctx.state.setMode(`playing`),await Up(250),await this.fadeTo(!1),!1)}async show(e,t,n=!1){this.stack.push({screen:e,mode:t}),this.screens.append(e.el),t!==`loading`&&this.ctx.state.setMode(t),n||await Hp(),e.el.classList.add(`is-in`),this.syncHud()}async hide(e,t=!1){let n=e.el;n.classList.remove(`is-in`),t||(n.classList.add(`is-out`),await Up(260)),n.remove(),e.dispose?.()}async push(e,t){if(this.busy)return;let n=this.stack[this.stack.length-1];n&&(n.screen.el.classList.remove(`is-in`),n.screen.el.classList.add(`is-out`)),await this.show(e,t),n&&(n.screen.el.style.visibility=`hidden`)}async pop(){if(this.busy)return;let e=this.stack.pop();if(!e)return;let t=this.stack[this.stack.length-1],n=this.hide(e.screen);t?(t.screen.el.style.visibility=``,t.screen.el.classList.remove(`is-out`),await Hp(),t.screen.el.classList.add(`is-in`),this.ctx.state.setMode(t.mode)):this.ctx.state.setMode(this.resumeMode()),await n,this.syncHud()}async closeAll(e=!1){let t=this.stack.splice(0);await Promise.all(t.map(t=>this.hide(t.screen,e))),this.syncHud()}async replaceAll(e,t,n=!1){await this.closeAll(n),await this.show(e,t)}async fadeTo(e,t=``){this.fadeLabel.textContent=t,this.fade.classList.toggle(`is-on`,e),await Up(e?600:400)}resumeMode(){return this.baseMode===`lift`||this.baseMode===`lodge`?this.baseMode:`playing`}syncHud(){let e=this.ctx.state.mode;this.root.classList.toggle(`is-lift`,e===`lift`);let t=this.ctx.settings.data.ui??{};this.hud.setVisible(t.hudVisible!==!1&&(e===`playing`||e===`lift`)&&this.stack.length===0)}onKey=e=>{let t=this.ctx.settings.controls.keys,n=this.ctx.state.mode;this.busy||n===`loading`||n===`boot`||(e.code===t.pause||e.code===`Escape`?this.stack.length?(n!==`menu`||this.stack.length>1)&&(e.preventDefault(),this.pop()):Km.includes(n)&&(e.preventDefault(),this.openPause()):e.code===t.map&&(this.stack[this.stack.length-1]?.screen instanceof Bm&&n===`map`?(e.preventDefault(),this.pop()):this.stack.length||(e.preventDefault(),this.openMap())))};update(e){this.hud.update(e);let{state:t,engine:n,world:r}=this.ctx;if(t.mode===`menu`&&t.locationId){this.menuOrbit+=e*.025;let t=r.location,i=t.spawns.find(e=>e.kind===`peak`)??t.spawns[0],a=i?.x??0,o=i?.z??0,s=Math.min(t.size*.28,3200),c=a+Math.cos(this.menuOrbit)*s,l=o+Math.sin(this.menuOrbit)*s,u=r.terrain.heightAt(c,l),d=r.terrain.heightAt(a,o),f=n.camera;f.position.set(c,Math.max(u+250,d+120),l),f.lookAt(new U(a,d-150,o))}}};function Ym(e,t){return e.world.locations.find(e=>e.id===t)?.name??t}function Xm(e){let t=new Jm(e);window.ui=t,t.boot()}var Zm=.95,Qm=.45,$m=.45,eh=.1,th=new G,nh=new At,rh=new At,ih=new U,ah=new U,oh=new U;function sh(e,t=.75,n=0){return new Yo({color:e,roughness:Math.max(.7,t),metalness:Math.min(n,.02)})}function ch(e,t){let n=new q(e);return n.multiplyScalar(t),`#`+n.getHexString()}var lh=class{root=new K;lean=new K;pivot=new K;frame=new K;gear=new K;j={};headMeshes=[];lSki=new K;rSki=new K;board=new K;carriedSkis=new K;carriedBoard=new K;lPole=new K;rPole=new K;props={};config;disposables=[];constructor(e){this.config=e,this.root.name=`player.root`,this.root.add(this.lean),this.lean.add(this.pivot),this.pivot.position.y=Zm,this.pivot.add(this.frame),this.frame.position.y=-.95,this.frame.add(this.gear),this.build(e);let t=e.height;this.root.scale.setScalar(t),this.root.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)})}track(e){return this.disposables.push(e),e}capsule(e,t,n,r=!0,i=1,a=1){let o=new Y(this.track(new sa(e,Math.max(.001,t),6,14)),n);return o.position.y=r?-t/2:t/2,o.scale.set(i,1,a),o}sphere(e,t,n=1,r=1,i=1,a=Math.PI*2,o=Math.PI){let s=new Y(this.track(new Fo(e,20,14,0,a,0,o)),t);return s.scale.set(n,r,i),s}box(e,t,n,r){return new Y(this.track(new X(e,t,n)),r)}joint(e,t,n,r,i=0){let a=new En;return a.name=e,a.position.set(n,r,i),t.add(a),this.j[e]=a,a}build(e){let t=e.build===`slim`?.88:e.build===`broad`?1.14:1,n=this.track(sh(e.skinTone,.6)),r=this.track(sh(e.jacketColor,e.jacketStyle===`puffer`?.45:.7)),i=this.track(sh(e.jacketAccent,.6)),a=this.track(sh(e.pantsColor,.85)),o=this.track(sh(e.gloveColor,.8)),s=this.track(sh(e.bootColor,.35,.05)),c=this.track(sh(`#16181b`,.6)),l=this.track(sh(e.headwearColor,e.headwear===`helmet`?.3:.9,.05)),u=this.track(new Xo({color:e.goggleLens,roughness:.35,metalness:.2,clearcoat:.5,clearcoatRoughness:.3,emissive:new q(e.goggleLens).multiplyScalar(.08)}));this.disposables.push(n,r,i,a,o,s,c,l,u);let d=this.track(sh(`#f29a8e`,.9)),f=this.track(new li({color:`#2b2433`})),p=this.track(new li({color:`#ffffff`})),m=this.track(sh(e.hairColor,.9)),h=this.joint(`pelvis`,this.frame,0,.92),g=this.sphere(.18,a,1.05*t,.8,.85);g.position.y=-.03,h.add(g);let _=this.sphere(.205*t,r,1.08,.75,.9);_.position.y=.02,h.add(_);for(let e of[-1,1]){let n=e<0?`l`:`r`,r=this.joint(`${n}Hip`,h,e*.1*t,-.04);r.add(this.capsule(.1*t,.37,a));let i=this.joint(`${n}Knee`,r,0,-.45);i.add(this.sphere(.094*t,a)),i.add(this.capsule(.09*t,.29000000000000004,a));let o=this.joint(`${n}Ankle`,i,0,-.45),l=this.sphere(.1,a,1,.7,1);l.position.y=.05,o.add(l);let u=this.capsule(.08,.06,s,!1);u.position.y=-.05,o.add(u);let d=this.sphere(.075,s,.85,.62,1.7);d.position.set(0,-.1+.045,-.07),o.add(d);let f=this.box(.12,.025,.3,c);f.position.set(0,-.1+.012,-.06),o.add(f)}let v=this.joint(`spine`,h,0,.06),y=this.sphere(.215*t,r,1.05,.95,.88);y.position.y=.08,v.add(y);let b=this.joint(`chest`,v,0,.2),x=this.sphere(.215*t,r,1.08,.95,.86);if(x.position.y=.08,b.add(x),e.jacketStyle===`shell`)for(let e=0;e<3;e++){let n=this.sphere(.022,i,1,1,.6);n.position.set(0,.16-e*.12,-.19*t),b.add(n)}else if(e.jacketStyle===`puffer`)for(let e=0;e<3;e++){let n=new Y(this.track(new Io(.2*t,.028,8,28)),r);n.rotation.x=Math.PI/2,n.scale.set(1.08,.86,1),n.position.y=-.02+e*.11,b.add(n)}else{let e=this.sphere(.11*t,i,1.3,.55,.3);e.position.set(0,-.04,-.17*t),b.add(e);let n=this.sphere(.13,r,1.15,.6,.85);n.position.set(0,.3,.12),b.add(n)}let S=new Y(this.track(new Io(.19*t,.03,8,28)),i);if(S.rotation.x=Math.PI/2,S.scale.set(1.08,.88,1),S.position.y=-.11,h.add(S),e.backpack){let e=this.capsule(.13,.14,i,!1,1.15,.65);e.position.set(0,-.02,.2*t),b.add(e);let n=this.sphere(.13,c,1.15,.45,.65);n.position.set(0,.24,.2*t),b.add(n)}for(let e of[-1,1]){let n=e<0?`l`:`r`,a=this.joint(`${n}Shoulder`,b,e*.2*t,.24);a.add(this.sphere(.085*t,r)),a.add(this.capsule(.076*t,.20999999999999996,r));let s=this.joint(`${n}Elbow`,a,0,-.29);s.add(this.sphere(.07*t,r)),s.add(this.capsule(.068*t,.17,r));let c=new Y(this.track(new Io(.06,.022,8,16)),i);c.rotation.x=Math.PI/2,c.position.y=-.27+.03,s.add(c);let l=this.joint(`${n}Hand`,s,0,-.27),u=this.sphere(.068,o,.9,1.1,1);u.position.y=-.04,l.add(u);let d=this.sphere(.03,o,1,1.3,1);d.position.set(-e*.05,-.02,-.03),l.add(d)}let C=this.joint(`neck`,b,0,.3),w=new Y(this.track(new Io(.085,.045,10,24)),i);w.rotation.x=Math.PI/2,w.position.y=.01,C.add(w);let T=this.capsule(.035,.16,i,!0,1.3,.55);T.position.set(.05,-.05,.1),T.rotation.set(.35,0,.15),C.add(T);let E=this.joint(`head`,C,0,.1),D=.2,O=this.sphere(D,n,1,.96,.96);O.position.y=.13,E.add(O);let k=[];for(let e of[-1,1]){let t=this.sphere(.025,f,.9,1.15,.5);t.position.set(e*.068,.125,-.188);let n=this.sphere(.006,p);n.position.set(e*.068+.008,.135,-.197);let r=this.sphere(.026,d,1.3,.8,.4);r.position.set(e*.11,.08,-.168),E.add(t,n,r),k.push(t,n,r)}let A=this.sphere(.018,n,1,.9,1);A.position.set(0,.1,-.196),E.add(A);let ee=[-1,1].map(e=>{let t=this.sphere(.03,n,.5,1,.8);return t.position.set(e*D*.97,.12,.01),E.add(t),t});this.headMeshes.push(O,A,...ee,...k);let te=this.sphere(D*1.02,m,1,.55,1,Math.PI*2,Math.PI*.45);te.position.set(0,.17,.01),E.add(te),this.headMeshes.push(te);let j=.175;if(e.headwear===`helmet`){let e=this.sphere(D*1.1,l,1,.92,1.04,Math.PI*2,Math.PI*.5);e.position.y=j,E.add(e);let t=new Y(this.track(new Io(D*1.09,.016,6,30)),i);t.rotation.x=Math.PI/2,t.position.y=j,E.add(t),this.headMeshes.push(e,t)}else if(e.headwear===`beanie`){let e=this.sphere(D*1.06,l,1,1.15,1,Math.PI*2,Math.PI*.5);e.position.y=j,E.add(e);let t=new Y(this.track(new Io(D*1.04,.035,10,30)),l);t.rotation.x=Math.PI/2,t.position.y=.185,E.add(t);let n=this.sphere(.07,i);n.position.y=.415+.04,E.add(n),this.headMeshes.push(e,t,n)}else{let e=this.sphere(D*1.05,m,1,1.02,1.05,Math.PI*2,Math.PI*.5);e.position.y=.155,E.add(e),this.headMeshes.push(e)}let M=.235,ne=new Y(this.track(new Io(.22400000000000003,.014,6,30)),c);ne.rotation.x=Math.PI/2,ne.position.set(0,M,0),E.add(ne);let N=this.sphere(.055,u,1.6,.72,.5);N.position.set(0,M,-.20832000000000003),N.rotation.x=-.3,E.add(N);let re=new Y(this.track(new Io(.06,.013,6,20)),c);re.scale.set(1.45,.68,1),re.position.copy(N.position),re.rotation.x=-.3,E.add(re),this.headMeshes.push(ne,N,re),this.buildSkis(e),this.buildBoard(e),this.buildPoles(e),this.buildProps()}skiGeometry(e,t,n,r){let i=new X(1,.02,e,1,1,32),a=i.attributes.position;for(let i=0;i<a.count;i++){let o=a.getZ(i)/(e/2),s=t*(.82+.3*o*o)*(Math.abs(o)>.93?1-(Math.abs(o)-.93)*6:1);a.setX(i,a.getX(i)*s);let c=0;o<-.78&&(c=n*((-o-.78)/.22)**2),o>.85&&(c=r*((o-.85)/.15)**2),a.setY(i,a.getY(i)+c)}return i.computeVertexNormals(),this.track(i)}buildSkis(e){let t=this.track(sh(e.skiColor,.35,.15)),n=this.track(sh(ch(e.skiColor,.35),.5)),r=this.track(sh(`#202226`,.4,.4)),i=this.skiGeometry(1.72,.1,.07,.03),a=(e,a)=>{e.name=a<0?`lSki`:`rSki`;let o=new Y(i,t);o.position.set(0,.012,.05),e.add(o);let s=new Y(this.track(new X(.02,.004,1.2)),n);s.position.set(0,.024,.05),e.add(s);let c=this.box(.085,.035,.34,r);return c.position.set(0,.035,-.04),e.add(c),e.position.set(a*.12,0,0),e};this.gear.add(a(this.lSki,-1),a(this.rSki,1));let o=new K;for(let e of[-1,1]){let n=new Y(i,t);n.position.x=e*.012,n.rotation.z=Math.PI/2,o.add(n)}o.rotation.set(-.12,0,0),o.position.set(0,-.02,.12),this.carriedSkis.add(o),this.carriedSkis.position.set(.19,.36,0),this.carriedSkis.visible=!1,this.j.chest.add(this.carriedSkis)}buildBoard(e){let t=this.track(sh(e.boardColor,.3,.1)),n=this.track(sh(`#202226`,.4,.5)),r=this.skiGeometry(1.56,.29,.06,.06),i=r.attributes.position;for(let e=0;e<i.count;e++){let t=Math.abs(i.getZ(e)/.78);t>.86&&i.setX(e,i.getX(e)*Math.sqrt(Math.max(.05,1-((t-.86)/.16)**2)))}r.computeVertexNormals();let a=new Y(r,t);a.position.y=.012,this.board.add(a);let o=e.stance===`goofy`?-1:1;for(let e of[-.26,.26]){let t=this.box(.22,.05,.13,n);t.position.set(0,.04,e),t.rotation.y=o*(e<0?.25:-.1)+Math.PI/2,this.board.add(t)}this.board.visible=!1,this.gear.add(this.board);let s=new Y(r,t);s.rotation.set(Math.PI/2,0,.5),s.position.set(0,.05,.22),this.carriedBoard.add(s),this.carriedBoard.visible=!1,this.j.chest.add(this.carriedBoard)}buildPoles(e){let t=this.track(sh(`#b9bec4`,.3,.8)),n=this.track(sh(e.jacketAccent,.8)),r=e=>{let r=new Y(this.track(new la(.009,.007,1.18,8)),t);r.position.y=-.55,e.add(r);let i=new Y(this.track(new la(.018,.016,.14,10)),n);i.position.y=.01,e.add(i);let a=new Y(this.track(new Io(.04,.006,6,16)),n);return a.rotation.x=Math.PI/2,a.position.y=-1.04,e.add(a),e.position.y=-.045,e};this.j.lHand.add(r(this.lPole)),this.j.rHand.add(r(this.rPole))}buildProps(){let e=this.track(sh(`#f2f0ea`,.4)),t=this.track(sh(`#8a5a35`,.7)),n=this.track(sh(`#c9ced3`,.25,.9)),r=this.track(sh(`#c8742f`,.8)),i=this.track(sh(`#4f9a3a`,.8)),a=new K;a.add(this.box(.42,.015,.3,t));let o=new Y(this.track(new la(.1,.08,.02,20)),e);o.position.set(-.07,.02,0),a.add(o);let s=this.sphere(.055,r,1,.6,1);s.position.set(-.07,.05,0),a.add(s);let c=this.sphere(.03,i);c.position.set(-.02,.04,.03),a.add(c);let l=new Y(this.track(new la(.035,.032,.09,14)),e);l.position.set(.12,.05,.05),a.add(l),a.position.set(0,-.06,-.4),this.props.tray=a,this.j.chest.add(a);let u=new K,d=this.box(.012,.16,.006,n);d.position.y=-.06,u.add(d),u.rotation.x=-1.2,this.props.fork=u,this.j.rHand.add(u);let f=new Y(this.track(new la(.04,.034,.1,14)),e);f.position.set(0,-.06,-.03),this.props.cup=f,this.j.lHand.add(f);for(let e of Object.values(this.props))e.visible=!1}setGear(e,t,n){let r=e===`ski`;this.lSki.visible=this.rSki.visible=r&&t,this.board.visible=!r&&t,this.lPole.visible=r&&(t||n),this.rPole.visible=r&&t,this.carriedSkis.visible=r&&!t&&n,this.carriedBoard.visible=!r&&!t&&n}showProp(e){for(let[t,n]of Object.entries(this.props))n.visible=t===e}pelvis(){return this.j.pelvis}attachGearToFeet(e){if(e){for(let[e,t]of[[this.lSki,`lAnkle`],[this.rSki,`rAnkle`]])this.j[t].add(e),e.position.set(0,-.1,.02),e.rotation.set(0,0,0);(this.config.stance===`goofy`?this.j.rAnkle:this.j.lAnkle).add(this.board);let e=this.config.stance===`goofy`?-1:1;this.board.position.set(e*.26,-.1,0),this.board.rotation.set(0,e*Math.PI/2,0)}else this.gear.add(this.lSki,this.rSki,this.board),this.lSki.position.set(-.12,0,0),this.rSki.position.set(.12,0,0),this.lSki.rotation.set(0,0,0),this.rSki.rotation.set(0,0,0),this.board.position.set(0,0,0),this.board.rotation.set(0,0,0);this.gearOnFeet=e}gearOnFeet=!1;setFirstPerson(e){for(let t of this.headMeshes)t.visible=!e}resetPose(){for(let e of Object.values(this.j))e.quaternion.identity()}aimBone(e,t,n){ah.copy(t).negate().normalize(),oh.copy(n).negate(),oh.addScaledVector(ah,-oh.dot(ah)),oh.lengthSq()<1e-8&&oh.set(0,0,1).addScaledVector(ah,-ah.z),oh.normalize(),ih.crossVectors(ah,oh),th.makeBasis(ih,ah,oh),nh.setFromRotationMatrix(th),e.parent.getWorldQuaternion(rh),e.quaternion.copy(rh.invert().multiply(nh)),e.updateMatrixWorld(!0)}setWorldQuat(e,t){e.parent.getWorldQuaternion(rh),e.quaternion.copy(rh.invert().multiply(t)),e.updateMatrixWorld(!0)}dispose(){this.root.removeFromParent();for(let e of this.disposables)e.dispose();this.disposables.length=0}},uh=new U,dh=new U,fh=new U,ph=new U,mh=new U,hh=new U;function gh(e,t,n,r){let i=e.j[`${t}Hip`],a=e.j[`${t}Knee`],o=e.root.scale.x,s=Qm*o,c=$m*o;i.getWorldPosition(uh),dh.copy(n),hh.subVectors(dh,uh);let l=hh.length();l=V.clamp(l,.05*o,(s+c)*.9995),fh.copy(hh).normalize();let u=(s*s-c*c+l*l)/(2*l),d=Math.sqrt(Math.max(0,s*s-u*u));ph.copy(r).addScaledVector(fh,-r.dot(fh)),ph.lengthSq()<1e-8&&ph.set(0,0,-1),ph.normalize(),mh.copy(uh).addScaledVector(fh,u).addScaledVector(ph,d),hh.subVectors(mh,uh).normalize(),e.aimBone(i,hh,ph),dh.copy(uh).addScaledVector(fh,l),hh.subVectors(dh,mh).normalize(),e.aimBone(a,hh,ph)}var _h=9.81,vh=80,yh={groomed:{mu:.045,grip:1,drag:0},packed:{mu:.055,grip:.95,drag:0},powder:{mu:.07,grip:.7,drag:.03},ice:{mu:.025,grip:.45,drag:0},trail:{mu:.07,grip:.9,drag:.005},tree:{mu:.1,grip:.8,drag:.02},rock:{mu:.4,grip:.6,drag:.05}},bh=new U,xh=new U,Sh=new U,Ch=new U,wh=new U,Th=new U,Eh=new U(0,1,0);function Dh(e,t=new U){return t.set(-Math.sin(e),0,-Math.cos(e))}var Oh=class{terrain;obstacles;pos=new U;vel=new U;heading=0;grounded=!0;airTime=0;turnRate=0;skid=0;normal=new U(0,1,0);surface=`groomed`;slopeDeg=0;equipment=`ski`;events=[];obstacleBuf=[];constructor(e,t){this.terrain=e,this.obstacles=t}get speed(){return this.vel.length()}place(e,t,n,r){let i=this.terrain();this.pos.set(e,t??i.heightAt(e,n),n);let a=i.heightAt(e,n);this.pos.y<a&&(this.pos.y=a),this.vel.set(0,0,0),this.heading=r,this.grounded=this.pos.y-a<.05,this.airTime=0,i.normalAt(e,n,this.normal)}airDrag(e){return .5*(1.225*Math.exp(-this.pos.y/8500))*e/vh}stepRide(e,t,n){let r=Math.max(1,Math.ceil(e/(1/120))),i=e/r,a=t.jump;for(let e=0;e<r;e++)this.grounded?this.groundStep(i,t,n,a):this.airStep(i,n),a=null,this.collide()}groundStep(e,t,n,r){let i=this.terrain();i.normalAt(this.pos.x,this.pos.z,bh),this.normal.lerp(bh,1-Math.exp(-e*18)).normalize(),this.surface=i.surfaceAt(this.pos.x,this.pos.z),this.slopeDeg=V.radToDeg(Math.acos(V.clamp(bh.y,-1,1)));let a=yh[this.surface]??yh.groomed,o=this.equipment===`snowboard`,s=this.vel.length(),c=V.clamp(s/22,0,1),l=V.lerp(o?2.8:2.5,o?1.35:1.2,c);t.tuck&&(l*=o?.85:.55),t.brake>0&&(l*=1.25);let u=-t.steer*l*e;this.heading+=u,this.turnRate=u/e,Dh(this.heading,Sh),Sh.addScaledVector(bh,-Sh.dot(bh)).normalize(),Ch.crossVectors(Sh,bh).normalize(),this.vel.y-=_h*e;let d=this.vel.dot(bh);wh.copy(this.vel).addScaledVector(bh,-d);let f=wh.dot(Sh),p=wh.dot(Ch),m=Math.hypot(f,p),h=V.clamp(t.brake,0,1),g=(o?5.5:7)*a.grip;g*=1-.55*h,g+=18*(1-V.clamp(m/3,0,1));let _=p*Math.exp(-g*e),v=Math.abs(p-_)*(.3+.5*h);this.skid=Math.abs(p);let y=Math.max(0,m-v);f=(f<-.05?-1:1)*Math.sqrt(Math.max(0,y*y-_*_)),p=_,wh.copy(Sh).multiplyScalar(f).addScaledVector(Ch,p);let b=_h*Math.max(.2,bh.y),x=wh.length(),S=a.mu*b+this.airDrag(n)*x*x+a.drag*x;if(S+=h*(o?4.2:4.8)*V.clamp(x/2,.35,1),x>1e-4){let t=Math.max(0,x-S*e);wh.multiplyScalar(t/x)}t.throttle>0&&wh.length()<5.5&&h===0&&wh.addScaledVector(Sh,2.4*t.throttle*e);let C=wh.length(),w=Math.abs(_h*Th.set(0,-1,0).dot(Sh));if(C<.25&&t.throttle===0&&(w<.12*b||h>.5)&&wh.set(0,0,0),this.vel.copy(wh).addScaledVector(bh,Math.min(d,0)),r!==null){this.vel.addScaledVector(bh,1.8+1.4*r).addScaledVector(Eh,.35+.35*r),this.pos.addScaledVector(bh,.04),this.grounded=!1,this.airTime=0,this.events.push({type:`takeoff`,jumped:!0});return}this.pos.addScaledVector(this.vel,e);let T=i.heightAt(this.pos.x,this.pos.z);if(this.pos.y-T<=.035){this.pos.y=T,i.normalAt(this.pos.x,this.pos.z,xh);let e=this.vel.dot(xh);this.vel.addScaledVector(xh,-e),this.airTime=0}else this.grounded=!1,this.airTime=0,this.events.push({type:`takeoff`,jumped:!1})}airStep(e,t){let n=this.terrain();this.airTime+=e,this.turnRate=0,this.vel.y-=_h*e;let r=this.vel.length();r>1e-4&&this.vel.multiplyScalar(Math.max(0,1-this.airDrag(t)*r*e)),this.pos.addScaledVector(this.vel,e);let i=n.heightAt(this.pos.x,this.pos.z);if(this.normal.lerp(Eh,1-Math.exp(-e*2)).normalize(),this.pos.y<=i){this.pos.y=i,n.normalAt(this.pos.x,this.pos.z,bh),this.normal.copy(bh);let e=-this.vel.dot(bh),t=this.vel.length();e>0&&this.vel.addScaledVector(bh,e),this.vel.length()>0&&this.vel.multiplyScalar(Math.max(.4,1-Math.max(0,e)*.025)),this.grounded=!0,this.slopeDeg=V.radToDeg(Math.acos(V.clamp(bh.y,-1,1))),this.events.push({type:`land`,normalSpeed:Math.max(0,e),speed:t,slope:this.slopeDeg}),this.airTime=0}}stepWalk(e,t){let n=this.terrain(),r=Math.max(1,Math.ceil(e/(1/60))),i=e/r;for(let e=0;e<r;e++){n.normalAt(this.pos.x,this.pos.z,bh),this.normal.lerp(bh,1-Math.exp(-i*10)).normalize(),this.surface=n.surfaceAt(this.pos.x,this.pos.z),this.slopeDeg=V.radToDeg(Math.acos(V.clamp(bh.y,-1,1)));let e=Math.min(1,Math.hypot(t.moveX,t.moveZ)),r=(t.run?4.2:1.7)*e;if(this.surface===`powder`&&(r*=.65),e>0){let n=-(bh.x*t.moveX+bh.z*t.moveZ)/e;n>0&&(r*=V.clamp(1-n*1.6,.15,1))}let a=e>0?t.moveX/e*r:0,o=e>0?t.moveZ/e*r:0;if(this.grounded){let n=1-Math.exp(-i*(e>0?7:10));this.vel.x+=(a-this.vel.x)*n,this.vel.z+=(o-this.vel.z)*n,this.slopeDeg>40&&(Th.set(bh.x,0,bh.z),this.vel.addScaledVector(Th,_h*.6*i)),this.vel.y=0,t.jump&&(this.vel.y=3.1,this.grounded=!1,this.events.push({type:`takeoff`,jumped:!0}))}else this.vel.y-=_h*i,this.airTime+=i;if(e>.05){let e=Math.atan2(-t.moveX,-t.moveZ)-this.heading;e=Math.atan2(Math.sin(e),Math.cos(e));let n=e*(1-Math.exp(-i*9));this.heading+=n,this.turnRate=n/i}else this.turnRate=0;this.pos.addScaledVector(this.vel,i);let s=n.heightAt(this.pos.x,this.pos.z);if(this.grounded)this.pos.y-s>.6?(this.grounded=!1,this.airTime=0):this.pos.y=s;else if(this.pos.y<=s){let e=Math.max(0,-this.vel.y);this.pos.y=s,this.vel.y=0,this.grounded=!0,this.events.push({type:`land`,normalSpeed:e,speed:e,slope:this.slopeDeg}),this.airTime=0}this.collide()}}collide(){let e=this.obstacles().nearby(this.pos.x,this.pos.z,6,this.obstacleBuf);for(let t of e){if(t.kind===`rock`&&t.height<.45||this.pos.y>t.y+t.height||this.pos.y+1.7<t.y)continue;let e=this.pos.x-t.x,n=this.pos.z-t.z,r=Math.hypot(e,n),i=t.radius+.3;if(r>=i)continue;let a=r>1e-4?e/r:1,o=r>1e-4?n/r:0;this.pos.x=t.x+a*i,this.pos.z=t.z+o*i;let s=-(this.vel.x*a+this.vel.z*o);s>0&&(this.vel.x+=a*s*1.15,this.vel.z+=o*s*1.15,this.vel.multiplyScalar(.85),s>1.2&&this.events.push({type:`hit`,speed:s,kind:t.kind}))}}},kh=[`pelvis`,`chest`,`neck`,`head`,`lShoulder`,`lElbow`,`lHand`,`rShoulder`,`rElbow`,`rHand`,`lHip`,`lKnee`,`lAnkle`,`rHip`,`rKnee`,`rAnkle`],Ah=Object.fromEntries(kh.map((e,t)=>[e,t])),jh=[[`pelvis`,`chest`],[`chest`,`neck`],[`neck`,`head`],[`chest`,`head`],[`chest`,`lShoulder`],[`chest`,`rShoulder`],[`lShoulder`,`rShoulder`],[`neck`,`lShoulder`],[`neck`,`rShoulder`],[`lShoulder`,`pelvis`],[`rShoulder`,`pelvis`],[`pelvis`,`lHip`],[`pelvis`,`rHip`],[`lHip`,`rHip`],[`lHip`,`chest`],[`rHip`,`chest`],[`lShoulder`,`rHip`],[`rShoulder`,`lHip`],[`lShoulder`,`lElbow`],[`lElbow`,`lHand`],[`rShoulder`,`rElbow`],[`rElbow`,`rHand`],[`lHip`,`lKnee`],[`lKnee`,`lAnkle`],[`rHip`,`rKnee`],[`rKnee`,`rAnkle`]],Mh=[[`lHip`,`lAnkle`,.45],[`rHip`,`rAnkle`,.45],[`lShoulder`,`lHand`,.35],[`rShoulder`,`rHand`,.35],[`pelvis`,`head`,.85],[`lAnkle`,`rAnkle`,.25],[`lKnee`,`rKnee`,.2],[`lHand`,`head`,.3],[`rHand`,`head`,.3]],Nh={head:.13,pelvis:.14,chest:.15,lAnkle:.07,rAnkle:.07},Ph=new U,Fh=new U,Ih=new U,Lh=new U,Rh=new U,zh=new U,Bh=new G,Vh=new At,Hh=class{terrain;obstacles;p=kh.map(()=>new U);prev=kh.map(()=>new U);rest=[];minRest=[];active=!1;stillFor=0;time=0;maxSpeed=0;boardLink=-1;obs=[];constructor(e,t){this.terrain=e,this.obstacles=t}start(e,t,n,r,i=1/60){e.root.updateMatrixWorld(!0);let a=e.j.pelvis.getWorldPosition(Ih);kh.forEach((r,o)=>{e.j[r].getWorldPosition(this.p[o]),Ph.subVectors(this.p[o],a),Fh.crossVectors(n,Ph),this.prev[o].copy(this.p[o]).addScaledVector(t,-i).addScaledVector(Fh,-i)}),this.rest=jh.map(([e,t])=>this.p[Ah[e]].distanceTo(this.p[Ah[t]])),this.minRest=Mh.map(([e,t,n])=>{let r=Ah[e],i=Ah[t];return Math.max(.05,this.p[r].distanceTo(this.p[i])*n)}),this.boardLink=r?1:-1,r&&(this.boardRest=this.p[Ah.lAnkle].distanceTo(this.p[Ah.rAnkle])),this.active=!0,this.stillFor=0,this.time=0}boardRest=.5;step(e){if(!this.active)return;let t=this.terrain(),n=Math.max(1,Math.ceil(e/(1/120))),r=e/n,i=0;for(let e=0;e<n;e++){for(let e=0;e<this.p.length;e++){let t=this.p[e],n=this.prev[e];Ph.subVectors(t,n).multiplyScalar(.998),n.copy(t),t.add(Ph),t.y-=9.81*r*r}for(let e=0;e<8;e++){for(let e=0;e<jh.length;e++){let[t,n]=jh[e];this.solve(Ah[t],Ah[n],this.rest[e],`eq`)}for(let e=0;e<Mh.length;e++){let[t,n]=Mh[e];this.solve(Ah[t],Ah[n],this.minRest[e],`min`)}this.boardLink>0&&this.solve(Ah.lAnkle,Ah.rAnkle,this.boardRest,`eq`),this.collide(t,r)}for(let e=0;e<this.p.length;e++)i=Math.max(i,this.p[e].distanceTo(this.prev[e])/r)}this.maxSpeed=i,this.time+=e,this.stillFor=i<.7?this.stillFor+e:0}solve(e,t,n,r){let i=this.p[e],a=this.p[t];Ph.subVectors(a,i);let o=Ph.length();if(o<1e-6||r===`min`&&o>=n)return;let s=(o-n)/o;i.addScaledVector(Ph,s*.5),a.addScaledVector(Ph,-s*.5)}collide(e,t){let n=this.p[Ah.pelvis],r=this.obstacles().nearby(n.x,n.z,4,this.obs);for(let t=0;t<this.p.length;t++){let n=this.p[t],i=this.prev[t],a=Nh[kh[t]]??.08,o=e.heightAt(n.x,n.z)+a;if(n.y<o){n.y=o;let e=.12;i.x+=(n.x-i.x)*e,i.z+=(n.z-i.z)*e,i.y>n.y&&(i.y=n.y+(i.y-n.y)*.1)}for(let e of r){if(n.y>e.y+e.height||n.y<e.y-.5)continue;let t=n.x-e.x,r=n.z-e.z,i=Math.hypot(t,r),o=e.radius+a;i<o&&i>1e-5&&(n.x=e.x+t/i*o,n.z=e.z+r/i*o)}}}get pelvis(){return this.p[Ah.pelvis]}get head(){return this.p[Ah.head]}velocity(e,t){return e.subVectors(this.p[Ah.pelvis],this.prev[Ah.pelvis]).divideScalar(Math.max(1e-4,t/Math.max(1,Math.ceil(t/(1/120)))))}apply(e){let t=e=>this.p[Ah[e]],n=e.root.scale.x;Rh.subVectors(t(`chest`),t(`pelvis`)).normalize(),Lh.subVectors(t(`rHip`),t(`lHip`)).add(Ih.subVectors(t(`rShoulder`),t(`lShoulder`))).normalize(),Lh.addScaledVector(Rh,-Lh.dot(Rh)).normalize(),zh.crossVectors(Lh,Rh).normalize(),Bh.makeBasis(Lh,Rh,zh),Vh.setFromRotationMatrix(Bh),e.root.quaternion.identity(),e.lean.quaternion.identity(),e.pivot.quaternion.identity(),e.frame.position.set(0,-.95,0),e.j.pelvis.position.set(0,.92,0),e.root.position.copy(t(`pelvis`)).addScaledVector(Ph.set(0,.92,0),-n),e.root.updateMatrixWorld(!0),e.setWorldQuat(e.j.pelvis,Vh);let r=Fh.copy(zh).negate(),i=(n,i,a)=>{Ph.subVectors(t(i),t(a)),Ph.lengthSq()>1e-8&&e.aimBone(e.j[n],Ph.normalize(),r)};e.j.spine.quaternion.identity(),e.j.spine.updateMatrixWorld(!0),i(`chest`,`chest`,`neck`),i(`neck`,`neck`,`head`),e.j.head.quaternion.identity();let a=(n,i,a)=>{Ph.subVectors(t(a),t(i)),Ph.lengthSq()>1e-8&&e.aimBone(e.j[n],Ph.normalize(),r)};a(`lShoulder`,`lShoulder`,`lElbow`),a(`lElbow`,`lElbow`,`lHand`),a(`rShoulder`,`rShoulder`,`rElbow`),a(`rElbow`,`rElbow`,`rHand`),a(`lHip`,`lHip`,`lKnee`),a(`lKnee`,`lKnee`,`lAnkle`),a(`rHip`,`rHip`,`rKnee`),a(`rKnee`,`rKnee`,`rAnkle`),e.j.lAnkle.quaternion.identity(),e.j.rAnkle.quaternion.identity(),e.root.updateMatrixWorld(!0)}};function Uh(){return{kind:`ride`,equipment:`ski`,goofy:!1,crouch:.25,lean:0,forward:.3,plow:0,tuck:0,air:0,grab:0,flip:0,spin:0,flail:0,lookYaw:0,lookPitch:0,walkPhase:0,walkBlend:0,swap:0,pole:0,polePhase:0,carrying:!1,holding:null,time:0,groundAt:()=>0}}var Wh=new U,Gh=new U,Kh=new At,qh=new At,Jh=new ln,Yh=new U,Xh=new U;function Zh(e,t,n,r,i=`XYZ`){e.rotation.set(t,n,r,i)}function Qh(e,t){let n=e.j,r=t.equipment===`ski`,i=t.goofy?-1:1;if(e.resetPose(),e.pivot.rotation.set(t.flip,t.spin,0,`YXZ`),e.lean.rotation.set(0,0,-t.lean),e.j.pelvis.position.set(0,.92,0),e.gearOnFeet||(e.lSki.position.set(-.12,0,0),e.lSki.rotation.set(0,0,0),e.rSki.position.set(.12,0,0),e.rSki.rotation.set(0,0,0)),e.frame.position.set(0,-.95,0),e.lPole.rotation.set(0,0,0),e.rPole.rotation.set(0,0,0),t.kind===`walk`)return ng(e,t);if(t.kind===`sit`||t.kind===`eat`)return rg(e,t);let a=Math.sin(t.time*1.6)*.012,o=V.clamp(t.crouch+t.swap*.7,0,1),s=t.air*(.35+t.grab*.45),c=V.clamp(o+s,0,1.1),l=.92-.36*c,u=r?.1*c:.02*c,d=-t.lean*.08;if(r)n.pelvis.position.set(d,l+a,u),n.pelvis.rotation.set(0,t.lean*.15,0),n.spine.rotation.set(-t.forward*.55-c*.25,0,t.lean*.35),n.chest.rotation.set(-t.forward*.45-c*.2,-t.lean*.2,t.lean*.25);else{let e=-i*1.35;n.pelvis.position.set(0,l+a,0),n.pelvis.rotation.set(0,e,0);let r=t.lean*i;n.spine.rotation.set(-.15-c*.35-Math.max(0,r)*.5+Math.max(0,-r)*.15,0,0),n.chest.rotation.set(-.1-c*.25,i*.35,0)}let f=(r?0:i*.95)-t.lean*.35*(1-t.air),p=n.spine.rotation.x+n.chest.rotation.x;if(Zh(n.neck,-p*.45+t.lookPitch*.4,(f+t.lookYaw)*.45,0,`YXZ`),Zh(n.head,-p*.25+t.lookPitch*.5,(f+t.lookYaw)*.45,r?-t.lean*.3:0,`YXZ`),t.kind===`tbar`)Zh(n.lShoulder,.9,0,.15),Zh(n.rShoulder,.9,0,-.15),n.lElbow.rotation.x=.7,n.rElbow.rotation.x=.7;else if(r){let r=t.tuck,i=t.pole*(1-r),a=Math.cos(t.polePhase),o=Math.max(0,Math.sin(t.polePhase));i>.01&&(n.spine.rotation.x-=.4*o*i,n.chest.rotation.x-=.12*o*i);let s=Math.sin(t.time*5.5)*.1*t.air*(1-t.grab),c=V.lerp(.5,1.05,r)+Math.sin(t.time*2.2)*.02+t.air*.25,l=V.lerp(.28,.12,r)+t.flail*.9+t.air*.2,u=V.lerp(.85,1.75,r);c=V.lerp(c,.4+.9*a,i),u=V.lerp(u,.2+.7*(.5+.5*a),i);let d=Math.max(0,t.lean)*.35*(1-r),f=Math.max(0,-t.lean)*.35*(1-r);Zh(n.lShoulder,c+s+t.flail*.6*Math.sin(t.time*13),0,-l-d),Zh(n.rShoulder,c-s+t.flail*.6*Math.cos(t.time*11),0,l+f),n.lElbow.rotation.x=u,n.rElbow.rotation.x=u;let p=V.clamp(t.lean*2,-1,1),m=n.spine.rotation.x+n.chest.rotation.x,h=V.lerp(V.lerp(.45,1.35,r),.3+.9*(.5-.5*a),i),g=-(c+u)-m-h;e.lPole.rotation.set(g+Math.max(0,-p)*.35*(1-r),0,l*.6),e.rPole.rotation.set(g+Math.max(0,p)*.35*(1-r),0,-l*.6)}else{let e=.45+t.flail*.8+t.air*.35+Math.abs(t.lean)*.25,r=Math.sin(t.time*4.5)*.12*t.air;Zh(n.lShoulder,.35+Math.sin(t.time*1.3)*.03+r,0,-e),Zh(n.rShoulder,.35-r,0,e),n.lElbow.rotation.x=.6,n.rElbow.rotation.x=.6}if(t.grab>.01){let e=t.grab;n.rShoulder.rotation.x=V.lerp(n.rShoulder.rotation.x,r?.35:.2,e),n.rShoulder.rotation.z=V.lerp(n.rShoulder.rotation.z,.05,e),n.rElbow.rotation.x=V.lerp(n.rElbow.rotation.x,.15,e),n.spine.rotation.x-=.35*e}if(t.swap>.01&&(n.spine.rotation.x-=.6*t.swap,n.rShoulder.rotation.x=V.lerp(n.rShoulder.rotation.x,.9,t.swap),n.rElbow.rotation.x=V.lerp(n.rElbow.rotation.x,.2,t.swap)),r){let n=t.plow;e.lSki.position.x=-.12-n*.14,e.rSki.position.x=.12+n*.14,e.lSki.rotation.set(t.air*.05,-n*.3,-n*.22),e.rSki.rotation.set(t.air*.05,n*.3,n*.22),e.lSki.position.y=e.rSki.position.y=s*.25,t.grab>.01&&(e.rSki.position.y+=.06*t.grab)}else e.board.position.y=s*.25,e.board.rotation.set(0,0,0);e.root.updateMatrixWorld(!0),tg(e,r,i)}var $h=new U,eg=new At;function tg(e,t,n){let r=e.root.scale.x;e.pelvis().getWorldDirection(Gh),Gh.negate();for(let i of[`l`,`r`]){let a;if(t)a=i===`l`?e.lSki:e.rSki,$h.set(0,.05,-.02);else{a=e.board;let t=i===`l`?-1:1;$h.set(0,.05,t*n*.26)}a.localToWorld($h),a.getWorldQuaternion(eg),Yh.set(0,1,0).applyQuaternion(eg),Wh.copy($h).addScaledVector(Yh,eh*r),gh(e,i,Wh,Gh),t||eg.multiply(qh.setFromAxisAngle(Xh.set(0,1,0),-n*Math.PI/2+(i===`l`?-.25:.1)*n)),e.setWorldQuat(e.j[`${i}Ankle`],eg)}}function ng(e,t){let n=e.j,r=e.root.scale.x,i=V.clamp(t.walkBlend,0,2),a=Math.min(1,i),o=Math.max(0,i-1),s=t.walkPhase,c=(.34+.22*o)*a,l=(.1+.08*o)*a,u=Math.abs(Math.cos(s))*.035*a+o*.05,d=Math.sin(t.time*1.6)*.01*(1-a),f=t.swap*.35;e.pivot.rotation.set(0,0,0),e.lean.rotation.set(0,0,0),e.root.updateMatrixWorld(!0);let p=[],m=[];for(let[n,i]of[[0,-1],[1,1]]){let a=s+n*Math.PI,o=-Math.cos(a)*c,u=Math.max(0,Math.sin(a))*l,d=new U(i*.11,0,o-.02);e.root.localToWorld(d);let f=t.groundAt(d.x,d.z);d.y=f+(eh+u)*r,p.push(f),m.push(d)}let h=Math.max(0,e.root.position.y-Math.min(p[0],p[1]))/r;n.pelvis.position.set(0,.9-u+d-Math.min(.3,h)-f,0),n.pelvis.rotation.set(0,Math.sin(s)*.12*a,Math.cos(s)*.04*a),n.spine.rotation.set(-.06-o*.25-t.swap*.7,-Math.sin(s)*.1*a,0),n.chest.rotation.set(-.04,-Math.sin(s)*.12*a,0),Zh(n.neck,.1+o*.15+t.lookPitch*.4,t.lookYaw*.45,0,`YXZ`),Zh(n.head,.05+t.lookPitch*.5,t.lookYaw*.45,0,`YXZ`);let g=(.35+.55*o)*a;Zh(n.lShoulder,Math.sin(s)*g+o*.2,0,-.1),Zh(n.rShoulder,-Math.sin(s)*g+o*.2,0,.1),n.lElbow.rotation.x=.25+o*1+a*.1,n.rElbow.rotation.x=.25+o*1+a*.1,t.carrying&&t.equipment===`ski`&&(Zh(n.rShoulder,1.45+Math.sin(s)*.04,0,.12),n.rElbow.rotation.x=2,e.lPole.rotation.set(-(n.lShoulder.rotation.x+n.lElbow.rotation.x)+.25,0,0)),t.holding===`tray`?(Zh(n.lShoulder,.75,0,.12),Zh(n.rShoulder,.75,0,-.12),n.lElbow.rotation.x=.9,n.rElbow.rotation.x=.9):t.holding===`cup`&&(Zh(n.lShoulder,.4,0,-.1),n.lElbow.rotation.x=1.4),t.swap>.01&&(n.rShoulder.rotation.x=V.lerp(n.rShoulder.rotation.x,.9,t.swap),n.rElbow.rotation.x=V.lerp(n.rElbow.rotation.x,.2,t.swap)),e.root.updateMatrixWorld(!0),e.pelvis().getWorldDirection(Gh),Gh.negate(),e.root.getWorldQuaternion(Kh);for(let[t,n]of[[0,`l`],[1,`r`]]){gh(e,n,m[t],Gh);let r=s+t*Math.PI;Jh.set(Math.max(0,Math.sin(r))*.35*a-Math.max(0,-Math.cos(r))*.1*a,0,0),qh.setFromEuler(Jh),e.setWorldQuat(e.j[`${n}Ankle`],qh.premultiply(Kh))}}function rg(e,t){let n=e.j;e.pivot.rotation.set(0,0,0),e.lean.rotation.set(0,0,0),e.frame.position.y=-.95,n.pelvis.position.set(0,1.05,0),n.spine.rotation.set(.12,0,0),n.chest.rotation.set(.05,0,0);let r=Math.sin(t.time*.9)*.05;Zh(n.neck,t.lookPitch*.45-.05,t.lookYaw*.45,0,`YXZ`),Zh(n.head,t.lookPitch*.5,t.lookYaw*.45,0,`YXZ`);for(let e of[-1,1]){let i=e<0?`l`:`r`;Zh(n[`${i}Hip`],1.45,e*.08,0),n[`${i}Knee`].rotation.x=-1.35+r*e*(t.equipment===`ski`?1:.3),n[`${i}Ankle`].rotation.x=.1}if(Zh(n.lShoulder,.55,0,-.1),Zh(n.rShoulder,.55,0,.1),n.lElbow.rotation.x=.9,n.rElbow.rotation.x=.9,t.kind===`eat`){let e=Math.max(0,Math.sin(t.time*1.4));Zh(n.rShoulder,.6+e*.5,0,.25),n.rElbow.rotation.x=1.4+e*.9,n.head.rotation.x-=.15}t.holding===`cup`&&(Zh(n.lShoulder,.5,0,-.15),n.lElbow.rotation.x=1.5),t.holding===`tray`&&(Zh(n.lShoulder,.75,0,.12),Zh(n.rShoulder,.75,0,-.12),n.lElbow.rotation.x=.9,n.rElbow.rotation.x=.9),e.lPole.rotation.set(-1.3,0,.1),e.rPole.rotation.set(-1.3,0,-.1),e.root.updateMatrixWorld(!0)}function ig(e){switch(e){case`sit`:return`sit`;case`eat`:return`eat`;case`tbar`:return`tbar`;case`stand`:return`stand`;default:return`walk`}}var ag=new U,og=new U,sg=new U,cg=new At,lg=new ln(0,0,0,`YXZ`);function ug(e){return Math.atan2(Math.sin(e),Math.cos(e))}var dg=class{cam;terrain;mode=`third`;lookYaw=0;lookPitch=-.15;orbitYaw=0;orbitPitch=-.28;distance=4.6;mouseIdle=10;pos=new U;snapNext=!0;shake=0;roll=0;baseFov=70;constructor(e,t){this.cam=e,this.terrain=t}snap(){this.snapNext=!0}addShake(e){this.shake=Math.min(1,this.shake+e)}look(e,t,n,r){let i=.0022*n,a=r?-1:1;return e===0&&t===0?!1:(this.mouseIdle=0,this.mode===`first`?(this.lookYaw-=e*i,this.lookPitch=V.clamp(this.lookPitch-t*i*a,-1.45,1.25)):(this.orbitYaw-=e*i,this.orbitPitch=V.clamp(this.orbitPitch-t*i*a,-1.25,.55)),!0)}zoom(e){this.mode===`third`&&e&&(this.distance=V.clamp(this.distance*(1+e*.1),2.2,16))}toggle(){this.mode=this.mode===`first`?`third`:`first`,this.lookYaw=0,this.lookPitch=this.mode===`first`?-.2:0,this.snap()}update(e,t,n){this.mouseIdle+=e;let r=this.terrain(),i=this.snapNext;this.snapNext=!1,this.shake=Math.max(0,this.shake-e*1.8);let a=V.clamp((n.speed-18)/25,0,1)*.25,o=this.shake*this.shake*.08+a*.012,s=performance.now()/1e3,c=Math.sin(s*47)*o,l=Math.cos(s*39)*o,u=this.baseFov+V.clamp(n.speed/30,0,1)*9;this.cam.fov+=(u-this.cam.fov)*(1-Math.exp(-e*3)),this.cam.updateProjectionMatrix();let d=this.mode===`first`&&!n.ragdollFocus;if(t.setFirstPerson(d),d){n.recenter&&this.mouseIdle>1.2&&(this.lookYaw*=Math.exp(-e*2.2),this.lookPitch+=(-.22-this.lookPitch)*(1-Math.exp(-e*1.5))),this.lookYaw=V.clamp(ug(this.lookYaw),-n.freeLookLimit,n.freeLookLimit),t.j.head.updateMatrixWorld(!0),sg.set(0,.125,-.12),t.j.head.localToWorld(sg),this.roll+=(n.lean*.35-this.roll)*(1-Math.exp(-e*6)),lg.set(this.lookPitch+l,n.bodyYaw+this.lookYaw+c,-this.roll,`YXZ`),this.cam.quaternion.setFromEuler(lg),og.set(0,0,-.03).applyQuaternion(this.cam.quaternion),this.cam.position.copy(sg).add(og),this.pos.copy(this.cam.position),this.orbitYaw=n.bodyYaw+this.lookYaw;return}if(n.moving&&n.recenter&&this.mouseIdle>1){let t=ug(n.travelYaw-this.orbitYaw);this.orbitYaw+=t*(1-Math.exp(-e*1.6)),this.orbitPitch+=(-.26-this.orbitPitch)*(1-Math.exp(-e*.8))}n.ragdollFocus?ag.copy(n.ragdollFocus).add(og.set(0,.3,0)):(t.j.chest.getWorldPosition(ag),ag.y+=.35);let f=this.distance*(n.ragdollFocus?1.3:1);cg.setFromEuler(lg.set(this.orbitPitch,this.orbitYaw,0,`YXZ`)),og.set(0,0,f).applyQuaternion(cg).add(ag);let p=r.heightAt(og.x,og.z)+.6;if(og.y<p&&(og.y=p),i)this.pos.copy(og);else{let t=1-Math.exp(-e*10);this.pos.lerp(og,t);let n=r.heightAt(this.pos.x,this.pos.z)+.5;this.pos.y<n&&(this.pos.y=n)}this.cam.position.copy(this.pos),this.cam.lookAt(ag),o>0&&(this.cam.rotateX(l),this.cam.rotateY(c)),this.lookYaw=0}},fg=Math.PI*2,pg=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r));function mg(e,t,n,r,i,a){let o=Math.max(1,Math.ceil(a/(1/120))),s=a/o;for(let a=0;a<o;a++)t+=(r*r*(n-e)-2*i*r*t)*s,e+=t*s;return[e,t]}var hg=e=>Math.atan2(Math.sin(e),Math.cos(e)),gg=new U,_g=new U,vg=new At,yg=new At,bg=new U(0,1,0),xg=new ln,Sg=class{ctx;name=`player`;order=150;model;cfg;phys;ragdoll;rig;loco=`ride`;gearOn=!0;anim=Uh();air={flip:0,flipVel:0,spin:0,spinVel:0,grabTime:0,time:0,tricked:!1,startY:0,peakY:0};steer=0;brake=0;charge=0;absorb=0;crouchVel=0;leanVel=0;bounceY=0;bounceVel=0;stopYaw=0;stopDir=1;lastHit=-10;lastAirOrHit=-10;swapT=-1;swapped=!1;needRebuild=!1;recover=null;anchorHeading=0;wasAnchored=!1;lastAnchorPos=new U;ready=!1;time=0;constructor(e){this.ctx=e;let t=()=>e.world.terrain,n=()=>e.world.obstacles;this.phys=new Oh(t,n),this.ragdoll=new Hh(t,n),this.rig=new dg(e.engine.camera,t),this.cfg=bm(),this.buildModel(),this.anim.groundAt=(t,n)=>e.world.terrain.heightAt(t,n);let{bus:r}=e;r.on(`location:loaded`,()=>{let t=e.world.spawnPosition();this.teleport(t.x,t.y,t.z,t.heading),this.ready=!0}),r.on(`player:teleport`,e=>this.teleport(e.x,e.y,e.z,e.heading??this.phys.heading)),r.on(`checkpoint:teleport`,e=>this.teleport(e.position[0],e.position[1],e.position[2],e.heading)),r.on(`settings:changed`,({path:e})=>{(e===`*`||e===`character`||e.startsWith(`character.`))&&(this.needRebuild=!0)}),r.on(`mode:changed`,({to:e})=>{(e===`playing`||e===`lift`||e===`lodge`)&&this.lockPointer()}),e.engine.renderer.domElement.addEventListener(`click`,()=>{let t=e.state.mode;(t===`playing`||t===`lift`||t===`lodge`)&&this.lockPointer()}),this.writeState()}lockPointer(){try{let e=this.ctx.engine.renderer.domElement;document.pointerLockElement!==e&&e.requestPointerLock()?.catch?.(()=>{})}catch{}}buildModel(){let e=this.model;this.cfg=bm(),this.model=new lh(this.cfg),this.ctx.engine.scene.add(this.model.root),e&&(this.model.root.position.copy(e.root.position),this.model.root.quaternion.copy(e.root.quaternion),e.dispose()),this.phys.equipment=this.cfg.equipment,this.applyGear()}applyGear(){let e=this.ctx.state.anchor;e?(this.model.setGear(this.cfg.equipment,e.equipmentOn,!1),this.model.attachGearToFeet(e.equipmentOn&&(e.pose===`sit`||e.pose===`eat`)),this.model.showProp(e.holding??null)):(this.model.setGear(this.cfg.equipment,this.gearOn,!0),this.model.attachGearToFeet(this.loco===`ragdoll`),this.model.showProp(null))}teleport(e,t,n,r){let i=this.ctx.world.terrain.heightAt(e,n);this.phys.place(e,t!==void 0&&Math.abs(t-i)<3?Math.max(t,i):i,n,r),this.phys.grounded=!0,this.loco===`ragdoll`&&this.endRagdoll(),this.loco=this.gearOn?`ride`:`walk`,this.resetAir(),this.recover=null,this.steer=this.brake=this.charge=0,this.rig.orbitYaw=r,this.rig.lookYaw=0,this.rig.snap(),this.applyGear(),this.writeState()}resetToSafeSpot(e){let{saves:t,world:n,bus:r}=this.ctx,i=t.latestSafeSpot();if(i)this.teleport(i.position[0],i.position[1],i.position[2],i.heading);else{let e=n.spawnPosition();this.teleport(e.x,e.y,e.z,e.heading)}r.emit(`player:reset`,{reason:e})}resetAir(){Object.assign(this.air,{flip:0,flipVel:0,spin:0,spinVel:0,grabTime:0,time:0,tricked:!1}),this.anim.flip=this.anim.spin=0}hurt(e,t){let n=this.ctx.state.player;n.impact=Math.min(1,n.impact+e),this.lastHit=this.time,this.lastAirOrHit=this.time,this.rig.addShake(Math.min(1,e*1.5)),this.ctx.bus.emit(`player:impact`,{strength:Math.min(1,e),kind:t})}startRagdoll(e,t=.5){if(this.loco===`ragdoll`)return;this.hurt(t,e);let n=_g.set(this.air.flipVel,this.air.spinVel,0),r=gg.copy(this.phys.vel).setY(0);r.lengthSq()>.01&&(r.normalize(),n.add(new U(-r.z,0,r.x).multiplyScalar(-Math.min(6,this.phys.speed*.25)))),this.loco=`ragdoll`,this.resetAir(),this.recover=null,this.model.attachGearToFeet(!0),this.ragdoll.start(this.model,this.phys.vel,n,this.cfg.equipment===`snowboard`)}endRagdoll(){this.ragdoll.active=!1,this.model.attachGearToFeet(!1)}finishRagdoll(){let e=this.ragdoll.pelvis.clone(),t=this.ctx.world.terrain,n=this.ragdoll.head,r=Math.atan2(-(n.x-e.x),-(n.z-e.z)),i=new Map;for(let[e,t]of Object.entries(this.model.j))i.set(e,t.quaternion.clone());let a=this.model.root.position.clone(),o=this.model.root.quaternion.clone();this.endRagdoll(),t.slopeAt(e.x,e.z)>40||!t.inBounds(e.x,e.z,10)?this.resetToSafeSpot(`ragdoll`):(this.phys.place(e.x,void 0,e.z,r),this.phys.grounded=!0,this.loco=this.gearOn?`ride`:`walk`,this.recover={t:0,quats:i,rootPos:a,rootQuat:o},this.absorb=1)}update(e){let{state:t,input:n,settings:r}=this.ctx;if(this.needRebuild){this.needRebuild=!1;let e=this.cfg.equipment;this.buildModel(),e!==this.cfg.equipment&&this.loco===`ride`&&this.resetAir()}let i=t.mode;if(this.rig.baseFov=r.graphics.fov,!this.ready||i!==`playing`&&i!==`lift`&&i!==`lodge`)return;e=Math.min(e,.1),this.time+=e,this.anim.time=this.time,n.justPressed(`camera`)&&this.rig.toggle(),this.rig.look(n.mouseDX,n.mouseDY,r.controls.mouseSensitivity,r.controls.invertY),this.rig.zoom(n.wheel);let a=t.anchor;if(a)this.updateAnchored(e,a);else if(this.wasAnchored&&this.leaveAnchor(),i===`playing`){switch(this.handleKeys(),this.loco){case`ride`:case`air`:this.updateRide(e);break;case`walk`:this.updateWalk(e);break;case`ragdoll`:this.updateRagdoll(e)}this.updateImpact(e),this.updateSafety(),this.writeState(),this.animate(e),this.updateCamera(e)}}handleKeys(){let{input:e,saves:t,bus:n}=this.ctx,r=this.phys;if(e.justPressed(`reset`))this.resetToSafeSpot(`manual`);else if(e.justPressed(`gotoCheckpoint`)){let e=t.latestCheckpoint();e?n.emit(`checkpoint:teleport`,e):n.emit(`ui:toast`,{text:`No checkpoint yet. Press F to set one.`})}else{if(e.justPressed(`checkpoint`)&&((this.loco===`ride`||this.loco===`walk`)&&r.grounded?t.setCheckpoint(r.pos,r.heading):n.emit(`ui:toast`,{text:`Land first to set a checkpoint`})),e.justPressed(`toggleSkis`)&&this.swapT<0){let e=this.cfg.equipment===`ski`?`skis`:`board`;(this.loco===`ride`||this.loco===`walk`)&&r.grounded&&r.speed<3?(this.swapT=0,this.swapped=!1):n.emit(`ui:toast`,{text:`Stop first to ${this.gearOn?`take off`:`put on`} your ${e}`})}if(e.justPressed(`KeyB`)&&this.swapT<0&&r.speed<3&&this.loco!==`ragdoll`&&this.loco!==`air`){let e=this.cfg.equipment===`ski`?`snowboard`:`ski`;xm({equipment:e}),n.emit(`ui:toast`,{text:e===`ski`?`Switched to skis`:`Switched to snowboard`})}}}updateRide(e){let{input:t}=this.ctx,n=this.phys,r=this.cfg.equipment===`snowboard`,i=this.updateSwap(e),a=+!!t.held(`right`)-!!t.held(`left`);this.steer=pg(this.steer,i?0:a,7,e);let o=t.held(`back`)&&n.grounded?1:0;this.brake=pg(this.brake,i?1:o,6,e);let s=t.held(`crouch`)&&!i,c=null;n.grounded&&t.held(`jump`)&&!i&&(this.charge=Math.min(1,t.heldFor(`jump`)/.7)),t.justReleased(`jump`)&&(n.grounded&&!i&&(c=Math.max(.15,this.charge)),this.charge=0),!t.held(`jump`)&&!t.justReleased(`jump`)&&(this.charge=0);let l=s?r?.32:.24:.5+this.brake*.15,u=t.held(`forward`)&&n.grounded&&!s&&!i&&n.speed<6&&this.brake<.2;!r&&u?this.anim.polePhase=(this.anim.polePhase+e*fg*1.25)%fg:!r&&this.anim.pole<.05&&(this.anim.polePhase=0),this.anim.pole=pg(this.anim.pole,!r&&u?1:0,6,e);let d=+!!t.held(`forward`);!r&&u&&(d=.5+1.5*Math.max(0,Math.sin(this.anim.polePhase))),n.stepRide(e,{steer:this.steer,throttle:d,brake:this.brake,tuck:s,jump:c},l),this.handleEvents(n.events),n.events.length=0,(this.loco===`air`||!n.grounded&&n.airTime>.2)&&this.updateAir(e),this.loco===`ride`&&n.grounded&&n.slopeDeg>52&&n.speed>4&&this.startRagdoll(`fall`,.45),n.grounded&&n.surface===`rock`&&n.speed>4&&(this.ctx.state.player.impact=Math.min(1,this.ctx.state.player.impact+e*.12),this.lastHit=this.time)}handleEvents(e){for(let t of e)t.type===`takeoff`?t.jumped&&(this.enterAir(),this.crouchVel-=6):t.type===`land`?this.loco===`air`?this.land(t.normalSpeed):t.normalSpeed>4&&(this.absorb=Math.min(1,t.normalSpeed/10),this.crouchVel+=Math.min(4,t.normalSpeed*.3)):t.type===`hit`&&(this.lastAirOrHit=this.time,t.speed>11||t.speed>7&&this.loco===`air`?this.startRagdoll(`obstacle`,Math.min(1,.35+t.speed/25)):this.hurt(Math.min(.7,t.speed/14),`obstacle`))}enterAir(){this.loco!==`air`&&(this.loco=`air`,this.resetAir(),this.air.startY=this.air.peakY=this.phys.pos.y)}updateAir(e){let{input:t}=this.ctx;this.loco!==`air`&&this.enterAir();let n=this.air,r=this.cfg.equipment===`snowboard`;n.time+=e,n.peakY=Math.max(n.peakY,this.phys.pos.y);let i=+!!t.held(`back`)-!!t.held(`forward`),a=+!!t.held(`left`)-!!t.held(`right`),o=n.time>.08;if(i&&o)n.flipVel=pg(n.flipVel,i*7.6,6,e),n.tricked=!0;else{let t=Math.round(n.flip/fg)*fg;n.flipVel+=((t-n.flip)*28-n.flipVel*8.5)*e}if(a&&o)n.spinVel=pg(n.spinVel,a*(r?7:6.3),5,e),n.tricked=!0;else{let t=Math.round(n.spin/Math.PI)*Math.PI;n.spinVel+=((t-n.spin)*28-n.spinVel*8.5)*e}n.flipVel=V.clamp(n.flipVel,-8,8),n.spinVel=V.clamp(n.spinVel,-8,8),n.flip+=n.flipVel*e,n.spin+=n.spinVel*e,t.held(`crouch`)&&o&&(n.grabTime+=e)}land(e){let t=this.air,{bus:n}=this.ctx,r=this.cfg.equipment===`snowboard`,i=Math.round(t.flip/fg),a=Math.round(t.spin/Math.PI),o=Math.abs(t.flip-i*fg),s=Math.abs(t.spin-a*Math.PI),c=this.phys.speed;this.lastAirOrHit=this.time,this.loco=`ride`;let l=t.peakY-this.phys.pos.y;if(o>1||s>1.1&&c>6||e>15.5){this.startRagdoll(`landing`,Math.min(1,.45+e/30+o*.2));return}this.phys.heading+=a*Math.PI;let u=V.clamp((e-7)/8,0,.6)+o*.35+s*.25;u>.06&&this.hurt(u,`landing`),this.absorb=V.clamp(e/9,.25,1),this.crouchVel+=Math.min(7,1.5+e*.6),this.bounceVel-=Math.min(1.2,.25+e*.08),this.anim.flail=Math.min(1,o*1.2+s),this.anim.flip=t.flip-i*fg,this.anim.spin=t.spin-a*Math.PI;let d=u<.25,f=[],p=Math.abs(a)*180;p>=180&&f.push(`${p}`);let m=Math.abs(i);m&&f.push(`${[``,``,`Double `,`Triple `,`Quad `][Math.min(m,4)]}${i>0?`Backflip`:`Frontflip`}`);let h=t.grabTime>.25;if(h&&f.push(r?`Indy Grab`:`Mute Grab`),!f.length&&t.time>1.3&&f.push(l>12?`Huck`:`Big Air`),f.length&&d){let e=Math.round((100+m*500+p*1.6+(h?150+t.grabTime*100:0)+t.time*60)*(u<.08?1.25:1));n.emit(`player:trick`,{name:f.join(` `),score:e})}t.flip=t.spin=t.flipVel=t.spinVel=0,t.grabTime=0}updateSwap(e){return this.swapT<0?!1:(this.swapT+=e,this.phys.vel.multiplyScalar(Math.exp(-e*6)),!this.swapped&&this.swapT>.45&&(this.swapped=!0,this.gearOn=!this.gearOn,this.applyGear()),this.swapT>.9?(this.swapT=-1,this.loco=this.gearOn?`ride`:`walk`,this.phys.vel.set(0,0,0),!1):!0)}updateWalk(e){let{input:t}=this.ctx,n=this.phys,r=this.updateSwap(e),i=+!!t.held(`forward`)-!!t.held(`back`),a=+!!t.held(`right`)-!!t.held(`left`),o=this.rig.mode===`first`;o&&(n.heading+=this.rig.lookYaw*.9,this.rig.lookYaw*=.1);let s=o?n.heading:this.rig.orbitYaw,c=-Math.sin(s),l=-Math.cos(s),u=Math.cos(s),d=-Math.sin(s),f=c*i+u*a,p=l*i+d*a;r&&(f=p=0);let m=Math.hypot(f,p);m>1&&(f/=m,p/=m);let h=o?n.heading:null;n.stepWalk(e,{moveX:f,moveZ:p,run:t.held(`crouch`),jump:t.justPressed(`jump`)&&!r}),h!==null&&(n.heading=h);for(let e of n.events)e.type===`land`&&e.normalSpeed>9&&this.hurt(Math.min(.8,(e.normalSpeed-8)/8),`fall`),e.type===`land`&&e.normalSpeed>14&&this.startRagdoll(`fall`,.6),e.type===`hit`&&e.speed>3&&this.hurt(.1,`obstacle`);n.events.length=0;let g=Math.hypot(n.vel.x,n.vel.z),_=g>2.6?1.05:.7;this.anim.walkPhase+=g*e/_*Math.PI;let v=g<.12?0:g<2.2?Math.min(1,g/1.5):1+Math.min(1,(g-2.2)/1.8);this.anim.walkBlend=pg(this.anim.walkBlend,v,8,e)}updateRagdoll(e){let t=this.ragdoll;t.step(e),t.apply(this.model),this.placeBoardBetweenFeet();let n=t.pelvis,r=this.ctx.world.terrain;this.phys.pos.set(n.x,r.heightAt(n.x,n.z),n.z),t.velocity(this.phys.vel,e),this.phys.grounded=n.y-r.heightAt(n.x,n.z)<.4,(t.stillFor>1.1&&t.time>1.5||t.time>8)&&this.finishRagdoll()}placeBoardBetweenFeet(){if(this.cfg.equipment!==`snowboard`)return;let e=this.model,t=this.cfg.stance===`goofy`,n=t?e.j.rAnkle:e.j.lAnkle,r=t?e.j.lAnkle:e.j.rAnkle,i=n.getWorldPosition(new U),a=r.getWorldPosition(new U).sub(i).normalize();n.getWorldQuaternion(vg);let o=gg.set(0,1,0).applyQuaternion(vg),s=a,c=new U().crossVectors(o,s).normalize(),l=new U().crossVectors(s,c),u=new At().setFromRotationMatrix(new G().makeBasis(c,l,s));e.setWorldQuat(e.board,u)}updateAnchored(e,t){let n=this.model;if(!this.wasAnchored){this.wasAnchored=!0,this.loco===`ragdoll`&&this.endRagdoll(),this.loco=`anchored`,this.swapT=-1,this.resetAir(),this.recover=null,this.phys.vel.set(0,0,0);let e=this.rig.mode===`first`?this.phys.heading+this.rig.lookYaw:this.rig.orbitYaw;this.rig.lookYaw=hg(e-t.heading),this.anchorHeading=t.heading}this.applyGear(),this.lastAnchorPos.copy(t.position),this.phys.pos.copy(t.position),this.phys.vel.copy(t.velocity),this.phys.heading=t.heading,this.phys.grounded=!0,this.updateImpact(e),this.writeState(),n.root.position.copy(t.position),n.root.quaternion.setFromEuler(xg.set(t.pitch??0,t.heading,t.roll??0,`YXZ`));let r=this.anim;r.kind=ig(t.pose),r.equipment=this.cfg.equipment,r.goofy=this.cfg.stance===`goofy`,r.holding=t.holding??null,r.carrying=!1,r.crouch=pg(r.crouch,t.pose===`tbar`?.3:.12,5,e),r.lean=pg(r.lean,0,5,e),r.forward=pg(r.forward,t.pose===`tbar`?-.1:.1,5,e),r.plow=pg(r.plow,0,5,e),r.tuck=r.air=r.grab=r.flail=r.swap=r.pole=0,r.flip=r.spin=0;let i=Math.hypot(t.velocity.x,t.velocity.z);r.walkPhase+=i*e/.7*Math.PI;let a=t.pose===`walk`||t.pose===`carry`?i<.12?0:Math.min(1,i/1.5):0;r.walkBlend=pg(r.walkBlend,a,8,e);let o=t.position.y;r.groundAt=()=>o;let s=t.kind===`lodge`;this.rig.mode===`first`&&(this.rig.lookYaw=hg(this.rig.lookYaw+this.anchorHeading-t.heading)),this.anchorHeading=t.heading;let c=s?Math.PI:2.4;r.lookYaw=V.clamp(this.rig.lookYaw,-1.3,1.3),r.lookPitch=this.rig.lookPitch,Qh(n,r),r.groundAt=(e,t)=>this.ctx.world.terrain.heightAt(e,t),this.rig.update(e,n,{bodyYaw:t.heading,travelYaw:t.heading,speed:s?0:t.velocity.length(),lean:0,moving:!s,freeLookLimit:c,recenter:!1})}leaveAnchor(){this.wasAnchored=!1;let e=this.lastAnchorPos,t=_g.copy(this.phys.vel);if(this.phys.place(e.x,void 0,e.z,this.phys.heading),this.phys.grounded=!0,this.gearOn&&t.lengthSq()>.01){let e=this.phys.normal;this.phys.vel.copy(t).addScaledVector(e,-t.dot(e)),Math.hypot(t.x,t.z)>.5&&(this.phys.heading=Math.atan2(-t.x,-t.z))}this.loco=this.gearOn?`ride`:`walk`,this.anim.kind=`ride`,this.model.attachGearToFeet(!1),this.applyGear(),this.rig.lookYaw=0}updateImpact(e){let t=this.ctx.state.player;this.time-this.lastHit>1.4&&(t.impact=Math.max(0,t.impact-e*.22))}updateSafety(){let{world:e,saves:t}=this.ctx,n=this.phys,r=e.terrain;!r.inBounds(n.pos.x,n.pos.z,2)||n.pos.y<r.minHeight-50?this.resetToSafeSpot(`out-of-bounds`):(this.loco!==`air`&&n.grounded||(this.lastAirOrHit=this.time),(this.loco===`ride`||this.loco===`walk`)&&n.grounded&&this.swapT<0&&!this.recover&&n.slopeDeg<32&&n.speed<22&&this.ctx.state.player.impact<.35&&n.surface!==`rock`&&r.inBounds(n.pos.x,n.pos.z,60)&&this.time-this.lastAirOrHit>2&&t.recordSafeSpot(n.pos,n.heading,3))}writeState(){let e=this.ctx.state.player,t=this.phys;e.position.copy(t.pos),e.velocity.copy(t.vel),e.heading=t.heading,e.speedKmh=t.vel.length()*3.6,e.grounded=t.grounded,e.equipment=this.cfg.equipment,e.cameraMode=this.rig.mode,e.altitude=t.pos.y;let n,r=this.ctx.state.anchor;n=r?r.kind:this.loco===`ragdoll`?`ragdoll`:this.loco===`air`?`air`:this.loco===`walk`||!this.gearOn?`walk`:this.cfg.equipment,e.mode=n}animate(e){let t=this.model,n=this.phys,r=this.anim,{input:i}=this.ctx,a=this.cfg.equipment===`snowboard`;if(r.equipment=this.cfg.equipment,r.goofy=this.cfg.stance===`goofy`,r.holding=null,r.carrying=!this.gearOn,this.loco===`ragdoll`)return;r.swap=this.swapT>=0?Math.sin(Math.min(1,this.swapT/.9)*Math.PI):0,this.absorb=Math.max(0,this.absorb-e*2.2);let o=n.speed;if(this.loco===`walk`){r.kind=`walk`,t.root.position.copy(n.pos),vg.setFromAxisAngle(bg,n.heading),t.root.quaternion.slerp(vg,1-Math.exp(-e*14)),r.lookYaw=(this.rig.mode,0),r.lookPitch=this.rig.mode===`first`?this.rig.lookPitch:0,Qh(t,r),this.blendRecover(e);return}r.kind=`ride`;let s=this.loco===`air`,c=i.held(`crouch`)&&!s&&this.swapT<0?1:0,l=s?0:V.clamp(-Math.atan2(o*n.turnRate,_h),-.85,.85)*V.clamp(o/3,0,1);[r.lean,this.leanVel]=mg(r.lean,this.leanVel,l,8,.8,e);let u=Math.min(1,Math.abs(this.leanVel)*.6)*V.clamp(o/6,0,1),d=Math.abs(r.lean)*.25,f=+(!s&&o<.4&&this.swapT<0),p=.22+c*(a?.4:.6)+this.charge*.6+this.brake*.12+this.absorb*.4+d-u*.08+(this.recover?.5*(1-this.recover.t):0)+f*Math.sin(this.time*1.1)*.03*(1-r.pole)+r.pole*Math.max(0,Math.sin(r.polePhase))*.18;[r.crouch,this.crouchVel]=mg(r.crouch,this.crouchVel,Math.min(1,p),13,.55,e),r.crouch=V.clamp(r.crouch,-.12,1.05),r.forward=pg(r.forward,.35+c*.55+(i.held(`forward`)?.12:0)-this.absorb*.1+this.charge*.1,6,e),r.tuck=pg(r.tuck,a?0:c,6,e),r.air=pg(r.air,+!!s,7,e),r.grab=pg(r.grab,s&&i.held(`crouch`)&&this.air.time>.08?1:0,10,e),r.flail=Math.max(0,r.flail-e*1.5);let m=this.brake*V.clamp((o-4)/5,0,1);Math.abs(this.steer)>.2&&(this.stopDir=Math.sign(this.steer)),this.stopYaw=pg(this.stopYaw,(a?1:m)*m*this.stopDir*1.05,6,e),r.plow=pg(r.plow,a?0:this.brake*(1-m),6,e),m>.1&&(r.lean=pg(r.lean,this.stopDir*.4*m,6,e)),s?(r.flip=this.air.flip,r.spin=this.air.spin):(r.flip=pg(r.flip,0,10,e),r.spin=pg(r.spin,0,10,e)),r.lookYaw=this.rig.mode===`first`?this.rig.lookYaw:0,r.lookPitch=this.rig.mode===`first`?this.rig.lookPitch:0,[this.bounceY,this.bounceVel]=mg(this.bounceY,this.bounceVel,0,14,.5,e),t.root.position.copy(n.pos),s||t.root.position.addScaledVector(n.normal,Math.max(-.12,this.bounceY)*t.root.scale.x),yg.setFromAxisAngle(bg,n.heading-this.stopYaw),vg.setFromUnitVectors(bg,n.normal).multiply(yg),t.root.quaternion.slerp(vg,1-Math.exp(-e*16)),Qh(t,r),this.blendRecover(e)}blendRecover(e){let t=this.recover;if(!t)return;t.t=Math.min(1,t.t+e/1.1);let n=t.t*t.t*(3-2*t.t),r=this.model;for(let[e,i]of t.quats)r.j[e].quaternion.copy(i.clone().slerp(r.j[e].quaternion,n));r.root.position.lerpVectors(t.rootPos,r.root.position,n),r.root.quaternion.copy(t.rootQuat.clone().slerp(r.root.quaternion,n)),r.root.updateMatrixWorld(!0),t.t>=1&&(this.recover=null)}updateCamera(e){let t=this.phys,n=Math.hypot(t.vel.x,t.vel.z),r=n>1?Math.atan2(-t.vel.x,-t.vel.z):t.heading,i=this.loco===`ragdoll`;this.rig.update(e,this.model,{bodyYaw:t.heading-this.stopYaw*.3,travelYaw:r,speed:t.speed,lean:this.anim.lean,moving:n>2||i,freeLookLimit:this.loco===`walk`?.3:2,recenter:this.loco!==`walk`,ragdollFocus:i?this.ragdoll.pelvis:null})}};function Cg(e){if(new URLSearchParams(location.search).has(`fly`)){Vp(e);return}let t=new Sg(e);e.engine.addSystem(t),window.player=t,Gm(t=>wg(t,e))}function wg(e,t){let n=new md({antialias:!0,alpha:!0});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.outputColorSpace=ze,n.toneMapping=4,n.shadowMap.enabled=!0,n.domElement.style.cssText=`width:100%;height:100%;display:block;cursor:grab`,e.appendChild(n.domElement);let r=new Fn,i=new Ms(30,1,.1,50);i.position.set(0,1.25,5.6),i.lookAt(0,.95,0),r.add(new bs(0xdfeeff,9083560,1.6));let a=new Ls(0xffffff,2.4);a.position.set(2.5,4,3),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),r.add(a);let o=new Ls(0x9fc7ff,1.2);o.position.set(-3,2,-3),r.add(o);let s=new Y(new ca(1.4,48),new Ro({opacity:.25}));s.rotation.x=-Math.PI/2,s.receiveShadow=!0,r.add(s);let c=null,l=Uh(),u=()=>{c?.dispose();let e=bm();c=new lh(e),c.setGear(e.equipment,!0,!1),r.add(c.root)};u();let d=t.bus.on(`settings:changed`,({path:e})=>{(e===`*`||e.startsWith(`character`))&&u()}),f=.5,p=!1,m=0,h=0,g=0,_=performance.now();n.domElement.addEventListener(`pointerdown`,e=>{p=!0,m=e.clientX,n.domElement.setPointerCapture(e.pointerId)}),n.domElement.addEventListener(`pointermove`,e=>{p&&(f+=(e.clientX-m)*.01,m=e.clientX)}),n.domElement.addEventListener(`pointerup`,()=>{p=!1});let v=t=>{h=requestAnimationFrame(v);let a=Math.min(.05,(t-_)/1e3);_=t,g+=a,p||(f+=a*.35);let o=e.clientWidth||300,s=e.clientHeight||400;n.domElement.width!==Math.floor(o*n.getPixelRatio())&&(n.setSize(o,s,!1),i.aspect=o/s,i.updateProjectionMatrix()),c&&(c.root.rotation.set(0,f,0),l.equipment=c.config.equipment,l.goofy=c.config.stance===`goofy`,l.time=g,l.crouch=.12+Math.sin(g*.8)*.03,l.forward=.15,l.lookYaw=Math.sin(g*.4)*.3,Qh(c,l)),n.render(r,i)};return h=requestAnimationFrame(v),()=>{cancelAnimationFrame(h),d(),c?.dispose(),n.dispose(),n.domElement.remove()}}var $=(e,t,n)=>({lat:e,lon:t,ele:n}),Tg=[{id:`peak-to-creek`,name:`Peak to Creek`,difficulty:`black`,width:50,groomed:!0,path:[$(50.0593,-122.956),$(50.06083,-122.95873),$(50.06121,-122.95961),$(50.06221,-122.9624),$(50.06255,-122.96318),$(50.0636,-122.96501),$(50.06388,-122.96558),$(50.0643,-122.96673),$(50.0649,-122.96788),$(50.06592,-122.9696),$(50.06921,-122.97477),$(50.07069,-122.97698),$(50.07247,-122.97944),$(50.07394,-122.98031),$(50.07875,-122.98264),$(50.08241,-122.98437),$(50.08546,-122.98566),$(50.08791,-122.98652),$(50.08976,-122.98695),$(50.09354,-122.98705),$(50.09407,-122.98727),$(50.095,-122.988)]},{id:`highway-86`,name:`Highway 86`,difficulty:`blue`,width:30,groomed:!0,path:[$(50.0593,-122.956),$(50.05792,-122.95578),$(50.05721,-122.95552),$(50.05672,-122.95514),$(50.05629,-122.95463),$(50.05591,-122.95397),$(50.05569,-122.95329),$(50.05561,-122.9526),$(50.05568,-122.95188),$(50.05589,-122.95114),$(50.05611,-122.94982),$(50.05607,-122.94813),$(50.05611,-122.94809),$(50.05626,-122.94825),$(50.05631,-122.94821),$(50.05638,-122.94788),$(50.05657,-122.94744),$(50.05695,-122.94696),$(50.05718,-122.9468),$(50.0577,-122.94677),$(50.05838,-122.94699),$(50.0585,-122.94688),$(50.05822,-122.94508),$(50.05822,-122.94469),$(50.05844,-122.94379),$(50.05845,-122.94352),$(50.05828,-122.94261),$(50.05822,-122.94039),$(50.05846,-122.93949),$(50.05895,-122.93859),$(50.05969,-122.93769),$(50.06148,-122.936),$(50.06258,-122.93475),$(50.06315,-122.93378),$(50.06414,-122.93118),$(50.06438,-122.93073),$(50.06467,-122.93038),$(50.0652,-122.93)]},{id:`whistler-bowl`,name:`Whistler Bowl`,difficulty:`double-black`,width:110,groomed:!1,path:[$(50.0593,-122.956),$(50.05917,-122.95523),$(50.05913,-122.95461),$(50.05919,-122.95297),$(50.05927,-122.95186),$(50.0594,-122.95095),$(50.0596,-122.95023),$(50.05986,-122.94971),$(50.06047,-122.94903),$(50.06144,-122.94751),$(50.06173,-122.94722),$(50.06284,-122.9466),$(50.06374,-122.94591),$(50.06425,-122.94546),$(50.06456,-122.94495),$(50.0647,-122.94437),$(50.06464,-122.94374),$(50.06441,-122.94304),$(50.06429,-122.94256),$(50.06429,-122.94229),$(50.06441,-122.94224),$(50.06491,-122.94247),$(50.0652,-122.94242),$(50.06622,-122.94186),$(50.06659,-122.94176),$(50.06737,-122.94177),$(50.06775,-122.94193),$(50.0681,-122.94223),$(50.06851,-122.94278),$(50.0692,-122.944)]},{id:`glacier-bowl`,name:`Glacier Bowl`,difficulty:`black`,width:80,groomed:!1,path:[$(50.0593,-122.956),$(50.06012,-122.95643),$(50.06067,-122.95643),$(50.06123,-122.95616),$(50.06188,-122.95565),$(50.06262,-122.95491),$(50.06325,-122.95412),$(50.06378,-122.95328),$(50.06429,-122.95214),$(50.065,-122.95)]},{id:`the-cirque`,name:`The Cirque`,difficulty:`double-black`,width:50,groomed:!1,path:[$(50.0593,-122.956),$(50.065,-122.95)]},{id:`doom-and-gloom`,name:`Doom & Gloom`,difficulty:`double-black`,width:40,groomed:!1,path:[$(50.0593,-122.956),$(50.06057,-122.9533),$(50.06162,-122.95159),$(50.06206,-122.95117),$(50.06259,-122.95082),$(50.06339,-122.95048),$(50.065,-122.95)]},{id:`west-bowl`,name:`West Bowl`,difficulty:`black`,width:90,groomed:!1,path:[$(50.0593,-122.956),$(50.0596,-122.95804),$(50.05976,-122.95853),$(50.06037,-122.95977),$(50.06049,-122.96028),$(50.06055,-122.96152),$(50.06068,-122.96204),$(50.06093,-122.96243),$(50.06131,-122.96269),$(50.06181,-122.96281),$(50.0628,-122.96324),$(50.06415,-122.96419),$(50.06471,-122.96441),$(50.06487,-122.96437),$(50.06495,-122.96426),$(50.06495,-122.96407),$(50.0646,-122.9632),$(50.06455,-122.96295),$(50.0646,-122.96259),$(50.06495,-122.9621),$(50.06592,-122.96105),$(50.06633,-122.96031),$(50.06657,-122.95962),$(50.06691,-122.95914),$(50.06712,-122.95898),$(50.06778,-122.95883),$(50.06923,-122.95892),$(50.06963,-122.95882),$(50.06996,-122.95863),$(50.07022,-122.95834),$(50.07032,-122.95785),$(50.07025,-122.95715),$(50.06991,-122.95598),$(50.069,-122.9535)]},{id:`bagel-bowl`,name:`Bagel Bowl`,difficulty:`black`,width:70,groomed:!1,path:[$(50.0593,-122.956),$(50.06108,-122.95772),$(50.06212,-122.9583),$(50.06304,-122.95831),$(50.06401,-122.95795),$(50.06597,-122.9565),$(50.06765,-122.95497),$(50.069,-122.9535)]},{id:`upper-peak-to-creek`,name:`Upper Peak to Creek`,difficulty:`blue`,width:40,groomed:!0,path:[$(50.0593,-122.956),$(50.06007,-122.95643),$(50.06021,-122.95665),$(50.06049,-122.9576),$(50.0608,-122.95758),$(50.06104,-122.95775),$(50.06216,-122.95881),$(50.06299,-122.95943),$(50.06341,-122.95967),$(50.06386,-122.95972),$(50.06432,-122.95958),$(50.0648,-122.95924),$(50.06531,-122.95871),$(50.06606,-122.95758),$(50.0663,-122.95699),$(50.06646,-122.95637),$(50.06672,-122.95579),$(50.06709,-122.95524),$(50.06771,-122.9546),$(50.069,-122.9535)]},{id:`shale-slope`,name:`Shale Slope`,difficulty:`black`,width:60,groomed:!1,path:[$(50.0593,-122.956),$(50.0584,-122.95536),$(50.05806,-122.95491),$(50.05795,-122.95467),$(50.05813,-122.95407),$(50.0586,-122.95313),$(50.05935,-122.95184),$(50.06038,-122.9502),$(50.06134,-122.94884),$(50.06223,-122.94778),$(50.06304,-122.947),$(50.06378,-122.94651),$(50.06552,-122.94556),$(50.0692,-122.944)]},{id:`the-saddle`,name:`The Saddle`,difficulty:`black`,width:70,groomed:!1,path:[$(50.059,-122.9345),$(50.06011,-122.9365),$(50.06077,-122.93713),$(50.06135,-122.93707),$(50.06197,-122.93652),$(50.06323,-122.93448),$(50.06431,-122.93222),$(50.0652,-122.93)]},{id:`harmony-ridge`,name:`Harmony Ridge`,difficulty:`blue`,width:45,groomed:!0,path:[$(50.059,-122.9345),$(50.06056,-122.93206),$(50.06089,-122.93168),$(50.06115,-122.93149),$(50.06149,-122.9314),$(50.06162,-122.93122),$(50.06181,-122.93057),$(50.06194,-122.93029),$(50.06211,-122.93011),$(50.06233,-122.93002),$(50.06285,-122.93007),$(50.06358,-122.93053),$(50.06412,-122.93063),$(50.0652,-122.93)]},{id:`harmony-piste`,name:`Harmony Piste`,difficulty:`blue`,width:50,groomed:!0,path:[$(50.059,-122.9345),$(50.05969,-122.93226),$(50.06011,-122.93111),$(50.06091,-122.92965),$(50.06175,-122.92869),$(50.06208,-122.92851),$(50.06235,-122.92852),$(50.06256,-122.92872),$(50.06307,-122.92883),$(50.06368,-122.92852),$(50.06398,-122.92848),$(50.06427,-122.9286),$(50.06461,-122.92899),$(50.0652,-122.93)]},{id:`boomer-bowl`,name:`Boomer Bowl`,difficulty:`black`,width:70,groomed:!1,path:[$(50.059,-122.9345),$(50.0597,-122.9341),$(50.05988,-122.93411),$(50.06062,-122.93457),$(50.0615,-122.93456),$(50.06229,-122.9343),$(50.06314,-122.93384),$(50.06381,-122.93318),$(50.06432,-122.93232),$(50.06479,-122.93121),$(50.0652,-122.93)]},{id:`harmony-horseshoes`,name:`Harmony Horseshoes`,difficulty:`black`,width:60,groomed:!1,path:[$(50.059,-122.9345),$(50.05946,-122.93152),$(50.05976,-122.93003),$(50.06008,-122.92904),$(50.06044,-122.92821),$(50.06087,-122.92756),$(50.06142,-122.92728),$(50.06209,-122.92738),$(50.06312,-122.92807),$(50.0652,-122.93)]},{id:`burnt-stew-trail`,name:`Burnt Stew Trail`,difficulty:`green`,width:25,groomed:!0,path:[$(50.059,-122.9345),$(50.05688,-122.93354),$(50.05626,-122.93342),$(50.05607,-122.93352),$(50.05602,-122.93348),$(50.05599,-122.93322),$(50.0557,-122.93338),$(50.055,-122.9342),$(50.05434,-122.93472),$(50.05409,-122.93475),$(50.05387,-122.93463),$(50.05377,-122.93444),$(50.05377,-122.93417),$(50.05409,-122.93342),$(50.05425,-122.9329),$(50.05435,-122.93226),$(50.0544,-122.93065),$(50.05447,-122.92986),$(50.0546,-122.92915),$(50.0548,-122.9285),$(50.05524,-122.92744),$(50.05532,-122.92705),$(50.0553,-122.92676),$(50.0552,-122.92655),$(50.05513,-122.92611),$(50.05509,-122.92543),$(50.05511,-122.92337),$(50.05518,-122.92235),$(50.05546,-122.92066),$(50.05568,-122.92001),$(50.05604,-122.91843),$(50.0565,-122.915)]},{id:`symphony-amphitheatre`,name:`Symphony Amphitheatre`,difficulty:`blue`,width:70,groomed:!0,path:[$(50.0558,-122.933),$(50.05537,-122.93326),$(50.05519,-122.93312),$(50.05511,-122.93266),$(50.05509,-122.92988),$(50.05495,-122.92788),$(50.05467,-122.92602),$(50.05451,-122.92524),$(50.05415,-122.92399),$(50.05418,-122.92305),$(50.05441,-122.92175),$(50.05502,-122.91957),$(50.0565,-122.915)]},{id:`rhapsody-bowl`,name:`Rhapsody Bowl`,difficulty:`blue`,width:60,groomed:!0,path:[$(50.0558,-122.933),$(50.05535,-122.93345),$(50.05527,-122.9334),$(50.05519,-122.93301),$(50.05553,-122.9316),$(50.05678,-122.92765),$(50.05703,-122.92652),$(50.05716,-122.92557),$(50.05724,-122.92341),$(50.05742,-122.92228),$(50.0574,-122.92178),$(50.05724,-122.92131),$(50.05695,-122.92087),$(50.05652,-122.92046),$(50.05624,-122.92005),$(50.05609,-122.91964),$(50.05609,-122.91923),$(50.05622,-122.91882),$(50.05634,-122.91784),$(50.05627,-122.91576),$(50.05633,-122.91542),$(50.0565,-122.915)]},{id:`piccolo`,name:`Piccolo`,difficulty:`black`,width:45,groomed:!1,path:[$(50.0558,-122.933),$(50.05573,-122.93224),$(50.05555,-122.93158),$(50.05422,-122.92838),$(50.05372,-122.92707),$(50.05331,-122.92578),$(50.05299,-122.9245),$(50.05275,-122.92323),$(50.05283,-122.92188),$(50.05322,-122.92045),$(50.05419,-122.91856),$(50.0565,-122.915)]},{id:`low-road`,name:`Low Road`,difficulty:`green`,width:25,groomed:!0,path:[$(50.0652,-122.93),$(50.06718,-122.93149),$(50.06823,-122.93217),$(50.06903,-122.93254),$(50.06978,-122.93277),$(50.07167,-122.9331),$(50.0725,-122.93348),$(50.07345,-122.9341),$(50.074,-122.93464),$(50.07431,-122.9351),$(50.0755,-122.9375)]},{id:`ego-bowl`,name:`Ego Bowl`,difficulty:`blue`,width:70,groomed:!0,path:[$(50.0692,-122.944),$(50.07149,-122.94223),$(50.07265,-122.94123),$(50.07343,-122.94042),$(50.07424,-122.93938),$(50.0755,-122.9375)]},{id:`pig-alley`,name:`Pig Alley`,difficulty:`black`,width:45,groomed:!1,path:[$(50.0692,-122.944),$(50.07053,-122.94064),$(50.07128,-122.93923),$(50.07165,-122.93869),$(50.07214,-122.93827),$(50.07273,-122.93795),$(50.07365,-122.93772),$(50.0755,-122.9375)]},{id:`chunkys-choice`,name:`Chunky's Choice`,difficulty:`black`,width:40,groomed:!0,path:[$(50.0692,-122.944),$(50.07083,-122.94398),$(50.0717,-122.94387),$(50.07236,-122.94366),$(50.07298,-122.94335),$(50.07356,-122.94294),$(50.07406,-122.94233),$(50.07449,-122.94152),$(50.0749,-122.94021),$(50.0755,-122.9375)]},{id:`sneaky`,name:`Sneaky`,difficulty:`blue`,width:40,groomed:!0,path:[$(50.0692,-122.944),$(50.07122,-122.94069),$(50.07213,-122.93953),$(50.07342,-122.93857),$(50.0755,-122.9375)]},{id:`twinkle`,name:`Twinkle`,difficulty:`green`,width:30,groomed:!0,path:[$(50.0675,-122.947),$(50.06806,-122.94677),$(50.0684,-122.94638),$(50.06906,-122.94487),$(50.06975,-122.94286),$(50.07003,-122.94228),$(50.07026,-122.94199),$(50.07063,-122.94204),$(50.07112,-122.9424),$(50.07133,-122.94247),$(50.07188,-122.94228),$(50.07251,-122.94187),$(50.07273,-122.94179),$(50.073,-122.94187),$(50.07312,-122.94179),$(50.07336,-122.94113),$(50.07358,-122.94009),$(50.07361,-122.93945),$(50.07355,-122.93916),$(50.07359,-122.93908),$(50.07381,-122.93904),$(50.07426,-122.93875),$(50.0755,-122.9375)]},{id:`pony-trail`,name:`Pony Trail`,difficulty:`green`,width:30,groomed:!0,path:[$(50.0675,-122.947),$(50.07113,-122.94949),$(50.07166,-122.94991),$(50.07188,-122.95016),$(50.0718,-122.95024),$(50.07188,-122.95046),$(50.07228,-122.95077),$(50.07345,-122.95095),$(50.07555,-122.95092),$(50.07708,-122.95077),$(50.07745,-122.95067),$(50.07763,-122.95051),$(50.0776,-122.95128),$(50.07777,-122.9517),$(50.07795,-122.95184),$(50.07818,-122.95192),$(50.07933,-122.95197),$(50.08057,-122.95245),$(50.08195,-122.95314),$(50.08269,-122.95329),$(50.08291,-122.953),$(50.08294,-122.95249),$(50.08279,-122.95184),$(50.08249,-122.95118),$(50.08228,-122.95085),$(50.08163,-122.9502),$(50.08003,-122.94898),$(50.07987,-122.94874),$(50.07981,-122.94854),$(50.07991,-122.94829),$(50.08057,-122.94768),$(50.08112,-122.94731),$(50.08168,-122.94707),$(50.08224,-122.94697),$(50.08279,-122.947),$(50.08335,-122.94716),$(50.08414,-122.94721),$(50.08438,-122.9471),$(50.08472,-122.94673),$(50.08535,-122.94653),$(50.08618,-122.9465),$(50.08693,-122.94667),$(50.08757,-122.94704),$(50.08803,-122.94757),$(50.0884,-122.94825),$(50.08856,-122.94817),$(50.08881,-122.94831),$(50.08959,-122.94921),$(50.09005,-122.95003),$(50.09134,-122.9532),$(50.09168,-122.95379),$(50.09174,-122.95366),$(50.092,-122.95351),$(50.09248,-122.95348),$(50.09271,-122.95356),$(50.09291,-122.95373),$(50.09321,-122.9543),$(50.09386,-122.95512),$(50.096,-122.957)]},{id:`dave-murray`,name:`Dave Murray Downhill`,difficulty:`black`,width:45,groomed:!0,path:[$(50.069,-122.9535),$(50.06949,-122.95377),$(50.06983,-122.95406),$(50.07139,-122.95628),$(50.07221,-122.95717),$(50.07249,-122.95758),$(50.07379,-122.96029),$(50.07465,-122.96185),$(50.07589,-122.96382),$(50.07944,-122.96898),$(50.08239,-122.97299),$(50.08522,-122.97634),$(50.08669,-122.97844),$(50.08714,-122.97897),$(50.0885,-122.98023),$(50.08907,-122.98091),$(50.09042,-122.98279),$(50.09198,-122.98476),$(50.095,-122.988)]},{id:`ptarmigan`,name:`Ptarmigan`,difficulty:`blue`,width:50,groomed:!0,path:[$(50.069,-122.9535),$(50.06949,-122.95377),$(50.07036,-122.95468),$(50.07167,-122.95643),$(50.07282,-122.95816),$(50.07286,-122.95855),$(50.07242,-122.95959),$(50.07238,-122.96001),$(50.07251,-122.96044),$(50.07282,-122.96088),$(50.07364,-122.96173),$(50.07385,-122.96208),$(50.07393,-122.96238),$(50.07388,-122.96263),$(50.0739,-122.96283),$(50.07401,-122.963),$(50.07467,-122.96339),$(50.07483,-122.96367),$(50.07499,-122.96455),$(50.07512,-122.96494),$(50.07532,-122.96523),$(50.07559,-122.96542),$(50.0763,-122.96564),$(50.07708,-122.96611),$(50.07791,-122.96688),$(50.07829,-122.96743),$(50.07874,-122.96827),$(50.0795,-122.97)]},{id:`raven`,name:`Raven`,difficulty:`blue`,width:45,groomed:!0,path:[$(50.069,-122.9535),$(50.07216,-122.95635),$(50.07308,-122.95736),$(50.07337,-122.9578),$(50.07346,-122.95782),$(50.07355,-122.95746),$(50.07368,-122.95745),$(50.07392,-122.95767),$(50.07471,-122.95883),$(50.07618,-122.96148),$(50.07723,-122.96371),$(50.07838,-122.96671),$(50.0795,-122.97)]},{id:`jimmys-joker`,name:`Jimmy's Joker`,difficulty:`black`,width:40,groomed:!1,path:[$(50.069,-122.9535),$(50.072,-122.95533),$(50.07355,-122.95642),$(50.07467,-122.95736),$(50.07568,-122.95836),$(50.07658,-122.95943),$(50.07735,-122.96079),$(50.078,-122.96244),$(50.07862,-122.96495),$(50.0795,-122.97)]},{id:`tokum`,name:`Tokum`,difficulty:`blue`,width:40,groomed:!0,path:[$(50.069,-122.9535),$(50.06949,-122.95377),$(50.07042,-122.9548),$(50.07186,-122.95684),$(50.07243,-122.95779),$(50.07278,-122.95852),$(50.0729,-122.95906),$(50.07279,-122.95939),$(50.07234,-122.9602),$(50.07157,-122.96121),$(50.07129,-122.96171),$(50.07114,-122.96219),$(50.07114,-122.96263),$(50.07127,-122.96304),$(50.07155,-122.96355),$(50.07202,-122.96377),$(50.07197,-122.96406),$(50.07212,-122.96473),$(50.07326,-122.96708),$(50.0735,-122.9674),$(50.07359,-122.96745),$(50.07372,-122.96728),$(50.07485,-122.96767),$(50.0795,-122.97)]},{id:`fantastic`,name:`Fantastic`,difficulty:`blue`,width:45,groomed:!0,path:[$(50.0675,-122.947),$(50.0717,-122.95397),$(50.07369,-122.9574),$(50.07488,-122.95963),$(50.07572,-122.96142),$(50.07732,-122.96544),$(50.0795,-122.97)]},{id:`franzs-run`,name:`Franz's Run`,difficulty:`blue`,width:45,groomed:!0,path:[$(50.0745,-122.9575),$(50.07812,-122.96002),$(50.07861,-122.9605),$(50.07879,-122.96084),$(50.07859,-122.96122),$(50.07857,-122.96137),$(50.07873,-122.96156),$(50.07922,-122.96166),$(50.0805,-122.96172),$(50.08087,-122.96181),$(50.08177,-122.96221),$(50.08305,-122.96224),$(50.08337,-122.96228),$(50.08354,-122.9624),$(50.08356,-122.96261),$(50.08343,-122.96289),$(50.08337,-122.96321),$(50.08347,-122.96394),$(50.08381,-122.96471),$(50.08403,-122.96502),$(50.08453,-122.96548),$(50.0847,-122.96582),$(50.08478,-122.96629),$(50.08477,-122.96689),$(50.08464,-122.96823),$(50.08469,-122.96868),$(50.08482,-122.96898),$(50.08503,-122.96915),$(50.08539,-122.96961),$(50.08734,-122.97278),$(50.08865,-122.97545),$(50.08917,-122.97678),$(50.08959,-122.97809),$(50.09021,-122.97957),$(50.09101,-122.98122),$(50.09231,-122.98353),$(50.095,-122.988)]},{id:`upper-franzs`,name:`Upper Franz's`,difficulty:`blue`,width:40,groomed:!0,path:[$(50.0745,-122.9575),$(50.0756,-122.95791),$(50.07616,-122.95804),$(50.07656,-122.95801),$(50.07757,-122.95751),$(50.07792,-122.95753),$(50.07902,-122.95819),$(50.07941,-122.95833),$(50.0802,-122.9584),$(50.08066,-122.95863),$(50.0812,-122.95908),$(50.08198,-122.95998),$(50.0835,-122.962)]},{id:`fisheye`,name:`Fisheye`,difficulty:`black`,width:35,groomed:!1,path:[$(50.0745,-122.9575),$(50.07732,-122.95967),$(50.07947,-122.96114),$(50.08004,-122.96142),$(50.08099,-122.96166),$(50.08178,-122.96216),$(50.08257,-122.96219),$(50.0835,-122.962)]},{id:`bear-cub`,name:`Bear Cub`,difficulty:`green`,width:30,groomed:!0,path:[$(50.0795,-122.97),$(50.07987,-122.97011),$(50.07999,-122.97048),$(50.07997,-122.97137),$(50.07969,-122.97255),$(50.07976,-122.97292),$(50.08016,-122.97354),$(50.08037,-122.97378),$(50.08107,-122.97406),$(50.08256,-122.97405),$(50.0829,-122.97417),$(50.08279,-122.97445),$(50.08303,-122.9751),$(50.08381,-122.97608),$(50.08596,-122.97851),$(50.08687,-122.97975),$(50.08736,-122.98057),$(50.08761,-122.98086),$(50.08848,-122.98146),$(50.08892,-122.98189),$(50.09005,-122.98322),$(50.09127,-122.98445),$(50.09355,-122.98624),$(50.095,-122.988)]},{id:`wild-card`,name:`Wild Card`,difficulty:`black`,width:40,groomed:!1,path:[$(50.079,-122.972),$(50.08081,-122.97475),$(50.08126,-122.97531),$(50.08246,-122.97645),$(50.08292,-122.97702),$(50.08399,-122.9786),$(50.08504,-122.97976),$(50.08659,-122.9812),$(50.08927,-122.98344),$(50.095,-122.988)]},{id:`coffee-gully`,name:`Coffee Gully`,difficulty:`black`,width:35,groomed:!1,path:[$(50.079,-122.972),$(50.08089,-122.97743),$(50.0815,-122.97891),$(50.08283,-122.98174),$(50.08361,-122.983),$(50.08447,-122.98413),$(50.08542,-122.98512),$(50.08645,-122.98599),$(50.08808,-122.98756),$(50.08913,-122.98892),$(50.08972,-122.98924),$(50.09044,-122.98922),$(50.09131,-122.98886),$(50.09315,-122.98769),$(50.0938,-122.98745),$(50.09434,-122.9875),$(50.095,-122.988)]},{id:`habitat-park`,name:`Habitat Terrain Park`,difficulty:`terrain-park`,width:60,groomed:!0,path:[$(50.0805,-122.9425),$(50.08384,-122.94307),$(50.08506,-122.94345),$(50.08622,-122.94396),$(50.08655,-122.94391),$(50.08709,-122.94345),$(50.0874,-122.94337),$(50.08783,-122.94341),$(50.08991,-122.94409),$(50.09086,-122.94426),$(50.095,-122.9445)]},{id:`ratfink`,name:`Ratfink`,difficulty:`blue`,width:45,groomed:!0,path:[$(50.0805,-122.9425),$(50.08224,-122.9424),$(50.08362,-122.94193),$(50.08444,-122.94156),$(50.0863,-122.9411),$(50.08845,-122.94101),$(50.08959,-122.94123),$(50.09076,-122.94166),$(50.09225,-122.94254),$(50.095,-122.9445)]},{id:`old-man`,name:`Old Man`,difficulty:`black`,width:40,groomed:!1,path:[$(50.0805,-122.9425),$(50.08299,-122.94074),$(50.08443,-122.9399),$(50.08564,-122.93941),$(50.08691,-122.93906),$(50.08824,-122.93886),$(50.08934,-122.93881),$(50.09021,-122.93891),$(50.09086,-122.93916),$(50.09129,-122.93957),$(50.09217,-122.9407),$(50.09393,-122.94346),$(50.095,-122.9445)]},{id:`bobcat`,name:`Bobcat`,difficulty:`blue`,width:40,groomed:!0,path:[$(50.0805,-122.9425),$(50.08227,-122.94369),$(50.0834,-122.94428),$(50.08447,-122.94467),$(50.08568,-122.94499),$(50.0889,-122.9457),$(50.08942,-122.94591),$(50.08966,-122.94612),$(50.09015,-122.94615),$(50.09089,-122.94601),$(50.095,-122.9445)]},{id:`upper-olympic`,name:`Upper Olympic`,difficulty:`green`,width:40,groomed:!0,path:[$(50.0805,-122.9425),$(50.08498,-122.94574),$(50.0874,-122.94719),$(50.08775,-122.9475),$(50.08828,-122.94827),$(50.08851,-122.94848),$(50.08874,-122.94848),$(50.08895,-122.94827),$(50.08917,-122.94786),$(50.08947,-122.94747),$(50.08956,-122.94749),$(50.0897,-122.94776),$(50.08982,-122.9478),$(50.09016,-122.9477),$(50.09051,-122.94725),$(50.09083,-122.94644),$(50.0912,-122.94602),$(50.09177,-122.94563),$(50.09352,-122.94495),$(50.09427,-122.94488),$(50.09479,-122.94506),$(50.09507,-122.9455),$(50.09513,-122.94684),$(50.09507,-122.94744),$(50.0947,-122.94906),$(50.09465,-122.94974),$(50.0947,-122.95137),$(50.095,-122.95326),$(50.096,-122.957)]},{id:`lower-olympic`,name:`Lower Olympic`,difficulty:`green`,width:40,groomed:!0,path:[$(50.096,-122.957),$(50.09681,-122.9552),$(50.0973,-122.95431),$(50.09776,-122.95373),$(50.09827,-122.95325),$(50.0999,-122.9523),$(50.1017,-122.95172),$(50.1022,-122.95167),$(50.10263,-122.95186),$(50.10524,-122.95352),$(50.10607,-122.95394),$(50.10665,-122.95404),$(50.10698,-122.95383),$(50.10716,-122.95294),$(50.10726,-122.95275),$(50.10738,-122.95274),$(50.10751,-122.95291),$(50.10905,-122.95318),$(50.115,-122.9535)]},{id:`upper-whiskey-jack`,name:`Upper Whiskey Jack`,difficulty:`blue`,width:40,groomed:!0,path:[$(50.096,-122.957),$(50.10314,-122.95742),$(50.10446,-122.95739),$(50.10535,-122.95727),$(50.10583,-122.95707),$(50.10745,-122.95596),$(50.112,-122.9522)]},{id:`lower-whiskey-jack`,name:`Lower Whiskey Jack`,difficulty:`blue`,width:40,groomed:!0,path:[$(50.0995,-122.949),$(50.10334,-122.9488),$(50.10467,-122.94891),$(50.10555,-122.94931),$(50.10798,-122.95106),$(50.10885,-122.95162),$(50.10966,-122.95199),$(50.11054,-122.95218),$(50.112,-122.9522)]},{id:`expressway-whistler`,name:`Village Run`,difficulty:`green`,width:35,groomed:!0,path:[$(50.0995,-122.949),$(50.10448,-122.95281),$(50.10677,-122.95442),$(50.10803,-122.95511),$(50.10883,-122.95528),$(50.10914,-122.95496),$(50.10963,-122.95469),$(50.1103,-122.95448),$(50.11365,-122.95404),$(50.115,-122.9535)]},{id:`green-line`,name:`Green Line`,difficulty:`green`,width:30,groomed:!0,path:[$(50.0866,-122.895),$(50.08614,-122.89513),$(50.086,-122.89534),$(50.08602,-122.89568),$(50.08644,-122.89677),$(50.0876,-122.89862),$(50.08962,-122.90128),$(50.09085,-122.90306),$(50.0922,-122.90517),$(50.09662,-122.91264),$(50.09774,-122.9143),$(50.09864,-122.91539),$(50.09986,-122.91633),$(50.10031,-122.91659),$(50.10089,-122.91673),$(50.10103,-122.91689),$(50.10107,-122.91722),$(50.10101,-122.91771),$(50.10061,-122.91904),$(50.09986,-122.92046),$(50.09872,-122.92224),$(50.0986,-122.92255),$(50.0986,-122.92272),$(50.09908,-122.92289),$(50.10019,-122.92286),$(50.1009,-122.92296),$(50.10098,-122.92311),$(50.10088,-122.92331),$(50.10086,-122.92375),$(50.10122,-122.9245),$(50.10127,-122.92479),$(50.10122,-122.92542),$(50.1013,-122.92567),$(50.10151,-122.92583),$(50.10186,-122.92592),$(50.10273,-122.92595),$(50.10329,-122.9261),$(50.10374,-122.92662),$(50.10418,-122.92751),$(50.10438,-122.92776),$(50.10508,-122.92834),$(50.10523,-122.92858),$(50.10547,-122.92982),$(50.10582,-122.93076),$(50.10598,-122.93217),$(50.10608,-122.93265),$(50.10627,-122.93308),$(50.10653,-122.93346),$(50.10717,-122.93419),$(50.10741,-122.93466),$(50.10773,-122.93582),$(50.10797,-122.93634),$(50.10833,-122.93677),$(50.1088,-122.93711),$(50.10938,-122.93736),$(50.10992,-122.9378),$(50.11041,-122.93844),$(50.11085,-122.93927),$(50.11125,-122.94029),$(50.11178,-122.9414),$(50.11243,-122.94258),$(50.1155,-122.9472)]},{id:`gandy-dancer`,name:`Gandy Dancer`,difficulty:`blue`,width:40,groomed:!0,path:[$(50.093,-122.903),$(50.09442,-122.9054),$(50.09503,-122.90678),$(50.09553,-122.90813),$(50.09643,-122.90986),$(50.09682,-122.91085),$(50.0973,-122.91231),$(50.09849,-122.9166),$(50.09917,-122.91856),$(50.0999,-122.9201),$(50.10068,-122.92122),$(50.10227,-122.92268),$(50.10299,-122.92351),$(50.10381,-122.92464),$(50.1052,-122.9268)]},{id:`springboard`,name:`Springboard`,difficulty:`blue`,width:45,groomed:!0,path:[$(50.093,-122.903),$(50.09703,-122.91548),$(50.09779,-122.91762),$(50.09833,-122.91894),$(50.09911,-122.91998),$(50.09972,-122.92057),$(50.10138,-122.92192),$(50.10221,-122.92268),$(50.10297,-122.92351),$(50.10381,-122.92464),$(50.1052,-122.9268)]},{id:`blue-line`,name:`Blue Line`,difficulty:`blue`,width:40,groomed:!0,path:[$(50.093,-122.903),$(50.09347,-122.9038),$(50.0939,-122.90436),$(50.09608,-122.90647),$(50.09708,-122.9076),$(50.09818,-122.90904),$(50.10068,-122.91283),$(50.10244,-122.91586),$(50.1029,-122.91683),$(50.10321,-122.91808),$(50.10326,-122.91874),$(50.10317,-122.92011),$(50.10324,-122.92099),$(50.10347,-122.92204),$(50.10399,-122.92363),$(50.1052,-122.9268)]},{id:`gear-jammer`,name:`Gear Jammer`,difficulty:`black`,width:40,groomed:!1,path:[$(50.093,-122.903),$(50.094,-122.90915),$(50.09459,-122.9123),$(50.09509,-122.91448),$(50.09562,-122.9164),$(50.09617,-122.91804),$(50.09737,-122.92112),$(50.0976,-122.92153),$(50.09826,-122.92232),$(50.10098,-122.92442),$(50.10309,-122.92581),$(50.1052,-122.9268)]},{id:`honeycomb`,name:`Honeycomb`,difficulty:`blue`,width:45,groomed:!0,path:[$(50.0866,-122.895),$(50.08757,-122.8967),$(50.08819,-122.89763),$(50.08947,-122.89907),$(50.0915,-122.90105),$(50.093,-122.903)]},{id:`expressway`,name:`Expressway`,difficulty:`green`,width:30,groomed:!0,path:[$(50.0866,-122.895),$(50.08208,-122.89079),$(50.07996,-122.88892),$(50.07873,-122.88799),$(50.07789,-122.88752),$(50.07744,-122.88752),$(50.07698,-122.88768),$(50.07652,-122.88798),$(50.07517,-122.88949),$(50.07485,-122.88974),$(50.07457,-122.88977),$(50.0742,-122.8895)]},{id:`solar-coaster`,name:`Solar Coaster`,difficulty:`blue`,width:50,groomed:!0,path:[$(50.0866,-122.895),$(50.08834,-122.90076),$(50.0893,-122.90366),$(50.09006,-122.90562),$(50.09081,-122.90727),$(50.09155,-122.90863),$(50.09266,-122.91087),$(50.09326,-122.9125),$(50.09404,-122.91425),$(50.0962,-122.918)]},{id:`mainline`,name:`Mainline`,difficulty:`blue`,width:40,groomed:!0,path:[$(50.093,-122.903),$(50.095,-122.90822),$(50.09607,-122.91035),$(50.09742,-122.91259),$(50.09805,-122.91394),$(50.09813,-122.91462),$(50.09799,-122.91534),$(50.09749,-122.91627),$(50.0962,-122.918)]},{id:`highest-level`,name:`Highest Level Park`,difficulty:`terrain-park`,width:50,groomed:!0,path:[$(50.0962,-122.918),$(50.0969,-122.91954),$(50.09758,-122.92045),$(50.09762,-122.92067),$(50.09746,-122.92144),$(50.09751,-122.92161),$(50.09802,-122.92183),$(50.09812,-122.92196),$(50.09817,-122.92233),$(50.09828,-122.92256),$(50.09881,-122.92313),$(50.09955,-122.92374),$(50.09983,-122.92419),$(50.09969,-122.92459),$(50.09884,-122.92573),$(50.09864,-122.92624),$(50.09863,-122.92682),$(50.0988,-122.92745),$(50.09914,-122.92815),$(50.09981,-122.92927),$(50.10045,-122.93002),$(50.10063,-122.93042),$(50.10068,-122.93089),$(50.10052,-122.9316),$(50.1,-122.933)]},{id:`wishbone`,name:`Wishbone`,difficulty:`blue`,width:40,groomed:!0,path:[$(50.0962,-122.918),$(50.09929,-122.92473),$(50.0998,-122.92607),$(50.1001,-122.92706),$(50.10022,-122.92848),$(50.10022,-122.92935),$(50.1,-122.933)]},{id:`bear-paw`,name:`Bear Paw`,difficulty:`green`,width:35,groomed:!0,path:[$(50.0962,-122.918),$(50.09677,-122.91839),$(50.09719,-122.91857),$(50.09934,-122.91874),$(50.09976,-122.91882),$(50.10029,-122.91911),$(50.10033,-122.9194),$(50.10018,-122.91983),$(50.09935,-122.9211),$(50.09847,-122.92215),$(50.09733,-122.92316),$(50.09726,-122.92331),$(50.09727,-122.92354),$(50.0972,-122.92362),$(50.09693,-122.92372),$(50.09758,-122.92393),$(50.09954,-122.92429),$(50.10031,-122.92459),$(50.1007,-122.92498),$(50.10073,-122.92546),$(50.09999,-122.92656),$(50.09954,-122.92703),$(50.09815,-122.9281),$(50.09806,-122.92828),$(50.0982,-122.92838),$(50.09898,-122.92846),$(50.09992,-122.92887),$(50.10045,-122.9292),$(50.1008,-122.92953),$(50.10096,-122.92988),$(50.10093,-122.93024),$(50.10072,-122.93061),$(50.10051,-122.9312),$(50.1006,-122.93175),$(50.10052,-122.93193),$(50.09987,-122.93266),$(50.09987,-122.9328),$(50.1,-122.933)]},{id:`choker`,name:`Choker`,difficulty:`black`,width:35,groomed:!1,path:[$(50.0962,-122.918),$(50.09892,-122.91913),$(50.10039,-122.92006),$(50.10151,-122.92116),$(50.10286,-122.92298),$(50.1052,-122.9268)]},{id:`merlins`,name:`Merlin's`,difficulty:`blue`,width:45,groomed:!0,path:[$(50.105,-122.929),$(50.11001,-122.93744),$(50.11086,-122.939),$(50.11138,-122.94007),$(50.11157,-122.94064),$(50.11194,-122.94143),$(50.11248,-122.94243),$(50.1155,-122.9472)]},{id:`lower-merlins`,name:`Lower Merlin's`,difficulty:`blue`,width:40,groomed:!0,path:[$(50.1,-122.933),$(50.10827,-122.93993),$(50.10973,-122.94128),$(50.11068,-122.94226),$(50.1111,-122.94288),$(50.11159,-122.94343),$(50.11215,-122.94391),$(50.11295,-122.94441),$(50.1145,-122.9452)]},{id:`countdown`,name:`Countdown`,difficulty:`green`,width:35,groomed:!0,path:[$(50.1052,-122.9268),$(50.10612,-122.92922),$(50.10633,-122.93012),$(50.10639,-122.9308),$(50.10658,-122.931),$(50.10653,-122.93143),$(50.10725,-122.93209),$(50.10759,-122.93254),$(50.10848,-122.93393),$(50.10926,-122.935),$(50.10979,-122.93541),$(50.11065,-122.93636),$(50.112,-122.93826),$(50.11271,-122.93952),$(50.11338,-122.94097),$(50.11416,-122.94307),$(50.1155,-122.9472)]},{id:`easy-out`,name:`Easy Out`,difficulty:`green`,width:30,groomed:!0,path:[$(50.105,-122.929),$(50.10391,-122.92989),$(50.10357,-122.93039),$(50.10349,-122.93063),$(50.10276,-122.93131),$(50.1,-122.933)]},{id:`jersey-cream`,name:`Jersey Cream`,difficulty:`blue`,width:70,groomed:!0,path:[$(50.0835,-122.884),$(50.07922,-122.88646),$(50.07838,-122.88684),$(50.0769,-122.88718),$(50.07638,-122.88749),$(50.07564,-122.88811),$(50.0742,-122.8895)]},{id:`jersey-cream-wall`,name:`Jersey Cream Wall`,difficulty:`black`,width:50,groomed:!1,path:[$(50.0835,-122.884),$(50.08121,-122.88714),$(50.07983,-122.88855),$(50.07855,-122.88949),$(50.07816,-122.88965),$(50.07792,-122.88961),$(50.07773,-122.88914),$(50.07744,-122.88875),$(50.07726,-122.88859),$(50.07698,-122.88858),$(50.07663,-122.88872),$(50.07521,-122.88977),$(50.07487,-122.88991),$(50.07457,-122.88986),$(50.0742,-122.8895)]},{id:`cruiser`,name:`Cruiser`,difficulty:`blue`,width:50,groomed:!0,path:[$(50.0835,-122.884),$(50.08027,-122.88413),$(50.07874,-122.88451),$(50.07808,-122.88479),$(50.0774,-122.88528),$(50.07671,-122.88595),$(50.07582,-122.8871),$(50.0742,-122.8895)]},{id:`ross-gold`,name:`Ross's Gold`,difficulty:`blue`,width:45,groomed:!0,path:[$(50.0835,-122.884),$(50.08353,-122.88469),$(50.08369,-122.88542),$(50.08595,-122.8921),$(50.08625,-122.89329),$(50.0866,-122.895)]},{id:`glacier-drive`,name:`Glacier Drive`,difficulty:`green`,width:30,groomed:!0,path:[$(50.0742,-122.87),$(50.07379,-122.87058),$(50.07367,-122.87156),$(50.07361,-122.8717),$(50.07343,-122.87177),$(50.07335,-122.87208),$(50.07327,-122.87485),$(50.07337,-122.8757),$(50.07359,-122.87617),$(50.0739,-122.87626),$(50.07473,-122.8758),$(50.0751,-122.87574),$(50.07544,-122.87579),$(50.0762,-122.87628),$(50.07637,-122.87661),$(50.07643,-122.87709),$(50.07645,-122.87778),$(50.0764,-122.87826),$(50.07592,-122.88038),$(50.07551,-122.88144),$(50.07532,-122.88168),$(50.07514,-122.88172),$(50.07498,-122.88193),$(50.07478,-122.88289),$(50.07473,-122.88363),$(50.07476,-122.88507),$(50.0752,-122.8875)]},{id:`zig-zag`,name:`Zig Zag`,difficulty:`blue`,width:45,groomed:!0,path:[$(50.0742,-122.87),$(50.07356,-122.87358),$(50.07327,-122.8755),$(50.07313,-122.87695),$(50.07306,-122.87965),$(50.07319,-122.881),$(50.07346,-122.88239),$(50.07399,-122.88419),$(50.0752,-122.8875)]},{id:`big-easy`,name:`Big Easy`,difficulty:`green`,width:40,groomed:!0,path:[$(50.0742,-122.87),$(50.07379,-122.87058),$(50.07367,-122.87156),$(50.07361,-122.8717),$(50.07343,-122.87177),$(50.07335,-122.87206),$(50.07333,-122.87464),$(50.07345,-122.87544),$(50.07367,-122.87589),$(50.07397,-122.876),$(50.07437,-122.87575),$(50.07512,-122.87557),$(50.07548,-122.87563),$(50.07612,-122.87603),$(50.07636,-122.87633),$(50.07667,-122.87716),$(50.07677,-122.87766),$(50.07687,-122.87876),$(50.07687,-122.87938),$(50.07677,-122.88036),$(50.07645,-122.88137),$(50.07641,-122.88178),$(50.07647,-122.88278),$(50.07643,-122.88343),$(50.07629,-122.88419),$(50.0752,-122.8875)]},{id:`couloir-extreme`,name:`Couloir Extreme`,difficulty:`double-black`,width:35,groomed:!1,path:[$(50.0821,-122.8708),$(50.07976,-122.87725),$(50.07854,-122.88045),$(50.07768,-122.88254),$(50.07674,-122.88456),$(50.0752,-122.8875)]},{id:`spankys-ladder`,name:`Spanky's Ladder`,difficulty:`double-black`,width:30,groomed:!1,path:[$(50.0742,-122.87),$(50.07171,-122.86627),$(50.0713,-122.86551),$(50.07107,-122.86492),$(50.07102,-122.86451),$(50.07086,-122.86421),$(50.07059,-122.86402),$(50.07009,-122.86394),$(50.069,-122.864)]},{id:`horstman-glacier`,name:`Horstman Glacier`,difficulty:`blue`,width:80,groomed:!0,path:[$(50.0821,-122.8708),$(50.08172,-122.86987),$(50.08147,-122.86946),$(50.08121,-122.86925),$(50.07994,-122.86899),$(50.07916,-122.86852),$(50.07879,-122.86857),$(50.07858,-122.86879),$(50.07866,-122.86826),$(50.07865,-122.86799),$(50.07854,-122.86772),$(50.07755,-122.86666),$(50.07715,-122.86603),$(50.07691,-122.86583),$(50.0766,-122.86577),$(50.07581,-122.86605),$(50.07543,-122.86643),$(50.0751,-122.86699),$(50.07475,-122.86795),$(50.0742,-122.87)]},{id:`blackcomb-glacier`,name:`Blackcomb Glacier`,difficulty:`blue`,width:110,groomed:!1,path:[$(50.0695,-122.8572),$(50.06981,-122.8564),$(50.06994,-122.85522),$(50.07022,-122.85438),$(50.07078,-122.85362),$(50.07118,-122.85337),$(50.07125,-122.8535),$(50.07129,-122.85397),$(50.07137,-122.85405),$(50.07185,-122.85389),$(50.07237,-122.85415),$(50.07314,-122.85495),$(50.07352,-122.85559),$(50.07447,-122.8562),$(50.07537,-122.85643),$(50.0764,-122.85641),$(50.07722,-122.85624),$(50.07792,-122.85581),$(50.07844,-122.85569),$(50.07867,-122.85585),$(50.07888,-122.85636),$(50.0789,-122.856)]},{id:`showcase`,name:`Showcase`,difficulty:`green`,width:30,groomed:!0,path:[$(50.0742,-122.87),$(50.07433,-122.86915),$(50.07431,-122.86857),$(50.07419,-122.86797),$(50.0732,-122.8652)]},{id:`cloud-nine`,name:`Cloud Nine`,difficulty:`blue`,width:60,groomed:!0,path:[$(50.0821,-122.8708),$(50.08172,-122.86987),$(50.08144,-122.86946),$(50.08111,-122.86925),$(50.08071,-122.86915),$(50.07983,-122.86919),$(50.0792,-122.86939),$(50.07876,-122.8698),$(50.07824,-122.87054),$(50.07773,-122.8715),$(50.07755,-122.87239),$(50.07767,-122.87325),$(50.07805,-122.87427),$(50.07864,-122.87534),$(50.07895,-122.87575),$(50.07957,-122.87632),$(50.08027,-122.87663),$(50.08104,-122.87669),$(50.08126,-122.87687),$(50.0813,-122.87722),$(50.08116,-122.87774),$(50.08061,-122.87905),$(50.08045,-122.87958),$(50.08037,-122.88041),$(50.08019,-122.88093),$(50.07983,-122.88162),$(50.07911,-122.88273),$(50.0775,-122.885)]},{id:`sunburn`,name:`Sunburn`,difficulty:`black`,width:50,groomed:!1,path:[$(50.0821,-122.8708),$(50.0816,-122.87052),$(50.08128,-122.87051),$(50.08058,-122.87103),$(50.08016,-122.87152),$(50.07988,-122.87198),$(50.07975,-122.87239),$(50.07976,-122.87276),$(50.07992,-122.87308),$(50.07999,-122.87337),$(50.07998,-122.87362),$(50.0795,-122.87428),$(50.07954,-122.87469),$(50.07948,-122.87488),$(50.07875,-122.87614),$(50.07829,-122.87735),$(50.0781,-122.87816),$(50.07789,-122.88024),$(50.07777,-122.8834),$(50.0775,-122.885)]},{id:`panorama`,name:`Panorama`,difficulty:`blue`,width:55,groomed:!0,path:[$(50.0821,-122.8708),$(50.08172,-122.86987),$(50.08144,-122.86946),$(50.08111,-122.86925),$(50.08071,-122.86915),$(50.07983,-122.86919),$(50.0792,-122.86939),$(50.07876,-122.8698),$(50.07824,-122.87054),$(50.07773,-122.8715),$(50.07755,-122.87239),$(50.07767,-122.87325),$(50.07805,-122.87427),$(50.07866,-122.87535),$(50.079,-122.87578),$(50.07977,-122.87643),$(50.08069,-122.87688),$(50.08176,-122.87716),$(50.08217,-122.87738),$(50.08244,-122.87769),$(50.08256,-122.87809),$(50.08246,-122.87912),$(50.08221,-122.88036),$(50.08203,-122.88106),$(50.08162,-122.88177),$(50.081,-122.88248),$(50.07989,-122.88337),$(50.0775,-122.885)]},{id:`angel-dust`,name:`Angel Dust`,difficulty:`black`,width:45,groomed:!1,path:[$(50.0821,-122.8708),$(50.08172,-122.87052),$(50.08107,-122.8703),$(50.0801,-122.87019),$(50.07932,-122.87029),$(50.07907,-122.87044),$(50.07891,-122.87064),$(50.07847,-122.87169),$(50.07834,-122.87218),$(50.07818,-122.87353),$(50.07814,-122.87538),$(50.07802,-122.87701),$(50.07775,-122.87819),$(50.07755,-122.87998),$(50.0775,-122.885)]},{id:`xhiggys-meadow`,name:`Xhiggy's Meadow`,difficulty:`blue`,width:55,groomed:!0,path:[$(50.0821,-122.8708),$(50.08172,-122.86987),$(50.08144,-122.86946),$(50.08111,-122.86925),$(50.08071,-122.86915),$(50.08024,-122.86915),$(50.07979,-122.86925),$(50.07897,-122.86976),$(50.0783,-122.87059),$(50.07792,-122.87146),$(50.07784,-122.87191),$(50.0779,-122.87297),$(50.07836,-122.87471),$(50.07838,-122.87502),$(50.07829,-122.87516),$(50.07787,-122.87519),$(50.07775,-122.87573),$(50.07679,-122.8777),$(50.07655,-122.87874),$(50.07661,-122.87992),$(50.07673,-122.88079),$(50.0775,-122.885)]},{id:`hughs-heaven`,name:`Hugh's Heaven`,difficulty:`green`,width:35,groomed:!0,path:[$(50.0821,-122.8708),$(50.08202,-122.87015),$(50.08204,-122.8698),$(50.08213,-122.86956),$(50.08249,-122.86913),$(50.08276,-122.86916),$(50.08309,-122.86942),$(50.08348,-122.86993),$(50.08426,-122.87126),$(50.08457,-122.87202),$(50.08454,-122.87218),$(50.08425,-122.87257),$(50.08341,-122.87327),$(50.08329,-122.87347),$(50.08328,-122.87366),$(50.08339,-122.87382),$(50.0834,-122.87397),$(50.08332,-122.87409),$(50.08289,-122.87427),$(50.08275,-122.87445),$(50.08275,-122.87471),$(50.08289,-122.87507),$(50.08333,-122.87586),$(50.08343,-122.8762),$(50.0833,-122.87624),$(50.08336,-122.87661),$(50.08332,-122.87676),$(50.08319,-122.87691),$(50.08265,-122.87716),$(50.08245,-122.87734),$(50.08237,-122.87756),$(50.08241,-122.87784),$(50.08257,-122.87817),$(50.08277,-122.87886),$(50.08281,-122.87958),$(50.08269,-122.87985),$(50.08247,-122.88002),$(50.08168,-122.88004),$(50.08112,-122.88032),$(50.08046,-122.88093),$(50.07947,-122.88217),$(50.0775,-122.885)]},{id:`secret-bowl`,name:`Secret Bowl`,difficulty:`black`,width:80,groomed:!1,path:[$(50.0821,-122.8708),$(50.08095,-122.86756),$(50.08038,-122.86616),$(50.08002,-122.86553),$(50.07973,-122.86529),$(50.07952,-122.86545),$(50.07926,-122.8655),$(50.07894,-122.86541),$(50.07814,-122.86488),$(50.07734,-122.86395),$(50.07658,-122.86264),$(50.0762,-122.86217),$(50.07582,-122.86193),$(50.07543,-122.86191),$(50.07471,-122.86233),$(50.07432,-122.86279),$(50.07417,-122.86336),$(50.07408,-122.86426),$(50.07407,-122.86539),$(50.07414,-122.86593),$(50.0745,-122.86745),$(50.07452,-122.86798),$(50.07445,-122.86869),$(50.0742,-122.87)]},{id:`ridge-runner`,name:`Ridge Runner`,difficulty:`blue`,width:45,groomed:!0,path:[$(50.094,-122.885),$(50.09423,-122.88262),$(50.09437,-122.88192),$(50.09445,-122.8818),$(50.09537,-122.88158),$(50.09819,-122.88127),$(50.0989,-122.88106),$(50.09943,-122.8808),$(50.09978,-122.88047),$(50.10045,-122.88003),$(50.10109,-122.87987),$(50.10277,-122.87986),$(50.10296,-122.87996),$(50.10305,-122.88012),$(50.10307,-122.88049),$(50.10317,-122.88069),$(50.10339,-122.88075),$(50.10423,-122.88069),$(50.10449,-122.88046),$(50.10466,-122.88003),$(50.10475,-122.8794),$(50.10483,-122.87715),$(50.1052,-122.8752)]},{id:`rock-and-roll`,name:`Rock & Roll`,difficulty:`black`,width:40,groomed:!1,path:[$(50.094,-122.885),$(50.09647,-122.88374),$(50.0977,-122.8832),$(50.09853,-122.88297),$(50.09922,-122.88289),$(50.09978,-122.88297),$(50.10073,-122.88323),$(50.10147,-122.8836),$(50.10172,-122.88352),$(50.10186,-122.88315),$(50.10191,-122.8825),$(50.10186,-122.88155),$(50.10195,-122.88086),$(50.10219,-122.88041),$(50.10257,-122.8802),$(50.1031,-122.88024),$(50.10351,-122.88011),$(50.1038,-122.8798),$(50.10398,-122.87932),$(50.10403,-122.87866),$(50.1043,-122.87738),$(50.1052,-122.8752)]},{id:`twist-and-shout`,name:`Twist & Shout`,difficulty:`black`,width:40,groomed:!1,path:[$(50.094,-122.885),$(50.09398,-122.88395),$(50.09329,-122.88127),$(50.09327,-122.88092),$(50.09333,-122.88067),$(50.09351,-122.88033),$(50.0938,-122.8802),$(50.09399,-122.88021),$(50.09477,-122.88055),$(50.09541,-122.88066),$(50.09649,-122.88042),$(50.09749,-122.88051),$(50.0983,-122.8803),$(50.09935,-122.87961),$(50.0998,-122.87919),$(50.10015,-122.87875),$(50.10039,-122.87831),$(50.10052,-122.87786),$(50.1009,-122.8774),$(50.10153,-122.87693),$(50.10268,-122.87632),$(50.1052,-122.8752)]},{id:`rubys-cube`,name:`Ruby Bowl`,difficulty:`blue`,width:50,groomed:!0,path:[$(50.094,-122.885),$(50.0942,-122.88319),$(50.09456,-122.88233),$(50.09515,-122.88183),$(50.09599,-122.88147),$(50.09707,-122.88127),$(50.09787,-122.88101),$(50.09837,-122.8807),$(50.09858,-122.88034),$(50.09851,-122.87993),$(50.09837,-122.87963),$(50.09817,-122.87942),$(50.09791,-122.87932),$(50.09711,-122.8792),$(50.09685,-122.87891),$(50.09684,-122.87874),$(50.09694,-122.87858),$(50.09772,-122.87801),$(50.09802,-122.87768),$(50.09865,-122.87678),$(50.09927,-122.87613),$(50.09957,-122.87598),$(50.10011,-122.87598),$(50.10049,-122.8763),$(50.10091,-122.87698),$(50.10122,-122.87712),$(50.10146,-122.87696),$(50.10159,-122.87647),$(50.10173,-122.87627),$(50.10196,-122.87617),$(50.10308,-122.87623),$(50.10353,-122.87613),$(50.1052,-122.8752)]},{id:`crystal-traverse`,name:`Crystal Traverse`,difficulty:`green`,width:25,groomed:!0,path:[$(50.0821,-122.8708),$(50.08202,-122.87015),$(50.08206,-122.86977),$(50.0824,-122.86915),$(50.08295,-122.86861),$(50.08319,-122.86853),$(50.0834,-122.86857),$(50.08359,-122.86874),$(50.0839,-122.86885),$(50.08413,-122.86867),$(50.08432,-122.86868),$(50.0846,-122.86883),$(50.08542,-122.86952),$(50.08652,-122.87104),$(50.08788,-122.87351),$(50.08913,-122.87548),$(50.08967,-122.8761),$(50.09054,-122.87681),$(50.09106,-122.87739),$(50.09136,-122.87819),$(50.09143,-122.87921),$(50.09157,-122.87925),$(50.09178,-122.88011),$(50.09325,-122.8829),$(50.094,-122.885)]},{id:`crystal-road`,name:`Crystal Road`,difficulty:`green`,width:25,groomed:!0,path:[$(50.094,-122.885),$(50.09504,-122.88439),$(50.0956,-122.88415),$(50.09603,-122.88407),$(50.09684,-122.88422),$(50.09733,-122.88454),$(50.09858,-122.88576),$(50.09935,-122.88666),$(50.09986,-122.88742),$(50.10011,-122.88803),$(50.10011,-122.88851),$(50.09967,-122.8891),$(50.09959,-122.88931),$(50.0996,-122.88945),$(50.09982,-122.88973),$(50.09982,-122.89004),$(50.10022,-122.89005),$(50.10056,-122.89039),$(50.10067,-122.89091),$(50.10065,-122.89196),$(50.10073,-122.89222),$(50.10088,-122.89218),$(50.10115,-122.89246),$(50.10161,-122.8921),$(50.10186,-122.89204),$(50.10217,-122.89215),$(50.10342,-122.89312),$(50.10379,-122.89333),$(50.10441,-122.89343),$(50.10492,-122.89363),$(50.10563,-122.89404),$(50.1077,-122.89548),$(50.10853,-122.89613),$(50.10906,-122.8966),$(50.10929,-122.89689),$(50.10921,-122.89702),$(50.10917,-122.89745),$(50.10929,-122.89813),$(50.10931,-122.89865),$(50.10899,-122.89917),$(50.10883,-122.89986),$(50.10867,-122.90008),$(50.10815,-122.9005),$(50.10784,-122.9009),$(50.10751,-122.9015),$(50.10679,-122.90327),$(50.10651,-122.90419),$(50.10634,-122.90503),$(50.10627,-122.9058),$(50.10629,-122.90649),$(50.10618,-122.90716),$(50.10591,-122.9078),$(50.1055,-122.9084),$(50.10494,-122.90897),$(50.10403,-122.91012),$(50.10307,-122.91177),$(50.10274,-122.9122),$(50.10157,-122.9133),$(50.10104,-122.91392),$(50.09864,-122.917),$(50.09823,-122.91742),$(50.09759,-122.91785),$(50.09689,-122.91802),$(50.0962,-122.918)]}],Eg=[{name:`Roundhouse Burger`,price:22,eatTime:9,dish:`burger`},{name:`Classic Poutine`,price:16,eatTime:8,dish:`poutine`},{name:`Beef & Bean Chili`,price:15,eatTime:8,dish:`chili`},{name:`Ramen Bowl`,price:19,eatTime:9,dish:`noodles`},{name:`Hot Chocolate`,price:6,eatTime:5,dish:`cocoa`}],Dg={village:$(50.115,-122.9535,675),upperVillage:$(50.1155,-122.9472,675),olympicStn:$(50.096,-122.957,1020),roundhouse:$(50.0675,-122.947,1850),whistlerPeak:$(50.0592,-122.9497,2182),creekside:$(50.095,-122.988,655),ravensNest:$(50.079,-122.972,1300),rendezvous:$(50.0858,-122.8916,1860),horstman:$(50.0821,-122.8708,2284),glacierCreek:$(50.0752,-122.8875,1580)},Og={id:`whistler`,name:`Whistler Blackcomb`,lodges:[{id:`village-lodge`,name:`Village Lodge`,at:$(50.1148,-122.956,675),facing:-Math.PI*.25,style:`alpine`,menu:[{name:`Hot Chocolate`,price:5,eatTime:5,dish:`cocoa`},{name:`Classic Poutine`,price:15,eatTime:8,dish:`poutine`},{name:`Tomato Soup`,price:11,eatTime:7,dish:`soup`},{name:`Beef & Bean Chili`,price:14,eatTime:8,dish:`chili`}]},{id:`roundhouse`,name:`Roundhouse Lodge`,at:$(50.0678,-122.9478,1850),facing:Math.PI*.85,style:`alpine`,menu:Eg},{id:`rendezvous`,name:`Rendezvous Lodge`,at:$(50.0862,-122.8925,1860),facing:-Math.PI*.6,style:`modern`,menu:[{name:`Wood-fired Pizza`,price:21,eatTime:9,dish:`pizza`},{name:`Butternut Squash Soup`,price:12,eatTime:7,dish:`soup`},{name:`Beef & Bean Chili`,price:15,eatTime:8,dish:`chili`},{name:`Hot Chocolate`,price:6,eatTime:5,dish:`cocoa`}]},{id:`horstman`,name:`Horstman Hut`,at:$(50.0826,-122.8675,2284),facing:Math.PI,style:`hut`,menu:[{name:`Belgian Waffle`,price:11,eatTime:6,dish:`waffle`},{name:`Hot Chocolate`,price:6,eatTime:5,dish:`cocoa`}]}],lifts:[{id:`wvg`,name:`Whistler Village Gondola`,kind:`gondola`,seats:8,speed:6,detachable:!0,color:0xc8102e,bottom:Dg.village,via:[Dg.olympicStn],top:Dg.roundhouse},{id:`creekside`,name:`Creekside Gondola`,kind:`gondola`,seats:6,speed:5,detachable:!0,color:2056104,bottom:Dg.creekside,top:Dg.ravensNest},{id:`bigred`,name:`Big Red Express`,kind:`chair`,seats:6,speed:5,detachable:!0,color:0xc8102e,bottom:$(50.0795,-122.97,1290),top:$(50.069,-122.9535,1830)},{id:`franz`,name:`Franz's Chair`,kind:`chair`,seats:4,speed:2.3,detachable:!1,color:3355443,bottom:$(50.0835,-122.962,1150),top:$(50.0745,-122.9575,1640)},{id:`fitz`,name:`Fitzsimmons Express`,kind:`chair`,seats:4,speed:5,detachable:!0,color:2781147,bottom:$(50.112,-122.9522,690),top:$(50.0995,-122.949,1050)},{id:`garbanzo`,name:`Garbanzo Express`,kind:`chair`,seats:4,speed:5,detachable:!0,color:2781147,bottom:$(50.095,-122.9445,960),top:$(50.0805,-122.9425,1500)},{id:`emerald`,name:`Emerald 6 Express`,kind:`chair`,seats:6,speed:5,detachable:!0,color:2002778,bottom:$(50.0755,-122.9375,1480),top:$(50.0692,-122.944,1845)},{id:`harmony`,name:`Harmony 6 Express`,kind:`chair`,seats:6,speed:5,detachable:!0,color:6963125,bottom:$(50.0652,-122.93,1610),top:$(50.059,-122.9345,2110)},{id:`symphony`,name:`Symphony Express`,kind:`chair`,seats:4,speed:5,detachable:!0,color:6963125,bottom:$(50.0565,-122.915,1480),top:$(50.0558,-122.933,2030)},{id:`peak`,name:`Peak Express`,kind:`chair`,seats:4,speed:5,detachable:!0,color:0xc8102e,bottom:$(50.065,-122.95,1830),top:$(50.0593,-122.956,2180)},{id:`p2p`,name:`PEAK 2 PEAK Gondola`,kind:`gondola`,seats:28,speed:7.5,detachable:!0,color:0xc8102e,bottom:$(50.068,-122.9455,1850),top:$(50.0855,-122.8925,1850)},{id:`bcg`,name:`Blackcomb Gondola`,kind:`gondola`,seats:10,speed:6,detachable:!0,color:1118481,bottom:Dg.upperVillage,top:$(50.0868,-122.8945,1850)},{id:`excalibur`,name:`Excalibur Gondola`,kind:`gondola`,seats:8,speed:5,detachable:!0,color:1118481,bottom:$(50.1145,-122.9452,675),top:$(50.105,-122.929,1e3)},{id:`excelerator`,name:`Excelerator Express`,kind:`chair`,seats:4,speed:5,detachable:!0,color:2781147,bottom:$(50.1052,-122.9268,1010),top:$(50.093,-122.903,1570)},{id:`catskinner`,name:`Catskinner Express`,kind:`chair`,seats:4,speed:5,detachable:!0,color:2781147,bottom:$(50.1,-122.933,1080),top:$(50.0962,-122.918,1360)},{id:`jersey`,name:`Jersey Cream Express`,kind:`chair`,seats:6,speed:5,detachable:!0,color:0xe0b000,bottom:$(50.0742,-122.8895,1560),top:$(50.0835,-122.884,1850)},{id:`crystal`,name:`Crystal Ridge Express`,kind:`chair`,seats:4,speed:5,detachable:!0,color:2781147,bottom:$(50.1052,-122.8752,1170),top:$(50.094,-122.885,1780)},{id:`glacier`,name:`Glacier Express`,kind:`chair`,seats:4,speed:5,detachable:!0,color:8042728,bottom:Dg.glacierCreek,top:$(50.0742,-122.87,2140)},{id:`seventh`,name:`7th Heaven Express`,kind:`chair`,seats:4,speed:5,detachable:!0,color:8042728,bottom:$(50.0775,-122.885,1650),top:Dg.horstman},{id:`showcase`,name:`Showcase T-Bar`,kind:`tbar`,seats:2,speed:3,detachable:!1,color:5592405,bottom:$(50.0732,-122.8652,2150),top:$(50.0695,-122.8572,2280)}],runs:Tg},kg={whistler:Og};Og.runs;var Ag=new U;function jg(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Ag.copy(t),Ag[r]=0,Ag.normalize();let l=.5*o/(o+s),u=1-Ag.angleTo(e)/c;return Math.sign(Ag[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Mg=class e extends X{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new U,c=new U,l=new U(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new U,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=jg(m,c,`z`,`y`,i,n),f[a+1]=1-jg(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-jg(m,c,`z`,`y`,i,n),f[a+1]=1-jg(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-jg(m,c,`x`,`z`,i,e),f[a+1]=jg(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-jg(m,c,`x`,`z`,i,e),f[a+1]=1-jg(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-jg(m,c,`x`,`y`,i,e),f[a+1]=1-jg(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=jg(m,c,`x`,`y`,i,e),f[a+1]=1-jg(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function Ng(e,t){let n=e.index?e.toNonIndexed():e,r=new q(t),i=n.attributes.position.count,a=new Float32Array(i*3);for(let e=0;e<i;e++)a[e*3]=r.r,a[e*3+1]=r.g,a[e*3+2]=r.b;return n.setAttribute(`color`,new mr(a,3)),n.attributes.uv&&n.deleteAttribute(`uv`),n}function Pg(e,t,n,r,i,a,o,s=0){let c=new X(e,t,n);return s&&c.rotateX(s),c.translate(r,i,a),Ng(c,o)}function Fg(e,t,n,r,i,a,o,s=.08,c=0){let l=new Mg(e,t,n,2,Math.min(s,e/2-.001,t/2-.001,n/2-.001));return c&&l.rotateX(c),l.translate(r,i,a),Ng(l,o)}function Ig(e,t,n,r,i,a,o=`y`,s=10,c=e){let l=new la(c,e,t,s);return o===`x`&&l.rotateZ(Math.PI/2),o===`z`&&l.rotateX(Math.PI/2),l.translate(n,r,i),Ng(l,a)}function Lg(e,t,n,r,i){let a=new Fo(e,10,8);return a.translate(t,n,r),Ng(a,i)}function Rg(e,t,n,r=7){return Ng(new Lo(new xa(e.map(([e,t,n])=>new U(e,t,n)),!1,`centripetal`),Math.max(8,e.length*6),t,r,!1),n)}function zg(e,t,n,r){let i=new Io(e*.78,e*.24,6,14);return i.rotateY(Math.PI/2),i.translate(t,n,r),[Ng(i,Wg),Ig(e*.62,e*.38,t,n,r,Hg,`x`,12)]}var Bg=7043220,Vg=4016747,Hg=0xf3f1ec,Ug=0xbfdcf0,Wg=3817298,Gg=.62;function Kg(e){return e*Gg+.2}function qg(e,t){let n=Kg(e),r=[],i=new q(t).multiplyScalar(.72).getHex();r.push(Fg(.38,.32,.55,0,-.1,0,Vg,.1)),r.push(Fg(.3,.12,.4,0,.1,0,t,.05)),r.push(Rg([[0,-.22,0],[0,-.55,-.2],[0,-1,-.55],[0,-1.56,-.66],[0,-2.72,-.66]],.06,Bg)),r.push(Ig(.06,n+.1,0,-2.72,-.66,Bg,`x`));for(let e of[-1,1])r.push(Lg(.075,e*(n/2+.05),-2.72,-.66,Bg));for(let n=0;n<e;n++){let i=(n-(e-1)/2)*Gg;r.push(Fg(.55,.16,.56,i,-3.06,-.24,t,.07)),r.push(Fg(.55,.68,.14,i,-2.66,-.57,t,.07,-.16))}r.push(Fg(n,.07,.62,0,-3.17,-.24,i,.03));for(let e of[-1,1]){let t=e*(n/2+.02);r.push(Rg([[t,-2.72,-.66],[t,-2.6-.2,-.3],[t,-2.6-.2,0],[t,-2.6-.55,.06]],.035,Bg,6)),r.push(Fg(.09,.07,.42,t,-2.6-.18,-.2,Hg,.03))}let a=[];for(let t=0;t<e;t++)a.push(new U((t-(e-1)/2)*Gg,-2.98,-.2));return{geometry:df(r),seats:a,drop:3.22,width:n+.2}}var Jg=new U(0,-2.42,-.5),Yg=.24,Xg=-1.65;function Zg(e){let t=Kg(e);return df([Rg([[-t/2,0,0],[-t/2,.02,.6],[-t/2+.15,0,.85]],.032,Bg,6),Rg([[t/2,0,0],[t/2,.02,.6],[t/2-.15,0,.85]],.032,Bg,6),Ig(.032,t-.3,0,0,.85,Bg,`x`),Ig(.05,t*.5,0,0,.85,Wg,`x`),Ig(.03,.85,-t*.3,-.425,.9,Bg),Ig(.03,.85,t*.3,-.425,.9,Bg),Fg(t*.78,.06,.24,0,-.85,.95,Wg,.03)])}function Qg(e,t){let n=e>12,r=n?2.7:1.9,i=n?3.8:2.1,a=n?2.45:2.2,o=n?3.2:2.6,s=[];s.push(Fg(.5,.38,n?1.6:.7,0,-.1,0,Vg,.12)),s.push(Fg(.36,.12,n?1.2:.5,0,.12,0,t,.05)),s.push(Rg([[0,-.25,0],[0,-o*.5,0],[0,-o-.1,0]],.08,Bg));let c=-o-.2,l=c-a;s.push(Fg(r+.06,.3,i+.06,0,c-.12,0,Hg,.14)),s.push(Fg(r*.55,.14,i*.6,0,c+.06,0,t,.06));let u=a*.46,d=c-.26-u/2;for(let e of[-1,1])for(let n of[-1,1])s.push(Ig(.08,u+.08,e*(r/2-.08),d,n*(i/2-.08),t));for(let e of[-1,1])s.push(Pg(.06,u,.07,e*(r/2-.02),d,0,t));for(let e of[-1,1])s.push(Pg(.07,u,.06,0,d,e*(i/2-.02),t));let f=a-u-.26,p=l+f/2,m=.08;for(let e of[-1,1])s.push(Fg(m,f,i-.1,e*(r/2-m/2),p,0,t,.03));for(let e of[-1,1])s.push(Fg(r-.1,f,m,0,p,e*(i/2-m/2),t,.03));for(let e of[-1,1])for(let n of[-1,1])s.push(Ig(.1,f,e*(r/2-.1),p,n*(i/2-.1),t));s.push(Fg(r,.1,i,0,l+.05,0,Vg,.04));for(let e of[-1,1])s.push(Pg(.04,.1,i-.1,e*(r/2+.01),l+f-.08,0,Hg));for(let e of[-1,1])s.push(Pg(r-.1,.1,.04,0,l+f-.08,e*(i/2+.01),Hg));for(let e of[-1,1])s.push(Pg(.03,a-.4,.03,e*(r/2+.02),l+(a-.4)/2+.1,0,Vg)),s.push(Pg(.04,.05,.24,e*(r/2+.03),l+f*.7,.2,Hg));let h=[0xf2b84b,8365792,0xf59a7a,0x9a7fd1];for(let e of[-1,1]){let t=e*(i/2+.12);s.push(Pg(r*.8,.06,.12,0,l+.35,t,Bg)),s.push(Pg(r*.8,.06,.12,0,l+f+.3,t,Bg));for(let n=0;n<2;n++){let i=(n-.5)*r*.45,a=h[(n+(e>0?2:0))%h.length];for(let n of[-.05,.05])s.push(Fg(.08,1.6,.025,i+n,l+.85,t+e*.05,a,.01))}}let g=l+.5;for(let e of[-1,1])s.push(Fg(r-.3,.12,.45,0,g-.07,e*(i/2-.33),Hg,.05)),s.push(Fg(r-.3,.5,.1,0,g+.25,e*(i/2-.13),Hg,.04));let _=[],v=Math.min(e,n?8:4),y=Math.ceil(v/2);for(let e=0;e<v;e++){let t=e%2==0?-1:1,n=Math.floor(e/2)-(y-1)/2,a=y>1?Math.min(.62,(r-.6)/(y-1)):0;_.push(new U(n*a,g,t*(i/2-.36)))}let b=Ng(new Mg(r-.06,u,i-.06,2,.1).translate(0,d,0),Ug);return{geometry:df(s),seats:_,drop:o+a+.2,width:r,glass:b,label:{y:l+f*.45,halfWidth:r/2+.03,w:Math.min(i*.7,2.2),h:Math.min(i*.7,2.2)/4},floorY:l+.1}}function $g(){return{geometry:df([Fg(.28,.28,.34,0,-.1,0,Vg,.08),Fg(.26,.7,.26,0,-.5,0,0xf2c14e,.1),Rg([[0,-.85,0],[0,-2.5,.03],[0,-4.3,.05]],.035,Bg,6),Ig(.045,1.1,0,-4.3,.05,Bg,`x`),Lg(.06,-.55,-4.3,.05,Wg),Lg(.06,.55,-4.3,.05,Wg),Ig(.07,.5,-.3,-4.3,.05,Wg,`x`),Ig(.07,.5,.3,-4.3,.05,Wg,`x`)]),seats:[new U(.35,-4.95,.25)],drop:4.4,width:1.2}}function e_(e){return e.kind===`gondola`?Qg(e.seats,e.color):e.kind===`tbar`||e.kind===`carpet`?$g():qg(e.seats,e.color)}function t_(e,t,n,r){let i=[],a=n?.5:.32,o=e-.55;i.push(Fg(a*3.4,1.2,a*3.4,0,.6,0,0xb4b8d2,.12));let s=new la(a*.72,a,o,12);s.translate(0,o/2,0),i.push(Ng(s,Bg)),i.push(Ig(a*.8,.7,0,o-.9,0,r,`y`,12,a*.78)),i.push(Ig(a*.96,.25,0,2.2,0,r,`y`,12,a*.95));let c=t+1;i.push(Fg(c,.42,.5,0,o,0,Bg,.15)),i.push(Fg(.7,.7,.7,0,o-.1,0,Bg,.15)),i.push(Pg(c,.06,.9,0,o-.45,.55,9345204));for(let e=0;e<7;e++)i.push(Ig(.025,.55,-c/2+e/6*c,o-.17,.98,Hg));i.push(Ig(.03,c,0,o+.1,.98,Hg,`x`));let l=n?6:4,u=n?.24:.2,d=l*u*2.4;for(let n of[-1,1]){let r=n*t/2;i.push(Pg(.12,.6,.18,r+n*.17,o+.15,0,Bg)),i.push(Fg(.12,.2,d+.2,r+n*.17,e-u,0,Bg,.06));for(let t=0;t<l;t++){let n=(t-(l-1)/2)*u*2.3;i.push(...zg(u,r,e-u,n))}}i.push(Pg(.04,o-1.2,.04,a*.75+.12,(o+1.2)/2,-.17,9345204)),i.push(Pg(.04,o-1.2,.04,a*.75+.12,(o+1.2)/2,.17,9345204));for(let e=1.6;e<o-.3;e+=.6)i.push(Pg(.04,.03,.34,a*.75+.12,e,0,9345204));return df(i)}function n_(e,t,n){let r=e.length,i=new Float32Array(r*5*3),a=new Float32Array(r*5*3),o=[],s=new U,c=new U,l=new U,u=new U(0,1,0);for(let o=0;o<r;o++){let d=e[n?(o-1+r)%r:Math.max(0,o-1)],f=e[n?(o+1)%r:Math.min(r-1,o+1)];s.subVectors(f,d).normalize(),c.crossVectors(s,u),c.lengthSq()<1e-6&&c.set(1,0,0),c.normalize(),l.crossVectors(c,s).normalize();for(let n=0;n<5;n++){let r=n/5*Math.PI*2,s=Math.cos(r),u=Math.sin(r),d=c.x*s+l.x*u,f=c.y*s+l.y*u,p=c.z*s+l.z*u,m=(o*5+n)*3;i[m]=e[o].x+d*t,i[m+1]=e[o].y+f*t,i[m+2]=e[o].z+p*t,a[m]=d,a[m+1]=f,a[m+2]=p}}let d=n?r:r-1;for(let e=0;e<d;e++){let t=(e+1)%r;for(let n=0;n<5;n++){let r=(n+1)%5,i=e*5+n,a=e*5+r,s=t*5+n,c=t*5+r;o.push(i,s,a,a,s,c)}}let f=new Or;return f.setAttribute(`position`,new mr(i,3)),f.setAttribute(`normal`,new mr(a,3)),f.setIndex(o),f}function r_(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function i_(e,n){let r=new ra(e);return r.colorSpace=ze,r.anisotropy=4,n&&(r.wrapS=r.wrapT=t,r.repeat.set(n[0],n[1])),r}var a_=e=>`#`+e.toString(16).padStart(6,`0`);function o_(e,t){let[n,r]=r_(1024,256);r.fillStyle=`#16191d`,l_(r,8,8,1008,240,36),r.fill(),r.fillStyle=a_(t),l_(r,8,8,40,240,18),r.fill(),r.fillStyle=`#ffffff`,r.font=`600 96px system-ui, -apple-system, Segoe UI, sans-serif`,r.textBaseline=`middle`;let i=96;for(;r.measureText(e).width>900&&i>40;)i-=4,r.font=`600 ${i}px system-ui, sans-serif`;return r.fillText(e,80,132),i_(n)}function s_(e,t){let[n,r]=r_(512,128);return r.fillStyle=a_(t),l_(r,4,4,504,120,56),r.fill(),r.fillStyle=`#ffffff`,r.font=`700 64px system-ui, -apple-system, Segoe UI, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,256,68),i_(n)}function c_(e,t,n){let[r,i]=r_(640,400);i.fillStyle=`#f6f1e7`,i.fillRect(0,0,640,400),i.fillStyle=a_(n),l_(i,24,24,592,150,28),i.fill(),i.fillStyle=`#ffffff`,i.textAlign=`center`,i.textBaseline=`middle`;let a=72;for(i.font=`700 ${a}px system-ui, sans-serif`;i.measureText(e).width>560&&a>32;)a-=4,i.font=`700 ${a}px system-ui, sans-serif`;return i.fillText(e,320,102),i.fillStyle=`#3d4a6b`,i.font=`600 34px system-ui, sans-serif`,i.fillText(t,320,236),i.font=`600 30px system-ui, sans-serif`,i.fillStyle=`#6b7894`,i.fillText(`Lift line this way  ⟶`,320,320),i_(r)}function l_(e,t,n,r,i,a){e.beginPath(),e.moveTo(t+a,n),e.arcTo(t+r,n,t+r,n+i,a),e.arcTo(t+r,n+i,t,n+i,a),e.arcTo(t,n+i,t,n,a),e.arcTo(t,n,t+r,n,a),e.closePath()}var u_=1,d_=()=>(u_=u_*16807%0x7fffffff)/0x7fffffff;function f_(){u_=7;let[e,t]=r_(512,512);for(let e=0;e<512;e+=64){let n=-d_()*300;for(;n<512;){let r=200+d_()*220;t.fillStyle=`hsl(28, 45%, ${32+d_()*14}%)`,t.fillRect(n,e,r,64),t.strokeStyle=`rgba(40,20,5,0.18)`;for(let i=0;i<7;i++){t.beginPath();let i=e+6+d_()*52;t.moveTo(n,i),t.bezierCurveTo(n+r*.3,i+d_()*6-3,n+r*.6,i+d_()*6-3,n+r,i),t.stroke()}t.fillStyle=`rgba(20,10,0,0.55)`,t.fillRect(n,e,2,64),n+=r}t.fillStyle=`rgba(20,10,0,0.6)`,t.fillRect(0,e,512,2)}return i_(e,[4,4])}function p_(){u_=11;let[e,t]=r_(512,512);for(let e=0;e<512;e+=64){let n=t.createLinearGradient(0,e,0,e+64),r=38+d_()*8;n.addColorStop(0,`hsl(30, 40%, ${r-14}%)`),n.addColorStop(.25,`hsl(30, 42%, ${r}%)`),n.addColorStop(.7,`hsl(30, 40%, ${r-4}%)`),n.addColorStop(1,`hsl(30, 40%, ${r-20}%)`),t.fillStyle=n,t.fillRect(0,e,512,64),t.strokeStyle=`rgba(30,15,5,0.2)`;for(let n=0;n<10;n++){t.beginPath();let n=e+8+d_()*48;t.moveTo(0,n),t.lineTo(512,n+d_()*4-2),t.stroke()}for(let n=0;n<2;n++)t.fillStyle=`rgba(40,20,5,0.45)`,t.beginPath(),t.ellipse(d_()*512,e+32,10,6,0,0,Math.PI*2),t.fill()}return i_(e,[3,1.5])}function m_(){u_=23;let[e,t]=r_(512,512);t.fillStyle=`#5b5a57`,t.fillRect(0,0,512,512);for(let e=0;e<140;e++){let e=d_()*512,n=d_()*512,r=18+d_()*30;t.fillStyle=`hsl(30, 6%, ${40+d_()*25}%)`,t.beginPath(),t.ellipse(e,n,r,r*(.6+d_()*.3),d_()*3,0,Math.PI*2),t.fill(),t.strokeStyle=`rgba(0,0,0,0.35)`,t.lineWidth=3,t.stroke()}return i_(e,[2,1])}function h_(e=0){u_=31+e*7;let[t,n]=r_(512,512),r=n.createLinearGradient(0,0,0,512);r.addColorStop(0,`#6fa6dc`),r.addColorStop(.55,`#cfe3f5`),r.addColorStop(1,`#f4f8fc`),n.fillStyle=r,n.fillRect(0,0,512,512);let i=(e,t,r,i)=>{n.fillStyle=r,n.beginPath(),n.moveTo(0,512);let a=[];for(let r=0;r<=512;r+=16){let i=e-Math.abs(Math.sin(r*.012+d_()))*t-d_()*t*.3;a.push([r,i]),n.lineTo(r,i)}if(n.lineTo(512,512),n.closePath(),n.fill(),i){n.fillStyle=`rgba(255,255,255,0.9)`,n.beginPath();for(let[e,t]of a)n.lineTo(e,t);for(let e=a.length-1;e>=0;e--)n.lineTo(a[e][0],a[e][1]+30+d_()*30);n.closePath(),n.fill()}};i(300,160,`#8796ab`,!0),i(380,90,`#a8b5c6`,!0),n.fillStyle=`#f2f6fa`,n.fillRect(0,420,512,92);for(let e=0;e<40;e++){let e=d_()*512,t=400+d_()*90,r=30+d_()*50;n.fillStyle=`hsl(150, 25%, ${14+d_()*10}%)`,n.beginPath(),n.moveTo(e,t-r),n.lineTo(e-r*.28,t),n.lineTo(e+r*.28,t),n.closePath(),n.fill()}return i_(t)}function g_(e,t){let[n,r]=r_(1024,640);return r.fillStyle=`#1f2a22`,r.fillRect(0,0,1024,640),r.strokeStyle=`#6b4a2b`,r.lineWidth=28,r.strokeRect(14,14,996,612),r.fillStyle=`#f4efe2`,r.font=`700 64px Georgia, serif`,r.textAlign=`center`,r.fillText(e,512,104),r.font=`400 30px Georgia, serif`,r.fillStyle=`#d9cfb4`,r.fillText(`— Mountain Kitchen —`,512,148),r.textAlign=`left`,r.font=`500 40px system-ui, sans-serif`,t.slice(0,7).forEach((e,t)=>{let n=220+t*58;r.fillStyle=`#f4efe2`,r.fillText(e.name,90,n),r.textAlign=`right`,r.fillText(`$`+e.price,934,n),r.textAlign=`left`,r.fillStyle=`rgba(244,239,226,0.25)`,r.fillRect(90,n+14,844,2)}),i_(n)}function __(e){let[t,n]=r_(512,128);n.fillStyle=`#2d1d10`,l_(n,4,4,504,120,20),n.fill(),n.strokeStyle=`#c9a36a`,n.lineWidth=6,l_(n,10,10,492,108,16),n.stroke(),n.fillStyle=`#f3e3c3`,n.font=`700 54px Georgia, serif`,n.textAlign=`center`,n.textBaseline=`middle`;let r=54;for(;n.measureText(e).width>460&&r>24;)r-=2,n.font=`700 ${r}px Georgia, serif`;return n.fillText(e,256,68),i_(t)}var v_=new G().makeScale(0,0,0),y_=new G,b_=new G().makeTranslation(Jg.x,Jg.y,Jg.z).multiply(new G().makeRotationX(Xg)),x_=7043220,S_=.08;function C_(e){return new q(e).lerp(new q(0xfff4ec),.22).getHex()}var w_=new G,T_=new At,E_=new ln(0,0,0,`YXZ`),D_=new U,O_=new U(1,1,1),k_=class{terrain;group=new K;spec;carrier;length;loopLen=0;loopTime=0;stops=[];bottom;top;upDir;loop=[];tau=[];mesh;glassMesh=null;labelMesh=null;barMesh=null;riddenCarrier=-1;count=0;phase=Math.random()*1e3;gauge;cableH;lowSpeed;terminalLen=14;upEndS=0;downStartS=0;downEndS=0;bExitS=0;tExitS=0;towers=[];swing=new Float32Array;stationW;wheels=[];constructor(e,t,n){this.terrain=t,this.spec=e,this.carrier=e_({kind:e.kind===`tram`?`gondola`:e.kind,seats:e.kind===`tram`?30:e.seats,color:C_(e.color)});let r=e.kind===`gondola`||e.kind===`tram`;this.gauge=e.kind===`tbar`?3:r?e.seats>12?11:6.5:5+e.seats*.2,this.cableH=e.kind===`tbar`?5.2:r?this.carrier.drop+.12:-this.carrier.seats[0].y+.6,this.stationW=this.gauge+this.carrier.width+1.6,this.lowSpeed=e.detachable?1.1:e.speed,this.group.name=`lift:${e.id}`;let i=e.path.slice();t.heightAt(i[0][0],i[0][1])>t.heightAt(i[i.length-1][0],i[i.length-1][1])&&i.reverse();let[a,o]=i[0],[s,c]=i[i.length-1];this.bottom=new U(a,t.heightAt(a,o),o),this.top=new U(s,t.heightAt(s,c),c),this.upDir=new H(i[1][0]-a,i[1][1]-o).normalize();let l=0;for(let e=1;e<i.length;e++)l+=Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]);this.length=l;let u=this.buildProfile(i);this.buildLoop(u),this.buildMeshes(u,n)}buildProfile(e){let t=this.terrain,n=[],r=0;for(let i=1;i<e.length;i++){let[a,o]=e[i-1],[s,c]=e[i],l=Math.hypot(s-a,c-o),u=Math.max(1,Math.ceil(l/4));for(let e=i===1?0:1;e<=u;e++){let i=e/u,d=a+(s-a)*i,f=o+(c-o)*i;n.push({x:d,z:f,g:t.heightAt(d,f),d:r+l*i})}r+=l}let i=this.spec.kind===`gondola`||this.spec.kind===`tram`,a=this.spec.kind===`tbar`,o=a?6.5:i?16:11,s=a?90:i?this.spec.seats>12?3100:420:160,c=a?4.6:this.carrier.drop+(i?6:3.5),l=a?.006:.022,u=[{i:0,y:n[0].g+this.cableH}],d=n.length-1,f=n[d].g+this.cableH,p=0,m=(e,t,r,i)=>{let a=n[r].d-n[e].d;for(let o=e+1;o<r;o++){let r=(n[o].d-n[e].d)/a;if(t+(i-t)*r-4*l*a*r*(1-r)-n[o].g<c)return!1}return!0};for(;p<d;){let e=u[u.length-1].y;if(n[d].d-n[p].d<=s&&m(p,e,d,f)){p=d;break}let t=p+1;for(let r=p+2;r<d&&n[r].d-n[p].d<=s;r++)m(p,e,r,n[r].g+o)&&(t=r);n[t].d<18&&(t=Math.min(d-1,p+5));let r=Math.max(o,c+1.5);u.push({i:t,y:n[t].g+r}),this.towers.push({x:n[t].x,z:n[t].z,ground:n[t].g,top:n[t].g+r}),p=t}u.push({i:d,y:f});let h=[];for(let e=1;e<u.length;e++){let t=u[e-1],r=u[e],i=n[r.i].d-n[t.i].d;for(let a=e===1?t.i:t.i+1;a<=r.i;a++){let e=i>0?(n[a].d-n[t.i].d)/i:0;h.push({x:n[a].x,z:n[a].z,d:n[a].d,y:t.y+(r.y-t.y)*e-4*l*i*e*(1-e)})}}return h}buildLoop(e){let t=this.gauge/2,n=e.length,r=(r,i)=>{let a=e[Math.max(0,r-1)],o=e[Math.min(n-1,r+1)],s=o.x-a.x,c=o.z-a.z,l=Math.hypot(s,c)||1;return{x:e[r].x+-c/l*t*i,z:e[r].z+s/l*t*i,y:e[r].y}},i=this.terminalLen,a=[],o=this.upDir,s=new H(e[n-1].x-e[n-2].x,e[n-1].z-e[n-2].z).normalize(),c=e[0],l=e[n-1],u={x:-o.y,z:o.x},d={x:-s.y,z:s.x};for(let e=0;e<=4;e++){let n=-i*(1-e/4);a.push({x:c.x+o.x*n+u.x*t,y:c.y,z:c.z+o.y*n+u.z*t})}for(let e=1;e<n;e++)a.push(r(e,1));let f=a.length;for(let e=1;e<=4;e++){let n=i*e/4;a.push({x:l.x+s.x*n+d.x*t,y:l.y,z:l.z+s.y*n+d.z*t})}let p=l.x+s.x*i,m=l.z+s.y*i,h=Math.atan2(d.z,d.x);for(let e=1;e<12;e++){let n=h-Math.PI*e/12;a.push({x:p+Math.cos(n)*t,y:l.y,z:m+Math.sin(n)*t})}let g=a.length;for(let e=0;e<=4;e++){let n=i*(1-e/4);a.push({x:l.x+s.x*n-d.x*t,y:l.y,z:l.z+s.y*n-d.z*t})}for(let e=n-2;e>=1;e--)a.push(r(e,-1));let _=a.length;for(let e=0;e<=4;e++){let n=-i*(e/4);a.push({x:c.x+o.x*n-u.x*t,y:c.y,z:c.z+o.y*n-u.z*t})}let v=c.x-o.x*i,y=c.z-o.y*i,b=Math.atan2(-u.z,-u.x);for(let e=1;e<12;e++){let n=b-Math.PI*e/12;a.push({x:v+Math.cos(n)*t,y:c.y,z:y+Math.sin(n)*t})}let x=0;this.loop=a.map((e,t)=>(t>0&&(x+=Math.hypot(e.x-a[t-1].x,e.y-a[t-1].y,e.z-a[t-1].z)),{...e,s:x})),x+=Math.hypot(a[0].x-a[a.length-1].x,a[0].z-a[a.length-1].z),this.loopLen=x,this.upEndS=this.loop[f].s,this.downStartS=this.loop[g].s,this.downEndS=this.loop[_].s,this.bExitS=this.loop[4].s,this.tExitS=this.loop[g+4].s;let S=this.loop[3].s,C=0;this.tau=this.loop.map((e,t)=>{if(t>0){let n=e.s-this.loop[t-1].s;C+=n/this.speedAt(e.s)}return C});let w=x-this.loop[this.loop.length-1].s;this.loopTime=C+w/this.lowSpeed;let T=(e,t,n,r)=>{let i=e.x+t.x*n+-t.y*r,a=e.z+t.y*n+t.x*r;return new U(i,this.terrain.heightAt(i,a),a)},E=Math.atan2(-o.x,-o.y),D=this.spec.kind===`gondola`||this.spec.kind===`tram`,O=this.stationW/2+2.5,k=((e,t)=>new H(e.x+-e.y*t*.8,e.y+e.x*t*.8).normalize())(s,1),A=this.bottom.y+S_,ee=this.top.y+S_,te=(e,t)=>(e.y=Math.max(e.y,t),e);this.stops.push({s:S,dir:`up`,wait:te(T(c,o,-i*.25,t),A),exit:T(l,s,i*(D?.3:.55),O),exitHeading:Math.atan2(-k.x,-k.y),deckY:ee}),D&&this.stops.push({s:this.loop[g+2].s,dir:`down`,wait:te(T(l,s,i*.5,-t),ee),exit:T(c,o,-i*.3,-O),exitHeading:E+Math.PI,deckY:A})}unloadS(e){return e===`up`?this.upEndS:this.downEndS}speedAt(e){if(!this.spec.detachable)return this.spec.speed;if(e<this.bExitS||e>this.downEndS||e>this.upEndS&&e<this.tExitS)return this.lowSpeed;let t=e<=this.upEndS?Math.min(e-this.bExitS,this.upEndS-e):Math.min(e-this.tExitS,this.downEndS-e),n=Math.max(0,Math.min(1,t/10));return this.lowSpeed+(this.spec.speed-this.lowSpeed)*n}buildMeshes(e,t){let n=this.spec.kind===`gondola`||this.spec.kind===`tram`,r=[];for(let i=0;i<this.towers.length;i++){let a=this.towers[i],o=e.reduce((e,t)=>Math.hypot(t.x-a.x,t.z-a.z)<Math.hypot(e.x-a.x,e.z-a.z)?t:e,e[0]),s=e.indexOf(o),c=e[Math.max(0,s-1)],l=e[Math.min(e.length-1,s+1)],u=Math.atan2(l.x-c.x,l.z-c.z),d=1.5+Math.min(3,Math.abs(this.terrain.heightAt(a.x+1.5,a.z)-this.terrain.heightAt(a.x-1.5,a.z))+Math.abs(this.terrain.heightAt(a.x,a.z+1.5)-this.terrain.heightAt(a.x,a.z-1.5))),f=t_(a.top-a.ground+d,this.gauge,n,C_(this.spec.color));f.rotateY(u),f.translate(a.x,a.ground-d,a.z),r.push(f),t.add({kind:`pylon`,x:a.x,y:a.ground,z:a.z,radius:n?1:.7,height:a.top-a.ground})}let i=new Yo({vertexColors:!0,metalness:0,roughness:.75});if(r.length){let e=new Y(df(r),i);e.castShadow=!0,e.receiveShadow=!0,this.group.add(e)}this.group.add(this.terminal(this.bottom,this.upDir,!0,t));let a=new H(e[e.length-1].x-e[e.length-2].x,e[e.length-1].z-e[e.length-2].z).normalize();this.group.add(this.terminal(this.top,a,!1,t));let o=this.loop.map(e=>new U(e.x,e.y+.04,e.z)),s=new Yo({color:4870248,roughness:.7,metalness:0}),c=new Y(n_(o,n?.06:.045,!0),s);c.frustumCulled=!1,this.group.add(c);let l=[];for(let e of o)l.push(e.x,e.y,e.z);l.push(o[0].x,o[0].y,o[0].z);let u=new Or;u.setAttribute(`position`,new J(l,3));let d=new qi(u,new zi({color:4870248,transparent:!0,opacity:.5}));d.frustumCulled=!1,this.group.add(d);let f=n?this.spec.seats>12?60:11:this.spec.kind===`tbar`?7:this.spec.detachable?9:7;this.count=Math.max(2,Math.floor(this.loopTime/f)),this.spec.kind===`tbar`&&(this.count=Math.max(2,Math.floor(this.loopLen/18)));let p=new Yo({vertexColors:!0,metalness:0,roughness:.7,side:n?2:0});this.mesh=new Mi(this.carrier.geometry,p,this.count),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(Ge),this.swing=new Float32Array(this.count).map(()=>Math.random()*Math.PI*2),this.group.add(this.mesh);let m=(e,t,n)=>{let r=new Mi(e,t,this.count);return r.castShadow=n,r.frustumCulled=!1,r.instanceMatrix.setUsage(Ge),this.group.add(r),r};if(this.carrier.glass){let e=new Yo({vertexColors:!0,transparent:!0,opacity:.28,roughness:.1,metalness:0,depthWrite:!1,side:2});this.glassMesh=m(this.carrier.glass,e,!1),this.glassMesh.renderOrder=2}if(this.carrier.label){let e=this.carrier.label,t=[];for(let n of[-1,1]){let r=new Mo(e.w,e.h);r.rotateY(n*Math.PI/2),r.translate(n*(e.halfWidth+.02),e.y,0),t.push(r)}let n=new li({map:o_(this.spec.name,this.spec.color),transparent:!0});this.labelMesh=m(df(t),n,!1)}if(this.spec.kind===`chair`){let e=new Yo({color:x_,roughness:.7,metalness:0});this.barMesh=m(Zg(this.spec.seats),e,!0)}this.update(0)}terminal(e,t,n,r){let i=new K,a=Math.atan2(t.x,t.y);i.position.copy(e),i.rotation.y=a;let o=this.spec.kind===`gondola`||this.spec.kind===`tram`,s=this.spec.kind===`tbar`,c=this.terminalLen,l=this.stationW,u=this.gauge/2,d=this.cableH,f=n?-1:1,p=f*c*.55,m=this.materials(),h=(e,t=0,n=0,r=0)=>(e.position.set(t,n,r),e.traverse(e=>{e.castShadow=!0,e.receiveShadow=!0}),i.add(e),e),g=(e,t)=>new Y(e,t);h(g(new Mg(l+1,.4,c*1.5,2,.15),m.deck),0,-.12000000000000001,p);for(let e of[-.32,.32])h(g(new la(.32,.4,d,12),m.frame),0,d/2,p+e*c),h(g(new la(.46,.46,.5,12),m.accent),0,d*.35,p+e*c);h(g(new Mg(1,.5,c*.9,2,.15),m.frame),0,d+.05,p);let _=new K,v=g(new Io(u,.16,8,40),m.frame);v.rotation.x=Math.PI/2,_.add(v);let y=g(new Io(u+.02,.09,6,40),m.rubber);y.rotation.x=Math.PI/2,_.add(y);for(let e=0;e<6;e++){let t=g(new X(this.gauge,.12,.18),m.accent);t.rotation.y=e/6*Math.PI,_.add(t)}if(_.add(g(new la(.55,.55,.5,16),m.light)),h(_,0,d,f*c),this.wheels.push(_),h(g(new la(.28,.34,d,10),m.frame),0,d/2,f*c),!o){if(this.spec.detachable){let e=c*1.5,t=d+1.6;h(g(new Mg(l-1.2,2.3,e,3,.6),m.accent),0,t,p),h(g(new Mg(l-1.1,.25,e+.1,2,.1),m.light),0,t-.55,p);let r=h(g(new la((l-1.2)/2,(l-1.2)/2,2.3,28,1,!1,0,Math.PI),m.accent),0,t,p+f*e/2);r.rotation.y=n?Math.PI/2:-Math.PI/2;let i=h(g(new la((l-1.1)/2,(l-1.1)/2,.25,28,1,!1,0,Math.PI),m.light),0,t-.55,p+f*e/2);i.rotation.y=r.rotation.y}else h(g(new Mg(2.4,1.6,2.4,2,.35),m.accent),0,d+1,f*c),h(g(new Mg(2.5,.2,2.5,2,.08),m.light),0,d+.45,f*c)}if(o)this.gondolaBarn(i,h,g,m,l,d,p,f,e,a,r);else if(!s){let e=d+(this.spec.detachable||o?3.6:2.6),t=c*1.25,n=l+2.4;for(let r of[-1,1]){let i=h(g(new X(n/2+.4,.22,t),m.wood),r*n/4,e,p);i.rotation.z=-r*.32;let a=h(g(new Mg(n/2+.5,.28,t+.2,2,.12),m.snow),r*n/4,e+.22,p);a.rotation.z=-r*.32}for(let r of[-1,1])for(let i of[-.45,.45])h(g(new la(.16,.18,e-.3,8),m.wood),r*(n/2-.6),(e-.3)/2,p+i*t)}let b=new K,x=(e,t,n,r)=>(e.position.set(t,n,r),b.add(e),e);x(g(new X(2.6,3.3,2.4),m.logs),0,.65,0);let S=(e,t,n)=>{let r=new Do(new Ha([new H(-e/2,0),new H(e/2,0),new H(0,t)]),{depth:n,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:2});return r.translate(0,0,-n/2),r};x(g(S(3.3,1.25,2.9),m.wood),0,2.25,0),x(g(S(3.2,1.3,3),m.snow),0,2.38,0),x(g(new X(.4,1,.4),m.stone),.7,3.2,-.6),x(g(new X(.46,.12,.46),m.snow),.7,3.74,-.6);let C=g(new Mo(1.1,.75),m.glow);C.rotation.y=-Math.PI/2,x(C,-1.32,1.45,0),x(g(new X(.14,.1,1.3),m.snow),-1.36,1.03,0),x(g(new X(.06,.8,.06),m.wood),-1.33,1.45,0);let w=l/2+2.2,T=p-f*c*.15;if(!o){let t=this.localToWorld(e,a,w,T);h(b,w,Math.max(0,this.terrain.heightAt(t.x,t.z)-e.y)-.15,T),r.add({kind:`building`,...t,y:e.y,radius:1.8,height:3.2})}if(n){let e=-(u+this.carrier.width/2+.9),t=-c*.2,n=-c*1.35;for(let r=0;r<=6;r++){let i=t+(n-t)*(r/6);h(g(new la(.05,.06,1.1,6),m.light),e,.75,i);let a=h(g(new Mo(.35,.22),r%2?m.flagA:m.flagB),e+.18,1.2,i);a.rotation.y=Math.PI/2}h(g(new X(.03,.03,Math.abs(n-t)),m.flagB),e,1.05,(t+n)/2),s||(h(g(new X(this.carrier.width+.6,.02,.3),m.flagB),-u,.09,-c*.25-.25),h(g(new X(this.carrier.width+.6,.02,.18),m.flagA),-u,.09,-c*.25-2.2));let r=-c*1.35;for(let e of[-.9,.9])h(g(new Mg(.35,1.1,.6,2,.08),m.light),-u+e*1.2,.55,r),h(g(new X(.2,.08,.2),m.go),-u+e*1.2,1.15,r);let i=this.liftBoard();i.rotation.y=Math.PI,h(i,e-1.4,0,-c*1.45)}else{h(g(new X(this.carrier.width+.6,.02,.3),m.flagB),-u,.09,c*.25+.6);let e=s_(o?`EXIT  ⟶`:`UNLOAD  ⟶`,8365792),t=new Y(new Mo(2.4,.6),new li({map:e,transparent:!0,side:2}));t.position.set(-(l/2+.6),2.4,c*.6),t.rotation.y=Math.PI,i.add(t),h(g(new la(.06,.06,2.4,8),m.frame),-(l/2+.6)-1,1.2,c*.6+.02),h(g(new la(.06,.06,2.4,8),m.frame),-(l/2+.6)+1,1.2,c*.6+.02)}let E=o_(this.spec.name,this.spec.color),D=new Y(new Mo(6,1.5),new li({map:E,transparent:!0})),O=s?d+2.4:d+(this.spec.detachable||o?3:2);D.position.set(0,O,p+f*c*.66),D.rotation.y=n?Math.PI:0,i.add(D);let k=new Y(new Mo(6,1.5),new li({map:E,transparent:!0}));k.position.copy(D.position),k.position.z-=f*.02,k.rotation.y=D.rotation.y+Math.PI,i.add(k);for(let t of[p-.32*c,p+.32*c,f*c])r.add({kind:`building`,...this.localToWorld(e,a,0,t),y:e.y,radius:.8,height:d+3});return i}gondolaBarn(e,t,n,r,i,a,o,s,c,l,u){let d=this.terminalLen,f=i+4,p=d*1.8,m=a+4.2,h=o-p/2,g=o+p/2,_=s*d*.28,v=1.9,y=(e,i,a)=>{if(a-i<.2)return;let o=(i+a)/2,s=a-i;t(n(new X(.3,1.2,s),r.light),e,.6,o),t(n(new X(.3,m-1.2,s),r.logs),e,1.2+(m-1.2)/2,o);let d=Math.floor(s/2.6);for(let a=0;a<d;a++){let o=i+s/d*(a+.5),c=n(new Mo(1.5,1),r.glow);c.rotation.y=e<0?-Math.PI/2:Math.PI/2,t(c,e+Math.sign(e)*.16,m-1.6,o)}for(let t=i+1.2;t<a-.6;t+=2.4){let n=this.localToWorld(c,l,e,t);u.add({kind:`building`,x:n.x,y:c.y,z:n.z,radius:1.2,height:m})}};for(let e of[-1,1]){let i=e*f/2;y(i,h,_-v),y(i,_+v,g),t(n(new X(.3,m-2.6,v*2),r.logs),i,2.6+(m-2.6)/2,_),t(n(new X(.34,.14,4.1),r.wood),i,2.55,_),t(n(new Fo(.16,10,8),r.glow),i+e*.35,2.85,_-v-.3)}let b=s>0?g:h;t(n(new X(f,1.2,.3),r.light),0,.6,b),t(n(new X(f,m-1.2,.3),r.logs),0,1.2+(m-1.2)/2,b);let x=s>0?h:g;t(n(new X(f,1.4,.3),r.logs),0,m-.7,x);let S=(e,t,n)=>{let r=new Do(new Ha([new H(-e/2,0),new H(e/2,0),new H(0,t)]),{depth:n,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:2});return r.translate(0,0,-n/2),r};t(n(S(f+1.6,3.4,p+1.2),r.wood),0,m,o),t(n(S(f+1.4,3.5,p+1.3),r.snow),0,m+.2,o),t(n(new X(.8,2.2,.8),r.stone),f/4,m+2.2,o+s*p*.25),t(n(new X(.9,.2,.9),r.snow),f/4,m+3.35,o+s*p*.25);let C=o_(this.spec.name,this.spec.color),w=new Y(new Mo(Math.min(f-1,9),Math.min(f-1,9)/4),new li({map:C,transparent:!0}));w.position.set(0,m-.7,x+s*-.18),w.rotation.y=s>0?Math.PI:0,e.add(w)}liftBoard(){let e=new K,t=this.materials(),n=this.spec.kind===`tbar`?`T-Bar`:this.spec.kind===`gondola`||this.spec.kind===`tram`?`Gondola`:`${this.spec.seats}-seat ${this.spec.detachable?`express `:``}chair`,r=Math.max(1,Math.round(this.length/Math.max(.5,this.spec.speed)/60)),i=c_(this.spec.name,`${n} · ${Math.round(this.length)} m · ~${r} min`,this.spec.color),a=new Y(new Mg(2.6,1.6,.12,2,.06),[t.wood,t.wood,t.wood,t.wood,new Yo({map:i,roughness:.8}),t.wood]);a.position.y=1.9,a.castShadow=!0,e.add(a);for(let n of[-1.1,1.1]){let r=new Y(new la(.08,.1,2.6,8),t.wood);r.position.set(n,1.3,-.08),e.add(r)}let o=new Y(new Mg(2.9,.16,.4,2,.06),t.snow);return o.position.y=2.8,e.add(o),e}localToWorld(e,t,n,r){let i=Math.cos(t),a=Math.sin(t);return{x:e.x+n*i+r*a,z:e.z-n*a+r*i}}mats=null;materials(){if(this.mats)return this.mats;let e=e=>new Yo({roughness:.85,metalness:0,...e});return this.mats={stone:e({color:0xb4b8d2}),snow:e({color:0xf6f8fd,roughness:.95}),deck:e({color:0xe9edf7,roughness:.95}),go:e({color:8118432,emissive:4182650,emissiveIntensity:1.2}),glass:e({color:0xbfdcf0,emissive:0xffc98a,emissiveIntensity:.25,roughness:.2,transparent:!0,opacity:.55}),frame:e({color:x_,roughness:.7}),accent:e({color:C_(this.spec.color),roughness:.6}),light:e({color:0xf3f1ec,roughness:.7}),rubber:e({color:3817298}),wood:e({color:9071189}),logs:e({color:4016747}),glow:e({color:0xffd58a,emissive:0xffb54d,emissiveIntensity:1.5,roughness:.5}),flagA:e({color:0xf59a7a}),flagB:e({color:8365792})},this.mats}get carrierCount(){return this.count}get towersCount(){return this.towers.length}carrierS(e){return this.sAtTime(this.phase+e*this.loopTime/this.count)}sAtTime(e){e=(e%this.loopTime+this.loopTime)%this.loopTime;let t=this.tau,n=t[t.length-1];if(e>=n)return this.loop[this.loop.length-1].s+(e-n)*this.lowSpeed;let r=0,i=t.length-1;for(;i-r>1;){let n=r+i>>1;t[n]<=e?r=n:i=n}let a=(e-t[r])/(t[i]-t[r]||1);return this.loop[r].s+(this.loop[i].s-this.loop[r].s)*a}timeAtS(e){let t=this.loop;if(e>=t[t.length-1].s)return this.tau[this.tau.length-1]+(e-t[t.length-1].s)/this.lowSpeed;let n=0,r=t.length-1;for(;r-n>1;){let i=n+r>>1;t[i].s<=e?n=i:r=i}let i=(e-t[n].s)/(t[r].s-t[n].s||1);return this.tau[n]+(this.tau[r]-this.tau[n])*i}nextCarrierAt(e){let t=this.timeAtS(e),n=0,r=1/0;for(let e=0;e<this.count;e++){let i=(t-(this.phase+e*this.loopTime/this.count))%this.loopTime;i<0&&(i+=this.loopTime),i<r&&(r=i,n=e)}return{index:n,wait:r}}sample(e,t,n){let r=this.loop;e=(e%this.loopLen+this.loopLen)%this.loopLen;let i,a,o;if(e>=r[r.length-1].s)i=r[r.length-1],a=r[0],o=(e-i.s)/(this.loopLen-i.s||1);else{let t=0,n=r.length-1;for(;n-t>1;){let i=t+n>>1;r[i].s<=e?t=i:n=i}i=r[t],a=r[n],o=(e-i.s)/(a.s-i.s||1)}return t.set(i.x+(a.x-i.x)*o,i.y+(a.y-i.y)*o,i.z+(a.z-i.z)*o),n&&n.set(a.x-i.x,a.y-i.y,a.z-i.z).normalize(),t}carrierMatrix(e,t,n=performance.now()/1e3){let r=this.carrierS(e),i=this.sample(r,D_,A_),a=Math.atan2(A_.x,A_.z),o=this.speedAt(r),s=this.swing[e]??0,c=this.spec.kind===`tbar`?.02:.012+.01*(o/this.spec.speed);return E_.set(Math.sin(n*.9+s)*c,a,Math.sin(n*.7+s*1.7)*c*.6),T_.setFromEuler(E_),t.compose(i,T_,O_)}carrierSpeed(e){return this.speedAt(this.carrierS(e))}update(e){this.advance(e),this.redraw()}advance(e){this.phase+=e;let t=this.spec.speed/Math.max(.5,this.gauge/2)*e;for(let e of this.wheels)e.rotation.y+=t}redraw(){if(!this.mesh)return;let e=performance.now()/1e3;for(let t=0;t<this.count;t++)this.carrierMatrix(t,w_,e),this.mesh.setMatrixAt(t,w_),this.glassMesh?.setMatrixAt(t,w_),this.labelMesh?.setMatrixAt(t,w_),this.barMesh&&(t===this.riddenCarrier?this.barMesh.setMatrixAt(t,v_):this.barMesh.setMatrixAt(t,y_.copy(w_).multiply(b_)));this.mesh.instanceMatrix.needsUpdate=!0;for(let e of[this.glassMesh,this.labelMesh,this.barMesh])e&&(e.instanceMatrix.needsUpdate=!0)}nearLine(e,t,n){let r=this.bottom.x,i=this.bottom.z,a=this.top.x,o=this.top.z,s=a-r,c=o-i,l=s*s+c*c||1,u=Math.max(0,Math.min(1,((e-r)*s+(t-i)*c)/l));return Math.hypot(e-(r+s*u),t-(i+c*u))<n+this.gauge/2}dispose(){this.group.traverse(e=>{let t=e;t.geometry?.dispose?.();let n=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(let e of n)e.map?.dispose?.(),e.dispose()})}},A_=new U,j_=8,M_=new G,N_=new U,P_=new At,F_=new ln(0,0,0,`YXZ`),I_=class{ctx;ui;lifts;phase={kind:`idle`};anchor;bar=null;barAngle=Xg;ff=1;skipping=!1;tabConsumed=!1;constructor(e,t,n){this.ctx=e,this.ui=t,this.lifts=n,this.anchor={kind:`lift`,position:new U,heading:0,velocity:new U,pose:`stand`,equipmentOn:!0}}get active(){return this.phase.kind!==`idle`}nearestStop(){let e=this.ctx.state.player.position,t=null;for(let n of this.lifts())for(let r of n.stops){let i=Math.hypot(r.wait.x-e.x,r.wait.z-e.z);i<11&&Math.abs(r.wait.y-e.y)<6&&(!t||i<t.d)&&(t={lift:n,stop:r,d:i})}return t}idlePrompt(){let e=this.ctx.state;if(e.mode!==`playing`||e.player.speedKmh>25||e.player.mode===`air`||e.player.mode===`ragdoll`)return null;let t=this.nearestStop();return t?`${t.stop.dir===`down`?`Ride down`:`Ride`} ${t.lift.spec.name}`:null}board(e,t){let n=e.carrier.seats.length,r=e.spec.kind===`tbar`?0:Math.floor(Math.random()*n),i=this.ctx.state;this.anchor.position.copy(i.player.position),this.anchor.heading=i.player.heading,this.anchor.pose=`walk`,this.anchor.equipmentOn=e.spec.kind!==`gondola`&&e.spec.kind!==`tram`,this.anchor.holding=null,this.anchor.pitch=0,this.anchor.roll=0,i.anchor=this.anchor,i.setMode(`lift`);let a=Math.hypot(t.wait.x-i.player.position.x,t.wait.z-i.player.position.z),o=Math.max(.6,Math.min(4,a/1.8));this.phase={kind:`waiting`,lift:e,stop:t,k:-1,seat:r,from:i.player.position.clone(),fromHeading:i.player.heading,walkTime:o,t:0},this.ctx.bus.emit(`lift:board`,{liftId:e.spec.id}),this.ui.showRide(e.spec.name,`Shuffle up to the line…`)}update(e,t){let n=this.phase;if(n.kind===`idle`)return;let r=this.ctx.state,i=this.ctx.input;if(r.mode!==`paused`&&r.mode!==`menu`){if(n.kind===`waiting`){n.t+=t;let e=n.lift,r=n.stop.dir===`up`?Math.atan2(-e.upDir.x,-e.upDir.y):n.stop.exitHeading+Math.PI,a=Math.min(1,n.t/n.walkTime),o=a*a*(3-2*a),s=N_.copy(this.anchor.position);if(this.anchor.position.lerpVectors(n.from,n.stop.wait,o),this.anchor.position.y=Math.max(this.ctx.world.terrain.heightAt(this.anchor.position.x,this.anchor.position.z),n.from.y+(n.stop.wait.y-n.from.y)*o),a<1){let e=n.stop.wait.x-n.from.x,i=n.stop.wait.z-n.from.z,o=Math.hypot(e,i)>.3?Math.atan2(-e,-i):r;this.anchor.heading=a<.75?W_(n.fromHeading,o,Math.min(1,a*4)):W_(o,r,(a-.75)*4),this.anchor.velocity.copy(this.anchor.position).sub(s).divideScalar(Math.max(t,1e-4))}else this.anchor.heading=r,this.anchor.velocity.set(0,0,0);if(this.anchor.pose=a<1?`walk`:`stand`,a<1)this.ui.updateRide(0,`Shuffle up to the line…`,this.ff);else{if(n.k<0){let t=e.nextCarrierAt(n.stop.s);n.k=t.wait<1?(t.index-1+e.carrierCount)%e.carrierCount:t.index}let t=e.carrierS(n.k),i=(n.stop.s-t+e.loopLen)%e.loopLen,a=((e.timeAtS(n.stop.s)-(e.phase+n.k*e.loopTime/e.carrierCount))%e.loopTime+e.loopTime)%e.loopTime;if(this.ui.updateRide(0,a>1.5?`Next ${L_(e)} in ${Math.ceil(a)}s`:e.spec.kind===`chair`?`Sit back…`:`Here it comes…`,this.ff),e.spec.kind===`chair`&&a<3&&(this.anchor.heading=r+Math.sin(Math.min(1,(3-a)/1.5)*Math.PI)*.5),i<.35||i>e.loopLen-.35){let t=n.stop.s,r=e.unloadS(n.stop.dir);this.phase={kind:`riding`,lift:e,stop:n.stop,k:n.k,seat:n.seat,startS:t,endS:r,t:0,boardBlend:0,from:this.anchor.position.clone()},e.spec.kind===`chair`&&this.spawnBar(e,n.k)}}(i.justPressed(`interact`)||i.justPressed(`back`))&&this.cancel()}else if(n.kind===`riding`){n.t+=e;let r=n.lift.spec.kind===`gondola`||n.lift.spec.kind===`tram`;n.boardBlend=Math.min(1,n.boardBlend+t/(r?1.6:.4));let a=n.lift;a.carrierMatrix(n.k,M_);let o=a.carrierS(n.k),s=a.spec.kind===`tbar`,c=a.carrier.seats[n.seat],l=N_.copy(this.anchor.position),u=c.clone().applyMatrix4(M_);M_.decompose(new U,P_,new U),F_.setFromQuaternion(P_,`YXZ`);let d=F_.y;if(s&&(u.y=this.ctx.world.terrain.heightAt(u.x,u.z)),r&&n.boardBlend<1){let e=z_.set(c.x*.5,a.carrier.floorY??c.y-.5,c.z*.25).applyMatrix4(M_),t=n.boardBlend;if(t<.7){let r=t/.7,i=r*r*(3-2*r);this.anchor.position.lerpVectors(n.from,e,i)}else{let n=(t-.7)/.3,r=n*n*(3-2*n);this.anchor.position.lerpVectors(e,u,r)}}else{let e=n.boardBlend,t=e*e*(3-2*e);this.anchor.position.lerpVectors(n.from,u,t)}this.anchor.velocity.copy(this.anchor.position).sub(l).divideScalar(Math.max(e,1e-4));let f=d+Math.PI;(a.spec.kind===`gondola`||a.spec.kind===`tram`)&&(f=c.z>0?d:d+Math.PI),this.anchor.heading=f,this.anchor.pitch=F_.x,this.anchor.roll=F_.z,this.anchor.pose=s?`tbar`:r&&n.boardBlend<.7?`walk`:`sit`,this.updateBar(a,n.k,o,n.endS,t),i.heldFor(`skip`)>.6&&!this.tabConsumed&&!this.skipping&&(this.tabConsumed=!0,this.skip(a,n.k,n.endS)),i.justReleased(`skip`)&&(!this.tabConsumed&&!this.skipping&&this.setFF(this.ff>1?1:j_),this.tabConsumed=!1);let p=n.endS-n.startS,m=(o-n.startS)/p,h=Math.max(0,n.endS-o),g=a.carrierSpeed(n.k),_=h/Math.max(.5,a.spec.speed);this.ui.updateRide(m,h>30?`${(g*3.6).toFixed(0)} km/h · ${R_(_)} to go`:`Arriving…`,this.ff),(o>=n.endS-.3||m>=1)&&this.startUnload(n)}else if(n.kind===`unloading`){n.t+=t;let e=this.ctx.world.terrain,r=N_.copy(this.anchor.position),i=n.walk?.5:.3;if(n.t<i){let e=n.t/i,t=e*e*(3-2*e);this.anchor.position.lerpVectors(n.from,n.p0,t),this.anchor.heading=W_(n.fromHeading,U_(n.p0,n.c,n.fromHeading),t),this.anchor.pose=n.walk?`walk`:`stand`}else{let t=n.t-i,r=n.v0,a=n.walk?0:.8;n.dist=Math.min(n.len,r*t+.5*a*t*t);let o=n.dist/n.len;B_(n.p0,n.c,n.stop.exit,o,this.anchor.position);let s=e.heightAt(this.anchor.position.x,this.anchor.position.z);this.anchor.position.y=Math.max(s,n.stop.deckY+(s-n.stop.deckY)*Math.min(1,o*1.4)),V_(n.p0,n.c,n.stop.exit,o,z_),this.anchor.heading=Math.atan2(-z_.x,-z_.z),this.anchor.pose=n.walk?`walk`:`stand`,n.walk&&o<1&&n.len-n.dist>6&&t>2.2&&!this.skipping&&(this.skipping=!0,this.ui.fade(()=>{n.dist=n.len,n.t=i+n.len/r},200).then(()=>{this.skipping=!1}))}if(this.anchor.velocity.copy(this.anchor.position).sub(r).divideScalar(Math.max(t,1e-4)),this.anchor.pitch=0,this.anchor.roll=0,this.updateBar(n.lift,n.k,0,0,t),n.dist>=n.len-.001&&n.t>i){let e=n.walk?0:Math.max(2.5,Math.min(4.5,n.v0+.8*(n.t-i)));this.anchor.heading=n.stop.exitHeading,this.anchor.velocity.set(-Math.sin(n.stop.exitHeading)*e,0,-Math.cos(n.stop.exitHeading)*e),this.release(n.lift)}}}}setFF(e){this.ff=e,this.ctx.engine.timeScale=e}async skip(e,t,n){this.skipping=!0,this.setFF(1),await this.ui.fade(()=>{let r=e.phase+t*e.loopTime/e.carrierCount,i=e.timeAtS(Math.max(0,n-18))-r;i=(i%e.loopTime+e.loopTime)%e.loopTime,e.phase+=i,this.ctx.state.timeOfDay=(this.ctx.state.timeOfDay+i/3600)%24,this.barAngle=Yg},250),this.skipping=!1}startUnload(e){this.setFF(1);let t=e.lift,n=t.spec.kind===`gondola`||t.spec.kind===`tram`||!this.anchor.equipmentOn,r=this.anchor.position.clone(),i=new U(-Math.sin(this.anchor.heading),0,-Math.cos(this.anchor.heading)),a=t.spec.kind===`gondola`||t.spec.kind===`tram`,o=e.stop.exit,s,c;a?(t.carrierMatrix(e.k,M_),s=new U(0,t.carrier.floorY??0,0).applyMatrix4(M_),s.y=Math.max(e.stop.deckY,this.ctx.world.terrain.heightAt(s.x,s.z)),c=s.clone().lerp(o,.35)):(s=r.clone().addScaledVector(i,n?.6:.9),s.y=Math.max(e.stop.deckY,this.ctx.world.terrain.heightAt(s.x,s.z)),c=s.clone().addScaledVector(i,n?2:4.5));let l=H_(s,c,o),u=n?1.6:Math.max(1.8,Math.min(3,t.carrierSpeed(e.k)));this.phase={kind:`unloading`,lift:t,stop:e.stop,k:e.k,from:r,fromHeading:this.anchor.heading,t:0,p0:s,c,len:l,v0:u,walk:n,dist:0},this.ui.updateRide(1,n?`Mind the gap!`:`Stand up and ski off`,1)}release(e){let t=this.ctx.state;t.player.position.copy(this.anchor.position),t.player.heading=this.anchor.heading,t.anchor=null,this.phase={kind:`idle`},this.removeBar(),this.setFF(1),this.ui.hideRide(),t.setMode(`playing`),this.ctx.bus.emit(`lift:exit`,{liftId:e.spec.id}),this.ctx.saves.recordSafeSpot(t.player.position.clone(),t.player.heading,0)}cancel(){let e=this.phase;if(e.kind!==`idle`&&e.kind===`waiting`){let t=this.ctx.state;t.player.position.copy(this.anchor.position),t.anchor=null,this.phase={kind:`idle`},this.ui.hideRide(),t.setMode(`playing`),this.ctx.bus.emit(`lift:exit`,{liftId:e.lift.spec.id})}}reset(){this.phase.kind!==`idle`&&(this.ctx.state.anchor=null,this.ui.hideRide(),this.setFF(1)),this.removeBar(),this.phase={kind:`idle`}}barLift=null;spawnBar(e,t){this.removeBar();let n=Zg(e.spec.seats);this.bar=new Y(n,new Yo({color:7043220,metalness:0,roughness:.7})),e.riddenCarrier=t,this.barLift=e,this.bar.matrixAutoUpdate=!1,this.bar.castShadow=!0,this.ctx.world.groups.resort.add(this.bar),this.barAngle=Xg}updateBar(e,t,n,r,i){if(!this.bar)return;let a=this.phase,o=a.kind===`riding`&&a.t>5&&r-n>45?Yg:Xg;this.barAngle+=(o-this.barAngle)*Math.min(1,i*2.2),t>=0?e.carrierMatrix(t,M_):a.kind;let s=new G().makeTranslation(Jg.x,Jg.y,Jg.z),c=new G().makeRotationX(this.barAngle);t>=0&&this.bar.matrix.copy(M_).multiply(s).multiply(c),this.bar.matrixWorldNeedsUpdate=!0,a.kind===`unloading`&&a.t>2.5&&this.removeBar()}removeBar(){this.barLift&&=(this.barLift.riddenCarrier=-1,null),this.bar&&=(this.bar.removeFromParent(),this.bar.geometry.dispose(),this.bar.material.dispose(),null)}};function L_(e){return e.spec.kind===`gondola`||e.spec.kind===`tram`?`cabin`:e.spec.kind===`tbar`?`T-bar`:`chair`}function R_(e){let t=Math.floor(e/60),n=Math.floor(e%60);return t>0?`${t}:${String(n).padStart(2,`0`)}`:`${n}s`}var z_=new U;function B_(e,t,n,r,i){let a=1-r;return i.set(a*a*e.x+2*a*r*t.x+r*r*n.x,a*a*e.y+2*a*r*t.y+r*r*n.y,a*a*e.z+2*a*r*t.z+r*r*n.z)}function V_(e,t,n,r,i){let a=1-r;return i.set(2*a*(t.x-e.x)+2*r*(n.x-t.x),0,2*a*(t.z-e.z)+2*r*(n.z-t.z)).normalize()}function H_(e,t,n){let r=new U,i=new U().copy(e),a=0;for(let o=1;o<=16;o++)B_(e,t,n,o/16,r),a+=Math.hypot(r.x-i.x,r.z-i.z),i.copy(r);return Math.max(.5,a)}function U_(e,t,n){let r=t.x-e.x,i=t.z-e.z;return Math.hypot(r,i)<.05?n:Math.atan2(-r,-i)}function W_(e,t,n){return e+(((t-e+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI)*n}var G_=[0xf1c7a5,0xd9a47e,0xa8714f,8014641,0xe8b893],K_=[0xd94040,3108822,2857578,0xf0a020,8015812,2238513,0xe2e6ea,0xf8b8d];function q_(e,t,n=!1){let r=t=>(e=(e*9301+49297)%233280,Math.floor(e/233280*t)),i=new K,a=new Yo({color:G_[r(G_.length)],roughness:.7}),o=new Yo({color:n?0xf3f0ea:K_[r(K_.length)],roughness:.6}),s=new Yo({color:[2830134,3820907,1842204,5916214][r(4)],roughness:.8}),c=new Yo({color:K_[r(K_.length)],roughness:.9}),l=(e,t,n,r,a,o=0)=>{let s=new Y(e,t);return s.position.set(n,r,a),s.rotation.x=o,s.castShadow=!0,i.add(s),s},u=t===`sit`?.48:.95;l(new sa(.2,.42,4,10),o,0,u+.38,0);let d=l(new Fo(.12,16,12),a,0,u+.86,0);n||l(new Fo(.125,16,8,0,Math.PI*2,0,Math.PI/2),c,0,u+.9,0);for(let e of[-1,1])l(new sa(.06,.38,3,8),o,e*.25,u+.42,.14,-1),l(new Fo(.055,8,6),a,e*.22,u+.3,.38);if(t===`sit`)for(let e of[-1,1])l(new sa(.08,.36,3,8),s,e*.1,u,.22,Math.PI/2),l(new sa(.07,.36,3,8),s,e*.1,u-.24,.44),l(new X(.12,.08,.24),new Yo({color:2236962}),e*.1,.04,.5);else for(let e of[-1,1])l(new sa(.08,.72,3,8),s,e*.1,.5,0);return i.userData.head=d,i.userData.phase=r(1e3)/100,i}var J_=(e,t=.6,n=0)=>new Yo({color:e,roughness:t,emissive:n,emissiveIntensity:n?.25:0});function Y_(e){let t=new K,n=new K,r=new Y(new la(.15,.12,.02,24),J_(0xf6f4ef,.3));r.position.y=.01;let i=()=>{let e=new Y(new la(.1,.065,.07,20,1,!0),J_(0xe9e4da,.35));e.material.side=2,e.position.y=.055,t.add(e)},a=(e,t,r,i=0,a=0)=>{let o=new Y(e,J_(t,.7));return o.position.set(i,r,a),n.add(o),o};switch(e){case`burger`:t.add(r),a(new la(.06,.065,.03,16),0xc98a3d,.035),a(new la(.066,.066,.018,16),5911328,.058),a(new la(.07,.07,.006,16),6271043,.07),a(new Fo(.063,16,8,0,Math.PI*2,0,Math.PI/2),0xd39a4a,.073);for(let e=0;e<6;e++)a(new X(.012,.012,.07),0xf2c14e,.03,.09+e%2*.02,-.03+e*.012);break;case`poutine`:t.add(r);for(let e=0;e<14;e++)a(new X(.014,.014,.08),0xe7b958,.03+e%3*.012,Math.sin(e*2.1)*.05,Math.cos(e*1.7)*.05).rotation.y=e;a(new Fo(.06,12,6,0,Math.PI*2,0,Math.PI/2),7027231,.04).scale.y=.35;for(let e=0;e<5;e++)a(new Fo(.012,6,4),0xf3ecd8,.065,Math.sin(e)*.03,Math.cos(e*2)*.03);break;case`pizza`:t.add(r),a(new la(.13,.13,.012,3,1,!1,0,Math.PI/3),0xe3a64a,.03),a(new la(.12,.12,.005,3,1,!1,0,Math.PI/3),0xc2402a,.038);for(let e=0;e<4;e++)a(new la(.012,.012,.004,10),9313565,.043,.02+e*.02,.02+e%2*.02);break;case`chili`:case`soup`:case`noodles`:if(t.add(r),i(),a(new la(.093,.093,.01,20),e===`chili`?9120534:e===`soup`?0xe39b2f:0xc98b3c,.075),e===`noodles`)for(let e=0;e<5;e++)a(new Io(.03,.005,4,12),0xf0d9a0,.082,Math.sin(e)*.04,Math.cos(e)*.04).rotation.x=Math.PI/2;e===`chili`&&a(new Fo(.02,8,6),0xf5f0e6,.082,.02,0);break;case`waffle`:t.add(r),a(new X(.16,.025,.16),0xd59a45,.035);for(let e=0;e<6;e++)a(new Fo(.014,8,6),e%2?4926827:0xc0283a,.055,-.04+e*.016,e%3*.02-.02);break;case`cocoa`:{let e=new Y(new la(.045,.04,.1,20),J_(0xb3452f,.4));e.position.y=.05,t.add(e);let n=new Y(new Io(.025,.007,6,12),J_(0xb3452f,.4));n.position.set(.05,.05,0),t.add(n),a(new la(.042,.042,.01,18),5911072,.095);for(let e=0;e<4;e++)a(new X(.014,.014,.014),0xffffff,.103,Math.sin(e*1.6)*.02,Math.cos(e*1.6)*.02);break}}return t.add(n),t.userData.food=n,t}function X_(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,2,32,32,30);n.addColorStop(0,`rgba(255,255,255,0.55)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new ra(e),i=new K;for(let e=0;e<4;e++){let t=new $r(new zr({map:r,transparent:!0,depthWrite:!1,opacity:.5}));t.scale.setScalar(.08),t.userData.o=e/4,i.add(t)}return i.userData.update=(e,t)=>{for(let n of i.children){let r=(e*.35+n.userData.o)%1;n.position.set(Math.sin(e+n.userData.o*9)*.02,.08+r*.25,0),n.scale.setScalar(.06+r*.1),n.material.opacity=(1-r)*.45*t}},i}var Z_=4861984,Q_=class{spec;terrain;exterior=new K;interior=new K;doorOutside=new U;outsideHeading;doorInside=new U(0,0,6.3);counterSpot=new U(0,0,-4.4);seats=[];colliders=[];W=20;D=15;lights=[];fireLight;fire;npcs=[];steamFx=[];built=!1;constructor(e,t,n,r){this.spec=e,this.terrain=t,this.outsideHeading=e.heading,this.buildExterior(n),this.interior.position.set(e.x,r,e.z),this.interior.visible=!1,this.exterior.name=`lodge:${e.id}`,this.interior.name=`lodge-interior:${e.id}`}buildExterior(e){let{x:t,z:n,heading:r,style:i}=this.spec,a=this.terrain,o=i===`hut`?11:i===`modern`?26:22,s=i===`hut`?8:i===`modern`?16:15,c=i===`hut`?3.4:i===`modern`?6.5:4.6,l=new H(-Math.sin(r),-Math.cos(r)),u=new H(-l.y,l.x),d=1/0,f=-1/0;for(let e of[-1,0,1])for(let r of[-1,0,1]){let i=t+u.x*e*o/2+l.x*r*s/2,c=n+u.y*e*o/2+l.y*r*s/2,p=a.heightAt(i,c);d=Math.min(d,p),f=Math.max(f,p)}let p=t+l.x*(s/2+3),m=n+l.y*(s/2+3),h=Math.max(a.heightAt(p,m)+.4,d+.6);this.doorOutside.set(p,a.heightAt(p,m),m);let g=this.exterior;g.position.set(t,h,n),g.rotation.y=r;let _=new Yo({map:m_(),roughness:.95}),v=new Yo({map:p_(),roughness:.85}),y=new Yo({color:Z_,roughness:.8}),b=new Yo({color:0xf4f7fb,roughness:.9}),x=new Yo({color:3877408,roughness:.8}),S=new Yo({color:0xffd9a0,emissive:0xffb860,emissiveIntensity:1.4,roughness:.4}),C=e=>(e.traverse(e=>{e.castShadow=!0,e.receiveShadow=!0}),g.add(e),e),w=h-d+3;if(C(new Y(new X(o+1,w,s+1),_)).position.set(0,-w/2+.05,0),i===`modern`){let e=new Yo({color:0x9fb8cc,emissive:0xffc078,emissiveIntensity:.35,roughness:.08,metalness:.6});C(new Y(new X(o,c,s),e)).position.set(0,c/2,0);for(let e=-3;e<=3;e++)C(new Y(new X(.4,c,s+.2),y)).position.set(e*o/7,c/2,0);C(new Y(new X(o+4,.8,s+4),x)).position.set(0,c+.4,0),C(new Y(new X(o+3.6,.5,s+3.6),b)).position.set(0,c+1,0)}else{C(new Y(new X(o,c,s),v)).position.set(0,c/2,0);let e=i===`hut`?.62:.5,t=(s/2+1.5)*Math.tan(e),n=(s/2+1.5)/Math.cos(e);for(let r of[-1,1]){let i=C(new Y(new X(o+2.4,.45,n),b));i.position.set(0,c+t/2,r*(s/2+1.5)/2),i.rotation.x=r*e;let a=C(new Y(new X(o+2.4,.2,n),x));a.position.copy(i.position).y-=.3,a.rotation.x=r*e}let r=new Ha;r.moveTo(-s/2,0),r.lineTo(s/2,0),r.lineTo(0,t-.6),r.closePath();for(let e of[-1,1]){let t=C(new Y(new No(r),v));t.position.set(e*o/2,c,0),t.rotation.y=e*Math.PI/2,t.material.side=2}C(new Y(new X(1.4,t+2.5,1.4),_)).position.set(-o/2+2.5,c+(t+2.5)/2-.5,s/4);let a=Math.max(2,Math.floor(o/4.5));for(let e=0;e<a;e++){let t=-o/2+o/a*(e+.5);if(!(Math.abs(t)<2))for(let e of[-1,1]){let n=C(new Y(new Mo(1.6,1.5),S));n.position.set(t,c*.55,e*(s/2+.02)),n.rotation.y=e>0?0:Math.PI,C(new Y(new X(1.9,1.8,.1),y)).position.set(t,c*.55,e*(s/2+.01))}}}C(new Y(new X(2.2,2.6,.2),y)).position.set(0,1.3,-s/2-.05);let T=C(new Y(new Mo(1.7,2.1),S));T.position.set(0,1.25,-s/2-.17),T.rotation.y=Math.PI,C(new Y(new X(5,.3,3),y)).position.set(0,-.1,-s/2-1.5);let E=C(new Y(new X(5.4,.25,3.2),b));E.position.set(0,3.1,-s/2-1.5),E.rotation.x=-.2;let D=new Y(new Mo(4.4,1.1),new li({map:__(this.spec.name),transparent:!0}));D.position.set(0,Math.min(c-.6,3.9),-s/2-.2),D.rotation.y=Math.PI,g.add(D);let O=new Y(new Fo(.18,12,8),S);O.position.set(1.6,2.6,-s/2-.3),g.add(O);let k=new K;k.add(new Y(new X(3,.12,.12),y)),k.children[0].position.y=1;for(let e=0;e<6;e++){let t=new Y(new X(.08,1.7,.03),new Yo({color:[0xd94040,3108822,0xffffff,2236962,0xf0a020,2857578][e]}));t.position.set(-1.2+e*.48,.85,.1),t.rotation.x=-.15,k.add(t)}k.position.set(4.2,0,-s/2-2.2),C(k);let A=Math.min(o,s)/2,ee=Math.max(1,Math.round(o/(A*1.2)));for(let r=0;r<ee;r++){let i=-o/2+A+(o-2*A)*r/Math.max(1,ee-1);e.add({kind:`building`,x:t+u.x*i,y:h,z:n+u.y*i,radius:A+.5,height:c+4})}}buildInterior(){if(this.built)return;this.built=!0;let e=this.interior,t=this.W,n=this.D,r=4.6,i=new Yo({map:f_(),roughness:.75}),a=new Yo({map:p_(),roughness:.85}),o=new Yo({map:m_(),roughness:.95}),s=new Yo({color:Z_,roughness:.7}),c=new Yo({color:9067060,roughness:.6}),l=(t,n=0,r=0,i=0)=>(t.position.set(n,r,i),t.traverse(e=>{e.castShadow=!0,e.receiveShadow=!0}),e.add(t),t),u=l(new Y(new Mo(t,n),i));u.rotation.x=-Math.PI/2;let d=l(new Y(new Mo(4.5,3.2),new Yo({color:9187114,roughness:1})),-t/2+3.2,.01,0);d.rotation.x=-Math.PI/2;let f=(e,t,n,r,i)=>{let o=l(new Y(new X(e,t,.4),a),n,t/2,r);return o.rotation.y=i,o};f(t,r,0,-n/2-.2,0),f(t,r,0,n/2+.2,0),f(n,r,-t/2-.2,0,Math.PI/2),f(n,r,t/2+.2,0,Math.PI/2);let p=Math.atan2(2.8000000000000007,n/2),m=Math.hypot(2.8000000000000007,n/2)+.4;for(let e of[-1,1]){let r=l(new Y(new X(t+.8,.3,m),c),0,6,e*n/4);r.rotation.x=e*p}let h=new Ha;h.moveTo(-n/2,0),h.lineTo(n/2,0),h.lineTo(0,2.8000000000000007),h.closePath();for(let e of[-1,1]){let n=l(new Y(new No(h),a),e*t/2,r,0);n.rotation.y=e*Math.PI/2,n.material.side=2}for(let e=-2;e<=2;e++)l(new Y(new X(.35,.45,n),s),e*t/5,4.3999999999999995,0),l(new Y(new X(.35,.35,.35),s),e*t/5,4.3999999999999995,0);l(new Y(new X(t,.4,.4),s),0,7.1000000000000005,0);let g=[h_(0),h_(1),h_(2)];for(let e of[-7,-3.5,3.5,7]){let t=l(new Y(new Mo(2.4,1.9),new li({map:g[Math.abs(e)%3|0]})),e,2.2,n/2-.01);t.rotation.y=Math.PI,l(new Y(new X(2.7,.14,.2),s),e,1.2,n/2-.05),l(new Y(new X(2.7,.14,.2),s),e,3.2,n/2-.05),l(new Y(new X(.1,1.9,.12),s),e,2.2,n/2-.05)}for(let e of[-3,3]){let n=l(new Y(new Mo(2.6,2),new li({map:g[(e+3)/3|0]})),t/2-.01,2.2,e);n.rotation.y=-Math.PI/2,l(new Y(new X(.2,.14,2.9),s),t/2-.05,1.15,e),l(new Y(new X(.2,.14,2.9),s),t/2-.05,3.25,e)}l(new Y(new X(2.2,2.7,.15),s),0,1.35,n/2-.05);let _=l(new Y(new Mo(1.6,2.2),new li({map:g[1]})),0,1.3,n/2-.14);_.rotation.y=Math.PI;let v=l(new Y(new Mo(1.2,.3),new li({map:__(`EXIT · SLOPES`)})),0,3.1,n/2-.1);v.rotation.y=Math.PI,l(new Y(new X(1.2,r,3.6),o),-t/2+.6,r/2,0),l(new Y(new X(1.3,.25,4),s),-t/2+.7,1.9,0);let y=l(new Y(new Mo(1.8,1.2),new li({color:854021})),-t/2+1.21,.75,0);y.rotation.y=Math.PI/2,l(new Y(new X(1,.15,3.2),o),-t/2+1.6,.075,0),this.fire=l(new Y(new ua(.32,.75,10),new li({color:0xffa040,transparent:!0,opacity:.85})),-t/2+1.45,.55,0),this.fire.castShadow=!1;for(let e=0;e<3;e++){let n=l(new Y(new la(.08,.08,1.1,8),s),-t/2+1.5,.24,(e-1)*.15);n.rotation.x=Math.PI/2,n.rotation.z=(e-1)*.3}this.colliders.push({x0:-t/2,z0:-1.9,x1:-t/2+2.1,z1:1.9});for(let e of[-1,1]){let n=this.chair(c,7023140);n.rotation.y=Math.PI/2-e*.4,l(n,-t/2+3.4,0,e*1.4),this.seats.push({pos:new U(-t/2+3.4,.5,e*1.4),heading:n.rotation.y,plate:new U,standAt:new U(-t/2+4.3,0,e*1.4),taken:!1}),this.colliders.push({x0:-t/2+2.9,z0:e*1.4-.45,x1:-t/2+3.9,z1:e*1.4+.45})}l(new Y(new la(.35,.35,.5,16),s),-t/2+3.6,.25,0);for(let e of this.seats)e.plate.set(-t/2+3.6,.5,0+Math.sign(e.pos.z)*.12);let b=-n/2+1.4;l(new Y(new X(9,1.05,.9),c),0,.525,b),l(new Y(new X(9.2,.08,1.1),new Yo({color:2894892,roughness:.3,metalness:.3})),0,1.09,b),l(new Y(new X(6,.5,.03),new Yo({color:0xcfe6ff,transparent:!0,opacity:.25,roughness:.05})),-1,1.45,b+.1),this.spec.menu.forEach((t,n)=>{let r=Y_(t.dish);r.position.set(-3.6+n*1.3,1.13,b-.1),e.add(r)});let x=l(new Y(new Mo(5,3.1),new Yo({map:g_(this.spec.name,this.spec.menu),roughness:.9,emissive:0xffffff,emissiveIntensity:.06,emissiveMap:null})),0,3,-n/2+.02);x.material.emissiveMap=x.material.map,l(new Y(new X(.5,.3,.4),new Yo({color:2236962})),3.6,1.28,b),this.colliders.push({x0:-4.7,z0:-n/2,x1:4.7,z1:b+.55}),this.counterSpot.set(0,0,b+1.3);let S=q_(42,`stand`,!0);S.position.set(2.6,0,b-.9),e.add(S),this.npcs.push(S);let C=[[-2.5,-1.2],[2.5,-1.2],[7,-1.2],[-2.5,3.2],[2.5,3.2],[7,3.2]],w=3;for(let[t,n]of C){l(this.table(c,s),t,0,n),this.colliders.push({x0:t-.95,z0:n-.55,x1:t+.95,z1:n+.55});for(let r of[-1,1])for(let i of[-.45,.45]){let a=n+r*.85,o=this.chair(c,8014378);o.rotation.y=r>0?0:Math.PI,l(o,t+i,0,a);let s=r>0?0:Math.PI,u={pos:new U(t+i,.48,a),heading:s,plate:new U(t+i,.78,n+r*.25),standAt:new U(t+i,0,n+r*1.45),taken:!1};if(this.seats.push(u),w=(w*7+3)%17,w%4==0){u.taken=!0;let n=q_(w*13+t*7,`sit`);n.position.set(u.pos.x,0,u.pos.z),n.rotation.y=s+Math.PI,e.add(n),this.npcs.push(n);let r=Y_(this.spec.menu[w%this.spec.menu.length].dish);r.position.copy(u.plate),e.add(r)}}}let T=new Yo({color:0xffe2b0,emissive:0xffc070,emissiveIntensity:2});for(let[e,t]of[[-2.5,1],[2.5,1],[7,1],[0,-4.5]])l(new Y(new la(.01,.01,1.8,4),s),e,4.699999999999999,t),l(new Y(new ua(.35,.3,16,1,!0),s),e,3.7499999999999996,t),l(new Y(new Fo(.12,12,8),T),e,3.6499999999999995,t);l(new Y(new X(2.6,.4,.5),s),5.5,.2,n/2-.4),this.colliders.push({x0:4.1,z0:n/2-.8,x1:6.9,z1:n/2});let E=0xffc58a,D=new Ps(E,30,16,1.6);D.position.set(-2,3.5999999999999996,1);let O=new Ps(E,30,16,1.6);O.position.set(5,3.5999999999999996,1);let k=new Ps(0xfff0dd,22,12,1.6);k.position.set(0,3.5999999999999996,-4.5),this.fireLight=new Ps(0xff8a3a,18,10,1.6),this.fireLight.position.set(-t/2+2,.9,0),this.fireLight.castShadow=!1,this.lights=[D,O,k,this.fireLight]}table(e,t){let n=new K,r=new Y(new X(1.8,.07,1),e);r.position.y=.75,n.add(r);for(let e of[-.8,.8])for(let r of[-.4,.4]){let i=new Y(new X(.07,.72,.07),t);i.position.set(e,.36,r),n.add(i)}return n}chair(e,t){let n=new K,r=new Y(new X(.46,.06,.44),e);r.position.y=.45,n.add(r);let i=new Y(new X(.42,.04,.4),new Yo({color:t,roughness:1}));i.position.y=.49,n.add(i);let a=new Y(new X(.46,.5,.05),e);a.position.set(0,.73,.2),n.add(a);for(let t of[-.2,.2])for(let r of[-.18,.18]){let i=new Y(new X(.04,.45,.04),e);i.position.set(t,.225,r),n.add(i)}return n}enter(){this.buildInterior();for(let e of this.lights)this.interior.add(e);this.interior.visible=!0}exit(){for(let e of this.lights)this.interior.remove(e);this.interior.visible=!1}toWorld(e,t=new U){return t.copy(e).add(this.interior.position)}toLocal(e,t=new U){return t.copy(e).sub(this.interior.position)}collide(e,t=.3){e.x=Math.max(-this.W/2+t,Math.min(this.W/2-t,e.x)),e.z=Math.max(-this.D/2+t,Math.min(this.D/2-t,e.z));for(let n of this.colliders){let r=n.x0-t,i=n.x1+t,a=n.z0-t,o=n.z1+t;if(e.x>r&&e.x<i&&e.z>a&&e.z<o){let t=e.x-r,n=i-e.x,s=e.z-a,c=o-e.z,l=Math.min(t,n,s,c);l===t?e.x=r:l===n?e.x=i:e.z=l===s?a:o}}}serve(e,t){let n=Y_(t);if(n.position.copy(e.plate),this.interior.add(n),t===`chili`||t===`soup`||t===`noodles`||t===`cocoa`){let t=X_();t.position.copy(e.plate),this.interior.add(t),this.steamFx.push(t),n.userData.steam=t}return n}clearDish(e){e.removeFromParent();let t=e.userData.steam;t&&(t.removeFromParent(),this.steamFx=this.steamFx.filter(e=>e!==t))}update(e){if(!this.interior.visible)return;let t=.85+Math.sin(e*11)*.06+Math.sin(e*23.7)*.05+Math.sin(e*5.3)*.04;this.fireLight.intensity=18*t,this.fire.scale.set(1,t,1),this.fire.material.color.setHSL(.07+(t-.85)*.2,1,.55);for(let t of this.npcs){let n=t.userData.head,r=t.userData.phase;n.rotation.y=Math.sin(e*.4+r)*.5,n.rotation.x=Math.sin(e*.9+r*2)*.08,t.position.y=Math.sin(e*1.3+r)*.006}for(let t of this.steamFx)t.userData.update(e,1)}dispose(){for(let e of[this.exterior,this.interior])e.traverse(e=>{let t=e;t.geometry?.dispose?.();let n=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(let e of n)e.map?.dispose?.(),e.dispose()})}},$_=new U,e1=new U,t1=class{ctx;ui;lodge=null;phase={kind:`walk`};local=new U;heading=0;tray=null;anchor={kind:`lodge`,position:new U,heading:0,velocity:new U,pose:`idle`,equipmentOn:!1,holding:null};busy=!1;constructor(e,t){this.ctx=e,this.ui=t}get inside(){return!!this.lodge}async enter(e){if(this.busy)return;this.busy=!0;let t=this.ctx.state;await this.ui.fade(()=>{e.enter(),this.lodge=e,this.local.copy(e.doorInside),this.heading=0,this.phase={kind:`walk`},this.tray=null,this.anchor.pose=`idle`,this.anchor.holding=null,this.anchor.equipmentOn=!1,this.writeAnchor(.016),t.anchor=this.anchor,t.setMode(`lodge`),this.ctx.bus.emit(`lodge:enter`,{lodgeId:e.spec.id}),this.ctx.bus.emit(`ui:toast`,{text:`Welcome to ${e.spec.name}`,ms:2200})},300),this.busy=!1}async exit(){let e=this.lodge;if(!e||this.busy)return;this.busy=!0;let t=this.ctx.state;await this.ui.fade(()=>{this.phase.kind===`eating`&&e.clearDish(this.phase.dish);for(let t of e.seats)t.mine&&=(t.taken=!1,!1);e.exit(),t.player.position.copy(e.doorOutside),t.player.heading=e.outsideHeading,t.player.velocity.set(0,0,0),this.anchor.position.copy(e.doorOutside),t.anchor=null,this.lodge=null,this.tray=null,this.ui.meal(null),this.ui.prompt(null),t.setMode(`playing`),this.ctx.bus.emit(`lodge:exit`,{lodgeId:e.spec.id}),this.ctx.saves.recordSafeSpot(e.doorOutside.clone(),e.outsideHeading,0)},250),this.busy=!1}reset(){this.lodge&&(this.lodge.exit(),this.ctx.state.anchor=null),this.lodge=null,this.ui.meal(null)}update(e,t,n){let r=this.lodge;if(!r||this.busy)return;let i=this.ctx.state;if(i.mode===`paused`||i.mode===`menu`)return;if(r.update(n),this.ui.menuOpen){this.ui.prompt(null),this.writeAnchor(t);return}let a=this.ctx.input,o=this.phase;if(o.kind===`walk`){this.ctx.engine.camera.getWorldDirection(e1);let e=Math.atan2(-e1.x,-e1.z),n=+!!a.held(`forward`)-!!a.held(`back`),i=+!!a.held(`right`)-!!a.held(`left`),o=a.held(`crouch`)?3.4:1.55,s=$_.copy(this.local);if(n||i){let r=-Math.sin(e),a=-Math.cos(e),s=-a,c=r,l=r*n+s*i,u=a*n+c*i,d=Math.hypot(l,u);l/=d,u/=d,this.local.x+=l*o*t,this.local.z+=u*o*t;let f=Math.atan2(-l,-u);this.heading=n1(this.heading,f,t*9)}r.collide(this.local);let c=Math.hypot(this.local.x-s.x,this.local.z-s.z)/Math.max(t,1e-4);this.anchor.pose=c>.2?this.tray?`carry`:`walk`:this.tray?`carry`:`idle`,this.anchor.holding=this.tray?`tray`:null;let l=(e,t)=>Math.hypot(e.x-this.local.x,e.z-this.local.z)<t,u=null,d=1.3;for(let e of r.seats){if(e.taken)continue;let t=Math.hypot(e.standAt.x-this.local.x,e.standAt.z-this.local.z),n=Math.hypot(e.pos.x-this.local.x,e.pos.z-this.local.z),r=Math.min(t,n);r<d&&(d=r,u=e)}l(r.doorInside,1.6)?(this.ui.prompt(`Head back outside`),a.justPressed(`interact`)&&this.exit()):l(r.counterSpot,2.2)&&!this.tray?(this.ui.prompt(`Order food`),a.justPressed(`interact`)&&this.order(r)):u?(this.ui.prompt(this.tray?`Sit and eat your ${this.tray.name.toLowerCase()}`:`Sit down`),a.justPressed(`interact`)&&this.sit(u)):this.ui.prompt(null),this.writeAnchor(t)}else if(o.kind===`sitting`){o.t+=t;let e=Math.min(1,o.t/.8),n=e*e*(3-2*e);if(this.local.lerpVectors(o.from,o.seat.pos,n),this.heading=r1(o.fromHeading,o.seat.heading,n),this.anchor.pose=e<.5?this.tray?`carry`:`walk`:`sit`,e>=1){if(this.tray){let e=r.serve(o.seat,this.tray.dish);this.phase={kind:`eating`,seat:o.seat,item:this.tray,dish:e,t:0},this.tray=null}else this.phase={kind:`eating`,seat:o.seat,item:null,dish:null,t:0}}this.anchor.holding=this.tray?`tray`:null,this.ui.prompt(null),this.writeAnchor(t)}else if(o.kind===`eating`){if(o.item){let t=a.held(`skip`)?6:1;o.t+=e*t;let n=Math.min(1,o.t/o.item.eatTime);this.anchor.pose=`eat`,this.anchor.holding=o.item.dish===`cocoa`?`cup`:`fork`;let i=o.dish.userData.food,s=1-n;i.scale.set(.35+s*.65,Math.max(.05,s),.35+s*.65),i.visible=n<.995,this.ui.meal(n<1?`Eating ${o.item.name.toLowerCase()}…  (hold Tab to hurry)`:`All done`,n),this.ui.prompt(n<1?null:`Stand up`),n>=1&&!o.done&&(o.done=!0,this.ctx.bus.emit(`lodge:meal`,{lodgeId:r.spec.id,item:o.item.name}),this.ctx.bus.emit(`ui:toast`,{text:`Warmed up and ready to ride`,ms:2600}),this.anchor.holding=null,this.anchor.pose=`sit`),o.done&&(this.anchor.pose=`sit`,this.anchor.holding=null),(a.justPressed(`interact`)||n>=1&&(a.justPressed(`forward`)||a.justPressed(`back`)))&&(n<1&&this.ui.meal(null),this.stand(o.seat,o.dish))}else this.anchor.pose=`sit`,this.ui.prompt(`Stand up`),(a.justPressed(`interact`)||a.justPressed(`forward`)||a.justPressed(`back`))&&this.stand(o.seat,null);this.writeAnchor(t)}else if(o.kind===`standing`){o.t+=t;let e=Math.min(1,o.t/.7),n=e*e*(3-2*e);this.local.lerpVectors(o.from,o.seat.standAt,n),this.anchor.pose=e<.4?`sit`:`idle`,e>=1&&(o.seat.taken=!1,o.seat.mine=!1,this.phase={kind:`walk`}),this.writeAnchor(t)}}order(e){document.pointerLockElement&&document.exitPointerLock(),this.ui.prompt(null),this.ui.openMenu(e.spec.name,e.spec.menu,e=>{e&&(this.tray=e,this.ctx.bus.emit(`ui:toast`,{text:`${e.name}, coming right up. Find a seat!`,ms:2400})),this.ctx.engine.renderer.domElement.requestPointerLock?.()})}sit(e){e.taken=!0,e.mine=!0,this.ui.prompt(null),this.phase={kind:`sitting`,seat:e,t:0,from:this.local.clone(),fromHeading:this.heading}}stand(e,t){t&&this.lodge&&this.lodge.clearDish(t),this.ui.meal(null),this.ui.prompt(null),this.phase={kind:`standing`,seat:e,t:0,from:this.local.clone()},this.heading=e.heading}writeAnchor(e){if(!this.lodge)return;let t=$_.copy(this.anchor.position);this.lodge.toWorld(this.local,this.anchor.position),this.anchor.velocity.copy(this.anchor.position).sub(t).divideScalar(Math.max(e,1e-4)),this.anchor.velocity.lengthSq()>400&&this.anchor.velocity.set(0,0,0),this.anchor.heading=this.heading}};function n1(e,t,n){let r=((t-e+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return e+Math.max(-n,Math.min(n,r))}function r1(e,t,n){return e+(((t-e+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI)*n}var i1=`
.rs-layer{position:absolute;inset:0;pointer-events:none;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#fff;z-index:40}
.rs-fade{position:absolute;inset:0;background:#05070a;opacity:0;transition:opacity .45s ease}
.rs-prompt{position:absolute;left:50%;bottom:16%;transform:translate(-50%,10px);opacity:0;transition:opacity .25s,transform .25s;
  display:flex;align-items:center;gap:10px;padding:9px 16px 9px 9px;border-radius:999px;background:rgba(14,18,24,.55);
  backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);font-size:15px;letter-spacing:.2px;box-shadow:0 6px 24px rgba(0,0,0,.25)}
.rs-prompt.on{opacity:1;transform:translate(-50%,0)}
.rs-key{min-width:26px;height:26px;padding:0 6px;border-radius:7px;background:#fff;color:#111;font-weight:700;font-size:13px;display:grid;place-items:center}
.rs-ride{position:absolute;left:50%;top:22px;transform:translate(-50%,-8px);opacity:0;transition:opacity .35s,transform .35s;width:min(420px,80vw);
  padding:12px 16px 14px;border-radius:16px;background:rgba(14,18,24,.5);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
.rs-ride.on{opacity:1;transform:translate(-50%,0)}
.rs-ride-top{display:flex;justify-content:space-between;align-items:baseline;font-size:14px}
.rs-ride-name{font-weight:650;font-size:15px}
.rs-ride-sub{opacity:.7;font-size:12.5px}
.rs-bar{margin-top:9px;height:5px;border-radius:5px;background:rgba(255,255,255,.18);overflow:hidden}
.rs-bar>i{display:block;height:100%;width:0;background:linear-gradient(90deg,#7cc4ff,#fff);border-radius:5px;transition:width .2s linear}
.rs-hints{margin-top:9px;display:flex;gap:14px;font-size:12px;opacity:.85;align-items:center}
.rs-hints .rs-key{min-width:20px;height:20px;font-size:11px;border-radius:5px}
.rs-hints span{display:flex;gap:6px;align-items:center}
.rs-ff{color:#7cc4ff;font-weight:700}
.rs-menu{position:absolute;inset:0;display:grid;place-items:center;background:rgba(5,8,12,.35);opacity:0;transition:opacity .3s;pointer-events:none}
.rs-menu.on{opacity:1;pointer-events:auto}
.rs-card{width:min(460px,90vw);padding:22px;border-radius:20px;background:rgba(20,24,30,.78);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);
  transform:translateY(12px) scale(.98);transition:transform .3s;box-shadow:0 20px 60px rgba(0,0,0,.4)}
.rs-menu.on .rs-card{transform:none}
.rs-card h2{margin:0 0 2px;font-size:20px;font-weight:650}
.rs-card p{margin:0 0 14px;opacity:.65;font-size:13px}
.rs-item{display:flex;align-items:center;gap:12px;width:100%;padding:10px 12px;margin:4px 0;border:0;border-radius:12px;background:rgba(255,255,255,.06);
  color:#fff;font:inherit;font-size:15px;cursor:pointer;transition:background .15s,transform .15s;text-align:left}
.rs-item:hover,.rs-item:focus{background:rgba(255,255,255,.16);transform:translateX(3px);outline:none}
.rs-item b{margin-left:auto;font-weight:600;opacity:.85}
.rs-item .rs-key{background:rgba(255,255,255,.85)}
.rs-dish{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;font-size:17px}
.rs-close{margin-top:10px;width:100%;padding:9px;border:0;border-radius:12px;background:transparent;color:#fff;opacity:.6;font:inherit;cursor:pointer}
.rs-close:hover{opacity:1}
.rs-meal{position:absolute;left:50%;bottom:24%;transform:translateX(-50%);width:300px;white-space:nowrap;opacity:0;transition:opacity .3s;text-align:center;font-size:13px}
.rs-meal.on{opacity:1}
.rs-meal .rs-bar>i{background:linear-gradient(90deg,#ffc77c,#fff)}
`,a1={burger:`#b5651d`,chili:`#a3301f`,poutine:`#d4a24c`,pizza:`#e0742f`,soup:`#e3a33a`,cocoa:`#6b3f2a`,waffle:`#d9a75a`,noodles:`#c98b3c`},o1={burger:`🍔`,chili:`🌶️`,poutine:`🍟`,pizza:`🍕`,soup:`🥣`,cocoa:`☕`,waffle:`🧇`,noodles:`🍜`},s1=class{root;fadeEl;promptEl;rideEl;menuEl;mealEl;promptText=``;menuOpen=!1;constructor(e){if(!document.getElementById(`rs-css`)){let e=document.createElement(`style`);e.id=`rs-css`,e.textContent=i1,document.head.appendChild(e)}this.root=c1(`rs-layer`),this.fadeEl=c1(`rs-fade`),this.promptEl=c1(`rs-prompt`),this.rideEl=c1(`rs-ride`),this.menuEl=c1(`rs-menu`),this.mealEl=c1(`rs-meal`),this.root.append(this.fadeEl,this.promptEl,this.rideEl,this.mealEl,this.menuEl),e.appendChild(this.root)}prompt(e,t=`E`){let n=e?t+`|`+e:``;n!==this.promptText&&(this.promptText=n,e&&(this.promptEl.innerHTML=`<span class="rs-key">${l1(t)}</span><span>${l1(e)}</span>`),this.promptEl.classList.toggle(`on`,!!e))}async fade(e,t=150){this.fadeEl.style.opacity=`1`,await u1(470),await e(),await u1(t),this.fadeEl.style.opacity=`0`}showRide(e,t){this.rideEl.innerHTML=`<div class="rs-ride-top"><span class="rs-ride-name">${l1(e)}</span><span class="rs-ride-sub" data-k="sub">${l1(t)}</span></div>
      <div class="rs-bar"><i></i></div>
      <div class="rs-hints"><span><span class="rs-key">Tab</span>Time-lapse</span><span><span class="rs-key">Tab</span>hold to skip</span><span data-k="ff" class="rs-ff"></span></div>`,this.rideEl.classList.add(`on`)}updateRide(e,t,n){let r=this.rideEl.querySelector(`.rs-bar>i`);r&&(r.style.width=`${Math.round(Math.max(0,Math.min(1,e))*1e3)/10}%`);let i=this.rideEl.querySelector(`[data-k="sub"]`);i&&i.textContent!==t&&(i.textContent=t);let a=this.rideEl.querySelector(`[data-k="ff"]`),o=n>1?`▶▶ ${n}×`:``;a&&a.textContent!==o&&(a.textContent=o)}hideRide(){this.rideEl.classList.remove(`on`)}openMenu(e,t,n){this.menuOpen=!0;let r=c1(`rs-card`);r.innerHTML=`<h2>${l1(e)}</h2><p>Pick something warm. You'll carry it to a table.</p>`,t.forEach((e,t)=>{let n=document.createElement(`button`);n.className=`rs-item`,n.innerHTML=`<span class="rs-key">${t+1}</span><span class="rs-dish" style="background:${a1[e.dish]}33">${o1[e.dish]}</span>${l1(e.name)}<b>$${e.price}</b>`,n.onclick=()=>o(e),r.appendChild(n)});let i=document.createElement(`button`);i.className=`rs-close`,i.textContent=`Not hungry (Esc)`,i.onclick=()=>o(null),r.appendChild(i),this.menuEl.innerHTML=``,this.menuEl.appendChild(r),requestAnimationFrame(()=>this.menuEl.classList.add(`on`));let a=e=>{let n=parseInt(e.key,10);n>=1&&n<=t.length&&(e.preventDefault(),o(t[n-1])),e.code===`Escape`&&(e.preventDefault(),e.stopPropagation(),o(null))};addEventListener(`keydown`,a,!0);let o=e=>{removeEventListener(`keydown`,a,!0),this.menuEl.classList.remove(`on`),this.menuOpen=!1,n(e)}}meal(e,t=0){e?(this.mealEl.firstChild&&this.mealEl.dataset.t===e||(this.mealEl.dataset.t=e,this.mealEl.innerHTML=`<div>${l1(e)}</div><div class="rs-bar"><i></i></div>`),this.mealEl.querySelector(`.rs-bar>i`).style.width=`${t*100}%`,this.mealEl.classList.add(`on`)):this.mealEl.classList.remove(`on`)}dispose(){this.root.remove()}};function c1(e){let t=document.createElement(`div`);return t.className=e,t}function l1(e){return e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e])}var u1=e=>new Promise(t=>setTimeout(t,e)),d1=[{name:`Lodge Burger`,price:19,eatTime:9,dish:`burger`},{name:`Beef & Bean Chili`,price:14,eatTime:8,dish:`chili`},{name:`Tomato Soup`,price:11,eatTime:7,dish:`soup`},{name:`Hot Chocolate`,price:5,eatTime:5,dish:`cocoa`}],f1=[0xe46a6a,6000601,5222026,0xf2b84b,0x9a7fd1,4016747],p1={lifts:[],lodges:[],rider:null,visit:null,blocked(e,t,n=12){for(let r of p1.lifts)if(r.nearLine(e,t,n))return!0;for(let r of p1.lodges)if(Math.hypot(r.spec.x-e,r.spec.z-t)<n+16)return!0;return!1}};function m1(e){let t=new s1(e.uiRoot),n=[],r=[],i=new I_(e,t,()=>n),a=new t1(e,t);p1.rider=i,p1.visit=a,window.resort=p1;let o=0,s={yaw:0,pitch:0,active:!1},c=0,l=()=>{i.reset(),a.reset();for(let e of n)e.group.removeFromParent(),e.dispose();for(let e of r)e.exterior.removeFromParent(),e.interior.removeFromParent(),e.dispose();n=[],r=[],p1.lifts=n,p1.lodges=r,t.prompt(null),e.engine.timeScale=1},u=()=>{l();let t=e.world.location,i=kg[t.id],a=e.world.terrain,o=e.world.groups.resort,s=t.lifts??[],c=a.size/2-50;for(let t of s){if(!t.path||t.path.length<2||t.path.some(([e,t])=>Math.abs(e)>c||Math.abs(t)>c))continue;let r=0;for(let e=1;e<t.path.length;e++)r+=Math.hypot(t.path[e][0]-t.path[e-1][0],t.path[e][1]-t.path[e-1][1]);if(!(r<40))try{let r=new k_(v1(t,i,n.length),a,e.world.obstacles);o.add(r.group),n.push(r)}catch(e){console.warn(`[resort] lift failed`,t.name,e)}}let u=t.lodges??[],d=a.minHeight-320;for(let t of u.filter(e=>e.name).slice(0,10)){if(!a.inBounds(t.x,t.z,60))continue;let n=i&&_1(i.lodges,t.name),s=a.normalAt(t.x,t.z),c=new Q_({id:t.id,name:t.name,x:t.x,z:t.z,heading:t.heading??n?.facing??Math.atan2(-s.x,-s.z),style:n?.style??(t.name.toLowerCase().includes(`hut`)?`hut`:`alpine`),menu:n?.menu??d1},a,e.world.obstacles,d-r.length*20);o.add(c.exterior),o.add(c.interior),r.push(c)}p1.lifts=n,p1.lodges=r,console.info(`[resort] ${t.id}: ${n.length} lifts, ${r.length} lodges`)};e.world.addLocationDataProvider(e=>{let t=kg[e.id];if(!t)return null;let n=(t,n)=>Ed(t,n,e.lat,e.lon),r={};return e.runs.length||(r.runs=t.runs.map(e=>({id:e.id,name:e.name,difficulty:e.difficulty,groomed:e.groomed,width:e.width/2,path:e.path.map(e=>n(e.lat,e.lon))}))),e.lifts.length||(r.lifts=t.lifts.map(e=>({id:e.id,name:e.name,type:e.kind===`carpet`?`tbar`:e.kind,path:[e.bottom,...e.via??[],e.top].map(e=>n(e.lat,e.lon)),seats:e.seats,speed:e.speed}))),e.lodges.length||(r.lodges=t.lodges.map(e=>{let[t,r]=n(e.at.lat,e.at.lon);return{id:e.id,name:e.name,x:t,z:r,heading:e.facing}})),r}),e.world.addTerrainPadProvider(e=>{let t=e.size/2-50,n=[];for(let r of e.lifts??[]){if(!r.path||r.path.length<2||r.path.some(([e,n])=>Math.abs(e)>t||Math.abs(n)>t))continue;let e=r.path.length;for(let[t,i]of[[r.path[0],r.path[1]],[r.path[e-1],r.path[e-2]]]){let e=i[0]-t[0],r=i[1]-t[1],a=Math.hypot(e,r)||1,o=6.3;n.push({x:t[0]-e/a*o,z:t[1]-r/a*o,dirX:e,dirZ:r,halfLength:14*1.05,halfWidth:13,blend:24})}}return n}),e.bus.on(`location:loading`,e=>{e.progress<.05&&l()}),e.bus.on(`location:loaded`,()=>u());let d=()=>{i.active&&i.reset(),a.inside&&(a.reset(),e.state.setMode(`playing`))};e.bus.on(`player:teleport`,d),e.bus.on(`checkpoint:teleport`,d),e.bus.on(`player:reset`,d),e.engine.addSystem({name:`resort-lifts`,order:140,update:t=>{let r=e.state;if(r.mode===`loading`||r.mode===`boot`||r.mode===`menu`)return;let a=t/Math.max(.001,e.engine.timeScale);if(c++,r.mode!==`paused`){let r=e.engine.camera.position,a=i.phase.kind===`idle`?null:i.phase.lift;for(let e=0;e<n.length;e++){let i=n[e];i.advance(t),i!==a&&Math.hypot(i.bottom.x-r.x,i.bottom.z-r.z)>3500&&Math.hypot(i.top.x-r.x,i.top.z-r.z)>3500&&(c+e)%6!=0||i.redraw()}}i.update(t,a)}}),e.engine.addSystem({name:`resort`,order:300,update:(n,c)=>{let l=e.state,u=n/Math.max(.001,e.engine.timeScale);if(l.mode===`loading`||l.mode===`boot`||l.mode===`menu`){t.prompt(null);return}if(a.update(n,u,c),l.mode===`playing`&&!l.anchor){let n=i.idlePrompt(),o=l.player.position,s=null;for(let e of r)Math.hypot(e.doorOutside.x-o.x,e.doorOutside.z-o.z)<4.5&&Math.abs(e.doorOutside.y-o.y)<4&&(s=e);if(s&&l.player.speedKmh<15)t.prompt(`Go inside ${s.spec.name}`),e.input.justPressed(`interact`)&&a.enter(s);else if(n){if(t.prompt(n),e.input.justPressed(`interact`)){let e=i.nearestStop();e&&i.board(e.lift,e.stop),t.prompt(null)}}else t.prompt(null)}else l.mode===`lift`&&t.prompt(null);let d=l.anchor;d&&l.player.mode!==d.kind?(o+=u,o>.4&&h1(e,d,s)):(o=0,s.active=!1)}})}function h1(e,t,n){let r=e.engine.camera;n.active||(n.active=!0,n.yaw=t.heading,n.pitch=-.15);let i=.0022*(e.settings.data.controls.mouseSensitivity??1);n.yaw-=e.input.mouseDX*i,n.pitch-=e.input.mouseDY*i*(e.settings.data.controls.invertY?-1:1),n.pitch=Math.max(-1.45,Math.min(1.3,n.pitch));let a=t.pose===`sit`||t.pose===`eat`?.72:t.pose===`tbar`?1.45:1.62;r.position.set(t.position.x,t.position.y+a,t.position.z),r.rotation.set(n.pitch,n.yaw,0,`YXZ`),r.updateMatrixWorld(),e.state.player.position.copy(t.position)}function g1(e){return e.toLowerCase().replace(/peak 2 peak/g,`peak2peak`).replace(/\b(express|chair|chairlift|lift|gondola|the|quad|six|6|t-bar|tbar)\b/g,``).replace(/[^a-z0-9]/g,``)}function _1(e,t){let n=g1(t);if(n)return e.find(e=>g1(e.name)===n)??e.find(e=>{let t=g1(e.name);return t.length>3&&(t.includes(n)||n.includes(t))})}function v1(e,t,n){let r=t&&_1(t.lifts,e.name||``),i=e.type===`tram`?`tram`:e.type,a=(e.name||``).toLowerCase(),o=r?.detachable??(i===`gondola`||i===`tram`||/express|high.?speed|detach|6/.test(a)),s=r?.seats??e.seats??(i===`gondola`?8:i===`tram`?30:i===`tbar`?2:o?4:3),c=r?.speed??e.speed??(i===`gondola`?6:i===`tram`?8:i===`tbar`?3:o?5:2.3);return{id:e.id,name:r?.name??e.name??`Chairlift`,kind:i,seats:Math.min(s,i===`chair`?8:40),speed:c,detachable:o,color:r?.color??f1[n%f1.length],path:e.path}}var y1=new Cd(document.getElementById(`game`)),b1={engine:y1,world:new Bp(y1),bus:e,state:hd,settings:bd,saves:xd,input:Sd,uiRoot:document.getElementById(`ui-root`)};window.game=b1,Cg(b1),m1(b1),Xm(b1),y1.start();