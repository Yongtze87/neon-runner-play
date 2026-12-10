(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e,t,n,r,i,a,o,s,c,l=`attached`,u=1e3,d=1001,f=1002,p=1003,m=1004,h=1005,g=1006,_=1007,v=1008,y=1009,b=1010,x=1011,S=1012,C=1013,w=1014,T=1015,E=1016,D=1017,O=1018,ee=1020,k=35902,A=35899,te=1021,j=1022,M=1023,N=1026,ne=1027,re=1028,ie=1029,ae=1030,oe=1031,se=1033,ce=33776,le=33777,P=33778,ue=33779,de=35840,fe=35841,pe=35842,me=35843,he=36196,ge=37492,_e=37496,ve=37488,ye=37489,be=37490,xe=37491,Se=37808,Ce=37809,we=37810,Te=37811,Ee=37812,De=37813,Oe=37814,ke=37815,Ae=37816,je=37817,Me=37818,Ne=37819,Pe=37820,F=37821,Fe=36492,Ie=36494,Le=36495,I=36283,Re=36284,ze=36285,Be=36286,Ve=2200,He=2201,Ue=2202,We=2300,Ge=2301,Ke=2302,qe=2303,Je=2400,Ye=2401,Xe=2402,Ze=2500,Qe=2501,$e=3200,et=`srgb`,tt=`srgb-linear`,nt=`linear`,rt=`srgb`,it=7680,at=35044,ot=35048,st=2e3;function ct(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function lt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ut(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function dt(){let e=ut(`canvas`);return e.style.display=`block`,e}var ft={};function pt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function mt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=mt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function ht(...e){e=mt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function gt(...e){let t=e.join(` `);t in ft||(ft[t]=!0,L(...e))}function _t(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var vt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},yt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},bt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),xt=1234567,St=Math.PI/180,Ct=180/Math.PI;function wt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(bt[e&255]+bt[e>>8&255]+bt[e>>16&255]+bt[e>>24&255]+`-`+bt[t&255]+bt[t>>8&255]+`-`+bt[t>>16&15|64]+bt[t>>24&255]+`-`+bt[n&63|128]+bt[n>>8&255]+`-`+bt[n>>16&255]+bt[n>>24&255]+bt[r&255]+bt[r>>8&255]+bt[r>>16&255]+bt[r>>24&255]).toLowerCase()}function Tt(e,t,n){return Math.max(t,Math.min(n,e))}function Et(e,t){return(e%t+t)%t}function Dt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Ot(e,t,n){return e===t?0:(n-e)/(t-e)}function kt(e,t,n){return(1-n)*e+n*t}function At(e,t,n,r){return kt(e,t,1-Math.exp(-n*r))}function jt(e,t=1){return t-Math.abs(Et(e,t*2)-t)}function Mt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Nt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Pt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Ft(e,t){return e+Math.random()*(t-e)}function It(e){return e*(.5-Math.random())}function Lt(e){e!==void 0&&(xt=e);let t=xt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rt(e){return e*St}function zt(e){return e*Ct}function Bt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Vt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Ht(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Ut(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Wt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gt(e,t){if(t.constructor===Float32Array)return e;let n=Wt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Kt(e,t){if(t.constructor===Float32Array)return e;let n=Wt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var qt={DEG2RAD:St,RAD2DEG:Ct,generateUUID:wt,clamp:Tt,euclideanModulo:Et,mapLinear:Dt,inverseLerp:Ot,lerp:kt,damp:At,pingpong:jt,smoothstep:Mt,smootherstep:Nt,randInt:Pt,randFloat:Ft,randFloatSpread:It,seededRandom:Lt,degToRad:Rt,radToDeg:zt,isPowerOfTwo:Bt,ceilPowerOfTwo:Vt,floorPowerOfTwo:Ht,setQuaternionFromProperEuler:Ut,normalize:Kt,denormalize:Gt};o=Symbol.iterator;var R=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[o](){yield this.x,yield this.y}};e=R,e.prototype.isVector2=!0;var Jt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};s=Symbol.iterator;var z=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yt.copy(this).projectOnVector(e),this.sub(Yt)}reflect(e){return this.sub(Yt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[s](){yield this.x,yield this.y,yield this.z}};t=z,t.prototype.isVector3=!0;var Yt=new z,Xt=new Jt,Zt=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return gt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Qt.makeScale(e,t)),this}rotate(e){return gt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Qt.makeRotation(-e)),this}translate(e,t){return gt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Qt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};n=Zt,n.prototype.isMatrix3=!0;var Qt=new Zt,$t=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),en=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tn(){let e={enabled:!0,workingColorSpace:tt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=rn(e.r),e.g=rn(e.g),e.b=rn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=an(e.r),e.g=an(e.g),e.b=an(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?nt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[tt]:{primaries:t,whitePoint:r,transfer:nt,toXYZ:$t,fromXYZ:en,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:et},outputColorSpaceConfig:{drawingBufferColorSpace:et}},[et]:{primaries:t,whitePoint:r,transfer:rt,toXYZ:$t,fromXYZ:en,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:et}}}),e}var nn=tn();function rn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function an(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var on,sn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{on===void 0&&(on=ut(`canvas`)),on.width=e.width,on.height=e.height;let t=on.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=on}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ut(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=rn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(rn(t[e]/255)*255):t[e]=rn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},cn=0,ln=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cn++}),this.uuid=wt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(un(r[t].image)):e.push(un(r[t]))}else e=un(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function un(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?sn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var dn=0,fn=new z,pn=class e extends yt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=d,i=d,a=g,o=v,s=M,c=y,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dn++}),this.uuid=wt(),this.name=``,this.source=new ln(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fn).x}get height(){return this.source.getSize(fn).y}get depth(){return this.source.getSize(fn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case u:e.x-=Math.floor(e.x);break;case d:e.x=e.x<0?0:1;break;case f:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case u:e.y-=Math.floor(e.y);break;case d:e.y=e.y<0?0:1;break;case f:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null,pn.DEFAULT_MAPPING=300,pn.DEFAULT_ANISOTROPY=1,c=Symbol.iterator;var mn=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[c](){yield this.x,yield this.y,yield this.z,yield this.w}};r=mn,r.prototype.isVector4=!0;var hn=class extends yt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:g,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mn(0,0,e,t),this.scissorTest=!1,this.viewport=new mn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new pn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:g,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ln(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},gn=class extends hn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_n=class extends pn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=p,this.minFilter=p,this.wrapR=d,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},vn=class extends pn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=p,this.minFilter=p,this.wrapR=d,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},B=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/yn.setFromMatrixColumn(e,0).length(),i=1/yn.setFromMatrixColumn(e,1).length(),a=1/yn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xn,e,Sn)}lookAt(e,t,n){let r=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Cn.crossVectors(n,Tn),Cn.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Cn.crossVectors(n,Tn)),Cn.normalize(),wn.crossVectors(Tn,Cn),r[0]=Cn.x,r[4]=wn.x,r[8]=Tn.x,r[1]=Cn.y,r[5]=wn.y,r[9]=Tn.y,r[2]=Cn.z,r[6]=wn.z,r[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*ee+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*N,i[12]=a*w+o*O+s*te+c*ne,i[1]=l*x+u*T+d*ee+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*N,i[13]=l*w+u*O+d*te+f*ne,i[2]=p*x+m*T+h*ee+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*N,i[14]=p*w+m*O+h*te+g*ne,i[3]=_*x+v*T+y*ee+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*N,i[15]=_*w+v*O+y*te+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=yn.set(r[0],r[1],r[2]).length(),o=yn.set(r[4],r[5],r[6]).length(),s=yn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),bn.copy(this);let c=1/a,l=1/o,u=1/s;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=l,bn.elements[5]*=l,bn.elements[6]*=l,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,t.setFromRotationMatrix(bn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=st,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=st,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};i=B,i.prototype.isMatrix4=!0;var yn=new z,bn=new B,xn=new z(0,0,0),Sn=new z(1,1,1),Cn=new z,wn=new z,Tn=new z,En=new B,Dn=new Jt,On=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Tt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Tt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return En.makeRotationFromQuaternion(e),this.setFromRotationMatrix(En,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dn.setFromEuler(this),this.setFromQuaternion(Dn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER=`XYZ`;var kn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},An=0,jn=new z,Mn=new Jt,Nn=new B,Pn=new z,Fn=new z,In=new z,Ln=new Jt,Rn=new z(1,0,0),zn=new z(0,1,0),Bn=new z(0,0,1),Vn={type:`added`},Hn={type:`removed`},Un={type:`childadded`,child:null},Wn={type:`childremoved`,child:null},Gn=class e extends yt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:An++}),this.uuid=wt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new On,r=new Jt,i=new z(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new B},normalMatrix:{value:new Zt}}),this.matrix=new B,this.matrixWorld=new B,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mn.setFromAxisAngle(e,t),this.quaternion.multiply(Mn),this}rotateOnWorldAxis(e,t){return Mn.setFromAxisAngle(e,t),this.quaternion.premultiply(Mn),this}rotateX(e){return this.rotateOnAxis(Rn,e)}rotateY(e){return this.rotateOnAxis(zn,e)}rotateZ(e){return this.rotateOnAxis(Bn,e)}translateOnAxis(e,t){return jn.copy(e).applyQuaternion(this.quaternion),this.position.add(jn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rn,e)}translateY(e){return this.translateOnAxis(zn,e)}translateZ(e){return this.translateOnAxis(Bn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pn.copy(e):Pn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Fn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Fn,Pn,this.up):Nn.lookAt(Pn,Fn,this.up),this.quaternion.setFromRotationMatrix(Nn),r&&(Nn.extractRotation(r.matrixWorld),Mn.setFromRotationMatrix(Nn),this.quaternion.premultiply(Mn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(ht(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vn),Un.child=e,this.dispatchEvent(Un),Un.child=null):ht(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hn),Wn.child=e,this.dispatchEvent(Wn),Wn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vn),Un.child=e,this.dispatchEvent(Un),Un.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fn,e,In),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fn,Ln,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Gn.DEFAULT_UP=new z(0,1,0),Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=class extends Gn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},qn={type:`move`},Jn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Yn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Xn={h:0,s:0,l:0},Zn={h:0,s:0,l:0};function Qn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nn.workingColorSpace){return this.r=e,this.g=t,this.b=n,nn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nn.workingColorSpace){if(e=Et(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Qn(i,r,e+1/3),this.g=Qn(i,r,e),this.b=Qn(i,r,e-1/3)}return nn.colorSpaceToWorking(this,r),this}setStyle(e,t=et){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=et){let n=Yn[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rn(e.r),this.g=rn(e.g),this.b=rn(e.b),this}copyLinearToSRGB(e){return this.r=an(e.r),this.g=an(e.g),this.b=an(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=et){return nn.workingToColorSpace($n.copy(this),e),Math.round(Tt($n.r*255,0,255))*65536+Math.round(Tt($n.g*255,0,255))*256+Math.round(Tt($n.b*255,0,255))}getHexString(e=et){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nn.workingColorSpace){nn.workingToColorSpace($n.copy(this),t);let n=$n.r,r=$n.g,i=$n.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=nn.workingColorSpace){return nn.workingToColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=et){nn.workingToColorSpace($n.copy(this),e);let t=$n.r,n=$n.g,r=$n.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(Zn);let n=kt(Xn.h,Zn.h,t),r=kt(Xn.s,Zn.s,t),i=kt(Xn.l,Zn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new V;V.NAMES=Yn;var er=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new V(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},tr=class extends Gn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},nr=new z,rr=new z,ir=new z,ar=new z,or=new z,sr=new z,cr=new z,lr=new z,ur=new z,dr=new z,fr=new mn,pr=new mn,mr=new mn,hr=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),nr.subVectors(e,t),r.cross(nr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){nr.subVectors(r,t),rr.subVectors(n,t),ir.subVectors(e,t);let a=nr.dot(nr),o=nr.dot(rr),s=nr.dot(ir),c=rr.dot(rr),l=rr.dot(ir),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ar)!==null&&ar.x>=0&&ar.y>=0&&ar.x+ar.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ar)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ar.x),s.addScaledVector(a,ar.y),s.addScaledVector(o,ar.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return fr.setScalar(0),pr.setScalar(0),mr.setScalar(0),fr.fromBufferAttribute(e,t),pr.fromBufferAttribute(e,n),mr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(fr,i.x),a.addScaledVector(pr,i.y),a.addScaledVector(mr,i.z),a}static isFrontFacing(e,t,n,r){return nr.subVectors(n,t),rr.subVectors(e,t),nr.cross(rr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return nr.subVectors(this.c,this.b),rr.subVectors(this.a,this.b),nr.cross(rr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;or.subVectors(r,n),sr.subVectors(i,n),lr.subVectors(e,n);let s=or.dot(lr),c=sr.dot(lr);if(s<=0&&c<=0)return t.copy(n);ur.subVectors(e,r);let l=or.dot(ur),u=sr.dot(ur);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(or,a);dr.subVectors(e,i);let f=or.dot(dr),p=sr.dot(dr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(sr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return cr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(cr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(or,a).addScaledVector(sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gr=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,vr):vr.fromBufferAttribute(r,t),vr.applyMatrix4(e.matrixWorld),this.expandByPoint(vr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),yr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),yr.copy(e.boundingBox)),yr.applyMatrix4(e.matrixWorld),this.union(yr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vr),vr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),Dr.subVectors(this.max,Er),br.subVectors(e.a,Er),xr.subVectors(e.b,Er),Sr.subVectors(e.c,Er),Cr.subVectors(xr,br),wr.subVectors(Sr,xr),Tr.subVectors(br,Sr);let t=[0,-Cr.z,Cr.y,0,-wr.z,wr.y,0,-Tr.z,Tr.y,Cr.z,0,-Cr.x,wr.z,0,-wr.x,Tr.z,0,-Tr.x,-Cr.y,Cr.x,0,-wr.y,wr.x,0,-Tr.y,Tr.x,0];return!Ar(t,br,xr,Sr,Dr)||(t=[1,0,0,0,1,0,0,0,1],!Ar(t,br,xr,Sr,Dr))?!1:(Or.crossVectors(Cr,wr),t=[Or.x,Or.y,Or.z],Ar(t,br,xr,Sr,Dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(_r[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_r[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_r[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_r[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_r[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_r[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_r[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_r[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_r)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_r=[new z,new z,new z,new z,new z,new z,new z,new z],vr=new z,yr=new gr,br=new z,xr=new z,Sr=new z,Cr=new z,wr=new z,Tr=new z,Er=new z,Dr=new z,Or=new z,kr=new z;function Ar(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){kr.fromArray(e,a);let o=i.x*Math.abs(kr.x)+i.y*Math.abs(kr.y)+i.z*Math.abs(kr.z),s=t.dot(kr),c=n.dot(kr),l=r.dot(kr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var jr=new z,Mr=new R,Nr=0,Pr=class extends yt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=at,this.updateRanges=[],this.gpuType=T,this.version=0,this._normalizationScale=e===void 0?void 0:Wt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix3(e),this.setXY(t,Mr.x,Mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix3(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix4(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyNormalMatrix(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.transformDirection(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Gt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Kt(e,this.array):Math.round(e*t)}},Fr=class extends Pr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ir=class extends Pr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Lr=class extends Pr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Rr=new gr,zr=new z,Br=new z,Vr=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Rr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zr.subVectors(e,this.center);let t=zr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(zr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Br.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zr.copy(e.center).add(Br)),this.expandByPoint(zr.copy(e.center).sub(Br))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hr=0,Ur=new B,Wr=new Gn,Gr=new z,Kr=new gr,qr=new gr,Jr=new z,Yr=class e extends yt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hr++}),this.uuid=wt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ct(e)?Ir:Fr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Zt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ur.makeRotationFromQuaternion(e),this.applyMatrix4(Ur),this}rotateX(e){return Ur.makeRotationX(e),this.applyMatrix4(Ur),this}rotateY(e){return Ur.makeRotationY(e),this.applyMatrix4(Ur),this}rotateZ(e){return Ur.makeRotationZ(e),this.applyMatrix4(Ur),this}translate(e,t,n){return Ur.makeTranslation(e,t,n),this.applyMatrix4(Ur),this}scale(e,t,n){return Ur.makeScale(e,t,n),this.applyMatrix4(Ur),this}lookAt(e){return Wr.lookAt(e),Wr.updateMatrix(),this.applyMatrix4(Wr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Lr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)ht(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Kr.setFromBufferAttribute(n),this.morphTargetsRelative?(Jr.addVectors(this.boundingBox.min,Kr.min),this.boundingBox.expandByPoint(Jr),Jr.addVectors(this.boundingBox.max,Kr.max),this.boundingBox.expandByPoint(Jr)):(this.boundingBox.expandByPoint(Kr.min),this.boundingBox.expandByPoint(Kr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)ht(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(Kr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];qr.setFromBufferAttribute(n),this.morphTargetsRelative?(Jr.addVectors(Kr.min,qr.min),Kr.expandByPoint(Jr),Jr.addVectors(Kr.max,qr.max),Kr.expandByPoint(Jr)):(Kr.expandByPoint(qr.min),Kr.expandByPoint(qr.max))}Kr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Jr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Jr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Jr.fromBufferAttribute(a,t),o&&(Gr.fromBufferAttribute(e,t),Jr.add(Gr)),r=Math.max(r,n.distanceToSquared(Jr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ht(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Pr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Pr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jr.fromBufferAttribute(e,t),Jr.normalize(),e.setXYZ(t,Jr.x,Jr.y,Jr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Pr(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Xr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=at,this.updateRanges=[],this.version=0,this.uuid=wt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=wt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Qr=new z,$r=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Wt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qr.fromBufferAttribute(this,t),Qr.applyMatrix4(e),this.setXYZ(t,Qr.x,Qr.y,Qr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qr.fromBufferAttribute(this,t),Qr.applyNormalMatrix(e),this.setXYZ(t,Qr.x,Qr.y,Qr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qr.fromBufferAttribute(this,t),Qr.transformDirection(e),this.setXYZ(t,Qr.x,Qr.y,Qr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){pt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Pr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){pt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Gt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Kt(e,this.data.array):Math.round(e*t)}},ei=new z,ti=new z,ni=new Zt,ri=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ei.subVectors(n,t).cross(ti.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ei),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ni.getNormalMatrix(e),r=this.coplanarPoint(ei).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ii=0,ai=class extends yt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ii++}),this.uuid=wt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=it,this.stencilZFail=it,this.stencilZPass=it,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ri().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},oi=new z,si=new z,ci=new z,li=new z,ui=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){si.copy(e).add(t).multiplyScalar(.5),ci.copy(t).sub(e).normalize(),li.copy(this.origin).sub(si);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ci),o=li.dot(this.direction),s=-li.dot(ci),c=li.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(si).addScaledVector(ci,d),f}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),r=oi.dot(oi)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,te=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,te=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,te=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,te=g)),w===0)return null;let M=S/w,N=C/w,ne=1/w,re=T-M*D,ie=E-N*D,ae=O-M*k,oe=ee-N*k,se=A-M*j,ce=te-N*j,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=ne*(le*D+P*k+ue*j);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},di=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fi=new B,pi=new ui,mi=new Vr,hi=new z,gi=new z,_i=new z,vi=new z,yi=new z,bi=new z,xi=new z,Si=new z,H=class extends Gn{constructor(e=new Yr,t=new di){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){bi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(yi.fromBufferAttribute(s,e),a?bi.addScaledVector(yi,r):bi.addScaledVector(yi.sub(t),r))}t.add(bi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mi.copy(n.boundingSphere),mi.applyMatrix4(i),pi.copy(e.ray).recast(e.near),mi.containsPoint(pi.origin)===!1&&(pi.intersectSphere(mi,hi)===null||pi.origin.distanceToSquared(hi)>(e.far-e.near)**2)||(fi.copy(i).invert(),pi.copy(e.ray).applyMatrix4(fi),(n.boundingBox===null||pi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,pi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=wi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=wi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=wi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=wi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ci(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Si.copy(s),Si.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Si);return l<n.near||l>n.far?null:{distance:l,point:Si.clone(),object:e}}function wi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,gi),e.getVertexPosition(c,_i),e.getVertexPosition(l,vi);let u=Ci(e,t,n,r,gi,_i,vi,xi);if(u){let e=new z;hr.getBarycoord(xi,gi,_i,vi,e),i&&(u.uv=hr.getInterpolatedAttribute(i,s,c,l,e,new R)),a&&(u.uv1=hr.getInterpolatedAttribute(a,s,c,l,e,new R)),o&&(u.normal=hr.getInterpolatedAttribute(o,s,c,l,e,new z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new z,materialIndex:0};hr.getNormal(gi,_i,vi,t.normal),u.face=t,u.barycoord=e}return u}var Ti=new mn,Ei=new mn,Di=new mn,Oi=new mn,ki=new B,Ai=new z,ji=new Vr,Mi=new B,Ni=new ui,Pi=class extends H{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=l,this.bindMatrix=new B,this.bindMatrixInverse=new B,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gr),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ai),this.boundingBox.expandByPoint(Ai)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ai),this.boundingSphere.expandByPoint(Ai)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ji.copy(this.boundingSphere),ji.applyMatrix4(r),e.ray.intersectsSphere(ji)!==!1&&(Mi.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(Mi),(this.boundingBox===null||Ni.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Ni)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mn,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Ei.fromBufferAttribute(r.attributes.skinIndex,e),Di.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Ti.copy(t),t.set(0,0,0,0)):(Ti.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ti.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Di.getComponent(e);if(r!==0){let i=Ei.getComponent(e);ki.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Oi.copy(Ti).applyMatrix4(ki),r)}}return t.isVector4&&(t.w=Ti.w),t.applyMatrix4(this.bindMatrixInverse)}},Fi=class extends Gn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Ii=class extends pn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=p,l=p,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Li=new B,Ri=new B,zi=class e{constructor(e=[],t=[]){this.uuid=wt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new B)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new B;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Ri;Li.multiplyMatrices(i,t[r]),Li.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ii(t,e,e,M,T);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new Fi),this.bones.push(i),this.boneInverses.push(new B().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Bi=class extends Pr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vi=new B,Hi=new B,Ui=[],Wi=new gr,Gi=new B,Ki=new H,qi=new Vr,Ji=class extends H{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Gi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),Wi.copy(e.boundingBox).applyMatrix4(Vi),this.boundingBox.union(Wi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),qi.copy(e.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(qi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ki.geometry=this.geometry,Ki.material=this.material,Ki.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qi.copy(this.boundingSphere),qi.applyMatrix4(n),e.ray.intersectsSphere(qi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Vi),Hi.multiplyMatrices(n,Vi),Ki.matrixWorld=Hi,Ki.raycast(e,Ui);for(let e=0,n=Ui.length;e<n;e++){let n=Ui[e];n.instanceId=i,n.object=this,t.push(n)}Ui.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ii(new Float32Array(r*this.count),r,this.count,re,T));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yi=new Vr,Xi=new R(.5,.5),Zi=new z,Qi=class{constructor(e=new ri,t=new ri,n=new ri,r=new ri,i=new ri,a=new ri){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=st,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476+Xi.distanceTo(e.center),Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Zi.x=r.normal.x>0?e.max.x:e.min.x,Zi.y=r.normal.y>0?e.max.y:e.min.y,Zi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Zi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$i=new B,ea=class e{constructor(){this.coordinateSystem=st,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];$i.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Qi),n[e].setFromProjectionMatrix($i,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Qi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ta=class extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},na=new z,ra=new z,ia=new B,aa=new ui,oa=new Vr,sa=new z,ca=new z,la=class extends Gn{constructor(e=new Yr,t=new ta){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)na.fromBufferAttribute(t,e-1),ra.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=na.distanceTo(ra);e.setAttribute(`lineDistance`,new Lr(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),oa.radius+=i,e.ray.intersectsSphere(oa)===!1)return;ia.copy(r).invert(),aa.copy(e.ray).applyMatrix4(ia);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ua(this,e,aa,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ua(this,e,aa,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ua(this,e,aa,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ua(this,e,aa,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ua(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(na.fromBufferAttribute(s,i),ra.fromBufferAttribute(s,a),n.distanceSqToSegment(na,ra,sa,ca)>r)return;sa.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(sa);if(!(c<t.near||c>t.far))return{distance:c,point:ca.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var da=new z,fa=new z,pa=class extends la{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)da.fromBufferAttribute(t,e),fa.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+da.distanceTo(fa);e.setAttribute(`lineDistance`,new Lr(n,1))}else L(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ma=class extends la{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ha=class extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ga=new B,_a=new ui,va=new Vr,ya=new z,ba=class extends Gn{constructor(e=new Yr,t=new ha){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),va.radius+=i,e.ray.intersectsSphere(va)===!1)return;ga.copy(r).invert(),_a.copy(e.ray).applyMatrix4(ga);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ya.fromBufferAttribute(l,n),xa(ya,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ya.fromBufferAttribute(l,a),xa(ya,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function xa(e,t,n,r,i,a,o){let s=_a.distanceSqToPoint(e);if(s<n){let n=new z;_a.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Sa=class extends pn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ca=class extends pn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wa=class extends pn{constructor(e,t,n=w,r,i,a,o=p,s=p,c,l=N,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ln(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ta=class extends wa{constructor(e,t=w,n=301,r,i,a=p,o=p,s,c=N){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ea=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Da=class e extends Yr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Lr(c,3)),this.setAttribute(`normal`,new Lr(l,3)),this.setAttribute(`uv`,new Lr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Oa=class e extends Yr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new z,l=new R;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Lr(a,3)),this.setAttribute(`normal`,new Lr(o,3)),this.setAttribute(`uv`,new Lr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ka=class e extends Yr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Lr(u,3)),this.setAttribute(`normal`,new Lr(d,3)),this.setAttribute(`uv`,new Lr(f,2));function _(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Aa=class e extends ka{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ja=new z,Ma=new z,Na=new z,Pa=new hr,Fa=class extends Yr{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(St*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=Pa;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),Pa.getNormal(Na),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=Pa[c[e]],o=Pa[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(Na.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:Na.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;ja.fromBufferAttribute(a,t),Ma.fromBufferAttribute(a,n),d.push(ja.x,ja.y,ja.z),d.push(Ma.x,Ma.y,Ma.z)}this.setAttribute(`position`,new Lr(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ia=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new R:new z);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],i=[],a=[],o=new z,s=new B;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new z)}i[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Tt(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Tt(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function La(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Ra(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Ga(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ba(a,o,n,s,c,l,0),o}function Ra(e,t,n,r,i){let a;if(i===go(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=po(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=po(i/r|0,e[i],e[i+1],a);return a&&io(a,a.next)&&(mo(a),a=a.next),a}function za(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(io(n,n.next)||ro(n.prev,n,n.next)===0)){if(mo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ba(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Xa(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ha(e,r,i,a):Va(e))t.push(c.i,e.i,l.i),mo(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Ua(za(e),t),Ba(e,t,n,r,i,a,2)):o===2&&Wa(e,t,n,r,i,a):Ba(za(e),t,n,r,i,a,1);break}}}function Va(e){let t=e.prev,n=e,r=e.next;if(ro(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&to(i,s,a,c,o,l,m.x,m.y)&&ro(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ha(e,t,n,r){let i=e.prev,a=e,o=e.next;if(ro(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Qa(p,m,t,n,r),v=Qa(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&to(s,u,c,d,l,f,y.x,y.y)&&ro(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&to(s,u,c,d,l,f,b.x,b.y)&&ro(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&to(s,u,c,d,l,f,y.x,y.y)&&ro(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&to(s,u,c,d,l,f,b.x,b.y)&&ro(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ua(e,t){let n=e;do{let r=n.prev,i=n.next.next;!io(r,i)&&ao(r,n,n.next,i)&&lo(r,i)&&lo(i,r)&&(t.push(r.i,n.i,i.i),mo(n),mo(n.next),n=e=i),n=n.next}while(n!==e);return za(n)}function Wa(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&no(o,e)){let s=fo(o,e);o=za(o,o.next),s=za(s,s.next),Ba(o,t,n,r,i,a,0),Ba(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Ga(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Ra(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push($a(o))}i.sort(Ka);for(let e=0;e<i.length;e++)n=qa(i[e],n);return n}function Ka(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function qa(e,t){let n=Ja(e,t);if(!n)return t;let r=fo(n,e);return za(r,r.next),za(n,n.next)}function Ja(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(io(e,n))return n;do{if(io(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&eo(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);lo(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ya(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ya(e,t){return ro(e.prev,e,t.prev)<0&&ro(t.next,e,e.next)<0}function Xa(e,t,n,r){let i=e;do i.z===0&&(i.z=Qa(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Za(i)}function Za(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Qa(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function $a(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function eo(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function to(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&eo(e,t,n,r,i,a,o,s)}function no(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!co(e,t)&&(lo(e,t)&&lo(t,e)&&uo(e,t)&&(ro(e.prev,e,t.prev)||ro(e,t.prev,t))||io(e,t)&&ro(e.prev,e,e.next)>0&&ro(t.prev,t,t.next)>0)}function ro(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function io(e,t){return e.x===t.x&&e.y===t.y}function ao(e,t,n,r){let i=so(ro(e,t,n)),a=so(ro(e,t,r)),o=so(ro(n,r,e)),s=so(ro(n,r,t));return!!(i!==a&&o!==s||i===0&&oo(e,n,t)||a===0&&oo(e,r,t)||o===0&&oo(n,e,r)||s===0&&oo(n,t,r))}function oo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function so(e){return e>0?1:e<0?-1:0}function co(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ao(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function lo(e,t){return ro(e.prev,e,e.next)<0?ro(e,t,e.next)>=0&&ro(e,e.prev,t)>=0:ro(e,t,e.prev)<0||ro(e,e.next,t)<0}function uo(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function fo(e,t){let n=ho(e.i,e.x,e.y),r=ho(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function po(e,t,n,r){let i=ho(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function mo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ho(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function go(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var _o=class{static triangulate(e,t,n=2){return La(e,t,n)}},vo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];yo(e),bo(n,e);let a=e.length;t.forEach(yo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,bo(n,t[e]);let o=_o.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function yo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function bo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var xo=class e extends Yr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Lr(p,3)),this.setAttribute(`normal`,new Lr(m,3)),this.setAttribute(`uv`,new Lr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},So=class e extends Yr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new z,p=new R;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Lr(s,3)),this.setAttribute(`normal`,new Lr(c,3)),this.setAttribute(`uv`,new Lr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Co=class e extends Yr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Lr(p,3)),this.setAttribute(`normal`,new Lr(m,3)),this.setAttribute(`uv`,new Lr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},wo=class e extends Yr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Lr(c,3)),this.setAttribute(`normal`,new Lr(l,3)),this.setAttribute(`uv`,new Lr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function To(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Do(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Do(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Eo(e){let t={};for(let n=0;n<e.length;n++){let r=To(e[n]);for(let e in r)t[e]=r[e]}return t}function Do(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Oo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ko(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:nn.workingColorSpace}var Ao={clone:To,merge:Eo},jo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,No=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jo,this.fragmentShader=Mo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=To(e.uniforms),this.uniformsGroups=Oo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new mn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Zt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new B().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Po=class extends No{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Fo=class extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new V(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Io=class extends Fo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new R(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new V(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new V(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new V(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return gt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){gt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Lo=class extends ai{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new V(0xffffff),this.specular=new V(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ro=class extends ai{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zo=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=$e,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bo=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ho(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Uo(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function Wo(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function Go(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}function Ko(e,t,n,r,i=30){let a=e.clone();a.name=t;let o=[];for(let e=0;e<a.tracks.length;++e){let t=a.tracks[e],s=t.getValueSize(),c=[],l=[];for(let e=0;e<t.times.length;++e){let a=t.times[e]*i;if(!(a<n||a>=r)){c.push(t.times[e]);for(let n=0;n<s;++n)l.push(t.values[e*s+n])}}c.length!==0&&(t.times=Vo(c,t.times.constructor),t.values=Vo(l,t.values.constructor),o.push(t))}a.tracks=o;let s=1/0;for(let e=0;e<a.tracks.length;++e)s>a.tracks[e].times[0]&&(s=a.tracks[e].times[0]);for(let e=0;e<a.tracks.length;++e)a.tracks[e].shift(-1*s);return a.resetDuration(),a}function qo(e,t=0,n=e,r=30){r<=0&&(r=30);let i=n.tracks.length,a=t/r;for(let t=0;t<i;++t){let r=n.tracks[t],i=r.ValueTypeName;if(i===`bool`||i===`string`)continue;let o=e.tracks.find(function(e){return e.name===r.name&&e.ValueTypeName===i});if(o===void 0)continue;let s=0,c=r.getValueSize();r.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(s=c/3);let l=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(l=u/3);let d=r.times.length-1,f;if(a<=r.times[0]){let e=s,t=c-s;f=r.values.slice(e,t)}else if(a>=r.times[d]){let e=d*c+s,t=e+c-s;f=r.values.slice(e,t)}else{let e=r.createInterpolant();e.evaluate(a),f=e.resultBuffer.slice()}i===`quaternion`&&new Jt().fromArray(f).normalize().conjugate().toArray(f);let p=o.times.length;for(let e=0;e<p;++e){let t=e*u+l;if(i===`quaternion`)Jt.multiplyQuaternionsFlat(o.values,t,f,0,o.values,t);else{let e=u-l*2;for(let n=0;n<e;++n)o.values[t+n]-=f[n]}}}return e.blendMode=Qe,e}var Jo=class{static convertArray(e,t){return Vo(e,t)}static isTypedArray(e){return lt(e)}static hasTangents(e){return Ho(e)}static getKeyframeOrder(e){return Uo(e)}static sortedArray(e,t,n){return Wo(e,t,n)}static flattenJSON(e,t,n,r){Go(e,t,n,r)}static subclip(e,t,n,r,i=30){return Ko(e,t,n,r,i)}static makeClipAdditive(e,t=0,n=e,r=30){return qo(e,t,n,r)}},Yo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Xo=class extends Yo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Je,endingEnd:Je}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ye:i=e,o=2*t-n;break;case Xe:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ye:a=e,s=2*n-t;break;case Xe:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Zo=class extends Yo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Qo=class extends Yo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},$o=class extends Yo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ns(n,t,g,y,r);i[p]=es(x,o,_,b,m)}return i}};function es(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ts(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ns(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=es(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ts(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var rs=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Vo(t,this.TimeBufferType),this.values=Vo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vo(e.times,Array),values:Vo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ho(e.settings)&&(n.settings={inTangents:Vo(e.settings.inTangents,Array),outTangents:Vo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $o(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case We:t=this.InterpolantFactoryMethodDiscrete;break;case Ge:t=this.InterpolantFactoryMethodLinear;break;case Ke:t=this.InterpolantFactoryMethodSmooth;break;case qe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return We;case this.InterpolantFactoryMethodLinear:return Ge;case this.InterpolantFactoryMethodSmooth:return Ke;case this.InterpolantFactoryMethodBezier:return qe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ho(this.settings)&&(is(this.settings.inTangents,e),is(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ho(this.settings)&&(as(this.settings.inTangents,e),as(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(ht(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){ht(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){ht(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&lt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){ht(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ke,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ho(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function is(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function as(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}rs.prototype.ValueTypeName=``,rs.prototype.TimeBufferType=Float32Array,rs.prototype.ValueBufferType=Float32Array,rs.prototype.DefaultInterpolation=Ge;var os=class extends rs{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName=`bool`,os.prototype.ValueBufferType=Array,os.prototype.DefaultInterpolation=We,os.prototype.InterpolantFactoryMethodLinear=void 0,os.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends rs{constructor(e,t,n,r){super(e,t,n,r)}};ss.prototype.ValueTypeName=`color`;var cs=class extends rs{constructor(e,t,n,r){super(e,t,n,r)}};cs.prototype.ValueTypeName=`number`;var ls=class extends Yo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Jt.slerpFlat(i,0,a,c-o,a,c,s);return i}},us=class extends rs{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ls(this.times,this.values,this.getValueSize(),e)}};us.prototype.ValueTypeName=`quaternion`,us.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends rs{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName=`string`,ds.prototype.ValueBufferType=Array,ds.prototype.DefaultInterpolation=We,ds.prototype.InterpolantFactoryMethodLinear=void 0,ds.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends rs{constructor(e,t,n,r){super(e,t,n,r)}};fs.prototype.ValueTypeName=`vector`;var ps=class{constructor(e=``,t=-1,n=[],r=Ze){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=wt(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(hs(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(rs.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Uo(o);o=Wo(o,1,c),s=Wo(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new cs(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ms(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return cs;case`vector`:case`vector2`:case`vector3`:case`vector4`:return fs;case`color`:return ss;case`quaternion`:return us;case`bool`:case`boolean`:return os;case`string`:return ds}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function hs(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=ms(e.type);if(e.times===void 0){let t=[],n=[];Go(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Ho(e.settings)&&(n.settings={inTangents:Vo(e.settings.inTangents,Float32Array),outTangents:Vo(e.settings.outTangents,Float32Array)}),n}var gs={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(_s(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!_s(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function _s(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var vs=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ys=class{constructor(e){this.manager=e===void 0?vs:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ys.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var bs={},xs=class extends Error{constructor(e,t){super(e),this.response=t}},Ss=class extends ys{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=gs.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(bs[e]!==void 0){bs[e].push({onLoad:t,onProgress:n,onError:r});return}bs[e]=[],bs[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&L(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=bs[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new xs(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{gs.add(`file:${e}`,t);let n=bs[e];delete bs[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=bs[e];if(n===void 0)throw this.manager.itemError(e),t;delete bs[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Cs=new WeakMap,ws=class extends ys{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=gs.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Cs.get(a);e===void 0&&(e=[],Cs.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ut(`img`);function s(){l(),t&&t(this);let n=Cs.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Cs.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),gs.remove(`image:${e}`);let n=Cs.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Cs.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),gs.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Ts=class extends ys{constructor(e){super(e)}load(e,t,n,r){let i=new pn,a=new ws(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Es=class extends Gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new V(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ds=class extends Es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new V(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Os=new B,ks=new z,As=new z,js=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=y,this.map=null,this.mapPass=null,this.matrix=new B,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new mn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ks.setFromMatrixPosition(e.matrixWorld),t.position.copy(ks),As.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(As),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Os.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Os,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Os)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ms=new z,Ns=new Jt,Ps=new z,Fs=class extends Gn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new B,this.projectionMatrix=new B,this.projectionMatrixInverse=new B,this.coordinateSystem=st,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ms,Ns,Ps),Ps.x===1&&Ps.y===1&&Ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ms,Ns,Ps.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ms,Ns,Ps),Ps.x===1&&Ps.y===1&&Ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ms,Ns,Ps.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Is=new z,Ls=new R,Rs=new R,zs=class extends Fs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ct*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(St*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ct*2*Math.atan(Math.tan(St*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Is.x,Is.y).multiplyScalar(-e/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Is.x,Is.y).multiplyScalar(-e/Is.z)}getViewSize(e,t){return this.getViewBounds(e,Ls,Rs),t.subVectors(Rs,Ls)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(St*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bs=class extends js{constructor(){super(new zs(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ct*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Vs=class extends Es{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.target=new Gn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Bs}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Hs=class extends js{constructor(){super(new zs(90,1,.5,500)),this.isPointLightShadow=!0}},Us=class extends Es{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Hs}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ws=class extends Fs{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gs=class extends js{constructor(){super(new Ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ks=class extends Es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.target=new Gn,this.shadow=new Gs}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},qs=class extends Es{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},Js=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ys=new WeakMap,Xs=class extends ys{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&L(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&L(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=gs.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{Ys.has(a)===!0?(r&&r(Ys.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return gs.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Ys.set(s,t),gs.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});gs.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Zs=-90,Qs=1,$s=class extends Gn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new zs(Zs,Qs,e,t);r.layers=this.layers,this.add(r);let i=new zs(Zs,Qs,e,t);i.layers=this.layers,this.add(i);let a=new zs(Zs,Qs,e,t);a.layers=this.layers,this.add(a);let o=new zs(Zs,Qs,e,t);o.layers=this.layers,this.add(o);let s=new zs(Zs,Qs,e,t);s.layers=this.layers,this.add(s);let c=new zs(Zs,Qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ec=class extends zs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},tc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=nc.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function nc(){this._document.hidden===!1&&this.reset()}var rc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){Jt.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;Jt.multiplyQuaternionsFlat(e,a,e,t,e,n),Jt.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},ic=`\\[\\]\\.:\\/`,ac=RegExp(`[\\[\\]\\.:\\/]`,`g`),oc=`[^\\[\\]\\.:\\/]`,sc=`[^`+ic.replace(`\\.`,``)+`]`,cc=`((?:WC+[\\/:])*)`.replace(`WC`,oc),lc=`(WCOD+)?`.replace(`WCOD`,sc),uc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,oc),dc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,oc),fc=RegExp(`^`+cc+lc+uc+dc+`$`),pc=[`material`,`materials`,`bones`,`map`],mc=class{constructor(e,t,n){let r=n||hc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ac,``)}static parseTrackName(e){let t=fc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);pc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){ht(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){ht(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){ht(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){ht(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){ht(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){ht(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){ht(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){ht(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){ht(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){ht(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hc.Composite=mc,hc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},hc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},hc.prototype.GetterByBindingType=[hc.prototype._getValue_direct,hc.prototype._getValue_array,hc.prototype._getValue_arrayElement,hc.prototype._getValue_toArray],hc.prototype.SetterByBindingTypeAndVersioning=[[hc.prototype._setValue_direct,hc.prototype._setValue_direct_setNeedsUpdate,hc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hc.prototype._setValue_array,hc.prototype._setValue_array_setNeedsUpdate,hc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hc.prototype._setValue_arrayElement,hc.prototype._setValue_arrayElement_setNeedsUpdate,hc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hc.prototype._setValue_fromArray,hc.prototype._setValue_fromArray_setNeedsUpdate,hc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gc=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:Je,endingEnd:Je};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=He,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case Qe:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case Ze:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===Ue;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=Ye,r.endingEnd=Ye):(r.endingStart=e?this.zeroSlopeAtStart?Ye:Je:Xe,r.endingEnd=t?this.zeroSlopeAtEnd?Ye:Je:Xe)}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},_c=new Float32Array(1),vc=class extends yt{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c[s];l===void 0&&(l={},c[s]=l);for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l[c];if(u!==void 0)++u.referenceCount,a[e]=u;else{if(u=a[e],u!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new rc(hc.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip[n];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,i[t]=a;else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a[i],s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],s.length===0&&delete a[i],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r[t];a===void 0&&(a={},r[t]=a),a[n]=e,e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a[r],s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),delete o[i],Object.keys(o).length===0&&delete a[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Zo(new Float32Array(2),new Float32Array(2),1,_c),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?ps.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip[o],c=null;if(n===void 0&&(n=a===null?Ze:a.blendMode),s!==void 0){let e=s.actionByRoot[i];if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new gc(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?ps.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip[a];return o===void 0?null:o.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r[n];if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e in n){let r=n[e].actionByRoot[t];r!==void 0&&(this._deactivateAction(r),this._removeInactiveAction(r))}let r=this._bindingsByRootAndName[t];if(r!==void 0)for(let e in r){let t=r[e];t.restoreOriginalState(),this._removeInactiveBinding(t)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};a=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},a.prototype.isMatrix2=!0;function yc(e,t,n,r){let i=bc(r);switch(n){case te:return e*t;case re:case ie:return e*t/i.components*i.byteLength;case ae:case oe:return e*t*2/i.components*i.byteLength;case j:return e*t*3/i.components*i.byteLength;case M:case se:return e*t*4/i.components*i.byteLength;case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:case me:return Math.max(e,16)*Math.max(t,8)/4;case de:case pe:return Math.max(e,8)*Math.max(t,8)/2;case he:case ge:case ve:case ye:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case _e:case be:case xe:case Se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ce:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case we:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case De:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Oe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ke:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ae:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case je:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Me:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ne:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Pe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case F:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Fe:case Ie:case Le:return Math.ceil(e/4)*Math.ceil(t/4)*16;case I:case Re:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ze:case Be:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function bc(e){switch(e){case y:case b:return{byteLength:1,components:1};case S:case x:case E:return{byteLength:2,components:1};case D:case O:return{byteLength:2,components:4};case w:case C:case T:return{byteLength:4,components:1};case k:case A:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function xc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Sc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Cc={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},U={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},wc={basic:{uniforms:Eo([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:Cc.meshbasic_vert,fragmentShader:Cc.meshbasic_frag},lambert:{uniforms:Eo([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:Cc.meshlambert_vert,fragmentShader:Cc.meshlambert_frag},phong:{uniforms:Eo([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Cc.meshphong_vert,fragmentShader:Cc.meshphong_frag},standard:{uniforms:Eo([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Cc.meshphysical_vert,fragmentShader:Cc.meshphysical_frag},toon:{uniforms:Eo([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new V(0)}}]),vertexShader:Cc.meshtoon_vert,fragmentShader:Cc.meshtoon_frag},matcap:{uniforms:Eo([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:Cc.meshmatcap_vert,fragmentShader:Cc.meshmatcap_frag},points:{uniforms:Eo([U.points,U.fog]),vertexShader:Cc.points_vert,fragmentShader:Cc.points_frag},dashed:{uniforms:Eo([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Cc.linedashed_vert,fragmentShader:Cc.linedashed_frag},depth:{uniforms:Eo([U.common,U.displacementmap]),vertexShader:Cc.depth_vert,fragmentShader:Cc.depth_frag},normal:{uniforms:Eo([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:Cc.meshnormal_vert,fragmentShader:Cc.meshnormal_frag},sprite:{uniforms:Eo([U.sprite,U.fog]),vertexShader:Cc.sprite_vert,fragmentShader:Cc.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Cc.background_vert,fragmentShader:Cc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Cc.backgroundCube_vert,fragmentShader:Cc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Cc.cube_vert,fragmentShader:Cc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Cc.equirect_vert,fragmentShader:Cc.equirect_frag},distance:{uniforms:Eo([U.common,U.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Cc.distance_vert,fragmentShader:Cc.distance_frag},shadow:{uniforms:Eo([U.lights,U.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:Cc.shadow_vert,fragmentShader:Cc.shadow_frag}};wc.physical={uniforms:Eo([wc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Cc.meshphysical_vert,fragmentShader:Cc.meshphysical_frag};var Tc={r:0,b:0,g:0},Ec=new B,Dc=new Zt;Dc.set(-1,0,0,0,1,0,0,0,1);function Oc(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new H(new Da(1,1,1),new No({name:`BackgroundCubeMaterial`,uniforms:To(wc.backgroundCube.uniforms),vertexShader:wc.backgroundCube.vertexShader,fragmentShader:wc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ec.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Dc),l.material.toneMapped=nn.getTransfer(i.colorSpace)!==rt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new H(new xo(2,2),new No({name:`BackgroundMaterial`,uniforms:To(wc.background.uniforms),vertexShader:wc.background.vertexShader,fragmentShader:wc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=nn.getTransfer(i.colorSpace)!==rt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Tc,ko(e)),n.buffers.color.setClear(Tc.r,Tc.g,Tc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function kc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Ac(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function jc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(L(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Mc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ri,s=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Nc=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Sa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Da(5,5,5),i=new No({name:`CubemapFromEquirect`,uniforms:To(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new H(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=g),new $s(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Pc=256,Fc=3,Ic=20,Lc=256,Rc=16,zc=3,Bc=new z,Vc=new V,Hc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $s(1,10,null),this._boxMesh=new H(new Da(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Bc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Vc));let h=new $s(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pc,Ht(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Pc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Uc(e,!1,!1),n=Math.log2(e)-Fc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Uc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Gc(),this._integrationMaterial=Kc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Rc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-zc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Lc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Uc(e,t,n){return new Nc(e,{minFilter:v,generateMipmaps:t,type:E,colorSpace:tt,depthBuffer:n})}function Wc(e,t,n){return new No({name:e,uniforms:t,vertexShader:Cc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Gc(){return Wc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lc}u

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
	`)}function Kc(){return Wc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rc}},`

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
	`)}function qc(){return Wc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ic}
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
	`)}function Jc(){return Wc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Yc(){return Wc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Nc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Hc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Hc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Zc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&gt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Qc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ir:Fr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function $c(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function el(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ht(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function tl(e,t,n){let r=new WeakMap,i=new mn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new _n(h,p,m,u);g.type=T,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new R(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function nl(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var rl={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function il(e,t,n,r,i,a){let o=new gn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Yr;u.setAttribute(`position`,new Lr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Lr([0,2,0,0,2,0],2));let d=new Po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new H(u,d),p=new Ws(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new gn(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}),c=new gn(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new wa(t,n),a===!0&&(l.format=ne,l.type=ee)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},nn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=rl[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var al=new pn,ol=new wa(1,1),sl=new Ta(1),cl=new _n,ll=new vn,ul=new Sa,dl=[],fl=[],pl=new Float32Array(16),ml=new Float32Array(9),hl=new Float32Array(4);function gl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=dl[i];if(a===void 0&&(a=new Float32Array(i),dl[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _l(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function vl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function yl(e,t){let n=fl[t];n===void 0&&(n=new Int32Array(t),fl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function bl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function xl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_l(n,t))return;e.uniform2fv(this.addr,t),vl(n,t)}}function Sl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_l(n,t))return;e.uniform3fv(this.addr,t),vl(n,t)}}function Cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_l(n,t))return;e.uniform4fv(this.addr,t),vl(n,t)}}function wl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_l(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),vl(n,t)}else{if(_l(n,r))return;hl.set(r),e.uniformMatrix2fv(this.addr,!1,hl),vl(n,r)}}function Tl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_l(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),vl(n,t)}else{if(_l(n,r))return;ml.set(r),e.uniformMatrix3fv(this.addr,!1,ml),vl(n,r)}}function El(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_l(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),vl(n,t)}else{if(_l(n,r))return;pl.set(r),e.uniformMatrix4fv(this.addr,!1,pl),vl(n,r)}}function Dl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ol(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_l(n,t))return;e.uniform2iv(this.addr,t),vl(n,t)}}function kl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_l(n,t))return;e.uniform3iv(this.addr,t),vl(n,t)}}function Al(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_l(n,t))return;e.uniform4iv(this.addr,t),vl(n,t)}}function jl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ml(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_l(n,t))return;e.uniform2uiv(this.addr,t),vl(n,t)}}function Nl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_l(n,t))return;e.uniform3uiv(this.addr,t),vl(n,t)}}function Pl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_l(n,t))return;e.uniform4uiv(this.addr,t),vl(n,t)}}function Fl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Il(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Fl(ol):al,n.setTexture2D(t||a,i)}function Ll(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ll,i)}function Rl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Fl(sl):ul,n.setTextureCube(t||a,i)}function zl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||cl,i)}function Bl(e){switch(e){case 5126:return bl;case 35664:return xl;case 35665:return Sl;case 35666:return Cl;case 35674:return wl;case 35675:return Tl;case 35676:return El;case 5124:case 35670:return Dl;case 35667:case 35671:return Ol;case 35668:case 35672:return kl;case 35669:case 35673:return Al;case 5125:return jl;case 36294:return Ml;case 36295:return Nl;case 36296:return Pl;case 35678:case 36198:case 36298:case 36306:case 35682:return Il;case 35679:case 36299:case 36307:return Ll;case 35680:case 36300:case 36308:case 36293:return Rl;case 36289:case 36303:case 36311:case 36292:return zl}}function Vl(e,t){e.uniform1fv(this.addr,t)}function Hl(e,t){let n=gl(t,this.size,2);e.uniform2fv(this.addr,n)}function Ul(e,t){let n=gl(t,this.size,3);e.uniform3fv(this.addr,n)}function Wl(e,t){let n=gl(t,this.size,4);e.uniform4fv(this.addr,n)}function Gl(e,t){let n=gl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Kl(e,t){let n=gl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ql(e,t){let n=gl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Jl(e,t){e.uniform1iv(this.addr,t)}function Yl(e,t){e.uniform2iv(this.addr,t)}function Xl(e,t){e.uniform3iv(this.addr,t)}function Zl(e,t){e.uniform4iv(this.addr,t)}function Ql(e,t){e.uniform1uiv(this.addr,t)}function $l(e,t){e.uniform2uiv(this.addr,t)}function eu(e,t){e.uniform3uiv(this.addr,t)}function tu(e,t){e.uniform4uiv(this.addr,t)}function nu(e,t,n){let r=this.cache,i=t.length,a=yl(n,i);_l(r,a)||(e.uniform1iv(this.addr,a),vl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Fl(ol):al;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ru(e,t,n){let r=this.cache,i=t.length,a=yl(n,i);_l(r,a)||(e.uniform1iv(this.addr,a),vl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ll,a[e])}function iu(e,t,n){let r=this.cache,i=t.length,a=yl(n,i);_l(r,a)||(e.uniform1iv(this.addr,a),vl(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Fl(sl):ul;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function au(e,t,n){let r=this.cache,i=t.length,a=yl(n,i);_l(r,a)||(e.uniform1iv(this.addr,a),vl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||cl,a[e])}function ou(e){switch(e){case 5126:return Vl;case 35664:return Hl;case 35665:return Ul;case 35666:return Wl;case 35674:return Gl;case 35675:return Kl;case 35676:return ql;case 5124:case 35670:return Jl;case 35667:case 35671:return Yl;case 35668:case 35672:return Xl;case 35669:case 35673:return Zl;case 5125:return Ql;case 36294:return $l;case 36295:return eu;case 36296:return tu;case 35678:case 36198:case 36298:case 36306:case 35682:return nu;case 35679:case 36299:case 36307:return ru;case 35680:case 36300:case 36308:case 36293:return iu;case 36289:case 36303:case 36311:case 36292:return au}}var su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bl(t.type)}},cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ou(t.type)}},lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},uu=/(\w+)(\])?(\[|\.)?/g;function du(e,t){e.seq.push(t),e.map[t.id]=t}function fu(e,t,n){let r=e.name,i=r.length;for(uu.lastIndex=0;;){let a=uu.exec(r),o=uu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){du(n,l===void 0?new su(s,e,t):new cu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new lu(s),du(n,e)),n=e}}}var pu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);fu(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function mu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var hu=37297,gu=0;function _u(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var vu=new Zt;function yu(e){nn._getMatrix(vu,nn.workingColorSpace,e);let t=`mat3( ${vu.elements.map(e=>e.toFixed(4))} )`;switch(nn.getTransfer(e)){case nt:return[t,`LinearTransferOETF`];case rt:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function bu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+_u(e.getShaderSource(t),r)}return i}function xu(e,t){let n=yu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Su={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Cu(e,t){let n=Su[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var wu=new z;function Tu(){return nn.getLuminanceCoefficients(wu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${wu.x.toFixed(4)}, ${wu.y.toFixed(4)}, ${wu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Eu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ku).join(`
`)}function Du(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ou(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ku(e){return e!==``}function Au(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ju(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nu(e){return e.replace(Mu,Pu)}function Pu(e,t){let n=Cc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Nu(n)}var Fu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iu(e){return e.replace(Fu,Lu)}function Lu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ru(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var zu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Bu(e){return zu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Vu={302:`ENVMAP_MODE_REFRACTION`};function Hu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Vu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Uu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Wu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Uu[e.combine]||`ENVMAP_BLENDING_NONE`}function Gu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Bu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Hu(n),d=Wu(n),f=Eu(n),p=Du(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ku).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ku).join(`
`),g.length>0&&(g+=`
`)):(h=[Ru(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ku).join(`
`),g=[Ru(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Cc.tonemapping_pars_fragment,n.toneMapping===0?``:Cu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Cc.colorspace_pars_fragment,xu(`linearToOutputTexel`,n.outputColorSpace),Tu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ku).join(`
`)),o=Nu(o),o=Au(o,n),o=ju(o,n),s=Nu(s),s=Au(s,n),s=ju(s,n),o=Iu(o),s=Iu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=mu(i,i.VERTEX_SHADER,v),x=mu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=bu(i,b,`vertex`),n=bu(i,x,`fragment`);ht(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new pu(i,m),w=Ou(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,hu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=gu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ku=0,qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ju(e),t.set(e,n)),n}},Ju=class{constructor(e){this.id=Ku++,this.code=e,this.usedTimes=0}};function Yu(e){return e===1030||e===37490||e===36285}function Xu(e,t,n,r,i,a){let o=new kn,s=new qu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,ee;if(x){let e=wc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,ee=t.id}let k=e.getRenderTarget(),A=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,M=!!i.map,N=!!i.matcap,ne=!!b,re=ne&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=ve&&!!i.transmissionMap,Me=ve&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,F=i.alphaTest>0,Fe=!!i.alphaHash,Ie=!!i.extensions,Le=0;i.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Le=e.toneMapping);let I=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:ee,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:nn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:N,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:re,envMapMaxLod:re?I.length-1:null,envMapSize:re?I[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Yu(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:ve,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:F,alphaHash:Fe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:Ae&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:Me&&p(i.thicknessMap.channel),alphaMapUv:Pe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Pe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:A,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&nn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&nn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=wc[t];n=Ao.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Gu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Zu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Qu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function $u(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ed(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Qu),r.length>1&&r.sort(t||$u),i.length>1&&i.sort(t||$u)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function td(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new ed,e.set(t,[i])):n>=r.length?(i=new ed,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function nd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new V};break;case`SpotLight`:n={position:new z,direction:new z,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function rd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var id=0;function ad(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function od(e){let t=new nd,n=rd(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new z);let i=new z,a=new B,o=new B;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ad);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=id++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function sd(e){let t=new od(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function cd(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new sd(e),t.set(n,[a])):r>=i.length?(a=new sd(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ld=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ud=`uniform sampler2D shadow_pass;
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
}`,dd=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],fd=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],pd=new B,md=new z,hd=new z;function gd(e,t,n){let r=new Qi,i=new R,a=new R,o=new mn,s=new zo,c=new Bo,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new No({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:ld,fragmentShader:ud}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let h=new Yr;h.setAttribute(`position`,new Pr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new H(h,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){L(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new gn(i.x,i.y,{format:ae,type:E,minFilter:g,magFilter:g,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new wa(i.x,i.y,T),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=N,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=p,d.map.depthTexture.magFilter=p}else l.isPointLight?(d.map=new Nc(i.x),d.map.depthTexture=new Ta(i.x,w)):(d.map=new gn(i.x,i.y),d.map.depthTexture=new wa(i.x,i.y,w)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=N,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=g,d.map.depthTexture.magFilter=g):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=p,d.map.depthTexture.magFilter=p);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),md.setFromMatrixPosition(l.matrixWorld),e.position.copy(md),hd.copy(e.position),hd.add(dd[t]),e.up.copy(fd[t]),e.lookAt(hd),e.updateMatrixWorld(),n.makeTranslation(-md.x,-md.y,-md.z),pd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(pd,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new gn(i.x,i.y,{format:ae,type:E}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function _d(e,t){function n(){let t=!1,n=new mn,r=null,i=new mn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=vt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,O=null,ee=null,k=null,A=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,M=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),j=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(N)[1]),j=M>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new mn().fromArray(ie),se=new mn().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),P(e.CULL_FACE),ge(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ht(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ht(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ht(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ht(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a=a||n,o=o||r,s=s||i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==ee&&(j&&e.lineWidth(t),ee=t)}function xe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(k!==n||A!==r)&&(k=n,A=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+te-1),ne!==t&&(e.activeTexture(t),ne=t)}function we(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+te-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){ht(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){ht(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){ht(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){ht(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ht(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ht(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){ht(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){ht(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){ht(`WebGLState:`,e)}}function F(){try{e.texImage3D(...arguments)}catch(e){ht(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function I(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function ze(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,O=null,ee=null,k=null,A=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:F,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:Re,uniformBlockBinding:ze,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Le,viewport:I,reset:Be}}function vd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new R,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):ut(`canvas`)}function D(e,t,n){let r=1,i=je(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function ee(t){e.generateMipmap(t)}function k(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?nt:nn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function te(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function M(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ce(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function ce(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function le(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ae(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(t,i){let a=r.get(t);if(t.isVideoTexture&&ke(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function fe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?xe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let pe={[u]:e.REPEAT,[d]:e.CLAMP_TO_EDGE,[f]:e.MIRRORED_REPEAT},me={[p]:e.NEAREST,[m]:e.NEAREST_MIPMAP_NEAREST,[h]:e.NEAREST_MIPMAP_LINEAR,[g]:e.LINEAR,[_]:e.LINEAR_MIPMAP_NEAREST,[v]:e.LINEAR_MIPMAP_LINEAR},he={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ge(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,pe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,pe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,pe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,me[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,me[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,he[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function _e(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),M(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=ue(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ce(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ve(n.start,r.width,4),c=ve(t.start,r.width,4);n.start<=i+1&&a===c&&ve(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function be(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=_e(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=nn.getPrimaries(nn.workingColorSpace),r=o.colorSpace===``?null:nn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=Ae(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=A(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);ge(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=j(o,t);if(o.isDepthTexture)p=te(o.format===ne,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&ye(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=yc(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=yc(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=je(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=je(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&ee(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function xe(t,o,s){if(o.image.length!==6)return;let c=_e(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=nn.getPrimaries(nn.workingColorSpace),r=o.colorSpace===``?null:nn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ae(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=A(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=j(o,h);ge(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=te(o.format===ne,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=je(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&ee(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Se(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=A(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,De(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=te(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Oe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=A(o.internalFormat,c,l,o.normalized,o.colorSpace);Oe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function we(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?fe(i.depthTexture,0):de(i.depthTexture,0);let u=c.__webglTexture,d=De(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)we(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?we(i.__webglFramebuffer[0],t,0):we(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Ee=[];function De(e){return Math.min(i.maxSamples,e.samples)}function Oe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ke(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ae(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(nn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ht(`WebGLTextures: Unsupported texture color space:`,n)),t}function je(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=de,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?be(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?be(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=fe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&Se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Te(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ie),M(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Oe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=A(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=De(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Ce(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ge(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Se(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?ee(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ge(c,a),Se(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&ee(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ge(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Se(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?ee(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Te(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=k(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),ee(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Oe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Ee.length=0,Ee.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ee.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ee))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Oe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function yd(e,t){function n(n,r=``){let i,a=nn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var bd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xd=`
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

}`,Sd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new No({vertexShader:bd,fragmentShader:xd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new H(new xo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cd=class extends yt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Sd,g={},_=t.getContextAttributes(),v=null,b=null,x=[],S=[],C=new R,T=null,E=null,D=new zs;D.viewport=new mn;let O=new zs;O.viewport=new mn;let k=[D,O],A=new ec,te=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new Jn,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new Jn,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new Jn,x[e]=t),t.getHandSpace()};function re(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}te=null,j=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,b=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ne:N,a=_.stencil?ee:w);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new gn(d.textureWidth,d.textureHeight,{format:M,type:y,depthTexture:new wa(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new gn(f.framebufferWidth,f.framebufferHeight,{format:M,type:y,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),A.near=O.near=D.near=t,A.far=O.far=D.far=n,(te!==A.near||j!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),te=A.near,j=A.far),A.layers.mask=e.layers.mask|6,D.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;oe(A,i);for(let e=0;e<a.length;e++)oe(a[e],i);A.projectionMatrix.copy(D.projectionMatrix),A.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),se(e,A,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ct*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(A)},this.getCameraTexture=function(e){return g[e]};let ce=null;function le(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=k[n];o===void 0&&(o=new zs,o.layers.enable(n),o.viewport=new mn,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Ea,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let P=new xc;P.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},wd=new B,Td=new Zt;Td.set(-1,0,0,0,1,0,0,0,1);function Ed(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ko(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(wd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Td),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Dd(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Od=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),kd=null;function Ad(){return kd===null&&(kd=new Ii(Od,16,16,ae,E),kd.name=`DFG_LUT`,kd.minFilter=g,kd.magFilter=g,kd.wrapS=d,kd.wrapT=d,kd.generateMipmaps=!1,kd.needsUpdate=!0),kd}var jd=class{constructor(e={}){let{canvas:t=dt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=y}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([se,oe,ie]),g=new Set([y,w,S,ee,D,O]),_=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},C=null,T=null,k=[],A=[],te=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,M=!1,N=null,ne=null,re=null,ae=null;this._outputColorSpace=et;let ce=0,le=0,P=null,ue=-1,de=null,fe=new mn,pe=new mn,me=null,he=new V(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new mn(0,0,_e,ve),Ce=new mn(0,0,_e,ve),we=!1,Te=new Qi,Ee=new ea,De=!1,Oe=!1,ke=new B,Ae=new z,je=new mn,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return P===null?ye:1}let F=n;function Fe(e,n){return t.getContext(e,n)}let Ie,Le,I,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,tt,nt,rt,it;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ct,!1),t.addEventListener(`webglcontextrestored`,lt,!1),t.addEventListener(`webglcontextcreationerror`,ut,!1),F===null){let t=`webgl2`;if(F=Fe(t,e),F===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}at()}catch(e){throw t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),ht(`WebGLRenderer: `+e.message),e}function at(){Ie=new Zc(F),Ie.init(),nt=new yd(F,Ie),Le=new jc(F,Ie,e,nt),I=new _d(F,Ie),Le.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),ne=F.createFramebuffer(),re=F.createFramebuffer(),ae=F.createFramebuffer(),Re=new el(F),ze=new Zu,Be=new vd(F,Ie,I,ze,Le,nt,Re),Ve=new Xc(j),He=new Sc(F),rt=new kc(F,He),Ue=new Qc(F,He,Re,rt),We=new nl(F,Ue,He,rt,Re),Qe=new tl(F,Le,Be),Ye=new Mc(ze),Ge=new Xu(j,Ve,Ie,Le,rt,Ye),Ke=new Ed(j,ze),qe=new td,Je=new cd(Ie),Ze=new Oc(j,Ve,I,We,p,s),Xe=new gd(j,We,Le),it=new Dd(F,Re,Le,I),$e=new Ac(F,Ie,Re),tt=new $c(F,Ie,Re),Re.programs=Ge.programs,j.capabilities=Le,j.extensions=Ie,j.properties=ze,j.renderLists=qe,j.shadowMap=Xe,j.state=I,j.info=Re}m!==1009&&(te=new il(m,t.width,t.height,o,r,i));let ot=new Cd(j,F);this.xr=ot,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){ot.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)ht(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}te.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=h.has(t)}if(e){let e=P.texture.type,t=g.has(e),n=Ze.getClearColor(),r=Ze.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,F.clearBufferiv(F.COLOR,0,b))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),Ze.dispose(),qe.dispose(),Je.dispose(),Be.dispose(),ze.dispose(),Ve.dispose(),We.dispose(),Ue.dispose(),rt.dispose(),it.dispose(),Ge.dispose(),ot.dispose(),ot.removeEventListener(`sessionstart`,xt),ot.removeEventListener(`sessionend`,St),Ct.stop()};function ct(e){e.preventDefault(),pt(`WebGLRenderer: Context Lost.`),M=!0}function lt(){pt(`WebGLRenderer: Context Restored.`),M=!1;let e=Re.autoReset,t=Xe.enabled,n=Xe.autoUpdate,r=Xe.needsUpdate,i=Xe.type;at(),Re.autoReset=e,Xe.enabled=t,Xe.autoUpdate=n,Xe.needsUpdate=r,Xe.type=i}function ut(e){ht(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ft(e){let t=e.target;t.removeEventListener(`dispose`,ft),mt(t)}function mt(e){gt(e),ze.remove(e)}function gt(e){let t=ze.get(e).programs;t!==void 0&&(t.forEach(function(e){Ge.releaseProgram(e)}),e.isShaderMaterial&&Ge.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Pt(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ue.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=$e;if(c!==null&&(h=He.get(c),g=tt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?He.get(c).bytesPerElement:1,o=ze.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function vt(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),De===!0&&Ye.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,At(e,t,r),e.side=0,e.needsUpdate=!0,At(e,t,r),e.side=2):At(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),T=Je.get(n),T.init(t),A.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),Oe=this.localClippingEnabled,De=Ye.init(this.clippingPlanes,Oe),De===!0&&Ye.setGlobalState(this.clippingPlanes,t),N!==null&&Xe.render(T.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vt(o,n,t,e),r.add(o)}else vt(i,n,t,e),r.add(i)}}),T=A.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ze.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yt=null;function bt(e){yt&&yt(e)}function xt(){Ct.stop()}function St(){Ct.start()}let Ct=new xc;Ct.setAnimationLoop(bt),typeof self<`u`&&Ct.setContext(self),this.setAnimationLoop=function(e){yt=e,ot.setAnimationLoop(e),e===null?Ct.stop():Ct.start()},ot.addEventListener(`sessionstart`,xt),ot.addEventListener(`sessionend`,St),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ht(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(M===!0)return;N!==null&&N.renderStart(e,t);let n=ot.enabled===!0&&ot.isPresenting===!0,r=te!==null&&(P===null||n)&&te.begin(j,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(te===null||te.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(t),t=ot.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,P),T=Je.get(e,A.length),T.init(t),T.state.textureUnits=Be.getTextureUnits(),A.push(T),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,st,t.reversedDepth),Oe=this.localClippingEnabled,De=Ye.init(this.clippingPlanes,Oe),C=qe.get(e,k.length),C.init(),k.push(C),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&wt(e,t,-1/0,j.sortObjects)}wt(e,t,0,j.sortObjects),C.finish(),N!==null&&N.updateLights(T.state.lightsArray),j.sortObjects===!0&&C.sort(be,xe),Ne=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Ne&&Ze.addToRenderList(C,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&Ye.beginShadows();let i=T.state.shadowsArray;if(Xe.render(i,e,t),De===!0&&Ye.endShadows(),(r&&te.hasRenderPass())===!1){let n=C.opaque,r=C.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Et(n,r,e,i[t]);Ne&&Ze.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tt(C,e,n,n.viewport)}}else r.length>0&&Et(n,r,e,t),Ne&&Ze.render(e),Tt(C,e,t)}P!==null&&le===0&&(Be.updateMultisampleRenderTarget(P),Be.updateRenderTargetMipmap(P)),r&&te.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),rt.resetDefaultState(),ue=-1,de=null,A.pop(),A.length>0?(T=A[A.length-1],Be.setTextureUnits(T.state.textureUnits),De===!0&&Ye.setGlobalState(j.clippingPlanes,T.state.camera)):T=null,k.pop(),C=k.length>0?k[k.length-1]:null,N!==null&&N.renderEnd()};function wt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=We.update(e),a=e.material;a.visible&&C.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=We.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&C.push(e,i,c,n,je.z,s,t)}}else a.visible&&C.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wt(i[e],t,n,r)}function Tt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),De===!0&&Ye.setGlobalState(j.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&Dt(i,t,n),a.length>0&&Dt(a,t,n),o.length>0&&Dt(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Et(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[r.id]===void 0){let e=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[r.id]=new gn(1,1,{generateMipmaps:!0,type:e?E:y,minFilter:v,samples:Math.max(4,Le.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nn.workingColorSpace})}let a=T.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(he),ge=j.getClearAlpha(),ge<1&&j.setClearColor(0xffffff,.5),j.clear(),Ne&&Ze.render(n);let u=j.toneMapping;j.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),T.setupLightsView(r),De===!0&&Ye.setGlobalState(j.clippingPlanes,r),Dt(e,n,r),Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ot(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a))}j.setRenderTarget(s,c,l),j.setClearColor(he,ge),d!==void 0&&(r.viewport=d),j.toneMapping=u}function Dt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ot(o,t,n,s,l,c)}}function Ot(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function kt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function At(e,t,n){t.isScene!==!0&&(t=Me);let r=ze.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=Ge.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=Ge.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ft),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Nt(e,s),d}else s.uniforms=Ge.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,j),d=Ge.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ye.uniform),Nt(e,s),r.needsLights=It(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=kt(T.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function jt(e,t,n,r,i){let a=ze.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=At(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Mt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=pu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Nt(e,t){let n=ze.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Pt(e,t,n,r,i){t.isScene!==!0&&(t=Me),Be.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?j.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:nn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=ze.get(r),y=T.state.lights;if(De===!0&&(Oe===!0||e!==de)){let t=e===de&&r.id===ue;Ye.setState(r,e,t)}let b=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ye.numPlanes||v.numIntersection!==Ye.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===kt(T.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||S===!0)&&(C=S===!0?jt(r,t,i,s,h):At(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,C,v));let w=!1,E=!1,D=!1,O=C.getUniforms(),ee=v.uniforms;if(I.useProgram(C.program)&&(w=!0,E=!0,D=!0),r.id!==ue&&(ue=r.id,E=!0),w||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(F,`projectionMatrix`,e.projectionMatrix),O.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(F,Ae.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&O.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,E=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(F,`sunShadowMap`,y.state.sunShadowMap,Be),y.state.directionalShadowMap.length>0&&O.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,Be),y.state.spotShadowMap.length>0&&O.setValue(F,`spotShadowMap`,y.state.spotShadowMap,Be),y.state.pointShadowMap.length>0&&O.setValue(F,`pointShadowMap`,y.state.pointShadowMap,Be)),i.isSkinnedMesh){O.setOptional(F,i,`bindMatrix`),O.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(F,`boneTexture`,e.boneTexture,Be))}i.isBatchedMesh&&(O.setOptional(F,i,`batchingTexture`),O.setValue(F,`batchingTexture`,i._matricesTexture,Be),O.setOptional(F,i,`batchingIdTexture`),O.setValue(F,`batchingIdTexture`,i._indirectTexture,Be),O.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(F,`batchingColorTexture`,i._colorsTexture,Be));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&Qe.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=Ad()),E){if(O.setValue(F,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&Ft(ee,D),a&&r.fog===!0&&Ke.refreshFogUniforms(ee,a),Ke.refreshMaterialUniforms(ee,r,ye,ve,T.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=x,t=0;for(let n of T.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;ee.probesSH.value=e.textures,ee.probesMin.value=e.min,ee.probesMax.value=e.max,ee.probesResolution.value=e.resolution}pu.upload(F,Mt(v),ee,Be)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(pu.upload(F,Mt(v),ee,Be),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(F,`center`,i.center),O.setValue(F,`modelViewMatrix`,i.modelViewMatrix),O.setValue(F,`normalMatrix`,i.normalMatrix),O.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];it.update(n,C),it.bind(n,C)}}return C}function Ft(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function It(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=ze.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ze.get(e.texture).__webglTexture=t,ze.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ze.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=ze.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)Be.setupRenderTarget(e);else if(o.__hasExternalTextures)Be.rebindTextures(e,ze.get(e.texture).__webglTexture,ze.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ze.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Be.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ze.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Be.useMultisampledRTT(e)===!1?ze.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ne),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=ze.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=ze.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=ze.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Lt(e){let t=ze.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ht(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ze.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Lt(o);if(u.__formatReadable===!1){ht(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ht(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,nt.convert(c),nt.convert(l),a)}finally{let e=P===null?null:ze.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ze.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=Lt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,nt.convert(l),nt.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:ze.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await _t(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Be.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=nt.convert(t.format),_=nt.convert(t.type),v;t.isData3DTexture?(Be.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Be.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(Be.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ze.get(e),r=ze.get(t),h=ze.get(n.__renderTarget),g=ze.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ze.has(e)){let n=ze.get(e),r=ze.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,re),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){ze.get(e).__webglFramebuffer===void 0&&Be.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Be.setTextureCube(e,0):e.isData3DTexture?Be.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Be.setTexture2DArray(e,0):Be.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,I.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return st}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nn._getDrawingBufferColorSpace(e),t.unpackColorSpace=nn._getUnpackColorSpace()}},Md={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},Nd=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Pd=new Ws(-1,1,1,-1,0,1),Fd=new class extends Yr{constructor(){super(),this.setAttribute(`position`,new Lr([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Lr([0,2,0,0,2,0],2))}},Id=class{constructor(e){this._mesh=new H(Fd,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Pd)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Ld=class extends Nd{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof No?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ao.clone(e.uniforms),this.material=new No({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Id(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Rd=class extends Nd{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},zd=class extends Nd{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Bd=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new R);this._width=n.width,this._height=n.height,t=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:E}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ld(Md),this.copyPass.material.blending=0,this.timer=new tc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}Rd!==void 0&&(r instanceof Rd?n=!0:r instanceof zd&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new R);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Vd=class extends Nd{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new V}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Hd={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new V(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},Ud=class e extends Nd{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new R(256,256):new R(e.x,e.y),this.clearColor=new V(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(i,a,{type:E,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new gn(i,a,{type:E,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new gn(i,a,{type:E,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Hd;this.highPassUniforms=Ao.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new No({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new R(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ao.clone(Md.uniforms),this.blendMaterial=new No({uniforms:this.copyUniforms,vertexShader:Md.vertexShader,fragmentShader:Md.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new V,this._oldClearAlpha=1,this._basic=new di,this._fsQuad=new Id(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new R(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new No({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new R(.5,.5)},direction:{value:new R(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new No({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ud.BlurDirectionX=new R(1,0),Ud.BlurDirectionY=new R(0,1);var Wd={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},Gd=class extends Nd{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ao.clone(Wd.uniforms),this.material=new Po({name:Wd.name,uniforms:this.uniforms,vertexShader:Wd.vertexShader,fragmentShader:Wd.fragmentShader}),this._fsQuad=new Id(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},nn.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Kd={nitroGain:{perfect:.2,great:.15,good:.1,miss:0},nitroDuration:2.5,padDuration:2.5,padNitroGain:.1,padSpeed:23.25,nitroSpeed:31,padNitroSpeed:38.75},W={baseSpeed:19,animRefSpeed:15.5,steerSpeed:11,tunnelSteerSpeed:15,gravity:34,jumpVel:13.2,lockRange:85,ringPeriod:.95,ringJitter:.2,windows:{perfect:.04,great:.08,good:.12},lateralReach:2.8,verticalReach:2.6,dashTime:.3,dashRef:28,dashTimeMax:.6,dashLen:{standard:24,long:36,charge:24},chainHoldH:1.9,chainDashTime:.18,chainHoldCycles:1,chargeNitroMult:1.5,hurdleNitroGain:.05,hitStop:{perfect:.11,great:.08,good:.06},stumbleTime:1.45,stumbleSpeed:.35,fallRespawn:1,leapTime:1.7,leapLand:4,leapApex:3.4},qd={milestoneEvery:1e3,chainFirst:3,chainCap:10,tempoStep:.05,tempoFloor:.6,chainBonus:500,revives:1,length:2e4,reviveBack:20},Jd=e=>Math.min(qd.chainCap,qd.chainFirst+e-1),Yd=e=>{let t=qd.chainCap-qd.chainFirst+1;return Math.max(qd.tempoFloor,W.ringPeriod-qd.tempoStep*Math.max(0,e-t))},Xd=.45,Zd=9.1,Qd={in:15,out:8},$d=[`Cliff coming. Slash the target to dash across — miss and you only leap, slower.`,`Second cliff. Slash the target to dash across.`,`Third cliff. Slash the target to dash across.`,`Fourth cliff. Slash the target to dash across.`];function ef(e){let t=e.from[0],n=e=>e-t,r={...e,len:e.from[1]-e.from[0]};r.profile=(e.profile||[]).map(([e,t])=>[n(e),t]);for(let t of[`bends`,`gaps`,`boxes`,`launches`,`marks`])r[t]=(e[t]||[]).map(e=>{let t={...e};for(let e of[`s`,`s0`,`s1`,`g0`,`g1`])e in t&&(t[e]=n(t[e]));return t});for(let t of[`pads`,`targets`,`comms`,`alerts`])r[t]=(e[t]||[]).map(e=>({...e,s:n(e.s)}));for(let t of[`tunnel`,`loop`,`fork`,`highJump`])e[t]&&(r[t]={...e[t],s0:n(e[t].s0),s1:n(e[t].s1)});return`finish`in e&&(r.finish=n(e.finish)),r}var tf=[{id:`start`,type:`start`,difficulty:1,fixed:`start`,from:[0,450],boxes:[{kind:`barrier`,s0:290,s1:292,u0:-7,u1:7,top:1.1},{kind:`barrier`,s0:422,s1:424,u0:-7,u1:7,top:1.1}],pads:[{s:64,u:0},{s:191,u:-3.6},{s:219,u:3.6},{s:443,u:0}],targets:[{s:132,u:0,type:`standard`},{s:362,u:0,type:`charge`}],marks:[{kind:`sign`,s:298}]},{id:`climb`,type:`slope`,difficulty:1,from:[450,720],profile:[[455,0],[700,48]],boxes:[{kind:`barrier`,s0:478,s1:480,u0:-7,u1:7,top:1.1},{kind:`ramp`,s0:651,s1:664,u0:-7,u1:-2.4,top:2},{kind:`platform`,s0:664,s1:704,u0:-7,u1:-2.4,top:2}],pads:[{s:505,u:-3.6},{s:545,u:3.6},{s:675,u:4.6}],targets:[{s:593,u:0,type:`standard`}]},{id:`gates`,type:`blocks`,difficulty:1,from:[720,960],boxes:[{kind:`block`,s0:738,s1:747,u0:-7,u1:-1.2,top:7.5},{kind:`block`,s0:778,s1:787,u0:1.2,u1:7,top:7.5},{kind:`block`,s0:874,s1:880,u0:-7,u1:-1.2,top:7.5},{kind:`block`,s0:898,s1:905,u0:1.2,u1:7,top:7.5},{kind:`barrier`,s0:926,s1:928,u0:-7,u1:7,top:1.1}],pads:[{s:946,u:4.6}],targets:[{s:823,u:0,type:`charge`}],marks:[{kind:`sign`,s:807}]},{id:`cliff1`,type:`cliff`,difficulty:2,from:[960,1090],comms:[{s:967,cue:`cliff`}],gaps:[{s0:1057,s1:1083}],boxes:[{kind:`barrier`,s0:978,s1:980,u0:-7,u1:7,top:1.1}],targets:[{s:1053,u:0,type:`long`,gap:!0}]},{id:`lanes`,type:`lane-split`,difficulty:2,from:[1090,1350],bends:[{s0:1100,s1:1210,angle:30}],comms:[{s:1166,text:`Lanes split. Platform, centre or pads — your call.`}],boxes:[{kind:`ramp`,s0:1171,s1:1205,u0:-7,u1:-2.4,top:3},{kind:`platform`,s0:1205,s1:1345,u0:-7,u1:-2.4,top:3},{kind:`barrier`,s0:1232,s1:1234,u0:-2.4,u1:2.3,top:1.1},{kind:`barrier`,s0:1267,s1:1269,u0:-2.4,u1:2.3,top:1.1}],pads:[{s:1115,u:-4.2},{s:1145,u:4.2},{s:1214,u:4.6},{s:1256,u:4.6},{s:1313,u:4.6}],targets:[{s:1300,u:-4.7,type:`long`,group:`lanes`,onTop:3},{s:1300,u:0,type:`charge`,group:`lanes`},{s:1300,u:4.7,type:`standard`,group:`lanes`}],marks:[{kind:`flankSteps`,s0:1214,s1:1348},{kind:`clear`,s0:1166,s1:1350}]},{id:`loop`,type:`loop`,difficulty:2,from:[1350,1535],comms:[{s:1318,text:`Loop ahead! Hold tight — it carries you round.`}],loop:{s0:1360,s1:1455,drift:16},pads:[{s:1465,u:-4.6},{s:1502,u:0}],marks:[{kind:`sign`,s:1478}]},{id:`drop`,type:`slope`,difficulty:2,from:[1535,1865],profile:[[1555,0],[1735,-42]],bends:[{s0:1745,s1:1855,angle:-30}],boxes:[{kind:`barrier`,s0:1665,s1:1667,u0:-7,u1:7,top:1.1},{kind:`barrier`,s0:1827,s1:1829,u0:-7,u1:7,top:1.1}],pads:[{s:1598,u:4.2},{s:1628,u:-4.2},{s:1702,u:0},{s:1848,u:0}],targets:[{s:1543,u:0,type:`standard`},{s:1773,u:0,type:`charge`}],marks:[{kind:`sign`,s:1766}]},{id:`tunnel`,type:`tunnel`,difficulty:3,from:[1865,2559],comms:[{s:1907,text:`Tunnel. Steer all the way round the wall.`}],tunnel:{s0:1917,s1:2551,R:Zd,funnel:65},boxes:[{kind:`block`,s0:1875,s1:1882,u0:-7,u1:-.8,top:7.5},{kind:`block`,s0:1894,s1:1901,u0:.8,u1:7,top:7.5},{kind:`glitch`,s0:2122,s1:2128,u0:-10.4,u1:10.4,top:2.6},{kind:`glitch`,s0:2353,s1:2360,u0:-5.2,u1:11.7,top:2.6},{kind:`glitch`,s0:2353,s1:2360,u0:19.5,u1:33.8,top:2.6},{kind:`glitch`,s0:2380,s1:2386,u0:-20.8,u1:-5.2,top:2.6}],pads:[{s:2073,u:-13},{s:2143,u:7.8},{s:2290,u:20},{s:2332,u:22.1}],targets:[{s:2003,u:0,type:`standard`},{s:2217,u:14.3,type:`charge`},{s:2431,u:28.6,type:`long`}]},{id:`highlow`,type:`platform`,difficulty:3,from:[2559,2784],comms:[{s:2555,text:`Jump onto the platforms. High route pays more.`}],boxes:[{kind:`platform`,s0:2559,s1:2638,u0:-2.6,u1:2.6,top:2},{kind:`block`,s0:2621,s1:2636,u0:-7,u1:-2.6,top:5},{kind:`block`,s0:2621,s1:2636,u0:2.6,u1:7,top:5},{kind:`platform`,s0:2642,s1:2719,u0:-3.2,u1:1.6,top:4.2},{kind:`platform`,s0:2735,s1:2771,u0:1,u1:6,top:1.6},{kind:`platform`,s0:2745,s1:2783,u0:-6,u1:-1,top:2.8}],highJump:{s0:2632,s1:2637},targets:[{s:2701,u:-.8,type:`long`,group:`highlow`,onTop:4.2},{s:2701,u:4.8,type:`standard`,group:`highlow`}],marks:[{kind:`sign`,s:2579}]},{id:`cliff2`,type:`cliff`,difficulty:3,from:[2784,3040],comms:[{s:2830,cue:`cliff`}],gaps:[{s0:2947,s1:2973}],boxes:[{kind:`ramp`,s0:2808,s1:2821,u0:2.4,u1:7,top:2},{kind:`platform`,s0:2821,s1:2854,u0:2.4,u1:7,top:2},{kind:`barrier`,s0:2868,s1:2870,u0:-7,u1:7,top:1.1},{kind:`barrier`,s0:3020,s1:3022,u0:-7,u1:7,top:1.1}],pads:[{s:2831,u:-4.6},{s:2884,u:-4},{s:3009,u:4.2},{s:3036,u:-4.2}],targets:[{s:2943,u:0,type:`long`,gap:!0}]},{id:`fork`,type:`fork`,difficulty:3,from:[3040,3290],comms:[{s:3040,text:`Track splits. Left climbs to speed pads, right dips to a nitro target.`}],fork:{s0:3085,s1:3275,ramp:55,hi:7,lo:-5,spread:5,median:1.2},boxes:[{kind:`barrier`,s0:3076,s1:3078,u0:-7,u1:7,top:1.1},{kind:`barrier`,s0:3232,s1:3234,u0:-7,u1:-1.2,top:1.1}],pads:[{s:3066,u:0},{s:3142,u:-4.4},{s:3280,u:0}],targets:[{s:3185,u:4.4,type:`charge`,group:`fork`},{s:3185,u:-4.4,type:`standard`,group:`fork`}]},{id:`launch`,type:`launch`,difficulty:3,from:[3290,3530],comms:[{s:3436,text:`Launch ramp! Hang on.`}],profile:[[3474,0],[3516,-6]],launches:[{s0:3456,g0:3474,g1:3516,top:4.5,apex:9,land:6}],boxes:[{kind:`barrier`,s0:3322,s1:3324,u0:-7,u1:7,top:1.1},{kind:`ramp`,s0:3456,s1:3474,u0:-7,u1:7,top:4.5,launch:!0}],pads:[{s:3346,u:-3.6},{s:3378,u:3.6}],targets:[{s:3416,u:0,type:`standard`}],marks:[{kind:`sign`,s:3295}]},{id:`final`,type:`final`,difficulty:3,fixed:`final`,from:[3530,4271],alerts:[{s:3530,kind:`final`}],comms:[{s:3550,text:`Final chain. Five far leaps, left and right. Don’t miss.`}],boxes:[{kind:`block`,s0:3572,s1:3579,u0:-7,u1:-2.6,top:7.5},{kind:`block`,s0:3572,s1:3579,u0:2.6,u1:7,top:7.5},{kind:`barrier`,s0:3614,s1:3616,u0:-7,u1:7,top:1.1},{kind:`platform`,s0:3746,s1:3798,u0:1.2,u1:7,top:2},{kind:`platform`,s0:3962,s1:4018,u0:1.2,u1:7,top:3}],pads:[{s:3540,u:0},{s:3635,u:0}],targets:[{s:3656,u:-4.2,type:`standard`,finalChain:!0},{s:3766,u:4.2,type:`charge`,finalChain:!0,onTop:2},{s:3886,u:-4.2,type:`standard`,finalChain:!0},{s:3986,u:4.2,type:`charge`,finalChain:!0,onTop:3},{s:4111,u:0,type:`standard`,finalChain:!0,finisher:!0}],finish:4231,marks:[{kind:`sign`,s:3625},{kind:`flankBlocks`,s0:3535,s1:3651}]}],nf=[{id:`zigzag`,type:`pads`,difficulty:1,len:230,boxes:[{kind:`barrier`,s0:100,s1:102,u0:-7,u1:7,top:1.1}],pads:[{s:40,u:-3.6},{s:70,u:3.6},{s:121,u:0},{s:200,u:0}],targets:[{s:150,u:0,type:`standard`}],marks:[{kind:`sign`,s:20}]},{id:`rise`,type:`slope`,difficulty:2,len:250,profile:[[20,0],[140,6]],boxes:[{kind:`barrier`,s0:172,s1:174,u0:-7,u1:7,top:1.1},{kind:`block`,s0:190,s1:196,u0:-7,u1:-1.2,top:7.5},{kind:`block`,s0:214,s1:221,u0:1.2,u1:7,top:7.5}],pads:[{s:50,u:-3.6},{s:80,u:3.6},{s:238,u:0}],targets:[{s:130,u:0,type:`charge`}]},{id:`ledge`,type:`platform`,difficulty:2,len:240,boxes:[{kind:`barrier`,s0:22,s1:24,u0:-7,u1:7,top:1.1},{kind:`ramp`,s0:40,s1:53,u0:-7,u1:-2.4,top:2},{kind:`platform`,s0:53,s1:152,u0:-7,u1:-2.4,top:2}],pads:[{s:70,u:4.6},{s:190,u:0}],targets:[{s:110,u:-4.7,type:`long`,group:`ledge`,onTop:2},{s:110,u:4.7,type:`standard`,group:`ledge`}]},{id:`cliff3`,type:`cliff`,difficulty:3,len:220,comms:[{s:15,cue:`cliff`}],gaps:[{s0:154,s1:180}],boxes:[{kind:`barrier`,s0:14,s1:16,u0:-7,u1:7,top:1.1},{kind:`block`,s0:30,s1:37,u0:-7,u1:-1.2,top:7.5},{kind:`block`,s0:62,s1:69,u0:1.2,u1:7,top:7.5}],pads:[{s:200,u:0}],targets:[{s:150,u:0,type:`long`,gap:!0}]}],rf=e=>({profile:[],bends:[],gaps:[],boxes:[],pads:[],targets:[],comms:[],alerts:[],launches:[],marks:[],...e}),af=tf.map(ef),of=[...af,...nf.map(rf)],sf=Object.fromEntries(of.map(e=>[e.id,e])),cf=af.map(e=>e.id),lf=e=>e.profile.length?e.profile[e.profile.length-1][1]:0,uf=[`Cliff coming. Slash the target to dash across — miss and you fall.`,`Cliff ahead. Slash the target to dash across.`];function df(e,t={}){let n={PROFILE:[],BENDS:[],GAPS:[],BOXES:[],PADS:[],TARGETS:[],COMMS:[],ALERTS:[],LAUNCHES:[],MARKS:[],TUNNEL:null,LOOP:null,FORK:null,HIGH_JUMP:null,FINISH_S:null,TRACK_LENGTH:0,layout:[]},r=0,i=0,a=0,o=[[0,0]],s={},c=t.endless?uf:$d;for(let{id:t,fill:l=0,seg:u}of e){let e=u||sf[t];if(!e)throw Error(`unknown segment `+t);let d=s[t]=s[t]===void 0?0:s[t]+1,f=e=>e.group&&d>0?{group:e.group+`#`+d}:null;l>0&&(n.layout.push({id:`fill`,type:`fill`,s0:r,s1:r+l,h:i}),r+=l),n.layout.push({id:t,type:e.type,difficulty:e.difficulty,s0:r,s1:r+e.len,h0:i,h1:i+lf(e),...e.milestone?{milestone:e.milestone}:null});for(let[t,n]of e.profile)o.push([r+t,i+n]);for(let t of e.bends)n.BENDS.push({...t,s0:r+t.s0,s1:r+t.s1});for(let t of e.gaps)n.GAPS.push({s0:r+t.s0,s1:r+t.s1});for(let t of e.boxes)n.BOXES.push({...t,s0:r+t.s0,s1:r+t.s1});for(let t of e.pads)n.PADS.push({...t,s:r+t.s});for(let t of e.targets)n.TARGETS.push({...t,s:r+t.s,...f(t),...`spawnS`in t?{spawnS:r+t.spawnS}:null});for(let t of e.comms){let e=t.cue===`cliff`?c[Math.min(a++,c.length-1)]:t.text;n.COMMS.push({s:r+t.s,text:e})}for(let t of e.alerts)n.ALERTS.push({...t,s:r+t.s});for(let t of e.launches)n.LAUNCHES.push({...t,s0:r+t.s0,g0:r+t.g0,g1:r+t.g1});for(let t of e.marks){let e={...t};for(let t of[`s`,`s0`,`s1`])t in e&&(e[t]=r+e[t]);n.MARKS.push(e)}for(let[t,i]of[[`tunnel`,`TUNNEL`],[`loop`,`LOOP`],[`fork`,`FORK`],[`highJump`,`HIGH_JUMP`]])if(e[t]){if(n[i])throw Error(`two ${t} segments in one track`);n[i]={...e[t],s0:r+e[t].s0,s1:r+e[t].s1}}`finish`in e&&(n.FINISH_S=r+e.finish),i+=lf(e),r+=e.len}n.TRACK_LENGTH=r,o.push([r+200,i]);for(let e of o){let t=n.PROFILE.length;t>=2&&n.PROFILE[t-1][1]===e[1]&&n.PROFILE[t-2][1]===e[1]||t>=1&&n.PROFILE[t-1][0]===e[0]?n.PROFILE[t-1]=e:n.PROFILE.push(e)}if(n.PROFILE=n.PROFILE.filter((e,t,n)=>t===0||t===n.length-1||n[t-1][1]!==e[1]||n[t+1][1]!==e[1]),n.FINISH_S===null)throw Error(`no final segment`);return n}var ff={middleMin:8,middleMax:11,required:[`tunnel`,`loop`,`fork`,`launch`],minFreeS:5.5,joinRun:121,loopClear:30,hMax:60,finMin:3700,finMax:4600,commsGap:60,maxTries:400},pf=W.jumpVel*W.jumpVel/(2*W.gravity),mf=.45,hf=pf+mf;function gf(e){return()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var _f=(e,t)=>Math.imul(e>>>0^0x9e3779b9,0x85ebca6b)+Math.imul(t+1,0xc2b2ae35)>>>0,vf=()=>Math.random()*4294967296>>>0;function yf(e,t){let n=e.PROFILE;for(let e=0;e<n.length-1;e++){let[r,i]=n[e],[a,o]=n[e+1];if(t<=a){if(t<=r)return i;let e=(t-r)/(a-r);return i+(o-i)*(.5-.5*Math.cos(Math.PI*e))}}return n[n.length-1][1]}function bf(e,t){let n=0;for(let r of e.BENDS){if(t<=r.s0)continue;let e=r.angle*Math.PI/180,i=r.s1-r.s0,a=Math.min(1,(t-r.s0)/i);n+=e*(a-Math.sin(2*Math.PI*a)/(2*Math.PI))}return n}var xf=(e,t)=>!e.GAPS.some(e=>t>e.s0&&t<e.s1)&&!e.LAUNCHES.some(e=>t>e.g0&&t<e.g1),Sf=(e,t)=>e.TUNNEL&&t>=e.TUNNEL.s0&&t<=e.TUNNEL.s1,Cf=e=>2*Math.PI*e.TUNNEL.R,wf=(e,t)=>{let n=Cf(e);return((t+n/2)%n+n)%n-n/2};function Tf(e,t,n,r,i=0){return t.kind===`glitch`&&Sf(e,n)?Math.abs(wf(e,r-(t.u0+t.u1)/2))<=(t.u1-t.u0)/2+i:r>=t.u0-i&&r<=t.u1+i}var Ef=e=>e.kind===`block`||e.kind===`glitch`,Df=e=>W.dashLen[e.type];function Of(e){let t=[];for(let n of e.TARGETS){let e=n.finalChain?n.s:n.s+Df(n),r=t[t.length-1];r&&n.group&&r.group===n.group?(r.members.push(n),r.land=Math.max(r.land,e)):t.push({s:n.s,group:n.group,members:[n],land:e,chain:!!n.finalChain,ms:n.milestone})}return t}function kf(e,t={}){let n=[],r=e=>n.push(e),i=!!t.endless,a=i?{s:e.FINISH_S,finisher:!0}:e.TARGETS[e.TARGETS.length-1];if(e.TUNNEL||r(`no tunnel`),e.LOOP||r(`no loop`),e.FORK||r(`no fork`),e.LAUNCHES.length!==1&&r(`${e.LAUNCHES.length} launch ramps (want 1)`),a&&a.finisher||r(`finisher is not the last target`),n.length)return{ok:!1,errors:n,stats:{}};let o=Of(e),s=1/0,c=null;for(let e=1;e<o.length;e++){if(o[e].chain&&o[e-1].chain&&o[e].ms===o[e-1].ms)continue;let t=o[e].s-W.lockRange-o[e-1].land;t<s&&(s=t,c=o[e].s)}let l=s/W.baseSpeed;l<ff.minFreeS-1e-9&&r(`target spacing: ${s.toFixed(0)} m (${l.toFixed(2)} s) of free running before the target at ${c}`);let u=o.filter(e=>e.chain);!i&&u.length!==5&&r(`final chain has ${u.length} targets`);for(let t of e.GAPS){let n=e.TARGETS.filter(e=>e.gap&&e.s<=t.s0&&e.s>=t.s0-8);n.length!==1&&r(`cliff ${t.s0}-${t.s1} has ${n.length} edge targets`)}for(let t of e.TARGETS.filter(e=>e.gap))e.GAPS.some(e=>t.s<=e.s0&&t.s>=e.s0-8)||r(`edge target ${t.s} has no cliff`);let d=e.BOXES.filter(e=>e.kind===`platform`),f=e.BOXES.filter(e=>e.kind===`ramp`&&!e.launch),p=new Set,m=(e,t)=>e.u0<t.u1&&t.u0<e.u1;for(let t=!0;t;){t=!1;for(let n of d)p.has(n)||(f.some(e=>Math.abs(e.s1-n.s0)<.01&&m(e,n)&&Math.abs(e.top-n.top)<1e-6)||n.top<=hf&&xf(e,n.s0-1)||d.some(e=>p.has(e)&&e!==n&&m(e,n)&&e.s0<n.s0&&n.s0-e.s1<=8&&e.top+hf>=n.top))&&(p.add(n),t=!0)}for(let e of d)p.has(e)||r(`unreachable platform ${e.s0}-${e.s1} (top ${e.top})`);for(let t of e.TARGETS){xf(e,t.s)||r(`target ${t.s} is over a gap`),e.LOOP&&t.s>e.LOOP.s0-ff.loopClear&&t.s<e.LOOP.s1+5&&r(`target ${t.s} in or just before the loop`),t.onTop&&(d.find(e=>t.s>=e.s0&&t.s<=e.s1&&t.u>=e.u0&&t.u<=e.u1&&Math.abs(e.top-t.onTop)<1e-6)||r(`target ${t.s} (onTop ${t.onTop}) is not on a platform`));let n=t.onTop||0,i=e.BOXES.find(r=>Ef(r)&&r.s1>=t.s-8&&r.s0<=t.s+1&&Tf(e,r,t.s,t.u,.5)&&r.top>n+mf);if(i&&r(`target ${t.s} (u ${t.u}) is behind a ${i.kind} at ${i.s0}`),!t.finalChain){let n=t.s+Df(t);xf(e,n)||r(`dash from ${t.s} lands in a gap (${n})`),e.LOOP&&n>=e.LOOP.s0-2&&n<=e.LOOP.s1&&r(`dash from ${t.s} lands in the loop`);let i=e.BOXES.find(r=>Ef(r)&&n>=r.s0-1&&n<=r.s1+1&&Tf(e,r,n,t.u,.5));i&&r(`dash from ${t.s} lands in a ${i.kind} at ${i.s0}`)}}if(e.TUNNEL){let t=e.TUNNEL.s0-Qd.in,n=e.TUNNEL.s1+Qd.out;(Math.abs(bf(e,t))>1e-9||Math.abs(bf(e,n))>1e-9)&&r(`tunnel heading ${(bf(e,t)*180/Math.PI).toFixed(0)} deg (must run straight ahead)`),e.BENDS.some(e=>e.s1>t&&e.s0<n)&&r(`a bend inside the tunnel`),(e.PROFILE.some(([e])=>e>t&&e<n)||yf(e,t)!==yf(e,n))&&r(`tunnel is not level`),n>e.TRACK_LENGTH&&r(`tunnel runs past the end`)}if(e.LOOP){let t=e.LOOP;(e.PROFILE.some(([e])=>e>t.s0-1&&e<t.s1+1)||yf(e,t.s0)!==yf(e,t.s1))&&r(`loop is not on flat track`),e.BOXES.some(e=>e.s1>t.s0-5&&e.s0<t.s1+5)&&r(`a box in the loop`),e.PADS.some(e=>e.s>t.s0-5&&e.s<t.s1+5)&&r(`a pad in the loop`)}let h=[...e.BENDS.map(e=>[`bend`,e.s0,e.s1]),...e.LOOP?[[`loop`,e.LOOP.s0,e.LOOP.s1]]:[],...e.FORK?[[`fork`,e.FORK.s0,e.FORK.s1]]:[],...e.LAUNCHES.map(e=>[`launch`,e.s0,e.g1+e.land]),...e.TUNNEL?[[`tunnel`,e.TUNNEL.s0-Qd.in,e.TUNNEL.s1+Qd.out]]:[],...e.GAPS.map(e=>[`cliff`,e.s0,e.s1])].sort((e,t)=>e[1]-t[1]);for(let e=1;e<h.length;e++)h[e][1]<h[e-1][2]&&r(`${h[e-1][0]} ${h[e-1][1]} overlaps ${h[e][0]} ${h[e][1]}`);for(let[t,n]of e.PROFILE)(n<-1e-9||n>ff.hMax)&&r(`height ${n} m at ${t}`);for(let t=0;t<=e.TRACK_LENGTH;t+=25)if(Math.abs(bf(e,t))>Math.PI/2){r(`heading past 90 deg at ${t}`);break}for(let t=1;t<e.COMMS.length;t++)e.COMMS[t].s-e.COMMS[t-1].s<ff.commsGap&&r(`callouts ${e.COMMS[t-1].s} and ${e.COMMS[t].s} too close`);let g=new Map;for(let t of e.TARGETS)t.group&&(g.has(t.group)?g.get(t.group)!==t.s&&r(`lane group ${t.group} used twice`):g.set(t.group,t.s));for(let t of e.BOXES)!Sf(e,t.s0)&&(t.u0<-7-1e-9||t.u1>7+1e-9)&&r(`box ${t.s0} outside the track`);if(!i&&(a.s<ff.finMin||a.s>ff.finMax)&&r(`finisher at ${a.s} m (want ${ff.finMin}-${ff.finMax})`),i){let t=qd.milestoneEvery,n=new Map;for(let t of e.TARGETS)t.milestone&&(n.has(t.milestone)||n.set(t.milestone,[]),n.get(t.milestone).push(t));let i=Math.floor((e.FINISH_S-1)/t);for(let a=1;a<=i;a++){let i=n.get(a);if(!i)r(`milestone ${a}: no chain`);else{i.length!==Jd(a)&&r(`milestone ${a}: chain of ${i.length} (want ${Jd(a)})`),(i[0].s<a*t||i[0].s>a*t+Rf.maxLead)&&r(`milestone ${a}: chain starts at ${i[0].s}`),i[i.length-1].s>=(a+1)*t&&r(`milestone ${a}: chain runs past the next milestone (${i[i.length-1].s})`),i.some((e,t)=>e.chainIdx!==t||e.chainLen!==i.length||!!e.chainLast!=(t===i.length-1))&&r(`milestone ${a}: chain indices`);for(let e=1;e<i.length;e++)Math.sign(i[e].u)===Math.sign(i[e-1].u)&&r(`milestone ${a}: chain targets ${e-1},${e} in the same lane`);for(let t of i)h.some(([,e,n])=>t.s>e-10&&t.s<n+10)&&r(`milestone ${a}: chain target ${t.s} in a set piece`),Sf(e,t.s)&&r(`milestone ${a}: chain target ${t.s} in the tunnel`)}}n.size!==i&&r(`${n.size} chains for ${i} milestones`)}return{ok:n.length===0,errors:n,stats:{minFree:s,minFreeS:l,minAt:c,finisher:a.s,length:e.TRACK_LENGTH}}}var Af=of.filter(e=>!e.fixed),jf=e=>{let t=0,n=0;for(let[,r]of e.profile)t=Math.min(t,r),n=Math.max(n,r);return[t,n]},Mf=e=>e.bends.reduce((e,t)=>e+t.angle,0),Nf=.25;function Pf(e){let t=ff.middleMin+Math.floor(e()*(ff.middleMax-ff.middleMin+1)),n=Af.filter(e=>!ff.required.includes(e.id));for(let t=n.length-1;t>0;t--){let r=Math.floor(e()*(t+1));[n[t],n[r]]=[n[r],n[t]]}let r=[...ff.required.map(e=>sf[e]),...n.slice(0,t-ff.required.length)];r.some(e=>lf(e)>0)||(r[r.length-1]=e()<.5?sf.climb:sf.rise),r.some(e=>e.id===`drop`)&&!r.some(e=>e.id===`climb`)&&(r[r.findIndex(e=>e.id===`drop`)]=sf.climb);let i=new Set(r),a=[],o=0,s=`start`,c=0;for(let n=0;n<t;n++){let r=1+2*n/Math.max(1,t-1),l=[...i].filter(e=>{if(e.type===s||e.tunnel&&c!==0)return!1;let[t,n]=jf(e);return o+t>=0&&o+n<=ff.hMax});if(!l.length)return null;let u=l.map(e=>Math.exp(-((e.difficulty-r)**2)/Nf)),d=e()*u.reduce((e,t)=>e+t,0),f=0;for(;f<l.length-1&&(d-=u[f])>0;)f++;let p=l[f];a.push(p.id),i.delete(p),o+=lf(p),s=p.type,c+=Mf(p)}return a}function Ff(e){if(!e.targets.length)return null;let t=Of({TARGETS:e.targets});return{appear:t[0].s-W.lockRange,firstS:Math.min(...e.targets.map(e=>e.s)),land:t[t.length-1].land,lastS:Math.max(...e.targets.map(e=>e.s))}}function If(e){let t=[],n=0,r=null,i=null;for(let a of e){let e=sf[a],o=0,s=Ff(e);s&&r!==null&&(o=Math.max(o,Math.ceil(ff.joinRun-(n+s.appear-r)))),e.loop&&i!==null&&(o=Math.max(o,Math.ceil(i+ff.loopClear+1-(n+e.loop.s0)))),o=Math.max(0,o),t.push({id:a,fill:o}),n+=o,s&&(r=n+s.land,i=n+s.lastS),n+=e.len}return t}function Lf(e){e>>>=0;let t=[];for(let n=0;n<ff.maxTries;n++){let r=Pf(gf(_f(e,n)));if(!r){t.push(`selection dead end (no segment left that fits the type / tunnel-heading / height rules)`);continue}let i=[`start`,...r,`final`],a=If(i),o=df(a),s=kf(o);if(s.ok)return{seed:e,attempt:n,order:i,pieces:a,T:o,stats:s.stats,failures:t};t.push(s.errors[0])}throw Error(`no valid track for seed ${e} in ${ff.maxTries} tries`)}var Rf={lead:126,maxLead:450,chainGap:115,chainSpan:560,tail:40,slide:120,turnMax:60,required:[`tunnel`,`loop`,`fork`,`launch`],once:[`tunnel`,`loop`,`fork`,`launch`,`highlow`],tunnelBy:2,requiredBy:5,recentPenalty:.1,recentN:6,wantMax:2.5,rampW:.8,maxTries:200},zf=e=>({profile:[],bends:[],gaps:[],boxes:[],pads:[],targets:[],comms:[],alerts:[],launches:[],marks:[],...e});function Bf(e,t=1){let n=Jd(e),r=Rf,i=Math.round(Math.min(r.chainGap,r.chainSpan/Math.max(1,n-1))),a=[],o=[];for(let s=0;s<n;s++){let c=r.lead+s*i,l=s%2?-t:t,u=s%2==1,d={s:c,u:l*4.2,type:u?s%4==1?`charge`:`long`:`standard`,finalChain:!0,milestone:e,chainIdx:s,chainLen:n,spawnS:0};s===n-1&&(d.chainLast=!0),u&&(d.onTop=s%4==1?2:3,o.push({kind:`platform`,s0:c-22,s1:c+30,u0:l>0?1.2:-7,u1:l>0?7:-1.2,top:d.onTop})),a.push(d)}return zf({id:`chain`+e,type:`chain`,difficulty:3,milestone:e,gap:i,len:r.lead+(n-1)*i+r.tail,boxes:o,targets:a,marks:[{kind:`sign`,s:40}]})}function Vf(e){let t=qd.milestoneEvery,n=qd.length,r=Rf,i=[],a=[],o=[],s=0,c=0,l=0,u=null,d=null,f=null,p=new Set,m=[],h=Math.floor(e()*(r.tunnelBy+1)),g={};for(let t of r.required)t!==`tunnel`&&(g[t]=1+Math.floor(e()*r.requiredBy));let _=e=>{let t=0,n=Ff(e);return n&&d!==null&&(t=Math.max(t,Math.ceil(ff.joinRun-(s+n.appear-d)))),e.loop&&f!==null&&(t=Math.max(t,Math.ceil(f+ff.loopClear+1-(s+e.loop.s0)))),Math.max(0,t)},v=(e,t)=>{i.push({id:e.id,fill:t,...e.type===`chain`||e.type===`end`?{seg:e}:null}),s+=t;let n=Ff(e);n&&(d=s+n.land,f=s+n.lastS),s+=e.len,c+=lf(e),l+=Mf(e),u=e.type,p.add(e.id),m.push(e.id),a.push(e.id)},y=e=>{if(e.fixed||e.type===u||r.once.includes(e.id)&&p.has(e.id))return!1;let[t,n]=jf(e);return!(c+t<0||c+n>ff.hMax||Math.abs(l+Mf(e))>r.turnMax||!p.has(`tunnel`)&&Mf(e)!==0||e.tunnel&&l!==0)},b=e=>Af.filter(y).map(e=>{let t=_(e),n=Ff(e),r=s+t+e.len,i=n?s+t+n.land:d;return{g:e,fill:t,end:r,chainAt:Math.max(r,i===null?r:i+ff.joinRun-S)}}).filter(t=>t.chainAt<=e),x=(t,n)=>{if(!t.length)return null;let i=Math.min(r.wantMax,1+n*.3),a=t.map(e=>Math.exp(-((e.g.difficulty-i)**2)/r.rampW)*(m.slice(-r.recentN).includes(e.g.id)?r.recentPenalty:1)),o=e()*a.reduce((e,t)=>e+t,0),s=0;for(;s<t.length-1&&(o-=a[s])>0;)s++;return t[s]},S=r.lead-W.lockRange;v(sf.start,0);for(let e=1;e*t<n;e++){let n=e*t,i=e-1,a=sf.tunnel;for(!p.has(`tunnel`)&&i>=h&&y(a)&&v(a,_(a));!(s>=n);){let e=b(n+r.slide);if(!e.length)break;let t=e.filter(e=>g[e.g.id]!==void 0&&!p.has(e.g.id)&&g[e.g.id]<=i);v(...(()=>{let n=t.length?t[0]:x(e,i);return[n.g,n.fill]})())}let c=Bf(e,e%2?1:-1),l=Math.max(n-s,_(c));for(let e of c.targets)e.spawnS=n-(s+l);o.push({k:e,s:n,chainS:s+l,n:c.targets.length,gap:c.gap}),v(c,l)}if(r.required.some(e=>!p.has(e)))return null;let C=zf({id:`end`,type:`end`,difficulty:1,len:120,finish:100});for(;;){let e=x(b(n-C.len-r.slide).filter(e=>e.end<=n-C.len-r.slide),9);if(!e)break;v(e.g,e.fill)}return v(C,Math.max(0,n-C.len-s)),{pieces:i,order:a,milestones:o}}function Hf(e){e>>>=0;let t=[];for(let n=0;n<Rf.maxTries;n++){let r=Vf(gf(_f(e^0x51ed1e55,n)));if(!r){t.push(`selection: a required set piece never fitted`);continue}let i=df(r.pieces,{endless:!0}),a=kf(i,{endless:!0});if(a.ok)return{seed:e,attempt:n,order:r.order,pieces:r.pieces,milestones:r.milestones,T:i,stats:a.stats,failures:t};t.push(a.errors[0])}throw Error(`no valid endless track for seed ${e} in ${Rf.maxTries} tries`)}var Uf=0,Wf=0,G={},Gf=0,Kf=[],qf=[],Jf={},Yf={},Xf=[],Zf=[],Qf=[],$f={},ep=[],tp=[],np=[],rp=[],ip=[],ap={mode:`classic`,seed:null,order:[],pieces:[],layout:[],attempt:0},op=(e,t)=>{e.length=0;for(let n of t)e.push(n)},sp=(e,t)=>{for(let t of Object.keys(e))delete e[t];Object.assign(e,t)};function cp(e,t={}){Uf=e.TRACK_LENGTH,Wf=e.FINISH_S,sp(G,e.TUNNEL),Gf=2*Math.PI*G.R,op(Kf,e.PROFILE),op(qf,e.BENDS),sp(Jf,e.LOOP),sp(Yf,e.FORK),op(Xf,e.LAUNCHES),op(Zf,e.GAPS),op(Qf,e.BOXES),sp($f,e.HIGH_JUMP||{s0:-1,s1:-1}),op(ep,e.PADS),op(tp,e.TARGETS),op(np,e.COMMS),op(rp,e.ALERTS),op(ip,e.MARKS),sp(ap,{mode:`classic`,seed:null,order:[],pieces:[],attempt:0,...t,layout:e.layout}),Xp(),Qp()}function lp(){return df(cf.map(e=>({id:e,fill:0})))}function up(){cp(lp(),{mode:`classic`,order:[...cf]})}function dp(e){let t=Lf(e);return cp(t.T,{mode:`random`,seed:t.seed,order:t.order,pieces:t.pieces,attempt:t.attempt}),t}function fp(e){let t=Hf(e);return cp(t.T,{mode:`endless`,seed:t.seed,order:t.order,pieces:t.pieces,attempt:t.attempt,milestones:t.milestones}),t}function pp(){return lp()}function mp(){cp(pp(),{mode:`classic`,order:[...cf],tutorial:!0})}function hp(){return ap.mode===`classic`}function gp(){return{TRACK_LENGTH:Uf,FINISH_S:Wf,TUNNEL_C:Gf,LOOP_HEIGHT:Yp,TUNNEL:{...G},LOOP:{...Jf},FORK:{...Yf},HIGH_JUMP:{...$f},PROFILE:[...Kf],BENDS:[...qf],LAUNCHES:[...Xf],GAPS:[...Zf],BOXES:[...Qf],PADS:[...ep],TARGETS:[...tp],COMMS:[...np],ALERTS:[...rp],MARKS:[...ip],TRACK_INFO:{...ap},frame:{NF:Rp,FC:zp,FR:Bp,FU:Vp,FF:Hp,FPSI:Up},LX:qp.slice(),LY:Jp.slice()}}function _p(e){Uf=e.TRACK_LENGTH,Wf=e.FINISH_S,Gf=e.TUNNEL_C,Yp=e.LOOP_HEIGHT,sp(G,e.TUNNEL),sp(Jf,e.LOOP),sp(Yf,e.FORK),sp($f,e.HIGH_JUMP),op(Kf,e.PROFILE),op(qf,e.BENDS),op(Xf,e.LAUNCHES),op(Zf,e.GAPS),op(Qf,e.BOXES),op(ep,e.PADS),op(tp,e.TARGETS),op(np,e.COMMS),op(rp,e.ALERTS),op(ip,e.MARKS),sp(ap,e.TRACK_INFO),{NF:Rp,FC:zp,FR:Bp,FU:Vp,FF:Hp,FPSI:Up}=e.frame,qp.set(e.LX),Jp.set(e.LY)}function vp(){try{if(typeof location<`u`&&typeof URLSearchParams<`u`){let e=new URLSearchParams(location.search);if(e.has(`seed`))return{mode:`random`,seed:e.get(`seed`)>>>0};if(e.has(`endless`))return{mode:`endless`,seed:e.get(`endless`)>>>0};if(e.get(`track`)===`classic`)return{mode:`classic`};let t=null;try{t=localStorage.getItem(`nr.track`)}catch{}if(e.get(`track`)===`endless`||!e.has(`track`)&&t===`endless`)return{mode:`endless`,seed:vf()};if(e.get(`track`)===`random`||t===`random`)return{mode:`random`,seed:vf()}}else if(typeof process<`u`&&{}.ENDLESS_SEED)return{mode:`endless`,seed:{}.ENDLESS_SEED>>>0};else if(typeof process<`u`&&{}.TRACK_SEED)return{mode:`random`,seed:{}.TRACK_SEED>>>0}}catch{}return{mode:`classic`}}function yp(e){for(let t=0;t<Kf.length-1;t++){let[n,r]=Kf[t],[i,a]=Kf[t+1];if(e<=i){if(e<=n)return r;let t=(e-n)/(i-n);return r+(a-r)*(.5-.5*Math.cos(Math.PI*t))}}return Kf[Kf.length-1][1]}function bp(e){return e>=G.s0&&e<=G.s1}function xp(e){if(e>=G.s0&&e<=G.s1)return 1;let t=0;return e<G.s0&&e>G.s0-Qd.in?t=(e-(G.s0-Qd.in))/Qd.in:e>G.s1&&e<G.s1+Qd.out&&(t=(G.s1+Qd.out-e)/Qd.out),t*t*(3-2*t)}var Sp=e=>Math.abs(e)<1e-6?1-e*e/6:Math.sin(e)/e;function Cp(e){for(let t of Zf)if(e>t.s0&&e<t.s1)return!1;for(let t of Xf)if(e>t.g0&&e<t.g1)return!1;return!0}function wp(e){return e>=Jf.s0&&e<Jf.s1}function Tp(e){let t=Yf;if(e<=t.s0||e>=t.s1)return 0;let n=Math.min(1,(e-t.s0)/t.ramp,(t.s1-e)/t.ramp);return .5-.5*Math.cos(Math.PI*n)}function Ep(e){let t=Tp(e);if(t<=0)return 0;let n=Math.min(1,t/.35);return Yf.median*n*n*(3-2*n)}function Dp(e){let t=Tp(e);if(t<=0)return 0;let n=Math.min(1,t/.35);return(Yf.median+Xd)*n*n*(3-2*n)}function Op(e,t,n){let r=Dp(e);return!n||r<=0?t:n===`high`?Math.min(t,-r):Math.max(t,r)}function kp(e){let t=Gf;return((e+t/2)%t+t)%t-t/2}function Ap(e,t,n,r){if(bp(t)&&e.kind===`glitch`){let t=(e.u0+e.u1)/2,i=(e.u1-e.u0)/2;return Math.abs(kp(n-t))<=i+r}return n>=e.u0-r&&n<=e.u1+r}function jp(e,t){return e.kind===`ramp`?e.top*Math.min(1,Math.max(0,(t-e.s0)/(e.s1-e.s0))):e.top}var Mp=.45;function Np(e,t,n){let r=Cp(e)?0:-1/0;for(let i of Qf){if(e<i.s0||e>i.s1||!Ap(i,e,t,.225))continue;let a=jp(i,e);n>=a-Mp&&a>r&&(r=a)}return r}function Pp(e,t,n,r){for(let i of Qf)if(i!==r&&!(e<i.s0-.45||e>i.s1+.45)&&Ap(i,e,t,.45)&&n<jp(i,e)-Mp)return i;return null}function Fp(e,t){if(bp(e))return kp(t);let n=7-Xd;return Math.max(-n,Math.min(n,t))}var Ip=.5,Lp=-800,Rp=0,zp,Bp,Vp,Hp,Up;function Wp(e){let t=0;for(let n of qf){if(e<=n.s0)continue;let r=n.angle*Math.PI/180,i=n.s1-n.s0,a=Math.min(1,(e-n.s0)/i);t+=r*(a-Math.sin(2*Math.PI*a)/(2*Math.PI))}return t}function Gp(e){for(let t of qf){if(e<=t.s0||e>=t.s1)continue;let n=(e-t.s0)/(t.s1-t.s0);return Math.sign(t.angle)*(16*Math.PI/180)*(.5-.5*Math.cos(2*Math.PI*n))}return 0}var Kp=4e3,qp=new Float64Array(4001),Jp=new Float64Array(4001),Yp=0;function Xp(){let e=.18,t=t=>{let n=Math.min(1,t/e,(1-t)/e);return n*n*(3-2*n)},n=0,r=[];for(let e=0;e<=Kp;e++)r.push(t(e/Kp));for(let e=0;e<Kp;e++)n+=(r[e]+r[e+1])/2;let i=(Jf.s1-Jf.s0)/Kp,a=0,o=0,s=0;for(let e=0;e<Kp;e++){let t=2*Math.PI*(r[e]+r[e+1])/2/n,c=a+t/2;o+=Math.cos(c)*i,s+=Math.sin(c)*i,a+=t,qp[e+1]=o,Jp[e+1]=s}Yp=Math.max(...Jp)}function Zp(e){let t=Math.max(0,Math.min(1,(e-Jf.s0)/(Jf.s1-Jf.s0))),n=Math.min(3999,Math.floor(t*Kp)),r=t*Kp-n;return[qp[n]+(qp[n+1]-qp[n])*r,Jp[n]+(Jp[n+1]-Jp[n])*r,Jf.drift*(t-Math.sin(2*Math.PI*t)/(2*Math.PI))]}function Qp(){let e=Uf+900;Rp=Math.ceil((e-Lp)/Ip)+1,zp=new Float64Array(Rp*3),Bp=new Float64Array(Rp*3),Vp=new Float64Array(Rp*3),Hp=new Float64Array(Rp*3),Up=new Float64Array(Rp);let t=0,n=800,r=null;for(let e=0;e<Rp;e++){let i=Lp+e*Ip,a=Wp(i);Up[e]=a;let o=-Math.sin(a),s=-Math.cos(a),c=Math.cos(a),l=-Math.sin(a),u=t,d=yp(i),f=n;if(i>Jf.s0&&i<Jf.s1+Ip){r||(r={x:t,z:n,fx:o,fz:s,rx:c,rz:l});let[e,a,p]=Zp(i);u=r.x+r.fx*e+r.rx*p,f=r.z+r.fz*e+r.rz*p,d+=a}zp[e*3]=u,zp[e*3+1]=d,zp[e*3+2]=f;let p=i+Ip;if(p>Jf.s0&&p<Jf.s1+Ip){r||(r={x:t,z:n,fx:o,fz:s,rx:c,rz:l});let[e,,i]=Zp(p);p>=Jf.s1&&(t=r.x+r.fx*e+r.rx*i,n=r.z+r.fz*e+r.rz*i)}else{let e=Wp(i+Ip/2);t+=-Math.sin(e)*Ip,n+=-Math.cos(e)*Ip}}for(let e=0;e<Rp;e++){let t=Lp+e*Ip,n=Math.max(0,e-1),r=Math.min(Rp-1,e+1),i=zp[r*3]-zp[n*3],a=zp[r*3+1]-zp[n*3+1],o=zp[r*3+2]-zp[n*3+2],s=Math.hypot(i,a,o);i/=s,a/=s,o/=s,Hp[e*3]=i,Hp[e*3+1]=a,Hp[e*3+2]=o;let c=Up[e],l=Math.cos(c),u=-Math.sin(c);if(t>Jf.s0-Ip&&t<Jf.s1+Ip){let t=l*i+u*o,n=l-t*i,r=-t*a,s=u-t*o,c=Math.hypot(n,r,s);n/=c,r/=c,s/=c,Bp[e*3]=n,Bp[e*3+1]=r,Bp[e*3+2]=s,Vp[e*3]=r*o-s*a,Vp[e*3+1]=s*i-n*o,Vp[e*3+2]=n*a-r*i}else{let n=Gp(t),r=Math.cos(n),i=Math.sin(n);Bp[e*3]=l*r,Bp[e*3+1]=i,Bp[e*3+2]=u*r,Vp[e*3]=-l*i,Vp[e*3+1]=r,Vp[e*3+2]=-u*i}}}var $p={C:[0,0,0],R:[1,0,0],U:[0,1,0],F:[0,0,-1],psi:0};function em(e,t=$p){let n=(e-Lp)/Ip,r=0;n<0?(r=n*Ip,n=0):n>Rp-1&&(r=(n-(Rp-1))*Ip,n=Rp-1);let i=Math.min(Rp-2,Math.floor(n)),a=n-i;for(let e=0;e<3;e++){let n=i*3+e,o=n+3;t.C[e]=zp[n]+(zp[o]-zp[n])*a+(Hp[n]+(Hp[o]-Hp[n])*a)*r,t.R[e]=Bp[n]+(Bp[o]-Bp[n])*a,t.U[e]=Vp[n]+(Vp[o]-Vp[n])*a,t.F[e]=Hp[n]+(Hp[o]-Hp[n])*a}let o=Math.hypot(t.R[0],t.R[1],t.R[2]),s=Math.hypot(t.U[0],t.U[1],t.U[2]),c=Math.hypot(t.F[0],t.F[1],t.F[2]);for(let e=0;e<3;e++)t.R[e]/=o,t.U[e]/=s,t.F[e]/=c;return t.psi=Up[i]+(Up[i+1]-Up[i])*a,t}function tm(e,t,n=4){let r=[],i={C:[0,0,0],R:[1,0,0],U:[0,1,0],F:[0,0,-1],psi:0};for(let a=e;a<=t;a+=n)em(a,i),r.push([i.C[0],i.C[2],7+Yf.spread*Tp(a),a]);return r}var nm={C:[0,0,0],R:[1,0,0],U:[0,1,0],F:[0,0,-1],psi:0};function rm(e,t,n,r){r=r||{p:[0,0,0],up:[0,1,0],right:[1,0,0]};let i=em(e,nm),a=i.C,o=i.R,s=i.U;if(bp(e)){let e=G.R,i=t/e,c=Math.sin(i),l=Math.cos(i),u=e-n;for(let t=0;t<3;t++)r.p[t]=a[t]+s[t]*e+o[t]*c*u-s[t]*l*u,r.up[t]=-o[t]*c+s[t]*l,r.right[t]=o[t]*l+s[t]*c}else if(xp(e)>0){let i=t*(xp(e)/G.R),c=Math.sin(i),l=Math.cos(i),u=t*Sp(i),d=t*Math.sin(i/2)*Sp(i/2);for(let e=0;e<3;e++)r.p[e]=a[e]+o[e]*(u-n*c)+s[e]*(d+n*l),r.up[e]=-o[e]*c+s[e]*l,r.right[e]=o[e]*l+s[e]*c}else{let i=t,c=n,l=Tp(e);if(l>0){let e=Math.max(-1,Math.min(1,t/Yf.median));i=t+e*Yf.spread*l,c=n+l*(Yf.hi*(1-e)/2+Yf.lo*(1+e)/2)}for(let e=0;e<3;e++)r.p[e]=a[e]+o[e]*i+s[e]*c,r.up[e]=s[e],r.right[e]=o[e]}if(r.fwd)for(let e=0;e<3;e++)r.fwd[e]=i.F[e];return r}{let e=vp();if(e.mode===`random`)try{dp(e.seed)}catch(e){console.warn(`random track failed, using the classic race:`,e.message),up()}else if(e.mode===`endless`)try{fp(e.seed)}catch(e){console.warn(`endless track failed, using the classic race:`,e.message),up()}else up()}var im=e=>1-(1-e)**3;function am(e){return e=Math.max(0,e),{dur:Math.min(W.dashTimeMax,W.dashTime*Math.sqrt(Math.max(1,e/W.dashRef)))}}function om(e){let t=(e+1)*0x9e3779b1%4294967296;t=(t^t>>>13)*0x4bf19f61%4294967296;let n=((t^t>>>16)>>>0)/4294967296;return W.ringPeriod*(1+W.ringJitter*(2*n-1))}var sm=class{constructor(){this.reset()}reset(){this.endless=ap.mode===`endless`,this.p={s:0,u:0,h:0,vh:0,grounded:!0,mode:`run`,stumbleT:0,invulnT:0,attackCd:0,nitro:0,nitroT:0,padT:0,dash:null,hold:null,leap:null,ghost:null,fallT:0,fallGap:null,speed:0,lean:0,steer:0,route:null},this.targets=tp.map((e,t)=>({...e,id:t,state:`live`,quality:null,period:e.milestone?om(t)*Yd(e.milestone)/W.ringPeriod:om(t)})),this.padsHit=new Set,this.hurdlesCleared=new Set,this.routesTaken=[],this.commsShown=new Set,this.alertsShown=new Set,this.time=0,this.ringTarget=null,this.ringT0=0,this.running=!1,this.finished=!1,this.events=[],this.stats={perfect:0,great:0,good:0,miss:0,nitros:0,pads:0,bumps:0,falls:0,leaps:0,hurdles:0,topSpeed:0,chain:[],time:0},this.endless&&(Object.assign(this.stats,{endless:!0,distance:0,bonus:0,chains:[],deaths:0,revives:0,endedBy:null}),this.milestone=0,this.fatal=null,this.revivesLeft=qd.revives,this.grace=null,this.safe=[])}die(e,t){let n=this.p;this.fatal={kind:e,s:n.s,at:this.time,[e]:t},this.stats.deaths++,n.mode=`dead`,n.dash=null,n.hold=null,n.leap=null,n.vh=0,n.nitroT=0,n.padT=0,this.emit(`fatal`,{kind:e,box:e===`box`?t:null,gap:e===`gap`?t:null,canRevive:this.revivesLeft>0})}canRevive(){return!!(this.endless&&this.fatal&&this.revivesLeft>0&&!this.finished)}revive(){if(!this.canRevive())return!1;let e=this.fatal,t=this.p,n=e.kind===`box`?e.box.s0:e.gap.s0,r=e.kind===`box`?e.box.s1:e.gap.s1,i=null;for(let e=this.safe.length-1;e>=0;e--)if(this.safe[e].s<=n-qd.reviveBack){i=this.safe[e];break}return i||(i={s:Math.max(0,n-qd.reviveBack),u:Fp(n,this.safe.length?this.safe[0].u:0),h:0}),this.revivesLeft--,this.stats.revives++,this.fatal=null,Object.assign(t,{s:i.s,u:i.u,h:i.h,vh:0,grounded:!0,mode:`run`,dash:null,hold:null,leap:null,ghost:null,stumbleT:0,invulnT:0,attackCd:0,nitroT:0,padT:0,fallT:0,fallGap:null,speed:0}),this.grace={untilS:r+2},this.safe=this.safe.filter(e=>e.s<=i.s),this.ringTarget=null,this.syncRing(),this.emit(`revive`,{s:t.s,from:e}),!0}endRun(){this.endless&&!this.finished&&(this.stats.endedBy=this.fatal?`fatal`:this.stats.endedBy,this.finishRace())}inGrace(){return!!(this.grace&&this.p.s<this.grace.untilS)}chainResult(e){let t=this.targets.filter(t=>t.milestone===e.milestone),n=t.filter(e=>e.state===`hit`).length,r=n===t.length,i=r?qd.chainBonus*t.length:0;this.stats.bonus+=i,this.stats.chains.push({k:e.milestone,n:t.length,hits:n,clear:r,bonus:i}),this.emit(r?`chainClear`:`chainFail`,{milestone:e.milestone,n:t.length,hits:n,bonus:i,target:e})}emit(e,t={}){this.events.push({type:e,...t})}runSpeed(){let e=this.p,t=e.nitroT>0,n=e.padT>0,r=t&&n?Kd.padNitroSpeed:t?Kd.nitroSpeed:n?Kd.padSpeed:W.baseSpeed;return Math.max(W.baseSpeed,r)}speedMult(){return this.runSpeed()/W.baseSpeed}stumbleFactor(){let e=this.p;if(e.stumbleT<=0)return 1;let t=1-e.stumbleT/W.stumbleTime;return W.stumbleSpeed+(1-W.stumbleSpeed)*t*t}forwardSpeed(){return this.runSpeed()*this.stumbleFactor()}jump(){let e=this.p;return!this.running||e.mode!==`run`||!e.grounded||wp(e.s)?!1:(e.vh=W.jumpVel,e.grounded=!1,this.emit(`jump`),!0)}useNitro(){let e=this.p;return!this.running||e.mode===`finish`||e.mode===`dead`||e.nitro<1-1e-6||e.nitroT>0?!1:(e.nitro=0,e.nitroT=Kd.nitroDuration,this.stats.nitros++,this.emit(`nitro`),!0)}nextTarget(){let e=this.p,t=e.mode===`hold`,n=t&&e.hold&&e.hold.target?e.hold.target.milestone:void 0,r=null,i=1/0;for(let a of this.targets){if(a.state!==`live`)continue;let o=a.s-e.s;o<-.8||o>W.lockRange&&!(t&&a.finalChain&&a.milestone===n)||e.s<Jf.s1&&a.s>Jf.s0&&e.s>Jf.s0-W.lockRange||(o<i-1?(r=a,i=o):Math.abs(o-i)<=1&&r&&this.latDist(a)<this.latDist(r)&&(r=a))}return r}latDist(e){let t=bp(e.s)?kp(e.u-this.p.u):e.u-this.p.u;return Math.abs(t)}syncRing(){let e=this.nextTarget();return e!==this.ringTarget&&(e&&this.ringTarget&&e.group&&e.group===this.ringTarget.group&&this.ringTarget.state===`live`||(this.ringT0=this.time),this.ringTarget=e),e}ringTiming(){let e=this.ringTarget?this.ringTarget.period:W.ringPeriod,t=this.time-this.ringT0,n;if(t<e)n=t-e;else{let r=(t-e)%e;n=r<=e/2?r:r-e}return{e:t,signed:n,err:Math.abs(n),phase:t<e?t/e:(t-e)%e/e}}gradeErr(e){let t=W.windows;return e<=t.perfect+1e-9?`perfect`:e<=t.great+1e-9?`great`:e<=t.good+1e-9?`good`:`miss`}attack(){let e=this.p;if(!this.running||e.mode!==`run`&&e.mode!==`hold`||e.attackCd>0)return null;e.attackCd=.28;let t=this.syncRing();if(!t)return this.emit(`whiff`),`whiff`;let{signed:n,err:r}=this.ringTiming(),i=this.gradeErr(r);return i===`miss`?(this.resolveMiss(t,!0,n<0?`early`:`late`),`miss`):(this.resolveHit(t,i),i)}resolveHit(e,t){let n=this.p;e.state=`hit`,e.quality=t,this.stats[t]++,e.finalChain&&this.stats.chain.push(t);let r=Kd.nitroGain[t]*(e.type===`charge`?W.chargeNitroMult:1);n.nitro=Math.min(1,n.nitro+r),this.dropGroup(e);let i=n.mode===`hold`,a,o=e.u,s,c;if(e.finalChain)a=e.s,s=(e.onTop||0)+W.chainHoldH,c=i?W.chainDashTime:am(a-n.s).dur,e.hitS=e.s,e.hitU=e.u,e.hitH=e.onTop||0;else{a=e.s+W.dashLen[e.type],s=Math.max(0,Np(a,o,(e.onTop||0)+.5)),isFinite(s)||(s=0);for(let e=0;e<6;e++){let e=Pp(a,o,s);if(!e)break;a=e.s1+Xd+.6,s=Math.max(0,Np(a,o,s+.5))}c=am(a-n.s).dur,e.hitS=a,e.hitU=o,e.hitH=s}n.dash={t:0,dur:c,s0:n.s,u0:n.u,h0:n.h,s1:a,u1:o,h1:s,target:e,contact:!1,chain:!!e.finalChain,fromHold:i},n.hold=null,n.mode=`dash`,n.vh=0,n.grounded=!1,n.stumbleT=0,this.emit(`attack`,{target:e,quality:t,gain:r,dur:c,fromHold:i})}resolveMiss(e,t,n){let r=this.p;if(e.state=`miss`,e.quality=`miss`,this.stats.miss++,e.finalChain&&this.stats.chain.push(`miss`),this.dropGroup(e),e.finisher){this.emit(`miss`,{target:e,pressed:t,why:n,stumble:!1}),this.finishRace();return}if(e.finalChain&&e.chainLast&&e.milestone){this.emit(`miss`,{target:e,pressed:t,why:n,stumble:!1,advance:!0}),this.chainResult(e),this.chainAdvance(e);return}if(e.finalChain){this.emit(`miss`,{target:e,pressed:t,why:n,stumble:!1,advance:!0}),this.chainAdvance(e);return}let i=this.latDist(e)<=W.lateralReach&&Math.abs((e.onTop||0)-r.h)<=W.verticalReach+.5,a=!this.endless&&(t||i);a&&this.startStumble(),this.emit(`miss`,{target:e,pressed:t,why:n,stumble:a})}chainAdvance(e){let t=this.p,n=t.mode===`hold`,r=e.s,i=(e.onTop||0)+W.chainHoldH,a=n?W.chainDashTime:am(Math.max(0,r-t.s)).dur;t.dash={t:0,dur:a,s0:t.s,u0:t.u,h0:t.h,s1:r,u1:e.u,h1:i,target:e,contact:!1,chain:!0,fromHold:n,missed:!0},t.hold=null,t.leap=null,t.mode=`dash`,t.vh=0,t.grounded=!1,t.stumbleT=0,this.emit(`chainAdvance`,{target:e,dur:a,fromHold:n})}dropGroup(e){if(e.group)for(let t of this.targets)t!==e&&t.group===e.group&&t.state===`live`&&(t.state=`gone`,this.emit(`targetGone`,{target:t}))}startStumble(){let e=this.p;return e.invulnT>0||this.endless?!1:(e.stumbleT=W.stumbleTime,e.invulnT=W.stumbleTime+.25,e.nitroT=Math.min(e.nitroT,e.nitroT),this.emit(`stumble`),!0)}start(){this.running=!0,this.emit(`go`)}update(e,t){if(!this.running||this.finished||this.endless&&this.fatal)return;let n=e;for(;n>1e-6;){let e=Math.min(.008333333333333333,n);if(this.step(e,t),n-=e,this.finished||this.endless&&this.fatal)break}}step(e,t){let n=this.p;this.time+=e,n.attackCd=Math.max(0,n.attackCd-e),n.invulnT=Math.max(0,n.invulnT-e),n.stumbleT=Math.max(0,n.stumbleT-e),n.nitroT>0&&(n.nitroT-=e,n.nitroT<=0&&(n.nitroT=0,this.emit(`nitroEnd`))),n.padT>0&&(n.padT-=e,n.padT<=0&&(n.padT=0,this.emit(`padEnd`)));let r=n.s;if(n.mode===`dash`?this.stepDash(e):n.mode===`hold`?this.stepHold(e):n.mode===`leap`?this.stepLeap(e):n.mode===`fall`?this.stepFall(e):n.mode===`run`&&this.stepRun(e,t),!(this.endless&&this.fatal)){n.speed=n.mode===`dash`?n.dash?(n.dash.s1-n.dash.s0)/n.dash.dur:0:n.mode===`hold`?0:n.mode===`leap`?n.leap?(n.leap.s1-n.leap.s0)/n.leap.dur:0:this.forwardSpeed(),n.mode===`run`&&(this.stats.topSpeed=Math.max(this.stats.topSpeed,n.speed)),this.checkTargets(r),this.syncRing(),this.checkPads(r);for(let e of np)!this.commsShown.has(e)&&n.s>=e.s&&(this.commsShown.add(e),this.emit(`comms`,{text:e.text}));for(let e of rp)!this.alertsShown.has(e)&&n.s>=e.s&&(this.alertsShown.add(e),this.emit(`alert`,{kind:e.kind}));this.endless&&this.stepEndless(),n.s>=Wf&&!this.finished&&(this.endless&&(this.stats.endedBy=`end`),this.finishRace())}}stepEndless(){let e=this.p,t=qd.milestoneEvery;for(;e.s>=(this.milestone+1)*t&&(this.milestone+1)*t<Wf;){let e=++this.milestone;this.emit(`milestone`,{k:e,s:e*t,n:Jd(e),tempo:Yd(e)})}if(e.mode===`run`&&e.grounded&&Cp(e.s)&&!Pp(e.s,e.u,e.h)&&!wp(e.s)){let t=this.safe[this.safe.length-1];(!t||e.s-t.s>=2)&&(this.safe.push({s:e.s,u:e.u,h:e.h}),this.safe.length>300&&this.safe.shift())}this.grace&&e.s>=this.grace.untilS&&e.mode===`run`&&(this.grace=null,this.emit(`graceEnd`))}finishRace(){if(this.finished)return;let e=this.p;this.endless&&(this.stats.distance=Math.floor(Math.max(0,Math.min(e.s,Wf)))),this.finished=!0,e.mode=`finish`,e.dash=null,this.stats.time=this.time,this.emit(`finish`,{time:this.time})}stepDash(e){let t=this.p,n=t.dash;n.t+=e;let r=Math.min(1,n.t/n.dur),i=im(r);t.s=n.s0+(n.s1-n.s0)*i;let a=bp(n.s0)?kp(n.u1-n.u0):n.u1-n.u0;if(t.u=Fp(t.s,n.u0+a*Math.min(1,i*1.6)),t.h=n.h0+(n.h1-n.h0)*i+(n.chain?0:Math.sin(Math.PI*r)*1.3),r>=1){if(n.contact||(n.contact=!0,n.missed||this.emit(`contact`,{target:n.target,quality:n.target.quality}),!n.missed&&n.target.chainLast&&n.target.milestone&&this.chainResult(n.target)),t.mode=`run`,t.dash=null,t.h=n.h1,t.vh=0,n.target.finisher){this.finishRace();return}if(n.chain){t.mode=`hold`,t.grounded=!1,t.hold={target:n.target,t:0,s:t.s,u:t.u,h:t.h},this.emit(`hold`,{target:n.target});return}let e=Np(t.s,t.u,t.h+.01);t.grounded=isFinite(e)&&Math.abs(e-t.h)<.05,this.emit(`dashEnd`)}}stepHold(e){let t=this.p,n=t.hold;n.t+=e,t.s=n.s,t.u=n.u,t.h=n.h,t.vh=0;let r=this.ringTarget;if(!r||r.state!==`live`||this.endless&&r.milestone!==n.target.milestone){n.t>.05&&this.resolveDrop();return}let{e:i}=this.ringTiming();i>r.period*W.chainHoldCycles+W.windows.good&&this.resolveMiss(r,!1,`late`)}resolveDrop(){let e=this.p;e.mode=`run`,e.hold=null,e.grounded=!1,e.vh=0}startLeap(e){let t=this.p;t.mode=`leap`,t.grounded=!1,t.vh=0,t.dash=null,t.leap={t:0,dur:W.leapTime,s0:t.s,s1:e.s1+W.leapLand,h0:Math.max(0,t.h),gap:e},this.stats.leaps++,this.emit(`leap`,{gap:e})}startLaunch(e){let t=this.p,n=Math.max(W.baseSpeed,this.runSpeed()),r=e.g1+e.land;t.mode=`leap`,t.grounded=!1,t.vh=0,t.dash=null,t.stumbleT=0,t.leap={t:0,dur:(r-t.s)/n,s0:t.s,s1:r,h0:Math.max(0,t.h),apex:e.apex,launch:e},this.emit(`launch`,{gap:e,dur:t.leap.dur})}stepLeap(e){let t=this.p,n=t.leap;n.t+=e;let r=Math.min(1,n.t/n.dur);t.s=n.s0+(n.s1-n.s0)*r,t.h=n.h0*(1-r)+(n.apex===void 0?W.leapApex:n.apex)*Math.sin(Math.PI*r),r>=1&&(t.mode=`run`,t.leap=null,t.h=0,t.vh=0,t.grounded=!0,this.emit(`land`,{impact:n.launch?14:9}))}stepFall(e){let t=this.p;t.fallT-=e,t.vh-=W.gravity*e,t.h+=t.vh*e,t.s+=W.baseSpeed*.25*e,t.fallT<=0&&this.endless?this.die(`gap`,t.fallGap):t.fallT<=0&&(t.s=t.fallGap.s1+3,t.h=0,t.vh=0,t.u=Fp(t.s,t.u),t.grounded=!0,t.mode=`run`,t.invulnT=0,this.startStumble(),this.emit(`respawn`))}stepRun(e,t){let n=this.p,r=t?t.steer:0;n.steer=r;let i=bp(n.s),a=r*(i?W.tunnelSteerSpeed:W.steerSpeed)*e,o=n.u+a;if(i&&n.s>G.s1-G.funnel){let t=(n.s-(G.s1-G.funnel))/G.funnel,r=7-Xd+(G.R*Math.PI-(7-Xd))*(1-t),i=kp(o);if(Math.abs(i)>r){let n=(Math.abs(i)-r)*.02**e;n=Math.min(n,(1-t)*(G.R*Math.PI-(7-Xd))*.5),o=Math.sign(i)*(r+n)}else o=i}o=Fp(n.s,o),n.ghost&&n.s>n.ghost.s1+1&&(n.ghost=null),(!Pp(n.s,o,n.h,n.ghost)||Pp(n.s,n.u,n.h,n.ghost))&&(n.u=o),i||(n.u=Fp(n.s,n.u)),this.keepRoute();{let t=n.s+this.forwardSpeed()*e,r=Xf.find(e=>t>e.g0-.5&&n.s<e.g1);if(r){this.startLaunch(r);return}}{let t=n.s+this.forwardSpeed()*e,r=Zf.find(e=>t>e.s0-.5&&n.s<e.s1);if(r&&(!this.endless||this.inGrace())){this.startLeap(r);return}}let s=n.s,c=!n.grounded;n.grounded||(n.vh-=W.gravity*e,n.h+=n.vh*e);let l=Np(n.s,n.u,n.h);if(n.grounded)l<n.h-.06?(n.grounded=!1,n.vh=0):n.h=l;else if(n.h<=l&&n.vh<=0){let e=-n.vh;n.h=l,n.vh=0,n.grounded=!0,this.emit(`land`,{impact:e})}if(!isFinite(l)&&n.h<-2.5){let e=Zf.find(e=>n.s>=e.s0-2&&n.s<=e.s1+2)||{s0:n.s,s1:n.s+4};n.mode=`fall`,n.fallT=W.fallRespawn,n.fallGap=e,this.stats.falls++,this.emit(`fall`);return}let u=this.forwardSpeed(),d=n.s+u*e,f=Pp(d,n.u,n.h,n.ghost);if(f&&this.endless){if(this.inGrace())n.ghost=f,n.s=d;else if(Pp(n.s,n.u,n.h,n.ghost)===f){let e=(f.u0+f.u1)/2;n.u=Fp(n.s,n.u<e?f.u0-Xd-.01:f.u1+Xd+.01),Pp(d,n.u,n.h,n.ghost)||(n.s=d)}else{n.s=Math.max(0,Math.min(d,f.s0-Xd-.01)),this.die(`box`,f);return}}else f?(n.s=Math.max(0,Math.min(d,f.s0-Xd-.01)),n.invulnT=0,this.startStumble(),this.stats.bumps++,this.emit(`bump`,{box:f}),n.ghost=f):n.s=d;if(n.s>s&&(c||!n.grounded)&&n.mode===`run`){for(let e of Qf)if((e.kind===`barrier`||e.kind===`glitch`)&&!(e===n.ghost||this.hurdlesCleared.has(e))&&!(s>e.s1||n.s<=e.s1)&&(bp(e.s0)&&e.kind===`glitch`?Math.abs(kp(n.u-(e.u0+e.u1)/2))<=(e.u1-e.u0)/2+.45:n.u>=e.u0-.45&&n.u<=e.u1+.45)&&n.h>=jp(e,e.s1)-.45){this.hurdlesCleared.add(e),this.stats.hurdles++;let t=Math.min(W.hurdleNitroGain,1-n.nitro);n.nitro=Math.min(1,n.nitro+W.hurdleNitroGain),this.emit(`hurdle`,{box:e,gain:t})}}n.lean+=(r-n.lean)*Math.min(1,e*8)}keepRoute(){let e=this.p;Tp(e.s)<=0?e.route=null:(e.route||(e.route=e.u<0||e.u===0&&e.steer<0?`high`:`low`,this.routesTaken.push(e.route),this.emit(`route`,{route:e.route})),e.u=Op(e.s,e.u,e.route))}steerInPlace(e,t){let n=this.p;if(n.mode!==`run`)return;n.steer=t;let r=Fp(n.s,n.u+t*(bp(n.s)?W.tunnelSteerSpeed:W.steerSpeed)*e);Pp(n.s,r,n.h,n.ghost)||(n.u=r),this.keepRoute(),n.lean+=(t-n.lean)*Math.min(1,e*8)}checkTargets(e){let t=this.p;if(t.mode===`dash`||t.mode===`fall`||t.mode===`hold`)return;let n=new Map;for(let e of this.targets)if(e.state===`live`&&t.s>e.s+.6){if(e.group){let t=n.get(e.group)||[];t.push(e),n.set(e.group,t)}else this.resolveMiss(e,!1,`passed`)}for(let e of n.values())e.sort((e,t)=>this.latDist(e)-this.latDist(t)),this.resolveMiss(e[0],!1,`passed`)}checkPads(e){let t=this.p;if(!(t.mode!==`run`||t.h>.6+this.surfaceUnder())){for(let n of ep)if(!this.padsHit.has(n)&&!(e<n.s-2.5&&t.s<n.s-2.5)&&!(t.s>n.s+3)&&t.s>=n.s-3&&t.s<=n.s+3){let e=bp(n.s)?kp(t.u-n.u):t.u-n.u;if(Math.abs(e)<=2.2){this.padsHit.add(n),t.padT=Kd.padDuration,this.stats.pads++;let e=Math.min(Kd.padNitroGain,1-t.nitro);t.nitro=Math.min(1,t.nitro+Kd.padNitroGain),this.emit(`pad`,{pad:n,gain:e})}}}}surfaceUnder(){return 0}progress(){return this.finished?1:Math.min(1,this.p.s/Wf)}},K={void:new V(`#07040d`),fog:new V(`#1a0b24`),floor:new V(`#130c1c`),gridWarm:new V(`#ff9a3c`),gridPink:new V(`#ff4fa8`),cyan:new V(`#38e8ff`),violet:new V(`#9b5cff`),magenta:new V(`#ff2bd6`),bugRed:new V(`#ff2a1a`),amber:new V(`#ffc21a`),hudOrange:new V(`#f5a623`)},cm={time:{value:0},fogColor:{value:K.fog.clone()},fogNear:{value:40},fogFar:{value:340}},lm=`
uniform vec3 fogColor; uniform float fogNear; uniform float fogFar;
varying float vFogDepth;
vec3 applyFog(vec3 c){ float f = smoothstep(fogNear, fogFar, vFogDepth); return mix(c, fogColor, f); }
`;function um({line:e=K.gridWarm,base:t=K.floor,cell:n=[14/6,3],halfW:r=7,edge:i=K.gridWarm,tunnel:a=!1,glow:o=1}={}){return new No({uniforms:{uLine:{value:e.clone()},uBase:{value:t.clone()},uEdge:{value:i.clone()},uCell:{value:new R(n[0],n[1])},uHalfW:{value:r},uTunnel:{value:+!!a},uGlow:{value:o},time:cm.time,fogColor:cm.fogColor,fogNear:cm.fogNear,fogFar:cm.fogFar},side:+!!a,vertexShader:`
      varying vec2 vUv; varying float vFogDepth;
      void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vFogDepth = -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`
      uniform vec3 uLine; uniform vec3 uBase; uniform vec3 uEdge; uniform vec2 uCell; uniform float uHalfW;
      uniform float uTunnel; uniform float uGlow; uniform float time;
      varying vec2 vUv;
      ${lm}
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      void main(){
        vec2 g = vUv / uCell;
        vec2 cellId = floor(g);
        vec2 f = abs(fract(g) - 0.5);
        vec2 w = fwidth(g);
        float lineX = smoothstep(0.5 - w.x*1.5, 0.5, f.x);
        float lineY = smoothstep(0.5 - w.y*1.5, 0.5, f.y);
        float ln = max(lineX, lineY);
        // grazing angles: lines thinner than a pixel merge into a glowing sheet;
        // fade them to their average coverage instead
        float wmax = max(w.x, w.y);
        ln = mix(ln, 0.06, smoothstep(0.08, 0.35, wmax));
        // tile variation like the reference's grey panels
        float h = hash(cellId);
        vec3 col = uBase * (0.75 + 0.5*h);
        if (h > 0.93) col += uBase * 0.9;               // a few lighter panels
        // travelling pulse along the track
        float pulse = smoothstep(0.0, 1.0, 1.0 - abs(fract(vUv.y/90.0 - time*0.35) - 0.5)*8.0);
        col += uLine * ln * (0.85 + 0.9*pulse) * uGlow;
        // soft glow around seams
        float soft = max(1.0 - f.x*2.0, 1.0 - f.y*2.0);
        col += uLine * pow(max(soft,0.0), 6.0) * 0.12 * uGlow;
        // edge rails
        if (uTunnel < 0.5) {
          float e = smoothstep(uHalfW - 0.5, uHalfW - 0.05, abs(vUv.x));
          col = mix(col, uEdge * 2.4, e);
        }
        gl_FragColor = vec4(applyFog(col), 1.0);
      }`})}function dm(e=K.amber,{dots:t=6,intensity:n=1.4,emblem:r=null}={}){return new No({uniforms:{uColor:{value:e.clone()},uDots:{value:t},uInt:{value:n},uEmblem:{value:r},uHasEmblem:{value:+!!r},uFlash:{value:0},time:cm.time,fogColor:cm.fogColor,fogNear:cm.fogNear,fogFar:cm.fogFar},vertexShader:`
      varying vec3 vW; varying vec3 vN; varying vec2 vUv; varying float vFogDepth;
      void main(){
        vec4 wp = modelMatrix * vec4(position,1.0);
        #ifdef USE_INSTANCING
          wp = modelMatrix * instanceMatrix * vec4(position,1.0);
        #endif
        vW = wp.xyz; vN = normalize(mat3(modelMatrix) * normal); vUv = uv;
        vec4 mv = viewMatrix * wp; vFogDepth = -mv.z; gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uColor; uniform float uDots; uniform float uInt; uniform sampler2D uEmblem; uniform float uHasEmblem; uniform float uFlash; uniform float time;
      varying vec3 vW; varying vec3 vN; varying vec2 vUv;
      ${lm}
      float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3,289.1)))*43758.5453); }
      void main(){
        vec3 n = abs(vN);
        vec2 p = n.x > 0.5 ? vW.zy : (n.y > 0.5 ? vW.xz : vW.xy);
        vec2 g = p * uDots;
        vec2 f = fract(g) - 0.5;
        float dot_ = smoothstep(0.42, 0.18, max(abs(f.x), abs(f.y)));
        float flick = 0.75 + 0.25*sin(time*3.0 + hash(floor(g/7.0))*30.0);
        // horizontal bands like the reference walls
        float band = 0.55 + 0.45*smoothstep(0.2, 0.8, fract(p.y*0.35 + hash(floor(p*0.5))*0.3));
        vec3 col = uColor * (0.35 + dot_ * 0.9 * flick * band) * uInt;
        // edges glow hotter
        vec2 e = abs(vUv - 0.5) * 2.0;
        float edge = smoothstep(0.86, 1.0, max(e.x, e.y));
        col += uColor * edge * 1.6;
        if (uHasEmblem > 0.5 && n.z > 0.5) {
          vec4 em = texture2D(uEmblem, vUv);
          col = mix(col, uColor * 0.12, em.a * 0.92);
        }
        col += vec3(1.0) * uFlash;
        gl_FragColor = vec4(applyFog(col), 1.0);
      }`})}function fm(e=K.violet){return new No({transparent:!0,depthWrite:!1,blending:2,uniforms:{uColor:{value:e.clone()},uBoost:{value:0},time:cm.time,fogColor:cm.fogColor,fogNear:cm.fogNear,fogFar:cm.fogFar},vertexShader:`
      varying vec2 vUv; varying float vFogDepth;
      void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vFogDepth = -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`
      uniform vec3 uColor; uniform float uBoost; uniform float time; varying vec2 vUv;
      ${lm}
      void main(){
        vec2 p = vUv * vec2(1.0, 3.0);
        float y = fract(p.y + time*2.2);
        float x = abs(vUv.x - 0.5);
        float chev = smoothstep(0.12, 0.0, abs(y - 0.55 + x*1.1)) ;
        float frame = smoothstep(0.44, 0.5, max(abs(vUv.x-0.5), abs(vUv.y-0.5)));
        float a = chev * 1.6 + frame * 0.8 + 0.12;
        vec3 col = uColor * a * (1.0 + uBoost*2.0) + vec3(1.0)*chev*0.35;
        float fade = 1.0 - smoothstep(fogNear, fogFar, vFogDepth);
        gl_FragColor = vec4(col * fade, 1.0);
      }`})}function pm(){return new No({uniforms:{time:cm.time,fogColor:cm.fogColor,fogNear:{value:60},fogFar:{value:620}},vertexShader:`
      varying vec3 vW; varying vec3 vN; varying float vFogDepth; varying vec3 vSeed; varying vec3 vLocal; varying float vTop;
      void main(){
        mat4 m = modelMatrix;
        #ifdef USE_INSTANCING
          m = modelMatrix * instanceMatrix;
        #endif
        vec4 wp = m * vec4(position,1.0);
        vW = wp.xyz; vN = normalize(mat3(m) * normal); vLocal = position;
        vSeed = vec3(m[3][0], m[3][1], m[3][2]);
        vTop = m[3][1] + length(m[1].xyz);
        vec4 mv = viewMatrix * wp; vFogDepth = -mv.z; gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float time; varying vec3 vW; varying vec3 vN; varying vec3 vSeed; varying vec3 vLocal; varying float vTop;
      ${lm}
      float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
      void main(){
        vec3 n = abs(vN);
        float sd = hash(vSeed.xz);
        vec3 facade = mix(vec3(0.035,0.03,0.07), vec3(0.06,0.03,0.08), sd);
        vec3 col = facade;
        if (n.y < 0.5) {
          vec2 p = vec2(n.x > 0.5 ? vW.z : vW.x, vW.y);
          vec2 g = p / vec2(2.2, 3.0);
          vec2 id = floor(g); vec2 f = fract(g);
          float win = step(0.18, f.x) * step(f.x, 0.82) * step(0.25, f.y) * step(f.y, 0.75);
          float lit = step(0.62 + sd*0.2, hash(id + vSeed.xz));
          vec3 wc = sd < 0.33 ? vec3(0.2,0.85,1.0) : (sd < 0.66 ? vec3(1.0,0.35,0.8) : vec3(1.0,0.66,0.3));
          col += wc * win * lit * (0.55 + 0.45*hash(id*1.7));
          // vertical neon trims on some towers
          float trim = smoothstep(0.92, 1.0, abs(fract((n.x>0.5?vW.z:vW.x)/14.0 + sd) - 0.5)*2.0);
          col += wc * trim * 0.8 * step(0.5, sd);
          // roof line
          col += wc * smoothstep(vTop - 0.9, vTop - 0.3, vW.y) * 1.4;
        } else {
          col = facade * 1.5;
        }
        gl_FragColor = vec4(applyFog(col), 1.0);
      }`})}function mm(e,t=2,n={}){return new di({color:e.clone().multiplyScalar(t),...n})}function hm(e,t=1,n={}){return new di({color:e.clone().multiplyScalar(t),transparent:!0,depthWrite:!1,blending:2,side:2,...n})}function gm(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);t.translate(128,128),t.strokeStyle=`#000`,t.lineJoin=`miter`,t.lineWidth=16,(e=>{t.beginPath();for(let n=0;n<6;n++){let r=Math.PI/3*n+Math.PI/6;t.lineTo(Math.cos(r)*e,Math.sin(r)*e)}t.closePath()})(92),t.stroke(),t.lineWidth=12,t.beginPath(),t.moveTo(0,-46),t.lineTo(40,-23),t.lineTo(40,23),t.lineTo(0,46),t.lineTo(-40,23),t.lineTo(-40,-23),t.closePath(),t.stroke(),t.beginPath(),t.moveTo(-40,-23),t.lineTo(0,0),t.lineTo(40,-23),t.moveTo(0,0),t.lineTo(0,46),t.stroke(),t.fillStyle=`#000`,t.fillRect(-110,-112,14,40),t.fillRect(-110,-64,14,14);let n=new Ca(e);return n.colorSpace=et,n}function _m(e={}){return um({line:K.gridWarm.clone().lerp(K.gridPink,.35),edge:K.gridWarm,...e})}function vm({waterY:e=-10,deepColor:t=new V(`#0A4A7A`),shoalColor:n=new V(`#16B5B8`)}={}){return new No({uniforms:{uWaterY:{value:e},uDeep:{value:t.clone()},uShoal:{value:n.clone()},time:cm.time,fogColor:cm.fogColor,fogNear:cm.fogNear,fogFar:cm.fogFar},vertexShader:`
      varying vec3 vW; varying float vFogDepth;
      void main(){
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vW = wp.xyz;
        vec4 mv = viewMatrix * wp; vFogDepth = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uWaterY; uniform vec3 uDeep; uniform vec3 uShoal; uniform float time;
      varying vec3 vW;
      ${lm}
      void main(){
        float wave = 0.5 + 0.5 * sin(vW.x * 0.08 + vW.z * 0.06 + time * 1.2);
        vec3 col = mix(uDeep, uShoal, wave * 0.35);
        gl_FragColor = vec4(applyFog(col), 1.0);
      }`})}function ym(){return pm()}function bm({color:e=K.amber,...t}={}){return dm(e,{dots:5,intensity:1.5,...t})}function xm(e=K.violet.clone().lerp(K.cyan,.25)){return fm(e)}function Sm(e={}){return um({line:new V(`#ffd84a`),base:new V(`#1c1426`),cell:[2*Math.PI*9.1/24,3.5],tunnel:!0,glow:.95,...e})}function Cm(){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`);t.fillStyle=`#05030a`,t.fillRect(0,0,1024,1024);let n=new Ca(e);return n.colorSpace=et,n.anisotropy=4,n.generateMipmaps=!0,n.minFilter=v,n}function wm(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Yr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Tm(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Tm(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Tm(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Pr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Em(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var Dm=`
uniform vec3 fogColor; uniform float fogNear; uniform float fogFar;
varying float vFogDepth;
// Distance fog into a hazy pink-violet, plus light-polluted glow low in the canyons.
vec3 applyCityFog(vec3 c, float wy){
  float f = smoothstep(fogNear, fogFar, vFogDepth);
  vec3 haze = mix(fogColor, vec3(0.36, 0.1, 0.27), 0.55);
  float low = smoothstep(-8.0, -110.0, wy) * 0.8;
  c = mix(c, vec3(0.3, 0.07, 0.2), low);
  return mix(c, haze, f);
}`,Om=[`#38e8ff`,`#ff3cc8`,`#ffa040`,`#9b6bff`,`#45ffb0`,`#ff4a3a`];function km(e){return new No({uniforms:{map:{value:e},time:cm.time,fogColor:cm.fogColor,fogNear:{value:70},fogFar:{value:700}},vertexShader:`
      attribute vec4 aStyle;  // tower: seed, palette, facade type, lit fraction (w >= 0)
                              // glow:  r, g, b, -1      sign: brightness, flicker seed, 0, -2
      attribute vec4 aUv;     // sign: atlas rect (u0, v0, du, dv)
      varying vec4 vUvR;
      varying vec3 vW; varying vec3 vN; varying vec3 vLocal; varying vec3 vScale;
      varying vec4 vStyle; varying float vTop; varying float vFogDepth; varying float vBack;
      varying vec3 vTan; varying float vSideX;
      void main(){
        mat4 m = modelMatrix * instanceMatrix;
        vec4 wp = m * vec4(position, 1.0);
        vW = wp.xyz; vN = normalize(mat3(m) * normal); vLocal = position; vBack = normal.z < -0.5 ? 1.0 : 0.0;
        // fix round 11: towers turn with the track, so the facade's horizontal
        // axis is the face's own tangent (was world z / x)
        vSideX = abs(normal.x) > 0.5 ? 1.0 : 0.0;
        vTan = normalize(mat3(m) * (vSideX > 0.5 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0)));
        vScale = vec3(length(m[0].xyz), length(m[1].xyz), length(m[2].xyz));
        vTop = m[3][1] + vScale.y;
        vStyle = aStyle; vUvR = aUv;
        vec4 mv = viewMatrix * wp; vFogDepth = -mv.z; gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float time; uniform sampler2D map;
      varying vec3 vW; varying vec3 vN; varying vec3 vLocal; varying vec3 vScale;
      varying vec4 vStyle; varying float vTop; varying vec4 vUvR; varying float vBack;
      varying vec3 vTan; varying float vSideX;
      ${Dm}
      float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
      vec3 pal(float i){
        i = mod(i, 6.0);
        return i < 0.5 ? vec3(0.22,0.9,1.0) : i < 1.5 ? vec3(1.0,0.24,0.78) : i < 2.5 ? vec3(1.0,0.6,0.22)
             : i < 3.5 ? vec3(0.6,0.42,1.0) : i < 4.5 ? vec3(0.28,1.0,0.68) : vec3(1.0,0.3,0.22);
      }
      void main(){
        if (vStyle.w < -1.5) {
          // neon sign / billboard: atlas cell across the box's front and back;
          // the back face runs u the other way so its text reads left-to-right
          // too (fix round 5: the title camera looks back at the signs' backs)
          float su = vBack > 0.5 ? 0.5 - vLocal.x : vLocal.x + 0.5;
          vec3 c = texture2D(map, vUvR.xy + vec2(su, vLocal.y) * vUvR.zw).rgb;
          float t = floor(time * 14.0 + vStyle.y * 50.0);
          float buzz = vStyle.y > 0.82 ? step(0.18, hash(vec2(t, vStyle.y * 13.0))) : 1.0;   // a few signs buzz
          c = c * c * vStyle.x * (0.35 + 0.65 * buzz) * 1.5;
          gl_FragColor = vec4(applyCityFog(c, vW.y), 1.0); return;
        }
        if (vStyle.w < -0.5) { gl_FragColor = vec4(applyCityFog(vStyle.xyz, vW.y), 1.0); return; }   // emissive bits
        float sd = vStyle.x, pi = vStyle.y, type = vStyle.z, litFrac = vStyle.w;
        vec3 n = abs(vN);
        vec3 A = pal(pi), B = pal(pi + 1.0 + floor(fract(sd * 7.7) * 4.0));
        vec3 warm = vec3(1.0, 0.8, 0.55);
        vec3 facade = mix(vec3(0.028,0.024,0.055), vec3(0.075,0.032,0.085), fract(sd * 3.1));
        vec3 col = facade;
        if (n.y > 0.5) {
          // roof deck: dark with a faint service grid
          vec2 g = fract(vW.xz / 4.0);
          col = facade * 1.3 + A * 0.05 * step(0.94, max(g.x, g.y));
        } else {
          float horiz = dot(vW, vTan);
          float fh = 3.2 + fract(sd * 5.3) * 0.8;
          float floorId = floor(vW.y / fh), fy = fract(vW.y / fh);
          float cw = 1.5 + fract(sd * 11.3) * 2.2;
          float colId = floor(horiz / cw), fx = fract(horiz / cw);
          float fl = hash(vec2(floorId, sd * 91.0));
          float darkFloor = step(fl, 0.18 + fract(sd * 13.1) * 0.3);        // whole floors dark
          float fullFloor = step(0.9, fl);                                    // whole floors lit
          vec3 floorCol = fl < 0.5 ? warm : (fl < 0.78 ? A : B);
          float cell = hash(vec2(colId, floorId) + sd * 17.0);
          float lit = (1.0 - darkFloor) * max(step(1.0 - litFrac, cell), fullFloor);
          float bright = 0.45 + 0.6 * hash(vec2(colId * 1.7, floorId * 0.3));
          if (type < 0.5) {
            // punched windows
            float win = step(0.2, fx) * step(fx, 0.8) * step(0.3, fy) * step(fy, 0.78);
            col += win * (lit * floorCol * bright * 0.75 + (1.0 - lit) * vec3(0.03, 0.03, 0.07));
          } else if (type < 1.5) {
            // glass curtain wall: sky + city reflection, mullions, dim interiors
            vec3 V = normalize(vW - cameraPosition), N = normalize(vN);
            vec3 R = reflect(V, N);
            vec3 refl = mix(vec3(0.5, 0.14, 0.36), vec3(0.035, 0.02, 0.085), smoothstep(-0.05, 0.45, R.y));
            refl += vec3(1.0, 0.4, 0.7) * pow(max(0.0, 1.0 - abs(R.y - 0.02) * 6.0), 3.0) * 0.35;
            float streak = step(0.93, hash(vec2(floor(horiz * 0.5), floor(vW.y * 0.08))));
            refl += A * streak * 0.15;
            float fres = 0.3 + 0.55 * pow(clamp(1.0 - abs(dot(V, N)), 0.0, 1.0), 3.0);
            col = mix(facade * 0.6, refl * 0.8, fres);
            float mull = max(step(0.95, fx), step(0.93, fy));
            col += floorCol * lit * 0.22 * bright * (1.0 - mull);
            col = mix(col, facade * 0.45, mull * 0.85);
          } else if (type < 2.5) {
            // emissive LED panel bands that slowly pulse along the facade
            float win = step(0.2, fx) * step(fx, 0.8) * step(0.32, fy) * step(fy, 0.74);
            col += win * lit * floorCol * bright * 0.45;
            float bandH = fh * (2.0 + floor(fract(sd * 3.7) * 3.0));
            float band = step(0.88, fract(vW.y / bandH + sd));
            float pulse = 0.55 + 0.45 * sin(horiz * 0.12 - time * 1.6 + sd * 20.0);
            col = mix(col, mix(A, B, step(0.5, fract(floor(vW.y / bandH) * 0.37))) * (0.35 + 0.5 * pulse), band);
          } else {
            // ribbon windows (continuous strips per floor)
            float rib = step(0.36, fy) * step(fy, 0.8);
            float seg = hash(vec2(floor(horiz / (cw * 3.0)), floorId) + sd * 5.0);
            float on = (1.0 - darkFloor) * step(1.0 - litFrac * 1.2, seg);
            col += rib * (on * floorCol * (0.3 + 0.35 * seg) + (1.0 - on) * vec3(0.04, 0.035, 0.08));
          }
          // neon corner edges on some towers
          float ex = (0.5 - abs(vLocal.x)) * vScale.x, ez = (0.5 - abs(vLocal.z)) * vScale.z;
          float edge = 1.0 - smoothstep(0.12, 0.4, vSideX > 0.5 ? ez : ex);   // distance to the face's vertical corners
          col += A * edge * step(0.55, fract(sd * 5.7)) * 1.1;
          // crown line at each setback
          col += A * smoothstep(vTop - 0.9, vTop - 0.25, vW.y) * 1.2 * step(0.25, fract(sd * 3.3));
          // a mid-height accent band on some towers
          float ab = fract(sd * 9.1) * 0.5 + 0.25;
          col += B * step(abs(vW.y - (vTop - vScale.y * ab)), 0.35) * step(0.6, fract(sd * 2.3)) * 0.9;
        }
        gl_FragColor = vec4(applyCityFog(col, vW.y), 1.0);
      }`})}function Am(){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`);t.fillStyle=`#05030a`,t.fillRect(0,0,1024,1024);let n=(e,n,r,i,a,o=`900`)=>{t.font=`${o} ${i}px system-ui, "Helvetica Neue", Arial, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.shadowColor=a,t.shadowBlur=i*.35,t.fillStyle=a,t.fillText(e,n,r),t.shadowBlur=0,t.fillStyle=`#ffffff`,t.globalAlpha=.55,t.fillText(e,n,r),t.globalAlpha=1},r=(e,n,r,i,a,o=6)=>{t.shadowColor=a,t.shadowBlur=14,t.strokeStyle=a,t.lineWidth=o,t.strokeRect(e+o,n+o,r-o*2,i-o*2),t.shadowBlur=0};[[`HOTEL`,`#ff3cc8`],[`RAMEN`,`#ffa040`],[`24H`,`#38e8ff`],[`BAR`,`#ff4a3a`],[`NEON`,`#9b6bff`],[`DATA`,`#45ffb0`],[`GLITCH`,`#38e8ff`],[`VOLT`,`#ffd23a`]].forEach(([e,i],a)=>{let o=a*128;t.fillStyle=`#0a0614`,t.fillRect(o+4,4,120,504),r(o,0,128,512,i);let s=e.split(``),c=Math.min(84,440/s.length);s.forEach((e,t)=>n(e,o+64,40+c*(t+.5),Math.min(78,c*.95),i))}),[[`GLITCH CITY`,`#38e8ff`,`#ff3cc8`],[`SYNTH BAR`,`#ff3cc8`,`#ffa040`],[`DATA//MART`,`#45ffb0`,`#38e8ff`],[`OPEN 24H`,`#ffd23a`,`#ff4a3a`],[`HYPERLINE`,`#9b6bff`,`#38e8ff`],[`PIXEL NOODLE`,`#ffa040`,`#ff3cc8`],[`ZERO LAG`,`#38e8ff`,`#9b6bff`],[`VOLT CORP`,`#ff4a3a`,`#ffd23a`]].forEach(([e,i,a],o)=>{let s=o%2*512,c=512+Math.floor(o/2)*128,l=t.createLinearGradient(s,c,s+512,c+128);l.addColorStop(0,`#12061e`),l.addColorStop(1,`#060a1c`),t.fillStyle=l,t.fillRect(s+4,c+4,504,120);for(let e=0;e<4;e++)t.fillStyle=e%2?i:a,t.globalAlpha=.85,t.fillRect(s+22+e*14,c+26,8,76);t.globalAlpha=1,r(s,c,512,128,i,5),n(e,s+290,c+66,e.length>10?50:60,a,`italic 900`)});let i=new Ca(e);return i.colorSpace=et,i.anisotropy=4,i.generateMipmaps=!0,i.minFilter=v,i}function jm(e){let t=3,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=Om.map(e=>new V(e)),i=[],a=[],o=[],s=[],c=[],l=-160,u=-(Uf+420),d=ap.mode===`endless`,f=2500,p=[];if(d)for(let e=140;e>u;e-=f)p.push([Math.max(u,e-f),e]);else p.push([u,140]);let m=tm(-200,Uf+420,4),h=(e,t,n)=>{for(let[r,i,a]of m){let o=e-r,s=t-i,c=a+4+n;if(o*o+s*s<c*c)return!1}return!0},g=e=>{let t=0,n=0;for(let r=-250;r<=250;r+=25)t+=yp(Math.max(0,Math.min(Uf,e+r))),n++;return .3*t/n},_={C:[0,0,0],R:[1,0,0],U:[0,1,0],F:[0,0,-1],psi:0},v=0,y=[{n:230,x0:24,x1:52,w:[8,20],hTop:[8,70]},{n:230,x0:52,x1:150,w:[12,30],hTop:[18,140]},{n:190,x0:150,x1:420,w:[18,44],hTop:[40,230]}],b=new Gn,x={counts:{dropped:0,buildings:0,tiers:0,clutter:0,spires:0,glows:0,signs:0,chunks:p.length}},S=null,C=null;for(let[t,f]of p){i.length=0,a.length=0,o.length=0,s.length=0,c.length=0;let p=0;for(let e of y){let m=d?Math.round(e.n*(f-t)/4831):e.n;for(let y=0;y<m;y++){let m=d?f-n()*(f-t):140-n()*(140-u);p++;let y=-m,b=n()<.5?-1:1,x=e.w[0]+n()*(e.w[1]-e.w[0]),S=e.w[0]+n()*(e.w[1]-e.w[0]),C=e.x0+n()*(e.x1-e.x0),w=b*(C+x/2),T=g(y),E=[i.length,a.length,o.length,s.length,c.length],D=T+e.hTop[0]+n()**1.7*(e.hTop[1]-e.hTop[0]);n()<.06&&(D+=60+n()*90),y>G.s0-20&&y<G.s1+20&&C<40&&(D=Math.min(D,T+14+n()*10));let O=Math.floor(n()*4),ee=[n(),Math.floor(n()*6),O,.25+n()*.45],k=r[ee[1]],A=1+ +(n()<.65)+ +(n()<.4)+ +(n()<.15),te=l,j=w,M=m,N=D-l,ne=[];for(let e=0;e<A;e++)ne.push(e===0?1:.35+n()*.4);let re=[],ie=N;for(let e=0;e<A;e++){let t=e===A-1?ie:ie*(e===0?.7+n()*.15:.45+n()*.25);re.push(t),ie-=t}for(let e=0;e<A;e++){if(e>0){let e=.58+n()*.3,t=.58+n()*.3;j+=(n()-.5)*x*(1-e)*.8,M+=(n()-.5)*S*(1-t)*.8,x*=e,S*=t}i.push([j,te,M,x,re[e],S,ee]),te+=re[e]}let ae=te,oe=n();if(oe<.16&&x>6)o.push([j,ae,M,Math.min(x,S)*(.18+n()*.14),10+n()*30]),s.push([j,ae+2,M,.25,22+n()*18,.25,k,2.2]);else if(oe<.48){let e=1+(n()*3|0);for(let t=0;t<e;t++){let e=5+n()*16,t=j+(n()-.5)*x*.7,r=M+(n()-.5)*S*.7;a.push([t,ae+e/2,r,.22,e,.22,.25]),s.push([t,ae+e+.3,r,.6,.6,.6,n()<.6?new V(`#ff2a2a`):k,3])}}if(n()<.85){let e=2+(n()*5|0);for(let t=0;t<e;t++){let e=1.2+n()*Math.min(5,x*.25),t=1.2+n()*Math.min(5,S*.25),r=.8+n()*2.6;a.push([j+(n()-.5)*(x-e),ae+r/2,M+(n()-.5)*(S-t),e,r,t,.6+n()*.5])}n()<.4&&a.push([j,ae+.5,M+(n()-.5)*S*.6,x*.85,.35,.35,.9])}if(n()<.3&&s.push([j,ae+.15,M,x+.3,.3,S+.3,k,1.6]),e.x1<=150){let t=w-b*i[i.length-A][3]/2,r=e.x1<=52;if(n()<(r?.7:.35)){let e=(r?9:14)+n()*10,i=e/4,a=T+3+n()*Math.max(2,Math.min(D-T-e-2,30))+e/2;a+e/2<D&&c.push([t-b*(i/2+.3),a,m+(n()-.5)*S*.6,i,e,0,n()*8|0,!0,.8+n()*.5,n()])}if(n()<(r?.35:.3)){let e=Math.min(S*.8,10+n()*12),r=e/4,i=T+6+n()*Math.max(2,D-T-10);i+r/2<D&&c.push([t-b*.15,i,m,e,r,-b*Math.PI/2,8+(n()*8|0),!1,.9+n()*.4,n()])}if(n()<(r?.22:.3)){let e=Math.max(8,Math.min(x*1.1,18)),t=e/4;c.push([j,ae+t/2+1.5,M+S/2,e,t,0,8+(n()*8|0),!1,1+n()*.4,n()]),a.push([j-e*.35,ae+.75,M+S/2-.4,.3,1.5,.3,.3]),a.push([j+e*.35,ae+.75,M+S/2-.4,.3,1.5,.3,.3])}}em(y,_);let se=Math.cos(_.psi),ce=Math.sin(_.psi),le=_.C[0],P=_.C[2],ue=(e,t)=>{let n=-t-y;return[le+se*e-ce*n,P-ce*e-se*n]},de=i[E[0]],[fe,pe]=ue(de[0],de[2]);if(!h(fe,pe,.5*Math.hypot(de[3],de[5])))i.length=E[0],a.length=E[1],o.length=E[2],s.length=E[3],c.length=E[4],v++,p--;else for(let e of[i,a,o,s,c]){let t=E[[i,a,o,s,c].indexOf(e)];for(let n=t;n<e.length;n++){let t=e[n],[r,i]=ue(t[0],t[2]);t[0]=r,t[2]=i,t.ry=_.psi}}}}{let t=new Da(1,1,1);t.translate(0,.5,0);let n=i.length+s.length+c.length,r=new Float32Array(n*4),a=new Float32Array(n*4);S||(S=km(Am()));let o=new Ji(t,S,n),l=0;for(let e of i){let[t,n,i,a,s,c,u]=e;b.position.set(t,n,i),b.scale.set(a,s,c),b.rotation.set(0,e.ry||0,0),b.updateMatrix(),o.setMatrixAt(l,b.matrix),r.set(u,l*4),l++}for(let e of s){let[t,n,i,a,s,c,u,d]=e;b.position.set(t,n,i),b.scale.set(a,s,c),b.rotation.set(0,e.ry||0,0),b.updateMatrix(),o.setMatrixAt(l,b.matrix),r.set([u.r*d,u.g*d,u.b*d,-1],l*4),l++}for(let e of c){let[t,n,i,s,c,u,d,f,p,m]=e;if(b.position.set(t,n-c/2,i),b.scale.set(s,c,.12),b.rotation.set(0,u+(e.ry||0),0),b.updateMatrix(),o.setMatrixAt(l,b.matrix),r.set([p,m,0,-2],l*4),f)a.set([d/8,.5,1/8,.5],l*4);else{let e=d-8;a.set([e%2/2,.5-(Math.floor(e/2)+1)/8,.5,1/8],l*4)}l++}b.rotation.set(0,0,0),t.setAttribute(`aStyle`,new Bi(r,4)),t.setAttribute(`aUv`,new Bi(a,4)),o.frustumCulled=d,d&&o.computeBoundingSphere(),e.add(o),x.towers=o}{let t=new Da(1,1,1).toNonIndexed(),n=new Aa(1,1,4,1).toNonIndexed();n.translate(0,.5,0),n.rotateY(Math.PI/4);let r=[],i=new V,s=(e,t)=>{let n=e.clone();n.applyMatrix4(b.matrix);let i=n.attributes.position.count,a=new Float32Array(i*3);for(let e=0;e<i;e++)a.set([t.r,t.g,t.b],e*3);n.setAttribute(`color`,new Pr(a,3)),n.deleteAttribute(`uv`),r.push(n)};a.forEach(e=>{let[n,r,a,o,c,l,u]=e;b.position.set(n,r,a),b.scale.set(o,c,l),b.rotation.set(0,e.ry||0,0),b.updateMatrix(),s(t,i.setRGB(u,u*.95,u*1.1))}),o.forEach(e=>{let[t,r,a,o,c]=e;b.position.set(t,r,a),b.scale.set(o,c,o),b.rotation.set(0,e.ry||0,0),b.updateMatrix(),s(n,i.setRGB(.9,.7,1.2))}),b.rotation.set(0,0,0);let c=wm(r);r.forEach(e=>e.dispose()),C||(C=new Fo({color:`#2a2236`,vertexColors:!0,roughness:.45,metalness:.6,emissive:new V(`#160a22`),emissiveIntensity:1}));let l=new H(c,C);l.frustumCulled=d,e.add(l)}let m=x.counts;m.buildings+=p,m.tiers+=i.length,m.clutter+=a.length,m.spires+=o.length,m.glows+=s.length,m.signs+=c.length}return x.counts.dropped=v,x}function Mm(e){let t=new No({side:1,depthWrite:!1,fog:!1,uniforms:{time:cm.time},vertexShader:`varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }`,fragmentShader:`
      uniform float time; varying vec3 vD;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
      float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
      void main(){
        float y = vD.y;
        vec3 top = vec3(0.025,0.012,0.06), mid = vec3(0.16,0.04,0.2), hor = vec3(0.55,0.14,0.36);
        vec3 c = mix(hor, mid, smoothstep(-0.02, 0.18, y));
        c = mix(c, top, smoothstep(0.15, 0.6, y));
        // long streaky clouds, as in the cliff reference
        vec2 q = vec2(atan(vD.x, vD.z)*3.0, y*26.0);
        float cl = noise(q*vec2(1.0,0.6) + vec2(time*0.01,0.0)) * noise(q*vec2(2.3,1.2));
        c += vec3(0.5,0.18,0.42) * smoothstep(0.25, 0.7, cl) * smoothstep(0.38, 0.04, y) * smoothstep(-0.05, 0.03, y) * 0.55;
        // faint stars
        vec2 sp = floor(vD.xz / max(0.2, vD.y+0.25) * 220.0);
        c += vec3(0.8,0.7,1.0) * step(0.9975, hash(sp)) * smoothstep(0.2, 0.6, y) * 0.6;
        c = mix(c, vec3(0.08,0.03,0.1), smoothstep(0.0, -0.2, y));
        // horizon glow behind the skyline rings (depth comes from the rings: farther = lighter)
        c += vec3(0.16,0.04,0.12) * smoothstep(-0.12, 0.0, y) * smoothstep(0.12, 0.0, y);
        gl_FragColor = vec4(c, 1.0);
      }`}),n=new H(new Co(2400,32,16),t);n.renderOrder=-10,n.frustumCulled=!1,e.add(n);let r=(e,t,n,r,i,a=null)=>{let o=a?a.image:document.createElement(`canvas`);a||(o.width=2048,o.height=256);let s=o.getContext(`2d`),c=e,l=()=>(c=c*16807%0x7fffffff)/0x7fffffff,d=0;for(;d<o.width;){let e=14+l()*56,a=30+l()**1.6*(r-30),c=d,u=o.height-a,f=1+ +(l()<.55)+ +(l()<.3);s.fillStyle=t;for(let t=0;t<f;t++){let n=t===0?a:10+l()*30;if(t>0){let t=e*(.5+l()*.3);c+=(e-t)/2,e=t,u-=n}s.fillRect(c,u,e,t===0?a:n),t===0&&(u=o.height-a)}l()<.22?(s.beginPath(),s.moveTo(c+e*.3,u),s.lineTo(c+e/2,u-18-l()*30),s.lineTo(c+e*.7,u),s.fill()):l()<.35&&(s.fillRect(c+e*.45,u-10-20*l(),2,30),s.fillStyle=`#ff3a3a`,s.fillRect(c+e*.45-1,u-32,4,3));for(let t=o.height-a+6;t<o.height-4;t+=6){let r=l();if(r<.35)continue;let a=n[l()*n.length|0],o=r>.92?.9:i;for(let n=d+3;n<d+Math.max(e,14)-3;n+=5)l()<o&&(s.fillStyle=a,s.fillRect(n,t,2,2))}l()<.25&&(s.fillStyle=n[l()*n.length|0],s.fillRect(c,u,e,2)),l()<.08&&(s.fillStyle=n[l()*n.length|0],s.fillRect(d+2,o.height-a*(.4+l()*.4),6,16)),d+=14+l()*56+l()*6}if(a)return a.needsUpdate=!0,a;let f=new Ca(o);return f.wrapS=u,f.repeat.x=3,f.colorSpace=et,f},i=(e,t,n,r,i,a=1)=>{let o=new H(new ka(e,e,t,64,1,!0),new di({map:n,transparent:!0,opacity:a,side:1,fog:!1,depthWrite:!1}));return o.position.y=r,o.renderOrder=i,o},a=new Kn;e.add(a),a.add(i(2e3,470,r(7,`#3a1640`,[`#ff7fd0`,`#8fe8ff`,`#ffc78a`],250,.1),80,-9.4,.9));let o=r(19,`#22102e`,[`#ff5fc0`,`#5fe3ff`,`#ffb35f`,`#b07bff`],240,.14);return r(31,`#0e0617`,[`#ff3fa0`,`#45d8ff`,`#ffd27a`,`#b07bff`,`#45ffb0`],150,.18,o),a.add(i(1500,320,o,10,-9.3)),{sky:n,skyGroup:a,anim:[(e,t)=>{a.position.set(t.position.x,0,t.position.z),n.position.copy(t.position)}]}}function Nm(){let e=um({line:K.gridWarm.clone().lerp(K.gridPink,.35),edge:K.gridWarm}),t=new di({color:new V(`#0b0612`),side:2}),n=mm(K.gridWarm,2.6,{side:2}),r=mm(K.magenta,1.6,{side:2}),i=new Fo({color:`#120a1a`,roughness:.6,metalness:.4}),a=mm(K.cyan,1.6),o=()=>mm(K.bugRed,3),s=()=>hm(K.bugRed,.5),c=um({line:new V(`#ffd84a`),base:new V(`#1c1426`),cell:[Gf/24,3.5],tunnel:!0,glow:.95});return c.side=2,{floor:e,skirt:t,rail:n,under:r,pillar:i,pillarStrip:a,gapEdge:o,gapWarn:s,tunnel:c,tunnelStripe:hm(new V(`#3dff8a`),.15),tunnelShell:new Fo({color:`#170d22`,roughness:.5,metalness:.5,side:0})}}function Pm(){let e=gm();return{emblem:e,block:dm(K.amber,{dots:5,intensity:1.5,emblem:e}),blockCap:dm(K.amber.clone().lerp(K.gridWarm,.4),{dots:4,intensity:.75}),barrier:dm(K.bugRed.clone().lerp(K.gridWarm,.25),{dots:7,intensity:1.6}),barrierTop:()=>mm(new V(`#ffffff`),2.5),glitch:dm(K.magenta,{dots:3,intensity:1.7}),platSide:new Fo({color:`#1a1026`,roughness:.45,metalness:.6,emissive:new V(`#2a0e3a`),emissiveIntensity:.6}),platTop:um({line:K.cyan,base:new V(`#121828`),cell:[1.6,2],halfW:99,glow:.9}),platEdge:mm(K.cyan,1.3,{side:2}),pad:()=>fm(K.violet.clone().lerp(K.cyan,.25))}}function Fm(){return{postColor:`#120b1c`,postRoughness:.4,postMetalness:.7,bannerBg:`rgba(10,6,18,0.92)`,startLabel:`DASH HUNTER`,startColor:K.cyan,finishLabel:`FINISH`,endlessFinishLabel:`END OF LINE`,finishColor:K.amber,milestoneColor:K.magenta,beamOpacity:.18,stripIntensity:3,fork:{bg:`rgba(10,6,18,0.92)`,highColor:`#38e8ff`,highLabel:`◀ HIGH`,highSub:`SPEED PADS`,lowColor:`#ffb020`,lowLabel:`LOW ▶`,lowSub:`NITRO TARGET`,pylonColor:`#120b1c`,stripColor:K.magenta},launch:{rampColor:K.amber,landColor:K.cyan,postColor:`#120b1c`,stripColor:K.amber},tunnel:{ringColors:[K.violet,K.amber],ringIntensity:1.8,portalColor:K.cyan,portalIntensity:2.6}}}function Im(e,t={}){let n=jm(e);if(!t.placeOnTrack||!t.planPlace)return{city:n};let{placeOnTrack:r,planPlace:i,obstacleMats:a}=t,o=a&&a.blockCap||dm(K.amber.clone().lerp(K.gridWarm,.4),{dots:4,intensity:.75}),s=new Fo({color:`#0e0a18`,roughness:.3,metalness:.7,transparent:!0,opacity:.85}),c=t=>{let n=new Kn;for(let e of[-1,1]){let t=new H(new Da(7,9,.3),s);t.position.set(e*9.5,4.2,0),t.rotation.z=e*.28,t.rotation.y=-e*.25;let r=new pa(new Fa(new Da(7.05,9.05,.35)),new ta({color:new V(`#5a8cff`).multiplyScalar(2.5)}));t.add(r),n.add(t)}r(n,t,0,0),e.add(n)};for(let e of ip)e.kind===`sign`&&c(e.s);let l=new Da(1,1,1);{let t=[],n=5,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let e of ip)if(e.kind===`flankSteps`)for(let n=e.s0;n<e.s1;n+=6)for(let e of[-1,1]){let i=2+r()*9;t.push([n,e*(11.5+r()*3),i,3+r()*3,5]),r()<.5&&t.push([n+2,e*(15+r()*3),i+2+r()*4,3,4])}else if(e.kind===`flankBlocks`)for(let n=e.s0;n<e.s1;n+=9)for(let e of[-1,1])t.push([n,e*(12+r()*4),3+r()*7,4,7]);let a=new Ji(l,o,t.length),s=new Gn;t.forEach(([e,t,n,r,o],c)=>{i(s,e,t,-2+n/2),s.scale.set(r,n+4,o),s.updateMatrix(),a.setMatrixAt(c,s.matrix)}),e.add(a)}{let t=[],n=9,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let e=40;e<Uf;e+=22){if(bp(e)||ip.some(t=>t.kind===`clear`&&e>t.s0&&e<t.s1)||e>Jf.s0-30&&e<Jf.s1+30||e>Yf.s0-10&&e<Yf.s1+10||e>Xf[0].s0&&e<Xf[0].g1+10)continue;let n=r()<.5?-1:1;t.push([e,n*(11+r()*8),6+r()*30,1.5+r()*2.5])}let a=new Ji(l,new Fo({color:`#2a0a2a`,emissive:new V(`#a01280`),emissiveIntensity:.32,roughness:.4,metalness:.5}),t.length),o=new Ji(l,mm(K.gridWarm,2.4),t.length),s=new Gn;t.forEach(([e,t,n,r],c)=>{i(s,e,t,-30+(n+30)/2),s.scale.set(r,n+30,r),s.updateMatrix(),a.setMatrixAt(c,s.matrix),i(s,e,t+Math.sign(t)*-r/2,n*.5,-r/2),s.scale.set(.15,n+2,.15),s.updateMatrix(),o.setMatrixAt(c,s.matrix)}),e.add(a,o)}{let t=[],n=21,i=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<9;e++){let n=G.s0+30+e*40,r=(i()-.5)*Gf;for(let e=0;e<26;e++)t.push([n+(i()-.5)*8,r+(i()-.5)*6,4.2+i()*1.4,.5+i()*.9])}let a=new Ji(l,mm(new V(`#ff3cc8`),1.5),t.length),o=new Gn;t.forEach(([e,t,n,i],s)=>{r(o,e,t,n),o.scale.setScalar(i),o.updateMatrix(),a.setMatrixAt(s,o.matrix)}),e.add(a)}return{city:n}}var Lm={id:`city`,displayName:`Neon City`,isDefault:!0,palette:{void:K.void.clone(),fog:K.fog.clone(),floor:K.floor.clone(),gridWarm:K.gridWarm.clone(),gridPink:K.gridPink.clone(),cyan:K.cyan.clone(),violet:K.violet.clone(),magenta:K.magenta.clone(),bugRed:K.bugRed.clone(),amber:K.amber.clone(),hudOrange:K.hudOrange.clone()},background:K.void.clone(),sky:{radius:2400,widthSegments:32,heightSegments:16,top:`#06030f`,mid:`#290a33`,horizon:`#8c245c`,rings:[{radius:2e3,height:470,y:80,order:-9.4,opacity:.9},{radius:1500,height:320,y:10,order:-9.3,opacity:1}]},fog:{color:K.fog.clone(),near:40,far:340},lighting:{race:{hemi:{sky:`#8a5cff`,ground:`#2a0a1a`,intensity:.9},key:{color:`#ffd9f2`,intensity:1.3,position:[4,10,6]}},title:{hemi:{sky:0xdfe8ff,ground:1712192,intensity:1.45},key:{color:0xffffff,intensity:1.9,position:[-2,4,-3]},rim:{color:9416959,intensity:1.7,position:[1.5,2.5,3.5]}}},bloom:{strength:.62,radius:.45,threshold:.8},exposure:{race:.92,title:1.05},materials:{floor:um,obstacle:dm,pad:fm,building:pm},buildSky:Mm,trackMaterials:Nm,obstacleMaterials:Pm,gateStyling:Fm,buildScenery:Im,animHooks:[],targetStyle:{backingColor:null,backingOpacity:.7,lockRingRim:!1,lockRingRimColor:null}},Rm={city:Lm,beach:{id:`beach`,displayName:`Suncoast`,isDefault:!1,waterY:-10,palette:{skyZenith:new V(`#0E5A9E`),skyMid:new V(`#39A5D8`),skyHorizon:new V(`#CBEBF2`),sunCore:new V(`#FFF6D6`),sunHalo:new V(`#FFD485`),fogColor:new V(`#A9DFEA`),seaDeep:new V(`#0A4A7A`),seaShoal:new V(`#16B5B8`),seaFoam:new V(`#F3FBFC`),sandDry:new V(`#E4BE7B`),sandWet:new V(`#A8834E`),cliffLight:new V(`#C9A474`),cliffShadow:new V(`#6D5446`),cliffGrass:new V(`#3B7D3E`),palmFrond:new V(`#23783A`),palmTrunk:new V(`#7A5C43`),plankLight:new V(`#C7935B`),plankDark:new V(`#8F6038`),plankEdge:new V(`#F5EFE4`),curbAccent:new V(`#E8503A`),timberSkirt:new V(`#4E3524`),pilingWet:new V(`#2B2A26`),pilingDry:new V(`#6B4C35`),hazardRed:new V(`#E8332A`),cargoOchre:new V(`#E08B26`),cargoTeal:new V(`#1F6E7A`),padAqua:new V(`#10E0D8`),padGold:new V(`#FFCC33`),targetBack:new V(`#0B1726`),targetStd:new V(`#FF3B2F`),targetCharge:new V(`#FFB81C`),targetLong:new V(`#8B3DFF`)},background:Lm.background.clone(),sky:{...Lm.sky,rings:Lm.sky.rings.map(e=>({...e}))},fog:{color:Lm.fog.color.clone(),near:Lm.fog.near,far:Lm.fog.far},lighting:{race:{hemi:{...Lm.lighting.race.hemi},key:{...Lm.lighting.race.key,position:[...Lm.lighting.race.key.position]}},title:{hemi:{...Lm.lighting.title.hemi},key:{...Lm.lighting.title.key,position:[...Lm.lighting.title.key.position]},rim:{...Lm.lighting.title.rim,position:[...Lm.lighting.title.rim.position]}}},bloom:{...Lm.bloom},exposure:{...Lm.exposure},materials:{boardwalk:_m,water:vm,sandCliff:ym,coastalCargo:bm,coastalPad:xm,oceanarium:Sm,signAtlas:Cm},buildSky:Lm.buildSky,trackMaterials:Lm.trackMaterials,obstacleMaterials:Lm.obstacleMaterials,gateStyling:Lm.gateStyling,buildScenery:Lm.buildScenery,animHooks:[],targetStyle:{...Lm.targetStyle}}},zm=`city`;function Bm(e){return typeof e==`string`&&Object.prototype.hasOwnProperty.call(Rm,e)?Rm[e]:Rm[zm]}function Vm(e=typeof location<`u`?location.search:``){return Bm(new URLSearchParams(e||``).get(`theme`))}var Hm={p:[0,0,0],up:[0,1,0],right:[1,0,0]};function Um(e,t,n,r=0){rm(t,n,r,Hm),e.position.set(Hm.p[0],Hm.p[1],Hm.p[2]);let i=new z(...Hm.up),a=new z(...Hm.right),o=new z().crossVectors(a,i),s=new B().makeBasis(a,i,o);return e.quaternion.setFromRotationMatrix(s),e}var Wm={p:[0,0,0],up:[0,1,0],right:[1,0,0]},Gm=e=>typeof e==`function`?e:()=>e;function Km(e,t,n,r,i,a,o=!0,s=1){let c=[],l=[],u=[],d=Math.max(1,Math.ceil((t-e)/i)),f=Gm(n),p=Gm(r),m=s+1;for(let n=0;n<=d;n++){let r=e+(t-e)*n/d,i=f(r),h=p(r);for(let e=0;e<=s;e++){let t=i+(h-i)*e/s;rm(r,t,a?a(r,t):0,Wm),c.push(Wm.p[0],Wm.p[1],Wm.p[2]),l.push(o?t:0,r)}if(n<d)for(let e=0;e<s;e++){let t=n*m+e;u.push(t,t+1,t+m,t+1,t+m+1,t+m)}}let h=new Yr;return h.setAttribute(`position`,new Lr(c,3)),h.setAttribute(`uv`,new Lr(l,2)),h.setIndex(u),h.computeVertexNormals(),h}function qm(e,t,n,r,i,a){let o=[],s=[],c=[],l=Math.max(1,Math.ceil((t-e)/a)),u=Gm(n);for(let n=0;n<=l;n++){let a=e+(t-e)*n/l,d=u(a);if(rm(a,d,r,Wm),o.push(Wm.p[0],Wm.p[1],Wm.p[2]),rm(a,d,i,Wm),o.push(Wm.p[0],Wm.p[1],Wm.p[2]),s.push(a,0,a,1),n<l){let e=n*2;c.push(e,e+2,e+1,e+1,e+2,e+3)}}let d=new Yr;return d.setAttribute(`position`,new Lr(o,3)),d.setAttribute(`uv`,new Lr(s,2)),d.setIndex(c),d.computeVertexNormals(),d}function Jm(e,t,n,r=0){let i=e.attributes.position;for(let e=0;e<i.count;e++)rm(t-i.getZ(e),n+i.getX(e),r+i.getY(e),Wm),i.setXYZ(e,Wm.p[0],Wm.p[1],Wm.p[2]);return i.needsUpdate=!0,e.computeVertexNormals(),e.computeBoundingSphere(),e.computeBoundingBox(),e}function Ym(e,t,n,r,i,a,o=2){let s=t-e;return Jm(new Da(r-n,a-i,s,1,1,Math.max(1,Math.ceil(s/o))),(e+t)/2,(n+r)/2,(i+a)/2)}var Xm={C:[0,0,0],R:[1,0,0],U:[0,1,0],F:[0,0,-1],psi:0};function Zm(e,t,n,r,i=0){let a=em(t,Xm),o=Math.cos(a.psi),s=Math.sin(a.psi);return e.position.set(a.C[0]+o*n-s*i,a.C[1]+r,a.C[2]-s*n-o*i),e.rotation.set(0,a.psi,0),e}function Qm(){let e=[[0,G.s0],[G.s1,Uf+40]],t=[...Zf.map(e=>[e.s0,e.s1]),...Xf.map(e=>[e.g0,e.g1])].sort((e,t)=>e[0]-t[0]),n=[];for(let[r,i]of e){let e=r;for(let[a,o]of t)a>r&&o<i&&(n.push([e,a]),e=o);n.push([e,i])}return n}function $m(e,t){let n=G.s0-Qd.in,r=G.s1+Qd.out,i=[e,t,Jf.s0,Jf.s1,Yf.s0,Yf.s1,n,r].filter(n=>n>=e&&n<=t).sort((e,t)=>e-t),a=[];for(let e=0;e<i.length-1;e++){let t=i[e],n=i[e+1];if(n-t<1e-6)continue;let r=(t+n)/2;a.push({a:t,b:n,loop:r>Jf.s0&&r<Jf.s1,fork:r>Yf.s0&&r<Yf.s1,flare:xp(r)>0})}return a}function eh(e,t=Bm()){let n=new Kn;e.add(n);let r=[],i=t.buildSky(n),a=i.sky,o=i.skyGroup;i.anim&&r.push(...i.anim);let s=t.trackMaterials(),c=t.obstacleMaterials(),l=t.gateStyling(),d=t.buildScenery(n,{obstacleMats:c,placeOnTrack:Um,planPlace:Zm}),f=s.floor,p=s.skirt,m=s.rail,h=s.under,g={floor:[],skirt:[],rail:[],under:[]},_=(e,t,n,r,i,a=1)=>{g.floor.push(Km(e,t,n,r,i,null,!0,a));for(let[a,o]of[[n,-1],[r,1]]){let n=Gm(a);g.skirt.push(qm(e,t,n,-1.6,0,Math.min(4,i*2))),g.rail.push(qm(e,t,e=>n(e)+o*.02,-.14,.12,i)),g.under.push(qm(e,t,e=>n(e)+o*.03,-1.62,-1.48,Math.min(4,i*2)))}};for(let[e,t]of Qm()){for(let n of $m(e,t)){let{a:e,b:t}=n;if(n.fork){_(e,t,-7,e=>-Ep(e),1.5),_(e,t,e=>Ep(e),7,1.5);for(let n of[-1,1])g.skirt.push(Km(e,t,e=>n*Ep(e),n*7,3,()=>-1.6));continue}let r=n.loop?.6:n.flare?1:2;_(e,t,-7,7,r,n.flare?28:1),n.loop&&g.skirt.push(Km(e,t,7,-7,r,()=>-1.6))}for(let r of Zf)for(let i of[r.s0,r.s1])if(i===e||i===t){let e=new H(Ym(i-.125,i+.125,-7,7,-.07,.11,1),s.gapEdge());n.add(e);let t=new xo(14,2.4);t.rotateX(-Math.PI/2);let a=new H(Jm(t,i+(i===r.s0?-1.2:1.2),0,.03),s.gapWarn());n.add(a)}}n.add(new H(wm(g.floor),f)),n.add(new H(wm(g.skirt),p)),n.add(new H(wm(g.rail),m)),n.add(new H(wm(g.under),h));let v=s.pillar,y=new Da(3,1,3);y.translate(0,-.5,0);{let e=[],t=e=>bp(e)||!Cp(e)||e>Jf.s0-6&&e<Jf.s1+6||Tp(e)>0||e>Xf[0].s0-4&&e<Xf[0].g1+4;for(let n=30;n<Uf;n+=70)t(n)||e.push([n,0]);for(let t of[Jf.s0-8,Jf.s1+8])for(let n of[-4.5,4.5])e.push([t,n]);for(let t of[Yf.s0+95,Yf.s0+135])for(let n of[-4.5,4.5])e.push([t,n]);let r=new Ji(y,v,e.length),i=new Da(.12,1,.12);i.translate(0,-.5,0);let a=new Ji(i,s.pillarStrip,e.length*2),o=new Gn,c={p:[0,0,0],up:[0,1,0],right:[1,0,0]},l={C:[0,0,0],R:[1,0,0],U:[0,1,0],F:[0,0,-1],psi:0};e.forEach(([e,t],n)=>{rm(e,t,0,c);let i=em(e,l).psi,s=c.p[1]-1.6;o.rotation.set(0,i,0),o.position.set(c.p[0],s,c.p[2]),o.scale.set(1,s+160,1),o.updateMatrix(),r.setMatrixAt(n,o.matrix);for(let e of[0,1])o.position.set(c.p[0],s,c.p[2]),o.translateX(e?-1.52:1.52),o.translateZ(1.52),o.scale.set(1,s+158,1),o.updateMatrix(),a.setMatrixAt(n*2+e,o.matrix)}),o.rotation.set(0,0,0),n.add(r,a)}{let e=em(G.s0,{C:[0,0,0],R:[1,0,0],U:[0,1,0],F:[0,0,-1],psi:0}),t=em(G.s1,{C:[0,0,0],R:[1,0,0],U:[0,1,0],F:[0,0,-1],psi:0});(Math.abs(e.psi)>1e-6||Math.abs(t.psi)>1e-6||Math.abs(e.C[0]-t.C[0])>.001)&&console.warn(`tunnel stretch is not straight`);let r=new Kn;r.position.set(e.C[0],0,e.C[2]+G.s0),n.add(r);let i=G.R+.02,a=[],o=[],c=[],u=Math.ceil((G.s1-G.s0)/2),d=yp(G.s0);for(let e=0;e<=u;e++){let t=G.s0+(G.s1-G.s0)*e/u;for(let e=0;e<=72;e++){let n=e/72*Math.PI*2-Math.PI;a.push(Math.sin(n)*i,d+G.R-Math.cos(n)*i,-t),o.push(n*G.R,t)}if(e<u)for(let t=0;t<72;t++){let n=e*73+t,r=n+72+1;c.push(n,r,n+1,n+1,r,r+1)}}let f=new Yr;f.setAttribute(`position`,new Lr(a,3)),f.setAttribute(`uv`,new Lr(o,2)),f.setIndex(c),f.computeVertexNormals();let p=s.tunnel;r.add(new H(f,p));let m=s.tunnelStripe,h=new Gn,g=[];for(let e=G.s0+8;e<G.s1-10;e+=26)g.push(e);let _=new Ji(new ka(i-.05,i-.05,6,24,1,!0,Math.PI*.55,Math.PI*.5),m,g.length);g.forEach((e,t)=>{h.rotation.set(Math.PI/2,0,0),h.position.set(0,d+G.R,-e),h.updateMatrix(),_.setMatrixAt(t,h.matrix)}),r.add(_);let v=[];for(let e=G.s0+20;e<G.s1;e+=20)v.push(e);let y=new Ji(new wo(G.R+.05,.08,6,64),new di({color:0xffffff}),v.length),b=new V;v.forEach((e,t)=>{h.rotation.set(0,0,0),h.position.set(0,d+G.R,-e),h.updateMatrix(),y.setMatrixAt(t,h.matrix),y.setColorAt(t,b.copy(e%40==0?l.tunnel.ringColors[0]:l.tunnel.ringColors[1]).multiplyScalar(l.tunnel.ringIntensity))}),r.add(y);for(let e of[G.s0,G.s1]){let t=new H(new wo(G.R+.5,.45,8,64),mm(l.tunnel.portalColor,l.tunnel.portalIntensity));t.position.set(0,d+G.R,-e),r.add(t)}let x=new H(new ka(i+.4,i+.4,G.s1-G.s0,48,1,!0),s.tunnelShell);x.rotation.x=Math.PI/2,x.position.set(0,d+G.R,-(G.s0+G.s1)/2),r.add(x)}let b=c.block,x=c.blockCap,S=c.barrier,C=c.glitch,w=c.platSide,T=c.platTop,E=c.platEdge,D=[];for(let e of Qf){let t=e.s1-e.s0,r=e.u1-e.u0,i=(e.u0+e.u1)/2,a=(e.s0+e.s1)/2;if(e.kind===`block`){let o=new H(Ym(e.s0,e.s1,e.u0,e.u1,0,e.top),b);n.add(o);let s=i+(Math.random()-.5)*r*.3,c=new H(Ym(a-t*.35,a+t*.35,s-r*.3,s+r*.3,e.top,e.top+1.4),x);n.add(c)}else if(e.kind===`barrier`){let t=new H(Ym(e.s0,e.s1,e.u0,e.u1,0,e.top,1),S);n.add(t);let r=new H(Ym(e.s0-.05,e.s0+.05,e.u0,e.u1,e.top-.04,e.top+.04,1),c.barrierTop());n.add(r)}else if(e.kind===`platform`||e.kind===`ramp`){if(e.kind===`platform`){let t=new H(Ym(e.s0,e.s1,e.u0,e.u1,0,e.top),w);n.add(t);let r=new H(Km(e.s0,e.s1,e.u0,e.u1,4,()=>e.top+.01),T);n.add(r)}else{let t=new H(Km(e.s0,e.s1,e.u0,e.u1,2,t=>jp(e,t)+.01),T);n.add(t);for(let t of[e.u0,e.u1]){let r=new H(nh(e,t),w);n.add(r)}}for(let t of[e.u0,e.u1]){let r=new H(rh(e,t),E);n.add(r)}if(e.kind===`platform`){let t=new H(Ym(e.s0-.06,e.s0+.06,e.u0,e.u1,e.top-.06,e.top+.06,1),E);n.add(t)}}else e.kind===`glitch`&&D.push(e)}{let e=[],t=11,r=()=>(t=t*16807%0x7fffffff)/0x7fffffff;for(let t of D){for(let n=t.u0+.6;n<=t.u1-.4;n+=1.15)for(let i=t.s0+.6;i<=t.s1-.4;i+=1.2)for(let a=.55;a<t.top+.3;a+=1.1)a>.6&&r()<.18||e.push([i,n+(r()-.5)*.2,a,.95+r()*.25]);for(let n=0;n<26;n++)e.push([t.s0+r()*(t.s1-t.s0)-3,t.u0+r()*(t.u1-t.u0),t.top+.5+r()*2.5,.25+r()*.4])}let i=new Ji(new Da(1,1,1),C,e.length),a=new Gn;e.forEach(([e,t,n,r],o)=>{Um(a,e,t,n),a.scale.setScalar(r),a.updateMatrix(),i.setMatrixAt(o,a.matrix)}),n.add(i)}let O=[];for(let e of ep){let t=c.pad(),r=new H(Jm(new xo(4.2,6,1,3).rotateX(-Math.PI/2),e.s,e.u,.04),t);n.add(r),O.push({def:e,mesh:r,mat:t,flash:0})}let ee=(()=>{let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.strokeStyle=`#fff`,t.lineWidth=16,t.lineCap=`round`,t.lineJoin=`round`,t.beginPath(),t.moveTo(18,100),t.lineTo(64,40),t.lineTo(110,100),t.stroke();let n=new Ca(e);return n.wrapS=n.wrapT=u,n})(),k=(e,t,n,r,i,a,o,s)=>{let c=Km(e,t,n,r,1,i,!0),l=c.attributes.uv;for(let i=0;i<l.count;i++)l.setXY(i,(l.getX(i)-n)/(r-n)*4,(l.getY(i)-e)/(t-e)*s);let u=hm(a,o);return u.map=ee,u.depthWrite=!1,new H(c,u)};for(let e of Xf){let t=Qf.find(t=>t.launch&&t.s1===e.g0);t&&n.add(k(t.s0+1,t.s1-.5,-6.4,6.4,e=>jp(t,e)+.05,l.launch.rampColor,.9,5)),n.add(new H(Ym(e.g0-.25,e.g0,-7,7,e.top-.1,e.top+.12,1),mm(l.launch.rampColor,3.2))),n.add(new H(Ym(e.g1,e.g1+.25,-7,7,-.07,.11,1),mm(l.launch.landColor,3))),n.add(k(e.g1+1,e.g1+16,-6.4,6.4,()=>.04,l.launch.landColor,.5,3)),n.add(new H(Ym(e.g0-.3,e.g0,-7,7,-1.6,e.top-.1,1),w));for(let t of[-1,1]){let r=new H(new Da(.5,9,.5),new Fo({color:l.launch.postColor,roughness:.4,metalness:.7}));r.geometry.translate(0,4.5,0),Um(r,e.g0-.5,t*7.6,e.top),n.add(r);let i=new H(new Da(.14,9,.14),mm(l.launch.stripColor,3));i.geometry.translate(0,4.5,0),Um(i,e.g0-.2,t*7.3,e.top),n.add(i)}}{let e=document.createElement(`canvas`);e.width=1024,e.height=192;let t=e.getContext(`2d`);t.fillStyle=l.fork.bg,t.fillRect(0,0,1024,192),t.font=`italic 900 74px system-ui, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`;let r=(e,n,r,i)=>{t.strokeStyle=n,t.lineWidth=6,t.strokeRect(e-240,12,480,168),t.shadowColor=n,t.shadowBlur=22,t.fillStyle=`#fff`,t.fillText(r,e,78),t.shadowBlur=0,t.font=`700 38px system-ui, sans-serif`,t.fillStyle=n,t.fillText(i,e,145),t.font=`italic 900 74px system-ui, sans-serif`};r(256,l.fork.highColor,l.fork.highLabel,l.fork.highSub),r(768,l.fork.lowColor,l.fork.lowLabel,l.fork.lowSub);let i=new Ca(e);i.colorSpace=et;let a=new Kn,o=new H(new xo(12,2.25),new di({map:i,transparent:!0}));o.position.set(0,7.2,0),a.add(o);let s=new H(new Da(.4,7.2,.4),new Fo({color:l.fork.pylonColor,roughness:.4,metalness:.7}));s.position.set(0,2.4,0),a.add(s);let c=new H(new Da(.12,7.2,.12),mm(l.fork.stripColor,3));c.position.set(0,2.4,.22),a.add(c),Um(a,Yf.s0+22,0,0),n.add(a)}let A=(e,t,r,i=1024)=>{let a=new Kn,o=new Fo({color:l.postColor,roughness:l.postRoughness,metalness:l.postMetalness});for(let e of[-1,1]){let t=new H(new Da(1,10,1),o);t.position.set(e*8,5,0),a.add(t);let n=new H(new Da(.16,10,.16),mm(r,l.stripIntensity));n.position.set(e*7.45,5,.5),a.add(n)}let s=document.createElement(`canvas`);s.width=i,s.height=i*160/1024;let c=s.getContext(`2d`);c.scale(i/1024,i/1024),c.fillStyle=l.bannerBg,c.fillRect(0,0,1024,160),c.strokeStyle=`#`+r.getHexString(),c.lineWidth=6,c.strokeRect(6,6,1012,148);for(let e=0;e<1024;e+=32)c.fillStyle=e/32%2?`#ffffff22`:`#ffffff08`,c.fillRect(e,128,32,20);c.font=`italic 900 92px system-ui, sans-serif`,c.textAlign=`center`,c.textBaseline=`middle`,c.shadowColor=`#`+r.getHexString(),c.shadowBlur=24,c.fillStyle=`#fff`,c.fillText(t,512,70);let u=new Ca(s);u.colorSpace=et;let d=new H(new xo(16,2.5),new di({map:u,transparent:!0}));d.position.set(0,9.6,0),a.add(d);let f=new H(new xo(14,9),hm(r,l.beamOpacity));return f.position.set(0,4.5,0),a.add(f),Um(a,e,0,0),n.add(a),a.userData.gateLabel=t,a},te=A(8,l.startLabel,l.startColor),j=A(Wf,ap.mode===`endless`?l.endlessFinishLabel:l.finishLabel,l.finishColor);for(let e of ap.milestones||[])A((e=>xp(e)>0||bp(e)||!Cp(e)||e>Jf.s0-20&&e<Jf.s1+20||Tp(e)>0||Xf.some(t=>e>t.s0-10&&e<t.g1+t.land)||Qf.some(t=>e>t.s0-3&&e<t.s1+3))(e.s)?e.chainS:e.s,e.s/1e3+` KM`,l.milestoneColor,512);let M=t.lighting,N=new Ds(new V(M.race.hemi.sky),new V(M.race.hemi.ground),M.race.hemi.intensity);e.add(N);let ne=new Ks(new V(M.race.key.color),M.race.key.intensity);ne.position.set(...M.race.key.position),e.add(ne),e.add(ne.target);let re=new Ds(M.title.hemi.sky,M.title.hemi.ground,0),ie=new Ks(M.title.key.color,0);ie.position.set(...M.title.key.position);let ae=new Ks(M.title.rim.color,0);ae.position.set(...M.title.rim.position),e.add(re,ie,ae);let oe={hemi:N.intensity,key:ne.intensity};function se(e){N.intensity=oe.hemi*(1-e),ne.intensity=oe.key*(1-e),re.intensity=M.title.hemi.intensity*e,ie.intensity=M.title.key.intensity*e,ae.intensity=M.title.rim.intensity*e}let ce=[],le=(e,t)=>ce.push({target:e,scale:t,orig:e.clone()});f.uniforms&&f.uniforms.uLine&&f.uniforms.uEdge&&(le(f.uniforms.uLine.value,1),le(f.uniforms.uEdge.value,1)),m.color&&le(m.color,2.6),te.traverse(e=>{e.isMesh&&e.material.isMeshBasicMaterial&&!e.material.map&&le(e.material.color,e.material.blending===2?l.beamOpacity:l.stripIntensity)});let P=ae.color.clone(),ue=!1,de=new V;function fe(e){if(e){ue=!0,de.setRGB(e[0],e[1],e[2],et);for(let e of ce)e.target.copy(de).multiplyScalar(e.scale);ae.color.copy(P).lerp(de,.5)}else{if(!ue)return;for(let e of ce)e.target.copy(e.orig);ae.color.copy(P),ue=!1}}if(Array.isArray(t.animHooks)){let i={root:n,scene:e,theme:t,scenery:d};for(let e of t.animHooks)r.push((t,n)=>e(t,n,i))}if(ap.mode===`endless`){let e=[],t=new Vr,i=new gr;n.updateMatrixWorld(!0);for(let r of n.children)r===a||r===o||r.isInstancedMesh||r.frustumCulled===!1||(i.setFromObject(r),i.isEmpty()||(i.getBoundingSphere(t),t.radius>80||e.push({o:r,c:t.center.clone(),r:t.radius})));let s=0;r.push((t,n)=>{if(!(s++%6))for(let t of e)t.o.visible=t.c.distanceToSquared(n.position)<(450+t.r)**2})}let pe=[N,ne,ne.target,re,ie,ae],me=!1;function he(){if(me)return null;me=!0,r.length=0,e.remove(n,...pe);let t=th(n);for(let e of pe)e.dispose&&e.dispose();return t}function ge(){me||e.remove(n,...pe)}function _e(){me||e.add(n,...pe)}return{root:n,pads:O,finishGate:j,key:ne,setTitleLights:se,setTitleAccent:fe,dispose:he,detach:ge,attach:_e,update(e,t){for(let n of r)n(e,t)}}}function th(e){let t=new Set,n=new Set,r=new Set,i=e=>{e&&e.isTexture&&r.add(e)};e.traverse(e=>{if(e.geometry&&t.add(e.geometry),e.material)for(let t of Array.isArray(e.material)?e.material:[e.material])n.add(t);e.isInstancedMesh&&e.dispose()});for(let e of n){for(let t of Object.keys(e))i(e[t]);if(e.uniforms)for(let t of Object.values(e.uniforms))i(t&&t.value);e.dispose()}for(let e of t)e.dispose();for(let e of r)e.dispose();return{geometries:t.size,materials:n.size,textures:r.size}}function nh(e,t){let n=[],r=[];for(let i=0;i<=8;i++){let a=e.s0+(e.s1-e.s0)*i/8;if(rm(a,t,0,Wm),n.push(Wm.p[0],Wm.p[1],Wm.p[2]),rm(a,t,jp(e,a),Wm),n.push(Wm.p[0],Wm.p[1],Wm.p[2]),i<8){let e=i*2;r.push(e,e+2,e+1,e+1,e+2,e+3)}}let i=new Yr;return i.setAttribute(`position`,new Lr(n,3)),i.setIndex(r),i.computeVertexNormals(),i}function rh(e,t){let n=[],r=[],i=Math.max(8,Math.ceil((e.s1-e.s0)/4));for(let a=0;a<=i;a++){let o=e.s0+(e.s1-e.s0)*a/i,s=jp(e,o);if(rm(o,t,s-.1,Wm),n.push(Wm.p[0],Wm.p[1],Wm.p[2]),rm(o,t,s+.08,Wm),n.push(Wm.p[0],Wm.p[1],Wm.p[2]),a<i){let e=a*2;r.push(e,e+2,e+1,e+1,e+2,e+3)}}let a=new Yr;return a.setAttribute(`position`,new Lr(n,3)),a.setIndex(r),a}var ih={standard:{a:new V(`#ff2a1a`),b:new V(`#ff8a1a`),core:new V(`#38e8ff`)},long:{a:new V(`#a05bff`),b:new V(`#ff3cd2`),core:new V(`#ffffff`)},charge:{a:new V(`#ffc21a`),b:new V(`#ff7a1a`),core:new V(`#ff2a6a`)}},ah=null;function oh(){if(ah)return ah;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.25,`rgba(255,255,255,0.45)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),ah=new Ca(e),ah}var sh=.17,ch=.5,lh=new Da(1,1,1);function uh(e){let t=[],n=1.75,r=Math.round(n*Math.SQRT2*4/sh);for(let i=0;i<r;i++){let a=i/r,o=Math.floor(a*4),s=a*4-o,c=[[0,n],[n,0],[0,-1.75],[-1.75,0],[0,n]],[l,u]=c[o],[d,f]=c[o+1],p=l+(d-l)*s,m=u+(f-u)*s,h=Math.round(p/sh)*sh,g=Math.round(m/sh)*sh;e()<.12||(t.push([h,g,0,1]),e()<.75&&t.push([h*.9,g*.9,0,1]),e()<.2&&t.push([h*(1.08+e()*.1),g*(1.08+e()*.1),(e()-.5)*.3,.7]))}for(let n=0;n<26;n++){let n=e()*Math.PI*2,r=.5+e()*.9;t.push([Math.round(Math.cos(n)*r/sh)*sh,Math.round(Math.sin(n)*r/sh)*sh,0,.6])}return t}var dh=class{constructor(e,t,n=null){this.scene=e,this.targetStyle=n&&n.targetStyle||null,this.build(t)}dispose(){let e=new Set,t=new Set;for(let n of this.list)this.scene.remove(n.g),n.g.traverse(n=>{n.geometry&&n.geometry!==lh&&e.add(n.geometry),n.material&&t.add(n.material),n.isInstancedMesh&&n.dispose()});for(let t of e)t.dispose();for(let e of t)e.dispose();let n=this.list.length;return this.list=[],{targets:n,geometries:e.size,materials:t.size}}stash(){let e=this.list;for(let t of e)this.scene.remove(t.g);return this.list=[],e}unstash(e){this.list=e;for(let t of e)this.scene.add(t.g)}build(e){let t=this.scene;this.list=[];let n=77,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff,i=new So(.955,1,4,1,0),a=new So(.93,1,4,1,0),o=new xo(1,1),s=this.targetStyle,c=s&&s.lockRingRim?new So(.92,1.035,4,1,0):null;for(let n of e){let e=ih[n.type],l=new Kn;Um(l,n.s,n.u,(n.onTop||0)+3),t.add(l);let u=new Kn;u.scale.setScalar(ch),l.add(u);let d=uh(r),f=new Ji(lh,new di({color:0xffffff,toneMapped:!0}),d.length),p=new V;d.forEach((t,n)=>{p.copy(e.a).lerp(e.b,r()*.7).multiplyScalar(2.2*t[3]),f.setColorAt(n,p)}),u.add(f);let m=new di({color:e.core.clone().multiplyScalar(2.4),transparent:!0,opacity:.95,side:2}),h=new H(new So(.34,.5,4,1,0),m),g=new H(new Oa(.34,4,0),new di({color:e.core.clone().multiplyScalar(.8),transparent:!0,opacity:.55,side:2}));h.add(g),u.add(h);let _=s&&s.backingColor?new V(s.backingColor):e.a.clone().multiplyScalar(.18),v=s&&s.backingOpacity!==void 0?s.backingOpacity:.7,y=new H(new Oa(1.62,4,0),new di({color:_,transparent:!0,opacity:v,side:2,depthWrite:!1}));y.position.z=-.05,u.add(y);let b=new H(o,new di({map:oh(),color:e.a.clone().multiplyScalar(1.2),transparent:!0,blending:2,depthWrite:!1,opacity:.85}));b.scale.setScalar(7),b.position.z=-.2,u.add(b);let x=null,S=null;c&&(S=new di({color:new V(s.lockRingRimColor||`#0B1726`),transparent:!0,opacity:0,side:2,depthWrite:!1}),x=new H(c,S),x.position.z=-.02,l.add(x));let C=new di({color:0xffffff,transparent:!0,opacity:0,side:2,depthWrite:!1,blending:2}),w=new H(i,C);l.add(w);let T=new di({color:0xffffff,transparent:!0,opacity:0,side:2,depthWrite:!1,blending:2}),E=new H(a,T);l.add(E);let D=new di({color:new V(`#bff6ff`).multiplyScalar(3),transparent:!0,opacity:0,blending:2,depthWrite:!1,side:2}),O=new H(new xo(6.5,.09),D);O.rotation.z=-.55,O.position.z=.3,l.add(O);let ee=new H(new xo(6.5,.7),new di({map:oh(),color:new V(`#ff5a3a`).multiplyScalar(1.5),transparent:!0,opacity:0,blending:2,depthWrite:!1,side:2}));O.add(ee);let k=d.map(e=>new z(e[0],e[1],e[2])),A=d.map(e=>new z(e[0]*(2+r()*4),e[1]*(2+r()*4)+1,(r()-.2)*6));this.list.push({def:n,g:l,body:u,im:f,base:k,vel:A,core:h,coreMat:m,glow:b,ring:w,ringMat:C,ringRim:x,ringRimMat:S,frame:E,frameMat:T,slash:O,slashMat:D,slashGlow:ee,fill:y,state:`live`,t:0,flash:0,jitterT:0,pts:d.length})}this._o=new Gn,this.update(0,null,0)}byDef(e){return this.list.find(t=>t.def.id===e.id||t.def===e)}setState(e,t){let n=this.list.find(t=>t.def.s===e.s&&t.def.u===e.u);n&&(n.state=t,n.t=0,t===`hit`&&(n.flash=1),t===`miss`&&(n.flash=.6))}relocate(e){let t=this.list.find(t=>t.def.s===e.s&&t.def.u===e.u);t&&e.hitS!==void 0&&(Um(t.g,e.hitS,e.hitU,e.hitH+3),t.atS=e.hitS,t.state=`locked`,t.flash=.8,t.jitterT=0)}hideNotLive(e){this.list.forEach((t,n)=>{e[n]&&e[n].state!==`live`&&(t.state=`done`,t.g.visible=!1)})}reset(){for(let e of this.list)e.atS!==void 0&&(Um(e.g,e.def.s,e.def.u,(e.def.onTop||0)+3),e.atS=void 0),e.appeared=!1,e.body.scale.setScalar(ch*.6),e.state=`live`,e.t=0,e.flash=0,e.g.visible=!0,e.g.scale.setScalar(1),e.slashMat.opacity=0,e.slashGlow.material.opacity=0}update(e,t,n,r=null){let i=this._o,a=t?t.p.s:0;for(let o of this.list){let s=(o.atS===void 0?o.def.s:o.atS)-a,c=s>-40&&s<W.lockRange+120;if(o.g.visible=c&&o.state!==`done`,!o.g.visible)continue;o.t+=e,o.flash=Math.max(0,o.flash-e*3);let l=!!(t&&t.ringTarget&&t.ringTarget.id===o.def.id);if(o.state===`live`&&!o.appeared&&(s<=W.lockRange||l)&&(o.appeared=!0,o.appearT=0,o.flash=Math.max(o.flash,1)),o.state===`live`||o.state===`locked`){if(o.appeared||o.state===`locked`){o.appearT=(o.appearT||0)+e;let t=Math.min(1,o.appearT/.18);o.body.scale.setScalar(ch*(.6+.4*t+Math.sin(Math.PI*t)*.25))}else o.body.scale.setScalar(ch*.6);o.jitterT-=e;let a=Math.sin(n*2+o.def.s)*.08;if(o.core.rotation.z=n*1.4,o.core.scale.setScalar(1+Math.sin(n*6+o.def.s)*.08),o.jitterT<=0){o.jitterT=.08;for(let e=0;e<o.pts;e++){let t=o.base[e],n=Math.random()<.06?sh*(Math.random()<.5?-1:1)*2:0;i.position.set(t.x+n,t.y+a,t.z),i.scale.setScalar(sh*(Math.random()<.04?.4:.95)),i.rotation.set(0,0,0),i.updateMatrix(),o.im.setMatrixAt(e,i.matrix)}o.im.instanceMatrix.needsUpdate=!0}if(t&&(t.p.mode===`run`||t.p.mode===`dash`||t.p.mode===`hold`)&&s>-.5&&l){let e=t.ringTiming(),n=r&&r.ringPhase!==void 0?r.ringPhase:e.phase,i=1.85*ch*Math.min(16,Math.max(1,s/8));o.ring.scale.setScalar(i*(1+(1-n)*1.6));let a=W.windows,c=e.err<=a.perfect;o.ringMat.color.set(c?`#ffffff`:e.err<=a.good?`#ffd23a`:`#ff6a5a`).multiplyScalar(c?3:1.8),o.ringMat.opacity=Math.min(1,e.e/.12)*(.55+.45*n),o.ringRim&&(o.ringRim.scale.copy(o.ring.scale),o.ringRimMat.opacity=o.ringMat.opacity*.85),o.frame.scale.setScalar(i);let l=Math.max(0,1-e.err/a.good);o.frameMat.color.set(l>0?`#ffffff`:`#38e8ff`).multiplyScalar(1+l*2),o.frameMat.opacity=Math.min(1,e.e/.12)*(.3+.7*l)}else o.ringMat.opacity=0,o.frameMat.opacity=0,o.ringRimMat&&(o.ringRimMat.opacity=0);o.glow.material.opacity=(o.appeared||o.state===`locked`?.6:.3)+Math.sin(n*5+o.def.s)*.15+o.flash}else if(o.state===`hit`||o.state===`miss`){let e=o.state===`hit`,t=o.t;for(let n=0;n<o.pts;n++){let r=o.base[n],a=o.vel[n],s=e?1:.35;i.position.set(r.x+a.x*t*s,r.y+a.y*t*s-(e?0:4*t*t),r.z+a.z*t*s),i.scale.setScalar(sh*Math.max(0,1-t*(e?1.5:1.1))*(e?1.4:1)),i.rotation.set(t*a.x,t*a.y,0),i.updateMatrix(),o.im.setMatrixAt(n,i.matrix)}if(o.im.instanceMatrix.needsUpdate=!0,o.ringMat.opacity=0,o.frameMat.opacity=0,o.ringRimMat&&(o.ringRimMat.opacity=0),o.core.scale.setScalar(Math.max(0,1-t*4)),o.fill.visible=t<.08,o.glow.material.opacity=Math.max(0,(e?2.2:.6)*(1-t*2.5)),o.glow.scale.setScalar(7+t*(e?22:4)),e){let e=Math.min(1,t/.04)*Math.max(0,1-(t-.08)/.3);o.slashMat.opacity=e,o.slashGlow.material.opacity=e*.9,o.slash.scale.set(.3+Math.min(1,t/.06)*.9,1+t*2,1)}t>.9&&(o.state=`done`)}else if(o.state===`gone`){let e=o.t;o.g.scale.setScalar(Math.max(.001,1-e*2.5)),o.ringMat.opacity=0,o.frameMat.opacity=0,o.ringRimMat&&(o.ringRimMat.opacity=0),e>.4&&(o.state=`done`)}}}};function fh(e){let t=new Map,n=new Map,r=e.clone();return ph(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function ph(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)ph(e.children[r],t.children[r],n)}var mh=class extends ys{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new xh(e)}),this.register(function(e){return new Sh(e)}),this.register(function(e){return new Ch(e)}),this.register(function(e){return new Mh(e)}),this.register(function(e){return new Nh(e)}),this.register(function(e){return new Ph(e)}),this.register(function(e){return new Th(e)}),this.register(function(e){return new Eh(e)}),this.register(function(e){return new Dh(e)}),this.register(function(e){return new Oh(e)}),this.register(function(e){return new bh(e)}),this.register(function(e){return new kh(e)}),this.register(function(e){return new wh(e)}),this.register(function(e){return new jh(e)}),this.register(function(e){return new Ah(e)}),this.register(function(e){return new vh(e)}),this.register(function(e){return new Fh(e,_h.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Fh(e,_h.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Ih(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Js.extractUrlBase(e);a=Js.resolveURL(t,this.path)}else a=Js.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Ss(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Lh){try{a[_h.KHR_BINARY_GLTF]=new Bh(e)}catch(e){r&&r(e);return}i=JSON.parse(a[_h.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new fg(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case _h.KHR_MATERIALS_UNLIT:a[t]=new yh;break;case _h.KHR_DRACO_MESH_COMPRESSION:a[t]=new Vh(i,this.dracoLoader);break;case _h.KHR_TEXTURE_TRANSFORM:a[t]=new Hh;break;case _h.KHR_MESH_QUANTIZATION:a[t]=new Uh;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function hh(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function gh(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var _h={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},vh=class{constructor(e){this.parser=e,this.name=_h.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new V(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],tt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new Ks(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new Us(s),o.distance=c;break;case`spot`:o=new Vs(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),ig(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},yh=class{constructor(){this.name=_h.KHR_MATERIALS_UNLIT}getMaterialType(){return di}extendParams(e,t,n){let r=[];e.color=new V(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],tt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,et))}return Promise.all(r)}},bh=class{constructor(e){this.parser=e,this.name=_h.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=gh(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},xh=class{constructor(e){this.parser=e,this.name=_h.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return gh(this.parser,e,this.name)===null?null:Io}extendMaterialParams(e,t){let n=gh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new R(e,e)}return Promise.all(r)}},Sh=class{constructor(e){this.parser=e,this.name=_h.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return gh(this.parser,e,this.name)===null?null:Io}extendMaterialParams(e,t){let n=gh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},Ch=class{constructor(e){this.parser=e,this.name=_h.KHR_MATERIALS_DISPERSION}getMaterialType(e){return gh(this.parser,e,this.name)===null?null:Io}extendMaterialParams(e,t){let n=gh(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},wh=class{constructor(e){this.parser=e,this.name=_h.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return gh(this.parser,e,this.name)===null?null:Io}extendMaterialParams(e,t){let n=gh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Th=class{constructor(e){this.parser=e,this.name=_h.KHR_MATERIALS_SHEEN}getMaterialType(e){return gh(this.parser,e,this.name)===null?null:Io}extendMaterialParams(e,t){let n=gh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new V(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],tt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,et)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Eh=class{constructor(e){this.parser=e,this.name=_h.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return gh(this.parser,e,this.name)===null?null:Io}extendMaterialParams(e,t){let n=gh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Dh=class{constructor(e){this.parser=e,this.name=_h.KHR_MATERIALS_VOLUME}getMaterialType(e){return gh(this.parser,e,this.name)===null?null:Io}extendMaterialParams(e,t){let n=gh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new V().setRGB(i[0],i[1],i[2],tt),Promise.all(r)}},Oh=class{constructor(e){this.parser=e,this.name=_h.KHR_MATERIALS_IOR}getMaterialType(e){return gh(this.parser,e,this.name)===null?null:Io}extendMaterialParams(e,t){let n=gh(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},kh=class{constructor(e){this.parser=e,this.name=_h.KHR_MATERIALS_SPECULAR}getMaterialType(e){return gh(this.parser,e,this.name)===null?null:Io}extendMaterialParams(e,t){let n=gh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new V().setRGB(i[0],i[1],i[2],tt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,et)),Promise.all(r)}},Ah=class{constructor(e){this.parser=e,this.name=_h.EXT_MATERIALS_BUMP}getMaterialType(e){return gh(this.parser,e,this.name)===null?null:Io}extendMaterialParams(e,t){let n=gh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},jh=class{constructor(e){this.parser=e,this.name=_h.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return gh(this.parser,e,this.name)===null?null:Io}extendMaterialParams(e,t){let n=gh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Mh=class{constructor(e){this.parser=e,this.name=_h.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Nh=class{constructor(e){this.parser=e,this.name=_h.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Ph=class{constructor(e){this.parser=e,this.name=_h.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Fh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Ih=class{constructor(e){this.name=_h.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==qh.TRIANGLES&&e.mode!==qh.TRIANGLE_STRIP&&e.mode!==qh.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new B,n=new z,a=new Jt,s=new z(1,1,1),c=new Ji(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Bi(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new Yr,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Bi(t.array,t.itemSize,t.normalized))}Gn.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Lh=`glTF`,Rh=12,zh={JSON:0x4e4f534a,BIN:5130562},Bh=class{constructor(e){this.name=_h.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Rh),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Lh)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Rh,i=new DataView(e,Rh),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===zh.JSON){let r=new Uint8Array(e,Rh+a,t);this.content=n.decode(r)}else if(r===zh.BIN){let n=Rh+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Vh=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=_h.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Qh[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Qh[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Jh[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,tt,n)})})}},Hh=class{constructor(){this.name=_h.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Uh=class{constructor(){this.name=_h.KHR_MESH_QUANTIZATION}},Wh=class extends Yo{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Gh=new Jt,Kh=class extends Wh{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Gh.fromArray(i).normalize().toArray(i),i}},qh={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Jh={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Yh={9728:p,9729:g,9984:m,9985:_,9986:h,9987:v},Xh={33071:d,33648:f,10497:u},Zh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Qh={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},$h={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},eg={CUBICSPLINE:void 0,LINEAR:Ge,STEP:We},tg={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function ng(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Fo({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function rg(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function ig(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function ag(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function og(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function sg(e){let t,n=e.extensions&&e.extensions[_h.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+cg(n.attributes):e.indices+`:`+cg(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+cg(e.targets[n]);return t}function cg(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function lg(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function ug(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var dg=new B,fg=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new hh,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new Ts(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Xs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ss(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return rg(i,a,r),ig(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_h.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Js.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=Zh[r.type],t=Jh[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Pr(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=Zh[r.type],o=Jh[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Xr(f,u/s),t.cache.add(n,c)),p=new $r(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Pr(f,a,d);if(r.sparse!==void 0){let t=Zh.SCALAR,n=Jh[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Pr(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Yh[n.magFilter]||1006,t.minFilter=Yh[n.minFilter]||1008,t.wrapS=Xh[n.wrapS]||1e3,t.wrapT=Xh[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new pn(e);t.needsUpdate=!0,n(t)}),t.load(Js.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),ig(e,a),e.userData.mimeType=a.mimeType||ug(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[_h.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[_h.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[_h.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ha,ai.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ta,ai.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Fo}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[_h.KHR_MATERIALS_UNLIT]){let e=r[_h.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new V(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],tt),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,et)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||tg.OPAQUE;if(l===tg.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===tg.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==di&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new R(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==di&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==di){let e=i.emissiveFactor;o.emissive=new V().setRGB(e[0],e[1],e[2],tt)}return i.emissiveTexture!==void 0&&a!==di&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,et)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),ig(n,i),t.associations.set(n,{materials:e}),i.extensions&&rg(r,n,i),n})}createUniqueName(e){let t=hc.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[_h.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return mg(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=sg(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[_h.KHR_DRACO_MESH_COMPRESSION]?i(o):mg(new Yr,o,t),o.mode===qh.TRIANGLE_STRIP?e=e.then(e=>Em(e,1)):o.mode===qh.TRIANGLE_FAN&&(e=e.then(e=>Em(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?ng(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===qh.TRIANGLES||u.mode===qh.TRIANGLE_STRIP||u.mode===qh.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new Pi(l,f):new H(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===qh.LINES)d=new pa(l,f);else if(u.mode===qh.LINE_STRIP)d=new la(l,f);else if(u.mode===qh.LINE_LOOP)d=new ma(l,f);else if(u.mode===qh.POINTS)d=new ba(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&og(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),ig(d,i),u.extensions&&rg(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&rg(r,c[0],i),c[0];let l=new Kn;i.extensions&&rg(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new zs(qt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Ws(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ig(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new B;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new zi(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new ps(i,void 0,l);return ig(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,dg)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new z().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Fi:t.length>1?new Kn:t.length===1?t[0]:new Gn,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),ig(o,i),i.extensions&&rg(n,o,i),i.matrix!==void 0){let e=new B;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new Kn;n.name&&(i.name=r.createUniqueName(n.name)),ig(i,n),n.extensions&&rg(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(fh(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof ai||e instanceof pn)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}$h[i.path]===$h.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch($h[i.path]){case $h.weights:l=cs;break;case $h.rotation:l=us;break;case $h.translation:case $h.scale:l=fs;break;default:l=n.itemSize===1?cs:fs}let u=r.interpolation===void 0?Ge:eg[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+$h[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=lg(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof us?Kh:Wh)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function pg(e,t,n){let r=t.attributes,i=new gr;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new z(t[0],t[1],t[2]),new z(a[0],a[1],a[2])),e.normalized){let t=lg(Jh[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new z,t=new z;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=lg(Jh[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Vr;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function mg(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Qh[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return nn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nn.workingColorSpace}" not supported.`),ig(e,t),pg(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:ag(e,t.targets,n)})}var hg=Uint8Array,gg=Uint16Array,_g=Int32Array,vg=new hg([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),yg=new hg([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),bg=new hg([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),xg=function(e,t){for(var n=new gg(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new _g(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},Sg=xg(vg,2),Cg=Sg.b,wg=Sg.r;Cg[28]=258,wg[258]=28;var Tg=xg(yg,0),Eg=Tg.b;Tg.r;for(var Dg=new gg(32768),Og=0;Og<32768;++Og){var kg=(Og&43690)>>1|(Og&21845)<<1;kg=(kg&52428)>>2|(kg&13107)<<2,kg=(kg&61680)>>4|(kg&3855)<<4,Dg[Og]=((kg&65280)>>8|(kg&255)<<8)>>1}for(var Ag=(function(e,t,n){for(var r=e.length,i=0,a=new gg(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new gg(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new gg(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[Dg[d]>>c]=l}else for(s=new gg(r),i=0;i<r;++i)e[i]&&(s[i]=Dg[o[e[i]-1]++]>>15-e[i]);return s}),jg=new hg(288),Og=0;Og<144;++Og)jg[Og]=8;for(var Og=144;Og<256;++Og)jg[Og]=9;for(var Og=256;Og<280;++Og)jg[Og]=7;for(var Og=280;Og<288;++Og)jg[Og]=8;for(var Mg=new hg(32),Og=0;Og<32;++Og)Mg[Og]=5;var Ng=Ag(jg,9,1),Pg=Ag(Mg,5,1),Fg=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},Ig=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},Lg=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},Rg=function(e){return(e+7)/8|0},zg=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new hg(e.subarray(t,n))},Bg=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`extra field too long`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`],Vg=function(e,t,n){var r=Error(t||Bg[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,Vg),!n)throw r;return r},Hg=function(e,t,n,r){var i=e.length,a=r?r.length:0;if(!i||t.f&&!t.l)return n||new hg(0);var o=!n,s=o||t.i!=2,c=t.i;o&&(n=new hg(i*3));var l=function(e){var t=n.length;if(e>t){var r=new hg(Math.max(t*2,e));r.set(n),n=r}},u=t.f||0,d=t.p||0,f=t.b||0,p=t.l,m=t.d,h=t.m,g=t.n,_=i*8;do{if(!p){u=Ig(e,d,1);var v=Ig(e,d+1,3);if(d+=3,!v){var y=Rg(d)+4,b=e[y-4]|e[y-3]<<8,x=y+b;if(x>i){c&&Vg(0);break}s&&l(f+b),n.set(e.subarray(y,x),f),t.b=f+=b,t.p=d=x*8,t.f=u;continue}if(v==1)p=Ng,m=Pg,h=9,g=5;else if(v==2){var S=Ig(e,d,31)+257,C=Ig(e,d+10,15)+4,w=S+Ig(e,d+5,31)+1;d+=14;for(var T=new hg(w),E=new hg(19),D=0;D<C;++D)E[bg[D]]=Ig(e,d+D*3,7);d+=C*3;for(var O=Fg(E),ee=(1<<O)-1,k=Ag(E,O,1),D=0;D<w;){var A=k[Ig(e,d,ee)];d+=A&15;var y=A>>4;if(y<16)T[D++]=y;else{var te=0,j=0;for(y==16?(j=3+Ig(e,d,3),d+=2,te=T[D-1]):y==17?(j=3+Ig(e,d,7),d+=3):y==18&&(j=11+Ig(e,d,127),d+=7);j--;)T[D++]=te}}var M=T.subarray(0,S),N=T.subarray(S);h=Fg(M),g=Fg(N),p=Ag(M,h,1),m=Ag(N,g,1)}else Vg(1);if(d>_){c&&Vg(0);break}}s&&l(f+131072);for(var ne=(1<<h)-1,re=(1<<g)-1,ie=d;;ie=d){var te=p[Lg(e,d)&ne],ae=te>>4;if(d+=te&15,d>_){c&&Vg(0);break}if(te||Vg(2),ae<256)n[f++]=ae;else if(ae==256){ie=d,p=null;break}else{var oe=ae-254;if(ae>264){var D=ae-257,se=vg[D];oe=Ig(e,d,(1<<se)-1)+Cg[D],d+=se}var ce=m[Lg(e,d)&re],le=ce>>4;ce||Vg(3),d+=ce&15;var N=Eg[le];if(le>3){var se=yg[le];N+=Lg(e,d)&(1<<se)-1,d+=se}if(d>_){c&&Vg(0);break}s&&l(f+131072);var P=f+oe;if(f<N){var ue=a-N,de=Math.min(N,P);for(ue+f<0&&Vg(3);f<de;++f)n[f]=r[ue+f]}for(;f<P;++f)n[f]=n[f-N]}}t.l=p,t.p=ie,t.b=f,t.f=u,p&&(u=1,t.m=h,t.d=m,t.n=g)}while(!u);return f!=n.length&&o?zg(n,0,f):n.subarray(0,f)},Ug=new hg(0),Wg=function(e,t){return((e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31)&&Vg(6,`invalid zlib data`),(e[1]>>5&1)==+!t&&Vg(6,`invalid zlib data: `+(e[1]&32?`need`:`unexpected`)+` dictionary`),(e[1]>>3&4)+2};function Gg(e,t){return Hg(e.subarray(Wg(e,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var Kg=typeof TextDecoder<`u`&&new TextDecoder;try{Kg.decode(Ug,{stream:!0})}catch{}function qg(e,t,n){let r=n.length-e-1;if(t>=n[r])return r-1;if(t<=n[e])return e;let i=e,a=r,o=Math.floor((i+a)/2);for(;t<n[o]||t>=n[o+1];)t<n[o]?a=o:i=o,o=Math.floor((i+a)/2);return o}function Jg(e,t,n,r){let i=[],a=[],o=[];i[0]=1;for(let s=1;s<=n;++s){a[s]=t-r[e+1-s],o[s]=r[e+s]-t;let n=0;for(let e=0;e<s;++e){let t=o[e+1],r=a[s-e],c=i[e]/(t+r);i[e]=n+t*c,n=r*c}i[s]=n}return i}function Yg(e,t,n,r){let i=qg(e,r,t),a=Jg(i,r,e,t),o=new mn(0,0,0,0);for(let t=0;t<=e;++t){let r=n[i-e+t],s=a[t],c=r.w*s;o.x+=r.x*c,o.y+=r.y*c,o.z+=r.z*c,o.w+=r.w*s}return o}function Xg(e,t,n,r,i){let a=[];for(let e=0;e<=n;++e)a[e]=0;let o=[];for(let e=0;e<=r;++e)o[e]=a.slice(0);let s=[];for(let e=0;e<=n;++e)s[e]=a.slice(0);s[0][0]=1;let c=a.slice(0),l=a.slice(0);for(let r=1;r<=n;++r){c[r]=t-i[e+1-r],l[r]=i[e+r]-t;let n=0;for(let e=0;e<r;++e){let t=l[e+1],i=c[r-e];s[r][e]=t+i;let a=s[e][r-1]/s[r][e];s[e][r]=n+t*a,n=i*a}s[r][r]=n}for(let e=0;e<=n;++e)o[0][e]=s[e][n];for(let e=0;e<=n;++e){let t=0,i=1,c=[];for(let e=0;e<=n;++e)c[e]=a.slice(0);c[0][0]=1;for(let a=1;a<=r;++a){let r=0,l=e-a,u=n-a;e>=a&&(c[i][0]=c[t][0]/s[u+1][l],r=c[i][0]*s[l][u]);let d=l>=-1?1:-l,f=e-1<=u?a-1:n-e;for(let e=d;e<=f;++e)c[i][e]=(c[t][e]-c[t][e-1])/s[u+1][l+e],r+=c[i][e]*s[l+e][u];e<=u&&(c[i][a]=-c[t][a-1]/s[u+1][e],r+=c[i][a]*s[e][u]),o[a][e]=r;let p=t;t=i,i=p}}let u=n;for(let e=1;e<=r;++e){for(let t=0;t<=n;++t)o[e][t]*=u;u*=n-e}return o}function Zg(e,t,n,r,i){let a=i<e?i:e,o=[],s=qg(e,r,t),c=Xg(s,r,e,a,t),l=[];for(let e=0;e<n.length;++e){let t=n[e].clone(),r=t.w;t.x*=r,t.y*=r,t.z*=r,l[e]=t}for(let t=0;t<=a;++t){let n=l[s-e].clone().multiplyScalar(c[t][0]);for(let r=1;r<=e;++r)n.add(l[s-e+r].clone().multiplyScalar(c[t][r]));o[t]=n}for(let e=a+1;e<=i+1;++e)o[e]=new mn(0,0,0);return o}function Qg(e,t){let n=1;for(let t=2;t<=e;++t)n*=t;let r=1;for(let e=2;e<=t;++e)r*=e;for(let n=2;n<=e-t;++n)r*=n;return n/r}function $g(e){let t=e.length,n=[],r=[];for(let i=0;i<t;++i){let t=e[i];n[i]=new z(t.x,t.y,t.z),r[i]=t.w}let i=[];for(let e=0;e<t;++e){let t=n[e].clone();for(let n=1;n<=e;++n)t.sub(i[e-n].clone().multiplyScalar(Qg(e,n)*r[n]));i[e]=t.divideScalar(r[0])}return i}function e_(e,t,n,r,i){return $g(Zg(e,t,n,r,i))}var t_=class extends Ia{constructor(e,t,n,r,i){super();let a=t?t.length-1:0,o=n?n.length:0;this.degree=e,this.knots=t,this.controlPoints=[],this.startKnot=r||0,this.endKnot=i||a;for(let e=0;e<o;++e){let t=n[e];this.controlPoints[e]=new mn(t.x,t.y,t.z,t.w)}}getPoint(e,t=new z){let n=t,r=this.knots[this.startKnot]+e*(this.knots[this.endKnot]-this.knots[this.startKnot]),i=Yg(this.degree,this.knots,this.controlPoints,r);return i.w!==1&&i.divideScalar(i.w),n.set(i.x,i.y,i.z)}getTangent(e,t=new z){let n=t,r=this.knots[0]+e*(this.knots[this.knots.length-1]-this.knots[0]),i=e_(this.degree,this.knots,this.controlPoints,r,1);return n.copy(i[1]).normalize(),n}copy(e){return super.copy(e),this.degree=e.degree,this.knots=[...e.knots],this.controlPoints=e.controlPoints.map(e=>e.clone()),this.startKnot=e.startKnot,this.endKnot=e.endKnot,this}toJSON(){let e=super.toJSON();return e.degree=this.degree,e.knots=[...this.knots],e.controlPoints=this.controlPoints.map(e=>e.toArray()),e.startKnot=this.startKnot,e.endKnot=this.endKnot,e}fromJSON(e){return super.fromJSON(e),this.degree=e.degree,this.knots=[...e.knots],this.controlPoints=e.controlPoints.map(e=>new mn(e[0],e[1],e[2],e[3])),this.startKnot=e.startKnot,this.endKnot=e.endKnot,this}},n_,r_,i_,a_=class extends ys{constructor(e){super(e),this.trimAnimationClips=!1}load(e,t,n,r){let i=this,a=i.path===``?Js.extractUrlBase(e):i.path,o=new Ss(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(i.path),o.setResponseType(`arraybuffer`),o.setRequestHeader(i.requestHeader),o.setWithCredentials(i.withCredentials),o.load(e,function(n){try{t(i.parse(n,a))}catch(t){r?r(t):console.error(t),i.manager.itemError(e)}},n,r)}parse(e,t){if(p_(e))n_=new u_().parse(e);else{let t=w_(e);if(!m_(t))throw Error(`THREE.FBXLoader: Unknown format.`);if(h_(t)<7e3)throw Error(`THREE.FBXLoader: FBX version not supported, FileVersion: `+h_(t));n_=new l_().parse(t)}let n=new Ts(this.manager).setPath(this.resourcePath||t).setCrossOrigin(this.crossOrigin);return n.setPriority(this.priority),n.setCache(this.cache),new o_(n,this.manager,this.trimAnimationClips).parse(n_)}},o_=class{constructor(e,t,n){this.textureLoader=e,this.manager=t,this.trimAnimationClips=n}parse(){r_=this.parseConnections();let e=this.parseImages(),t=this.parseTextures(e),n=this.parseMaterials(t),r=this.parseDeformers(),i=new s_().parse(r);return this.parseScene(r,i,n),i_}parseConnections(){let e=new Map;return`Connections`in n_&&n_.Connections.connections.forEach(function(t){let n=t[0],r=t[1],i=t[2];e.has(n)||e.set(n,{parents:[],children:[]});let a={ID:r,relationship:i};e.get(n).parents.push(a),e.has(r)||e.set(r,{parents:[],children:[]});let o={ID:n,relationship:i};e.get(r).children.push(o)}),e}parseImages(){let e={},t={};if(`Video`in n_.Objects){let n=n_.Objects.Video;for(let r in n){let i=n[r],a=parseInt(r);if(e[a]=i.RelativeFilename||i.Filename,`Content`in i){let e=i.Content instanceof ArrayBuffer&&i.Content.byteLength>0,a=typeof i.Content==`string`&&i.Content!==``;if(e||a){let e=this.parseImage(n[r]);t[i.RelativeFilename||i.Filename]=e}}}}for(let n in e){let r=e[n];e[n]=t[r]===void 0?e[n].split(`\\`).pop():t[r]}return e}parseImage(e){let t=e.Content,n=e.RelativeFilename||e.Filename,r=n.slice(n.lastIndexOf(`.`)+1).toLowerCase(),i;switch(r){case`bmp`:i=`image/bmp`;break;case`jpg`:case`jpeg`:i=`image/jpeg`;break;case`png`:i=`image/png`;break;case`tif`:i=`image/tiff`;break;case`tga`:this.manager.getHandler(`.tga`)===null&&console.warn(`FBXLoader: TGA loader not found, skipping `,n),i=`image/tga`;break;case`webp`:i=`image/webp`;break;default:console.warn(`FBXLoader: Image type "`+r+`" is not supported.`);return}if(typeof t==`string`)return`data:`+i+`;base64,`+t;{let e=new Uint8Array(t);return URL.createObjectURL(new Blob([e],{type:i}))}}parseTextures(e){let t=new Map;if(`Texture`in n_.Objects){let n=n_.Objects.Texture;for(let r in n){let i=this.parseTexture(n[r],e);t.set(parseInt(r),i)}}return t}parseTexture(e,t){let n=this.loadTexture(e,t);n.ID=e.id,n.name=e.attrName;let r=e.WrapModeU,i=e.WrapModeV,a=r===void 0?0:r.value,o=i===void 0?0:i.value;if(n.wrapS=a===0?u:d,n.wrapT=o===0?u:d,`Scaling`in e){let t=e.Scaling.value;n.repeat.x=t[0],n.repeat.y=t[1]}if(`Translation`in e){let t=e.Translation.value;n.offset.x=t[0],n.offset.y=t[1]}return n}loadTexture(e,t){let n=e.FileName.split(`.`).pop().toLowerCase(),r=this.manager.getHandler(`.${n}`);r===null&&(r=this.textureLoader);let i=r.path;i||r.setPath(this.textureLoader.path);let a=r_.get(e.id).children,o;if(a!==void 0&&a.length>0&&t[a[0].ID]!==void 0&&(o=t[a[0].ID],(o.indexOf(`blob:`)===0||o.indexOf(`data:`)===0)&&r.setPath(void 0)),o===void 0)return console.warn(`FBXLoader: Undefined filename, creating placeholder texture.`),new pn;let s=r.load(o);return r.setPath(i),s}parseMaterials(e){let t=new Map;if(`Material`in n_.Objects){let n=n_.Objects.Material;for(let r in n){let i=this.parseMaterial(n[r],e);i!==null&&t.set(parseInt(r),i)}}return t}parseMaterial(e,t){let n=e.id,r=e.attrName,i=e.ShadingModel;if(typeof i==`object`&&(i=i.value),!r_.has(n))return null;let a=this.parseParameters(e,t,n),o;switch(i.toLowerCase()){case`phong`:o=new Lo;break;case`lambert`:o=new Ro;break;default:console.warn(`THREE.FBXLoader: unknown material type "%s". Defaulting to MeshPhongMaterial.`,i),o=new Lo}return o.setValues(a),o.name=r,o}parseParameters(e,t,n){let r={};e.BumpFactor&&(r.bumpScale=e.BumpFactor.value),e.Diffuse?r.color=nn.colorSpaceToWorking(new V().fromArray(e.Diffuse.value),et):e.DiffuseColor&&(e.DiffuseColor.type===`Color`||e.DiffuseColor.type===`ColorRGB`)&&(r.color=nn.colorSpaceToWorking(new V().fromArray(e.DiffuseColor.value),et)),e.DisplacementFactor&&(r.displacementScale=e.DisplacementFactor.value),e.Emissive?r.emissive=nn.colorSpaceToWorking(new V().fromArray(e.Emissive.value),et):e.EmissiveColor&&(e.EmissiveColor.type===`Color`||e.EmissiveColor.type===`ColorRGB`)&&(r.emissive=nn.colorSpaceToWorking(new V().fromArray(e.EmissiveColor.value),et)),e.EmissiveFactor&&(r.emissiveIntensity=parseFloat(e.EmissiveFactor.value)),r.opacity=1-(e.TransparencyFactor?parseFloat(e.TransparencyFactor.value):0),(r.opacity===1||r.opacity===0)&&(r.opacity=e.Opacity?parseFloat(e.Opacity.value):null,r.opacity===null&&(r.opacity=1)),r.opacity<1&&(r.transparent=!0),e.ReflectionFactor&&(r.reflectivity=e.ReflectionFactor.value),e.Shininess&&(r.shininess=e.Shininess.value),e.Specular?r.specular=nn.colorSpaceToWorking(new V().fromArray(e.Specular.value),et):e.SpecularColor&&e.SpecularColor.type===`Color`&&(r.specular=nn.colorSpaceToWorking(new V().fromArray(e.SpecularColor.value),et));let i=this;return r_.get(n).children.forEach(function(e){let n=e.relationship;switch(n){case`Bump`:r.bumpMap=i.getTexture(t,e.ID);break;case`Maya|TEX_ao_map`:r.aoMap=i.getTexture(t,e.ID);break;case`DiffuseColor`:case`Maya|TEX_color_map`:r.map=i.getTexture(t,e.ID),r.map!==void 0&&(r.map.colorSpace=et);break;case`DisplacementColor`:r.displacementMap=i.getTexture(t,e.ID);break;case`EmissiveColor`:r.emissiveMap=i.getTexture(t,e.ID),r.emissiveMap!==void 0&&(r.emissiveMap.colorSpace=et);break;case`NormalMap`:case`Maya|TEX_normal_map`:r.normalMap=i.getTexture(t,e.ID);break;case`ReflectionColor`:r.envMap=i.getTexture(t,e.ID),r.envMap!==void 0&&(r.envMap.mapping=303,r.envMap.colorSpace=et);break;case`SpecularColor`:r.specularMap=i.getTexture(t,e.ID),r.specularMap!==void 0&&(r.specularMap.colorSpace=et);break;case`TransparentColor`:case`TransparencyFactor`:r.alphaMap=i.getTexture(t,e.ID),r.transparent=!0;break;default:console.warn(`THREE.FBXLoader: %s map is not supported in three.js, skipping texture.`,n)}}),r}getTexture(e,t){return`LayeredTexture`in n_.Objects&&t in n_.Objects.LayeredTexture&&(console.warn(`THREE.FBXLoader: layered textures are not supported in three.js. Discarding all but first layer.`),t=r_.get(t).children[0].ID),e.get(t)}parseDeformers(){let e={},t={};if(`Deformer`in n_.Objects){let n=n_.Objects.Deformer;for(let r in n){let i=n[r],a=r_.get(parseInt(r));if(i.attrType===`Skin`){let t=this.parseSkeleton(a,n);t.ID=r,a.parents.length>1&&console.warn(`THREE.FBXLoader: skeleton attached to more than one geometry is not supported.`),t.geometryID=a.parents[0].ID,e[r]=t}else if(i.attrType===`BlendShape`){let e={id:r};e.rawTargets=this.parseMorphTargets(a,n),e.id=r,a.parents.length>1&&console.warn(`THREE.FBXLoader: morph target attached to more than one geometry is not supported.`),t[r]=e}}}return{skeletons:e,morphTargets:t}}parseSkeleton(e,t){let n=[];return e.children.forEach(function(e){let r=t[e.ID];if(r.attrType!==`Cluster`)return;let i={ID:e.ID,indices:[],weights:[],transformLink:new B().fromArray(r.TransformLink.a)};`Indexes`in r&&(i.indices=r.Indexes.a,i.weights=r.Weights.a),n.push(i)}),{rawBones:n,bones:[]}}parseMorphTargets(e,t){let n=[];for(let r=0;r<e.children.length;r++){let i=e.children[r],a=t[i.ID],o={name:a.attrName,initialWeight:a.DeformPercent,id:a.id,fullWeights:a.FullWeights.a};if(a.attrType!==`BlendShapeChannel`)return;o.geoID=r_.get(parseInt(i.ID)).children.filter(function(e){return e.relationship===void 0})[0].ID,n.push(o)}return n}parseScene(e,t,n){i_=new Kn;let r=this.parseModels(e.skeletons,t,n),i=n_.Objects.Model,a=this;r.forEach(function(e){let t=i[e.ID];a.setLookAtProperties(e,t),r_.get(e.ID).parents.forEach(function(t){let n=r.get(t.ID);n!==void 0&&n.add(e)}),e.parent===null&&i_.add(e)}),this.addGlobalSceneSettings(),i_.traverse(function(e){if(e.userData.transformData){e.parent&&(e.userData.transformData.parentMatrix=e.parent.matrix,e.userData.transformData.parentMatrixWorld=e.parent.matrixWorld);let t=x_(e.userData.transformData);e.applyMatrix4(t),e.updateWorldMatrix()}});let o=this.parsePoseNodes(),s=new Set;for(let t in e.skeletons)e.skeletons[t].rawBones.forEach(function(n,r){let i=e.skeletons[t].bones[r];i&&s.add(i.ID)});let c=new B;i_.traverse(function(e){if(e.isBone&&e.ID!==void 0&&!s.has(e.ID)){let t=o[e.ID];t!==void 0&&(e.parent?(c.copy(e.parent.matrixWorld).invert(),c.multiply(t)):c.copy(t),c.decompose(e.position,e.quaternion,e.scale),e.updateMatrix(),e.matrixWorld.copy(t))}}),this.bindSkeleton(e.skeletons,t,r);let l=new c_(this.trimAnimationClips).parse();i_.children.length===1&&i_.children[0].isGroup&&(i_.children[0].animations=l,Object.assign(i_.children[0].userData,i_.userData),i_=i_.children[0]),i_.animations=l,`GlobalSettings`in n_&&`UpAxis`in n_.GlobalSettings&&n_.GlobalSettings.UpAxis.value===2&&(console.warn(`THREE.FBXLoader: You are loading an asset with a Z-UP coordinate system. The loader just rotates the asset to transform it into Y-UP. The vertex data are not converted.`),i_.rotation.set(-Math.PI/2,0,0))}parseModels(e,t,n){let r=new Map,i=n_.Objects.Model;for(let a in i){let o=parseInt(a),s=i[a],c=r_.get(o),l=this.buildSkeleton(c,e,o,s.attrName);if(!l){switch(s.attrType){case`Camera`:l=this.createCamera(c);break;case`Light`:l=this.createLight(c);break;case`Mesh`:l=this.createMesh(c,t,n);break;case`NurbsCurve`:l=this.createCurve(c,t);break;case`LimbNode`:case`Root`:l=new Fi;break;default:l=new Kn}l.name=s.attrName?hc.sanitizeNodeName(s.attrName):``,l.userData.originalName=s.attrName,l.ID=o}this.getTransformData(l,s),r.set(o,l)}return r}buildSkeleton(e,t,n,r){let i=null;return e.parents.forEach(function(e){for(let a in t){let o=t[a];o.rawBones.forEach(function(t,a){if(t.ID===e.ID){let e=i;i=new Fi,i.matrixWorld.copy(t.transformLink),i.name=r?hc.sanitizeNodeName(r):``,i.userData.originalName=r,i.ID=n,o.bones[a]=i,e!==null&&i.add(e)}})}}),i}createCamera(e){let t,n;if(e.children.forEach(function(e){let t=n_.Objects.NodeAttribute[e.ID];t!==void 0&&(n=t)}),n===void 0)t=new Gn;else{let e=0;n.CameraProjectionType!==void 0&&n.CameraProjectionType.value===1&&(e=1);let r=1;n.NearPlane!==void 0&&(r=n.NearPlane.value/1e3);let i=1e3;n.FarPlane!==void 0&&(i=n.FarPlane.value/1e3);let a=window.innerWidth,o=window.innerHeight;n.AspectWidth!==void 0&&n.AspectHeight!==void 0&&(a=n.AspectWidth.value,o=n.AspectHeight.value);let s=a/o,c=45;n.FieldOfView!==void 0&&(c=n.FieldOfView.value);let l=n.FocalLength?n.FocalLength.value:null;switch(e){case 0:t=new zs(c,s,r,i),l!==null&&t.setFocalLength(l);break;case 1:console.warn(`THREE.FBXLoader: Orthographic cameras not supported yet.`),t=new Gn;break;default:console.warn(`THREE.FBXLoader: Unknown camera type `+e+`.`),t=new Gn}}return t}createLight(e){let t,n;if(e.children.forEach(function(e){let t=n_.Objects.NodeAttribute[e.ID];t!==void 0&&(n=t)}),n===void 0)t=new Gn;else{let e;e=n.LightType===void 0?0:n.LightType.value;let r=0xffffff;n.Color!==void 0&&(r=nn.colorSpaceToWorking(new V().fromArray(n.Color.value),et));let i=n.Intensity===void 0?1:n.Intensity.value/100;n.CastLightOnObject!==void 0&&n.CastLightOnObject.value===0&&(i=0);let a=0;switch(n.FarAttenuationEnd!==void 0&&(a=n.EnableFarAttenuation!==void 0&&n.EnableFarAttenuation.value===0?0:n.FarAttenuationEnd.value),e){case 0:t=new Us(r,i,a,1);break;case 1:t=new Ks(r,i);break;case 2:let e=Math.PI/3,o=0;n.OuterAngle===void 0?n.InnerAngle!==void 0&&(e=qt.degToRad(n.InnerAngle.value)):(e=qt.degToRad(n.OuterAngle.value),n.InnerAngle!==void 0&&(o=1-n.InnerAngle.value/n.OuterAngle.value,o=Math.max(0,o))),t=new Vs(r,i,a,e,o,1);break;default:console.warn(`THREE.FBXLoader: Unknown light type `+n.LightType.value+`, defaulting to a PointLight.`),t=new Us(r,i)}n.CastShadows!==void 0&&n.CastShadows.value===1&&(t.castShadow=!0)}return t}createMesh(e,t,n){let r,i=null,a=null,o=[];if(e.children.forEach(function(e){t.has(e.ID)&&(i=t.get(e.ID)),n.has(e.ID)&&o.push(n.get(e.ID))}),o.length>1?a=o:o.length>0?a=o[0]:(a=new Lo({name:ys.DEFAULT_MATERIAL_NAME,color:0xcccccc}),o.push(a)),`color`in i.attributes&&o.forEach(function(e){e.vertexColors=!0}),i.groups.length>0){let e=!1;for(let t=0,n=i.groups.length;t<n;t++){let n=i.groups[t];(n.materialIndex<0||n.materialIndex>=o.length)&&(n.materialIndex=o.length,e=!0)}if(e){let e=new Lo;o.push(e)}}return i.FBX_Deformer?(r=new Pi(i,a),r.normalizeSkinWeights()):r=new H(i,a),r}createCurve(e,t){return new la(e.children.reduce(function(e,n){return t.has(n.ID)&&(e=t.get(n.ID)),e},null),new ta({name:ys.DEFAULT_MATERIAL_NAME,color:3342591,linewidth:1}))}getTransformData(e,t){let n={};`InheritType`in t&&(n.inheritType=parseInt(t.InheritType.value)),n.eulerOrder=`RotationOrder`in t?S_(t.RotationOrder.value):S_(0),`Lcl_Translation`in t&&(n.translation=t.Lcl_Translation.value),`PreRotation`in t&&(n.preRotation=t.PreRotation.value),`Lcl_Rotation`in t&&(n.rotation=t.Lcl_Rotation.value),`PostRotation`in t&&(n.postRotation=t.PostRotation.value),`Lcl_Scaling`in t&&(n.scale=t.Lcl_Scaling.value),`ScalingOffset`in t&&(n.scalingOffset=t.ScalingOffset.value),`ScalingPivot`in t&&(n.scalingPivot=t.ScalingPivot.value),`RotationOffset`in t&&(n.rotationOffset=t.RotationOffset.value),`RotationPivot`in t&&(n.rotationPivot=t.RotationPivot.value),e.userData.transformData=n}setLookAtProperties(e,t){`LookAtProperty`in t&&r_.get(e.ID).children.forEach(function(t){if(t.relationship===`LookAtProperty`){let n=n_.Objects.Model[t.ID];if(`Lcl_Translation`in n){let t=n.Lcl_Translation.value;e.target===void 0?e.lookAt(new z().fromArray(t)):(e.target.position.fromArray(t),i_.add(e.target))}}})}bindSkeleton(e,t,n){for(let r in e){let i=e[r],a=[];for(let e=0,t=i.bones.length;e<t;e++){let t=new B;i.bones[e]&&i.rawBones[e]&&t.copy(i.rawBones[e].transformLink).invert(),a.push(t)}r_.get(parseInt(i.ID)).parents.forEach(function(e){if(t.has(e.ID)){let t=e.ID;r_.get(t).parents.forEach(function(e){if(n.has(e.ID)){let t=n.get(e.ID);t.updateMatrixWorld(!0),t.bind(new zi(i.bones,a),t.matrixWorld)}})}})}}parsePoseNodes(){let e={};if(`Pose`in n_.Objects){let t=n_.Objects.Pose;for(let n in t)if(t[n].attrType===`BindPose`&&t[n].NbPoseNodes>0){let r=t[n].PoseNode;Array.isArray(r)?r.forEach(function(t){e[t.Node]=new B().fromArray(t.Matrix.a)}):e[r.Node]=new B().fromArray(r.Matrix.a)}}return e}addGlobalSceneSettings(){if(`GlobalSettings`in n_){if(`AmbientColor`in n_.GlobalSettings){let e=n_.GlobalSettings.AmbientColor.value,t=e[0],n=e[1],r=e[2];if(t!==0||n!==0||r!==0){let e=new V().setRGB(t,n,r,et);i_.add(new qs(e,1))}}`UnitScaleFactor`in n_.GlobalSettings&&(i_.userData.unitScaleFactor=n_.GlobalSettings.UnitScaleFactor.value)}}},s_=class{constructor(){this.negativeMaterialIndices=!1}parse(e){let t=new Map;if(`Geometry`in n_.Objects){let n=n_.Objects.Geometry;for(let r in n){let i=r_.get(parseInt(r)),a=this.parseGeometry(i,n[r],e);t.set(parseInt(r),a)}}return this.negativeMaterialIndices===!0&&console.warn(`THREE.FBXLoader: The FBX file contains invalid (negative) material indices. The asset might not render as expected.`),t}parseGeometry(e,t,n){switch(t.attrType){case`Mesh`:return this.parseMeshGeometry(e,t,n);case`NurbsCurve`:return this.parseNurbsGeometry(t)}}parseMeshGeometry(e,t,n){let r=n.skeletons,i=[],a=e.parents.map(function(e){return n_.Objects.Model[e.ID]});if(a.length===0)return;let o=e.children.reduce(function(e,t){return r[t.ID]!==void 0&&(e=r[t.ID]),e},null);e.children.forEach(function(e){n.morphTargets[e.ID]!==void 0&&i.push(n.morphTargets[e.ID])});let s=a[0],c={};`RotationOrder`in s&&(c.eulerOrder=S_(s.RotationOrder.value)),`InheritType`in s&&(c.inheritType=parseInt(s.InheritType.value)),`GeometricTranslation`in s&&(c.translation=s.GeometricTranslation.value),`GeometricRotation`in s&&(c.rotation=s.GeometricRotation.value),`GeometricScaling`in s&&(c.scale=s.GeometricScaling.value);let l=x_(c);return this.genGeometry(t,o,i,l)}genGeometry(e,t,n,r){let i=new Yr;e.attrName&&(i.name=e.attrName);let a=this.parseGeoNode(e,t),o=this.genBuffers(a),s=new Lr(o.vertex,3);if(s.applyMatrix4(r),i.setAttribute(`position`,s),o.colors.length>0&&i.setAttribute(`color`,new Lr(o.colors,3)),t&&(i.setAttribute(`skinIndex`,new Fr(o.weightsIndices,4)),i.setAttribute(`skinWeight`,new Lr(o.vertexWeights,4)),i.FBX_Deformer=t),o.normal.length>0){let e=new Zt().getNormalMatrix(r),t=new Lr(o.normal,3);t.applyNormalMatrix(e),i.setAttribute(`normal`,t)}if(o.uvs.forEach(function(e,t){let n=t===0?`uv`:`uv${t}`;i.setAttribute(n,new Lr(o.uvs[t],2))}),a.material&&a.material.mappingType!==`AllSame`){let e=o.materialIndex[0],t=0;if(o.materialIndex.forEach(function(n,r){n!==e&&(i.addGroup(t,r-t,e),e=n,t=r)}),i.groups.length>0){let t=i.groups[i.groups.length-1],n=t.start+t.count;n!==o.materialIndex.length&&i.addGroup(n,o.materialIndex.length-n,e)}i.groups.length===0&&i.addGroup(0,o.materialIndex.length,o.materialIndex[0])}return this.addMorphTargets(i,e,n,r),i}parseGeoNode(e,t){let n={};if(n.vertexPositions=e.Vertices===void 0?[]:e.Vertices.a,n.vertexIndices=e.PolygonVertexIndex===void 0?[]:e.PolygonVertexIndex.a,e.LayerElementColor&&e.LayerElementColor[0].Colors&&(n.color=this.parseVertexColors(e.LayerElementColor[0])),e.LayerElementMaterial&&(n.material=this.parseMaterialIndices(e.LayerElementMaterial[0])),e.LayerElementNormal&&(n.normal=this.parseNormals(e.LayerElementNormal[0])),e.LayerElementUV){n.uv=[];let t=0;for(;e.LayerElementUV[t];)e.LayerElementUV[t].UV&&n.uv.push(this.parseUVs(e.LayerElementUV[t])),t++}return n.weightTable={},t!==null&&(n.skeleton=t,t.rawBones.forEach(function(e,t){e.indices.forEach(function(r,i){n.weightTable[r]===void 0&&(n.weightTable[r]=[]),n.weightTable[r].push({id:t,weight:e.weights[i]})})})),n}genBuffers(e){let t={vertex:[],normal:[],colors:[],uvs:[],materialIndex:[],vertexWeights:[],weightsIndices:[]},n=0,r=0,i=!1,a=[],o=[],s=[],c=[],l=[],u=[],d=this;return e.vertexIndices.forEach(function(f,p){let m,h=!1;f<0&&(f^=-1,h=!0);let g=[],_=[];if(a.push(f*3,f*3+1,f*3+2),e.color){let t=v_(p,n,f,e.color);s.push(t[0],t[1],t[2])}if(e.skeleton){if(e.weightTable[f]!==void 0&&e.weightTable[f].forEach(function(e){_.push(e.weight),g.push(e.id)}),_.length>4){i||(console.warn(`THREE.FBXLoader: Vertex has more than 4 skinning weights assigned to vertex. Deleting additional weights.`),i=!0);let e=[0,0,0,0],t=[0,0,0,0];_.forEach(function(n,r){let i=n,a=g[r];t.forEach(function(t,n,r){if(i>t){r[n]=i,i=t;let o=e[n];e[n]=a,a=o}})}),g=e,_=t}for(;_.length<4;)_.push(0),g.push(0);for(let e=0;e<4;++e)l.push(_[e]),u.push(g[e])}if(e.normal){let t=v_(p,n,f,e.normal);o.push(t[0],t[1],t[2])}e.material&&e.material.mappingType!==`AllSame`&&(m=v_(p,n,f,e.material)[0],m<0&&(d.negativeMaterialIndices=!0,m=0)),e.uv&&e.uv.forEach(function(e,t){let r=v_(p,n,f,e);c[t]===void 0&&(c[t]=[]),c[t].push(r[0]),c[t].push(r[1])}),r++,h&&(d.genFace(t,e,a,m,o,s,c,l,u,r),n++,r=0,a=[],o=[],s=[],c=[],l=[],u=[])}),t}getNormalNewell(e){let t=new z(0,0,0);for(let n=0;n<e.length;n++){let r=e[n],i=e[(n+1)%e.length];t.x+=(r.y-i.y)*(r.z+i.z),t.y+=(r.z-i.z)*(r.x+i.x),t.z+=(r.x-i.x)*(r.y+i.y)}return t.normalize(),t}getNormalTangentAndBitangent(e){let t=this.getNormalNewell(e),n=(Math.abs(t.z)>.5?new z(0,1,0):new z(0,0,1)).cross(t).normalize();return{normal:t,tangent:n,bitangent:t.clone().cross(n).normalize()}}flattenVertex(e,t,n){return new R(e.dot(t),e.dot(n))}genFace(e,t,n,r,i,a,o,s,c,l){let u;if(l>3){let e=[],r=t.baseVertexPositions||t.vertexPositions;for(let t=0;t<n.length;t+=3)e.push(new z(r[n[t]],r[n[t+1]],r[n[t+2]]));let{tangent:i,bitangent:a}=this.getNormalTangentAndBitangent(e),o=[];for(let t of e)o.push(this.flattenVertex(t,i,a));u=vo.triangulateShape(o,[])}else u=[[0,1,2]];for(let[l,d,f]of u)e.vertex.push(t.vertexPositions[n[l*3]]),e.vertex.push(t.vertexPositions[n[l*3+1]]),e.vertex.push(t.vertexPositions[n[l*3+2]]),e.vertex.push(t.vertexPositions[n[d*3]]),e.vertex.push(t.vertexPositions[n[d*3+1]]),e.vertex.push(t.vertexPositions[n[d*3+2]]),e.vertex.push(t.vertexPositions[n[f*3]]),e.vertex.push(t.vertexPositions[n[f*3+1]]),e.vertex.push(t.vertexPositions[n[f*3+2]]),t.skeleton&&(e.vertexWeights.push(s[l*4]),e.vertexWeights.push(s[l*4+1]),e.vertexWeights.push(s[l*4+2]),e.vertexWeights.push(s[l*4+3]),e.vertexWeights.push(s[d*4]),e.vertexWeights.push(s[d*4+1]),e.vertexWeights.push(s[d*4+2]),e.vertexWeights.push(s[d*4+3]),e.vertexWeights.push(s[f*4]),e.vertexWeights.push(s[f*4+1]),e.vertexWeights.push(s[f*4+2]),e.vertexWeights.push(s[f*4+3]),e.weightsIndices.push(c[l*4]),e.weightsIndices.push(c[l*4+1]),e.weightsIndices.push(c[l*4+2]),e.weightsIndices.push(c[l*4+3]),e.weightsIndices.push(c[d*4]),e.weightsIndices.push(c[d*4+1]),e.weightsIndices.push(c[d*4+2]),e.weightsIndices.push(c[d*4+3]),e.weightsIndices.push(c[f*4]),e.weightsIndices.push(c[f*4+1]),e.weightsIndices.push(c[f*4+2]),e.weightsIndices.push(c[f*4+3])),t.color&&(e.colors.push(a[l*3]),e.colors.push(a[l*3+1]),e.colors.push(a[l*3+2]),e.colors.push(a[d*3]),e.colors.push(a[d*3+1]),e.colors.push(a[d*3+2]),e.colors.push(a[f*3]),e.colors.push(a[f*3+1]),e.colors.push(a[f*3+2])),t.material&&t.material.mappingType!==`AllSame`&&(e.materialIndex.push(r),e.materialIndex.push(r),e.materialIndex.push(r)),t.normal&&(e.normal.push(i[l*3]),e.normal.push(i[l*3+1]),e.normal.push(i[l*3+2]),e.normal.push(i[d*3]),e.normal.push(i[d*3+1]),e.normal.push(i[d*3+2]),e.normal.push(i[f*3]),e.normal.push(i[f*3+1]),e.normal.push(i[f*3+2])),t.uv&&t.uv.forEach(function(t,n){e.uvs[n]===void 0&&(e.uvs[n]=[]),e.uvs[n].push(o[n][l*2]),e.uvs[n].push(o[n][l*2+1]),e.uvs[n].push(o[n][d*2]),e.uvs[n].push(o[n][d*2+1]),e.uvs[n].push(o[n][f*2]),e.uvs[n].push(o[n][f*2+1])})}addMorphTargets(e,t,n,r){if(n.length===0)return;e.morphTargetsRelative=!0,e.morphAttributes.position=[];let i=r.clone().setPosition(0,0,0),a=this;n.forEach(function(n){n.rawTargets.forEach(function(n){let r=n_.Objects.Geometry[n.geoID];r!==void 0&&a.genMorphGeometry(e,t,r,i,n.name)})})}genMorphGeometry(e,t,n,r,i){let a=t.Vertices===void 0?[]:t.Vertices.a,o=t.PolygonVertexIndex===void 0?[]:t.PolygonVertexIndex.a,s=n.Vertices===void 0?[]:n.Vertices.a,c=n.Indexes===void 0?[]:n.Indexes.a,l=e.attributes.position.count*3,u=new Float32Array(l);for(let e=0;e<c.length;e++){let t=c[e]*3;u[t]=s[e*3],u[t+1]=s[e*3+1],u[t+2]=s[e*3+2]}let d={vertexIndices:o,vertexPositions:u,baseVertexPositions:a},f=new Lr(this.genBuffers(d).vertex,3);f.name=i||n.attrName,f.applyMatrix4(r),e.morphAttributes.position.push(f)}parseNormals(e){let t=e.MappingInformationType,n=e.ReferenceInformationType,r=e.Normals.a,i=[];return n===`IndexToDirect`&&(`NormalIndex`in e?i=e.NormalIndex.a:`NormalsIndex`in e&&(i=e.NormalsIndex.a)),{dataSize:3,buffer:r,indices:i,mappingType:t,referenceType:n}}parseUVs(e){let t=e.MappingInformationType,n=e.ReferenceInformationType,r=e.UV.a,i=[];return n===`IndexToDirect`&&(i=e.UVIndex.a),{dataSize:2,buffer:r,indices:i,mappingType:t,referenceType:n}}parseVertexColors(e){let t=e.MappingInformationType,n=e.ReferenceInformationType,r=e.Colors.a,i=[];n===`IndexToDirect`&&(i=e.ColorIndex.a);for(let e=0,t=new V;e<r.length;e+=4)t.fromArray(r,e),nn.colorSpaceToWorking(t,et),t.toArray(r,e);return{dataSize:4,buffer:r,indices:i,mappingType:t,referenceType:n}}parseMaterialIndices(e){let t=e.MappingInformationType,n=e.ReferenceInformationType;if(t===`NoMappingInformation`)return{dataSize:1,buffer:[0],indices:[0],mappingType:`AllSame`,referenceType:n};let r=e.Materials.a,i=[];for(let e=0;e<r.length;++e)i.push(e);return{dataSize:1,buffer:r,indices:i,mappingType:t,referenceType:n}}parseNurbsGeometry(e){let t=parseInt(e.Order);if(isNaN(t))return console.error(`THREE.FBXLoader: Invalid Order %s given for geometry ID: %s`,e.Order,e.id),new Yr;let n=t-1,r=e.KnotVector.a,i=[],a=e.Points.a;for(let e=0,t=a.length;e<t;e+=4)i.push(new mn().fromArray(a,e));let o,s;if(e.Form===`Closed`)i.push(i[0]);else if(e.Form===`Periodic`){o=n,s=r.length-1-o;for(let e=0;e<n;++e)i.push(i[e])}let c=new t_(n,r,i,o,s).getPoints(i.length*12);return new Yr().setFromPoints(c)}},c_=class{constructor(e){this.trimAnimationClips=e}parse(){let e=[],t=this.parseClips();if(t!==void 0)for(let n in t){let r=t[n],i=this.addClip(r);e.push(i)}return e}parseClips(){if(n_.Objects.AnimationCurve===void 0)return;let e=this.parseAnimationCurveNodes();this.parseAnimationCurves(e);let t=this.parseAnimationLayers(e);return this.parseAnimStacks(t)}parseAnimationCurveNodes(){let e=n_.Objects.AnimationCurveNode,t=new Map;for(let n in e){let r=e[n];if(r.attrName.match(/S|R|T|DeformPercent/)!==null){let e={id:r.id,attr:r.attrName,curves:{}};t.set(e.id,e)}}return t}parseAnimationCurves(e){let t=n_.Objects.AnimationCurve;for(let n in t){let r={id:t[n].id,times:t[n].KeyTime.a.map(g_),values:t[n].KeyValueFloat.a},i=r_.get(r.id);if(i!==void 0){let t=i.parents[0].ID,n=i.parents[0].relationship;n.match(/X/)?e.get(t).curves.x=r:n.match(/Y/)?e.get(t).curves.y=r:n.match(/Z/)?e.get(t).curves.z=r:n.match(/DeformPercent/)&&e.has(t)&&(e.get(t).curves.morph=r)}}}parseAnimationLayers(e){let t=n_.Objects.AnimationLayer,n=new Map;for(let r in t){let t=[],i=r_.get(parseInt(r));i!==void 0&&(i.children.forEach(function(n,r){if(e.has(n.ID)){let i=e.get(n.ID);if(i.curves.x!==void 0||i.curves.y!==void 0||i.curves.z!==void 0){if(t[r]===void 0){let e=r_.get(n.ID).parents.filter(function(e){return e.relationship!==void 0});if(e.length===0)return;let i=e[0].ID;if(i!==void 0){let e=n_.Objects.Model[i.toString()];if(e===void 0){console.warn(`THREE.FBXLoader: Encountered a unused curve.`,n);return}let a={modelName:e.attrName?hc.sanitizeNodeName(e.attrName):``,ID:e.id,initialPosition:[0,0,0],initialRotation:[0,0,0],initialScale:[1,1,1]};i_.traverse(function(t){t.ID===e.id&&(a.transform=t.matrix,t.userData.transformData&&(a.eulerOrder=t.userData.transformData.eulerOrder,t.userData.transformData.rotation&&(a.initialRotation=t.userData.transformData.rotation)))}),a.transform||(a.transform=new B),`PreRotation`in e&&(a.preRotation=e.PreRotation.value),`PostRotation`in e&&(a.postRotation=e.PostRotation.value),t[r]=a}}t[r]&&(t[r][i.attr]=i)}else if(i.curves.morph!==void 0){if(t[r]===void 0){let e=r_.get(n.ID).parents.filter(function(e){return e.relationship!==void 0});if(e.length===0)return;let i=e[0].ID,a=r_.get(i).parents[0].ID,o=r_.get(a).parents[0].ID,s=r_.get(o).parents[0].ID,c=n_.Objects.Model[s],l={modelName:c.attrName?hc.sanitizeNodeName(c.attrName):``,morphName:n_.Objects.Deformer[i].attrName};t[r]=l}t[r][i.attr]=i}}}),n.set(parseInt(r),t))}return n}parseAnimStacks(e){let t=n_.Objects.AnimationStack,n={};for(let r in t){let i=r_.get(parseInt(r)).children;i.length>1&&console.warn(`THREE.FBXLoader: Encountered an animation stack with multiple layers, this is currently not supported. Ignoring subsequent layers.`);let a=e.get(i[0].ID),o=t[r];n[r]={name:o.attrName,layer:a,localStart:o.LocalStart===void 0?0:g_(Number(o.LocalStart.value)),localStop:o.LocalStop===void 0?0:g_(Number(o.LocalStop.value))}}return n}addClip(e){let t=[],n=this;return e.layer.forEach(function(e){t=t.concat(n.generateTracks(e))}),this.trimAnimationClips===!0&&e.localStop>e.localStart&&(t=this.trimTracks(t,e.localStart,e.localStop)),new ps(e.name,-1,t)}trimTracks(e,t,n){let r=Math.fround(t),i=Math.fround(n),a=[];for(let t=0;t<e.length;t++){let n=e[t],o=n.getValueSize(),s=[],c=[];for(let e=0;e<n.times.length;e++){let t=n.times[e];if(!(t<r||t>i)){s.push(t-r);for(let t=0;t<o;t++)c.push(n.values[e*o+t])}}s.length!==0&&(n.times=new Float32Array(s),n.values=new Float32Array(c),a.push(n))}return a}generateTracks(e){let t=[],n=new z,r=new z;if(e.transform&&e.transform.decompose(n,new Jt,r),n=n.toArray(),r=r.toArray(),e.T!==void 0&&Object.keys(e.T.curves).length>0){let r=this.generateVectorTrack(e.modelName,e.T.curves,n,`position`);r!==void 0&&t.push(r)}if(e.R!==void 0&&Object.keys(e.R.curves).length>0){let n=this.generateRotationTrack(e.modelName,e.R.curves,e.preRotation,e.postRotation,e.eulerOrder,e.initialRotation);n!==void 0&&t.push(n)}if(e.S!==void 0&&Object.keys(e.S.curves).length>0){let n=this.generateVectorTrack(e.modelName,e.S.curves,r,`scale`);n!==void 0&&t.push(n)}if(e.DeformPercent!==void 0){let n=this.generateMorphTrack(e);n!==void 0&&t.push(n)}return t}generateVectorTrack(e,t,n,r){let i=this.getTimesForAllAxes(t),a=this.getKeyframeTrackValues(i,t,n);return new fs(e+`.`+r,i,a)}generateRotationTrack(e,t,n,r,i,a){let o,s;if(t.x!==void 0||t.y!==void 0||t.z!==void 0){let e=this.getTimesForAllAxes(t);if(e.length>0){let n=a||[0,0,0],r=this.synchronizeCurve(t.x,e,n[0]),c=this.synchronizeCurve(t.y,e,n[1]),l=this.synchronizeCurve(t.z,e,n[2]),u=this.interpolateRotations(r,c,l,i);o=u[0],s=u[1]}}let c=S_(0);n!==void 0&&(n=n.map(qt.degToRad),n.push(c),n=new On().fromArray(n),n=new Jt().setFromEuler(n)),r!==void 0&&(r=r.map(qt.degToRad),r.push(c),r=new On().fromArray(r),r=new Jt().setFromEuler(r).invert());let l=new Jt,u=new On,d=[];if(s&&o){for(let e=0;e<s.length;e+=3)u.set(s[e],s[e+1],s[e+2],i),l.setFromEuler(u),n!==void 0&&l.premultiply(n),r!==void 0&&l.multiply(r),e>2&&new Jt().fromArray(d,(e-3)/3*4).dot(l)<0&&l.set(-l.x,-l.y,-l.z,-l.w),l.toArray(d,e/3*4);return new us(e+`.quaternion`,o,d)}}generateMorphTrack(e){let t=e.DeformPercent.curves.morph,n=t.values.map(function(e){return e/100}),r=i_.getObjectByName(e.modelName).morphTargetDictionary[e.morphName];return new cs(e.modelName+`.morphTargetInfluences[`+r+`]`,t.times,n)}getTimesForAllAxes(e){let t=[];if(e.x!==void 0&&(t=t.concat(e.x.times)),e.y!==void 0&&(t=t.concat(e.y.times)),e.z!==void 0&&(t=t.concat(e.z.times)),t=t.sort(function(e,t){return e-t}),t.length>1){let e=1,n=t[0];for(let r=1;r<t.length;r++){let i=t[r];i!==n&&(t[e]=i,n=i,e++)}t=t.slice(0,e)}return t}getKeyframeTrackValues(e,t,n){let r=n,i=[],a=-1,o=-1,s=-1;return e.forEach(function(e){if(t.x&&(a=t.x.times.indexOf(e)),t.y&&(o=t.y.times.indexOf(e)),t.z&&(s=t.z.times.indexOf(e)),a!==-1){let e=t.x.values[a];i.push(e),r[0]=e}else i.push(r[0]);if(o!==-1){let e=t.y.values[o];i.push(e),r[1]=e}else i.push(r[1]);if(s!==-1){let e=t.z.values[s];i.push(e),r[2]=e}else i.push(r[2])}),i}synchronizeCurve(e,t,n){if(e===void 0)return{times:t,values:t.map(()=>n)};if(e.times.length===t.length)return e;let r=[];for(let i=0;i<t.length;i++)r.push(this.sampleCurveValue(e,t[i],n));return{times:t,values:r}}sampleCurveValue(e,t,n){let r=e.times,i=e.values;if(t<=r[0])return i[0];if(t>=r[r.length-1])return i[i.length-1];for(let e=0;e<r.length-1;e++)if(t>=r[e]&&t<=r[e+1]){if(r[e]===t)return i[e];let n=(t-r[e])/(r[e+1]-r[e]);return i[e]*(1-n)+i[e+1]*n}return n}interpolateRotations(e,t,n,r){let i=[],a=[];i.push(e.times[0]),a.push(qt.degToRad(e.values[0])),a.push(qt.degToRad(t.values[0])),a.push(qt.degToRad(n.values[0]));for(let o=1;o<e.values.length;o++){let s=[e.values[o-1],t.values[o-1],n.values[o-1]];if(isNaN(s[0])||isNaN(s[1])||isNaN(s[2]))continue;let c=s.map(qt.degToRad),l=[e.values[o],t.values[o],n.values[o]];if(isNaN(l[0])||isNaN(l[1])||isNaN(l[2]))continue;let u=l.map(qt.degToRad),d=[l[0]-s[0],l[1]-s[1],l[2]-s[2]],f=[Math.abs(d[0]),Math.abs(d[1]),Math.abs(d[2])];if(f[0]>=180||f[1]>=180||f[2]>=180){let t=Math.max(...f)/180,n=new On(...c,r),s=new On(...u,r),l=new Jt().setFromEuler(n),d=new Jt().setFromEuler(s);l.dot(d)<0&&d.set(-d.x,-d.y,-d.z,-d.w);let p=e.times[o-1],m=e.times[o]-p,h=new Jt,g=new On;for(let e=0;e<1;e+=1/t)h.copy(l.clone().slerp(d.clone(),e)),i.push(p+e*m),g.setFromQuaternion(h,r),a.push(g.x),a.push(g.y),a.push(g.z)}else i.push(e.times[o]),a.push(qt.degToRad(e.values[o])),a.push(qt.degToRad(t.values[o])),a.push(qt.degToRad(n.values[o]))}return[i,a]}},l_=class{getPrevNode(){return this.nodeStack[this.currentIndent-2]}getCurrentNode(){return this.nodeStack[this.currentIndent-1]}getCurrentProp(){return this.currentProp}pushStack(e){this.nodeStack.push(e),this.currentIndent+=1}popStack(){this.nodeStack.pop(),--this.currentIndent}setCurrentProp(e,t){this.currentProp=e,this.currentPropName=t}parse(e){this.currentIndent=0,this.allNodes=new f_,this.nodeStack=[],this.currentProp=[],this.currentPropName=``;let t=this,n=e.split(/[\r\n]+/);return n.forEach(function(e,r){let i=e.match(/^[\s\t]*;/),a=e.match(/^[\s\t]*$/);if(i||a)return;let o=e.match(`^\\t{`+t.currentIndent+`}(\\w+):(.*){`,``),s=e.match(`^\\t{`+t.currentIndent+`}(\\w+):[\\s\\t\\r\\n](.*)`),c=e.match(`^\\t{`+(t.currentIndent-1)+`}}`);o?t.parseNodeBegin(e,o):s?t.parseNodeProperty(e,s,n[++r]):c?t.popStack():e.match(/^[^\s\t}]/)&&t.parseNodePropertyContinued(e)}),this.allNodes}parseNodeBegin(e,t){let n=t[1].trim().replace(/^"/,``).replace(/"$/,``),r=t[2].split(`,`).map(function(e){return e.trim().replace(/^"/,``).replace(/"$/,``)}),i={name:n},a=this.parseNodeAttr(r),o=this.getCurrentNode();this.currentIndent===0?this.allNodes.add(n,i):n in o?(n===`PoseNode`?o.PoseNode.push(i):o[n].id!==void 0&&(o[n]={},o[n][o[n].id]=o[n]),a.id!==``&&(o[n][a.id]=i)):typeof a.id==`number`?(o[n]={},o[n][a.id]=i):n!==`Properties70`&&(o[n]=n===`PoseNode`?[i]:i),typeof a.id==`number`&&(i.id=a.id),a.name!==``&&(i.attrName=a.name),a.type!==``&&(i.attrType=a.type),this.pushStack(i)}parseNodeAttr(e){let t=e[0];e[0]!==``&&(t=parseInt(e[0]),isNaN(t)&&(t=e[0]));let n=``,r=``;return e.length>1&&(n=e[1].replace(/^(\w+)::/,``),r=e[2]),{id:t,name:n,type:r}}parseNodeProperty(e,t,n){let r=t[1].replace(/^"/,``).replace(/"$/,``).trim(),i=t[2].replace(/^"/,``).replace(/"$/,``).trim();r===`Content`&&i===`,`&&(i=n.replace(/"/g,``).replace(/,$/,``).trim());let a=this.getCurrentNode();if(a.name===`Properties70`)this.parseNodeSpecialProperty(e,r,i);else{if(r===`C`){let e=i.split(`,`).slice(1),t=parseInt(e[0]),n=parseInt(e[1]),o=i.split(`,`).slice(3);o=o.map(function(e){return e.trim().replace(/^"/,``)}),r=`connections`,i=[t,n],T_(i,o),a[r]===void 0&&(a[r]=[])}r===`Node`&&(a.id=i),r in a&&Array.isArray(a[r])?a[r].push(i):r===`a`?a.a=i:a[r]=i,this.setCurrentProp(a,r),r===`a`&&i.slice(-1)!==`,`&&(a.a=C_(i))}}parseNodePropertyContinued(e){let t=this.getCurrentNode();t.a+=e,e.slice(-1)!==`,`&&(t.a=C_(t.a))}parseNodeSpecialProperty(e,t,n){let r=n.split(`",`).map(function(e){return e.trim().replace(/^\"/,``).replace(/\s/,`_`)}),i=r[0],a=r[1],o=r[2],s=r[3],c=r[4];switch(a){case`int`:case`enum`:case`bool`:case`ULongLong`:case`double`:case`Number`:case`FieldOfView`:c=parseFloat(c);break;case`Color`:case`ColorRGB`:case`Vector3D`:case`Lcl_Translation`:case`Lcl_Rotation`:case`Lcl_Scaling`:c=C_(c)}this.getPrevNode()[i]={type:a,type2:o,flag:s,value:c},this.setCurrentProp(this.getPrevNode(),i)}},u_=class{parse(e){let t=new d_(e);t.skip(23);let n=t.getUint32();if(n<6400)throw Error(`THREE.FBXLoader: FBX version not supported, FileVersion: `+n);let r=new f_;for(;!this.endOfContent(t);){let e=this.parseNode(t,n);e!==null&&r.add(e.name,e)}return r}endOfContent(e){return e.size()%16==0?(e.getOffset()+160+16&-16)>=e.size():e.getOffset()+160+16>=e.size()}parseNode(e,t){let n={},r=t>=7500?e.getUint64():e.getUint32(),i=t>=7500?e.getUint64():e.getUint32();t>=7500?e.getUint64():e.getUint32();let a=e.getUint8(),o=e.getString(a);if(r===0)return null;let s=[];for(let t=0;t<i;t++)s.push(this.parseProperty(e));let c=s.length>0?s[0]:``,l=s.length>1?s[1]:``,u=s.length>2?s[2]:``;for(n.singleProperty=i===1&&e.getOffset()===r;r>e.getOffset();){let r=this.parseNode(e,t);r!==null&&this.parseSubNode(o,n,r)}return n.propertyList=s,typeof c==`number`&&(n.id=c),l!==``&&(n.attrName=l),u!==``&&(n.attrType=u),o!==``&&(n.name=o),n}parseSubNode(e,t,n){if(n.singleProperty===!0){let e=n.propertyList[0];Array.isArray(e)?(t[n.name]=n,n.a=e):t[n.name]=e}else if(e===`Connections`&&n.name===`C`){let e=[];n.propertyList.forEach(function(t,n){n!==0&&e.push(t)}),t.connections===void 0&&(t.connections=[]),t.connections.push(e)}else if(n.name===`Properties70`)Object.keys(n).forEach(function(e){t[e]=n[e]});else if(e===`Properties70`&&n.name===`P`){let e=n.propertyList[0],r=n.propertyList[1],i=n.propertyList[2],a=n.propertyList[3],o;e.indexOf(`Lcl `)===0&&(e=e.replace(`Lcl `,`Lcl_`)),r.indexOf(`Lcl `)===0&&(r=r.replace(`Lcl `,`Lcl_`)),o=r===`Color`||r===`ColorRGB`||r===`Vector`||r===`Vector3D`||r.indexOf(`Lcl_`)===0?[n.propertyList[4],n.propertyList[5],n.propertyList[6]]:n.propertyList[4],t[e]={type:r,type2:i,flag:a,value:o}}else t[n.name]===void 0?typeof n.id==`number`?(t[n.name]={},t[n.name][n.id]=n):t[n.name]=n:n.name===`PoseNode`?(Array.isArray(t[n.name])||(t[n.name]=[t[n.name]]),t[n.name].push(n)):t[n.name][n.id]===void 0&&(t[n.name][n.id]=n)}parseProperty(e){let t=e.getString(1),n;switch(t){case`C`:return e.getBoolean();case`D`:return e.getFloat64();case`F`:return e.getFloat32();case`I`:return e.getInt32();case`L`:return e.getInt64();case`R`:return n=e.getUint32(),e.getArrayBuffer(n);case`S`:return n=e.getUint32(),e.getString(n);case`Y`:return e.getInt16();case`b`:case`c`:case`d`:case`f`:case`i`:case`l`:let r=e.getUint32(),i=e.getUint32(),a=e.getUint32();if(i===0)switch(t){case`b`:case`c`:return e.getBooleanArray(r);case`d`:return e.getFloat64Array(r);case`f`:return e.getFloat32Array(r);case`i`:return e.getInt32Array(r);case`l`:return e.getInt64Array(r)}let o=new d_(Gg(new Uint8Array(e.getArrayBuffer(a))).buffer);switch(t){case`b`:case`c`:return o.getBooleanArray(r);case`d`:return o.getFloat64Array(r);case`f`:return o.getFloat32Array(r);case`i`:return o.getInt32Array(r);case`l`:return o.getInt64Array(r)}break;default:throw Error(`THREE.FBXLoader: Unknown property type `+t)}}},d_=class{constructor(e,t){this.dv=new DataView(e),this.offset=0,this.littleEndian=t===void 0||t,this._textDecoder=new TextDecoder}getOffset(){return this.offset}size(){return this.dv.buffer.byteLength}skip(e){this.offset+=e}getBoolean(){return(this.getUint8()&1)==1}getBooleanArray(e){let t=[];for(let n=0;n<e;n++)t.push(this.getBoolean());return t}getUint8(){let e=this.dv.getUint8(this.offset);return this.offset+=1,e}getInt16(){let e=this.dv.getInt16(this.offset,this.littleEndian);return this.offset+=2,e}getInt32(){let e=this.dv.getInt32(this.offset,this.littleEndian);return this.offset+=4,e}getInt32Array(e){let t=[];for(let n=0;n<e;n++)t.push(this.getInt32());return t}getUint32(){let e=this.dv.getUint32(this.offset,this.littleEndian);return this.offset+=4,e}getInt64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t&0x80000000?(t=~t|0,e=~e|0,e===0xffffffff&&(t=t+1|0),e=e+1|0,-(t*4294967296+e)):t*4294967296+e}getInt64Array(e){let t=[];for(let n=0;n<e;n++)t.push(this.getInt64());return t}getUint64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t*4294967296+e}getFloat32(){let e=this.dv.getFloat32(this.offset,this.littleEndian);return this.offset+=4,e}getFloat32Array(e){let t=[];for(let n=0;n<e;n++)t.push(this.getFloat32());return t}getFloat64(){let e=this.dv.getFloat64(this.offset,this.littleEndian);return this.offset+=8,e}getFloat64Array(e){let t=[];for(let n=0;n<e;n++)t.push(this.getFloat64());return t}getArrayBuffer(e){let t=this.dv.buffer.slice(this.offset,this.offset+e);return this.offset+=e,t}getString(e){let t=this.offset,n=new Uint8Array(this.dv.buffer,t,e);this.skip(e);let r=n.indexOf(0);return r>=0&&(n=new Uint8Array(this.dv.buffer,t,r)),this._textDecoder.decode(n)}},f_=class{add(e,t){this[e]=t}};function p_(e){return e.byteLength>=21&&w_(e,0,21)===`Kaydara FBX Binary  \0`}function m_(e){let t=[`K`,`a`,`y`,`d`,`a`,`r`,`a`,`\\`,`F`,`B`,`X`,`\\`,`B`,`i`,`n`,`a`,`r`,`y`,`\\`,`\\`],n=0;function r(t){let r=e[t-1];return e=e.slice(n+t),n++,r}for(let e=0;e<t.length;++e)if(r(1)===t[e])return!1;return!0}function h_(e){let t=e.match(/FBXVersion: (\d+)/);if(t)return parseInt(t[1]);throw Error(`THREE.FBXLoader: Cannot find the version number for the file given.`)}function g_(e){return e/46186158e3}var __=[];function v_(e,t,n,r){let i;switch(r.mappingType){case`ByPolygonVertex`:i=e;break;case`ByPolygon`:i=t;break;case`ByVertice`:i=n;break;case`AllSame`:i=r.indices[0];break;default:console.warn(`THREE.FBXLoader: unknown attribute mapping type `+r.mappingType)}r.referenceType===`IndexToDirect`&&(i=r.indices[i]);let a=i*r.dataSize,o=a+r.dataSize;return E_(__,r.buffer,a,o)}var y_=new On,b_=new z;function x_(e){let t=new B,n=new B,r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B,d=new B,f=new B,p=e.inheritType?e.inheritType:0;e.translation&&t.setPosition(b_.fromArray(e.translation));let m=S_(0);if(e.preRotation){let t=e.preRotation.map(qt.degToRad);t.push(m),n.makeRotationFromEuler(y_.fromArray(t))}if(e.rotation){let t=e.rotation.map(qt.degToRad);t.push(e.eulerOrder||m),r.makeRotationFromEuler(y_.fromArray(t))}if(e.postRotation){let t=e.postRotation.map(qt.degToRad);t.push(m),i.makeRotationFromEuler(y_.fromArray(t)),i.invert()}e.scale&&a.scale(b_.fromArray(e.scale)),e.scalingOffset&&s.setPosition(b_.fromArray(e.scalingOffset)),e.scalingPivot&&o.setPosition(b_.fromArray(e.scalingPivot)),e.rotationOffset&&c.setPosition(b_.fromArray(e.rotationOffset)),e.rotationPivot&&l.setPosition(b_.fromArray(e.rotationPivot)),e.parentMatrixWorld&&(d.copy(e.parentMatrix),u.copy(e.parentMatrixWorld));let h=n.clone().multiply(r).multiply(i),g=new B;g.extractRotation(u);let _=new B;_.copyPosition(u);let v=_.clone().invert().multiply(u),y=g.clone().invert().multiply(v),b=a,x=new B;if(p===0)x.copy(g).multiply(h).multiply(y).multiply(b);else if(p===1)x.copy(g).multiply(y).multiply(h).multiply(b);else{let e=new B().scale(new z().setFromMatrixScale(d)).clone().invert(),t=y.clone().multiply(e);x.copy(g).multiply(h).multiply(t).multiply(b)}let S=l.clone().invert(),C=o.clone().invert(),w=t.clone().multiply(c).multiply(l).multiply(n).multiply(r).multiply(i).multiply(S).multiply(s).multiply(o).multiply(a).multiply(C),T=new B().copyPosition(w),E=u.clone().multiply(T);return f.copyPosition(E),w=f.clone().multiply(x),w.premultiply(u.invert()),w}function S_(e){e=e||0;let t=[`ZYX`,`YZX`,`XZY`,`ZXY`,`YXZ`,`XYZ`];return e===6?(console.warn(`THREE.FBXLoader: unsupported Euler Order: Spherical XYZ. Animations and rotations may be incorrect.`),t[0]):t[e]}function C_(e){return e.split(`,`).map(function(e){return parseFloat(e)})}function w_(e,t,n){return t===void 0&&(t=0),n===void 0&&(n=e.byteLength),new TextDecoder().decode(new Uint8Array(e,t,n))}function T_(e,t){for(let n=0,r=e.length,i=t.length;n<i;n++,r++)e[r]=t[n]}function E_(e,t,n,r){for(let i=n,a=0;i<r;i++,a++)e[a]=t[i];return e}var D_={note:`H3.1 (young-man-h31-rigged.glb, md5 925e8923c5864d1c4cf866978f1fa6de) bind map, v1. Same form as clip-bind.json: clip-skeleton LOCAL quaternions [x,y,z,w], chained top-down for Wc_bind. NOT the Mixamo bind: it is the clip-skeleton pose that matches the H3.1 rest mesh, measured per bone (tools/build_bind.py in vfx-suite/3d/own/judgement-cut/h31-bind-measure), so the viewer's world-delta retarget R = Wc(t) * inv(Wc_bind) lands the H3.1 limbs on the clip directions. Use ONLY with young-man-h31-rigged.glb; clip-bind.json stays the original model's file.`,bind:{mixamorigHips:[-.01814,.05963,-.001084,.998055],mixamorigSpine:[.001511,-.05964,9e-5,.998219],mixamorigSpine1:[0,-0,-0,1],mixamorigSpine2:[.02499,0,0,.999688],mixamorigLeftShoulder:[.474299,.515818,-.551772,.452239],mixamorigLeftArm:[-.007626,-.001072,.029306,.999541],mixamorigLeftForeArm:[-.051011,-36e-5,.084723,.995098],mixamorigLeftHand:[.05356,.130961,-.043163,.988998],mixamorigLeftHandThumb1:[.252061,-.060169,.221736,.940041],mixamorigLeftHandThumb2:[0,.001042,-0,.999999],mixamorigLeftHandThumb3:[-0,745e-6,0,1],mixamorigLeftHandThumb4:[.005153,.122683,.041652,.991558],mixamorigLeftHandIndex1:[0,-0,0,1],mixamorigLeftHandIndex2:[0,-0,0,1],mixamorigLeftHandIndex3:[0,-0,0,1],mixamorigLeftHandIndex4:[0,-378e-6,-13e-6,1],mixamorigLeftHandMiddle1:[0,-0,0,1],mixamorigLeftHandMiddle2:[0,-0,0,1],mixamorigLeftHandMiddle3:[0,-0,0,1],mixamorigLeftHandMiddle4:[0,-.001025,28e-6,.999999],mixamorigLeftHandRing1:[0,-0,0,1],mixamorigLeftHandRing2:[0,-0,0,1],mixamorigLeftHandRing3:[0,-0,0,1],mixamorigLeftHandRing4:[0,493e-6,16e-6,1],mixamorigLeftHandPinky1:[0,-0,0,1],mixamorigLeftHandPinky2:[0,-0,0,1],mixamorigLeftHandPinky3:[0,-0,0,1],mixamorigLeftHandPinky4:[1e-6,-784e-6,-295e-6,1],mixamorigNeck:[-.071585,-0,0,.997435],mixamorigHead:[-.1358,0,-0,.990736],mixamorigHeadTop_End:[-0,0,0,1],mixamorigRightShoulder:[.481528,-.509128,.545356,.459899],mixamorigRightArm:[-.003531,-64e-5,-.065081,.997874],mixamorigRightForeArm:[-.042226,-.001548,-.047898,.997958],mixamorigRightHand:[.078891,-.103153,.089009,.987529],mixamorigRightHandIndex1:[0,0,0,1],mixamorigRightHandIndex2:[0,0,0,1],mixamorigRightHandIndex3:[0,0,0,1],mixamorigRightHandIndex4:[0,.001003,87e-6,.999999],mixamorigRightHandMiddle1:[0,0,0,1],mixamorigRightHandMiddle2:[0,0,0,1],mixamorigRightHandMiddle3:[0,0,0,1],mixamorigRightHandMiddle4:[0,929e-6,167e-6,1],mixamorigRightHandRing1:[0,0,0,1],mixamorigRightHandRing2:[0,0,0,1],mixamorigRightHandRing3:[0,0,0,1],mixamorigRightHandRing4:[-0,146e-6,-799e-6,1],mixamorigRightHandPinky1:[0,0,0,1],mixamorigRightHandPinky2:[0,0,0,1],mixamorigRightHandPinky3:[0,0,0,1],mixamorigRightHandPinky4:[-0,.001569,-41e-6,.999999],mixamorigRightHandThumb1:[.252089,.060281,-.221704,.940034],mixamorigRightHandThumb2:[-0,-.00117,0,.999999],mixamorigRightHandThumb3:[0,-807e-6,-0,1],mixamorigRightHandThumb4:[.005774,-.117509,-.048744,.991858],mixamorigRightUpLeg:[-.058946,.075807,.994646,.038187],mixamorigRightLeg:[-.160744,-.004745,.015065,.98687],mixamorigRightFoot:[.508149,.075077,-.102366,.851862],mixamorigRightToeBase:[.298695,.067893,.057318,.950204],mixamorigRightToe_End:[0,.011608,0,.999933],mixamorigLeftUpLeg:[-.059463,-.06137,.996342,874e-6],mixamorigLeftLeg:[-.066211,-534e-6,.006976,.997781],mixamorigLeftFoot:[.544708,-.080772,.126845,.825033],mixamorigLeftToeBase:[.296984,-.076162,-.062799,.949766],mixamorigLeftToe_End:[0,-.011869,0,.99993]}},O_={note:`Fox girl (public/assets/fox-girl.glb = charakuru-pilot/fox-hunter-v2.glb, md5 cc94d7892ceda003f80161429a2c0afb) bind map, v1. Same form and method as clip-bind-h31-v1.json (clip-skeleton LOCAL quaternions [x,y,z,w], chained top-down for Wc_bind; swing-only per segment, full frames for Hips/Spine2/Hands), measured fresh against the fox rest skeleton with YAW 180 deg (her GLB front is -Z). Segment directions come from the game's FBX clip skeleton (public/assets/anim, Idle.fbx offsets); Hips/Spine2 side lines from the punch-jab skeleton like H3.1; hand frames from her finger bones vs the clip finger bones. Built by neon-runner logs/fix13/tools/bind/build_bind.py; joint check logs/fix13/tools/jointcheck.mjs. Use ONLY with fox-girl.glb; NEVER with the young man.`,bind:{mixamorigHips:[-0,-0,0,1],mixamorigSpine:[-.041559,0,0,.999136],mixamorigSpine1:[-.020605,-0,-0,.999788],mixamorigSpine2:[.032794,0,0,.999462],mixamorigLeftShoulder:[.50942,.513336,-.546185,.422681],mixamorigLeftArm:[.42304,.030642,.036197,.904869],mixamorigLeftForeArm:[-.049308,.036298,.068267,.995787],mixamorigLeftHand:[-.092002,-.04869,-.05389,.993107],mixamorigLeftHandThumb1:[.252061,-.060169,.221736,.940041],mixamorigLeftHandThumb2:[0,.001042,-0,.999999],mixamorigLeftHandThumb3:[-0,745e-6,0,1],mixamorigLeftHandThumb4:[.005153,.122683,.041652,.991558],mixamorigLeftHandIndex1:[0,0,0,1],mixamorigLeftHandIndex2:[0,0,0,1],mixamorigLeftHandIndex3:[0,0,0,1],mixamorigLeftHandIndex4:[-0,-378e-6,-13e-6,1],mixamorigLeftHandMiddle1:[0,0,0,1],mixamorigLeftHandMiddle2:[0,0,0,1],mixamorigLeftHandMiddle3:[0,0,0,1],mixamorigLeftHandMiddle4:[-0,-.001025,28e-6,.999999],mixamorigLeftHandRing1:[0,0,0,1],mixamorigLeftHandRing2:[0,0,0,1],mixamorigLeftHandRing3:[0,0,0,1],mixamorigLeftHandRing4:[-0,493e-6,16e-6,1],mixamorigLeftHandPinky1:[0,0,0,1],mixamorigLeftHandPinky2:[0,0,0,1],mixamorigLeftHandPinky3:[0,0,0,1],mixamorigLeftHandPinky4:[1e-6,-784e-6,-295e-6,1],mixamorigNeck:[.072634,0,-0,.997359],mixamorigHead:[-1e-6,-0,0,1],mixamorigHeadTop_End:[0,0,0,1],mixamorigRightShoulder:[.509421,-.513338,.546182,.422681],mixamorigRightArm:[.423042,-.030641,-.036198,.904868],mixamorigRightForeArm:[-.054925,-.036973,-.069704,.995368],mixamorigRightHand:[-.095037,.048444,.062113,.992352],mixamorigRightHandIndex1:[0,0,0,1],mixamorigRightHandIndex2:[0,0,0,1],mixamorigRightHandIndex3:[0,0,0,1],mixamorigRightHandIndex4:[-0,.001003,87e-6,.999999],mixamorigRightHandMiddle1:[0,0,0,1],mixamorigRightHandMiddle2:[0,0,0,1],mixamorigRightHandMiddle3:[0,0,0,1],mixamorigRightHandMiddle4:[-0,929e-6,167e-6,1],mixamorigRightHandRing1:[0,0,0,1],mixamorigRightHandRing2:[0,0,0,1],mixamorigRightHandRing3:[0,0,0,1],mixamorigRightHandRing4:[0,146e-6,-799e-6,1],mixamorigRightHandPinky1:[0,0,0,1],mixamorigRightHandPinky2:[0,0,0,1],mixamorigRightHandPinky3:[0,0,0,1],mixamorigRightHandPinky4:[0,.001569,-41e-6,.999999],mixamorigRightHandThumb1:[.252089,.060281,-.221704,.940034],mixamorigRightHandThumb2:[0,-.00117,0,.999999],mixamorigRightHandThumb3:[-0,-807e-6,-0,1],mixamorigRightHandThumb4:[.005774,-.117509,-.048744,.991858],mixamorigRightUpLeg:[-99e-6,-.008463,.999642,.025397],mixamorigRightLeg:[-.057563,-.003048,-.024069,.998047],mixamorigRightFoot:[.442418,.020456,.044972,.895447],mixamorigRightToeBase:[.382684,-0,0,.923879],mixamorigRightToe_End:[0,.011608,-0,.999933],mixamorigLeftUpLeg:[-99e-6,.008463,-.999642,.025397],mixamorigLeftLeg:[-.057563,.003048,.024069,.998047],mixamorigLeftFoot:[.442418,-.020457,-.044971,.895447],mixamorigLeftToeBase:[.382684,0,-1e-6,.923879],mixamorigLeftToe_End:[0,-.011869,0,.99993]}},k_={note:`Deadeye (public/assets/deadeye.glb = charakuru-pilot/deadeye-hunter-v1.glb) bind map, v1. Same form and method as clip-bind-h31-v1.json / clip-bind-fox-v1.json (clip-skeleton LOCAL quaternions [x,y,z,w], chained top-down for Wc_bind; swing-only per segment, full frames for Hips/Spine2/Hands), measured fresh against the Deadeye rest skeleton (A-pose) with YAW 180 deg (his GLB front is -Z). Segment directions from the game's FBX clip skeleton (Idle.fbx offsets, logs/fix13/bind/fbx-skeleton.json); hand frames from his finger bones vs the clip finger bones. Built by neon-runner logs/deadeye-wire-in/tools/build_bind.py. Use ONLY with deadeye.glb; NEVER with the young man or the fox.`,bind:{mixamorigHips:[-.057466,-.188706,.011062,.980288],mixamorigSpine:[.003847,.188592,-.026054,.981702],mixamorigSpine1:[.00826,304e-6,.004095,.999957],mixamorigSpine2:[.004969,-.20333,.0013,.979097],mixamorigLeftShoulder:[.578454,.322585,-.663516,.347961],mixamorigLeftArm:[.316362,-.060695,-.106427,.940694],mixamorigLeftForeArm:[.110015,.031654,.053697,.991973],mixamorigLeftHand:[.05573,.409726,.118286,.902789],mixamorigLeftHandThumb1:[.252061,-.060169,.221736,.940041],mixamorigLeftHandThumb2:[0,.001042,-0,.999999],mixamorigLeftHandThumb3:[-0,745e-6,-0,1],mixamorigLeftHandThumb4:[.005153,.122683,.041652,.991558],mixamorigLeftHandIndex1:[0,-0,0,1],mixamorigLeftHandIndex2:[0,-0,0,1],mixamorigLeftHandIndex3:[0,-0,0,1],mixamorigLeftHandIndex4:[0,-378e-6,-13e-6,1],mixamorigLeftHandMiddle1:[0,-0,0,1],mixamorigLeftHandMiddle2:[0,-0,0,1],mixamorigLeftHandMiddle3:[0,-0,0,1],mixamorigLeftHandMiddle4:[-0,-.001025,28e-6,.999999],mixamorigLeftHandRing1:[0,-0,0,1],mixamorigLeftHandRing2:[0,-0,0,1],mixamorigLeftHandRing3:[0,-0,0,1],mixamorigLeftHandRing4:[-0,493e-6,16e-6,1],mixamorigLeftHandPinky1:[0,-0,0,1],mixamorigLeftHandPinky2:[0,-0,0,1],mixamorigLeftHandPinky3:[0,-0,0,1],mixamorigLeftHandPinky4:[1e-6,-784e-6,-295e-6,1],mixamorigNeck:[.111773,.195169,.064945,.972213],mixamorigHead:[-0,-0,1e-6,1],mixamorigHeadTop_End:[0,0,0,1],mixamorigRightShoulder:[.668562,-.361824,.571289,.309414],mixamorigRightArm:[.336323,-.107203,-.088952,.931387],mixamorigRightForeArm:[.008975,-.093108,-.124802,.987762],mixamorigRightHand:[-.013117,.041027,-.1021,.993841],mixamorigRightHandIndex1:[-0,0,0,1],mixamorigRightHandIndex2:[-0,0,0,1],mixamorigRightHandIndex3:[-0,0,0,1],mixamorigRightHandIndex4:[-0,.001003,87e-6,.999999],mixamorigRightHandMiddle1:[-0,0,0,1],mixamorigRightHandMiddle2:[-0,0,0,1],mixamorigRightHandMiddle3:[-0,0,0,1],mixamorigRightHandMiddle4:[0,929e-6,167e-6,1],mixamorigRightHandRing1:[-0,0,0,1],mixamorigRightHandRing2:[-0,0,0,1],mixamorigRightHandRing3:[-0,0,0,1],mixamorigRightHandRing4:[-0,146e-6,-799e-6,1],mixamorigRightHandPinky1:[-0,0,0,1],mixamorigRightHandPinky2:[-0,0,0,1],mixamorigRightHandPinky3:[-0,0,0,1],mixamorigRightHandPinky4:[-0,.001569,-41e-6,.999999],mixamorigRightHandThumb1:[.252089,.060281,-.221704,.940034],mixamorigRightHandThumb2:[-0,-.00117,0,.999999],mixamorigRightHandThumb3:[0,-807e-6,-0,1],mixamorigRightHandThumb4:[.005774,-.117509,-.048744,.991858],mixamorigRightUpLeg:[.189399,-.096629,.97604,.046221],mixamorigRightLeg:[-.030149,-.001915,.005585,.999528],mixamorigRightFoot:[.448212,.135197,-.202288,.860179],mixamorigRightToeBase:[.308081,.195956,-.065013,.928688],mixamorigRightToe_End:[-0,.011608,0,.999933],mixamorigLeftUpLeg:[-.186484,.073452,-.979428,.023441],mixamorigLeftLeg:[-.044505,.004006,.03815,.998272],mixamorigLeftFoot:[.50605,-.02053,-.095141,.856995],mixamorigLeftToeBase:[.302421,.023974,-.00761,.952842],mixamorigLeftToe_End:[0,-.011869,0,.99993]}},A_={note:`Tinker (public/assets/tinker.glb = charakuru-pilot/tinker-hunter-v1.glb) bind map, v1. Same form and method as clip-bind-h31-v1.json / clip-bind-fox-v1.json / clip-bind-deadeye-v1.json (clip-skeleton LOCAL quaternions [x,y,z,w], chained top-down for Wc_bind; swing-only per segment, full frames for Hips/Spine2/Hands), measured fresh against the Tinker rest skeleton (A-pose) with YAW 180 deg (his GLB front is -Z). Segment directions from the game's FBX clip skeleton (Idle.fbx offsets, logs/fix13/bind/fbx-skeleton.json); hand frames from his finger bones vs the clip finger bones. Built by build_bind.py. Use ONLY with tinker.glb; NEVER with Street, Fox, or Deadeye.`,bind:{mixamorigHips:[-.041559,-0,-0,.999136],mixamorigSpine:[-.088614,0,-0,.996066],mixamorigSpine1:[0,0,-0,1],mixamorigSpine2:[.02655,-0,0,.999647],mixamorigLeftShoulder:[.561098,.536385,-.460769,.430292],mixamorigLeftArm:[.545331,.002568,.082954,.834102],mixamorigLeftForeArm:[.09156,.081712,.131121,.983741],mixamorigLeftHand:[.024537,-.020401,-.013969,.999393],mixamorigLeftHandThumb1:[.252061,-.060169,.221736,.940041],mixamorigLeftHandThumb2:[0,.001042,0,.999999],mixamorigLeftHandThumb3:[0,745e-6,-0,1],mixamorigLeftHandThumb4:[.005153,.122683,.041652,.991558],mixamorigLeftHandIndex1:[0,0,0,1],mixamorigLeftHandIndex2:[0,0,0,1],mixamorigLeftHandIndex3:[0,0,0,1],mixamorigLeftHandIndex4:[0,-378e-6,-13e-6,1],mixamorigLeftHandMiddle1:[0,0,0,1],mixamorigLeftHandMiddle2:[0,0,0,1],mixamorigLeftHandMiddle3:[0,0,0,1],mixamorigLeftHandMiddle4:[-0,-.001025,28e-6,.999999],mixamorigLeftHandRing1:[0,0,0,1],mixamorigLeftHandRing2:[0,0,0,1],mixamorigLeftHandRing3:[0,0,0,1],mixamorigLeftHandRing4:[-0,493e-6,16e-6,1],mixamorigLeftHandPinky1:[0,0,0,1],mixamorigLeftHandPinky2:[0,0,0,1],mixamorigLeftHandPinky3:[0,0,0,1],mixamorigLeftHandPinky4:[1e-6,-784e-6,-295e-6,1],mixamorigNeck:[.166821,0,-0,.985987],mixamorigHead:[-1e-6,-0,0,1],mixamorigHeadTop_End:[0,0,0,1],mixamorigRightShoulder:[.561099,-.536386,.460769,.430291],mixamorigRightArm:[.549933,-261e-6,17e-5,.835208],mixamorigRightForeArm:[.085862,-.121519,-.173855,.973466],mixamorigRightHand:[.037958,.017443,-.004923,.999115],mixamorigRightHandIndex1:[0,0,0,1],mixamorigRightHandIndex2:[0,0,0,1],mixamorigRightHandIndex3:[0,0,0,1],mixamorigRightHandIndex4:[-0,.001003,87e-6,.999999],mixamorigRightHandMiddle1:[0,0,0,1],mixamorigRightHandMiddle2:[0,0,0,1],mixamorigRightHandMiddle3:[0,0,0,1],mixamorigRightHandMiddle4:[-0,929e-6,167e-6,1],mixamorigRightHandRing1:[0,0,0,1],mixamorigRightHandRing2:[0,0,0,1],mixamorigRightHandRing3:[0,0,0,1],mixamorigRightHandRing4:[-0,146e-6,-799e-6,1],mixamorigRightHandPinky1:[0,0,0,1],mixamorigRightHandPinky2:[0,0,0,1],mixamorigRightHandPinky3:[0,0,0,1],mixamorigRightHandPinky4:[-0,.001569,-41e-6,.999999],mixamorigRightHandThumb1:[.252089,.060281,-.221704,.940034],mixamorigRightHandThumb2:[-0,-.00117,-0,.999999],mixamorigRightHandThumb3:[0,-807e-6,-0,1],mixamorigRightHandThumb4:[.005774,-.117509,-.048744,.991858],mixamorigRightUpLeg:[.001233,-.041532,.998601,.032711],mixamorigRightLeg:[-.129923,-.006153,-.019328,.991317],mixamorigRightFoot:[.516941,.140983,-.137585,.833046],mixamorigRightToeBase:[.302711,.161575,-.052159,.937837],mixamorigRightToe_End:[-0,.011608,0,.999933],mixamorigLeftUpLeg:[.001233,.041532,-.998601,.032711],mixamorigLeftLeg:[-.129758,.006441,.027877,.991133],mixamorigLeftFoot:[.519049,-.131769,.109626,.837381],mixamorigLeftToeBase:[.310996,-.145399,.048214,.937985],mixamorigLeftToe_End:[-0,-.011869,0,.99993]}},j_={note:`Blitz (blitz-hunter-v1.glb, md5 bb4d9b10caa6421685c78286f2c639bd) bind map, v1. Same form as clip-bind-h31-v1.json: clip-skeleton LOCAL quaternions [x,y,z,w], chained top-down for Wc_bind. Measured fresh against Blitz's rest skeleton (YAW_DEG=180, GLB front -Z). Use ONLY with blitz.glb.`,bind:{mixamorigHips:[-.10553,-.182583,-.030221,.977043],mixamorigSpine:[.024105,.180462,.01889,.983105],mixamorigSpine1:[.016095,441e-6,-.005002,.999858],mixamorigSpine2:[.007714,-.198993,-.006152,.979951],mixamorigLeftShoulder:[.515379,.55075,-.441473,.485963],mixamorigLeftArm:[.510256,-.100259,-.2272,.823387],mixamorigLeftForeArm:[.361646,.267665,.430994,.782184],mixamorigLeftHand:[273e-6,.4379,.299094,.847813],mixamorigLeftHandThumb1:[.252061,-.060169,.221736,.940041],mixamorigLeftHandThumb2:[0,.001042,0,.999999],mixamorigLeftHandThumb3:[0,745e-6,-0,1],mixamorigLeftHandThumb4:[.005153,.122683,.041652,.991558],mixamorigLeftHandIndex1:[-0,0,0,1],mixamorigLeftHandIndex2:[-0,0,0,1],mixamorigLeftHandIndex3:[-0,0,0,1],mixamorigLeftHandIndex4:[-0,-378e-6,-13e-6,1],mixamorigLeftHandMiddle1:[-0,0,0,1],mixamorigLeftHandMiddle2:[-0,0,0,1],mixamorigLeftHandMiddle3:[-0,0,0,1],mixamorigLeftHandMiddle4:[-0,-.001025,28e-6,.999999],mixamorigLeftHandRing1:[-0,0,0,1],mixamorigLeftHandRing2:[-0,0,0,1],mixamorigLeftHandRing3:[-0,0,0,1],mixamorigLeftHandRing4:[-0,493e-6,16e-6,1],mixamorigLeftHandPinky1:[-0,0,0,1],mixamorigLeftHandPinky2:[-0,0,0,1],mixamorigLeftHandPinky3:[-0,0,0,1],mixamorigLeftHandPinky4:[1e-6,-784e-6,-295e-6,1],mixamorigNeck:[.167954,.193318,.060898,.964734],mixamorigHead:[-1e-6,-0,-0,1],mixamorigHeadTop_End:[0,0,0,1],mixamorigRightShoulder:[.569475,-.494431,.441234,.486362],mixamorigRightArm:[.621801,-.084858,-.025059,.778161],mixamorigRightForeArm:[-.034418,-.145928,-.184373,.971353],mixamorigRightHand:[-.038574,.103257,.023491,.993629],mixamorigRightHandIndex1:[0,0,0,1],mixamorigRightHandIndex2:[0,0,0,1],mixamorigRightHandIndex3:[0,0,0,1],mixamorigRightHandIndex4:[-0,.001003,87e-6,.999999],mixamorigRightHandMiddle1:[0,0,0,1],mixamorigRightHandMiddle2:[0,0,0,1],mixamorigRightHandMiddle3:[0,0,0,1],mixamorigRightHandMiddle4:[0,929e-6,167e-6,1],mixamorigRightHandRing1:[0,0,0,1],mixamorigRightHandRing2:[0,0,0,1],mixamorigRightHandRing3:[0,0,0,1],mixamorigRightHandRing4:[0,146e-6,-799e-6,1],mixamorigRightHandPinky1:[0,0,0,1],mixamorigRightHandPinky2:[0,0,0,1],mixamorigRightHandPinky3:[0,0,0,1],mixamorigRightHandPinky4:[0,.001569,-41e-6,.999999],mixamorigRightHandThumb1:[.252089,.060281,-.221704,.940034],mixamorigRightHandThumb2:[-0,-.00117,-0,.999999],mixamorigRightHandThumb3:[0,-807e-6,-0,1],mixamorigRightHandThumb4:[.005774,-.117509,-.048744,.991858],mixamorigRightUpLeg:[.188171,-.148395,.970612,.021972],mixamorigRightLeg:[-.063493,-.004727,.016663,.997832],mixamorigRightFoot:[.437497,.125799,-.161213,.875661],mixamorigRightToeBase:[.366505,.197114,-.079766,.905791],mixamorigRightToe_End:[-0,.011608,0,.999933],mixamorigLeftUpLeg:[-.172926,.08546,-.97472,.11276],mixamorigLeftLeg:[-.078815,.011739,.03726,.996123],mixamorigLeftFoot:[.418702,-.067098,-.068462,.90305],mixamorigLeftToeBase:[.380803,-.036273,.014953,.923824],mixamorigLeftToe_End:[0,-.011869,0,.99993]}},M_={note:`Measured fresh from shade-hunter-v3.glb (YAW_DEG=180, cloth-weight fixed, RightHand follows parent, RightHandIndex swing-aligned)`,bind:{mixamorigHips:[-.0553,0,0,.99847],mixamorigSpine:[-.032002,0,0,.999488],mixamorigSpine1:[-.011362,0,0,.999935],mixamorigSpine2:[.020395,0,0,.999792],mixamorigLeftShoulder:[.538761,.53876,-.457972,.45797],mixamorigLeftArm:[.63377,-.001992,.017478,.773321],mixamorigLeftForeArm:[.034378,.089729,.110338,.989238],mixamorigLeftHand:[-.013181,.27244,.122377,.954268],mixamorigLeftHandThumb1:[.252061,-.060169,.221736,.940041],mixamorigLeftHandThumb2:[0,.001042,0,.999999],mixamorigLeftHandThumb3:[0,745e-6,0,1],mixamorigLeftHandThumb4:[.005153,.122683,.041652,.991558],mixamorigLeftHandIndex1:[0,0,0,1],mixamorigLeftHandIndex2:[0,0,0,1],mixamorigLeftHandIndex3:[0,0,0,1],mixamorigLeftHandIndex4:[0,-378e-6,-13e-6,1],mixamorigLeftHandMiddle1:[0,0,0,1],mixamorigLeftHandMiddle2:[0,0,0,1],mixamorigLeftHandMiddle3:[0,0,0,1],mixamorigLeftHandMiddle4:[0,-.001025,28e-6,.999999],mixamorigLeftHandRing1:[0,0,0,1],mixamorigLeftHandRing2:[0,0,0,1],mixamorigLeftHandRing3:[0,0,0,1],mixamorigLeftHandRing4:[0,493e-6,16e-6,1],mixamorigLeftHandPinky1:[0,0,0,1],mixamorigLeftHandPinky2:[0,0,0,1],mixamorigLeftHandPinky3:[0,0,0,1],mixamorigLeftHandPinky4:[1e-6,-784e-6,-295e-6,1],mixamorigNeck:[.08636,0,0,.996264],mixamorigHead:[-1e-6,0,0,1],mixamorigHeadTop_End:[0,0,0,1],mixamorigRightShoulder:[-.538761,.538761,-.45797,-.45797],mixamorigRightArm:[.624484,.002012,-.017224,.780845],mixamorigRightForeArm:[.00845,-.124976,-.156469,.979708],mixamorigRightHand:[0,3e-6,0,1],mixamorigRightHandIndex1:[.714858,0,-.249908,.653088],mixamorigRightHandIndex2:[0,0,0,1],mixamorigRightHandIndex3:[0,0,0,1],mixamorigRightHandIndex4:[0,.001003,87e-6,.999999],mixamorigRightHandMiddle1:[0,0,0,1],mixamorigRightHandMiddle2:[0,0,0,1],mixamorigRightHandMiddle3:[0,0,0,1],mixamorigRightHandMiddle4:[0,929e-6,167e-6,1],mixamorigRightHandRing1:[0,0,0,1],mixamorigRightHandRing2:[0,0,0,1],mixamorigRightHandRing3:[0,0,0,1],mixamorigRightHandRing4:[0,146e-6,-799e-6,1],mixamorigRightHandPinky1:[0,0,0,1],mixamorigRightHandPinky2:[0,0,0,1],mixamorigRightHandPinky3:[0,0,0,1],mixamorigRightHandPinky4:[0,.001569,-41e-6,.999999],mixamorigRightHandThumb1:[.252089,.060281,-.221704,.940034],mixamorigRightHandThumb2:[0,-.00117,0,.999999],mixamorigRightHandThumb3:[0,-807e-6,0,1],mixamorigRightHandThumb4:[.005774,-.117509,-.048744,.991858],mixamorigRightUpLeg:[.001943,-.07034,.996807,.037737],mixamorigRightLeg:[-.063381,-.003712,.006329,.997962],mixamorigRightFoot:[.480072,.075242,-.078798,.870437],mixamorigRightToeBase:[.335547,.096252,-.034493,.936458],mixamorigRightToe_End:[0,.011608,0,.999933],mixamorigLeftUpLeg:[-.001555,-.070368,.997062,-.030213],mixamorigLeftLeg:[-.063396,.003092,.001183,.997983],mixamorigLeftFoot:[.480072,-.075242,.078799,.870437],mixamorigLeftToeBase:[.335547,-.096252,.034493,.936458],mixamorigLeftToe_End:[0,-.011869,0,.99993]}},N_=`./`,P_={idle:`Idle`,run:`Running`,jump:`Jump`,slash:`Sword_And_Shield_Slash`,land:`Landing`,stumble:`Stumbling`,victory:`Victory`},F_={man:{id:`man`,name:`STREET HUNTER`,url:`assets/young-man-h31-opt1.glb`,bytes:254e4,bind:D_.bind,scale:1.782,yaw:-Math.PI/2,front:Math.PI/2,recentre:!1},fox:{id:`fox`,name:`FOX HUNTER`,url:`assets/fox-hunter-v4.glb`,bytes:244e4,bind:O_.bind,scale:1.75/1.7,yaw:Math.PI,front:0,recentre:!0,baseColor:1},deadeye:{id:`deadeye`,name:`DEADEYE`,url:`assets/deadeye-hunter-v3.glb`,bytes:211e4,bind:k_.bind,scale:1.75/1.7,yaw:Math.PI,front:0,recentre:!0,baseColor:1,neutralHands:!0},tinker:{id:`tinker`,name:`TINKER`,url:`assets/tinker-hunter-v3.glb`,bytes:273e4,bind:A_.bind,scale:1.75/1.7,yaw:Math.PI,front:0,recentre:!0,baseColor:1,neutralHands:!0},blitz:{id:`blitz`,name:`BLITZ`,url:`assets/blitz-hunter-v3.glb`,bytes:294e4,bind:j_.bind,scale:1.75/1.7,yaw:Math.PI,front:0,recentre:!0,baseColor:1,neutralHands:!0},shade:{id:`shade`,name:`SHADE`,url:`assets/shade-hunter-v4.glb`,bytes:238e4,bind:M_.bind,scale:1.75/1.7,yaw:Math.PI,front:0,recentre:!0,baseColor:1,neutralHands:!0,neutralKnuckles:!0}};function I_(e){let t=new Jt().setFromAxisAngle(new z(0,1,0),e);return{YAW:t,YAW_INV:t.clone().invert()}}function L_(e){let t={};return e.traverse(e=>{e.isBone&&(t[e.name.replace(/[:]/g,``)]=e)}),t}var R_=[`Index`,`Middle`,`Ring`,`Pinky`,`Thumb`];function z_(e,{knuckles:t=!1}={}){let n=L_(e),r=new z,i=new z,a=new z,o=new Jt;for(let e of[`Left`,`Right`])for(let s of R_){let c=n[`mixamorig`+e+`Hand`+s+`1`],l=n[`mixamorig`+e+`Hand`+s+`2`],u=n[`mixamorig`+e+`Hand`+s+`3`];t&&c&&l&&c.position.lengthSq()>=1e-12&&l.position.lengthSq()>=1e-12&&(r.copy(c.position).normalize(),i.copy(l.position).normalize(),a.copy(i).applyQuaternion(c.quaternion),o.setFromUnitVectors(a,r),c.quaternion.premultiply(o)),!l||!u||l.position.lengthSq()<1e-12||u.position.lengthSq()<1e-12||(r.copy(l.position).normalize(),i.copy(u.position).normalize(),a.copy(i).applyQuaternion(l.quaternion),o.setFromUnitVectors(a,r),l.quaternion.premultiply(o))}e.updateMatrixWorld(!0)}function B_(e){e.updateMatrixWorld(!0);let t=L_(e),n=t.mixamorigHips,r=[];(function e(t,n){let i={name:t.name,bone:t,parent:n,bindWorld:t.getWorldQuaternion(new Jt),bindLocal:t.quaternion.clone(),world:new Jt};r.push(i);for(let n of t.children)n.isBone&&e(n,i)})(n,null);let i=n.parent.getWorldQuaternion(new Jt),a=n.getWorldPosition(new z),o=(t.mixamorigLeftToeBase.getWorldPosition(new z).y+t.mixamorigRightToeBase.getWorldPosition(new z).y)/2;return{bones:t,hips:n,order:r,hipsParentWorld:i,hipsBindPos:a,hipsOverToe:a.y-o}}function V_(e,t,n){e.updateMatrixWorld(!0);let r={};(function e(t,i){let a=n[t.name]?new Jt().fromArray(n[t.name]):t.quaternion.clone(),o=i.clone().multiply(a);r[t.name]=o.clone().invert();for(let n of t.children)n.isBone&&e(n,o)})(t.mixamorigHips,t.mixamorigHips.parent.getWorldQuaternion(new Jt));let i={};for(let[e,r]of Object.entries(t))i[e]=r.quaternion.clone(),n[e]&&r.quaternion.fromArray(n[e]);e.updateMatrixWorld(!0);let a=e=>t[e].getWorldPosition(new z).y,o=a(`mixamorigHips`)-(a(`mixamorigLeftToeBase`)+a(`mixamorigRightToeBase`))/2;for(let[e,n]of Object.entries(t))n.quaternion.copy(i[e]);return e.updateMatrixWorld(!0),{inv:r,hipsOverToe:o}}var H_=new Jt,U_=new Jt,W_=new z;function G_(e,t,n,{YAW:r,YAW_INV:i}){let a=e.animations[0],o=L_(e),{inv:s,hipsOverToe:c}=V_(e,o,n),l=t.hipsOverToe/c,u=a.tracks.find(e=>e.name===`mixamorigHips.position`),d=Array.from(u.times),f=new Set(a.tracks.map(e=>e.name.split(`.`)[0])),p=new vc(e),m=p.clipAction(a);m.play();let h=t.order.map(()=>[]),g=[],_=[],v=new B().copy(t.hips.parent.matrixWorld).invert();for(let n of d){m.time=n,p.update(0),e.updateMatrixWorld(!0),t.order.forEach((e,n)=>{let a=e.parent?e.parent.world:t.hipsParentWorld,c=o[e.name];c&&f.has(e.name)&&s[e.name]?(c.getWorldQuaternion(H_).multiply(s[e.name]),U_.copy(i).multiply(H_).multiply(r),e.world.copy(U_).multiply(e.bindWorld)):e.world.copy(a).multiply(e.bindLocal),H_.copy(a).invert().multiply(e.world),h[n].push(H_.x,H_.y,H_.z,H_.w)});let a=o.mixamorigHips.getWorldPosition(W_).y;_.push(a),W_.set(t.hipsBindPos.x,a*l-(t.hipsOverToe-t.hipsBindPos.y),t.hipsBindPos.z).applyMatrix4(v),g.push(W_.x,W_.y,W_.z)}let y=[new fs(`mixamorigHips.position`,d,g)];return t.order.forEach((e,t)=>{f.has(e.name)&&y.push(new us(e.name+`.quaternion`,d,h[t]))}),{clip:new ps(a.name,a.duration,y),rawHipsY:_,hipScale:l,clipHipsOverToe:c}}var K_=.42,q_=new Map;function J_(e){let t=q_.get(e);return t||(t=new a_().loadAsync(`./assets/anim/`+P_[e]+`.fbx`).then(e=>{let t=[];return e.traverse(e=>{e.isBone&&t.push([e,e.position.clone(),e.quaternion.clone(),e.scale.clone()])}),{fbx:e,rest:t}}),t.catch(()=>{q_.delete(e)}),q_.set(e,t)),t}function Y_({fbx:e,rest:t}){for(let e=0;e<t.length;e++){let[n,r,i,a]=t[e];n.position.copy(r),n.quaternion.copy(i),n.scale.copy(a)}e.updateMatrixWorld(!0)}async function X_(e,t,n=`man`,{yieldClips:r=!1}={}){let i=F_[n]||F_.man,a=(await new mh().loadAsync(t||N_+i.url,t=>e&&e(`model`,t.loaded/(t.total||i.bytes)))).scene;i.neutralHands&&z_(a,{knuckles:!!i.neutralKnuckles});let o=B_(a),s={},c={},l=Object.keys(P_);for(let t=0;t<l.length;t++){let n=l[t],a=await J_(n);r&&await new Promise(e=>setTimeout(e,0)),Y_(a);let u=G_(a.fbx,o,i.bind,I_(i.yaw));s[n]=u.clip,c[n]=u,e&&e(`anim`,(t+1)/l.length)}{let e=c.land.rawHipsY,t=0;for(let n=0;n<e.length;n++)if(e[n]<56){t=n;break}s.land=Jo.subclip(s.land,`land`,t,Math.min(e.length,t+22),30)}return s.stumble=Jo.subclip(s.stumble,`stumble`,0,48,30),s.slash=Jo.subclip(s.slash,`slash`,4,40,30),{model:a,clips:s,meta:c,hunter:i}}var Z_=class{constructor(e){this.root=new Kn,this.body=new Kn,this.root.add(this.body);let t=e.hunter||F_.man;this.hunter=t;let n=fh(e.model);if(n.rotation.y=t.front,n.scale.setScalar(t.scale),t.recentre){n.updateMatrixWorld(!0);let e=n.getObjectByName(`mixamorigHips`).getWorldPosition(new z);n.position.set(-e.x,0,-e.z)}this.body.add(n),this.model=n,n.traverse(e=>{if(e.isSkinnedMesh){e.frustumCulled=!1;let n=e.material.clone();n.emissiveMap=n.map,n.emissive.setScalar(K_),t.baseColor!==void 0&&n.color.setScalar(t.baseColor),e.material=n,this.skin=e}}),this.mixer=new vc(n),this.actions={};for(let[t,n]of Object.entries(e.clips)){let e=this.mixer.clipAction(n);[`jump`,`slash`,`land`,`stumble`].includes(t)&&(e.setLoop(Ve,1),e.clampWhenFinished=!0),this.actions[t]=e}if(e.clips.jump){let t=e.clips.jump.clone();t.name=`jumpAir`;let n=this.mixer.clipAction(t);n.setLoop(He,1/0),this.actions.jumpAir=n}this.current=null,this.oneShot=0,this.play(`idle`,0),this.head=n.getObjectByName(`mixamorigHead`)}play(e,t=.15,n=1){let r=this.actions[e];r&&(this.current===r?r.timeScale=n:(r.reset(),r.enabled=!0,r.setEffectiveWeight(1),r.timeScale=n,this.current&&r.crossFadeFrom(this.current,t,!1),r.play(),this.current=r,this.currentName=e))}update(e){this.mixer.update(e)}twistSpine(e,t){if(this.spine||(this.spine=[`mixamorigSpine`,`mixamorigSpine1`,`mixamorigSpine2`].map(e=>this.model.getObjectByName(e)).filter(Boolean)),!this.spine.length||Math.abs(t)<1e-4)return;let n=t/this.spine.length;for(let t of this.spine)t.parent.getWorldQuaternion(H_),W_.copy(e).applyQuaternion(H_.invert()),U_.setFromAxisAngle(W_,n),t.quaternion.premultiply(U_)}},Q_=class{constructor(e,t=1400){this.max=t;let n=new Yr;this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t),this.size0=new Float32Array(t),n.setAttribute(`position`,new Pr(this.pos,3).setUsage(ot)),n.setAttribute(`color`,new Pr(this.col,3).setUsage(ot)),n.setAttribute(`size`,new Pr(this.size,1).setUsage(ot)),n.setAttribute(`alpha`,new Pr(this.alpha,1).setUsage(ot)),this.geo=n;let r=new No({transparent:!0,depthWrite:!1,blending:2,uniforms:{uScale:{value:400}},vertexShader:`attribute float size; attribute float alpha; attribute vec3 color; varying vec3 vC; varying float vA; uniform float uScale;
        void main(){ vC = color; vA = alpha; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * uScale / max(0.1, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec3 vC; varying float vA;
        void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d); if (r > 0.5) discard;
          float a = smoothstep(0.5, 0.0, r); a = a*a; float core = smoothstep(0.18, 0.0, r);
          gl_FragColor = vec4(vC * (a + core*1.5) * vA, 1.0); }`});this.mat=r,this.points=new ba(n,r),this.points.frustumCulled=!1,e.add(this.points),this.head=0}emit(e,t,n,r,i,a=0,o=1.5){let s=this.head;this.head=(this.head+1)%this.max,this.pos[s*3]=e.x,this.pos[s*3+1]=e.y,this.pos[s*3+2]=e.z,this.vel[s*3]=t.x,this.vel[s*3+1]=t.y,this.vel[s*3+2]=t.z,this.col[s*3]=n.r,this.col[s*3+1]=n.g,this.col[s*3+2]=n.b,this.size0[s]=r,this.size[s]=r,this.life[s]=i,this.maxLife[s]=i,this.grav[s]=a,this.drag[s]=o,this.alpha[s]=1}burst(e,t,{color:n,speed:r=6,size:i=.25,life:a=.6,grav:o=0,drag:s=2,dir:c=null,spread:l=1,jitter:u=0}){let d=new z,f=new z,p=new V;for(let m=0;m<t;m++)d.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize(),c&&d.multiplyScalar(l).add(c).normalize(),d.multiplyScalar(r*(.4+Math.random()*.8)),f.copy(e),u&&f.add(new z((Math.random()-.5)*u,(Math.random()-.5)*u,(Math.random()-.5)*u)),p.copy(Array.isArray(n)?n[Math.random()*n.length|0]:n),this.emit(f,d,p,i*(.6+Math.random()*.8),a*(.6+Math.random()*.7),o,s)}update(e){for(let t=0;t<this.max;t++){if(this.life[t]<=0){this.alpha[t]=0;continue}this.life[t]-=e;let n=Math.max(0,this.life[t]/this.maxLife[t]),r=Math.exp(-this.drag[t]*e);this.vel[t*3]*=r,this.vel[t*3+1]=this.vel[t*3+1]*r-this.grav[t]*e,this.vel[t*3+2]*=r,this.pos[t*3]+=this.vel[t*3]*e,this.pos[t*3+1]+=this.vel[t*3+1]*e,this.pos[t*3+2]+=this.vel[t*3+2]*e,this.alpha[t]=n,this.size[t]=this.size0[t]*(.4+.6*n)}for(let e of[`position`,`color`,`size`,`alpha`])this.geo.attributes[e].needsUpdate=!0}clear(){this.life.fill(0),this.alpha.fill(0)}},$_=class{constructor(e,t=28,n=new V(`#ff2bd6`),r=new V(`#38e8ff`)){this.n=t,this.pts=Array.from({length:t},()=>new z),this.ups=Array.from({length:t},()=>new z(0,1,0));let i=new Yr;this.pos=new Float32Array(t*2*3),this.cols=new Float32Array(t*2*3);let a=[];for(let e=0;e<t-1;e++){let t=e*2;a.push(t,t+1,t+2,t+1,t+3,t+2)}i.setIndex(a),i.setAttribute(`position`,new Pr(this.pos,3).setUsage(ot)),i.setAttribute(`color`,new Pr(this.cols,3).setUsage(ot)),this.geo=i,this.mesh=new H(i,new di({vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,side:2})),this.mesh.frustumCulled=!1,e.add(this.mesh),this.colA=n,this.colB=r,this.intensity=0,this.width=.55,this.maxLen=4.2,this.inited=!1}reset(e){for(let t of this.pts)t.copy(e);this.inited=!0}update(e,t,n){this.inited||this.reset(e);for(let e=this.n-1;e>0;e--)this.pts[e].copy(this.pts[e-1]),this.ups[e].copy(this.ups[e-1]);this.pts[0].copy(e),this.ups[0].copy(t);let r=0;for(let e=1;e<this.n;e++){let t=this.pts[e].distanceTo(this.pts[e-1]);if(r+t>this.maxLen){let n=Math.max(0,this.maxLen-r)/Math.max(t,1e-5);this.pts[e].lerpVectors(this.pts[e-1],this.pts[e],n),r=this.maxLen}else r+=t}this.intensity+=(n-this.intensity)*.25;let i=new V;for(let e=0;e<this.n;e++){let t=1-e/(this.n-1),n=this.width*(.2+.8*t),r=this.pts[e],a=this.ups[e];this.pos.set([r.x+a.x*n*.5,r.y+a.y*n*.5,r.z+a.z*n*.5],e*6),this.pos.set([r.x-a.x*n*.5,r.y-a.y*n*.5,r.z-a.z*n*.5],e*6+3),i.copy(this.colB).lerp(this.colA,t).multiplyScalar(t*t*this.intensity*1.8),this.cols.set([i.r,i.g,i.b],e*6),this.cols.set([i.r*.4,i.g*.4,i.b*.4],e*6+3)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,this.mesh.visible=this.intensity>.01}},e1={uniforms:{tDiffuse:{value:null},uTime:{value:0},uSpeed:{value:0},uFlash:{value:0},uFlashColor:{value:new V(1,1,1)},uAberr:{value:0},uGlitch:{value:0},uAspect:{value:1.7},uTint:{value:new V(1,1,1)}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; uniform float uSpeed; uniform float uFlash; uniform vec3 uFlashColor;
    uniform float uAberr; uniform float uGlitch; uniform float uAspect; uniform vec3 uTint;
    varying vec2 vUv;
    float hash(float n){ return fract(sin(n)*43758.5453); }
    void main(){
      vec2 uv = vUv;
      // glitch: horizontal band displacement
      if (uGlitch > 0.0) {
        float band = floor(uv.y * 24.0 + floor(uTime*30.0)*3.0);
        float on = step(1.0 - uGlitch*0.35, hash(band));
        uv.x += (hash(band + 7.0) - 0.5) * 0.08 * on * uGlitch;
      }
      vec2 c = uv - vec2(0.5, 0.46);
      float r = length(c * vec2(uAspect, 1.0));
      float ab = uAberr * 0.012 + uSpeed * 0.004;
      vec3 col;
      col.r = texture2D(tDiffuse, uv + c * ab).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - c * ab).b;
      // speed lines: thin radial streaks scrolling outward
      if (uSpeed > 0.01) {
        float a = atan(c.y, c.x * uAspect);
        float id = floor(a * 70.0);
        float h = hash(id);
        float ph = fract(h * 13.0 - uTime * (2.2 + h * 2.0));
        float streak = step(0.72, h) * smoothstep(0.0, 0.12, ph) * smoothstep(0.55, 0.15, ph);
        float w = smoothstep(0.012, 0.0, abs(fract(a * 70.0) - 0.5) / 70.0 * r * 30.0);
        float mask = smoothstep(0.32, 0.85, r);
        col += vec3(0.85, 0.95, 1.0) * streak * w * mask * uSpeed * 0.75;
        col += mix(vec3(0.0), vec3(0.25,0.08,0.3), mask) * uSpeed * 0.35;
      }
      col *= uTint;
      // vignette
      col *= mix(1.0, smoothstep(1.25, 0.35, r), 0.55);
      col = mix(col, uFlashColor, uFlash);
      gl_FragColor = vec4(col, 1.0);
    }`},t1=class{constructor(){this.trauma=0,this.t=0,this.offset=new z,this.roll=0}add(e){this.trauma=Math.min(1,this.trauma+e)}update(e){this.t+=e,this.trauma=Math.max(0,this.trauma-e*1.8);let t=this.trauma*this.trauma,n=(e,t)=>Math.sin(this.t*e+t)*.6+Math.sin(this.t*e*2.3+t*3.1)*.4;this.offset.set(n(53,1)*t*.35,n(47,2)*t*.3,0),this.roll=n(37,5)*t*.05}};function n1(e,t,n,r){for(let i of Qf)if(!(i.s1<e||i.s0>t)&&(bp(i.s0)&&i.kind===`glitch`?Math.abs(kp(n-(i.u0+i.u1)/2))<=(i.u1-i.u0)/2+.9:n>=i.u0-.9&&n<=i.u1+.9)&&jp(i,i.s1)>r+2.3)return i;return null}var r1=class{constructor(e,t=0){this.a=e,this.pressed=new Set,this.skill=t}reset(){this.pressed.clear()}update(e){let t=e.p,n=this.a;if(!e.running||e.finished)return 0;let r=bp(t.s),i=0,a=e.targets.filter(e=>e.state===`live`&&e.s>t.s-.5).sort((e,t)=>e.s-t.s);if(a.length){let e=a[0],t=e.group?a.filter(t=>t.group===e.group):[e];i=(t.find(e=>e.type===`long`)||t[0]).u}let o=r?G.R*Math.PI:6.5;if(n1(t.s,t.s+30,i,t.h)){let e=i,n=1/0;for(let i=-o;i<=o;i+=.5){if(n1(t.s,t.s+30,i,t.h))continue;let a=Math.abs(r?kp(i-t.u):i-t.u);a<n&&(n=a,e=i)}i=e}let s=r?kp(i-t.u):i-t.u,c=Math.max(-1,Math.min(1,s*1.5));if(t.mode===`run`&&t.grounded){let r=e.forwardSpeed();for(let e of Qf){let i=(e.s0-t.s)/r;if(!(e.kind===`glitch`?Math.abs(kp(t.u-(e.u0+e.u1)/2))<=(e.u1-e.u0)/2+.5:t.u>=e.u0-.5&&t.u<=e.u1+.5)||e.kind===`ramp`)continue;let a=jp(e,e.s0);if(!(a<=t.h+.3||a>t.h+2.3)&&i>.12&&i<.32){n.jump();break}}t.h>1.9&&t.h<2.1&&t.s>$f.s0&&t.s<$f.s1&&n.jump()}let l=e.ringTarget;if(l&&!this.pressed.has(l.id)&&(t.mode===`run`||t.mode===`hold`)){let t=e.ringTiming();this.offs===void 0&&(this.offs=this.skill?(Math.random()-.5)*this.skill:0),t.e>=l.period*.5&&t.signed>=this.offs&&t.signed<this.offs+.03&&(this.pressed.add(l.id),this.offs=void 0,n.attack())}return t.nitro>=1&&t.nitroT<=0&&n.nitro(),c}},i1=3,a1=.36,o1={rip:.12,rip2Delay:.07,open:.3,zip0:.86,zip:.2,scar:.32},s1=o1.zip0+o1.zip+o1.scar,c1=4,l1=new V(.42,.3,1),u1=l1.clone().multiplyScalar(2),d1=l1.clone().lerp(new V(1,1,1),.82).multiplyScalar(2),f1={uniforms:{tDiffuse:{value:null},uAspect:{value:2},uTanH:{value:.47},uRes:{value:new R(932,430)},uCenter:{value:new R},uHalf:{value:2.6},uWidth:{value:.13},uSeed:{value:.3},uTime:{value:0},uA:{value:new mn},uB:{value:new mn},uFx:{value:new mn},uTen:{value:Array.from({length:c1},()=>new mn)},uTenK:{value:Array.from({length:c1},()=>new mn)},uEdge:{value:l1},uRim:{value:u1},uHot:{value:d1}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uAspect, uTanH, uHalf, uWidth, uSeed, uTime;
    uniform vec2 uRes, uCenter;
    uniform vec4 uA, uB, uFx;
    uniform vec4 uTen[${c1}], uTenK[${c1}];
    uniform vec3 uEdge, uRim, uHot;
    varying vec2 vUv;

    float h1(float n) { return fract(sin(mod(n, 4096.0) * 12.9898 + 4.1414) * 43758.5453); }
    float hash21(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1137, 0.0973)); q += dot(q, q.yzx + 31.32); return fract((q.x + q.y) * q.z); }
    vec2 hash22(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
    float vnoise(vec2 p) {
      vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash21(i), hash21(i + vec2(1, 0)), f.x), mix(hash21(i + vec2(0, 1)), hash21(i + vec2(1, 1)), f.x), f.y);
    }
    // piecewise-linear random values: straight segments between random points (torn, not wavy)
    float pl(float u, float n, float ch) { float x = u * n, i = floor(x); return mix(h1(i + ch * 517.0), h1(i + 1.0 + ch * 517.0), x - i); }
    float jag(float y, float ch) { float u = y / 18.0 + uSeed; return 0.55 * pl(u, 24.0, ch) + 0.30 * pl(u, 90.0, ch + 0.31) + 0.15 * pl(u, 230.0, ch + 0.62); }

    // signed distance to slash k's torn outline in its own frame (q.x across, q.y along; m; < 0 inside)
    float tearD(vec2 q, vec4 S, float k, float grow, out float cx, out float hot) {
      float ch = k * 5.0, y = q.y / uHalf;
      cx = (jag(q.y, ch) - 0.5) * 0.16;
      hot = smoothstep(0.5, 0.66, jag(q.y, ch + 3.0));
      float env = pow(max(1.0 - y * y, 0.0), 0.58) * (1.0 + 0.3 * sin(y * 2.2 + uSeed * 37.0 + k * 2.0));
      float w = uWidth * S.y * grow * env;
      float l = clamp((jag(q.y, ch + 1.0) - 0.3) / 0.4, 0.0, 1.0), r = clamp((jag(q.y, ch + 2.0) - 0.3) / 0.4, 0.0, 1.0);
      float d = max(cx - w * (0.45 + 1.35 * l) - q.x, q.x - cx - w * (0.45 + 1.35 * r));
      d += max(abs(y) - 1.0, 0.0) * uHalf;
      // the rip runs along the diagonal (A from y=-1 up, B from y=+1 down) ...
      d = max(d, (k < 0.5 ? (y - S.x) : (S.x - y)) * uHalf);
      // ... and zips shut from both tips toward the middle
      d = max(d, (abs(y) - (1.0 - S.z)) * uHalf);
      return d;
    }
    vec2 frameOf(vec2 Q, float k) { float a = k < 0.5 ? -${a1} : ${a1}; vec2 al = vec2(cos(a), sin(a)); return vec2(dot(Q, vec2(-al.y, al.x)), dot(Q, al)); }
    vec2 toScreen(vec2 v, float k) { float a = k < 0.5 ? -${a1} : ${a1}; vec2 al = vec2(cos(a), sin(a)); return vec2(-al.y, al.x) * v.x + al * v.y; }

    // inside: the burning funnel narrowing with depth, else the throat (nebula + stars at their own depths)
    vec3 wound(vec2 q, vec2 sl, vec4 S, float k, float d0) {
      float zP = 0.0, dP = d0, cx, hb, seed = uSeed * 11.0 + k * 3.7, flare = uFx.y;
      for (int i = 1; i <= 10; i++) {
        float f = float(i) / 10.0, z = 1.6 * f * f;
        vec2 p = q + sl * z;
        float dd = tearD(p, S, k, mix(1.0, 0.6, 1.0 - exp(-z / 0.4)), cx, hb);
        if (dd > 0.0) {
          float zh = mix(zP, z, clamp(-dP / (dd - dP), 0.0, 1.0));
          p = q + sl * zh;
          float n1 = clamp((vnoise(vec2(p.y * 7.0 + seed * 13.0, zh * 4.0 - uTime * 0.7)) - 0.25) / 0.5, 0.0, 1.0);
          float n2 = clamp((vnoise(vec2(p.y * 23.0 + seed * 7.0, zh * 11.0 - uTime * 1.25)) - 0.25) / 0.5, 0.0, 1.0);
          float stk = clamp((jag(p.y, k * 5.0 + 4.0) - 0.3) / 0.4, 0.0, 1.0);
          float st = n1 * n1 * n1 * (0.25 + 2.2 * n2 * n2) * (0.5 + 0.8 * stk);
          return uRim * flare * (exp(-zh / 0.07) * (0.06 + 1.1 * st) + 0.004 * exp(-zh * 0.9)) + uHot * (flare * 0.25 * exp(-zh / 0.02));
        }
        zP = z; dP = dd;
      }
      vec3 sky = vec3(0.0);
      for (int j = 0; j < 3; j++) {
        float fj = float(j), D = 3.0 + 5.0 * fj;
        vec2 uv = (q + sl * D) * (fj < 0.5 ? 1.6 : fj < 1.5 ? 0.9 : 0.55) + seed + fj * 0.37 + vec2(0.0, uTime * 0.03);
        float n = vnoise(uv) * 0.65 + vnoise(uv * 2.1 + 3.1) * 0.35;
        float m = n * (0.3 + 1.2 * vnoise(uv * 4.3 + 7.7));
        vec3 c = j == 0 ? uRim * 0.09 : j == 1 ? vec3(0.05, 0.02, 0.16) : vec3(0.13, 0.015, 0.08);
        sky += c * (m * m * m) * 1.6;
      }
      for (int j = 0; j < 3; j++) {
        float fj = float(j), D = 4.0 * pow(2.2, fj);
        vec2 uv = (q / D + sl) * (40.0 + 30.0 * fj) + fj * 41.0 + seed * 3.0, ic = floor(uv), fr = uv - ic - 0.5;
        float h = hash21(ic + fj * 17.0);
        if (h < 0.72) continue;
        vec2 o = hash22(ic + 5.3) - 0.5, e = fr - o * 0.7;
        float g = fract(h * 61.0);
        sky += mix(vec3(0.72, 0.8, 1.0), vec3(1.0, 0.7, 0.62), fract(h * 23.0)) * ((0.6 + 14.0 * g * g * g * g) * exp(-dot(e, e) * (90.0 + 120.0 * fract(h * 7.0))));
      }
      return sky;
    }

    void main() {
      vec3 base = texture2D(tDiffuse, vUv).rgb;
      float fade = uFx.w;
      if (fade <= 0.0) { gl_FragColor = vec4(base, 1.0); return; }
      vec2 ndc = vUv * 2.0 - 1.0;
      float M = uTanH * DP_;                                   // metres per NDC unit (vertical)
      vec2 Qa = vec2(ndc.x * uAspect, ndc.y) * M;              // on the plane, from the view axis
      vec2 Q = Qa - uCenter;
      vec2 sl = Qa / DP_ * 0.3;                                // sideways slope per metre of depth (the wound reads as if further off, so the throat stays in view)
      float px = 2.0 * M / uRes.y;
      float shear = uFx.x, flare = uFx.y;

      vec2 qa = frameOf(Q, 0.0), qb = frameOf(Q, 1.0);
      float cxa, hota, cxb, hotb;
      float da = tearD(qa, uA, 0.0, 1.0, cxa, hota);
      float db = tearD(qb, uB, 1.0, 1.0, cxb, hotb);
      float d = min(da, db);
      float kk = da < db ? 0.0 : 1.0;
      vec2 q = kk < 0.5 ? qa : qb;
      float cx = kk < 0.5 ? cxa : cxb, hot = kk < 0.5 ? hota : hotb;
      float inside = smoothstep(px, -px, d), dO = max(d, 0.0), near = exp(-dO / 0.18);
      float seed = uSeed * 11.0;

      vec3 col = base;
      if (inside < 1.0 && dO < 1.4) {
        // pushed away from each spine and slid past itself, opposite ways on the two sides
        vec2 off = vec2(0.0);
        float fa = exp(-max(da, 0.0) / 0.4) * smoothstep(1.4, 0.7, max(da, 0.0)) * uA.y;
        float fb = exp(-max(db, 0.0) / 0.4) * smoothstep(1.4, 0.7, max(db, 0.0)) * uB.y;
        float sa = qa.x < cxa ? -1.0 : 1.0, sb = qb.x < cxb ? -1.0 : 1.0;
        off += toScreen(vec2(sa * 0.16, sa * 0.26 + 0.03 * sin(uTime * 1.6 + qa.y * 1.9)) * fa, 0.0);
        off += toScreen(vec2(sb * 0.16, sb * 0.26 + 0.03 * sin(uTime * 1.6 + qb.y * 1.9)) * fb, 1.0);
        off *= shear;
        // shattered like glass close in: each shard looks somewhere else
        float CELL = 0.24;
        vec2 g = Q / CELL + seed * 13.0, ig = floor(g), id = vec2(0.0), id2 = vec2(0.0);
        float F1 = 9.0, F2 = 9.0;
        for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
          vec2 c = ig + vec2(float(x), float(y)), h = hash22(c);
          float l = length(g - c - h);
          if (l < F1) { F2 = F1; id2 = id; F1 = l; id = h; } else if (l < F2) { F2 = l; id2 = h; }
        }
        off += (id - 0.5) * (0.3 * exp(-dO / 0.3) * shear);
        vec2 duv = -off / (2.0 * M) * vec2(1.0 / uAspect, 1.0);
        float ca = 0.02 + 0.08 * near;
        vec3 disp = vec3(texture2D(tDiffuse, clamp(vUv + duv * (1.0 + ca), 0.001, 0.999)).r,
                         texture2D(tDiffuse, clamp(vUv + duv, 0.001, 0.999)).g,
                         texture2D(tDiffuse, clamp(vUv + duv * (1.0 - ca), 0.001, 0.999)).b);
        disp *= 1.0 - min(0.75 * exp(-dO / 0.35) * shear, 0.8);
        // the broken shard edges catch the fire (some cell pairs only; never thinner than two pixels)
        float border = (F2 - F1) * CELL;
        float pair = fract((id.x + id2.x) * 13.17 + id.y * id2.y * 71.3);
        float crack = (1.0 - smoothstep(0.0, max(0.012, 2.0 * px), border)) * exp(-dO / 0.15) * step(0.4, pair);
        disp += uRim * (crack * (0.15 + 0.9 * hot * hot) * flare * min(shear * 2.0, 1.0) * 0.9);
        col = disp;
      }
      if (inside > 0.0) {
        vec2 slk = frameOf(sl, kk);
        col = mix(col, wound(q, slk, kk < 0.5 ? uA : uB, kk, min(d, -1e-3)), inside);
      }

      // thin dark tendrils whipping out of the seams
      for (int i = 0; i < ${c1}; i++) {
        vec4 T = uTen[i], K = uTenK[i];
        float L = T.w * K.y;
        if (L < 0.02) continue;
        vec2 dir = vec2(cos(T.z), sin(T.z)), rel = Q - T.xy;
        float s = dot(rel, dir);
        if (s < 0.0 || s > L) continue;
        float sn = s / max(T.w, 0.01);
        float c = K.z * sn * sn * sin(s * 7.0 - uTime * 15.0 + K.x) + 0.04 * sn * sin(s * 19.0 - uTime * 23.0 + K.x * 2.0);
        float dist = abs(dot(rel, vec2(-dir.y, dir.x)) - c);
        float w = max(0.022 * (1.0 - s / L), px * 0.7);
        float body = smoothstep(w, w * 0.4, dist);
        float band = smoothstep(w * 2.2, w, dist) * (1.0 - body * 0.6);
        col = mix(col, vec3(0.025, 0.005, 0.05), body * 0.92);
        col += uEdge * band * (0.25 + 0.9 * sn) * (0.6 + 0.4 * sin(uTime * 31.0 + s * 9.0 + K.x)) * flare * 0.6;
      }

      // the lip: a pixel-thin white-hot line, a violet burn round it, a faint broad glow; flaring in hot patches
      float ad = abs(d), rw = max(0.004, 0.9 * px);
      float fl = clamp((jag(q.y, kk * 5.0 + 4.0) - 0.3) / 0.4, 0.0, 1.0);
      float cr = hot * (0.15 + 2.0 * vnoise(vec2(q.y * 9.0 + seed, uTime * 4.5 + fl * 0.6)));
      float lipOn = 1.0 - smoothstep(0.85, 1.0, kk < 0.5 ? uA.z : uB.z);   // gone once sealed
      col += (uHot * (exp(-ad / rw) * (0.55 + 1.6 * cr) + exp(-ad / (rw * 2.5)) * 0.15) + uRim * (exp(-ad / (rw * 4.0)) * (0.25 + 0.6 * cr) + exp(-ad / 0.035) * (0.12 + 0.2 * cr)) + uEdge * exp(-ad / 0.15) * 0.1 * step(0.0, d)) * flare * lipOn;

      // the scar: once sealed, a thin burning line along each seam that cools fast
      if (uFx.z > 0.0) {
        for (int k = 0; k < 2; k++) {
          float fk = float(k);
          vec2 qs = k == 0 ? qa : qb;
          float cxs = (jag(qs.y, fk * 5.0) - 0.5) * 0.16;
          float ys = abs(qs.y) / uHalf;
          float on = smoothstep(0.92, 0.7, ys);
          float sd = abs(qs.x - cxs);
          col += (uHot * exp(-sd / max(0.003, 0.8 * px)) * 1.4 + uRim * exp(-sd / 0.03) * 0.35) * on * uFx.z;
        }
      }
      gl_FragColor = vec4(mix(base, col, fade), 1.0);
    }`.replaceAll(`DP_`,i1.toFixed(2))},p1=e=>(e=Math.min(1,Math.max(0,e)),1-(1-e)*(1-e)*(1-e)),m1=e=>Math.min(1,Math.max(0,e)),h1=class{constructor(e,t,n){this.pass=new Ld(f1),this.pass.enabled=!1,e.insertPass(this.pass,n),this.U=this.pass.uniforms,this.particles=t,this.t=-1,this.anchor=new z,this.needCentre=!1,this.rate={spark:0,mote:0,zip:0},this.sealed=!1,this.ten=[],this._v=new z,this._v2=new z,this._r=new z,this._u=new z,this._f=new z}get active(){return this.t>=0}start(e){this.t=0,this.sealed=!1,this.anchor.copy(e),this.needCentre=!0,this.U.uSeed.value=Math.random(),this.pass.enabled=!0,this.ten=[];for(let e=0;e<4;e++){let t=e>>1;this.ten.push({k:t,y:(e&1?1:-1)*(.35+Math.random()*.3),side:Math.random()<.5?-1:1,t0:.14+e*.09+Math.random()*.06,period:.5+Math.random()*.25,len:.9+Math.random()*.6,amp:.12+Math.random()*.1,ph:Math.random()*6.28,turn:(Math.random()-.5)*.7})}}stop(){this.t=-1,this.pass.enabled=!1,this.U.uFx.value.w=0}planeToWorld(e,t,n,r){let i=n.matrixWorld.elements;return this._r.set(i[0],i[1],i[2]),this._u.set(i[4],i[5],i[6]),this._f.set(-i[8],-i[9],-i[10]),r.copy(n.position).addScaledVector(this._f,i1).addScaledVector(this._r,e).addScaledVector(this._u,t)}slashPoint(e,t,n){let r=e===0?-.36:a1,i=Math.cos(r),a=Math.sin(r),o=this.U.uCenter.value;return[o.x-a*t+i*n,o.y+i*t+a*n]}update(e,t,n,r){if(this.t<0)return;this.t+=e;let i=this.U,a=this.t;if(a>s1){this.stop();return}let o=Math.tan(qt.degToRad(t.fov)/2);i.uAspect.value=n,i.uTanH.value=o,i.uRes.value.set(r*n,r);let s=n*o*i1,c=o*i1;if(this.needCentre){this.needCentre=!1;let e=this._v.copy(this.anchor).project(t),n=isFinite(e.x)&&e.z<1?Math.max(-.3,Math.min(.3,e.x)):0,r=isFinite(e.y)&&e.z<1?Math.max(-.2,Math.min(.25,e.y)):0;i.uCenter.value.set(n*s,r*c)}i.uHalf.value=Math.min(s*.9/Math.cos(a1),c*2.6),i.uWidth.value=c*.14,i.uTime.value+=e;let l=m1((a-o1.zip0)/o1.zip),u=(e,t)=>{let n=p1((a-e)/o1.rip),r=(.05+.95*p1((a-e-o1.rip)/o1.open))*(1+.04*Math.sin(a*7.3+e*9)*Math.sin(a*4.1));return r*=(1-l)*(1-l),{front:t*(-1+2*n),open:a<e?0:r,zip:l}},d=u(0,1),f=u(o1.rip2Delay,-1);i.uA.value.set(d.front,d.open,d.zip,0),i.uB.value.set(f.front,f.open,f.zip,0);let p=p1(a/.35);l>0&&(p=p*(1-l*l)+.6*Math.sin(Math.PI*l));let m=1.6+(1-1.6)*p1((a-.15)/.4);m*=1+1.5*l*l;let h=a>o1.zip0+o1.zip?Math.exp(-(a-o1.zip0-o1.zip)/.1)*.8:0,g=1-m1((a-(s1-.1))/.1);i.uFx.value.set(p,m,h,g);for(let e=0;e<this.ten.length;e++){let t=this.ten[e],n=t.k===0?d:f,r=a-t.t0,o=0;if(r>0){let e=r%t.period/t.period;o=e<.2?p1(e/.2):e<.7?1:1-(e-.7)/.3*(e-.7)/.3*(3-2*(e-.7)/.3),Math.floor(r/t.period)!==t.cyc&&(t.cyc=Math.floor(r/t.period),t.turn=(Math.random()-.5)*.9)}o*=Math.min(1,n.open*1.5)*(1-l);let s=(t.k===0?-.36:a1)+Math.PI/2*t.side+t.turn,[u,p]=this.slashPoint(t.k,0,t.y*i.uHalf.value);i.uTen.value[e].set(u-i.uCenter.value.x,p-i.uCenter.value.y,s,t.len*c/1.4),i.uTenK.value[e].set(t.ph,o,t.amp,0)}let _=this.particles,v=i.uHalf.value,y=i.uWidth.value,b=this._v,x=this._v2,S=(d.open+f.open)/2,C=(t,n)=>{this.rate[t]+=n*e;let r=Math.floor(this.rate[t]);return this.rate[t]-=r,r},w=(e,t,n)=>{let r=Math.max(0,1-n*n)**.58;return this.slashPoint(e,t*y*(e===0?d:f).open*r*1.2,n*v)};for(let e=0,n=C(`spark`,140*S*(1-l));e<n;e++){let e=Math.random()<.5?0:1,n=Math.random()<.5?-1:1,[r,i]=w(e,n,(Math.random()*2-1)*.85);this.planeToWorld(r,i,t,b);let a=(e===0?-.36:a1)+Math.PI/2*n+(Math.random()-.5)*1.2,o=1.5+Math.random()*3;this.planeToWorld(r+Math.cos(a)*o,i+Math.sin(a)*o,t,x).sub(this.planeToWorld(r,i,t,this._f.clone())),_.emit(b,x,(Math.random()<.5?d1:u1).clone().multiplyScalar(.35),.03+Math.random()*.03,.25+Math.random()*.3,2,1.2)}for(let e=0,n=C(`mote`,60*S*(1-l));e<n;e++){let e=Math.random()*Math.PI*2,n=c*(.6+Math.random()*.6),r=i.uCenter.value,a=r.x+Math.cos(e)*n*1.6,o=r.y+Math.sin(e)*n;this.planeToWorld(a,o,t,b);let s=this.planeToWorld(r.x,r.y,t,this._f.clone());x.copy(s).sub(b).multiplyScalar(1.4),_.emit(b,x,l1.clone().multiplyScalar(.9),.04+Math.random()*.04,.4+Math.random()*.3,0,.5)}if(l>0&&l<1)for(let e=0,n=C(`zip`,360);e<n;e++){let n=e&1,r=Math.random()<.5?-1:1,[i,a]=this.slashPoint(n,0,r*(1-l)*v);this.planeToWorld(i,a,t,b),x.set((Math.random()-.5)*6,1+Math.random()*4,(Math.random()-.5)*6),_.emit(b,x,d1.clone().multiplyScalar(.45),.04+Math.random()*.03,.3+Math.random()*.3,18,.8)}if(!this.sealed&&l>=1){this.sealed=!0;for(let e=0;e<220;e++){let n=e&1,[r,i]=this.slashPoint(n,0,(Math.random()-.5)*v);this.planeToWorld(r,i,t,b),x.set((Math.random()-.5)*7,2+Math.random()*6,(Math.random()-.5)*7),_.emit(b,x,(Math.random()<.6?d1:u1).clone().multiplyScalar(.45),.035+Math.random()*.03,.4+Math.random()*.4,16,.9)}}}},g1=`./assets/audio/`,_1={jump:[`sfx-jump.wav`,.95],slash:[`sfx-slash.wav`,1],targetHit:[`sfx-target-hit.wav`,1],perfect:[`sfx-perfect.wav`,.95],great:[`sfx-great.wav`,.85],good:[`sfx-good.wav`,.7],nitro:[`sfx-nitro.wav`,.9],pad:[`sfx-speed-pad.wav`,1],warning:[`sfx-warning.wav`,1],ui:[`sfx-ui-button.wav`,1],countdown:[`sfx-countdown.wav`,.95],go:[`sfx-go.wav`,1],stumble:[`sfx-stumble.wav`,.6],victory:[`sfx-victory.wav`,.85],tally:[`sfx-tally-tick.wav`,.55]},v1={race:[`bgm-race.mp3`,.34],calm:[`bgm-calm.mp3`,.28]},y1=.4,b1=`nr.mute`,q=new class{constructor(){this.muted=localStorage.getItem(b1)===`1`,this.want=null,this.paused=!1,this.buffers={},this.live={},this.log=[],this.listeners=[],this.pending=[];let e=window.AudioContext||window.webkitAudioContext;if(this.ctx=e?new e:null,!this.ctx)return;let t=this.ctx;this.master=t.createGain(),this.master.gain.value=+!this.muted,this.master.connect(t.destination),this.sfxBus=t.createGain(),this.sfxBus.connect(this.master),this.musicBus=t.createGain(),this.musicBus.connect(this.master),this.duckBus=t.createGain(),this.duckBus.connect(this.musicBus),t.addEventListener(`statechange`,()=>{t.state===`running`&&this.flushPending()}),this.tracks={};for(let[e,[n,r]]of Object.entries(v1)){let i=new Audio;i.src=g1+n,i.loop=!0,i.preload=`auto`,i.setAttribute(`playsinline`,``);let a=t.createGain();a.gain.value=0,t.createMediaElementSource(i).connect(a),a.connect(this.duckBus),i.addEventListener(`error`,()=>console.warn(`audio: could not load`,n)),this.tracks[e]={el:i,gain:a,vol:r}}let n=()=>this.unlock();for(let e of[`pointerdown`,`touchend`,`keydown`,`click`])window.addEventListener(e,n,{capture:!0,passive:!0});document.addEventListener(`visibilitychange`,()=>this.onVisibility())}async load(){this.ctx&&await Promise.all(Object.entries(_1).map(async([e,[t]])=>{try{let n=await(await fetch(g1+t)).arrayBuffer();this.buffers[e]=await new Promise((e,t)=>this.ctx.decodeAudioData(n,e,t))}catch(e){console.warn(`audio: could not load`,t,e&&e.message)}}))}unlock(){this.ctx&&(this.ctx.state!==`running`&&!document.hidden&&this.ctx.resume().then(()=>this.flushPending()).catch(()=>{}),this.ensurePlaying())}ensurePlaying(){if(this.paused||document.hidden||!this.want)return;let e=this.tracks[this.want];e&&e.el.paused&&e.el.play().catch(()=>{})}note(e,t,n,r){this.log.push({t:+(performance.now()/1e3).toFixed(3),kind:e,name:t,live:n,...r!==void 0&&r!==1?{rate:+r.toFixed(3)}:{}}),this.log.length>500&&this.log.shift()}play(e,{vol:t=1,rate:n=1,delay:r=0}={}){if(!this.ctx)return;let i=this.buffers[e],a=!!i&&!this.muted&&this.ctx.state===`running`;if(this.note(`sfx`,e,a,n),!a)i&&!this.muted&&this.ctx.state===`suspended`&&!document.hidden&&this.pending.push({name:e,vol:t,rate:n,at:performance.now(),entry:this.log[this.log.length-1]});else return this.start(e,i,t,n,r)}start(e,t,n,r,i){let a=this.ctx.createBufferSource();a.buffer=t,a.playbackRate.value=r;let o=this.ctx.createGain();o.gain.value=_1[e][1]*n,a.connect(o),o.connect(this.sfxBus),a.start(this.ctx.currentTime+i);let s=this.live[e]||(this.live[e]=new Set);return s.add(a),a.onended=()=>s.delete(a),a}flushPending(){let e=performance.now(),t=this.pending;this.pending=[];for(let n of t)this.muted||e-n.at>y1*1e3||(this.start(n.name,this.buffers[n.name],n.vol,n.rate,0),n.entry&&(n.entry.live=!0,n.entry.late=+((e-n.at)/1e3).toFixed(3)))}duck(e,t=.15){if(!this.ctx)return;let n=this.duckBus.gain,r=this.ctx.currentTime;n.cancelScheduledValues(r),n.setValueAtTime(n.value,r),n.linearRampToValueAtTime(e,r+Math.max(.001,t)),this.note(`duck`,String(e))}stop(e){this.note(`stop`,e);let t=this.live[e];if(t){for(let e of t)try{e.stop()}catch{}t.clear()}}music(e,{fade:t=.8,restart:n=!1,delay:r=0}={}){if(!this.ctx||e===this.want&&!n)return;this.note(`music`,e||`off`),this.want=e;let i=this.ctx.currentTime;for(let[a,o]of Object.entries(this.tracks)){let s=o.gain.gain,c=s.value;if(s.cancelScheduledValues(i),s.setValueAtTime(c,i),a===e){if(n){s.setValueAtTime(0,i);try{o.el.currentTime=0}catch{}}s.setValueAtTime(n?0:c,i+r),s.linearRampToValueAtTime(o.vol,i+r+t),clearTimeout(o.stopTimer),!this.paused&&!document.hidden&&o.el.play().catch(()=>{})}else s.linearRampToValueAtTime(0,i+t),clearTimeout(o.stopTimer),o.stopTimer=setTimeout(()=>{this.want!==a&&o.el.pause()},(t+.1)*1e3)}}prime(e){let t=this.tracks[e];this.ctx&&t&&this.want!==e&&t.el.paused&&!this.paused&&!document.hidden&&t.el.play().catch(()=>{})}unprime(e){let t=this.tracks[e];t&&this.want!==e&&t.el.pause()}setPaused(e){this.paused=e;let t=this.want&&this.tracks[this.want];t&&(e?t.el.pause():t.el.play().catch(()=>{}))}onVisibility(){if(this.ctx){if(document.hidden){for(let e of Object.values(this.tracks))e.el.pause();this.ctx.suspend().catch(()=>{})}else this.ctx.resume().catch(()=>{}),this.ensurePlaying()}}setMuted(e){if(this.muted=e,localStorage.setItem(b1,e?`1`:`0`),this.note(`mute`,e?`on`:`off`),this.ctx){let t=this.master.gain,n=this.ctx.currentTime;t.cancelScheduledValues(n),t.setValueAtTime(t.value,n),t.linearRampToValueAtTime(+!e,n+.08)}for(let t of this.listeners)t(e)}toggleMute(){this.setMuted(!this.muted)}onMute(e){this.listeners.push(e),e(this.muted)}status(){let e={};for(let[t,n]of Object.entries(this.tracks||{}))e[t]={paused:n.el.paused,time:+n.el.currentTime.toFixed(2),gain:+n.gain.gain.value.toFixed(3),ready:n.el.readyState,err:n.el.error&&n.el.error.code};return{ctx:this.ctx&&this.ctx.state,muted:this.muted,master:this.master&&+this.master.gain.value.toFixed(3),duck:this.duckBus&&+this.duckBus.gain.value.toFixed(3),want:this.want,sfxLoaded:Object.keys(this.buffers).length,tracks:e}}},x1=(e,t)=>Qf.find(n=>n.kind===e&&n.s0===t),S1=e=>tp.findIndex(t=>t.s===e&&!t.group),C1=e=>ep.find(t=>t.s===e),w1=[{id:`steer`,title:`STEER`,spawn:{s:30,u:0},pause:`spawn`,move:`lanes`,lanes:[-4.2,4.2],say:[`Drag on the LEFT side of the screen to steer.`,`Steer into the glowing LEFT lane.`],sayNext:[`Good. Now steer into the glowing RIGHT lane.`],prompt:`stick`},{id:`jump`,title:`JUMP`,spawn:{s:248,u:0},pause:{s:285},move:`jump`,then:`passBox`,prop:null,say:[`A low barrier blocks the track.`,`Tap JUMP to leap over it.`],prompt:`jump`},{id:`obstacle`,title:`OBSTACLES`,spawn:{s:834,u:-4.2},pause:{s:866},move:`continue`,then:`bump`,prop:null,say:[`A wall is coming and you can’t dodge it this time.`,`Tap anywhere to see what a hit does.`],prompt:`continue`,button:`RUN`,after:[`Ouch — a hit knocks you back and slows you right down.`,`Steer round walls and JUMP low barriers to keep your speed.`],afterButton:`GOT IT`},{id:`attack`,title:`ATTACK`,spawn:{s:493,u:0},pause:{ring:!0,within:40},move:`attack`,then:`dashEnd`,prop:null,say:[`Tap ATTACK as the ring closes on the target: you dash in and strike.`,`Closest to the close scores PERFECT, then GREAT, then GOOD.`],prompt:`attack`},{id:`pad`,title:`SPEED PAD`,spawn:{s:630,u:0},pause:{s:664},move:`lane`,lane:void 0,then:`pad`,prop:null,say:[`Speed pad ahead.`,`Steer onto it — running over a pad gives a speed boost.`],prompt:`stick-right`},{id:`nitro`,title:`NITRO`,spawn:{s:72,u:0},pause:{s:100},move:`nitro`,then:`nitro`,fillNitro:!0,say:[`Your nitro bar is full. Tap NITRO for a big burst of speed.`,`Hitting targets charges the bar; nitro needs a full bar.`],prompt:`nitro`},{id:`cliff`,title:`CLIFF`,spawn:{s:985,u:0},pause:{ring:!0,within:40},move:`attack`,then:`dashEnd`,prop:null,say:[`A cliff! Tap ATTACK on the edge target to dash across the gap.`,`Miss it and you only leap across — slower, but you never fall.`],prompt:`attack`}],T1=e=>w1.find(t=>t.id===e);function E1(){T1(`jump`).prop={box:x1(`barrier`,290)},T1(`obstacle`).prop={box:x1(`block`,874)},T1(`attack`).prop={target:S1(593)},T1(`pad`).prop={pad:C1(675)},T1(`pad`).lane=C1(675)?.u,T1(`cliff`).prop={target:S1(1053),gap:Zf[0]}}E1();var D1={title:`FULL RUN`,say:[`That’s every move.`,`Now run the whole Glitch City track — go!`]},O1=.9,k1=1e-6,A1=class{constructor(e,t=w1){this.race=e,this.steps=t,this.events=[],this.i=-1,this.phase=`idle`}get step(){return this.steps[this.i]}get paused(){return this.phase===`pause`||this.phase===`after`}get count(){return this.steps.length}emit(e,t={}){this.events.push({type:e,...t})}begin(){this.goto(0)}goto(e){if(this.i=e,e>=this.steps.length){this.phase=`finale`,this.emit(`finale`,{say:D1.say});return}let t=this.step,n=this.race;n.reset(),n.start();let r=t.prop&&t.prop.target!==void 0?t.prop.target:-1;for(let e of n.targets)e.id!==r&&(e.state=`gone`);for(let e of np)n.commsShown.add(e);for(let e of rp)n.alertsShown.add(e);let i=n.p;i.s=t.spawn.s,i.u=t.spawn.u;let a=Np(i.s,i.u,0);i.h=isFinite(a)?a:0,i.grounded=!0,t.fillNitro&&(i.nitro=1),n.events.length=0,this.lane=0,this.moved=!1,this.t=0,this.sawBump=!1,this.sawPad=!1,this.sawNitro=!1,this.emit(`step`,{index:e,step:t}),t.pause===`spawn`?this.enterPause():this.phase=`approach`}enterPause(){this.phase=`pause`;let e=this.step;this.emit(`pause`,{index:this.i,step:e,say:e.say,prompt:e.prompt,button:e.button,lane:this.laneGoal()})}laneGoal(){let e=this.step;return e?e.move===`lanes`?e.lanes[this.lane]:e.move===`lane`?e.lane:null:null}action(e){if(this.phase===`after`)return e===`continue`&&(this.clear(),!0);if(this.phase!==`pause`)return!1;let t=this.step,n=this.race;if(e!==t.move)return this.emit(`wrong`,{kind:e}),!1;if(e===`jump`&&!n.jump())return!1;if(e===`attack`){let e=n.attack();if(e!==`perfect`&&e!==`great`&&e!==`good`)return!1;this.quality=e}return e===`nitro`&&!n.useNitro()?!1:(this.moved=!0,this.phase=`run`,this.t=0,this.emit(`move`,{kind:e}),!0)}timeToPause(){let e=this.step,t=this.race,n=t.p,r=e.pause;if(n.mode!==`run`)return 1/0;let i=t.forwardSpeed();if(r.s!==void 0)return Math.max(0,(r.s-n.s)/i);if(r.ring){let a=t.targets[e.prop.target];if(t.ringTarget!==a)return 1/0;let o=a.period,s=t.time-t.ringT0;for(let e=Math.max(1,Math.ceil(s/o-1e-9));e<40;e++){let s=t.ringT0+e*o;if(a.s-(n.s+i*(s-t.time))<=r.within)return Math.max(0,s-t.time)}}return 1/0}update(e,t){let n=this.race,r=this.step;if(r){if(this.phase===`pause`){let i=this.laneGoal();i!==null&&(n.steerInPlace(e,t?t.steer:0),Math.abs(n.p.u-i)<=.6&&(r.move===`lanes`&&this.lane<r.lanes.length-1?(this.lane++,this.emit(`pause`,{index:this.i,step:r,say:r.sayNext,prompt:`stick`,lane:this.laneGoal(),next:!0})):r.move===`lanes`?(this.moved=!0,this.clear()):(this.moved=!0,this.phase=`run`,this.t=0,this.emit(`move`,{kind:`lane`}))))}else if(this.phase!==`after`){if(this.phase===`approach`){let t=e;for(;t>k1&&this.phase===`approach`;){let e=this.timeToPause(),r=Math.min(t,e);if(r>k1&&n.update(r,{steer:0}),t-=r,e-r<=k1&&this.enterPause(),r<=k1&&e>k1)break}}else if(this.phase===`run`){this.t+=e,n.update(e,{steer:0});for(let e of n.events)e.type===`bump`&&(this.sawBump=!0),e.type===`pad`&&(this.sawPad=!0),e.type===`nitro`&&(this.sawNitro=!0);let t=n.p,i=!1;switch(r.then){case`passBox`:i=t.s>r.prop.box.s1+1&&t.grounded&&t.mode===`run`;break;case`bump`:this.sawBump&&t.stumbleT<=0&&(this.phase=`after`,this.emit(`pause`,{index:this.i,step:r,say:r.after,prompt:`continue`,button:r.afterButton,after:!0}));break;case`dashEnd`:{let e=r.prop.gap;i=t.mode===`run`&&!t.dash&&(!e||t.s>e.s1)&&n.targets[r.prop.target].state===`hit`;break}case`pad`:i=this.sawPad&&t.padT<=0;break;case`nitro`:i=this.sawNitro&&t.nitroT<=0}i&&this.clear()}else this.phase===`clear`&&(this.t+=e,(n.p.mode!==`run`||this.keepRunning)&&n.update(e,{steer:0}),this.t>=O1&&this.goto(this.i+1))}}}clear(){this.phase=`clear`,this.t=0,this.keepRunning=this.step.move!==`lanes`&&this.step.then!==`bump`,this.emit(`clear`,{index:this.i,step:this.step})}},j1={points:{perfect:1e3,great:500,good:200,miss:0},chainMult:2,parTime:150,timePerSec:100,speedRanks:[[114,`S`],[122,`A`],[135,`B`]],pointRanks:[[27e3,`S`],[22e3,`A`],[15e3,`B`]]};function M1(e){return Math.max(0,Math.floor((j1.parTime-e)*j1.timePerSec))}var N1=e=>(j1.speedRanks.find(([t])=>e<t)||[0,`C`])[1],P1=e=>(j1.pointRanks.find(([t])=>e>=t)||[0,`C`])[1],F1={distRanks:[[15e3,`S`],[8e3,`A`],[4e3,`B`]],pointRanks:[[3e5,`S`],[15e4,`A`],[6e4,`B`]]},I1=e=>(F1.distRanks.find(([t])=>e>=t)||[0,`C`])[1],L1=e=>(F1.pointRanks.find(([t])=>e>=t)||[0,`C`])[1];function R1(e){let t=j1.points;if(e.endless){let n=[`perfect`,`great`,`good`,`miss`].map(n=>({key:n,count:e[n],points:e[n]*t[n]})),r=e.chain.filter(e=>e!==`miss`);return n.push({key:`chain`,count:r.length,points:r.reduce((e,n)=>e+t[n]*(j1.chainMult-1),0)}),n.push({key:`bonus`,count:e.chains.filter(e=>e.clear).length,points:e.bonus}),{lines:n,total:n.reduce((e,t)=>e+t.points,0),endless:!0}}let n=[`perfect`,`great`,`good`,`miss`].map(n=>({key:n,count:e[n],points:e[n]*t[n]})),r=e.chain.filter(e=>e!==`miss`);return n.push({key:`chain`,count:r.length,points:r.reduce((e,n)=>e+t[n]*(j1.chainMult-1),0)}),n.push({key:`time`,count:null,points:M1(e.time)}),{lines:n,total:n.reduce((e,t)=>e+t.points,0)}}var z1=e=>Math.round(e).toLocaleString(`en-US`),B1=2.6;function V1(e){return .5-.5*Math.cos(2*Math.PI*e/24)}var H1=e=>e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055;function U1(e,t,n){let r=e+.3963377774*t+.2158037573*n,i=e-.1055613458*t-.0638541728*n,a=e-.0894841775*t-1.291485548*n,o=r**3,s=i**3,c=a**3;return[4.0767416621*o-3.3077115913*s+.2309699292*c,-1.2684380046*o+2.6097574011*s-.3413193965*c,-.0041960863*o-.7034186147*s+1.707614701*c]}function W1(e,t,n){let r=n*Math.PI/180,i=Math.cos(r),a=Math.sin(r),o=t=>U1(e,t*i,t*a).every(e=>e>=0&&e<=1),s=t;if(!o(t)){let e=0,n=t;for(let t=0;t<30;t++){let t=(e+n)/2;o(t)?e=t:n=t}s=e}return U1(e,s*i,s*a).map(e=>H1(Math.min(1,Math.max(0,e))))}function G1(e){let t=V1(e),n=312+-116*t;return{k:t,hue:n,main:W1(.74,.17,n),hi:W1(.9,.07,n),deep:W1(.36,.11,n)}}var K1=e=>e.map(e=>Math.round(e*255)).join(`, `);function q1(e,t,n){let r=e.style;r.setProperty(`--acc-rgb`,K1(t.main)),r.setProperty(`--acc-hi-rgb`,K1(t.hi)),r.setProperty(`--acc-deep-rgb`,K1(t.deep)),r.setProperty(`--glow`,(.62+.28*Math.sin(2*Math.PI*n/B1)).toFixed(3))}function J1(e){return`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(e.trim())}J1(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 720">
  <defs>
    <radialGradient id="dAura" cx="48%" cy="38%" r="48%">
      <stop offset="0%" stop-color="#ff5a2e" stop-opacity="0.48"/>
      <stop offset="55%" stop-color="#ff244c" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#ff244c" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="dBody" x1="0.15" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#3a1628" stop-opacity="0.96"/>
      <stop offset="42%" stop-color="#220c1c" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#110612" stop-opacity="0.9"/>
    </linearGradient>
    <linearGradient id="dCoat" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#4e1a28" stop-opacity="0.94"/>
      <stop offset="60%" stop-color="#260c18" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#160712" stop-opacity="0.82"/>
    </linearGradient>
    <linearGradient id="dRim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffd26a"/>
      <stop offset="45%" stop-color="#ff6a38"/>
      <stop offset="100%" stop-color="#ff2a55"/>
    </linearGradient>
    <pattern id="dScan" width="6" height="5" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="6" y2="0" stroke="#ffb84d" stroke-width="1" stroke-opacity="0.14"/>
    </pattern>
    <filter id="dGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="4" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <!-- Ground holo emitter + ambient aura -->
  <ellipse cx="222" cy="300" rx="178" ry="250" fill="url(#dAura)"/>
  <ellipse cx="222" cy="692" rx="134" ry="18" fill="#ff5a2e" fill-opacity="0.18" stroke="#ff7a3d" stroke-width="2"/>
  <ellipse cx="222" cy="692" rx="92" ry="10" fill="none" stroke="#ffd26a" stroke-width="1.4" stroke-dasharray="10 6" opacity="0.8"/>

  <!-- Targeting halo behind head -->
  <g opacity="0.72" stroke-linecap="round">
    <circle cx="214" cy="116" r="68" fill="none" stroke="#ff6a38" stroke-width="1.8" stroke-dasharray="18 8 6 8"/>
    <circle cx="214" cy="116" r="52" fill="none" stroke="#ffd26a" stroke-width="1.2" opacity="0.65"/>
    <path d="M214 38 v14 M214 180 v14 M136 116 h14 M278 116 h14" stroke="#ffd26a" stroke-width="2"/>
  </g>

  <!-- Sweeping asymmetrical duster coat tails (back layer) -->
  <path d="M174 282 L82 478 L118 492 L152 438 L128 576 L192 536 L222 414 L268 498 L302 470 L264 316 Z"
        fill="url(#dCoat)" stroke="url(#dRim)" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M174 282 L82 478 L118 492 L152 438 L128 576 L192 536 L222 414 L268 498 L302 470 L264 316 Z"
        fill="url(#dScan)"/>

  <!-- Back leg (braced left) & Front leg (stepped forward right, bent knee) -->
  <path d="M198 378 L148 524 L112 674 L164 686 L184 650 L194 536 L222 426 Z"
        fill="url(#dBody)" stroke="#ff6a38" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M226 376 L278 494 L270 676 L326 688 L334 654 L306 636 L316 490 L264 370 Z"
        fill="url(#dBody)" stroke="url(#dRim)" stroke-width="3" stroke-linejoin="round"/>
  <!-- Boot armor highlights -->
  <path d="M116 654 L168 666 L164 686 L112 674 Z M270 656 L332 666 L326 688 L270 676 Z"
        fill="#ff6a38" fill-opacity="0.28" stroke="#ffd26a" stroke-width="1.8"/>
  <path d="M266 494 L314 486 L306 520 L272 518 Z" fill="#ff6a38" fill-opacity="0.35" stroke="#ffd26a" stroke-width="1.6"/>

  <!-- Torso & high-collared gunslinger jacket (3/4 twisted stance) -->
  <path d="M192 166 L242 162 L278 194 L270 302 L264 382 L192 384 L176 306 L164 202 Z"
        fill="url(#dBody)" stroke="url(#dRim)" stroke-width="3" stroke-linejoin="round"/>
  <path d="M192 166 L242 162 L278 194 L270 302 L264 382 L192 384 L176 306 L164 202 Z"
        fill="url(#dScan)"/>
  <!-- High collar & glowing bandolier harness -->
  <path d="M174 176 L194 148 L244 146 L262 176 L236 206 L196 206 Z"
        fill="#2b0f1e" stroke="#ffd26a" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M178 196 L258 326 M192 192 L264 308 M182 332 L264 332"
        stroke="#ffd26a" stroke-width="3" stroke-linecap="round" opacity="0.92"/>
  <path d="M206 232 L238 232 L230 256 L212 256 Z" fill="#ff5a2e" filter="url(#dGlow)"/>

  <!-- Head + windswept anime hair + crimson targeting visor -->
  <path d="M180 102 C176 70 198 48 224 52 C248 56 260 76 254 108 L246 142 C236 156 218 162 202 154 L184 134 Z"
        fill="url(#dBody)" stroke="url(#dRim)" stroke-width="2.8" stroke-linejoin="round"/>
  <!-- Swept hair spikes -->
  <path d="M180 94 L160 76 L186 72 L174 52 L204 56 L220 38 L234 56 L260 54 L248 76 L266 86 L248 96"
        fill="#2d1020" stroke="#ff7a3d" stroke-width="2.2" stroke-linejoin="round"/>
  <!-- Visor & glowing reticle -->
  <path d="M190 98 L254 96 L250 118 L194 118 Z" fill="#ff2a3c" stroke="#ffd26a" stroke-width="1.6" filter="url(#dGlow)"/>
  <circle cx="234" cy="107" r="9" fill="none" stroke="#fff6d6" stroke-width="2.2"/>
  <path d="M234 94 v26 M221 107 h26" stroke="#fff6d6" stroke-width="1.6"/>

  <!-- RIGHT ARM extended forward aiming Pistol #1 -->
  <path d="M254 188 L314 218 L352 214 L350 242 L302 252 L248 228 Z"
        fill="url(#dBody)" stroke="url(#dRim)" stroke-width="2.8" stroke-linejoin="round"/>
  <!-- Cyber-Pistol #1 (aimed forward-right — unmistakable gun silhouette) -->
  <g transform="translate(344,192)">
    <!-- Slide & barrel -->
    <path d="M0 10 L82 4 L92 14 L88 26 L26 30 L18 40 L2 38 Z"
          fill="#1b0d1a" stroke="#ffd26a" stroke-width="2.6" stroke-linejoin="round"/>
    <!-- Grip & trigger guard -->
    <path d="M16 32 L4 64 L-12 62 L-2 30 Z" fill="#2a1122" stroke="#ff6a38" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M20 32 L34 32 L30 44 L16 44" fill="none" stroke="#ffd26a" stroke-width="2"/>
    <!-- Glowing cyan rail & muzzle core -->
    <line x1="12" y1="14" x2="84" y2="10" stroke="#38e8ff" stroke-width="3.2" filter="url(#dGlow)"/>
    <circle cx="96" cy="14" r="6" fill="#38e8ff" filter="url(#dGlow)"/>
    <path d="M98 14 L112 10 M98 14 L110 20" stroke="#fff6d6" stroke-width="2" stroke-linecap="round"/>
  </g>

  <!-- LEFT ARM bent across hip drawing Pistol #2 -->
  <path d="M174 198 L128 258 L148 312 L176 304 L162 262 L192 226 Z"
        fill="url(#dBody)" stroke="url(#dRim)" stroke-width="2.8" stroke-linejoin="round"/>
  <!-- Cyber-Pistol #2 (low quick-draw angled down-left) -->
  <g transform="translate(148,296) rotate(148)">
    <path d="M0 8 L78 4 L88 14 L84 26 L24 28 L16 38 L2 36 Z"
          fill="#1b0d1a" stroke="#ffd26a" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M14 30 L4 58 L-10 56 L-2 28 Z" fill="#2a1122" stroke="#ff6a38" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M18 30 L32 30 L28 42 L14 42" fill="none" stroke="#ffd26a" stroke-width="2"/>
    <line x1="10" y1="13" x2="80" y2="10" stroke="#38e8ff" stroke-width="3" filter="url(#dGlow)"/>
    <circle cx="92" cy="14" r="5" fill="#38e8ff" filter="url(#dGlow)"/>
  </g>
</svg>`),J1(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 720">
  <defs>
    <radialGradient id="tAura" cx="50%" cy="38%" r="48%">
      <stop offset="0%" stop-color="#38e8ff" stop-opacity="0.44"/>
      <stop offset="55%" stop-color="#ffd147" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#38e8ff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="tBody" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#143248" stop-opacity="0.96"/>
      <stop offset="50%" stop-color="#0d1e34" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#081222" stop-opacity="0.9"/>
    </linearGradient>
    <linearGradient id="tGaunt" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#224462" stop-opacity="0.98"/>
      <stop offset="100%" stop-color="#112238" stop-opacity="0.96"/>
    </linearGradient>
    <pattern id="tScan" width="6" height="5" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="6" y2="0" stroke="#38e8ff" stroke-width="1" stroke-opacity="0.14"/>
    </pattern>
    <filter id="tGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="4" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <ellipse cx="226" cy="300" rx="180" ry="250" fill="url(#tAura)"/>
  <ellipse cx="224" cy="692" rx="134" ry="18" fill="#38e8ff" fill-opacity="0.16" stroke="#38e8ff" stroke-width="2"/>
  <ellipse cx="224" cy="692" rx="88" ry="10" fill="none" stroke="#ffd147" stroke-width="1.4" stroke-dasharray="8 6" opacity="0.8"/>

  <!-- Utility backpack silhouette -->
  <path d="M242 184 L298 198 L292 316 L246 314 Z" fill="#0d2236" stroke="#38e8ff" stroke-width="2.4" stroke-linejoin="round"/>
  <line x1="286" y1="196" x2="306" y2="144" stroke="#ffd147" stroke-width="3" stroke-linecap="round"/>

  <!-- Wide braced legs + chunky cyber-boots -->
  <path d="M188 378 L142 524 L118 678 L178 688 L192 648 L198 532 L218 424 Z"
        fill="url(#tBody)" stroke="#38e8ff" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M224 378 L272 512 L286 678 L344 686 L340 644 L310 628 L314 504 L264 374 Z"
        fill="url(#tBody)" stroke="#38e8ff" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M120 648 L182 658 L178 688 L118 678 Z M284 646 L342 654 L344 686 L286 678 Z"
        fill="#ffd147" fill-opacity="0.24" stroke="#ffd147" stroke-width="2"/>

  <!-- Forward-leaning engineer jacket torso -->
  <path d="M174 186 L252 178 L274 218 L266 378 L178 380 L166 230 Z"
        fill="url(#tBody)" stroke="#38e8ff" stroke-width="3" stroke-linejoin="round"/>
  <path d="M174 186 L252 178 L274 218 L266 378 L178 380 L166 230 Z" fill="url(#tScan)"/>
  <!-- Jacket seams & glowing gold magnetic core -->
  <path d="M178 214 L216 254 L256 210 M180 342 L264 342" stroke="#ffd147" stroke-width="2.6" stroke-linecap="round"/>
  <circle cx="216" cy="256" r="14" fill="#ffd147" stroke="#ffffff" stroke-width="2" filter="url(#tGlow)"/>
  <circle cx="216" cy="256" r="22" fill="none" stroke="#38e8ff" stroke-width="1.8" stroke-dasharray="6 4"/>

  <!-- Head + spiky tech hair + iconic dual-lens goggles -->
  <path d="M180 106 C178 72 198 52 224 54 C250 56 264 78 258 112 L250 148 C236 162 212 166 196 156 L182 136 Z"
        fill="url(#tBody)" stroke="#38e8ff" stroke-width="2.8"/>
  <path d="M178 92 L162 72 L188 68 L184 46 L212 54 L232 40 L246 58 L270 58 L256 80 L272 94 L256 100"
        fill="#143248" stroke="#38e8ff" stroke-width="2.2" stroke-linejoin="round"/>
  <rect x="180" y="92" width="76" height="26" rx="10" fill="#091524" stroke="#ffd147" stroke-width="2.8"/>
  <circle cx="201" cy="105" r="9" fill="#38e8ff" filter="url(#tGlow)"/>
  <circle cx="235" cy="105" r="9" fill="#38e8ff" filter="url(#tGlow)"/>
  <circle cx="199" cy="103" r="3" fill="#ffffff"/>
  <circle cx="233" cy="103" r="3" fill="#ffffff"/>

  <!-- LEFT ARM raised forward projecting Magnetic Field + Oversized Mag-Gauntlet -->
  <path d="M176 202 L120 232 L106 262 L134 274 L178 242 Z"
        fill="url(#tBody)" stroke="#38e8ff" stroke-width="2.6" stroke-linejoin="round"/>
  <g transform="translate(52,216)">
    <path d="M10 18 L64 4 L80 56 L22 76 L0 54 Z"
          fill="url(#tGaunt)" stroke="#ffd147" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M16 32 L58 20 M22 48 L64 36" stroke="#38e8ff" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="24" cy="46" r="10" fill="#38e8ff" filter="url(#tGlow)"/>
  </g>
  <!-- Magnetic pull arcs + pulled gold coins -->
  <path d="M44 218 A48 48 0 0 0 46 312" fill="none" stroke="#38e8ff" stroke-width="3" stroke-linecap="round" filter="url(#tGlow)"/>
  <path d="M26 206 A68 68 0 0 0 28 326" fill="none" stroke="#ffd147" stroke-width="2.2" stroke-dasharray="10 6" stroke-linecap="round"/>
  <circle cx="22" cy="244" r="6" fill="#ffd147" stroke="#fff4b8" stroke-width="1.5"/>
  <circle cx="16" cy="284" r="5" fill="#ffd147" stroke="#fff4b8" stroke-width="1.5"/>

  <!-- RIGHT ARM braced low with second Mag-Gauntlet -->
  <path d="M262 204 L308 268 L292 316 L266 306 L276 272 L254 236 Z"
        fill="url(#tBody)" stroke="#38e8ff" stroke-width="2.6" stroke-linejoin="round"/>
  <g transform="translate(274,292)">
    <path d="M6 6 L56 16 L46 74 L-6 62 Z"
          fill="url(#tGaunt)" stroke="#ffd147" stroke-width="3" stroke-linejoin="round"/>
    <line x1="8" y1="26" x2="46" y2="34" stroke="#38e8ff" stroke-width="3"/>
    <line x1="4" y1="44" x2="42" y2="52" stroke="#38e8ff" stroke-width="3"/>
  </g>

  <!-- HOVERING SHOULDER DRONE positioned prominently forward-upper-right -->
  <g transform="translate(356,144)">
    <!-- Tether beam to Tinker's shoulder -->
    <line x1="-30" y1="22" x2="-92" y2="66" stroke="#38e8ff" stroke-width="2.2" stroke-dasharray="6 4" opacity="0.85"/>
    <!-- Thruster rings -->
    <path d="M-38 -16 L-56 -8 L-42 6 M38 -16 L56 -8 L42 6" fill="#102a42" stroke="#38e8ff" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Hex chassis -->
    <polygon points="0,-34 34,-16 34,18 0,36 -34,18 -34,-16" fill="#102840" stroke="#38e8ff" stroke-width="3.2"/>
    <polygon points="0,-24 24,-10 24,12 0,24 -24,12 -24,-10" fill="#173a58" stroke="#ffd147" stroke-width="1.6"/>
    <!-- Glowing optic core -->
    <circle cx="0" cy="2" r="13" fill="#ffd147" stroke="#ffffff" stroke-width="2.4" filter="url(#tGlow)"/>
    <circle cx="0" cy="2" r="5" fill="#ffffff"/>
    <!-- Downward thruster jets -->
    <path d="M-18 32 L-24 56 M18 32 L24 56" stroke="#38e8ff" stroke-width="3" stroke-linecap="round" filter="url(#tGlow)"/>
  </g>
</svg>`),J1(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 720">
  <defs>
    <radialGradient id="bAura" cx="52%" cy="40%" r="48%">
      <stop offset="0%" stop-color="#38e8ff" stop-opacity="0.5"/>
      <stop offset="55%" stop-color="#1470ff" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#1470ff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bBody" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#143a66" stop-opacity="0.97"/>
      <stop offset="48%" stop-color="#0d2244" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#071228" stop-opacity="0.92"/>
    </linearGradient>
    <pattern id="bScan" width="6" height="5" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="6" y2="0" stroke="#7ef5ff" stroke-width="1" stroke-opacity="0.16"/>
    </pattern>
    <filter id="bGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="4" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <ellipse cx="236" cy="310" rx="185" ry="250" fill="url(#bAura)"/>
  <ellipse cx="228" cy="692" rx="142" ry="18" fill="#38e8ff" fill-opacity="0.2" stroke="#7ef5ff" stroke-width="2"/>

  <!-- High-velocity kinetic slipstream streaks -->
  <g stroke-linecap="round" filter="url(#bGlow)">
    <path d="M22 162 L162 146 M12 232 L144 218 M30 338 L142 326 M18 524 L152 508" stroke="#38e8ff" stroke-width="3.2" opacity="0.85"/>
    <path d="M44 196 L124 188 M38 446 L132 436 M328 242 L438 228" stroke="#ffffff" stroke-width="2" opacity="0.7"/>
  </g>

  <!-- Back leg extended hard behind in sprint drive -->
  <path d="M204 374 L134 504 L68 654 L120 676 L142 634 L182 522 L234 416 Z"
        fill="url(#bBody)" stroke="#38e8ff" stroke-width="3" stroke-linejoin="round"/>
  <!-- Ankle aero thruster fin (back) -->
  <path d="M98 594 L46 574 L84 632 Z" fill="#38e8ff" filter="url(#bGlow)"/>

  <!-- Front leg driving forward with sharp bent knee -->
  <path d="M226 368 L322 468 L286 672 L344 686 L354 648 L326 634 L366 462 L272 356 Z"
        fill="url(#bBody)" stroke="#7ef5ff" stroke-width="3.2" stroke-linejoin="round"/>
  <!-- Ankle aero thruster fin (front) -->
  <path d="M332 612 L386 588 L342 652 Z" fill="#38e8ff" filter="url(#bGlow)"/>
  <path d="M286 650 L350 662 L344 686 L286 672 Z" fill="#38e8ff" fill-opacity="0.32" stroke="#ffffff" stroke-width="1.8"/>

  <!-- Back arm pumping behind -->
  <path d="M214 202 L140 264 L106 334 L138 346 L172 288 L224 242 Z"
        fill="url(#bBody)" stroke="#38e8ff" stroke-width="2.8" stroke-linejoin="round"/>

  <!-- Forward-pitched aero torso (~22 deg sprint lean) -->
  <path d="M222 164 L298 184 L310 232 L274 374 L196 368 L194 226 Z"
        fill="url(#bBody)" stroke="#7ef5ff" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M222 164 L298 184 L310 232 L274 374 L196 368 L194 226 Z" fill="url(#bScan)"/>
  <!-- Aero shoulder plates & Lightning chest core -->
  <path d="M206 184 L298 184 L318 214 L276 226 L202 214 Z" fill="#174a7a" stroke="#7ef5ff" stroke-width="2.2"/>
  <path d="M266 220 L226 286 L256 286 L236 350 L286 270 L256 270 Z" fill="#38e8ff" stroke="#ffffff" stroke-width="1.6" filter="url(#bGlow)"/>

  <!-- Front arm driving forward-up -->
  <path d="M284 206 L346 254 L394 218 L412 244 L348 296 L276 246 Z"
        fill="url(#bBody)" stroke="#7ef5ff" stroke-width="3" stroke-linejoin="round"/>
  <path d="M364 238 L402 212 L416 232 L380 260 Z" fill="#38e8ff" fill-opacity="0.35" stroke="#ffffff" stroke-width="1.8"/>

  <!-- Aero speedster helmet leaning forward + swept twin fins + bright V-visor -->
  <path d="M242 80 C268 72 298 86 306 116 C310 138 298 164 276 172 L246 168 L234 134 C228 110 230 88 242 80 Z"
        fill="url(#bBody)" stroke="#7ef5ff" stroke-width="3" stroke-linejoin="round"/>
  <!-- Swept-back aero fins -->
  <path d="M242 96 L158 58 L226 118 Z M254 114 L182 94 L236 132 Z"
        fill="#38e8ff" stroke="#ffffff" stroke-width="1.6" filter="url(#bGlow)"/>
  <!-- Glowing angular V-visor -->
  <path d="M254 112 L306 108 L304 132 L266 138 Z" fill="#38e8ff" stroke="#ffffff" stroke-width="2" filter="url(#bGlow)"/>
  <path d="M262 120 L300 116" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>
</svg>`),J1(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 720">
  <defs>
    <radialGradient id="sAura" cx="48%" cy="38%" r="48%">
      <stop offset="0%" stop-color="#ff5ce1" stop-opacity="0.46"/>
      <stop offset="55%" stop-color="#9e3cff" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#9e3cff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="sBody" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#2c1248" stop-opacity="0.97"/>
      <stop offset="50%" stop-color="#19092c" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#0b0418" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="sCloak" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3c155e" stop-opacity="0.94"/>
      <stop offset="100%" stop-color="#140724" stop-opacity="0.88"/>
    </linearGradient>
    <pattern id="sScan" width="6" height="5" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="6" y2="0" stroke="#ff5ce1" stroke-width="1" stroke-opacity="0.14"/>
    </pattern>
    <filter id="sGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="4" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <ellipse cx="228" cy="300" rx="182" ry="250" fill="url(#sAura)"/>
  <ellipse cx="222" cy="692" rx="134" ry="18" fill="#ff5ce1" fill-opacity="0.18" stroke="#ff5ce1" stroke-width="2"/>
  <ellipse cx="222" cy="692" rx="88" ry="10" fill="none" stroke="#c882ff" stroke-width="1.4" stroke-dasharray="10 6" opacity="0.8"/>

  <!-- Phase-shift afterimage ghost trail (sells Auto-Evade without weakening main body) -->
  <g opacity="0.38" transform="translate(46,-10)">
    <path d="M214 54 C248 54 264 82 258 124 L276 186 L342 292 L292 316 L262 394 L302 666 L252 676 L224 468 L174 676 L124 666 L168 386 L126 306 L162 184 L178 124 C174 82 186 54 214 54 Z"
          fill="#ff5ce1" fill-opacity="0.18" stroke="#ff5ce1" stroke-width="2.4" stroke-linejoin="round"/>
  </g>

  <!-- Whipping split cyber-scarf & hooded cloak trailing right -->
  <path d="M244 166 C306 168 364 198 418 256 C366 250 326 238 286 226 L388 336 C334 320 296 292 258 264 Z"
        fill="url(#sCloak)" stroke="#ff5ce1" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M180 264 L112 456 L164 446 L210 388 L268 476 L326 458 L268 274 Z"
        fill="url(#sCloak)" stroke="#c882ff" stroke-width="2.4" stroke-linejoin="round"/>

  <!-- Agile mid-phase legs (stepping laterally left, trailing right) -->
  <path d="M192 374 L144 504 L126 676 L176 686 L186 646 L194 522 L222 422 Z"
        fill="url(#sBody)" stroke="#ff5ce1" stroke-width="3" stroke-linejoin="round"/>
  <path d="M226 374 L278 518 L314 668 L362 658 L334 618 L310 502 L262 370 Z"
        fill="url(#sBody)" stroke="#c882ff" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M126 654 L180 662 L176 686 L126 676 Z M308 646 L354 636 L362 658 L314 668 Z"
        fill="#ff5ce1" fill-opacity="0.3" stroke="#ffc2f5" stroke-width="1.8"/>

  <!-- Torso angled into the phase-dash -->
  <path d="M182 178 L252 174 L270 218 L258 378 L184 378 L170 228 Z"
        fill="url(#sBody)" stroke="#ff5ce1" stroke-width="3" stroke-linejoin="round"/>
  <path d="M182 178 L252 174 L270 218 L258 378 L184 378 L170 228 Z" fill="url(#sScan)"/>
  <!-- Glowing phase chevrons on chest -->
  <path d="M190 220 L218 256 L246 220 M196 268 L218 296 L240 268"
        fill="none" stroke="#ff5ce1" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" filter="url(#sGlow)"/>

  <!-- Forward arm in blade-hand stealth guard + glowing phase blade -->
  <path d="M182 198 L124 242 L86 226 L78 256 L132 282 L188 238 Z"
        fill="url(#sBody)" stroke="#ff5ce1" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M116 244 L36 202 L98 258 Z" fill="#ff5ce1" stroke="#ffffff" stroke-width="1.6" filter="url(#sGlow)"/>

  <!-- Trailing right arm swept back -->
  <path d="M258 198 L312 268 L348 336 L322 348 L286 284 L246 234 Z"
        fill="url(#sBody)" stroke="#c882ff" stroke-width="2.6" stroke-linejoin="round"/>

  <!-- Sharp angled cyber-hood + obsidian face shadow + twin glowing magenta eyes -->
  <path d="M214 48 C252 48 270 82 264 134 L250 174 L178 174 L166 134 C160 82 178 48 214 48 Z"
        fill="url(#sBody)" stroke="#ff5ce1" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M182 96 Q214 78 246 96 L240 156 Q214 168 188 156 Z"
        fill="#07020e" stroke="#c882ff" stroke-width="1.8"/>
  <!-- Glowing twin phase eyes -->
  <polygon points="190,118 210,122 200,128" fill="#ff5ce1" filter="url(#sGlow)"/>
  <polygon points="238,118 218,122 228,128" fill="#ff5ce1" filter="url(#sGlow)"/>
  <circle cx="201" cy="123" r="2" fill="#ffffff"/>
  <circle cx="227" cy="123" r="2" fill="#ffffff"/>
</svg>`);var Y1=[{id:`man`,name:`Street Hunter`,upper:`STREET HUNTER`,img:`assets/street-hunter.png`,tx:`67%`,ty:`7%`,ts:2.2,skillName:`Instant Full Nitro`,skillDesc:`Fills the nitro bar at once`,cooldown:`30s CD`,auto:!1,locked:!1},{id:`fox`,name:`Fox Hunter`,upper:`FOX HUNTER`,img:`assets/fox-hunter.png`,tx:`50%`,ty:`11%`,ts:1.85,skillName:`Coin Boost`,skillDesc:`Boosts coin score for 5s`,cooldown:`20s CD`,auto:!1,locked:!1},{id:`deadeye`,name:`Deadeye`,upper:`DEADEYE`,img:`assets/deadeye-hunter.png`,tx:`48%`,ty:`8%`,ts:2.2,skillName:`Guaranteed Perfect`,skillDesc:`Next target tap grades Perfect`,cooldown:`30s CD`,auto:!1,locked:!1},{id:`tinker`,name:`Tinker`,upper:`TINKER`,img:`assets/tinker-hunter.png`,tx:`48%`,ty:`10%`,ts:2.2,skillName:`Coin Magnet`,skillDesc:`Pulls in nearby coins for 5s`,cooldown:`20s CD`,auto:!1,locked:!1},{id:`blitz`,name:`Blitz`,upper:`BLITZ`,img:`assets/blitz-hunter.png`,tx:`48%`,ty:`10%`,ts:2.2,skillName:`+10% Speed`,skillDesc:`+10% movement speed for 5s`,cooldown:`20s CD`,auto:!1,locked:!1},{id:`shade`,name:`Shade`,upper:`SHADE`,img:`assets/shade-hunter-v3.png`,tx:`50%`,ty:`10%`,ts:2.15,skillName:`Auto-Evade`,skillDesc:`Auto-evades first fatal hit`,cooldown:`60s CD · AUTO`,auto:!0,locked:!1}],X1=Object.fromEntries(Y1.map(e=>[e.id,e])),Z1={payRevive(){return Promise.resolve(!0)},onRunEnd(){}},Q1={man:{label:`Street`,color:`#38e8ff`},fox:{label:`Fox`,color:`#ff7a3d`},deadeye:{label:`Deadeye`,color:`#ff2a55`},tinker:{label:`Tinker`,color:`#ffd24d`},blitz:{label:`Blitz`,color:`#c084fc`},shade:{label:`Shade`,color:`#34d399`}},$1={score:[{name:`RIFT_ZERO`,hunter:`man`,value:28940},{name:`VOLT_STRIDE`,hunter:`blitz`,value:27820},{name:`KITSUNE_IX`,hunter:`fox`,value:26650},{name:`IRON_SIGHT`,hunter:`deadeye`,value:25410},{name:`NIGHT_VEIL`,hunter:`shade`,value:24180},{name:`GEAR_SPARK`,hunter:`tinker`,value:22950},{name:`ARC_PULSE`,hunter:`blitz`,value:21420},{name:`EMBER_TAIL`,hunter:`fox`,value:19860},{name:`CRIT_LINE`,hunter:`deadeye`,value:18150},{name:`NEON_SWEEP`,hunter:`man`,value:16400}],distance:[{name:`PHANTOM_EDGE`,hunter:`shade`,value:19980},{name:`APEX_VOLT`,hunter:`blitz`,value:18420},{name:`LONG_DRAW`,hunter:`deadeye`,value:16890},{name:`SILVER_FOX`,hunter:`fox`,value:15240},{name:`COIL_DRIFT`,hunter:`tinker`,value:13610},{name:`STREET_GHOST`,hunter:`man`,value:11940},{name:`DUSK_STEP`,hunter:`shade`,value:10380},{name:`STATIC_DASH`,hunter:`blitz`,value:8920},{name:`TAIL_FLARE`,hunter:`fox`,value:7450},{name:`RED_RETICLE`,hunter:`deadeye`,value:6120}]},e0={score:1e3,distance:600};function t0(e,t,n=`man`){let r=$1[e]||$1.score,i=Q1[n]?n:`man`,a=typeof t==`number`&&Number.isFinite(t)&&t>0,o=a?Math.round(t):null;if(!a)return{rows:r.map((e,t)=>({rank:t+1,...e,isPlayer:!1})),playerRow:null,inTopTen:!1};let s=r[r.length-1].value;if(o>=s){let e=[...r.map(e=>({...e,isPlayer:!1})),{name:`YOU`,hunter:i,value:o,isPlayer:!0}];e.sort((e,t)=>t.value-e.value||(e.isPlayer?-1:+!!t.isPlayer));let t=e.slice(0,10).map((e,t)=>({rank:t+1,...e})),n=t.find(e=>e.isPlayer)||null;return{rows:t,playerRow:n,inTopTen:!!n}}let c=e0[e]||1e3,l=11+Math.floor((s-o)/c);return{rows:r.map((e,t)=>({rank:t+1,...e,isPlayer:!1})),playerRow:{rank:l,name:`YOU`,hunter:i,value:o,isPlayer:!0},inTopTen:!1}}var n0=new URLSearchParams(location.search),r0=n0.has(`manual`),i0=Vm(location.search);cm.fogColor.value.copy(i0.fog.color),cm.fogNear.value=i0.fog.near,cm.fogFar.value=i0.fog.far;var J=e=>document.getElementById(e),a0=new jd({canvas:J(`c`),antialias:!1,powerPreference:`high-performance`,preserveDrawingBuffer:n0.has(`capture`)});a0.outputColorSpace=et,a0.toneMapping=4,a0.toneMappingExposure=i0.exposure.race,a0.info.autoReset=!1;var o0=[1.5,1.25,1,.85],s0=window.devicePixelRatio>1.4?0:2;n0.has(`dpr`)&&(o0.unshift(+n0.get(`dpr`)),s0=0);var c0=new tr;c0.background=i0.background.clone(),c0.fog=new er(i0.fog.color,i0.fog.near,i0.fog.far);var l0=new zs(64,16/9,.1,5e3),u0=new Bd(a0);u0.addPass(new Vd(c0,l0));var d0=new Ud(new R(256,256),i0.bloom.strength,i0.bloom.radius,i0.bloom.threshold);u0.addPass(d0);var f0=new Ld(e1);u0.addPass(f0),u0.addPass(new Gd);var p0=f0.uniforms,m0=2,h0=4,g0=!1,_0=0;function v0(e){if(e!==g0){g0=e;for(let t of[u0.renderTarget1,u0.renderTarget2])t.samples=e?h0:0,t.dispose();b0()}}function y0(e){_0=e,x0.setTitleLights(e),a0.toneMappingExposure=i0.exposure.race+(i0.exposure.title-i0.exposure.race)*e}function b0(){let e=window.innerWidth,t=window.innerHeight,n=Math.min(g0?m0:o0[s0],window.devicePixelRatio||1);a0.setPixelRatio(n),a0.setSize(e,t,!1),u0.setPixelRatio(n),u0.setSize(e,t),d0.setSize(Math.round(e*n/2),Math.round(t*n/2)),l0.aspect=e/t,l0.updateProjectionMatrix(),p0.uAspect.value=e/t}window.addEventListener(`resize`,b0);var x0=eh(c0,i0);b0();var Y=new sm,S0=new A1(Y),C0=!1,w0=new dh(c0,Y.targets,i0),T0=new Q_(c0),E0=new h1(u0,T0,2),D0=new $_(c0),O0=new $_(c0,22,new V(`#38e8ff`),new V(`#9b5cff`)),k0=new t1,X=null,Z=`loading`,A0=0,j0=1,M0=0,N0=0,P0=0,F0=0,I0=0,L0=0,R0=20,z0=12,B0=18,V0=4,H0=100,U0=26,W0=16,G0=26,K0=30,q0=0,J0=-1,Y0=null,X0=0,Z0=!1,Q0=!1,$0=0,ev=-1,tv={3:.9,2:1,1:1.12},nv=.5,rv=0,iv=1,av=5,ov=0,sv=0,cv=0,lv=!1,uv=``,dv=0,Q={s:0,u:0,h:0,up:new z(0,1,0),fov:64},fv={steer:0,keys:{l:0,r:0}},$={p:[0,0,0],up:[0,1,0],right:[1,0,0]},pv=new z,mv=new z,hv=new z,gv=null,_v=()=>ap.mode===`endless`?`nr.bestDist.endless`:ap.mode===`random`?`nr.best.random`:`nr.best`,vv=()=>ap.mode===`endless`?`nr.bestScore.endless`:ap.mode===`random`?`nr.bestScore.random`:`nr.bestScore`,yv=()=>+(localStorage.getItem(_v())||0),bv=()=>{let e=localStorage.getItem(vv());return e===null?null:+e},xv={jump(){if(Z===`tutorial`)return Sv(`jump`);Z===`race`&&Y.jump()&&wv(`btn-jump`)},attack(){if(Z===`tutorial`)return Sv(`attack`);Z===`race`&&(wv(`btn-attack`),Y.attack())},nitro(){if(Z===`tutorial`)return Sv(`nitro`);Z===`race`&&Y.useNitro()&&wv(`btn-nitro`)},continue(){return Z===`tutorial`&&Sv(`continue`)}};function Sv(e){let t=S0.action(e);return t&&e!==`continue`&&wv(`btn-`+e),t}n0.has(`auto`)&&(gv=new r1(xv,+n0.get(`auto`)>1?.5:0));function Cv(e,t=!0){J(e).classList.toggle(`show`,t)}function wv(e){let t=J(e);t.classList.add(`down`),setTimeout(()=>t.classList.remove(`down`),110)}function Tv(e,t=2){let n=Math.floor(e/60),r=e-n*60;return String(n).padStart(2,`0`)+`:`+r.toFixed(t).padStart(t?3+t:2,`0`)}var Ev=J(`segbar`);for(let e=0;e<8;e++)Ev.appendChild(document.createElement(`i`));var Dv=J(`chain`);function Ov(e){Dv.textContent=``;for(let t=0;t<e;t++)Dv.appendChild(document.createElement(`i`))}Ov(5);var kv=e=>Math.floor(e).toLocaleString(`en-US`);function Av(e=tp){let t=new Set,n=0;for(let r of e)r.group?t.has(r.group)||(t.add(r.group),n++):n++;return n}function jv(e,t=``){let n=J(`judge`);n.className=`judge`,n.offsetWidth,n.innerHTML={perfect:`PERFECT`,great:`GREAT`,good:`GOOD`,miss:`MISS`}[e]+(t?`<small>${t}</small>`:``),n.className=`judge pop `+e}function Mv(e){if(e!==`final`)return;let t=J(`alert`);if(t.className=`alert`,t.offsetWidth,t.className=`alert show`,dv=3.6,q.play(`warning`),navigator.vibrate)try{navigator.vibrate([60,60,60])}catch{}}function Nv(e){J(`comms-text`).textContent=e,Cv(`comms`,!0),rv=3.8}function Pv(e,t){J(`load-fill`).style.width=(e*100).toFixed(0)+`%`,J(`load-pct`).textContent=(e*100).toFixed(0)+`%`,t&&(J(`load-label`).textContent=t)}var Fv=J(`stick`),Iv=J(`stick-knob`),Lv=J(`pad-zone`),Rv=null,zv=0;Lv.addEventListener(`pointerdown`,e=>{Rv===null&&(Rv=e.pointerId,zv=e.clientX,Lv.setPointerCapture(e.pointerId),Fv.classList.add(`active`),e.preventDefault())}),Lv.addEventListener(`pointermove`,e=>{if(e.pointerId!==Rv)return;let t=Math.min(window.innerHeight*.11,70),n=Math.max(-1,Math.min(1,(e.clientX-zv)/t));fv.steer=Math.abs(n)<.08?0:n,Iv.style.transform=`translateX(${n*t*.8}px)`});var Bv=e=>{e.pointerId===Rv&&(Rv=null,fv.steer=0,Iv.style.transform=``,Fv.classList.remove(`active`))};Lv.addEventListener(`pointerup`,Bv),Lv.addEventListener(`pointercancel`,Bv);for(let[e,t]of[[`btn-jump`,`jump`],[`btn-attack`,`attack`],[`btn-nitro`,`nitro`]])J(e).addEventListener(`pointerdown`,e=>{e.preventDefault(),xv[t]()});window.addEventListener(`keydown`,e=>{if(e.repeat)return;let t=e.key.toLowerCase();(t===`a`||t===`arrowleft`)&&(fv.keys.l=1),(t===`d`||t===`arrowright`)&&(fv.keys.r=1),(t===` `||t===`w`||t===`arrowup`)&&xv.jump(),(t===`j`||t===`k`||t===`enter`)&&xv.attack(),(t===`shift`||t===`l`||t===`n`)&&xv.nitro(),Z===`tutorial`&&(t===`enter`||t===` `||t===`c`)&&xv.continue(),(t===`escape`||t===`p`)&&p2()}),window.addEventListener(`keyup`,e=>{let t=e.key.toLowerCase();(t===`a`||t===`arrowleft`)&&(fv.keys.l=0),(t===`d`||t===`arrowright`)&&(fv.keys.r=0)}),document.addEventListener(`contextmenu`,e=>e.preventDefault()),document.addEventListener(`gesturestart`,e=>e.preventDefault());var Vv=-1;function Hv(){let e=performance.now();e-Vv<50||(Vv=e,q.play(`ui`))}function Uv(e,t,{sound:n=!0}={}){e.addEventListener(`pointerdown`,r=>{r.button>0||(r.preventDefault(),e.classList.add(`down`),setTimeout(()=>e.classList.remove(`down`),120),n&&Hv(),t())}),e.addEventListener(`click`,e=>{e.detail===0&&(n&&Hv(),t())})}var Wv=()=>{q.toggleMute(),q.muted||q.play(`ui`)};Uv(J(`btn-mute-title`),Wv,{sound:!1}),Uv(J(`btn-mute-pause`),Wv,{sound:!1}),q.onMute(e=>{for(let t of document.querySelectorAll(`.mute-btn`)){t.classList.toggle(`off`,e),t.setAttribute(`aria-pressed`,String(e)),t.setAttribute(`aria-label`,e?`Sound OFF`:`Sound ON`);let n=t.querySelector(`span`);n&&(n.textContent=e?`SOUND OFF`:`SOUND ON`)}});function Gv(e,t=`mouse`,n=null){if(!(Z!==`title`||Gy||qv)){if(i2(),X.hunter.id!==Qv){let r=J(`btn-pick-hunter`);r.classList.remove(`nudge`),r.offsetWidth,r.classList.add(`nudge`);let i=ty[Qv];n&&i&&!i.failed&&(q.play(`ui`),Kv(t),q.prime(`race`),qv={fn:e,btn:n,id:Qv,at:performance.now()},Yy(n,!0),xy())}else q.play(`ui`),Kv(t),e()}}function Kv(e){e===`mouse`?d2():window.addEventListener(`pointerup`,()=>d2(),{once:!0,capture:!0})}var qv=null,Jv=[],Yv={race:0,tutorial:0};function Xv(e){let t=qv;return t?(qv=null,Yy(t.btn,!1),Jv.push({btn:t.btn,id:t.id,how:e,ms:+(performance.now()-t.at).toFixed(1)}),xy(),t):null}for(let[e,t]of[[`btn-start`,()=>Zy()],[`btn-tutorial`,()=>A2()]]){let n=J(e);n.addEventListener(`pointerdown`,r=>{r.button>0||(n.classList.add(`down`),setTimeout(()=>n.classList.remove(`down`),120),Gv(t,r.pointerType,e))}),n.addEventListener(`click`,n=>{n.detail===0&&Gv(t,`mouse`,e)})}var Zv=`nr.hunter`,Qv=(()=>{try{let e=localStorage.getItem(Zv);return F_[e]?e:`man`}catch{return`man`}})(),$v=null,ey={},ty={},ny=`<svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 10-12h-7l0-8z" fill="currentColor"/></svg>`,ry=`<svg viewBox="0 0 24 24"><path d="M18.2 8.2a3.8 3.8 0 0 0-5.4 0L12 9l-.8-.8a3.8 3.8 0 1 0 0 5.4L12 12.8l.8.8a3.8 3.8 0 1 0 5.4-5.4z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,iy=`<svg viewBox="0 0 24 24"><path d="M4 20 9 4h6l5 16M12 6v3m0 3v3m0 3v2M6.5 14h11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,ay=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3h2v10H5V10h2zm2 0h6V7a3 3 0 0 0-6 0v3z" fill="currentColor"/></svg>`;function oy(){let e=+(localStorage.getItem(`nr.best`)||0);return e>0?Tv(e,2):`--:--.--`}function sy(){let e=+(localStorage.getItem(`nr.bestDist.endless`)||0);return e>0?kv(e)+` m`:`-- m`}function cy(e){let t=ty[e];return ey[e]?e===Qv?`SELECTED`:`READY`:t&&t.failed?`LOAD FAILED · TAP TO RETRY`:t?`LOADING `+Math.round(t.f*100)+`%`:`TAP TO LOAD · `+Math.round(F_[e].bytes/1e6)+` MB`}function ly(e,t){e.style.setProperty(`--tx`,t.tx),e.style.setProperty(`--ty`,t.ty),e.style.setProperty(`--ts`,String(t.ts))}var uy=null,dy=`score`,fy=J(`lobby-modal`),py=J(`modal-title`),my=J(`modal-subtag`),hy=J(`modal-options`),gy=J(`modal-scroll-wrap`),_y=J(`modal-scroll-cue-label`),vy=J(`lb-tabs`),yy=J(`lb-footer`);function by(){if(!fy.classList.contains(`open`))return;let e=hy.scrollHeight-hy.scrollTop-hy.clientHeight>6;gy.classList.toggle(`has-more`,e)}hy.addEventListener(`scroll`,by,{passive:!0}),window.addEventListener(`resize`,by);function xy(){let e=X1[Qv]||Y1[0],t=$v?X1[$v]:e,n=!!(t&&t.locked),r=ty[Qv],i=J(`hero-holo`);n?(i.src=t.img,i.alt=t.name,i.classList.add(`show`),X&&(X.root.visible=!1),h2&&(h2.visible=!1)):(i.classList.remove(`show`),X&&(X.root.visible=!0),h2&&(h2.visible=Z===`title`)),J(`hero-name`).textContent=t.upper;let a=J(`hero-tag`);n?(a.textContent=`LOCKED`,a.className=`hero-plate-tag show`):r&&!r.failed?(a.textContent=`LOADING `+Math.round(r.f*100)+`%`,a.className=`hero-plate-tag show loading`):r&&r.failed?(a.textContent=`LOAD FAILED`,a.className=`hero-plate-tag show`):(a.textContent=``,a.className=`hero-plate-tag`);let o=J(`pick-hunter-img`);o.src=e.img,ly(o,e),J(`pick-hunter-name`).textContent=e.name,J(`pick-hunter-sub`).textContent=r&&!r.failed?`Loading `+Math.round(r.f*100)+`%…`:`${e.skillName} · ${e.cooldown}`;let s=zy===`endless`,c=Wy();J(`pick-mode-icon`).innerHTML=s?ry:ny,J(`pick-mode-name`).textContent=s?`Endless`:`Classic`,J(`pick-mode-sub`).textContent=s?`1,000 m chains · coins & skills`:`Timed race · ${c.judged} targets`,J(`pick-track-name`).textContent=`Glitch City`;let l=(c.finishS/1e3).toFixed(2);if(J(`pick-track-sub`).textContent=s?`Procedural endless · 1,000 m chains`:`${l} km · City Circuit`,J(`best-classic-val`).textContent=oy(),J(`best-endless-val`).textContent=sy(),J(`best-classic-row`).classList.toggle(`active`,!s),J(`best-endless-row`).classList.toggle(`active`,s),J(`title`).classList.toggle(`hunter-wait`,!!X&&X.hunter.id!==Qv),qv&&r&&!r.failed){let e=J(qv.btn),t=e&&(e.querySelector(`.tf-label`)||e.firstChild);t&&(t.textContent=`LOADING `+Math.round(r.f*100)+`%`)}if(fy.classList.contains(`open`)&&uy===`hunter`)for(let e of hy.querySelectorAll(`.modal-opt`)){let t=e.dataset.hunter,n=X1[t];e.classList.toggle(`selected`,t===Qv),e.classList.toggle(`previewing`,t===$v),e.setAttribute(`aria-pressed`,String(t===Qv));let r=e.querySelector(`.opt-status`);r&&!n.locked&&(r.textContent=cy(t))}}function Sy(){xy()}function Cy(e){if(X===e)return;X&&c0.remove(X.root),X=e,c0.add(e.root),X.root.visible=!(Z===`title`&&$v),X.play(`idle`,0),v4(),l4(0),X.update(.01),c0.updateMatrixWorld(!0);let t=_0;y0(0),L4(),y0(t),Z===`title`&&(X.play(`run`,0),X.update(.01),c0.updateMatrixWorld(!0)),a0.compile(c0,l0)}function wy(e,{background:t=!1}={}){if(ey[e])return Promise.resolve(ey[e]);if(ty[e]&&!ty[e].failed)return ty[e].p;let n=ty[e]={f:0,failed:!1},r=0;return jy(),n.p=X_((e,t)=>{n.f=e===`model`?t*.85:.85+t*.15;let i=performance.now();i-r>120&&(r=i,xy(),jy())},void 0,e,{yieldClips:t}).then(t=>{if(ey[e]=new Z_(t),delete ty[e],Qv===e&&Z===`title`&&Cy(ey[e]),xy(),jy(),qv&&qv.id===e){let e=Xv(`loaded`);Z===`title`&&!Gy&&X.hunter.id===Qv&&e.fn()}return ey[e]}).catch(t=>{console.warn(`hunter load failed`,e,t&&t.message),n.failed=!0,qv&&qv.id===e&&(Xv(`failed`),q.unprime(`race`)),xy(),jy()}),n.p}var Ty=Object.keys(F_),Ey=!1,Dy=!1,Oy=0,ky=[];function Ay(){let e=0;for(let t of Ty)ey[t]?e+=1:ty[t]&&!ty[t].failed&&(e+=ty[t].f);return e/Ty.length}function jy(){let e=J(`preload-hud`);if(!e||!Ey)return;let t=Ty.length,n=0;for(let e of Ty)ey[e]&&n++;let r=Ay(),i=Math.min(100,Math.round(r*100));J(`preload-fill`).style.width=(r*100).toFixed(1)+`%`,J(`preload-pct`).textContent=i+`%`,n>=t?(J(`preload-label`).textContent=`HUNTERS READY`,e.dataset.state!==`complete`&&e.dataset.state!==`done`&&(e.dataset.state=`complete`,clearTimeout(Oy),Oy=setTimeout(()=>{e.dataset.state===`complete`&&(e.dataset.state=`done`)},1600))):(clearTimeout(Oy),J(`preload-label`).textContent=`PRELOADING HUNTERS ${n}/${t}`,e.dataset.state=`active`)}async function My(){if(!(Dy||Z!==`title`)){Dy=!0;try{for(;Z===`title`;){let e=[Qv,...Ty.filter(e=>e!==Qv)].find(e=>!ey[e]&&!(ty[e]&&ty[e].failed));if(!e||(ky.includes(e)||ky.push(e),await wy(e,{background:!0}),Z!==`title`))break;await new Promise(e=>setTimeout(e,40))}}finally{Dy=!1,jy()}}}function Ny(){Ey||(Ey=!0,X&&X.hunter&&!ky.includes(X.hunter.id)&&ky.push(X.hunter.id),jy()),My()}function Py(e){if(F_[e]&&Z===`title`){qv&&qv.id!==e&&(Xv(`repicked`),q.unprime(`race`)),$v=null,Qv=e;try{localStorage.setItem(Zv,e)}catch{}ey[e]?Cy(ey[e]):wy(e),xy()}}function Fy(e){let t=X1[e];t&&t.locked&&Z===`title`&&($v=e,xy())}var Iy=`nr.track`,Ly=n0.has(`seed`)||n0.has(`endless`),Ry=!1,zy=ap.mode;function By(e){if(!(Z!==`title`||Gy)){zy=e;try{localStorage.setItem(Iy,e)}catch{}for(let t of hy.querySelectorAll(`.modal-opt[data-track]`)){let n=t.dataset.track===`endless`==(e===`endless`);t.classList.toggle(`selected`,n),t.setAttribute(`aria-pressed`,String(n))}xy()}}function Vy(){return ap.mode!==`classic`&&Ry&&!Ly}function Hy(e){return ap.mode===e&&!Vy()}var Uy=(()=>{let e=lp();return{judged:Av(e.TARGETS),finishS:e.FINISH_S}})(),Wy=()=>ap.mode===zy?{judged:Av(),finishS:Wf}:Uy,Gy=!1,Ky=[];function qy(){let e=0,t=0,n=new Set,r=new Set;c0.traverse(i=>{if(e++,(i.isMesh||i.isLine||i.isPoints)&&t++,i.geometry&&n.add(i.geometry),i.material)for(let e of[].concat(i.material))r.add(e)});let i=a0.info.memory;return{objects:e,meshes:t,geometries:n.size,materials:r.size,gpuGeometries:i.geometries,gpuTextures:i.textures,programs:a0.info.programs?a0.info.programs.length:null}}function Jy(e){let t=performance.now(),n={mode:ap.mode,seed:ap.seed},r=qy();e!==ap.mode&&(Ly=!1);try{e===`endless`?fp(vf()):e===`random`?dp(vf()):up()}catch(t){console.warn(e+` track failed, using the classic race:`,t.message),up()}let i=performance.now(),a=x0.dispose(),o=w0.dispose();x0=eh(c0,i0),Y.reset(),w0.build(Y.targets),gv&&gv.reset(),Ry=!1,$2(),y0(_0);let s=performance.now();c0.updateMatrixWorld(!0),a0.compile(c0,l0);let c=performance.now(),l={from:n,to:{mode:ap.mode,seed:ap.seed},ms:{track:+(i-t).toFixed(1),build:+(s-i).toFixed(1),compile:+(c-s).toFixed(1),total:+(c-t).toFixed(1)},freedWorld:a,freedTargets:o,before:r,after:qy()};return Ky.push(l),l}function Yy(e,t){let n=J(e);if(!n)return;let r=n.querySelector(`.tf-label`)||n.firstChild;t?(n.dataset.label=r.textContent,r.textContent=`LOADING…`):n.dataset.label!==void 0&&(r.textContent=n.dataset.label,delete n.dataset.label),n.classList.toggle(`loading`,t),n.setAttribute(`aria-busy`,String(t)),J(`title`).classList.toggle(`world-loading`,t&&Z===`title`)}function Xy(e,t,n){if(Gy)return;if(Hy(e)){t();return}Gy=!0;let r=performance.now();Yy(n,!0),q.music(`race`,{fade:.6,restart:!0,delay:30});let i=!1,a=()=>{if(i)return;i=!0;let a=null;try{a=Jy(e)}catch(e){console.error(`world swap failed`,e)}Gy=!1,Yy(n,!1),t(),a&&(a.ms.tapToStart=+(performance.now()-r).toFixed(1))};requestAnimationFrame(()=>setTimeout(a,0)),setTimeout(a,150)}function Zy(){Xy(zy,()=>v2(),`btn-start`)}var Qy=null,$y=[];function e2(){return!!Qy||hp()}function t2(){let e=performance.now(),t={mode:ap.mode,seed:ap.seed},n=qy(),r={world:x0,targets:w0.stash(),track:gp(),trackRaced:Ry,from:t};x0.detach(),mp(),x0=eh(c0,i0),Y.reset(),w0.build(Y.targets),gv&&gv.reset(),$2(),y0(_0),c0.updateMatrixWorld(!0),a0.compile(c0,l0),Qy={prev:r};let i={type:`enter`,built:!0,from:t,ms:+(performance.now()-e).toFixed(1),before:n,after:qy()};return $y.push(i),i}function n2(){if(!Qy)return null;let e=performance.now(),{prev:t}=Qy;Qy=null;let n=x0.dispose(),r=w0.dispose();_p(t.track),x0=t.world,x0.attach(),w0.unstash(t.targets),Ry=t.trackRaced,Y.reset(),gv&&gv.reset(),$2(),y0(_0),c0.updateMatrixWorld(!0),a0.compile(c0,l0);let i={type:`leave`,to:{mode:ap.mode,seed:ap.seed},ms:+(performance.now()-e).toFixed(1),freedWorld:n,freedTargets:r,after:qy()};return $y.push(i),i}function r2(e,t){if(Gy)return;if(e2()){e();return}Gy=!0,Yy(t,!0),q.music(`race`,{fade:.6,restart:!0,delay:30});let n=!1,r=()=>{if(!n){n=!0;try{t2()}catch(e){console.error(`tutorial world failed`,e)}Gy=!1,Yy(t,!1),e2()&&e()}};requestAnimationFrame(()=>setTimeout(r,0)),setTimeout(r,150)}function i2(){fy.classList.contains(`open`)&&(fy.classList.remove(`open`),uy=null,my.hidden=!0,vy.hidden=!0,yy.hidden=!0,$v&&($v=null,xy()))}function a2(e){try{let t=localStorage.getItem(e);if(t===null||t===``)return null;let n=Number(t);return Number.isFinite(n)&&n>0?Math.round(n):null}catch{return null}}function o2(e,t){return e===`distance`?`${kv(t)} m`:Math.round(t).toLocaleString(`en-US`)}function s2(e){dy=e===`distance`?`distance`:`score`;let t=a2(dy===`distance`?`nr.bestDist.endless`:`nr.bestScore`),{rows:n,playerRow:r,inTopTen:i}=t0(dy,t,Qv);for(let e of vy.querySelectorAll(`.lb-tab`)){let t=e.dataset.lbTab===dy;e.classList.toggle(`active`,t),e.setAttribute(`aria-selected`,String(t))}hy.innerHTML=``,hy.scrollTop=0;for(let e of n){let t=Q1[e.hunter]||Q1.man,n=document.createElement(`div`);n.className=`lb-row${e.rank<=3?` rank-${e.rank}`:``}${e.isPlayer?` is-you`:``}`,n.dataset.rank=String(e.rank),n.innerHTML=`
      <span class="lb-rank">#${e.rank}</span>
      <span class="lb-name-wrap">
        ${e.isPlayer?`<span class="lb-you-tag">YOU</span>`:`<span class="lb-name">${e.name}</span>`}
      </span>
      <span class="lb-chip" style="--chip-color:${t.color}"><i aria-hidden="true"></i>${t.label}</span>
      <span class="lb-val">${o2(dy,e.value)}</span>
    `,hy.appendChild(n)}if(i)yy.hidden=!0,yy.classList.remove(`empty`),yy.innerHTML=``;else if(!r)yy.hidden=!1,yy.classList.add(`empty`),yy.textContent=`No run yet — finish a run to rank`;else{let e=Q1[r.hunter]||Q1.man;yy.hidden=!1,yy.classList.remove(`empty`),yy.innerHTML=`
      <span class="lb-rank">#${r.rank}</span>
      <span class="lb-name-wrap"><span class="lb-you-tag">YOU</span></span>
      <span class="lb-chip" style="--chip-color:${e.color}"><i aria-hidden="true"></i>${e.label}</span>
      <span class="lb-val">${o2(dy,r.value)}</span>
    `}by(),requestAnimationFrame(by)}function c2(){if(Z!==`title`)return;uy=`leaderboards`,py.textContent=`LEADERBOARDS`,my.textContent=`MOCK DATA`,my.hidden=!1,vy.hidden=!1,_y.textContent=`MORE RANKS`;let e=zy===`endless`?`distance`:`score`;fy.classList.add(`open`),s2(e)}function l2(e){if(Z===`title`){if(uy=e,my.hidden=!0,vy.hidden=!0,yy.hidden=!0,_y.textContent=`MORE HUNTERS`,hy.innerHTML=``,hy.scrollTop=0,e===`hunter`){py.textContent=`HUNTER`;for(let e of Y1){let t=document.createElement(`button`);t.type=`button`,t.className=`modal-opt`+(e.locked?` locked`:``)+(Qv===e.id?` selected`:``)+($v===e.id?` previewing`:``),t.dataset.hunter=e.id,t.setAttribute(`aria-pressed`,String(Qv===e.id));let n=e.locked?`<span class="opt-lock">${ay}LOCKED</span>`:`<span class="opt-status">${cy(e.id)}</span>`;t.innerHTML=`
        <span class="hunter-thumb"><img src="${e.img}" alt="" style="--tx:${e.tx};--ty:${e.ty};--ts:${e.ts}" /></span>
        <span class="opt-info">
          <div class="opt-head">
            <span class="opt-name-wrap"><span class="opt-name">${e.name}</span>${n}</span>
            <span class="opt-cd${e.auto?` auto`:``}">${e.cooldown}</span>
          </div>
          <div class="opt-skill">${e.skillName}</div>
          <div class="opt-detail">${e.skillDesc}</div>
        </span>
      `,t.addEventListener(`pointerdown`,n=>{n.button>0||Z!==`title`||(t.classList.add(`down`),setTimeout(()=>t.classList.remove(`down`),120),q.play(`ui`),e.locked?Fy(e.id):Py(e.id))}),hy.appendChild(t)}}else if(e===`mode`){py.textContent=`MODE`;let e=[{id:`classic`,name:`Classic`,desc:`Timed race · ${Uy.judged} targets · no skills`,bestLabel:`BEST TIME: ${oy()}`,icon:ny},{id:`endless`,name:`Endless`,desc:`Procedural track · 1,000 m milestone chains · coins & skills`,bestLabel:`BEST DISTANCE: ${sy()}`,icon:ry}];for(let t of e){let e=t.id===`endless`==(zy===`endless`),n=document.createElement(`button`);n.type=`button`,n.className=`modal-opt`+(e?` selected`:``),n.dataset.track=t.id,n.setAttribute(`aria-pressed`,String(e)),n.innerHTML=`
        <span class="card-icon">${t.icon}</span>
        <span class="opt-info">
          <div class="opt-name">${t.name}</div>
          <div class="opt-detail">${t.desc}</div>
          <div class="opt-best">${t.bestLabel}</div>
        </span>
      `,n.addEventListener(`pointerdown`,e=>{e.button>0||Z!==`title`||(e.preventDefault(),n.classList.add(`down`),setTimeout(()=>n.classList.remove(`down`),120),q.play(`ui`),By(t.id))}),hy.appendChild(n)}}else if(e===`track`){py.textContent=`TRACK`;let e=(Uy.finishS/1e3).toFixed(2),t=document.createElement(`button`);t.type=`button`,t.className=`modal-opt selected`,t.dataset.choiceTrack=`glitch-city`,t.setAttribute(`aria-pressed`,`true`),t.innerHTML=`
      <span class="card-icon">${iy}</span>
      <span class="opt-info">
        <div class="opt-name">Glitch City</div>
        <div class="opt-detail">${e} km classic · procedural endless</div>
      </span>
    `,t.addEventListener(`pointerdown`,e=>{e.button>0||(e.preventDefault(),q.play(`ui`),i2())}),hy.appendChild(t)}fy.classList.add(`open`),by(),requestAnimationFrame(by)}}function u2(e,t){let n=J(e);n.addEventListener(`pointerdown`,e=>{e.button>0||(e.preventDefault(),n.classList.add(`down`),setTimeout(()=>n.classList.remove(`down`),120),q.play(`ui`),t(e))})}u2(`btn-pick-hunter`,()=>l2(`hunter`)),u2(`btn-hero-plate`,()=>l2(`hunter`)),u2(`btn-pick-mode`,()=>l2(`mode`)),u2(`btn-mode-banner`,()=>l2(`mode`)),u2(`btn-pick-track`,()=>l2(`track`)),u2(`btn-leaderboards`,c2),u2(`lb-tab-score`,()=>{uy===`leaderboards`&&dy!==`score`&&s2(`score`)}),u2(`lb-tab-distance`,()=>{uy===`leaderboards`&&dy!==`distance`&&s2(`distance`)}),u2(`btn-modal-close`,i2),u2(`btn-modal-x`,i2),fy.addEventListener(`pointerdown`,e=>{e.target===fy&&(e.preventDefault(),q.play(`ui`),i2())}),J(`tut-tap`).addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),Z===`tutorial`&&J(`tut`).classList.contains(`go`)&&xv.continue()&&(Hv(),M2())}),Uv(J(`btn-again`),()=>{Z===`results`&&(C0?(n2(),Xy(zy,()=>v2(),`btn-again`)):Xy(ap.mode,()=>v2(),`btn-again`))}),Uv(J(`btn-title`),()=>{Gy||_2()}),J(`btn-pause`).addEventListener(`pointerdown`,e=>{e.preventDefault(),q.play(`ui`),p2()}),Uv(J(`btn-resume`),()=>p2()),Uv(J(`btn-restart`),()=>{Cv(`pause`,!1),q.setPaused(!1),f2===`tutorial`?A2():v2({tutorial:C0})}),Uv(J(`btn-quit`),()=>{Cv(`pause`,!1),q.setPaused(!1),_2()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&(Z===`race`||Z===`tutorial`)&&p2()});function d2(){let e=document.documentElement;try{let t=e.requestFullscreen?e.requestFullscreen({navigationUI:`hide`}):null;t&&t.then&&t.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock(`landscape`).catch(()=>{})).catch(()=>{})}catch{}}var f2=null;function p2(){Z===`paused`?(Z=f2,Cv(`pause`,!1),q.setPaused(!1)):(Z===`race`||Z===`countdown`||Z===`tutorial`)&&(f2=Z,Z=`paused`,Cv(`pause`,!0),q.setPaused(!0),q.stop(`warning`))}var m2=30,h2=(()=>{let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(255,255,255,0.85)`),n.addColorStop(.55,`rgba(255,255,255,0.35)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new H(new xo(1.1,.75),new di({color:0,alphaMap:new Ca(e),transparent:!0,opacity:.75,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.renderOrder=1,r.visible=!1,c0.add(r),r})(),g2=(()=>{let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(255,255,255,0.0)`),n.addColorStop(.62,`rgba(255,255,255,0.15)`),n.addColorStop(.8,`rgba(255,255,255,1)`),n.addColorStop(.9,`rgba(255,255,255,0.3)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new H(new xo(1.6,1.6),new di({color:new V(`#38e8ff`).multiplyScalar(.8),alphaMap:new Ca(e),transparent:!0,blending:2,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.renderOrder=1,r.visible=!1,c0.add(r),r})();function _2(){Z=`title`,$v=null,i2(),n2(),Y.reset(),w0.reset(),T0.clear(),E0.stop(),Y.endless&&H2(),Y.p.s=m2,Cv(`hud`,!1),Cv(`results`,!1),Cv(`title`,!0),C0=!1,D2(),S0.phase=`idle`,v0(!0),y0(1),ey[Qv]&&X!==ey[Qv]&&Cy(ey[Qv]),X&&(X.root.visible=!0),xy(),X.play(`run`,.3),v4(),l4(0),q.duck(1),q.music(`calm`,{fade:1}),Ey&&requestAnimationFrame(()=>My())}function v2(e={}){Yv.race++,C0=!!e.tutorial,C0||(Ry=!0),C0||D2(),Y.reset(),w0.reset(),T0.clear(),E0.stop(),gv&&gv.reset(),v0(!1),y0(0),Cv(`title`,!1),Cv(`results`,!1),Cv(`hud`,!0),J(`finisher`).className=``,J(`hud`).classList.remove(`cine`),Dv.classList.remove(`show`),[...Dv.children].forEach(e=>e.className=``),Y.endless&&(Ov(0),H2()),Z=`countdown`,$0=3.2,ev=-1,A0=0,j0=1,J0=-1,X0=0,Z0=!1,Q0=!1,M0=0,dv=0,J(`alert`).className=`alert`,J(`cliffcue`).classList.remove(`show`),q.stop(`warning`),Q.s=-8,Q.u=0,Q.h=0,Q.up.set(0,1,0),q0=0,X.play(`idle`,.2),v4(),q.music(`race`,{fade:.6,restart:!0}),q.duck(nv,.05),D0.reset(new z(0,1,0)),O0.reset(new z(0,1,0))}var y2=(()=>{let e=document.createElement(`canvas`);e.width=64,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#000`,t.fillRect(0,0,64,256);let n=t.createLinearGradient(0,0,64,0);n.addColorStop(0,`rgba(255,255,255,0.9)`),n.addColorStop(.1,`rgba(255,255,255,0.25)`),n.addColorStop(.9,`rgba(255,255,255,0.25)`),n.addColorStop(1,`rgba(255,255,255,0.9)`),t.fillStyle=n,t.fillRect(0,0,64,256),t.fillStyle=`#fff`;for(let e=16;e<256;e+=64)t.beginPath(),t.moveTo(10,e+30),t.lineTo(32,e+8),t.lineTo(54,e+30),t.lineTo(54,e+44),t.lineTo(32,e+22),t.lineTo(10,e+44),t.closePath(),t.fill();let r=new Ca(e);r.wrapT=u,r.repeat.set(1,4);let i=new H(new xo(2.2,22),new di({color:new V(`#38e8ff`).multiplyScalar(1.6),alphaMap:r,transparent:!0,blending:2,depthWrite:!1,side:2}));i.rotation.x=-Math.PI/2,i.renderOrder=2;let a=new Kn;return a.add(i),a.visible=!1,c0.add(a),{grp:a,m:i,tex:r}})(),b2=null,x2=.9;function S2(e){if(e<.7){let t=e/.7;return .3+.6000000000000001*(1-(1-t)*(1-t))}return x2-.04*Math.sin((e-.7)*Math.PI*2*1.4)}var C2=0,w2={jump:[`i-jump`,`TAP JUMP`],attack:[`i-slash`,`TAP ATTACK`],nitro:[`i-nitro`,`TAP NITRO`]},T2={jump:`btn-jump`,attack:`btn-attack`,nitro:`btn-nitro`,stick:`stick`,"stick-right":`stick`};function E2(e){for(let t of[`btn-jump`,`btn-attack`,`btn-nitro`,`stick`])J(t).classList.toggle(`tut-hint`,T2[e]===t)}function D2(){let e=J(`tut`);e.className=`tut`,E2(null),y2.grp.visible=!1,b2=null,O2=0}var O2=0;function k2({stepNo:e,title:t,say:n,prompt:r,button:i,lane:a}){let o=J(`tut`);J(`tut-step`).textContent=e,J(`tut-title`).textContent=t,J(`tut-text`).innerHTML=(n||[]).map(e=>`<span>${e}</span>`).join(``);let s=J(`tut-prompt`);w2[r]?s.innerHTML=`<svg><use href="#${w2[r][0]}"/></svg>${w2[r][1]}`:s.textContent=r===`stick`||r===`stick-right`?a!=null&&a<Y.p.u?`◀  STEER LEFT`:`STEER RIGHT  ▶`:``,o.className=`tut show`+(r===`continue`?` go`:``),E2(r===`continue`?null:r),b2=a===void 0?null:a}function A2(){e2()?(Yv.tutorial++,E1(),$y.push({type:`start`,on:Qy?`tutorial-world`:`loaded-world`,track:{mode:ap.mode,seed:ap.seed,tutorial:!!ap.tutorial}}),C0=!1,Y.reset(),w0.reset(),T0.clear(),E0.stop(),gv&&gv.reset(),v0(!1),y0(0),Cv(`title`,!1),Cv(`results`,!1),Cv(`hud`,!0),J(`finisher`).className=``,J(`hud`).classList.remove(`cine`),Dv.classList.remove(`show`),[...Dv.children].forEach(e=>e.className=``),A0=0,j0=1,J0=-1,X0=0,Z0=!1,Q0=!1,M0=0,dv=0,J(`alert`).className=`alert`,J(`cliffcue`).classList.remove(`show`),Cv(`comms`,!1),q.stop(`warning`),J(`countdown`).className=`countdown`,q0=0,Z=`tutorial`,q.duck(1),q.music(`race`,{fade:.6,restart:!0}),S0.events.length=0,S0.begin(),M2()):r2(A2,`btn-tutorial`)}function j2(){let e=Y.p;w0.reset(),w0.hideNotLive(Y.targets),T0.clear(),Q.s=e.s,Q.u=e.u,Q.h=e.h,Q.up.set(0,1,0),Q.fov=64,rm(e.s,e.u,e.h+1.1,$),D0.reset(new z($.p[0],$.p[1],$.p[2])),O0.reset(new z($.p[0],$.p[1],$.p[2])),A0=0,q0=0,F0=Math.max(F0,.7),P0=Math.max(P0,.8),p0.uFlashColor.value.set(`#38e8ff`),N0=Math.max(N0,.25),X.play(S0.paused?`idle`:`run`,.05),v4()}function M2(){for(let e of S0.events){let t=`${S0.i+1}/${S0.count+1}`;switch(e.type){case`step`:j2(),k2({stepNo:t,title:e.step.title,say:e.step.say,prompt:null,lane:null});break;case`pause`:k2({stepNo:t,title:e.step.title,say:e.say,prompt:e.prompt,button:e.button,lane:e.lane}),(e.next||e.after)&&Hv();break;case`move`:J(`tut`).classList.remove(`go`),J(`tut`).classList.add(`moved`),E2(null),y2.grp.visible=!1,b2=null;break;case`wrong`:{let e=J(`tut`);e.classList.remove(`nudge`),e.offsetWidth,e.classList.add(`nudge`);break}case`clear`:J(`tut`).classList.add(`cleared`),J(`tut`).classList.remove(`go`),E2(null),y2.grp.visible=!1,b2=null,q.play(`good`);break;case`finale`:v2({tutorial:!0}),k2({stepNo:`${S0.count+1}/${S0.count+1}`,title:D1.title,say:D1.say,prompt:null,lane:null}),O2=4.5}}S0.events.length=0}function N2(){Z=`results`,Z0=!0,q.play(`victory`),q.music(`calm`,{restart:!0,delay:1.4,fade:2}),Cv(`hud`,!1),Cv(`results`,!0),v0(!0);let e=Y.stats;if(e.endless){F2(e);return}let t=e.time,n=e.perfect+e.great+e.good,r=Av(),i=R1(e),a=N1(t),o=P1(i.total),s=yv(),c=!s||t<s;c&&localStorage.setItem(_v(),String(t));let l=bv(),u=l===null||i.total>l;u&&localStorage.setItem(vv(),String(i.total)),J(`res-title`).textContent=C0?`TUTORIAL COMPLETE`:`RUN COMPLETE`,J(`btn-again`).firstChild.textContent=Vy()?`NEW TRACK`:`RUN AGAIN`,D2(),P2={st:e,t,judged:n,total:r,rank:o,sRank:a,pb:s,newPb:c,pbScore:l,newPbScore:u},R2(P2)}var P2=null;function F2(e){let t=e.distance,n=e.perfect+e.great+e.good,r=R1(e),i=yv(),a=t>i;a&&localStorage.setItem(_v(),String(t));let o=bv(),s=o===null||r.total>o;s&&localStorage.setItem(vv(),String(r.total)),J(`res-title`).textContent=e.endedBy===`end`?`END OF THE LINE`:`RUN OVER`,J(`btn-again`).firstChild.textContent=Vy()?`NEW RUN`:`RUN AGAIN`,D2(),Z1.onRunEnd({distance:t,points:r.total,milestone:Y.milestone,chainsCleared:e.chains.filter(e=>e.clear).length,seed:ap.seed}),P2={st:e,t,judged:n,total:n+e.miss,rank:L1(r.total),sRank:I1(t),pb:i,newPb:a,pbScore:o,newPbScore:s,endless:!0},R2(P2)}var I2=null,L2=e=>1-(1-e)*(1-e);function R2(e){let{st:t,t:n,judged:r,total:i,rank:a,sRank:o,pb:s,newPb:c,pbScore:l,newPbScore:u,endless:d}=e,f=(e,t)=>{J(e).textContent=t},p=(e,t,n=String)=>r=>f(e,n(Math.round(t*L2(r)))),m=[],h=.45,g=(e,t,n,r=.08)=>{m.push({at:h,dur:e,fn:t,pop:n,done:!1}),h+=e+r},_=R1(t),v=e=>_.lines.find(t=>t.key===e),y=v(`chain`).count,b=(e,t)=>n=>{if(n>=1){let n=J(e);n.textContent=t,n.className=`rk stamp`}},x=d?e=>kv(e)+` M`:Tv;g(.85,e=>f(`res-time`,x(n*L2(e))),`res-time`,.1),g(.01,b(`res-speedrank`,o),null,.1),g(.2,e=>{e>=1&&(f(`res-best`,c?x(n):s?x(s):`--`),J(`duel-speed`).classList.toggle(`newpb`,c))},`res-best`,.2);for(let e of[`perfect`,`great`,`good`,`miss`])g(t[e]?.22:.1,p(`res-`+e,t[e]),`res-`+e,.02),g(v(e).points?.3:.08,p(`pt-`+e,v(e).points,z1),`pt-`+e);let S=e=>t.chain.slice(0,e).map(e=>{let t=j1.points[e]*j1.chainMult;return`<span class="cp"><i class="${e}"></i><small class="${t?``:`zero`}">${z1(t)}</small></span>`}).join(``),C=t.chain.length===5&&!t.chain.includes(`miss`),w=e=>t.chains.slice(0,e).map(e=>`<span class="ms ${e.clear?`clear`:`part`}"><i></i>${e.hits}/${e.n}</span>`).join(``);d?g(.1*Math.max(1,t.chains.length),e=>{J(`res-chain`).innerHTML=w(Math.round(t.chains.length*e))||`<small>NONE</small>`},null,.02):g(.12*Math.max(1,t.chain.length),e=>{J(`res-chain`).innerHTML=S(Math.round(t.chain.length*e))+(e>=1&&C?`<b>CLEAN</b>`:``)},null,.02),g(y?.22:.1,p(`res-chainhits`,y),`res-chainhits`,.02),g(v(`chain`).points?.3:.08,p(`pt-chain`,v(`chain`).points,z1),`pt-chain`);let T=v(d?`bonus`:`time`);g(T.points?.35:.1,p(`pt-time`,T.points,z1),`pt-time`,.15),g(1.6,p(`res-total`,_.total,z1),`res-total`,.1),g(.01,b(`res-rank`,a),null,.1),g(.2,e=>{e>=1&&(f(`res-bestscore`,z1(u?_.total:l)),J(`duel-points`).classList.toggle(`newpb`,u))},`res-bestscore`,.2),g(.45,e=>f(`res-targets`,`${Math.round(r*L2(e))}/${i}`),`res-targets`,.02),g(.25,p(`res-nitro`,t.nitros),`res-nitro`,.02),g(.25,p(`res-pads`,t.pads),`res-pads`);for(let e of[`perfect`,`great`,`good`,`miss`,`nitro`,`pads`,`chainhits`,`total`])f(`res-`+e,`0`);for(let e of[`perfect`,`great`,`good`,`miss`,`chain`,`time`])f(`pt-`+e,`0`);f(`res-par`,d?`\u00d7${v(`bonus`).count} CLEARED`:`PAR `+Tv(j1.parTime,0)),f(`res-targets`,`0/${i}`),f(`res-time`,x(0)),f(`res-best`,d?`--`:`--:--.--`),f(`res-bestscore`,`--`);for(let e of[`res-rank`,`res-speedrank`]){let t=J(e);t.textContent=`·`,t.className=`rk pending`}J(`duel-speed`).classList.remove(`newpb`),J(`duel-points`).classList.remove(`newpb`),J(`res-chain`).innerHTML=``,window.__score=_,I2={t:0,steps:m,rank:a,sRank:o,lastTick:-1,finished:!1}}function z2(e,t=!1){if(!I2||I2.finished)return;I2.t+=e;let n=!1,r=0,i=-1;for(let e of I2.steps){if(e.done)continue;let a=t?1:Math.max(0,Math.min(1,(I2.t-e.at)/e.dur));if(t||I2.t>=e.at){let t=e.pop?J(e.pop).textContent:null;e.fn(a),e.pop&&J(e.pop).textContent!==t&&(J(e.pop).classList.add(`counting`),n=!0,e.pop===`res-total`&&(i=a)),a>=1&&(e.done=!0,e.pop&&J(e.pop).classList.remove(`counting`))}e.done||r++}t&&q.stop(`tally`);let a=i>=0?.065-.02*i:.065;n&&!t&&I2.t-I2.lastTick>a&&(I2.lastTick=I2.t,q.play(`tally`,{rate:i>=0?1+.4*i*i:1})),r||(I2.finished=!0,q.stop(`tally`),q.play([I2.rank,I2.sRank].some(e=>e===`S`||e===`A`)?`perfect`:`great`))}J(`results`).addEventListener(`pointerdown`,e=>{!e.target.closest(`button`)&&I2&&!I2.finished&&z2(0,!0)});function B2(e,t){return e.hitS===void 0?rm(e.s,e.u,(e.onTop||0)+3,$):rm(e.hitS,e.hitU,e.hitH+3,$),t.set($.p[0],$.p[1],$.p[2])}function V2(){for(let e of Y.events)switch(e.type){case`jump`:X.play(`jump`,.06,1.25),q0=.6,q.play(`jump`),o4(8,.35,K.violet);break;case`land`:{let t=Math.min(1,(e.impact||0)/14);(q0<.3||X.currentName===`jump`||X.currentName===`jumpAir`)&&(X.play(`land`,.06,1.8),q0=.22),o4(14+t*16,.5+t*.4,new V(`#b89cff`),3+t*3),k0.add(.12+t*.25);break}case`attack`:X.currentName===`slash`&&X.current.reset(),X.play(`slash`,.04,2.1),q0=.42,e.fromHold&&n4(),q.play(`slash`),q.play(e.quality),L0=1,I0+=e.target.finalChain?z0:6,jv(e.quality,e.target.type===`charge`?`NITRO +`+Math.round(e.gain*100)+`%`:e.target.type===`long`?`LONG DASH  +`+Math.round(e.gain*100)+`%`:`+`+Math.round(e.gain*100)+`% NITRO`),J(`nitro-bar`).classList.remove(`charge`),J(`nitro-bar`).offsetWidth,J(`nitro-bar`).classList.add(`charge`),e.target.finalChain&&Dv.classList.add(`show`),rm(e.target.s,e.target.u,(e.target.onTop||0)+3,$),T0.burst(pv.set($.p[0],$.p[1],$.p[2]),34,{color:[ih[e.target.type].a,ih[e.target.type].b,new V(`#ffffff`)],speed:6,size:.22,life:.3,drag:3}),w0.relocate(e.target);break;case`contact`:{let t=e.target,n=e.quality;if(t.finisher){i4(t);break}t4(t,n);break}case`chainAdvance`:e.fromHold&&n4(),I0+=z0,X.play(`jump`,.06,.6),q0=e.dur+.1;break;case`miss`:{if(w0.setState(e.target,`miss`),e.target.finisher&&i4(e.target),jv(`miss`,e.advance?e.why===`early`?`TOO EARLY · +0`:e.why===`late`?`TOO LATE · +0`:`CHAIN +0`:e.why===`early`?`TOO EARLY`:e.why===`late`?`TOO LATE`:`DASH LOST`),F0=.9,P0=Math.max(P0,.8),p0.uFlashColor.value.set(`#ff1a2a`),N0=Math.max(N0,.18),e.stumble&&k0.add(.4),navigator.vibrate)try{navigator.vibrate(60)}catch{}r4(e.target,`miss`);let t=B2(e.target,pv);T0.burst(t,40,{color:[ih[e.target.type].a,new V(`#330000`)],speed:4,size:.3,life:.8,grav:6});break}case`whiff`:X.play(`slash`,.04,2.4),q0=.35,q.play(`slash`,{vol:.7});break;case`stumble`:X.play(`stumble`,.08,1.35),q0=1.05,q.play(`stumble`);break;case`bump`:if(k0.add(.55),F0=.7,P0=1,p0.uFlashColor.value.set(`#ffb020`),N0=Math.max(N0,.15),A0=Math.max(A0,.05),s4(a4(pv),30,[K.amber,new V(`#fff`)],7,.22,.5),navigator.vibrate)try{navigator.vibrate(40)}catch{}break;case`pad`:{I0+=7,q.play(`pad`),e.gain>0&&(J(`nitro-bar`).classList.remove(`charge`),J(`nitro-bar`).offsetWidth,J(`nitro-bar`).classList.add(`charge`));let t=x0.pads.find(t=>t.def===e.pad);t&&(t.flash=1),o4(40,.8,[K.violet,K.cyan,new V(`#fff`)],9,.35),p0.uFlashColor.value.set(`#8a5cff`),N0=Math.max(N0,.12);break}case`nitro`:I0+=12,q.play(`nitro`),k0.add(.3),P0=1.2,p0.uFlashColor.value.set(`#38e8ff`),N0=Math.max(N0,.14),s4(a4(pv),60,[K.cyan,K.magenta,new V(`#fff`)],12,.3,.6);break;case`fall`:F0=1,P0=1,X.play(`jump`,.1,.6);break;case`respawn`:F0=1,p0.uFlashColor.value.set(`#ff2bd6`),N0=.35,o4(50,.8,[K.magenta,K.cyan],6),Q.s=Y.p.s-2;break;case`targetGone`:w0.setState(e.target,`gone`);break;case`comms`:Nv(e.text);break;case`alert`:Mv(e.kind);break;case`leap`:X.play(`jumpAir`,.08,.75),q0=W.leapTime,q.play(`jump`),o4(24,.6,[K.cyan,K.violet],5);break;case`launch`:X.play(`jumpAir`,.08,.55),q0=e.dur,q.play(`jump`),I0+=10,k0.add(.35),o4(40,.7,[K.amber,K.cyan,new V(`#fff`)],8,.32),p0.uFlashColor.value.set(`#ffb020`),N0=Math.max(N0,.12);break;case`milestone`:W2(e);break;case`chainClear`:case`chainFail`:G2(e);break;case`fatal`:K2(e);break;case`revive`:Q.s=Y.p.s-2,Q.u=Y.p.u,Q.h=Y.p.h,D0.reset(new z(0,1,0)),O0.reset(new z(0,1,0)),F0=1,p0.uFlashColor.value.set(`#38e8ff`),N0=.4,o4(60,.9,[K.cyan,K.magenta,new V(`#fff`)],7);break;case`finish`:if(Y.endless&&Y.stats.endedBy===`fatal`){Z=`finish`,X0=1.9,q.music(null,{fade:1.5});break}if(J0>=0){Q0=!0;break}e4()}Y.events.length=0}function H2(){Cv(`revive`,!1),ov=0,sv=0,cv=0,lv=!1,uv=``,J(`msbanner`).className=`msbanner`,J(`bonus`).className=`bonus`}function U2(e,t){let n=J(e);n.className=e===`bonus`?`bonus`:`msbanner`,n.offsetWidth,n.className=n.className+` `+t}function W2(e){J(`ms-k`).textContent=`MILESTONE `+e.k,J(`ms-d`).textContent=kv(e.s)+` M`,J(`ms-sub`).innerHTML=`CHAIN &times;${e.n} INCOMING`+(e.tempo<W.ringPeriod-1e-9?` &middot; RING ${e.tempo.toFixed(2)} S`:``),U2(`msbanner`,`show`),Ov(e.n),Dv.classList.remove(`show`),cv=0,q.play(`go`,{rate:1.15}),p0.uFlashColor.value.set(`#38e8ff`),N0=Math.max(N0,.12)}function G2(e){if(cv=1.8,e.type===`chainClear`){if(E0.start(B2(e.target,new z)),p0.uFlashColor.value.set(`#ffffff`),N0=Math.max(N0,.4),P0=Math.max(P0,1.4),k0.add(.6),q.play(`slash`),q.play(`perfect`),J(`bonus-head`).innerHTML=`CHAIN CLEAR &times;${e.n}`,J(`bonus-pts`).textContent=`+`+z1(e.bonus),J(`bonus-sub`).textContent=`BONUS`,U2(`bonus`,`show`),navigator.vibrate)try{navigator.vibrate([30,40,60])}catch{}}else J(`bonus-head`).textContent=`CHAIN BROKEN`,J(`bonus-pts`).textContent=e.hits+`/`+e.n,J(`bonus-sub`).textContent=`NO BONUS`,U2(`bonus`,`show fail`)}function K2(e){if(Z=`dead`,ov=0,A0=0,j0=1,M0=0,q.play(`stumble`),k0.add(.9),F0=1,P0=1.6,p0.uFlashColor.value.set(`#ff1a2a`),N0=.5,J(`cliffcue`).classList.remove(`show`),e.kind===`box`&&(X.play(`stumble`,.05,1.1),q0=9,s4(a4(pv),70,[K.bugRed,K.amber,new V(`#fff`)],9,.26,.7)),J(`rv-why`).textContent=e.kind===`gap`?`FELL`:{barrier:`BARRIER`,block:`BLOCK`,glitch:`GLITCH`,platform:`PLATFORM`,ramp:`RAMP`}[e.box&&e.box.kind]||`HIT`,navigator.vibrate)try{navigator.vibrate([80,40,120])}catch{}}function q2(){Z=`revive`,sv=av,lv=!1,J(`rv-dist`).textContent=kv(Y.p.s),J(`rv-ring`).style.strokeDashoffset=`0`,Cv(`revive`,!0)}function J2(){Z!==`revive`||lv||(lv=!0,Z1.payRevive({distance:Math.floor(Y.p.s),points:R1(Y.stats).total,seed:ap.seed}).then(e=>{lv=!1,Z===`revive`&&(e?(Cv(`revive`,!1),Y.revive(),V2(),X.play(`idle`,.15),q0=0,Z=`countdown`,$0=2.2,ev=-1):Y2())}))}function Y2(){(Z===`revive`||Z===`dead`)&&(Cv(`revive`,!1),Y.endRun(),V2())}Uv(J(`btn-revive`),()=>J2()),Uv(J(`btn-endrun`),()=>Y2());function X2(e){Z===`dead`?(ov+=e,ov>iv&&(Y.canRevive()?q2():(Y.endRun(),V2()))):Z===`revive`&&!lv&&(sv-=e,J(`rv-ring`).style.strokeDashoffset=(100.53*(1-Math.max(0,sv)/av)).toFixed(1),sv<=0&&Y2()),cv>0&&(cv-=e,cv<=0&&Dv.classList.remove(`show`))}var Z2={classic:[document.querySelector(`.tl-name`).innerHTML,J(`res-speed-label`).innerHTML,J(`pt-time-label`).textContent,J(`res-chain-label`).textContent,J(`res-sub`).textContent],endless:[`ENDLESS RUN <b>「GLITCH CITY」</b>`,`DISTANCE<small>METRES REACHED</small>`,`CHAIN BONUS`,`CHAINS`,`GLITCH CITY · ENDLESS`]},Q2=!1;function $2(){let e=ap.mode===`endless`;if(e===Q2)return;Q2=e;let t=Z2[e?`endless`:`classic`];J(`hud`).classList.toggle(`endless`,e),document.querySelector(`.tl-name`).innerHTML=t[0],J(`res-speed-label`).innerHTML=t[1],J(`pt-time-label`).textContent=t[2],J(`res-chain-label`).textContent=t[3],J(`res-sub`).textContent=t[4],e||Ov(5)}$2();function e4(){Z=`finish`,X0=0,Q0=!1,q.music(null,{fade:2.5}),X.play(`victory`,.3),p0.uFlashColor.value.set(`#ffffff`),N0=.35,s4(a4(pv),90,[K.amber,K.cyan,K.magenta,new V(`#fff`)],14,.3,1.2)}function t4(e,t){w0.setState(e,`hit`),q.play(`targetHit`),A0=Math.max(A0,W.hitStop[t]||.06),k0.add(t===`perfect`?.45:.32);let n=B2(e,mv),r=ih[e.type];if(T0.burst(n,t===`perfect`?110:70,{color:[r.a,r.b,new V(`#ffffff`),r.core],speed:14,size:.32,life:.75,drag:2.6,grav:3}),T0.burst(n,30,{color:new V(`#dffaff`),speed:22,size:.18,life:.35,dir:new z(1,-.6,0),spread:.25}),t===`perfect`?(p0.uFlashColor.value.set(`#ffffff`),N0=Math.max(N0,.26),P0=1):(p0.uFlashColor.value.copy(r.a),N0=Math.max(N0,.12),P0=Math.max(P0,.6)),navigator.vibrate)try{navigator.vibrate(t===`perfect`?35:20)}catch{}r4(e,t)}function n4(){F0=Math.max(F0,.55),P0=Math.max(P0,.9),s4(a4(mv),40,[K.cyan,K.magenta,new V(`#fff`)],9,.22,.35)}function r4(e,t){if(!e.finalChain)return;Dv.classList.add(`show`);let n=e.milestone?e.chainIdx:Y.targets.filter(e=>e.finalChain).indexOf(e);n>=0&&Dv.children[n]&&(Dv.children[n].className=t===`miss`?`miss`:`hit`)}function i4(e){J0=0,Y0=e,J(`finisher`).className=`show`,J(`judge`).className=`judge`,J(`hud`).classList.add(`cine`),A0=1}function a4(e){let t=Y.p;return rm(t.s,t.u,t.h+1.1,$),e.set($.p[0],$.p[1],$.p[2])}function o4(e,t,n,r=4,i=.28){let a=Y.p;rm(a.s,a.u,a.h+.1,$),pv.set($.p[0],$.p[1],$.p[2]),hv.set($.up[0],$.up[1],$.up[2]),T0.burst(pv,e|0,{color:n,speed:r,size:i,life:t,drag:3,dir:hv,spread:1.6,jitter:.6})}function s4(e,t,n,r,i,a){T0.burst(e,t,{color:n,speed:r,size:i,life:a,drag:2.4})}var c4=new B;function l4(e){let t=Y.p;rm(t.s,t.u,t.h,$),X.root.position.set($.p[0],$.p[1],$.p[2]);let n=hv.set($.up[0],$.up[1],$.up[2]),r=pv.set($.right[0],$.right[1],$.right[2]),i=mv.crossVectors(r,n);c4.makeBasis(r,n,i),X.root.quaternion.setFromRotationMatrix(c4);let a=0;if(!wp(t.s)&&!bp(t.s)){let e=rm(t.s+1,t.u,0,$).p[1],n=rm(t.s-1,t.u,0,$).p[1];a=Math.atan2(e-n,2),rm(t.s,t.u,t.h,$)}let o=t.mode===`dash`;X.body.rotation.set(a*.6-(o?.35:t.mode===`hold`?.15:.05)-Math.min(.12,Math.max(0,Y.runSpeed()/W.animRefSpeed-1)*.08),f4,-t.lean*.28),f4!==0&&(X.body.updateMatrixWorld(!0),X.twistSpine(hv.set(0,1,0).applyQuaternion(X.body.getWorldQuaternion(u4)),-f4*p4))}var u4=new Jt,d4=0,f4=0,p4=.4,m4=null,h4=1.05,g4=.3;function _4(e,t){let n=Y.p,r=m4===null||e<=0?0:n.u-m4;m4=n.u;let i=e>0?Math.max(-1,Math.min(1,r/e/(bp(n.s)?W.tunnelSteerSpeed:W.steerSpeed))):0;d4+=(i-d4)*Math.min(1,e*10),Math.abs(d4)<.001&&(d4=0);let a=Z!==`race`&&Z!==`tutorial`||!X?0:t?-d4*h4:n.mode===`run`?-n.lean*g4:0;f4+=(a-f4)*Math.min(1,e*10),Math.abs(f4)<.001&&(f4=0),p4=t?.45:.4}function v4(){d4=0,f4=0,m4=null}var y4={x:-2.6,y:1.7,z:4.4,look:[0,1,-1.2],fov:50};function b4(e){let t=Y.p;rm(t.s,t.u,t.h,$);let n=$.p[0],r=$.p[1],i=$.p[2],a=performance.now()/1e3,o=e*e*(3-2*e),s={x:-1.3+Math.sin(a*.3)*.12,y:1.1,z:-4.7},c=Math.atan2(y4.x,y4.z),l=Math.atan2(s.x,s.z),u=Math.hypot(y4.x,y4.z),d=Math.hypot(s.x,s.z),f=c+(l-c)*o,p=u+(d-u)*o;l0.position.set(n+Math.sin(f)*p,r+y4.y+(s.y-y4.y)*o,i+Math.cos(f)*p),l0.up.set(0,1,0);let m=y4.look,h=[-1.3,.82,.5];l0.lookAt(n+m[0]+(h[0]-m[0])*o,r+m[1]+(h[1]-m[1])*o,i+m[2]+(h[2]-m[2])*o),l0.fov=y4.fov+(38-y4.fov)*o,l0.updateProjectionMatrix()}var x4=0,S4=null,C4=!1;function w4(e){let t=Y.p,n=t=>1-Math.exp(-e*t);if(J0>=.62&&Z===`race`||Z===`finish`||Z===`results`&&X0>0){b4(Z===`race`?0:Z===`results`?1:Math.min(1,Math.max(0,(X0-.3)/1.4)));return}if(Z===`title`){rm(t.s,t.u,t.h,$);let e=pv.set($.p[0],$.p[1],$.p[2]),n=performance.now()/1e3,r=mv.set(e.x-.55+Math.sin(n*.3)*.1,e.y+1.04,e.z-3.65);l0.position.copy(r),l0.up.set(0,1,0),l0.lookAt(e.x-.55,e.y+.88,e.z+.5),l0.fov=38,l0.updateProjectionMatrix();return}if(Z===`results`){rm(t.s,t.u,t.h,$);let e=pv.set($.p[0],$.p[1],$.p[2]),n=performance.now()/1e3,r=mv.set(e.x-1.3+Math.sin(n*.3)*.12,e.y+1.1,e.z-4.7);l0.position.lerp(r,1),l0.up.set(0,1,0),l0.lookAt(e.x-1.3,e.y+.82,e.z+.5),l0.fov=38,l0.updateProjectionMatrix();return}if(J0>=0&&J0<.62){let e=X.head.getWorldPosition(pv);rm(t.s,t.u,t.h,$),hv.set($.up[0],$.up[1],$.up[2]);let n=J0*.35;l0.position.set(e.x+.18-n*.2,e.y+.12,e.z-1.15+n),l0.up.copy(hv),l0.lookAt(e.x,e.y+.1,e.z),l0.fov=28,l0.updateProjectionMatrix();return}let r=bp(t.s),i=xp(t.s),a=t.mode===`dash`&&t.dash&&t.dash.chain;Q.s+=(t.s-Q.s)*n(a?G0:t.mode===`dash`?9:t.mode===`hold`?K0:14);let o=a?V0:t.mode===`dash`||t.mode===`hold`?8:14;Q.s<t.s-o&&(Q.s=t.s-o);let s=r?kp(t.u-Q.u):t.u-Q.u;Q.u+=s*n(7+23*i),r&&Math.abs(kp(t.u-Q.u))>.6&&(Q.u=t.u-Math.sign(kp(t.u-Q.u))*.6),r&&(Q.u=t.u-kp(t.u-Q.u)),Q.h+=(t.h-Q.h)*n(t.mode===`leap`&&t.leap&&t.leap.launch?12:5);let c=Math.max(0,Math.min(1,(t.s-(Jf.s0-4))/10,(Jf.s1+6-t.s)/10)),l=c*c*(3-2*c);rm(t.s,t.u+(Q.u-t.u)*i,0,$);let u=t.s>G.s0-Qd.in-8&&t.s<G.s1+Qd.out+8;Q.up.lerp(hv.set($.up[0],$.up[1],$.up[2]),n(u?30:8+22*l)).normalize();let d=4.7-L0*1.1,f=2.25-L0*.3,p=Tp(Q.s-d)>0||Tp(t.s+11)>0,m=t.route||(t.u<0?`high`:`low`),h=p?Op(Q.s-d,Q.u*.78,m):Q.u*(.78+.22*i),g=t.mode===`leap`&&t.leap&&t.leap.launch;x4+=(+!!g-x4)*n(g?6:2),rm(Q.s-d,h,Math.min(Q.h*(.75+.15*x4),1.5+(7.5+9*x4)*(1-i))+f,$),l0.position.set($.p[0],$.p[1],$.p[2]),i!==0||xp(Q.s-d)!==0||p||wp(Q.s-d)||wp(t.s)||(l0.position.y=Math.max(l0.position.y,yp(Q.s-d)+1.2));let _=11-7*l;rm(t.s+_,p?Op(t.s+_,Q.u*.9,m):Q.u*(.9+.1*i),Q.h*(.5+.3*x4)+1+.4*l,$),pv.set($.p[0],$.p[1],$.p[2]),l0.up.copy(Q.up),l0.lookAt(pv),l0.translateX(k0.offset.x),l0.translateY(k0.offset.y),l0.rotateZ(k0.roll),Y.speedMult();let v=64+(t.nitroT>0?14:0)+(t.padT>0?6:0)+(a?R0:t.mode===`dash`?8:0)-L0*5+I0;Q.fov+=(Math.min(H0,v)-Q.fov)*n(a?B0:t.mode===`hold`?U0:6),l0.fov=Q.fov,l0.updateProjectionMatrix()}var T4=!1;function E4(){let e=Y.p;J(`hud-time`).textContent=Tv(Y.time,1),J(`hud-dist`).textContent=Math.floor(Math.min(e.s,Wf));let t=Z===`tutorial`&&(S0.paused||S0.phase===`clear`&&!S0.keepRunning);J(`hud-speed`).textContent=Math.round((t?0:e.mode===`dash`?Y.forwardSpeed()*1.6:e.mode===`finish`||e.mode===`hold`?0:Y.forwardSpeed())*3.6);let n=(e.nitroT>0?`NITRO `:``)+(e.padT>0?`BOOST`:``);J(`hud-boost`).textContent=n.trim()?`+`+Math.round((Y.speedMult()-1)*100)+`% `+n.trim():``;let r=Y.progress()*8;if(Y.endless){let t=qd.milestoneEvery,n=Y.milestone+1,i=n*t;r=Math.max(0,Math.min(7.999,(e.s-(n-1)*t)/t*8));let a=i<Wf?`n`+n:`end`;if(a!==uv){uv=a;let e=Yd(n);J(`hud-next`).innerHTML=i<Wf?`NEXT CHAIN <b>${kv(i)} M</b> &times;${Jd(n)}`+(e<W.ringPeriod-1e-9?`<i>RING ${e.toFixed(2)}S</i>`:``):`END OF LINE <b>${kv(Wf)} M</b>`}}[...Ev.children].forEach((e,t)=>{e.className=t<Math.floor(r)?`on`:t===Math.floor(r)?`cur`:``,t===Math.floor(r)&&e.style.setProperty(`--p`,((r-t)*100).toFixed(0)+`%`)});let i=J(`nitro-bar`),a=J(`btn-nitro`),o=e.nitroT>0,s=o?e.nitroT/Kd.nitroDuration:e.nitro;J(`nitro-fill`).style.width=(s*100).toFixed(1)+`%`,J(`nitro-ring`).style.strokeDashoffset=(339.3*(1-s)).toFixed(1);let c=!o&&e.nitro>=1;i.classList.toggle(`full`,c),i.classList.toggle(`active`,o),a.classList.toggle(`ready`,c),a.classList.toggle(`active`,o),J(`nitro-label`).textContent=o?`NITRO  +`+Math.round((Kd.nitroSpeed/W.baseSpeed-1)*100)+`%`:c?`NITRO READY`:`NITRO  `+Math.round(e.nitro*100)+`%`,c&&!T4&&s4(a4(pv),30,[K.magenta,K.cyan],5,.2,.5),T4=c;let l=!!(Y.ringTarget&&(e.mode===`run`||e.mode===`hold`)&&Y.ringTiming().err<=W.windows.good)&&!(Z===`tutorial`&&S0.step&&S0.step.move!==`attack`);J(`btn-attack`).classList.toggle(`hot`,l)}function D4(e,t=!0){let n=Math.min(e,.05);cm.time.value+=n;let r=cm.time.value;if(fv.steer=Rv===null?fv.keys.r-fv.keys.l:fv.steer,Z===`countdown`){$0-=n;let e=Math.ceil($0-.2);if(e!==ev&&e>=0){ev=e;let t=J(`countdown`);t.className=`countdown`,t.offsetWidth,t.textContent=e>0?String(e):`GO`,t.className=`countdown pop`,q.play(e>0?`countdown`:`go`,{rate:tv[e]||1}),e===0&&q.duck(1,.4),e===0&&(Y.start(),Z=`race`,X.play(`run`,.15))}}let i=0;if(Z===`race`||Z===`finish`?(A0>0?(A0-=n,i=0):i=n*j0,gv&&Z===`race`&&(fv.steer=gv.update(Y)),Y.update(i,fv),V2()):Z===`tutorial`&&(A0>0?(A0-=n,i=0):i=n*j0,S0.update(S0.paused?n:i,fv),S0.paused&&(i=0),V2(),M2()),y2.grp.visible=Z===`tutorial`&&b2!==null,y2.grp.visible){let e=S0.step&&S0.step.prop&&S0.step.prop.pad,t=e?Math.min(Y.p.s+8,e.s-(e.len||6)/2-11.5):Y.p.s+8;Um(y2.grp,t,b2,.05),y2.m.material.opacity=.55+Math.sin(cm.time.value*6)*.25,y2.tex.offset.y=(y2.tex.offset.y-n*.8)%1}if(O2>0&&(O2-=n,O2<=0&&D2()),Y.endless&&X2(n),J0>=0&&(J0+=n,J0>.62&&Y0&&(J(`finisher`).className=`show slash`,E0.start(B2(Y0,new z)),Y0.quality!==`miss`&&t4(Y0,Y0.quality),p0.uFlashColor.value.set(`#ffffff`),N0=.55,P0=1.6,k0.add(.8),A0=.12,j0=.25,M0=.9,Y0=null),J0>1.7&&(J(`finisher`).className=``,J(`hud`).classList.remove(`cine`),J0=-1,Q0&&e4())),M0>0&&(M0-=n,j0=M0>0?1-M0/.9*.75:1),(Z===`finish`||Z===`results`)&&J0<0){let e=Y.p,t=Np(e.s,e.u,e.h),r=isFinite(t)?t:0;e.h>r&&(e.h=Math.max(r,e.h-n*7))}if(Z===`finish`&&(X0+=n,X0>2.6&&!Z0&&N2()),Z===`results`&&(z2(n),_0<1&&y0(Math.min(1,_0+n/.8))),X){let e=Y.p,t=Z===`tutorial`&&(S0.paused||S0.phase===`clear`&&!S0.keepRunning);_4(n,t),t?q0<=0&&(Math.abs(d4)>.12?X.play(`run`,.15,.75+.35*Math.abs(d4)):X.currentName!==`idle`&&X.play(`idle`,.25)):(Z===`race`||Z===`tutorial`)&&(q0-=i,q0<=0&&e.mode!==`fall`&&e.mode!==`hold`&&e.mode!==`leap`&&!Y.finished&&(!e.grounded&&e.mode===`run`&&e.vh<-2?X.play(`jump`,.2,.4):X.play(`run`,.12,Math.max(.6,Y.forwardSpeed()/W.animRefSpeed)*1.05)));let a=t?n:Z===`race`||Z===`finish`||Z===`tutorial`?A0>0?J0>=0?n*.15:0:i:n;if(X.update(a),l4(n),h2.visible=Z===`title`&&!$v,h2.visible&&h2.position.set(X.root.position.x-.03,X.root.position.y+.012,X.root.position.z-.06),g2.visible=e.mode===`hold`&&!bp(e.s),g2.visible){let t=Np(e.s,e.u,e.h);rm(e.s,e.u,isFinite(t)?t:0,$),g2.position.set($.p[0],$.p[1]+.03,$.p[2]),g2.material.opacity=.55+Math.sin(r*9)*.15}}let a=Y.p,o=a.mode===`dash`,s=o?1.2:a.nitroT>0?.9:a.padT>0?.3:0;if(X&&Z!==`title`){let e=a4(pv).clone();rm(a.s,a.u,a.h,$);let t=new z($.right[0],$.right[1],$.right[2]),n=new z($.up[0],$.up[1],$.up[2]);D0.update(e.clone().addScaledVector(t,-.22),n,s),O0.update(e.clone().addScaledVector(t,.22).addScaledVector(n,.2),n,s*.7);let r=new z().crossVectors(t,n);if(a.nitroT>0&&i>0){rm(a.s-.3,a.u,a.h+.25,$);let e=new z($.p[0],$.p[1],$.p[2]);for(let i=0;i<3;i++)T0.emit(e.clone().addScaledVector(t,(Math.random()-.5)*.5).addScaledVector(n,Math.random()*.6),new z().addScaledVector(t,(Math.random()-.5)*2).addScaledVector(n,Math.random()*2).addScaledVector(r,6+Math.random()*6),(Math.random()<.5?K.cyan:K.magenta).clone().multiplyScalar(1.4),.35,.35,-2,1)}if(o&&i>0)for(let i=0;i<4;i++)T0.emit(e.clone().addScaledVector(t,(Math.random()-.5)*.8).addScaledVector(n,(Math.random()-.5)*1.2).addScaledVector(r,Math.random()-.5),r.clone().multiplyScalar(10),new V(`#dffaff`),.18,.25,0,3)}T0.update(A0>0&&J0<0?n*.2:n);let c=Z===`tutorial`&&S0.phase===`pause`&&S0.step&&S0.step.move===`attack`;C2=c?C2+n:0,w0.update(i||(Z===`race`||Z===`tutorial`&&!S0.paused?0:n),Y,r,c?{ringPhase:S2(C2)}:null);let l=Z===`tutorial`&&S0.paused&&S0.step&&S0.step.prop&&S0.step.prop.pad;for(let e of x0.pads)e.flash=Math.max(0,e.flash-n*2),l&&e.def===l&&(e.flash=Math.max(e.flash,.45+.35*Math.sin(cm.time.value*5))),e.mat.uniforms.uBoost.value=e.flash;k0.update(n),N0=Math.max(0,N0-n*3.2),P0=Math.max(0,P0-n*3),F0=Math.max(0,F0-n*2.2),I0*=Math.exp(-n*(Y.p.mode===`hold`?W0:4)),L0=Math.max(0,L0-n*3.5);let u=Z===`race`?Math.min(1,Math.max(0,Y.runSpeed()/W.animRefSpeed-1)/1.5+(o?.8:0)):0;if(p0.uSpeed.value+=(u-p0.uSpeed.value)*Math.min(1,n*8),p0.uFlash.value=N0,p0.uAberr.value=P0+(J0>=0&&J0<.62?.8:0),p0.uGlitch.value=F0+(J0>=0&&J0<.62?.35:0),p0.uTime.value=r,J0>=0&&J0<.62?p0.uTint.value.set(1.25,.55,.6):p0.uTint.value.set(1,1,1),rv>0&&(rv-=n,rv<=0&&Cv(`comms`,!1)),dv>0&&(dv-=n,dv<=0&&(J(`alert`).className=`alert`)),J(`cliffcue`).classList.toggle(`show`,Z===`race`&&a.mode===`run`&&!!(Y.ringTarget&&Y.ringTarget.gap&&Y.ringTarget.state===`live`)),w4(n),S4){let e=a4(pv).project(l0);S4.push({t:+Y.time.toFixed(4),fin:J0>=0,mode:a.mode,chain:!!(a.dash&&a.dash.chain),hold:a.mode===`hold`,fov:+l0.fov.toFixed(3),camS:+Q.s.toFixed(3),s:+a.s.toFixed(3),kick:+I0.toFixed(3),nx:+e.x.toFixed(3),ny:+e.y.toFixed(3)})}A4(n),E0.update(n,l0,l0.aspect,window.innerHeight*a0.getPixelRatio()),x0.update(r,l0),(Z===`race`||Z===`countdown`||Z===`paused`||Z===`finish`||Z===`tutorial`||Z===`dead`)&&E4(),t&&!C4&&(a0.info.reset(),u0.render(n))}var O4=0,k4=J(`title`);function A4(e){if(Z!==`title`){x0.setTitleAccent(null);return}O4+=e;let t=G1(O4);q1(k4,t,O4),x0.setTitleAccent(t.main)}var j4=0,M4=0,N4=3;function P4(e){if(r0||n0.has(`dpr`))return;if(g0){j4=0,M4=0;return}if(j4+=e,M4++,j4<2)return;let t=j4/M4;j4=0,M4=0,N4>0?N4--:t>1/45&&s0<o0.length-1?(s0++,b0(),N4=1):t>.025&&s0===o0.length-1&&d0.enabled&&(d0.strength=.6,d0.enabled=!1,N4=1)}var F4=performance.now();function I4(e){requestAnimationFrame(I4);let t=(e-F4)/1e3;F4=e,r0||Z===`loading`||(Z===`paused`?u0.render(0):(D4(t),P4(t)))}requestAnimationFrame(I4);function L4(){let e=X.head.getWorldPosition(new z),t=new zs(26,10/6,.05,50);t.position.set(e.x-.25,e.y+.05,e.z-.9),t.lookAt(e.x,e.y-.02,e.z);let n=new gn(200,120);a0.setRenderTarget(n),a0.render(c0,t);let r=new Uint8Array(96e3);a0.readRenderTargetPixels(n,0,0,200,120,r),a0.setRenderTarget(null);let i=document.createElement(`canvas`);i.width=200,i.height=120;let a=i.getContext(`2d`),o=a.createImageData(200,120);for(let e=0;e<120;e++)o.data.set(r.subarray((119-e)*800,(120-e)*800),e*800);a.putImageData(o,0,0),J(`comms-face`).style.backgroundImage=`url(${i.toDataURL()})`,n.dispose()}(async()=>{try{Pv(.05,`LOADING CITY`);let e=q.load(),t=await X_((e,t)=>Pv(e===`model`?.05+t*.6:.65+t*.3,e===`model`?`LOADING RUNNER`:`LOADING MOTION`),void 0);X=new Z_(t),ey[t.hunter.id]=X,c0.add(X.root),await e,Pv(1,`READY`),l4(0),X.update(.01),c0.updateMatrixWorld(!0),L4(),a0.compile(c0,l0),Cv(`loading`,!1),_2(),Sy(),Qv!==X.hunter.id&&wy(Qv),requestAnimationFrame(()=>Ny())}catch(e){console.error(e),J(`load-label`).textContent=`LOAD FAILED — `+(e&&e.message?e.message:e)}})(),window.__game={get state(){return Z},get tally(){return I2&&{t:+I2.t.toFixed(2),finished:I2.finished,rank:J(`res-rank`).textContent,speedRank:J(`res-speedrank`).textContent,time:J(`res-time`).textContent,perfect:J(`res-perfect`).textContent,total:J(`res-total`).textContent,lines:[`perfect`,`great`,`good`,`miss`,`chain`,`time`].map(e=>J(`pt-`+e).textContent),score:window.__score}},race:Y,actions:xv,start:()=>v2(),advance(e,t=30){let n=Math.max(1,Math.round(e*t));for(let e=0;e<n;e++)D4(1/t,e===n-1)},frame:e=>D4(e),set steer(e){fv.steer=e},set holdSteer(e){fv.keys.l=+(e<0),fv.keys.r=+(e>0)},tutorial:()=>A2(),retally:()=>{Z===`results`&&P2&&R2(P2)},get tut(){return S0},get tutorialRun(){return C0},info(){let e=a0.info.render;return{state:Z,s:+Y.p.s.toFixed(1),time:+Y.time.toFixed(2),stats:Y.stats,nitro:Y.p.nitro,mode:Y.p.mode,anim:X&&X.currentName,finished:Y.finished,calls:e.calls,tris:e.triangles}},scene:c0,renderer:a0,camera:l0,audio:q,targets:w0,theme:i0,get world(){return x0},get selectedMode(){return zy},get swapping(){return Gy},get swapLog(){return Ky},get tutWorldLog(){return $y},get tutWorld(){return Qy&&{from:Qy.prev.from}},get heldStart(){return qv&&{btn:qv.btn,id:qv.id}},get heldLog(){return Jv},get starts(){return Yv},sceneCounts:()=>qy(),startRun:()=>Zy(),get runner(){return X},get track(){return{...ap,finisher:tp[tp.length-1].s}},get hunter(){return{picked:Qv,shown:X&&X.hunter.id,loading:Object.fromEntries(Object.entries(ty).map(([e,t])=>[e,t.failed?`failed`:+t.f.toFixed(2)]))}},get preload(){let e=Ty.length,t=Ty.filter(e=>!!ey[e]);return{total:e,loaded:t,failed:Ty.filter(e=>!!(ty[e]&&ty[e].failed)),order:ky.slice(),frac:+Ay().toFixed(3),done:t.length===e,state:J(`preload-hud`).dataset.state}},pickHunter:e=>Py(e),get riftT(){return+E0.t.toFixed(3)},get camProbe(){return S4},set camProbe(e){S4=e},set noRender(e){C4=!!e},get titleK(){return _0},get titleCycle(){return O4},set titleCycle(e){O4=e},get endless(){return Y.endless?{milestone:Y.milestone,fatal:Y.fatal&&{kind:Y.fatal.kind,s:Y.fatal.s},revivesLeft:Y.revivesLeft,grace:Y.grace,stats:Y.stats,deadT:ov,reviveT:sv,hudNext:J(`hud-next`).textContent,milestones:ap.milestones}:null},revive:()=>J2(),boxes:Qf,endRun:()=>Y2(),teleport(e){Y.p.s=e,Y.p.u=0,Y.p.h=0,Y.p.grounded=!0,Q.s=e-1;for(let t of Y.targets)t.s<e&&(t.state=`gone`)}};