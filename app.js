(()=>{var zd=0,Dh=1,kd=2;var Cs=1,Hd=2,Dr=3,as=0,Tn=1,an=2,Ps=0,Nr=1,Nh=2,Uh=3,Fh=4,Gd=5;var Is=100,Vd=101,Wd=102,Xd=103,qd=104,Yd=200,Zd=201,Jd=202,Kd=203,Oh=204,Bh=205,$d=206,jd=207,Qd=208,tf=209,ef=210,nf=211,sf=212,rf=213,af=214,Jo=0,Ko=1,$o=2,xr=3,jo=4,Qo=5,tl=6,el=7,zh=0,of=1,lf=2,di=0,kh=1,Hh=2,Gh=3,Ka=4,Vh=5,Wh=6,Xh=7;var qh=300,Ls=301,Ur=302,Rl=303,Cl=304,Es=1e3,oi=1001,nl=1002,rn=1003,cf=1004;var $a=1005;var vn=1006,Pl=1007;var Fi=1008;var Pn=1009,Yh=1010,Zh=1011,Fr=1012,Il=1013,ei=1014,qn=1015,ni=1016,Ll=1017,Dl=1018,Ds=1020,Jh=35902,Kh=35899,$h=1021,jh=1022,ii=1023,Ii=1026,Oi=1027,Nl=1028,Ul=1029,os=1030,Fl=1031;var Ol=1033,ja=33776,Qa=33777,to=33778,eo=33779,Bl=35840,zl=35841,kl=35842,Hl=35843,Gl=36196,Vl=37492,Wl=37496,Xl=37488,ql=37489,no=37490,Yl=37491,Zl=37808,Jl=37809,Kl=37810,$l=37811,jl=37812,Ql=37813,tc=37814,ec=37815,nc=37816,ic=37817,sc=37818,rc=37819,ac=37820,oc=37821,lc=36492,cc=36494,hc=36495,uc=36283,dc=36284,io=36285,fc=36286;var ha=2300,il=2301,Yo=2302,Mh=2303,vh=2400,Sh=2401,bh=2402;var hf=3200;var pc=0,uf=1,Bi="",Ue="srgb",ua="srgb-linear",da="linear",Se="srgb";var Zo=7680;var df=519,ff=512,pf=513,mf=514,Qh=515,gf=516,_f=517,tu=518,eu=519,nu=35044;var iu="300 es",Wn=2e3,yr=2001;function b0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function E0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xf(){let i=fa("canvas");return i.style.display="block",i}var id={},Mr=null;function pa(...i){let t="THREE."+i.shift();Mr?Mr("log",t,...i):console.log(t,...i)}function yf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=yf(i);let t="THREE."+i.shift();if(Mr)Mr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=yf(i);let t="THREE."+i.shift();if(Mr)Mr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function bs(...i){let t=i.join(" ");t in id||(id[t]=!0,Kt(...i))}function Mf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vf={[Jo]:Jo,[$o]:tl,[jo]:jo,[xr]:Qo,[Ko]:Ko,[tl]:$o,[el]:el,[Qo]:xr},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zc=Math.PI/180,ma=180/Math.PI;function ls(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function T0(i,t){return(i%t+t)%t}function Jc(i,t,e){return(1-e)*i+e*t}function Sf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function mc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bf(i,t){if(t.constructor===Float32Array)return i;let e=mc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ef(i,t){if(t.constructor===Float32Array)return i;let e=mc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ci=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(h!==x||l!==d||c!==f||u!==m){let g=l*d+c*f+u*m+h*x;g<0&&(d=-d,f=-f,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){let y=Math.acos(g),v=Math.sin(y);p=Math.sin(p*y)/v,o=Math.sin(o*y)/v,l=l*p+d*o,c=c*p+f*o,u=u*p+m*o,h=h*p+x*o}else{l=l*p+d*o,c=c*p+f*o,u=u*p+m*o,h=h*p+x*o;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+u*h+l*f-c*d,t[e+1]=l*m+u*d+c*h-o*f,t[e+2]=c*m+u*f+o*d-l*h,t[e+3]=u*m-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kc.copy(this).projectOnVector(t),this.sub(Kc)}reflect(t){return this.sub(Kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kc=new D,sd=new ci,Qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],y=s[1],v=s[4],M=s[7],A=s[2],w=s[5],_=s[8];return r[0]=a*x+o*y+l*A,r[3]=a*g+o*v+l*w,r[6]=a*p+o*M+l*_,r[1]=c*x+u*y+h*A,r[4]=c*g+u*v+h*w,r[7]=c*p+u*M+h*_,r[2]=d*x+f*y+m*A,r[5]=d*g+f*v+m*w,r[8]=d*p+f*M+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,m=e*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($c.makeScale(t,e)),this}rotate(t){return bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($c.makeRotation(-t)),this}translate(t,e){return bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($c.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$c=new Qt,rd=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ad=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function w0(){let i={enabled:!0,workingColorSpace:ua,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ua]:{primaries:t,whitePoint:n,transfer:da,toXYZ:rd,fromXYZ:ad,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:rd,fromXYZ:ad,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),i}var _e=w0();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qs,sl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qs===void 0&&(Qs=fa("canvas")),Qs.width=t.width,Qs.height=t.height;let s=Qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Qs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},A0=0,vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jc(s[a].image)):r.push(jc(s[a]))}else r=jc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function jc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var R0=0,Qc=new D,Sn=class i extends li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=oi,s=oi,r=vn,a=Fi,o=ii,l=Pn,c=i.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=ls(),this.name="",this.source=new vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qc).x}get height(){return this.source.getSize(Qc).y}get depth(){return this.source.getSize(Qc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Es:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Es:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=qh;Sn.DEFAULT_ANISOTROPY=1;var Fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(f+1)/2,A=(p+1)/2,w=(u+d)/4,_=(h+x)/4,E=(m+g)/4;return v>M&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=w/n,r=_/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=E/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=E/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new vr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends rl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ga=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var al=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var be=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,h,d,f,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,d,f,m,x,g)}set(t,e,n,s,r,a,o,l,c,u,h,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),a=1/tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*u,f=a*h,m=o*u,x=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,m=c*u,x=c*h;e[0]=d+x*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,m=c*u,x=c*h;e[0]=d-x*o,e[4]=-a*h,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*u,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,f=a*h,m=o*u,x=o*h;e[0]=l*u,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*u,e[4]=x-d*h,e[8]=m*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*h+m,e[10]=d-x*h}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=a*u,e[9]=f*h-m,e[2]=m*h-f,e[6]=o*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(C0,t,P0)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),$i.crossVectors(n,Ln),$i.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),$i.crossVectors(n,Ln)),$i.normalize(),yo.crossVectors(Ln,$i),s[0]=$i.x,s[4]=yo.x,s[8]=Ln.x,s[1]=$i.y,s[5]=yo.y,s[9]=Ln.y,s[2]=$i.z,s[6]=yo.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],v=n[7],M=n[11],A=n[15],w=s[0],_=s[4],E=s[8],O=s[12],I=s[1],U=s[5],B=s[9],q=s[13],L=s[2],W=s[6],Z=s[10],X=s[14],ot=s[3],J=s[7],nt=s[11],st=s[15];return r[0]=a*w+o*I+l*L+c*ot,r[4]=a*_+o*U+l*W+c*J,r[8]=a*E+o*B+l*Z+c*nt,r[12]=a*O+o*q+l*X+c*st,r[1]=u*w+h*I+d*L+f*ot,r[5]=u*_+h*U+d*W+f*J,r[9]=u*E+h*B+d*Z+f*nt,r[13]=u*O+h*q+d*X+f*st,r[2]=m*w+x*I+g*L+p*ot,r[6]=m*_+x*U+g*W+p*J,r[10]=m*E+x*B+g*Z+p*nt,r[14]=m*O+x*q+g*X+p*st,r[3]=y*w+v*I+M*L+A*ot,r[7]=y*_+v*U+M*W+A*J,r[11]=y*E+v*B+M*Z+A*nt,r[15]=y*O+v*q+M*X+A*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15],y=l*f-c*d,v=o*f-c*h,M=o*d-l*h,A=a*f-c*u,w=a*d-l*u,_=a*h-o*u;return e*(x*y-g*v+p*M)-n*(m*y-g*A+p*w)+s*(m*v-x*A+p*_)-r*(m*M-x*w+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=e*o-n*a,v=e*l-s*a,M=e*c-r*a,A=n*l-s*o,w=n*c-r*o,_=s*c-r*l,E=u*x-h*m,O=u*g-d*m,I=u*p-f*m,U=h*g-d*x,B=h*p-f*x,q=d*p-f*g,L=y*q-v*B+M*U+A*I-w*O+_*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/L;return t[0]=(o*q-l*B+c*U)*W,t[1]=(s*B-n*q-r*U)*W,t[2]=(x*_-g*w+p*A)*W,t[3]=(d*w-h*_-f*A)*W,t[4]=(l*I-a*q-c*O)*W,t[5]=(e*q-s*I+r*O)*W,t[6]=(g*M-m*_-p*v)*W,t[7]=(u*_-d*M+f*v)*W,t[8]=(a*B-o*I+c*E)*W,t[9]=(n*I-e*B-r*E)*W,t[10]=(m*w-x*M+p*y)*W,t[11]=(h*M-u*w-f*y)*W,t[12]=(o*O-a*U-l*E)*W,t[13]=(e*U-n*O+s*E)*W,t[14]=(x*v-m*A-g*y)*W,t[15]=(u*A-h*v+d*y)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,m=r*h,x=a*u,g=a*h,p=o*h,y=l*c,v=l*u,M=l*h,A=n.x,w=n.y,_=n.z;return s[0]=(1-(x+p))*A,s[1]=(f+M)*A,s[2]=(m-v)*A,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(d+p))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(m+v)*_,s[9]=(g-y)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=tr.set(s[0],s[1],s[2]).length(),o=tr.set(s[4],s[5],s[6]).length(),l=tr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$n.copy(this);let c=1/a,u=1/o,h=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=h,$n.elements[9]*=h,$n.elements[10]*=h,e.setFromRotationMatrix($n),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Wn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Wn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===yr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Wn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Wn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===yr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},tr=new D,$n=new be,C0=new D(0,0,0),P0=new D(1,1,1),$i=new D,yo=new D,Ln=new D,od=new be,ld=new ci,Li=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return od.makeRotationFromQuaternion(t),this.setFromRotationMatrix(od,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ld.setFromEuler(this),this.setFromQuaternion(ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},I0=0,cd=new D,er=new ci,Ei=new be,Mo=new D,jr=new D,L0=new D,D0=new ci,hd=new D(1,0,0),ud=new D(0,1,0),dd=new D(0,0,1),fd={type:"added"},N0={type:"removed"},nr={type:"childadded",child:null},th={type:"childremoved",child:null},Ce=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Li,n=new ci,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new Qt}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(hd,t)}rotateY(t){return this.rotateOnAxis(ud,t)}rotateZ(t){return this.rotateOnAxis(dd,t)}translateOnAxis(t,e){return cd.copy(t).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hd,t)}translateY(t){return this.translateOnAxis(ud,t)}translateZ(t){return this.translateOnAxis(dd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mo.copy(t):Mo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(jr,Mo,this.up):Ei.lookAt(Mo,jr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Ei),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fd),nr.child=t,this.dispatchEvent(nr),nr.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(N0),th.child=t,this.dispatchEvent(th),th.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fd),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,t,L0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,D0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ce.DEFAULT_UP=new D(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zt=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},U0={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(U0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},vo={h:0,s:0,l:0};function eh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=T0(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=eh(a,r,t+1/3),this.g=eh(a,r,t),this.b=eh(a,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let n=Tf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=_r(t.r),this.g=_r(t.g),this.b=_r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return _e.workingToColorSpace(pn.copy(this),t),Math.round(ae(pn.r*255,0,255))*65536+Math.round(ae(pn.g*255,0,255))*256+Math.round(ae(pn.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Ue){_e.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(vo);let n=Jc(ji.h,vo.h,e),s=Jc(ji.s,vo.s,e),r=Jc(ji.l,vo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new kt;kt.NAMES=Tf;var xa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ya=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new D,Ti=new D,nh=new D,wi=new D,ir=new D,sr=new D,pd=new D,ih=new D,sh=new D,rh=new D,ah=new Fe,oh=new Fe,lh=new Fe,Ci=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Ti.subVectors(n,e),nh.subVectors(t,e);let a=jn.dot(jn),o=jn.dot(Ti),l=jn.dot(nh),c=Ti.dot(Ti),u=Ti.dot(nh),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,m=(a*u-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ah.setScalar(0),oh.setScalar(0),lh.setScalar(0),ah.fromBufferAttribute(t,e),oh.fromBufferAttribute(t,n),lh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ah,r.x),a.addScaledVector(oh,r.y),a.addScaledVector(lh,r.z),a}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Ti.subVectors(t,e),jn.cross(Ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),jn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ir.subVectors(s,n),sr.subVectors(r,n),ih.subVectors(t,n);let l=ir.dot(ih),c=sr.dot(ih);if(l<=0&&c<=0)return e.copy(n);sh.subVectors(t,s);let u=ir.dot(sh),h=sr.dot(sh);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(ir,a);rh.subVectors(t,r);let f=ir.dot(rh),m=sr.dot(rh);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(sr,o);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return pd.subVectors(r,s),o=(h-u)/(h-u+(f-m)),e.copy(s).addScaledVector(pd,o);let p=1/(g+x+d);return a=x*p,o=d*p,e.copy(n).addScaledVector(ir,a).addScaledVector(sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),So.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),So.copy(n.boundingBox)),So.applyMatrix4(t.matrixWorld),this.union(So)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qr),bo.subVectors(this.max,Qr),rr.subVectors(t.a,Qr),ar.subVectors(t.b,Qr),or.subVectors(t.c,Qr),Qi.subVectors(ar,rr),ts.subVectors(or,ar),xs.subVectors(rr,or);let e=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-xs.z,xs.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,xs.z,0,-xs.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-xs.y,xs.x,0];return!ch(e,rr,ar,or,bo)||(e=[1,0,0,0,1,0,0,0,1],!ch(e,rr,ar,or,bo))?!1:(Eo.crossVectors(Qi,ts),e=[Eo.x,Eo.y,Eo.z],ch(e,rr,ar,or,bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ai=[new D,new D,new D,new D,new D,new D,new D,new D],Qn=new D,So=new Xn,rr=new D,ar=new D,or=new D,Qi=new D,ts=new D,xs=new D,Qr=new D,bo=new D,Eo=new D,ys=new D;function ch(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ys.fromArray(i,r);let o=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),l=t.dot(ys),c=e.dot(ys),u=n.dot(ys);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ye=new D,To=new rt,F0=0,Rn=class extends li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nu,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=t!==void 0?mc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)To.fromBufferAttribute(this,e),To.applyMatrix3(t),this.setXY(e,To.x,To.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ef(t,this.array)}};var Ma=class extends Rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var va=class extends Rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends Rn{constructor(t,e,n){super(new Float32Array(t),e,n)}},O0=new Xn,ta=new D,hh=new D,Di=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):O0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ta.subVectors(t,this.center);let e=ta.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ta,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ta.copy(t.center).add(hh)),this.expandByPoint(ta.copy(t.center).sub(hh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},B0=0,Vn=new be,uh=new Ce,lr=new D,Dn=new Xn,ea=new Xn,sn=new D,Ze=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(b0(t)?va:Ma)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return uh.lookAt(t),uh.updateMatrix(),this.applyMatrix4(uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ea.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Dn.min,ea.min),Dn.expandByPoint(sn),sn.addVectors(Dn.max,ea.max),Dn.expandByPoint(sn)):(Dn.expandByPoint(ea.min),Dn.expandByPoint(ea.max))}Dn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(sn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)sn.fromBufferAttribute(o,c),l&&(lr.fromBufferAttribute(t,c),sn.add(lr)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new D,l[O]=new D;let u=new D,h=new D,d=new D,f=new rt,m=new rt,x=new rt,g=new D,p=new D;function y(O,I,U){c[O]=c[I]=c[U]=1,u.fromBufferAttribute(n,O),h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,U),f.fromBufferAttribute(r,O),m.fromBufferAttribute(r,I),x.fromBufferAttribute(r,U),h.sub(u),d.sub(u),m.sub(f),x.sub(f);let B=1/(m.x*x.y-x.x*m.y);isFinite(B)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(B),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(B),o[O].add(g),o[I].add(g),o[U].add(g),l[O].add(p),l[I].add(p),l[U].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let O=0,I=v.length;O<I;++O){let U=v[O],B=U.start,q=U.count;for(let L=B,W=B+q;L<W;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new D,A=new D,w=new D,_=new D;function E(O){w.fromBufferAttribute(s,O),_.copy(w);let I=o[O];M.copy(I),M.sub(w.multiplyScalar(w.dot(I))).normalize(),A.crossVectors(_,I);let B=A.dot(l[O])<0?-1:1;a.setXYZW(O,M.x,M.y,M.z,B)}for(let O=0,I=n.count;O<I;++O)c[O]&&E(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,h=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new Rn(d,u,h)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ol=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=nu,this.updateRanges=[],this.version=0,this.uuid=ls()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=md(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=md(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function md(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ls()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Mn=new D,Sa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?mc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ef(t,this.data.array)}},dh=new D,z0=new D,k0=new Qt,ti=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=dh.subVectors(n,e).cross(z0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(dh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||k0.getNormalMatrix(t),s=this.coplanarPoint(dh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},H0=0,hi=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=Nr,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oh,this.blendDst=Bh,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zo,this.stencilZFail=Zo,this.stencilZPass=Zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ts=class extends hi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},cr,na=new D,hr=new D,ur=new D,dr=new rt,ia=new rt,wf=new be,wo=new D,sa=new D,Ao=new D,gd=new rt,fh=new rt,_d=new rt,br=class extends Ce{constructor(t=new Ts){if(super(),this.isSprite=!0,this.type="Sprite",cr===void 0){cr=new Ze;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ol(e,5);cr.setIndex([0,1,2,0,2,3]),cr.setAttribute("position",new Sa(n,3,0,!1)),cr.setAttribute("uv",new Sa(n,2,3,!1))}this.geometry=cr,this.material=t,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&$t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hr.setFromMatrixScale(this.matrixWorld),wf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ur.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hr.multiplyScalar(-ur.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ro(wo.set(-.5,-.5,0),ur,a,hr,s,r),Ro(sa.set(.5,-.5,0),ur,a,hr,s,r),Ro(Ao.set(.5,.5,0),ur,a,hr,s,r),gd.set(0,0),fh.set(1,0),_d.set(1,1);let o=t.ray.intersectTriangle(wo,sa,Ao,!1,na);if(o===null&&(Ro(sa.set(-.5,.5,0),ur,a,hr,s,r),fh.set(0,1),o=t.ray.intersectTriangle(wo,Ao,sa,!1,na),o===null))return;let l=t.ray.origin.distanceTo(na);l<t.near||l>t.far||e.push({distance:l,point:na.clone(),uv:Ci.getInterpolation(na,wo,sa,Ao,gd,fh,_d,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ro(i,t,e,n,s,r){dr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ia.x=r*dr.x-s*dr.y,ia.y=s*dr.x+r*dr.y):ia.copy(dr),i.copy(t),i.x+=ia.x,i.y+=ia.y,i.applyMatrix4(wf)}var Ri=new D,ph=new D,Co=new D,Po=new D,ba=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ph.copy(t).add(e).multiplyScalar(.5),Co.copy(e).sub(t).normalize(),Po.copy(this.origin).sub(ph);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Co),o=Po.dot(this.direction),l=-Po.dot(Co),c=Po.lengthSq(),u=Math.abs(1-a*a),h,d,f,m;if(u>0)if(h=a*l-o,d=a*o-l,m=r*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ph).addScaledVector(Co,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ri.subVectors(t.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,d=t.y-a.y,f=t.z-a.z,m=e.x-a.x,x=e.y-a.y,g=e.z-a.z,p=n.x-a.x,y=n.y-a.y,v=n.z-a.z,M=Math.abs(l),A=Math.abs(c),w=Math.abs(u),_,E,O,I,U,B,q,L,W,Z,X,ot;if(M>=A&&M>=w?(O=l,B=h,W=m,ot=p,l>=0?(_=c,E=u,I=d,U=f,q=x,L=g,Z=y,X=v):(_=u,E=c,I=f,U=d,q=g,L=x,Z=v,X=y)):A>=w?(O=c,B=d,W=x,ot=y,c>=0?(_=u,E=l,I=f,U=h,q=g,L=m,Z=v,X=p):(_=l,E=u,I=h,U=f,q=m,L=g,Z=p,X=v)):(O=u,B=f,W=g,ot=v,u>=0?(_=l,E=c,I=h,U=d,q=m,L=x,Z=p,X=y):(_=c,E=l,I=d,U=h,q=x,L=m,Z=y,X=p)),O===0)return null;let J=_/O,nt=E/O,st=1/O,It=I-J*B,Zt=U-nt*B,$=q-J*W,St=L-nt*W,Lt=Z-J*ot,Xt=X-nt*ot,bt=Lt*St-Xt*$,qt=It*Xt-Zt*Lt,Pe=$*Zt-St*It;if(s){if(bt<0||qt<0||Pe<0)return null}else if((bt<0||qt<0||Pe<0)&&(bt>0||qt>0||Pe>0))return null;let Jt=bt+qt+Pe;if(Jt===0)return null;let re=st*(bt*B+qt*W+Pe*ot);return(Jt>0?re<0:re>0)?null:this.at(re/Jt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xd=new be,Ms=new ba,Io=new Di,yd=new D,Lo=new D,Do=new D,No=new D,mh=new D,Uo=new D,Md=new D,Fo=new D,Pt=class extends Ce{constructor(t=new Ze,e=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Uo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(mh.fromBufferAttribute(h,t),a?Uo.addScaledVector(mh,u):Uo.addScaledVector(mh.sub(e),u))}e.add(Uo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(r),Ms.copy(t.ray).recast(t.near),!(Io.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(Io,yd)===null||Ms.origin.distanceToSquared(yd)>(t.far-t.near)**2))&&(xd.copy(r).invert(),Ms.copy(t.ray).applyMatrix4(xd),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],y=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,A=v;M<A;M+=3){let w=o.getX(M),_=o.getX(M+1),E=o.getX(M+2);s=Oo(this,p,t,n,c,u,h,w,_,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=o.getX(g),v=o.getX(g+1),M=o.getX(g+2);s=Oo(this,a,t,n,c,u,h,y,v,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],y=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,A=v;M<A;M+=3){let w=M,_=M+1,E=M+2;s=Oo(this,p,t,n,c,u,h,w,_,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=g,v=g+1,M=g+2;s=Oo(this,a,t,n,c,u,h,y,v,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function G0(i,t,e,n,s,r,a,o){let l;if(t.side===Tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===as,o),l===null)return null;Fo.copy(o),Fo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Fo);return c<e.near||c>e.far?null:{distance:c,point:Fo.clone(),object:i}}function Oo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Lo),i.getVertexPosition(l,Do),i.getVertexPosition(c,No);let u=G0(i,t,e,n,Lo,Do,No,Md);if(u){let h=new D;Ci.getBarycoord(Md,Lo,Do,No,h),s&&(u.uv=Ci.getInterpolatedAttribute(s,o,l,c,h,new rt)),r&&(u.uv1=Ci.getInterpolatedAttribute(r,o,l,c,h,new rt)),a&&(u.normal=Ci.getInterpolatedAttribute(a,o,l,c,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};Ci.getNormal(Lo,Do,No,d.normal),u.face=d,u.barycoord=h}return u}var Ea=class extends Sn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=rn,u=rn,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ta=class extends Rn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fr=new be,vd=new be,Bo=[],Sd=new Xn,V0=new be,ra=new Pt,aa=new Di,wa=class extends Pt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ta(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,V0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fr),Sd.copy(t.boundingBox).applyMatrix4(fr),this.boundingBox.union(Sd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fr),aa.copy(t.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(n),t.ray.intersectsSphere(aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fr),vd.multiplyMatrices(n,fr),ra.matrixWorld=vd,ra.raycast(t,Bo);for(let a=0,o=Bo.length;a<o;a++){let l=Bo[a];l.instanceId=r,l.object=this,e.push(l)}Bo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ta(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ea(new Float32Array(s*this.count),s,this.count,Nl,qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vs=new Di,W0=new rt(.5,.5),zo=new D,ns=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],v=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,f-u,p-m,A-y).normalize(),s[1].setComponents(c+a,f+u,p+m,A+y).normalize(),s[2].setComponents(c+o,f+h,p+x,A+v).normalize(),s[3].setComponents(c-o,f-h,p-x,A-v).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,f-d,p-g,A-M).normalize();else if(s[4].setComponents(c-l,f-d,p-g,A-M).normalize(),e===Wn)s[5].setComponents(c+l,f+d,p+g,A+M).normalize();else if(e===yr)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){vs.center.set(0,0,0);let e=W0.distanceTo(t.center);return vs.radius=.7071067811865476+e,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(zo.x=s.normal.x>0?t.max.x:t.min.x,zo.y=s.normal.y>0?t.max.y:t.min.y,zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bd=new be,ll=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];bd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ns),n[s].setFromProjectionMatrix(bd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ns),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Er=class extends hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ed=new be,Eh=new ba,ko=new Di,Ho=new D,Aa=class extends Ce{constructor(t=new Ze,e=new Er){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(s),ko.radius+=r,t.ray.intersectsSphere(ko)===!1)return;Ed.copy(s).invert(),Eh.copy(t.ray).applyMatrix4(Ed);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,x=f;m<x;m++){let g=c.getX(m);Ho.fromBufferAttribute(h,g),Td(Ho,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let m=d,x=f;m<x;m++)Ho.fromBufferAttribute(h,m),Td(Ho,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Td(i,t,e,n,s,r,a){let o=Eh.distanceSqToPoint(i);if(o<e){let l=new D;Eh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ra=class extends Sn{constructor(t=[],e=Ls,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cn=class extends Sn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends Sn{constructor(t,e,n=ei,s,r,a,o=rn,l=rn,c,u=Ii,h=1){if(u!==Ii&&u!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ca=class extends Ni{constructor(t,e=ei,n=Ls,s,r,a=rn,o=rn,l,c=Ii){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pa=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},mn=class i extends Ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(h,2));function m(x,g,p,y,v,M,A,w,_,E,O){let I=M/_,U=A/E,B=M/2,q=A/2,L=w/2,W=_+1,Z=E+1,X=0,ot=0,J=new D;for(let nt=0;nt<Z;nt++){let st=nt*U-q;for(let It=0;It<W;It++){let Zt=It*I-B;J[x]=Zt*y,J[g]=st*v,J[p]=L,c.push(J.x,J.y,J.z),J[x]=0,J[g]=0,J[p]=w>0?1:-1,u.push(J.x,J.y,J.z),h.push(It/_),h.push(1-nt/E),X+=1}}for(let nt=0;nt<E;nt++)for(let st=0;st<_;st++){let It=d+st+W*nt,Zt=d+st+W*(nt+1),$=d+(st+1)+W*(nt+1),St=d+(st+1)+W*nt;l.push(It,Zt,St),l.push(Zt,$,St),ot+=6}o.addGroup(f,ot,O),f+=ot,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ui=class i extends Ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,u=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},At=class i extends Ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,x=[],g=n/2,p=0;y(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function y(){let M=new D,A=new D,w=0,_=(e-t)/n;for(let E=0;E<=r;E++){let O=[],I=E/r,U=I*(e-t)+t;for(let B=0;B<=s;B++){let q=B/s,L=q*l+o,W=Math.sin(L),Z=Math.cos(L);A.x=U*W,A.y=-I*n+g,A.z=U*Z,h.push(A.x,A.y,A.z),M.set(W,_,Z).normalize(),d.push(M.x,M.y,M.z),f.push(q,1-I),O.push(m++)}x.push(O)}for(let E=0;E<s;E++)for(let O=0;O<r;O++){let I=x[O][E],U=x[O+1][E],B=x[O+1][E+1],q=x[O][E+1];(t>0||O!==0)&&(u.push(I,U,q),w+=3),(e>0||O!==r-1)&&(u.push(U,B,q),w+=3)}c.addGroup(p,w,0),p+=w}function v(M){let A=m,w=new rt,_=new D,E=0,O=M===!0?t:e,I=M===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,g*I,0),d.push(0,I,0),f.push(.5,.5),m++;let U=m;for(let B=0;B<=s;B++){let L=B/s*l+o,W=Math.cos(L),Z=Math.sin(L);_.x=O*Z,_.y=g*I,_.z=O*W,h.push(_.x,_.y,_.z),d.push(0,I,0),w.x=W*.5+.5,w.y=Z*.5*I+.5,f.push(w.x,w.y),m++}for(let B=0;B<s;B++){let q=A+B,L=U+B;M===!0?u.push(L,L+1,q):u.push(L+1,L,q),E+=3}c.addGroup(p,E,M===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ia=class i extends At{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new rt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new be;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ae(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ae(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Tr=class extends Un{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},cl=class extends Tr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function su(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var wd=new D,Ad=new D,gh=new su,_h=new su,xh=new su,wr=class extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Ad.subVectors(s[0],s[1]).add(s[0]),c=Ad);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(wd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=wd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),gh.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,x,g),_h.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,x,g),xh.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(gh.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),_h.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),xh.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(gh.calc(l),_h.calc(l),xh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Rd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function X0(i,t){let e=1-i;return e*e*t}function q0(i,t){return 2*(1-i)*i*t}function Y0(i,t){return i*i*t}function la(i,t,e,n){return X0(i,t)+q0(i,e)+Y0(i,n)}function Z0(i,t){let e=1-i;return e*e*e*t}function J0(i,t){let e=1-i;return 3*e*e*i*t}function K0(i,t){return 3*(1-i)*i*i*t}function $0(i,t){return i*i*i*t}function ca(i,t,e,n,s){return Z0(i,t)+J0(i,e)+K0(i,n)+$0(i,s)}var La=class extends Un{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ca(t,s.x,r.x,a.x,o.x),ca(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hl=class extends Un{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ca(t,s.x,r.x,a.x,o.x),ca(t,s.y,r.y,a.y,o.y),ca(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Da=class extends Un{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends Un{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends Un{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(la(t,s.x,r.x,a.x),la(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends Un{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(la(t,s.x,r.x,a.x),la(t,s.y,r.y,a.y),la(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Rd(o,l.x,c.x,u.x,h.x),Rd(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},dl=Object.freeze({__proto__:null,ArcCurve:cl,CatmullRomCurve3:wr,CubicBezierCurve:La,CubicBezierCurve3:hl,EllipseCurve:Tr,LineCurve:Da,LineCurve3:ul,QuadraticBezierCurve:Na,QuadraticBezierCurve3:Ua,SplineCurve:Fa}),fl=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new dl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Oa=class extends fl{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Da(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Na(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new La(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Fa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Tr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ar=class extends Oa{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Oa().fromJSON(s))}return this}};function j0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Af(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=im(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,h=l;for(let d=e;d<s;d+=e){let f=i[d],m=i[d+1];f<o&&(o=f),m<l&&(l=m),f>u&&(u=f),m>h&&(h=m)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Ba(r,a,e,o,l,c,0),a}function Af(i,t,e,n,s){let r;if(s===pm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Cd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Cd(a/n|0,i[a],i[a+1],r);return r&&Rr(r,r.next)&&(ka(r),r=r.next),r}function ws(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Rr(e,e.next)||ke(e.prev,e,e.next)===0)){if(ka(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ba(i,t,e,n,s,r,a){if(!i)return;!a&&r&&lm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?tm(i,n,s,r):Q0(i)){t.push(l.i,i.i,c.i),ka(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=em(ws(i),t),Ba(i,t,e,n,s,r,2)):a===2&&nm(i,t,e,n,s,r):Ba(ws(i),t,e,n,s,r,1);break}}}function Q0(i){let t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&oa(s,o,r,l,a,c,m.x,m.y)&&ke(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function tm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ke(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(u,h,d),x=Math.max(o,l,c),g=Math.max(u,h,d),p=Th(f,m,t,e,n),y=Th(x,g,t,e,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=p&&M&&M.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&oa(o,u,l,h,c,d,v.x,v.y)&&ke(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&oa(o,u,l,h,c,d,M.x,M.y)&&ke(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&oa(o,u,l,h,c,d,v.x,v.y)&&ke(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&oa(o,u,l,h,c,d,M.x,M.y)&&ke(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function em(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Rr(n,s)&&Cf(n,e,e.next,s)&&za(n,s)&&za(s,n)&&(t.push(n.i,e.i,s.i),ka(e),ka(e.next),e=i=s),e=e.next}while(e!==i);return ws(e)}function nm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&um(a,o)){let l=Pf(a,o);a=ws(a,a.next),l=ws(l,l.next),Ba(a,t,e,n,s,r,0),Ba(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function im(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Af(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(hm(c))}s.sort(sm);for(let r=0;r<s.length;r++)e=rm(s[r],e);return e}function sm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function rm(i,t){let e=am(i,t);if(!e)return t;let n=Pf(e,i);return ws(n,n.next),ws(e,e.next)}function am(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Rr(i,e))return e;do{if(Rr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Rf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);za(e,i)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&om(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function om(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function lm(i,t,e,n){let s=i;do s.z===0&&(s.z=Th(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cm(s)}function cm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Th(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function hm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Rf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function oa(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Rf(i,t,e,n,s,r,a,o)}function um(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!dm(i,t)&&(za(i,t)&&za(t,i)&&fm(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||Rr(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Rr(i,t){return i.x===t.x&&i.y===t.y}function Cf(i,t,e,n){let s=Vo(ke(i,t,e)),r=Vo(ke(i,t,n)),a=Vo(ke(e,n,i)),o=Vo(ke(e,n,t));return!!(s!==r&&a!==o||s===0&&Go(i,e,t)||r===0&&Go(i,n,t)||a===0&&Go(e,i,n)||o===0&&Go(e,t,n))}function Go(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Vo(i){return i>0?1:i<0?-1:0}function dm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Cf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function za(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function fm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Pf(i,t){let e=wh(i.i,i.x,i.y),n=wh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cd(i,t,e,n){let s=wh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ka(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ah=class{static triangulate(t,e,n=2){return j0(t,e,n)}},Ss=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Pd(t),Id(n,t);let a=t.length;e.forEach(Pd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Id(n,e[l]);let o=Ah.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Pd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Id(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ha=class i extends Ze{constructor(t=new Ar([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:mm,v,M=!1,A,w,_,E;if(p){v=p.getSpacedPoints(u),M=!0,d=!1;let it=p.isCatmullRomCurve3?p.closed:!1;A=p.computeFrenetFrames(u,it),w=new D,_=new D,E=new D}d||(g=0,f=0,m=0,x=0);let O=o.extractPoints(c),I=O.shape,U=O.holes;if(!Ss.isClockWise(I)){I=I.reverse();for(let it=0,pt=U.length;it<pt;it++){let ut=U[it];Ss.isClockWise(ut)&&(U[it]=ut.reverse())}}function q(it){let ut=10000000000000001e-36,Ct=it[0];for(let vt=1;vt<=it.length;vt++){let ee=vt%it.length,Gt=it[ee],de=Gt.x-Ct.x,pe=Gt.y-Ct.y,Me=de*de+pe*pe,F=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(Ct.x),Math.abs(Ct.y)),Xe=ut*F*F;if(Me<=Xe){it.splice(ee,1),vt--;continue}Ct=Gt}}q(I),U.forEach(q);let L=U.length,W=I;for(let it=0;it<L;it++){let pt=U[it];I=I.concat(pt)}function Z(it,pt,ut){return pt||$t("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(pt,ut)}let X=I.length;function ot(it,pt,ut){let Ct,vt,ee,Gt=it.x-pt.x,de=it.y-pt.y,pe=ut.x-it.x,Me=ut.y-it.y,F=Gt*Gt+de*de,Xe=Gt*Me-de*pe;if(Math.abs(Xe)>Number.EPSILON){let le=Math.sqrt(F),we=Math.sqrt(pe*pe+Me*Me),xt=pt.x-de/le,He=pt.y+Gt/le,Yt=ut.x-Me/we,jt=ut.y+pe/we,R=((Yt-xt)*Me-(jt-He)*pe)/(Gt*Me-de*pe);Ct=xt+Gt*R-it.x,vt=He+de*R-it.y;let S=Ct*Ct+vt*vt;if(S<=2)return new rt(Ct,vt);ee=Math.sqrt(S/2)}else{let le=!1;Gt>Number.EPSILON?pe>Number.EPSILON&&(le=!0):Gt<-Number.EPSILON?pe<-Number.EPSILON&&(le=!0):Math.sign(de)===Math.sign(Me)&&(le=!0),le?(Ct=-de,vt=Gt,ee=Math.sqrt(F)):(Ct=Gt,vt=de,ee=Math.sqrt(F/2))}return new rt(Ct/ee,vt/ee)}let J=[];for(let it=0,pt=W.length,ut=pt-1,Ct=it+1;it<pt;it++,ut++,Ct++)ut===pt&&(ut=0),Ct===pt&&(Ct=0),J[it]=ot(W[it],W[ut],W[Ct]);let nt=[],st,It=J.concat();for(let it=0,pt=L;it<pt;it++){let ut=U[it];st=[];for(let Ct=0,vt=ut.length,ee=vt-1,Gt=Ct+1;Ct<vt;Ct++,ee++,Gt++)ee===vt&&(ee=0),Gt===vt&&(Gt=0),st[Ct]=ot(ut[Ct],ut[ee],ut[Gt]);nt.push(st),It=It.concat(st)}let Zt;if(g===0)Zt=Ss.triangulateShape(W,U);else{let it=[],pt=[];for(let ut=0;ut<g;ut++){let Ct=ut/g,vt=f*Math.cos(Ct*Math.PI/2),ee=m*Math.sin(Ct*Math.PI/2)+x;for(let Gt=0,de=W.length;Gt<de;Gt++){let pe=Z(W[Gt],J[Gt],ee);qt(pe.x,pe.y,-vt),Ct===0&&it.push(pe)}for(let Gt=0,de=L;Gt<de;Gt++){let pe=U[Gt];st=nt[Gt];let Me=[];for(let F=0,Xe=pe.length;F<Xe;F++){let le=Z(pe[F],st[F],ee);qt(le.x,le.y,-vt),Ct===0&&Me.push(le)}Ct===0&&pt.push(Me)}}Zt=Ss.triangulateShape(it,pt)}let $=Zt.length,St=m+x;for(let it=0;it<X;it++){let pt=d?Z(I[it],It[it],St):I[it];M?(_.copy(A.normals[0]).multiplyScalar(pt.x),w.copy(A.binormals[0]).multiplyScalar(pt.y),E.copy(v[0]).add(_).add(w),qt(E.x,E.y,E.z)):qt(pt.x,pt.y,0)}for(let it=1;it<=u;it++)for(let pt=0;pt<X;pt++){let ut=d?Z(I[pt],It[pt],St):I[pt];M?(_.copy(A.normals[it]).multiplyScalar(ut.x),w.copy(A.binormals[it]).multiplyScalar(ut.y),E.copy(v[it]).add(_).add(w),qt(E.x,E.y,E.z)):qt(ut.x,ut.y,h/u*it)}for(let it=g-1;it>=0;it--){let pt=it/g,ut=f*Math.cos(pt*Math.PI/2),Ct=m*Math.sin(pt*Math.PI/2)+x;for(let vt=0,ee=W.length;vt<ee;vt++){let Gt=Z(W[vt],J[vt],Ct);qt(Gt.x,Gt.y,h+ut)}for(let vt=0,ee=U.length;vt<ee;vt++){let Gt=U[vt];st=nt[vt];for(let de=0,pe=Gt.length;de<pe;de++){let Me=Z(Gt[de],st[de],Ct);M?qt(Me.x,Me.y+v[u-1].y,v[u-1].x+ut):qt(Me.x,Me.y,h+ut)}}}Lt(),Xt();function Lt(){let it=s.length/3;if(d){let pt=0,ut=X*pt;for(let Ct=0;Ct<$;Ct++){let vt=Zt[Ct];Pe(vt[2]+ut,vt[1]+ut,vt[0]+ut)}pt=u+g*2,ut=X*pt;for(let Ct=0;Ct<$;Ct++){let vt=Zt[Ct];Pe(vt[0]+ut,vt[1]+ut,vt[2]+ut)}}else{for(let pt=0;pt<$;pt++){let ut=Zt[pt];Pe(ut[2],ut[1],ut[0])}for(let pt=0;pt<$;pt++){let ut=Zt[pt];Pe(ut[0]+X*u,ut[1]+X*u,ut[2]+X*u)}}n.addGroup(it,s.length/3-it,0)}function Xt(){let it=s.length/3,pt=0;bt(W,pt),pt+=W.length;for(let ut=0,Ct=U.length;ut<Ct;ut++){let vt=U[ut];bt(vt,pt),pt+=vt.length}n.addGroup(it,s.length/3-it,1)}function bt(it,pt){let ut=it.length;for(;--ut>=0;){let Ct=ut,vt=ut-1;vt<0&&(vt=it.length-1);for(let ee=0,Gt=u+g*2;ee<Gt;ee++){let de=X*ee,pe=X*(ee+1),Me=pt+Ct+de,F=pt+vt+de,Xe=pt+vt+pe,le=pt+Ct+pe;Jt(Me,F,Xe,le)}}}function qt(it,pt,ut){l.push(it),l.push(pt),l.push(ut)}function Pe(it,pt,ut){re(it),re(pt),re(ut);let Ct=s.length/3,vt=y.generateTopUV(n,s,Ct-3,Ct-2,Ct-1);ue(vt[0]),ue(vt[1]),ue(vt[2])}function Jt(it,pt,ut,Ct){re(it),re(pt),re(Ct),re(pt),re(ut),re(Ct);let vt=s.length/3,ee=y.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);ue(ee[0]),ue(ee[1]),ue(ee[3]),ue(ee[1]),ue(ee[2]),ue(ee[3])}function re(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function ue(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return gm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new dl[s.type]().fromJSON(s)),new i(n,t.options)}},mm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new rt(r,a),new rt(o,l),new rt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-h),new rt(d,1-m),new rt(x,1-p)]:[new rt(o,1-l),new rt(u,1-h),new rt(f,1-m),new rt(g,1-p)]}};function gm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Cr=class i extends Ze{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,h=new D,d=new rt,f=new D,m=new D,x=new D,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let y=0;y<=e;y++){let v=n+y*u*s,M=Math.sin(v),A=Math.cos(v);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*M,h.y=t[w].y,h.z=t[w].x*A,a.push(h.x,h.y,h.z),d.x=y/e,d.y=w/(t.length-1),o.push(d.x,d.y);let _=l[3*w+0]*M,E=l[3*w+1],O=l[3*w+0]*A;c.push(_,E,O)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let M=v+y*t.length,A=M,w=M+t.length,_=M+t.length+1,E=M+1;r.push(A,w,E),r.push(_,E,w)}this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("uv",new fe(o,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Fn=class i extends Ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let y=p*d-a;for(let v=0;v<c;v++){let M=v*h-r;m.push(M,-y,0),x.push(0,0,1),g.push(v/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let v=y+c*p,M=y+c*(p+1),A=y+1+c*(p+1),w=y+1+c*p;f.push(v,M,w),f.push(M,A,w)}this.setIndex(f),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Pr=class i extends Ze{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=t,d=(e-t)/s,f=new D,m=new rt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*a;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,u.push(m.x,m.y)}h+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let y=p+g,v=y,M=y+n+1,A=y+n+2,w=y+1;o.push(v,M,w),o.push(M,A,w)}}this.setIndex(o),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var En=class i extends Ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new D,d=new D,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],v=p/n,M=a+v*o,A=t*Math.cos(M),w=Math.sqrt(t*t-A*A),_=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let O=E/e,I=s+O*r;h.x=-w*Math.cos(I),h.y=A,h.z=w*Math.sin(I),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(O+_,1-v),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let v=u[p][y+1],M=u[p][y],A=u[p+1][y],w=u[p+1][y+1];(p!==0||a>0)&&f.push(v,M,w),(p!==n-1||l<Math.PI)&&f.push(M,A,w)}this.setIndex(f),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ve=class i extends Ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new D,f=new D,m=new D;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let p=0;p<=s;p++){let y=p/s*r;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),m.subVectors(f,d).normalize(),u.push(m.x,m.y,m.z),h.push(p/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let p=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,v=(s+1)*(x-1)+g,M=(s+1)*x+g;l.push(p,y,M),l.push(y,v,M)}this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ga=class i extends Ze{constructor(t=new Ua(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new rt,u=new D,h=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function x(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),y(),p()}function g(v){u=t.getPointAt(v/e,u);let M=a.normals[v],A=a.binormals[v];for(let w=0;w<=s;w++){let _=w/s*Math.PI*2,E=Math.sin(_),O=-Math.cos(_);l.x=O*M.x+E*A.x,l.y=O*M.y+E*A.y,l.z=O*M.z+E*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function p(){for(let v=1;v<=e;v++)for(let M=1;M<=s;M++){let A=(s+1)*(v-1)+(M-1),w=(s+1)*v+(M-1),_=(s+1)*v+M,E=(s+1)*(v-1)+M;m.push(A,w,E),m.push(w,_,E)}}function y(){for(let v=0;v<=e;v++)for(let M=0;M<=s;M++)c.x=v/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new dl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ld(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ld(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=Ns(i[e]);for(let s in n)t[s]=n[s]}return t}function Ld(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _m(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ru(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var If={clone:Ns,merge:gn},xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=_m(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pl=class extends ui{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ht=class extends hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},As=class extends Ht{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ml=class extends hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gl=class extends hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function pr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Wo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_l=class extends is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vh,endingEnd:vh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sh:r=t,o=2*e-n;break;case bh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sh:a=t,l=2*n-e;break;case bh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*x+.5*m,M=f*g-f*x;for(let A=0;A!==o;++A)r[A]=p*a[u+A]+y*a[c+A]+v*a[l+A]+M*a[h+A];return r}},xl=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},yl=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ml=class extends is{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-e)/(s-e),x=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*m;return r}let d=o*2,f=t-1;for(let m=0;m!==o;++m){let x=a[c+m],g=a[l+m],p=f*d+m*2,y=h[p],v=h[p+1],M=t*d+m*2,A=u[M],w=u[M+1],_=vm(n,e,y,A,s);r[m]=Lf(_,x,v,w,g)}return r}};function Lf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Mm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function vm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Lf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Mm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var On=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=pr(e,this.TimeBufferType),this.values=pr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:pr(t.times,Array),values:pr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Wo(t.settings)&&(n.settings={inTangents:pr(t.settings.inTangents,Array),outTangents:pr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ml(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ha:e=this.InterpolantFactoryMethodDiscrete;break;case il:e=this.InterpolantFactoryMethodLinear;break;case Yo:e=this.InterpolantFactoryMethodSmooth;break;case Mh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return il;case this.InterpolantFactoryMethodSmooth:return Yo;case this.InterpolantFactoryMethodBezier:return Mh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Wo(this.settings)&&(Dd(this.settings.inTangents,t),Dd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Wo(this.settings)&&(Nd(this.settings.inTangents,t),Nd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){$t("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&E0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let x=e[h+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Dd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Nd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=il;var ss=class extends On{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=ha;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};vl.prototype.ValueTypeName="color";var Sl=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Sl.prototype.ValueTypeName="number";var bl=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)ci.slerpFlat(r,0,a,c-o,a,c,l);return r}},Va=class extends On{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};Va.prototype.ValueTypeName="quaternion";Va.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends On{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=ha;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};El.prototype.ValueTypeName="vector";var Tl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new Tl,wl=class{constructor(t){this.manager=t!==void 0?t:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rs=class extends Ce{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Wa=class extends Rs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},yh=new be,Ud=new D,Fd=new D,Ir=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ud),Fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){yh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(yh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===yr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(yh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xo=new D,qo=new ci,ai=new D,Xa=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xo,qo,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,qo,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Xo,qo,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,qo,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},es=new D,Od=new rt,Bd=new rt,cn=class extends Xa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ma*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(Zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(es.x,es.y).multiplyScalar(-t/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-t/es.z)}getViewSize(t,e){return this.getViewBounds(t,Od,Bd),e.subVectors(Bd,Od)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Rh=class extends Ir{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=ma*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},qa=class extends Rs{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Rh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Ch=class extends Ir{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},Ya=class extends Rs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ch}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Za=class extends Xa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ph=class extends Ir{constructor(){super(new Za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ja=class extends Rs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Ph}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var mr=-90,gr=1,Lr=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(mr,gr,t,e);s.layers=this.layers,this.add(s);let r=new cn(mr,gr,t,e);r.layers=this.layers,this.add(r);let a=new cn(mr,gr,t,e);a.layers=this.layers,this.add(a);let o=new cn(mr,gr,t,e);o.layers=this.layers,this.add(o);let l=new cn(mr,gr,t,e);l.layers=this.layers,this.add(l);let c=new cn(mr,gr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Al=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var au="\\[\\]\\.:\\/",Sm=new RegExp("["+au+"]","g"),ou="[^"+au+"]",bm="[^"+au.replace("\\.","")+"]",Em=/((?:WC+[\/:])*)/.source.replace("WC",ou),Tm=/(WCOD+)?/.source.replace("WCOD",bm),wm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),Am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),Rm=new RegExp("^"+Em+Tm+wm+Am+"$"),Cm=["material","materials","bones","map"],Ih=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sm,"")}static parseTrackName(t){let e=Rm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Ih;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x1=new Float32Array(1);var Lh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function lu(i,t,e,n){let s=Pm(n);switch(e){case $h:return i*t;case Nl:return i*t/s.components*s.byteLength;case Ul:return i*t/s.components*s.byteLength;case os:return i*t*2/s.components*s.byteLength;case Fl:return i*t*2/s.components*s.byteLength;case jh:return i*t*3/s.components*s.byteLength;case ii:return i*t*4/s.components*s.byteLength;case Ol:return i*t*4/s.components*s.byteLength;case ja:case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:case Hl:return Math.max(i,16)*Math.max(t,8)/4;case Bl:case kl:return Math.max(i,8)*Math.max(t,8)/2;case Gl:case Vl:case Xl:case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wl:case no:case Yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case lc:case cc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case uc:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case io:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pm(i){switch(i){case Pn:case Yh:return{byteLength:1,components:1};case Fr:case Zh:case ni:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case ei:case Il:case qn:return{byteLength:4,components:1};case Jh:case Kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ep(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lm(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],x=h[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nm=`#ifdef USE_ALPHAHASH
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
#endif`,Um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zm=`#ifdef USE_AOMAP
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
#endif`,km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hm=`#ifdef USE_BATCHING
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
#endif`,Gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qm=`#ifdef USE_IRIDESCENCE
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
#endif`,Ym=`#ifdef USE_BUMPMAP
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ng=`#define PI 3.141592653589793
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
} // validated`,ig=`vec3 transformedNormal = objectNormal;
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
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yg=`#ifdef USE_GRADIENTMAP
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
}`,Mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cg=`PhysicalMaterial material;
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
#endif`,Pg=`uniform sampler2D dfgLUT;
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
}`,Ig=`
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,Vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,e_=`#ifdef USE_NORMALMAP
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
#endif`,n_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,__=`float getShadowMask() {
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
}`,x_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y_=`#ifdef USE_SKINNING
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
#endif`,M_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v_=`#ifdef USE_SKINNING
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
#endif`,S_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w_=`#ifdef USE_TRANSMISSION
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
#endif`,A_=`#ifdef USE_TRANSMISSION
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D_=`uniform sampler2D t2D;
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
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U_=`uniform float backgroundBlurriness;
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
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B_=`#include <common>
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
}`,z_=`#if DEPTH_PACKING == 3200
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
}`,k_=`#define DISTANCE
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
}`,H_=`#define DISTANCE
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
}`,G_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`uniform float scale;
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
}`,X_=`uniform vec3 diffuse;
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
}`,q_=`#include <common>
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
}`,Y_=`uniform vec3 diffuse;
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
}`,Z_=`#define LAMBERT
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
}`,J_=`#define LAMBERT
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
}`,K_=`#define MATCAP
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
}`,$_=`#define MATCAP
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
}`,j_=`#define NORMAL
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
}`,Q_=`#define NORMAL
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
}`,tx=`#define PHONG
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
}`,ex=`#define PHONG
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
}`,nx=`#define STANDARD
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
}`,ix=`#define STANDARD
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
}`,sx=`#define TOON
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
}`,rx=`#define TOON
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
}`,ax=`uniform float size;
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
}`,ox=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,cx=`uniform vec3 color;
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
}`,hx=`uniform float rotation;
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
}`,ux=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Dm,alphahash_pars_fragment:Nm,alphamap_fragment:Um,alphamap_pars_fragment:Fm,alphatest_fragment:Om,alphatest_pars_fragment:Bm,aomap_fragment:zm,aomap_pars_fragment:km,batching_pars_vertex:Hm,batching_vertex:Gm,begin_vertex:Vm,beginnormal_vertex:Wm,bsdfs:Xm,iridescence_fragment:qm,bumpmap_pars_fragment:Ym,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:Km,clipping_planes_vertex:$m,color_fragment:jm,color_pars_fragment:Qm,color_pars_vertex:tg,color_vertex:eg,common:ng,defaultnormal_vertex:ig,displacementmap_pars_vertex:sg,displacementmap_vertex:rg,emissivemap_fragment:ag,emissivemap_pars_fragment:og,colorspace_fragment:lg,colorspace_pars_fragment:cg,envmap_fragment:hg,envmap_common_pars_fragment:ug,envmap_pars_fragment:dg,envmap_pars_vertex:fg,envmap_physical_pars_fragment:Eg,envmap_vertex:pg,fog_vertex:mg,fog_pars_vertex:gg,fog_fragment:_g,fog_pars_fragment:xg,gradientmap_pars_fragment:yg,lightmap_pars_fragment:Mg,lights_lambert_fragment:vg,lights_lambert_pars_fragment:Sg,lights_pars_begin:bg,lights_toon_fragment:Tg,lights_toon_pars_fragment:wg,lights_phong_fragment:Ag,lights_phong_pars_fragment:Rg,lights_physical_fragment:Cg,lights_physical_pars_fragment:Pg,lights_fragment_begin:Ig,lights_fragment_maps:Lg,lights_fragment_end:Dg,lightprobes_pars_fragment:Ng,logdepthbuf_fragment:Ug,logdepthbuf_pars_fragment:Fg,logdepthbuf_pars_vertex:Og,logdepthbuf_vertex:Bg,map_fragment:zg,map_pars_fragment:kg,map_particle_fragment:Hg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Vg,metalnessmap_pars_fragment:Wg,morphinstance_vertex:Xg,morphcolor_vertex:qg,morphnormal_vertex:Yg,morphtarget_pars_vertex:Zg,morphtarget_vertex:Jg,normal_fragment_begin:Kg,normal_fragment_maps:$g,normal_pars_fragment:jg,normal_pars_vertex:Qg,normal_vertex:t_,normalmap_pars_fragment:e_,clearcoat_normal_fragment_begin:n_,clearcoat_normal_fragment_maps:i_,clearcoat_pars_fragment:s_,iridescence_pars_fragment:r_,opaque_fragment:a_,packing:o_,premultiplied_alpha_fragment:l_,project_vertex:c_,dithering_fragment:h_,dithering_pars_fragment:u_,roughnessmap_fragment:d_,roughnessmap_pars_fragment:f_,shadowmap_pars_fragment:p_,shadowmap_pars_vertex:m_,shadowmap_vertex:g_,shadowmask_pars_fragment:__,skinbase_vertex:x_,skinning_pars_vertex:y_,skinning_vertex:M_,skinnormal_vertex:v_,specularmap_fragment:S_,specularmap_pars_fragment:b_,tonemapping_fragment:E_,tonemapping_pars_fragment:T_,transmission_fragment:w_,transmission_pars_fragment:A_,uv_pars_fragment:R_,uv_pars_vertex:C_,uv_vertex:P_,worldpos_vertex:I_,background_vert:L_,background_frag:D_,backgroundCube_vert:N_,backgroundCube_frag:U_,cube_vert:F_,cube_frag:O_,depth_vert:B_,depth_frag:z_,distance_vert:k_,distance_frag:H_,equirect_vert:G_,equirect_frag:V_,linedashed_vert:W_,linedashed_frag:X_,meshbasic_vert:q_,meshbasic_frag:Y_,meshlambert_vert:Z_,meshlambert_frag:J_,meshmatcap_vert:K_,meshmatcap_frag:$_,meshnormal_vert:j_,meshnormal_frag:Q_,meshphong_vert:tx,meshphong_frag:ex,meshphysical_vert:nx,meshphysical_frag:ix,meshtoon_vert:sx,meshtoon_frag:rx,points_vert:ax,points_frag:ox,shadow_vert:lx,shadow_frag:cx,sprite_vert:hx,sprite_frag:ux},Tt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},pi={basic:{uniforms:gn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:gn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:gn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:gn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:gn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new kt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:gn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:gn([Tt.points,Tt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:gn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:gn([Tt.common,Tt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:gn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:gn([Tt.sprite,Tt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:gn([Tt.common,Tt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:gn([Tt.lights,Tt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};pi.physical={uniforms:gn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var gc={r:0,b:0,g:0},dx=new be,np=new Qt;np.set(-1,0,0,0,1,0,0,0,1);function fx(i,t,e,n,s,r){let a=new kt(0),o=s===!0?0:1,l,c,u=null,h=0,d=null;function f(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let M=y.backgroundBlurriness>0;v=t.get(v,M)}return v}function m(y){let v=!1,M=f(y);M===null?g(a,o):M&&M.isColor&&(g(M,1),v=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,v){let M=f(v);M&&M.isCubeTexture?(c===void 0&&(c=new Pt(new mn(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:Ns(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dx.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(np),c.material.toneMapped=_e.getTransfer(M.colorSpace)!==Se,(u!==M||h!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Pt(new Fn(2,2),new ui({name:"BackgroundMaterial",uniforms:Ns(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=_e.getTransfer(M.colorSpace)!==Se,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,v){y.getRGB(gc,ru(i)),e.buffers.color.setClear(gc.r,gc.g,gc.b,v,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),o=v,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:m,addToRenderList:x,dispose:p}}function px(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(U,B,q,L,W){let Z=!1,X=h(U,L,q,B);r!==X&&(r=X,c(r.object)),Z=f(U,L,q,W),Z&&m(U,L,q,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,M(U,B,q,L),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function h(U,B,q,L){let W=L.wireframe===!0,Z=n[B.id];Z===void 0&&(Z={},n[B.id]=Z);let X=U.isInstancedMesh===!0?U.id:0,ot=Z[X];ot===void 0&&(ot={},Z[X]=ot);let J=ot[q.id];J===void 0&&(J={},ot[q.id]=J);let nt=J[W];return nt===void 0&&(nt=d(l()),J[W]=nt),nt}function d(U){let B=[],q=[],L=[];for(let W=0;W<e;W++)B[W]=0,q[W]=0,L[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:q,attributeDivisors:L,object:U,attributes:{},index:null}}function f(U,B,q,L){let W=r.attributes,Z=B.attributes,X=0,ot=q.getAttributes();for(let J in ot)if(ot[J].location>=0){let st=W[J],It=Z[J];if(It===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(It=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(It=U.instanceColor)),st===void 0||st.attribute!==It||It&&st.data!==It.data)return!0;X++}return r.attributesNum!==X||r.index!==L}function m(U,B,q,L){let W={},Z=B.attributes,X=0,ot=q.getAttributes();for(let J in ot)if(ot[J].location>=0){let st=Z[J];st===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(st=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(st=U.instanceColor));let It={};It.attribute=st,st&&st.data&&(It.data=st.data),W[J]=It,X++}r.attributes=W,r.attributesNum=X,r.index=L}function x(){let U=r.newAttributes;for(let B=0,q=U.length;B<q;B++)U[B]=0}function g(U){p(U,0)}function p(U,B){let q=r.newAttributes,L=r.enabledAttributes,W=r.attributeDivisors;q[U]=1,L[U]===0&&(i.enableVertexAttribArray(U),L[U]=1),W[U]!==B&&(i.vertexAttribDivisor(U,B),W[U]=B)}function y(){let U=r.newAttributes,B=r.enabledAttributes;for(let q=0,L=B.length;q<L;q++)B[q]!==U[q]&&(i.disableVertexAttribArray(q),B[q]=0)}function v(U,B,q,L,W,Z,X){X===!0?i.vertexAttribIPointer(U,B,q,W,Z):i.vertexAttribPointer(U,B,q,L,W,Z)}function M(U,B,q,L){x();let W=L.attributes,Z=q.getAttributes(),X=B.defaultAttributeValues;for(let ot in Z){let J=Z[ot];if(J.location>=0){let nt=W[ot];if(nt===void 0&&(ot==="instanceMatrix"&&U.instanceMatrix&&(nt=U.instanceMatrix),ot==="instanceColor"&&U.instanceColor&&(nt=U.instanceColor)),nt!==void 0){let st=nt.normalized,It=nt.itemSize,Zt=t.get(nt);if(Zt===void 0)continue;let $=Zt.buffer,St=Zt.type,Lt=Zt.bytesPerElement,Xt=St===i.INT||St===i.UNSIGNED_INT||nt.gpuType===Il;if(nt.isInterleavedBufferAttribute){let bt=nt.data,qt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Pe=nt.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Jt=0;Jt<J.locationSize;Jt++)p(J.location+Jt,bt.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Jt=0;Jt<J.locationSize;Jt++)g(J.location+Jt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Jt=0;Jt<J.locationSize;Jt++)v(J.location+Jt,It/J.locationSize,St,st,qt*Lt,(Pe+It/J.locationSize*Jt)*Lt,Xt)}else{if(nt.isInstancedBufferAttribute){for(let bt=0;bt<J.locationSize;bt++)p(J.location+bt,nt.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let bt=0;bt<J.locationSize;bt++)g(J.location+bt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let bt=0;bt<J.locationSize;bt++)v(J.location+bt,It/J.locationSize,St,st,It*Lt,It/J.locationSize*bt*Lt,Xt)}}else if(X!==void 0){let st=X[ot];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(J.location,st);break;case 3:i.vertexAttrib3fv(J.location,st);break;case 4:i.vertexAttrib4fv(J.location,st);break;default:i.vertexAttrib1fv(J.location,st)}}}}y()}function A(){O();for(let U in n){let B=n[U];for(let q in B){let L=B[q];for(let W in L){let Z=L[W];for(let X in Z)u(Z[X].object),delete Z[X];delete L[W]}}delete n[U]}}function w(U){if(n[U.id]===void 0)return;let B=n[U.id];for(let q in B){let L=B[q];for(let W in L){let Z=L[W];for(let X in Z)u(Z[X].object),delete Z[X];delete L[W]}}delete n[U.id]}function _(U){for(let B in n){let q=n[B];for(let L in q){let W=q[L];if(W[U.id]===void 0)continue;let Z=W[U.id];for(let X in Z)u(Z[X].object),delete Z[X];delete W[U.id]}}}function E(U){for(let B in n){let q=n[B],L=U.isInstancedMesh===!0?U.id:0,W=q[L];if(W!==void 0){for(let Z in W){let X=W[Z];for(let ot in X)u(X[ot].object),delete X[ot];delete W[Z]}delete q[L],Object.keys(q).length===0&&delete n[B]}}}function O(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function mx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function gx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ii&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Pn&&_!==qn&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Kt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,maxSamples:A,samples:w}}function _x(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ti,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let y=r?0:n,v=y*4,M=p.clippingState||null;l.value=M,M=u(m,d,v,f);for(let A=0;A!==v;++A)M[A]=e[A];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,M=f;v!==x;++v,M+=4)a.copy(h[v]).applyMatrix4(y,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var ao=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ra(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mn(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Ps});r.uniforms.tEquirect.value=e;let a=new Pt(s,r),o=e.minFilter;return e.minFilter===Fi&&(e.minFilter=vn),new Lr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Nf=256,xx=3,yx=20,ip=256,sp=16,Mx=3,vx=new D,Sx=new kt,xc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Lr(1,10,null),this._boxMesh=new Pt(new mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=vx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Sx));let g=new Lr(n,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Nf,Sf(t))}_fromTexture(t,e){t.mapping===Ls||t.mapping===Ur?this._setSize(t.image.length===0?Nf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Uf(t,!1,!1),n=Math.log2(t)-xx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Uf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ls||t.mapping===Ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=Of()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ff()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bx(),this._integrationMaterial=Ex());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/sp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Mx)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ip*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Tx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Uf(i,t,e){return new ao(i,{minFilter:Fi,generateMipmaps:t,type:ni,colorSpace:ua,depthBuffer:e})}function oo(i,t,e){return new ui({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:Tn,blending:Ps,depthTest:!1,depthWrite:!1})}function bx(){return oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ip}u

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
	`)}function Ex(){return oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sp}},`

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
	`)}function Tx(){return oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yx}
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
	`)}function Ff(){return oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Of(){return oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Rl||f===Cl)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new ao(m.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Rl||f===Cl,x=f===Ls||f===Ur;if(m||x){let g=e.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new xc(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return m&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new xc(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,f){return f===Rl?d.mapping=Ls:f===Cl&&(d.mapping=Ur),d}function l(d){let f=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Ax(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&bs("WebGLRenderer: "+n+" extension not supported."),s}}}function Rx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(m){let x=m.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function h(m){let x=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let y=x!==null?x.array.length:g.array.length/3-1,v=g.count>=65535?va:Ma,M=new v(Math.ceil(y/3)*6,1),A=M.array;if(x!==null){let _=x.array;p=x.version;for(let E=0,O=0;E<y;E+=3){let I=_[E+0],U=_[E+1],B=_[E+2];A[O++]=I,A[O++]=U,A[O++]=U,A[O++]=B,A[O++]=B,A[O++]=I}}else{p=g.version;for(let _=0,E=0;_<y;_+=3){let O=_+0,I=_+1,U=_+2;A[E++]=O,A[E++]=I,A[E++]=I,A[E++]=U,A[E++]=U,A[E++]=O}}M.version=p;let w=r.get(m);w&&t.remove(w),r.set(m,M)}function d(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&h(m)}else h(m);return r.get(m)}function f(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Cx(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),e.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),e.update(d,n,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Px(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ix(i,t,e){let n=new WeakMap,s=new Fe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let O=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let M=o.attributes.position.count*v,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*A*4*h),_=new ga(w,M,A,h);_.type=qn,_.needsUpdate=!0;let E=v*4;for(let I=0;I<h;I++){let U=g[I],B=p[I],q=y[I],L=M*A*4*I;for(let W=0;W<U.count;W++){let Z=W*E;f===!0&&(s.fromBufferAttribute(U,W),w[L+Z+0]=s.x,w[L+Z+1]=s.y,w[L+Z+2]=s.z,w[L+Z+3]=0),m===!0&&(s.fromBufferAttribute(B,W),w[L+Z+4]=s.x,w[L+Z+5]=s.y,w[L+Z+6]=s.z,w[L+Z+7]=0),x===!0&&(s.fromBufferAttribute(q,W),w[L+Z+8]=s.x,w[L+Z+9]=s.y,w[L+Z+10]=s.z,w[L+Z+11]=q.itemSize===4?s.w:1)}}d={count:h,texture:_,size:new rt(M,A)},n.set(o,d),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Lx(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Dx={[kh]:"LINEAR_TONE_MAPPING",[Hh]:"REINHARD_TONE_MAPPING",[Gh]:"CINEON_TONE_MAPPING",[Ka]:"ACES_FILMIC_TONE_MAPPING",[Wh]:"AGX_TONE_MAPPING",[Xh]:"NEUTRAL_TONE_MAPPING",[Vh]:"CUSTOM_TONE_MAPPING"};function Nx(i,t,e,n,s,r){let a=new Nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ze;u.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new fe([0,2,0,0,2,0],2));let h=new pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Pt(u,h),f=new Za(-1,1,1,-1,0,1),m=null,x=null,g=!1,p,y=null,v=[],M=!1;this.setSize=function(A,w){a.setSize(A,w),o!==null&&o.setSize(A,w),l!==null&&l.setSize(A,w);for(let _=0;_<v.length;_++){let E=v[_];E.setSize&&E.setSize(A,w)}},this.setEffects=function(A){v=A,M=v.length>0&&v[0].isRenderPass===!0;let w=a.width,_=a.height;v.length>0&&o===null&&(o=new Nn(w,_,{type:ni,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(w,_,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&v.some(O=>O.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Ni(w,_),r===!0&&(c.format=Oi,c.type=Ds)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let O=0;O<v.length;O++){let I=v[O];I.setSize&&I.setSize(w,_),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(A,w){if(g||A.toneMapping===di&&v.length===0)return!1;if(y=w,w!==null){let _=w.width,E=w.height;(a.width!==_||a.height!==E)&&this.setSize(_,E)}return M===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=di,!0},this.hasRenderPass=function(){return M},this.end=function(A,w){A.toneMapping=p,g=!0;let _=a,E=o;for(let O=0;O<v.length;O++){let I=v[O];I.enabled!==!1&&(I.render(A,E,_,w),I.needsSwap!==!1&&(_=E,E=E===o?l:o))}if(m!==A.outputColorSpace||x!==A.toneMapping){m=A.outputColorSpace,x=A.toneMapping,h.defines={},_e.getTransfer(m)===Se&&(h.defines.SRGB_TRANSFER="");let O=Dx[x];O&&(h.defines[O]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(y),A.render(d,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var rp=new Sn,ap=new Ni(1,1),op=new Ca(1),lp=new ga,cp=new al,hp=new Ra,Bf=[],zf=[],kf=new Float32Array(16),Hf=new Float32Array(9),Gf=new Float32Array(4);function Br(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bf[s];if(r===void 0&&(r=new Float32Array(s),Bf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Mc(i,t){let e=zf[t];e===void 0&&(e=new Int32Array(t),zf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ux(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ke(e,n))return;Gf.set(n),i.uniformMatrix2fv(this.addr,!1,Gf),$e(e,n)}}function kx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ke(e,n))return;Hf.set(n),i.uniformMatrix3fv(this.addr,!1,Hf),$e(e,n)}}function Hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ke(e,n))return;kf.set(n),i.uniformMatrix4fv(this.addr,!1,kf),$e(e,n)}}function Gx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function qx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function vc(i){return i.version===0&&(i.compareFunction=eu,i.needsUpdate=!0),i}function Kx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vc(ap):r=rp,e.setTexture2D(t||r,s)}function $x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cp,s)}function jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vc(op):r=hp,e.setTextureCube(t||r,s)}function Qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||lp,s)}function ty(i){switch(i){case 5126:return Ux;case 35664:return Fx;case 35665:return Ox;case 35666:return Bx;case 35674:return zx;case 35675:return kx;case 35676:return Hx;case 5124:case 35670:return Gx;case 35667:case 35671:return Vx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return qx;case 36294:return Yx;case 36295:return Zx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return Qx}}function ey(i,t){i.uniform1fv(this.addr,t)}function ny(i,t){let e=Br(t,this.size,2);i.uniform2fv(this.addr,e)}function iy(i,t){let e=Br(t,this.size,3);i.uniform3fv(this.addr,e)}function sy(i,t){let e=Br(t,this.size,4);i.uniform4fv(this.addr,e)}function ry(i,t){let e=Br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ay(i,t){let e=Br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function oy(i,t){let e=Br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ly(i,t){i.uniform1iv(this.addr,t)}function cy(i,t){i.uniform2iv(this.addr,t)}function hy(i,t){i.uniform3iv(this.addr,t)}function uy(i,t){i.uniform4iv(this.addr,t)}function dy(i,t){i.uniform1uiv(this.addr,t)}function fy(i,t){i.uniform2uiv(this.addr,t)}function py(i,t){i.uniform3uiv(this.addr,t)}function my(i,t){i.uniform4uiv(this.addr,t)}function gy(i,t,e){let n=this.cache,s=t.length,r=Mc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=vc(ap):a=rp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function _y(i,t,e){let n=this.cache,s=t.length,r=Mc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||cp,r[a])}function xy(i,t,e){let n=this.cache,s=t.length,r=Mc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=vc(op):a=hp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function yy(i,t,e){let n=this.cache,s=t.length,r=Mc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||lp,r[a])}function My(i){switch(i){case 5126:return ey;case 35664:return ny;case 35665:return iy;case 35666:return sy;case 35674:return ry;case 35675:return ay;case 35676:return oy;case 5124:case 35670:return ly;case 35667:case 35671:return cy;case 35668:case 35672:return hy;case 35669:case 35673:return uy;case 5125:return dy;case 36294:return fy;case 36295:return py;case 36296:return my;case 35678:case 36198:case 36298:case 36306:case 35682:return gy;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return xy;case 36289:case 36303:case 36311:case 36292:return yy}}var uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ty(e.type)}},du=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=My(e.type)}},fu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},cu=/(\w+)(\])?(\[|\.)?/g;function Vf(i,t){i.seq.push(t),i.map[t.id]=t}function vy(i,t,e){let n=i.name,s=n.length;for(cu.lastIndex=0;;){let r=cu.exec(n),a=cu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vf(e,c===void 0?new uu(o,i,t):new du(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new fu(o),Vf(e,h)),e=h}}}var Or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);vy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Wf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Sy=37297,by=0;function Ey(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Xf=new Qt;function Ty(i){_e._getMatrix(Xf,_e.workingColorSpace,i);let t=`mat3( ${Xf.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case da:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ey(i.getShaderSource(t),o)}else return r}function wy(i,t){let e=Ty(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ay={[kh]:"Linear",[Hh]:"Reinhard",[Gh]:"Cineon",[Ka]:"ACESFilmic",[Wh]:"AgX",[Xh]:"Neutral",[Vh]:"Custom"};function Ry(i,t){let e=Ay[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _c=new D;function Cy(){_e.getLuminanceCoefficients(_c);let i=_c.x.toFixed(4),t=_c.y.toFixed(4),e=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Py(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Iy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ly(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ro(i){return i!==""}function Yf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dy=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(i){return i.replace(Dy,Ny)}function Ny(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return pu(e)}var Uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(i){return i.replace(Uy,Fy)}function Fy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Oy={[Cs]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function By(i){return Oy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zy={[Ur]:"ENVMAP_MODE_REFRACTION"};function ky(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hy={[zh]:"ENVMAP_BLENDING_MULTIPLY",[of]:"ENVMAP_BLENDING_MIX",[lf]:"ENVMAP_BLENDING_ADD"};function Gy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hy[i.combine]||"ENVMAP_BLENDING_NONE"}function Vy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=By(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ky(e),h=Gy(e),d=Py(e),f=Iy(r),m=s.createProgram(),x,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ro).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ro).join(`
`),g.length>0&&(g+=`
`)):(x=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),g=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?se.tonemapping_pars_fragment:"",e.toneMapping!==di?Ry("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,wy("linearToOutputTexel",e.outputColorSpace),Cy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ro).join(`
`)),a=pu(a),a=Yf(a,e),a=Zf(a,e),o=pu(o),o=Yf(o,e),o=Zf(o,e),a=Jf(a),o=Jf(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=p+x+a,v=p+g+o,M=Wf(s,s.VERTEX_SHADER,y),A=Wf(s,s.FRAGMENT_SHADER,v);s.attachShader(m,M),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(I){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(M)||"",q=s.getShaderInfoLog(A)||"",L=U.trim(),W=B.trim(),Z=q.trim(),X=!0,ot=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,A);else{let J=qf(s,M,"vertex"),nt=qf(s,A,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+J+`
`+nt)}else L!==""?Kt("WebGLProgram: Program Info Log:",L):(W===""||Z==="")&&(ot=!1);ot&&(I.diagnostics={runnable:X,programLog:L,vertexShader:{log:W,prefix:x},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(M),s.deleteShader(A),_=new Or(s,m),E=Ly(s,m)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(m,Sy)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=by++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=A,this}var Wy=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gu(t),e.set(t,n)),n}},gu=class{constructor(t){this.id=Wy++,this.code=t,this.usedTimes=0}};function Xy(i){return i===os||i===no||i===io}function qy(i,t,e,n,s,r){let a=new _a,o=new mu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,E,O,I,U,B){let q=I.fog,L=U.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=t.get(_.envMap||W,Z),ot=d[_.type],J=n.precision;_.precision!==null&&(J=n.getMaxPrecision(_.precision),J!==_.precision&&Kt("WebGLProgram.getParameters:",_.precision,"not supported, using",J,"instead."));let nt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,st=nt!==void 0?nt.length:0,It=0;L.morphAttributes.position!==void 0&&(It=1),L.morphAttributes.normal!==void 0&&(It=2),L.morphAttributes.color!==void 0&&(It=3);let Zt,$,St,Lt;if(ot){let Et=pi[ot];Zt=Et.vertexShader,$=Et.fragmentShader}else{Zt=_.vertexShader,$=_.fragmentShader;let Et=o.getVertexShaderStage(_),Te=o.getFragmentShaderStage(_);o.update(_,Et,Te),St=Et.id,Lt=Te.id}let Xt=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),qt=U.isInstancedMesh===!0,Pe=U.isBatchedMesh===!0,Jt=!!_.map,re=!!_.matcap,ue=!!X,it=ue&&X.isPMREMTexture===!0,pt=!!_.aoMap,ut=!!_.lightMap,Ct=!!_.bumpMap&&_.wireframe===!1,vt=!!_.normalMap,ee=!!_.displacementMap,Gt=!!_.emissiveMap,de=!!_.metalnessMap,pe=!!_.roughnessMap,Me=_.anisotropy>0,F=_.clearcoat>0,Xe=_.diffuseRoughness>0,le=_.dispersion>0,we=_.retroreflectivity>0,xt=_.iridescence>0,He=_.sheen>0,Yt=_.transmission>0,jt=Me&&!!_.anisotropyMap,R=F&&!!_.clearcoatMap,S=F&&!!_.clearcoatNormalMap,k=F&&!!_.clearcoatRoughnessMap,lt=Xe&&!!_.diffuseRoughnessMap,et=xt&&!!_.iridescenceMap,dt=xt&&!!_.iridescenceThicknessMap,yt=He&&!!_.sheenColorMap,j=He&&!!_.sheenRoughnessMap,Q=!!_.specularMap,mt=!!_.specularColorMap,P=!!_.specularIntensityMap,tt=Yt&&!!_.transmissionMap,K=Yt&&!!_.thicknessMap,gt=!!_.gradientMap,ht=!!_.alphaMap,ft=_.alphaTest>0,Vt=!!_.alphaHash,ie=!!_.extensions,ct=di;_.toneMapped&&(Xt===null||Xt.isXRRenderTarget===!0)&&(ct=i.toneMapping);let Wt=it?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,ne={shaderID:ot,shaderType:_.type,shaderName:_.name,vertexShader:Zt,fragmentShader:$,defines:_.defines,customVertexShaderID:St,customFragmentShaderID:Lt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:J,batching:Pe,batchingColor:Pe&&U._colorsTexture!==null,instancing:qt,instancingColor:qt&&U.instanceColor!==null,instancingMorph:qt&&U.morphTexture!==null,outputColorSpace:Xt===null?i.outputColorSpace:Xt.isXRRenderTarget===!0?Xt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Jt,matcap:re,envMap:ue,envMapMode:ue&&X.mapping,envMapPMREM:it,envMapMaxLod:it?Wt.length-1:null,envMapSize:it?Wt[0].width:null,aoMap:pt,lightMap:ut,bumpMap:Ct,normalMap:vt,displacementMap:ee,emissiveMap:Gt,normalMapObjectSpace:vt&&_.normalMapType===uf,normalMapTangentSpace:vt&&_.normalMapType===pc,packedNormalMap:vt&&_.normalMapType===pc&&Xy(_.normalMap.format),metalnessMap:de,roughnessMap:pe,anisotropy:Me,anisotropyMap:jt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:k,diffuseRoughness:Xe,diffuseRoughnessMap:lt,dispersion:le,retroreflection:we,iridescence:xt,iridescenceMap:et,iridescenceThicknessMap:dt,sheen:He,sheenColorMap:yt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:mt,specularIntensityMap:P,transmission:Yt,transmissionMap:tt,thicknessMap:K,gradientMap:gt,opaque:_.transparent===!1&&_.blending===Nr&&_.alphaToCoverage===!1,alphaMap:ht,alphaTest:ft,alphaHash:Vt,combine:_.combine,mapUv:Jt&&f(_.map.channel),aoMapUv:pt&&f(_.aoMap.channel),lightMapUv:ut&&f(_.lightMap.channel),bumpMapUv:Ct&&f(_.bumpMap.channel),normalMapUv:vt&&f(_.normalMap.channel),displacementMapUv:ee&&f(_.displacementMap.channel),emissiveMapUv:Gt&&f(_.emissiveMap.channel),metalnessMapUv:de&&f(_.metalnessMap.channel),roughnessMapUv:pe&&f(_.roughnessMap.channel),anisotropyMapUv:jt&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(_.sheenRoughnessMap.channel),specularMapUv:Q&&f(_.specularMap.channel),specularColorMapUv:mt&&f(_.specularColorMap.channel),specularIntensityMapUv:P&&f(_.specularIntensityMap.channel),transmissionMapUv:tt&&f(_.transmissionMap.channel),thicknessMapUv:K&&f(_.thicknessMap.channel),alphaMapUv:ht&&f(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(vt||Me),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!L.attributes.uv&&(Jt||ht),fog:!!q,useFog:_.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&vt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:bt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:It,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:B.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Jt&&_.map.isVideoTexture===!0&&_e.getTransfer(_.map.colorSpace)===Se,decodeVideoTextureEmissive:Gt&&_.emissiveMap.isVideoTexture===!0&&_e.getTransfer(_.emissiveMap.colorSpace)===Se,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===an,flipSided:_.side===Tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ie&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&_.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function x(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let O in _.defines)E.push(O),E.push(_.defines[O]);return _.isRawShaderMaterial===!1&&(g(E,_),p(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function g(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function p(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let E=d[_.type],O;if(E){let I=pi[E];O=If.clone(I.uniforms)}else O=_.uniforms;return O}function v(_,E){let O=u.get(E);return O!==void 0?++O.usedTimes:(O=new Vy(i,E,_,s),c.push(O),u.set(E,O)),O}function M(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:v,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:w}}function Yy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Zy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function $f(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,x,g,p){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:p},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=m,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=g,y.group=p),t++,y}function l(d,f,m,x,g,p,y){y.reversedDepth===!0&&(g=-g);let v=o(d,f,m,x,g,p);m.transmission>0?n.push(v):m.transparent===!0?s.push(v):e.push(v)}function c(d,f,m,x,g,p){let y=o(d,f,m,x,g,p);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function u(d,f){e.length>1&&e.sort(d||Zy),n.length>1&&n.sort(f||$f),s.length>1&&s.sort(f||$f)}function h(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Jy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new jf,i.set(n,[a])):s>=r.length?(a=new jf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ky(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new kt};break;case"SpotLight":e={position:new D,direction:new D,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function $y(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var jy=0;function Qy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function tM(i){let t=new Ky,e=$y(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new be,a=new be;function o(c){let u=0,h=0,d=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,y=0,v=0,M=0,A=0,w=0,_=0,E=0,O=0,I=0;c.sort(Qy);for(let B=0,q=c.length;B<q;B++){let L=c[B],W=L.color,Z=L.intensity,X=L.distance,ot=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===os?ot=L.shadow.map.texture:ot=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=W.r*Z,h+=W.g*Z,d+=W.b*Z;else if(L.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(L.sh.coefficients[J],Z);I++}else if(L.isSunLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let nt=L.shadow,st=e.get(L);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),n.sunShadow[m]=st,n.sunShadowMap[m]=ot;let It=nt.getViewportCount();for(let Zt=0;Zt<It;Zt++)n.sunShadowMatrix[x+Zt]=nt.getMatrix(Zt),n.sunShadowCascade[x+Zt]=nt._cascadeData[Zt];x+=It,m++}n.sun[f]=J,f++}else if(L.isDirectionalLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let nt=L.shadow,st=e.get(L);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,n.directionalShadow[g]=st,n.directionalShadowMap[g]=ot,n.directionalShadowMatrix[g]=L.shadow.matrix,A++}n.directional[g]=J,g++}else if(L.isSpotLight){let J=t.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(W).multiplyScalar(Z),J.distance=X,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,n.spot[y]=J;let nt=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,nt.updateMatrices(L),L.castShadow&&O++),n.spotLightMatrix[y]=nt.matrix,L.castShadow){let st=e.get(L);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,n.spotShadow[y]=st,n.spotShadowMap[y]=ot,_++}y++}else if(L.isRectAreaLight){let J=t.get(L);J.color.copy(W).multiplyScalar(Z),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),n.rectArea[v]=J,v++}else if(L.isPointLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let nt=L.shadow,st=e.get(L);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,st.shadowCameraNear=nt.camera.near,st.shadowCameraFar=nt.camera.far,n.pointShadow[p]=st,n.pointShadowMap[p]=ot,n.pointShadowMatrix[p]=L.shadow.matrix,w++}n.point[p]=J,p++}else if(L.isHemisphereLight){let J=t.get(L);J.skyColor.copy(L.color).multiplyScalar(Z),J.groundColor.copy(L.groundColor).multiplyScalar(Z),n.hemi[M]=J,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let U=n.hash;(U.sunLength!==f||U.directionalLength!==g||U.pointLength!==p||U.spotLength!==y||U.rectAreaLength!==v||U.hemiLength!==M||U.numSunShadows!==m||U.numDirectionalShadows!==A||U.numPointShadows!==w||U.numSpotShadows!==_||U.numSpotMaps!==E||U.numLightProbes!==I)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=v,n.point.length=p,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-O,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=I,U.sunLength=f,U.directionalLength=g,U.pointLength=p,U.spotLength=y,U.rectAreaLength=v,U.hemiLength=M,U.numSunShadows=m,U.numDirectionalShadows=A,U.numPointShadows=w,U.numSpotShadows=_,U.numSpotMaps=E,U.numLightProbes=I,n.version=jy++)}function l(c,u){let h=0,d=0,f=0,m=0,x=0,g=0,p=u.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let M=c[y];if(M.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),h++}else if(M.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),d++}else if(M.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function Qf(i){let t=new tM(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function eM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Qf(i),t.set(s,[o])):r>=a.length?(o=new Qf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var nM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iM=`uniform sampler2D shadow_pass;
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
}`,sM=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],rM=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],tp=new be,so=new D,hu=new D;function aM(i,t,e){let n=new ns,s=new rt,r=new rt,a=new Fe,o=new ml,l=new gl,c={},u=e.maxTextureSize,h={[as]:Tn,[Tn]:as,[an]:an},d=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:nM,fragmentShader:iM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ze;m.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cs;let p=this.type;this.render=function(w,_,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Hd&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cs);let O=i.getRenderTarget(),I=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ps),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let q=p!==this.type;q&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(W=>W.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,W=w.length;L<W;L++){let Z=w[L],X=Z.shadow;if(X===void 0){Kt("WebGLShadowMap:",Z,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ot=X.getFrameExtents();s.multiply(ot),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ot.x),s.x=r.x*ot.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ot.y),s.y=r.y*ot.y,X.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=J,X.map===null||q===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Dr){if(Z.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Nn(s.x,s.y,{format:os,type:ni,minFilter:vn,magFilter:vn,generateMipmaps:!1}),X.map.texture.name=Z.name+".shadowMap",X.map.depthTexture=new Ni(s.x,s.y,qn),X.map.depthTexture.name=Z.name+".shadowMapDepth",X.map.depthTexture.format=Ii,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=rn,X.map.depthTexture.magFilter=rn}else Z.isPointLight?(X.map=new ao(s.x),X.map.depthTexture=new Ca(s.x,ei)):(X.map=new Nn(s.x,s.y),X.map.depthTexture=new Ni(s.x,s.y,ei)),X.map.depthTexture.name=Z.name+".shadowMap",X.map.depthTexture.format=Ii,this.type===Cs?(X.map.depthTexture.compareFunction=J?tu:Qh,X.map.depthTexture.minFilter=vn,X.map.depthTexture.magFilter=vn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=rn,X.map.depthTexture.magFilter=rn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let nt=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Z.isPointLight!==!0&&X.updateMatrices(Z,E);let st=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:E.layers;for(let It=0;It<nt;It++){let Zt=X.getCamera(It);if(Z.isPointLight){let $=X.camera,St=X.matrix,Lt=Z.distance||$.far;Lt!==$.far&&($.far=Lt,$.updateProjectionMatrix()),so.setFromMatrixPosition(Z.matrixWorld),$.position.copy(so),hu.copy($.position),hu.add(sM[It]),$.up.copy(rM[It]),$.lookAt(hu),$.updateMatrixWorld(),St.makeTranslation(-so.x,-so.y,-so.z),tp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),X._frustum.setFromProjectionMatrix(tp,$.coordinateSystem,$.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,It),i.clear();else{It===0&&(i.setRenderTarget(X.map),i.clear());let $=X.getViewport(It);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),B.viewport(a)}n=X.getFrustum(It),M(_,E,Zt,Z,st,this.type)}X.isPointLightShadow!==!0&&this.type===Dr&&y(X,E),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(O,I,U)};function y(w,_){let E=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Nn(s.x,s.y,{format:os,type:ni}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,E,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,E,f,x,null)}function v(w,_,E,O){let I=null,U=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)I=U;else if(I=E.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=I.uuid,q=_.uuid,L=c[B];L===void 0&&(L={},c[B]=L);let W=L[q];W===void 0&&(W=I.clone(),L[q]=W,_.addEventListener("dispose",A)),I=W}if(I.visible=_.visible,I.wireframe=_.wireframe,O===Dr?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:h[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=i.properties.get(I);B.light=E}return I}function M(w,_,E,O,I,U){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===Dr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let L=t.update(w),W=w.material;if(Array.isArray(W)){let Z=L.groups;for(let X=0,ot=Z.length;X<ot;X++){let J=Z[X],nt=W[J.materialIndex];if(nt&&nt.visible){let st=v(w,nt,O,U);w.onBeforeShadow(i,w,_,E,L,st,J),i.renderBufferDirect(E,null,L,st,w,J),w.onAfterShadow(i,w,_,E,L,st,J)}}}else if(W.visible){let Z=v(w,W,O,U);w.onBeforeShadow(i,w,_,E,L,Z,null),i.renderBufferDirect(E,null,L,Z,w,null),w.onAfterShadow(i,w,_,E,L,Z,null)}}let q=w.children;for(let L=0,W=q.length;L<W;L++)M(q[L],_,E,O,I,U)}function A(w){w.target.removeEventListener("dispose",A);for(let E in c){let O=c[E],I=w.target.uuid;I in O&&(O[I].dispose(),delete O[I])}}}function oM(i,t){function e(){let P=!1,tt=new Fe,K=null,gt=new Fe(0,0,0,0);return{setMask:function(ht){K!==ht&&!P&&(i.colorMask(ht,ht,ht,ht),K=ht)},setLocked:function(ht){P=ht},setClear:function(ht,ft,Vt,ie,ct){ct===!0&&(ht*=ie,ft*=ie,Vt*=ie),tt.set(ht,ft,Vt,ie),gt.equals(tt)===!1&&(i.clearColor(ht,ft,Vt,ie),gt.copy(tt))},reset:function(){P=!1,K=null,gt.set(-1,0,0,0)}}}function n(){let P=!1,tt=!1,K=null,gt=null,ht=null;return{setReversed:function(ft){if(tt!==ft){let Vt=t.get("EXT_clip_control");ft?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),tt=ft;let ie=ht;ht=null,this.setClear(ie)}},getReversed:function(){return tt},setTest:function(ft){ft?bt(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(ft){K!==ft&&!P&&(i.depthMask(ft),K=ft)},setFunc:function(ft){if(tt&&(ft=vf[ft]),gt!==ft){switch(ft){case Jo:i.depthFunc(i.NEVER);break;case Ko:i.depthFunc(i.ALWAYS);break;case $o:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case jo:i.depthFunc(i.EQUAL);break;case Qo:i.depthFunc(i.GEQUAL);break;case tl:i.depthFunc(i.GREATER);break;case el:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=ft}},setLocked:function(ft){P=ft},setClear:function(ft){ht!==ft&&(ht=ft,tt&&(ft=1-ft),i.clearDepth(ft))},reset:function(){P=!1,K=null,gt=null,ht=null,tt=!1}}}function s(){let P=!1,tt=null,K=null,gt=null,ht=null,ft=null,Vt=null,ie=null,ct=null;return{setTest:function(Wt){P||(Wt?bt(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function(Wt){tt!==Wt&&!P&&(i.stencilMask(Wt),tt=Wt)},setFunc:function(Wt,ne,Et){(K!==Wt||gt!==ne||ht!==Et)&&(i.stencilFunc(Wt,ne,Et),K=Wt,gt=ne,ht=Et)},setOp:function(Wt,ne,Et){(ft!==Wt||Vt!==ne||ie!==Et)&&(i.stencilOp(Wt,ne,Et),ft=Wt,Vt=ne,ie=Et)},setLocked:function(Wt){P=Wt},setClear:function(Wt){ct!==Wt&&(i.clearStencil(Wt),ct=Wt)},reset:function(){P=!1,tt=null,K=null,gt=null,ht=null,ft=null,Vt=null,ie=null,ct=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,m=[],x=null,g=!1,p=null,y=null,v=null,M=null,A=null,w=null,_=null,E=new kt(0,0,0),O=0,I=!1,U=null,B=null,q=null,L=null,W=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ot=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=ot>=1):J.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=ot>=2);let nt=null,st={},It=i.getParameter(i.SCISSOR_BOX),Zt=i.getParameter(i.VIEWPORT),$=new Fe().fromArray(It),St=new Fe().fromArray(Zt);function Lt(P,tt,K,gt){let ht=new Uint8Array(4),ft=i.createTexture();i.bindTexture(P,ft),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<K;Vt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(tt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return ft}let Xt={};Xt[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Xt[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xt[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Xt[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(xr),Ct(!1),vt(Dh),bt(i.CULL_FACE),pt(Ps);function bt(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function qt(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function Pe(P,tt){return d[P]!==tt?(i.bindFramebuffer(P,tt),d[P]=tt,P===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=tt),P===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function Jt(P,tt){let K=m,gt=!1;if(P){K=f.get(tt),K===void 0&&(K=[],f.set(tt,K));let ht=P.textures;if(K.length!==ht.length||K[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Vt=ht.length;ft<Vt;ft++)K[ft]=i.COLOR_ATTACHMENT0+ft;K.length=ht.length,gt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,gt=!0);gt&&i.drawBuffers(K)}function re(P){return x!==P?(i.useProgram(P),x=P,!0):!1}let ue={[Is]:i.FUNC_ADD,[Vd]:i.FUNC_SUBTRACT,[Wd]:i.FUNC_REVERSE_SUBTRACT};ue[Xd]=i.MIN,ue[qd]=i.MAX;let it={[Yd]:i.ZERO,[Zd]:i.ONE,[Jd]:i.SRC_COLOR,[Oh]:i.SRC_ALPHA,[ef]:i.SRC_ALPHA_SATURATE,[Qd]:i.DST_COLOR,[$d]:i.DST_ALPHA,[Kd]:i.ONE_MINUS_SRC_COLOR,[Bh]:i.ONE_MINUS_SRC_ALPHA,[tf]:i.ONE_MINUS_DST_COLOR,[jd]:i.ONE_MINUS_DST_ALPHA,[nf]:i.CONSTANT_COLOR,[sf]:i.ONE_MINUS_CONSTANT_COLOR,[rf]:i.CONSTANT_ALPHA,[af]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(P,tt,K,gt,ht,ft,Vt,ie,ct,Wt){if(P===Ps){g===!0&&(qt(i.BLEND),g=!1);return}if(g===!1&&(bt(i.BLEND),g=!0),P!==Gd){if(P!==p||Wt!==I){if((y!==Is||A!==Is)&&(i.blendEquation(i.FUNC_ADD),y=Is,A=Is),Wt)switch(P){case Nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nh:i.blendFunc(i.ONE,i.ONE);break;case Uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",P);break}else switch(P){case Nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uh:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fh:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",P);break}v=null,M=null,w=null,_=null,E.set(0,0,0),O=0,p=P,I=Wt}return}ht=ht||tt,ft=ft||K,Vt=Vt||gt,(tt!==y||ht!==A)&&(i.blendEquationSeparate(ue[tt],ue[ht]),y=tt,A=ht),(K!==v||gt!==M||ft!==w||Vt!==_)&&(i.blendFuncSeparate(it[K],it[gt],it[ft],it[Vt]),v=K,M=gt,w=ft,_=Vt),(ie.equals(E)===!1||ct!==O)&&(i.blendColor(ie.r,ie.g,ie.b,ct),E.copy(ie),O=ct),p=P,I=!1}function ut(P,tt){P.side===an?qt(i.CULL_FACE):bt(i.CULL_FACE);let K=P.side===Tn;tt&&(K=!K),Ct(K),P.blending===Nr&&P.transparent===!1?pt(Ps):pt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let gt=P.stencilWrite;o.setTest(gt),gt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Gt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(P){U!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),U=P)}function vt(P){P!==zd?(bt(i.CULL_FACE),P!==B&&(P===Dh?i.cullFace(i.BACK):P===kd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),B=P}function ee(P){P!==q&&(X&&i.lineWidth(P),q=P)}function Gt(P,tt,K){P?(bt(i.POLYGON_OFFSET_FILL),(L!==tt||W!==K)&&(L=tt,W=K,a.getReversed()&&(tt=-tt,K=-K),i.polygonOffset(tt,K))):qt(i.POLYGON_OFFSET_FILL)}function de(P){P?bt(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function pe(P){P===void 0&&(P=i.TEXTURE0+Z-1),nt!==P&&(i.activeTexture(P),nt=P)}function Me(P,tt,K){K===void 0&&(nt===null?K=i.TEXTURE0+Z-1:K=nt);let gt=st[K];gt===void 0&&(gt={type:void 0,texture:void 0},st[K]=gt),(gt.type!==P||gt.texture!==tt)&&(nt!==K&&(i.activeTexture(K),nt=K),i.bindTexture(P,tt||Xt[P]),gt.type=P,gt.texture=tt)}function F(){let P=st[nt];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Xe(){try{i.compressedTexImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function we(){try{i.texSubImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function xt(){try{i.texSubImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function jt(){try{i.texStorage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function R(){try{i.texStorage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function S(){try{i.texImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function k(){try{i.texImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function lt(P){return h[P]!==void 0?h[P]:i.getParameter(P)}function et(P,tt){h[P]!==tt&&(i.pixelStorei(P,tt),h[P]=tt)}function dt(P){$.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),$.copy(P))}function yt(P){St.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),St.copy(P))}function j(P,tt){let K=c.get(tt);K===void 0&&(K=new WeakMap,c.set(tt,K));let gt=K.get(P);gt===void 0&&(gt=i.getUniformBlockIndex(tt,P.name),i.uniformBlockBinding(tt,gt,gt),K.set(P,gt))}function Q(P,tt,K){let ht=c.get(tt).get(P);l[ht]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,K),l[ht]=K)}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},nt=null,st={},d={},l={},f=new WeakMap,m=[],x=null,g=!1,p=null,y=null,v=null,M=null,A=null,w=null,_=null,E=new kt(0,0,0),O=0,I=!1,U=null,B=null,q=null,L=null,W=null,$.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:qt,bindFramebuffer:Pe,drawBuffers:Jt,useProgram:re,setBlending:pt,setMaterial:ut,setFlipSided:Ct,setCullFace:vt,setLineWidth:ee,setPolygonOffset:Gt,setScissorTest:de,activeTexture:pe,bindTexture:Me,unbindTexture:F,compressedTexImage2D:Xe,compressedTexImage3D:le,texImage2D:S,texImage3D:k,pixelStorei:et,getParameter:lt,updateUBOMapping:j,uniformBlockBinding:Q,texStorage2D:jt,texStorage3D:R,texSubImage2D:we,texSubImage3D:xt,compressedTexSubImage2D:He,compressedTexSubImage3D:Yt,scissor:dt,viewport:yt,reset:mt}}function lM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,u=new WeakMap,h=new Set,d,f=new WeakMap,m=new Set,x=new FinalizationRegistry(R=>m.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,S){return g?new OffscreenCanvas(R,S):fa("canvas")}function y(R,S,k){let lt=1,et=jt(R);if((et.width>k||et.height>k)&&(lt=k/Math.max(et.width,et.height)),lt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let dt=Math.floor(lt*et.width),yt=Math.floor(lt*et.height);d===void 0&&(d=p(dt,yt));let j=S?p(dt,yt):d;return j.width=dt,j.height=yt,j.getContext("2d").drawImage(R,0,0,dt,yt),Kt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+dt+"x"+yt+")."),j}else return"data"in R&&Kt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function v(R){return R.generateMipmaps}function M(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,S,k,lt,et,dt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let yt;lt&&(yt=t.get("EXT_texture_norm16"),yt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=S;if(S===i.RED&&(k===i.FLOAT&&(j=i.R32F),k===i.HALF_FLOAT&&(j=i.R16F),k===i.UNSIGNED_BYTE&&(j=i.R8),k===i.UNSIGNED_SHORT&&yt&&(j=yt.R16_EXT),k===i.SHORT&&yt&&(j=yt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.R8UI),k===i.UNSIGNED_SHORT&&(j=i.R16UI),k===i.UNSIGNED_INT&&(j=i.R32UI),k===i.BYTE&&(j=i.R8I),k===i.SHORT&&(j=i.R16I),k===i.INT&&(j=i.R32I)),S===i.RG&&(k===i.FLOAT&&(j=i.RG32F),k===i.HALF_FLOAT&&(j=i.RG16F),k===i.UNSIGNED_BYTE&&(j=i.RG8),k===i.UNSIGNED_SHORT&&yt&&(j=yt.RG16_EXT),k===i.SHORT&&yt&&(j=yt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RG8UI),k===i.UNSIGNED_SHORT&&(j=i.RG16UI),k===i.UNSIGNED_INT&&(j=i.RG32UI),k===i.BYTE&&(j=i.RG8I),k===i.SHORT&&(j=i.RG16I),k===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGB8UI),k===i.UNSIGNED_SHORT&&(j=i.RGB16UI),k===i.UNSIGNED_INT&&(j=i.RGB32UI),k===i.BYTE&&(j=i.RGB8I),k===i.SHORT&&(j=i.RGB16I),k===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),k===i.UNSIGNED_INT&&(j=i.RGBA32UI),k===i.BYTE&&(j=i.RGBA8I),k===i.SHORT&&(j=i.RGBA16I),k===i.INT&&(j=i.RGBA32I)),S===i.RGB&&(k===i.UNSIGNED_SHORT&&yt&&(j=yt.RGB16_EXT),k===i.SHORT&&yt&&(j=yt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),S===i.RGBA){let Q=dt?da:_e.getTransfer(et);k===i.FLOAT&&(j=i.RGBA32F),k===i.HALF_FLOAT&&(j=i.RGBA16F),k===i.UNSIGNED_BYTE&&(j=Q===Se?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&yt&&(j=yt.RGBA16_EXT),k===i.SHORT&&yt&&(j=yt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(R,S){let k;return R?S===null||S===ei||S===Ds?k=i.DEPTH24_STENCIL8:S===qn?k=i.DEPTH32F_STENCIL8:S===Fr&&(k=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ei||S===Ds?k=i.DEPTH_COMPONENT24:S===qn?k=i.DEPTH_COMPONENT32F:S===Fr&&(k=i.DEPTH_COMPONENT16),k}function E(R,S){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==rn&&R.minFilter!==vn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function O(R){let S=new WeakRef(R);n.get(R).__ref=S,m.add(S),x.register(R,S,S)}function I(R){let S=n.get(R).__ref;S!==void 0&&(m.delete(S),x.unregister(S))}function U(R){q(R.target)}function B(R){L(R.target)}function q(R){R.removeEventListener("dispose",U),I(R),Z(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function L(R){R.removeEventListener("dispose",B),I(R),ot(R)}function W(){for(let R of m){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?L(S):q(S))}m.clear(),h.clear()}function Z(R){let S=n.get(R);if(S.__webglInit===void 0)return;let k=R.source,lt=f.get(k);if(lt){let et=lt[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&X(R),Object.keys(lt).length===0&&f.delete(k)}n.remove(R)}function X(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let k=R.source,lt=f.get(k);delete lt[S.__cacheKey],a.memory.textures--}function ot(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R&&q(k),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(S.__webglFramebuffer[et]))for(let dt=0;dt<S.__webglFramebuffer[et].length;dt++)i.deleteFramebuffer(S.__webglFramebuffer[et][dt]);else i.deleteFramebuffer(S.__webglFramebuffer[et]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[et])}else{if(Array.isArray(S.__webglFramebuffer))for(let et=0;et<S.__webglFramebuffer.length;et++)i.deleteFramebuffer(S.__webglFramebuffer[et]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let et=0;et<S.__webglColorRenderbuffer.length;et++)S.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[et]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let lt=R.textures;for(let et=0,dt=lt.length;et<dt;et++){let yt=n.get(lt[et]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(lt[et])}n.remove(R)}let J=0;function nt(){J=0}function st(){return J}function It(R){J=R}function Zt(){let R=J;return R>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,R}function $(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function St(R,S){let k=n.get(R);if(R.isVideoTexture&&He(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let lt=R.image;if(lt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(k,R,S);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function Lt(R,S){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ut(k,R,S);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function Xt(R,S){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ut(k,R,S);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function bt(R,S){let k=n.get(R);if(R.version>0&&k.__version!==R.version){Ct(k,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}let qt={[Es]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[nl]:i.MIRRORED_REPEAT},Pe={[rn]:i.NEAREST,[cf]:i.NEAREST_MIPMAP_NEAREST,[$a]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[Pl]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},Jt={[ff]:i.NEVER,[eu]:i.ALWAYS,[pf]:i.LESS,[Qh]:i.LEQUAL,[mf]:i.EQUAL,[tu]:i.GEQUAL,[gf]:i.GREATER,[_f]:i.NOTEQUAL};function re(R,S){if(S.type===qn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===vn||S.magFilter===Pl||S.magFilter===$a||S.magFilter===Fi||S.minFilter===vn||S.minFilter===Pl||S.minFilter===$a||S.minFilter===Fi)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,qt[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,qt[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,qt[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Pe[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Pe[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Jt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===rn||S.minFilter!==$a&&S.minFilter!==Fi||S.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ue(R,S){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",U),O(S));let lt=S.source,et=f.get(lt);et===void 0&&(et={},f.set(lt,et));let dt=$(S);if(dt!==R.__cacheKey){et[dt]===void 0&&(et[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),et[dt].usedTimes++;let yt=et[R.__cacheKey];yt!==void 0&&(et[R.__cacheKey].usedTimes--,yt.usedTimes===0&&X(S)),R.__cacheKey=dt,R.__webglTexture=et[dt].texture}return k}function it(R,S,k){return Math.floor(Math.floor(R/k)/S)}function pt(R,S,k,lt){let dt=R.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,k,lt,S.data);else{dt.sort((P,tt)=>P.start-tt.start);let yt=0;for(let P=1;P<dt.length;P++){let tt=dt[yt],K=dt[P],gt=tt.start+tt.count,ht=it(K.start,S.width,4),ft=it(tt.start,S.width,4);K.start<=gt+1&&ht===ft&&it(K.start+K.count-1,S.width,4)===ht?tt.count=Math.max(tt.count,K.start+K.count-tt.start):(++yt,dt[yt]=K)}dt.length=yt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let P=0,tt=dt.length;P<tt;P++){let K=dt[P],gt=Math.floor(K.start/4),ht=Math.ceil(K.count/4),ft=gt%S.width,Vt=Math.floor(gt/S.width),ie=ht,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(i.TEXTURE_2D,0,ft,Vt,ie,ct,k,lt,S.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function ut(R,S,k){let lt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(lt=i.TEXTURE_3D);let et=ue(R,S),dt=S.source;e.bindTexture(lt,R.__webglTexture,i.TEXTURE0+k);let yt=n.get(dt);if(dt.version!==yt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ct=_e.getPrimaries(_e.workingColorSpace),Wt=S.colorSpace===Bi?null:_e.getPrimaries(S.colorSpace),ne=S.colorSpace===Bi||ct===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Q=y(S.image,!1,s.maxTextureSize);Q=Yt(S,Q);let mt=r.convert(S.format,S.colorSpace),P=r.convert(S.type),tt=w(S.internalFormat,mt,P,S.normalized,S.colorSpace,S.isVideoTexture);re(lt,S);let K,gt=S.mipmaps,ht=S.isVideoTexture!==!0,ft=yt.__version===void 0||et===!0,Vt=dt.dataReady,ie=E(S,Q);if(S.isDepthTexture)tt=_(S.format===Oi,S.type),ft&&(ht?e.texStorage2D(i.TEXTURE_2D,1,tt,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,tt,Q.width,Q.height,0,mt,P,null));else if(S.isDataTexture)if(gt.length>0){ht&&ft&&e.texStorage2D(i.TEXTURE_2D,ie,tt,gt[0].width,gt[0].height);for(let ct=0,Wt=gt.length;ct<Wt;ct++)K=gt[ct],ht?Vt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,mt,P,K.data):e.texImage2D(i.TEXTURE_2D,ct,tt,K.width,K.height,0,mt,P,K.data);S.generateMipmaps=!1}else ht?(ft&&e.texStorage2D(i.TEXTURE_2D,ie,tt,Q.width,Q.height),Vt&&pt(S,Q,mt,P)):e.texImage2D(i.TEXTURE_2D,0,tt,Q.width,Q.height,0,mt,P,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ht&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,tt,gt[0].width,gt[0].height,Q.depth);for(let ct=0,Wt=gt.length;ct<Wt;ct++)if(K=gt[ct],S.format!==ii)if(mt!==null)if(ht){if(Vt)if(S.layerUpdates.size>0){let ne=lu(K.width,K.height,S.format,S.type);for(let Et of S.layerUpdates){let Te=K.data.subarray(Et*ne/K.data.BYTES_PER_ELEMENT,(Et+1)*ne/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Et,K.width,K.height,1,mt,Te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,Q.depth,mt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,tt,K.width,K.height,Q.depth,0,K.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,Q.depth,mt,P,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,tt,K.width,K.height,Q.depth,0,mt,P,K.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ht&&ft&&e.texStorage2D(i.TEXTURE_2D,ie,tt,gt[0].width,gt[0].height);for(let ct=0,Wt=gt.length;ct<Wt;ct++)K=gt[ct],S.format!==ii?mt!==null?ht?Vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,mt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,tt,K.width,K.height,0,K.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Vt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,mt,P,K.data):e.texImage2D(i.TEXTURE_2D,ct,tt,K.width,K.height,0,mt,P,K.data)}else if(S.isDataArrayTexture)if(ht){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,tt,Q.width,Q.height,Q.depth),Vt)if(S.layerUpdates.size>0){let ct=lu(Q.width,Q.height,S.format,S.type);for(let Wt of S.layerUpdates){let ne=Q.data.subarray(Wt*ct/Q.data.BYTES_PER_ELEMENT,(Wt+1)*ct/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,Q.width,Q.height,1,mt,P,ne)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,mt,P,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,Q.width,Q.height,Q.depth,0,mt,P,Q.data);else if(S.isData3DTexture)ht?(ft&&e.texStorage3D(i.TEXTURE_3D,ie,tt,Q.width,Q.height,Q.depth),Vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,mt,P,Q.data)):e.texImage3D(i.TEXTURE_3D,0,tt,Q.width,Q.height,Q.depth,0,mt,P,Q.data);else if(S.isFramebufferTexture){if(ft)if(ht)e.texStorage2D(i.TEXTURE_2D,ie,tt,Q.width,Q.height);else{let ct=Q.width,Wt=Q.height;for(let ne=0;ne<ie;ne++)e.texImage2D(i.TEXTURE_2D,ne,tt,ct,Wt,0,mt,P,null),ct>>=1,Wt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let ct=i.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),Q.parentNode!==ct){ct.appendChild(Q),h.add(S),ct.onpaint=Wt=>{let ne=Wt.changedElements;for(let Et of h)ne.includes(Et.image)&&(Et.needsUpdate=!0)},ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let ne=i.RGBA,Et=i.RGBA,Te=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ne,Et,Te,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(ht&&ft){let ct=jt(gt[0]);e.texStorage2D(i.TEXTURE_2D,ie,tt,ct.width,ct.height)}for(let ct=0,Wt=gt.length;ct<Wt;ct++)K=gt[ct],ht?Vt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,mt,P,K):e.texImage2D(i.TEXTURE_2D,ct,tt,mt,P,K);S.generateMipmaps=!1}else if(ht){if(ft){let ct=jt(Q);e.texStorage2D(i.TEXTURE_2D,ie,tt,ct.width,ct.height)}Vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,P,Q)}else e.texImage2D(i.TEXTURE_2D,0,tt,mt,P,Q);v(S)&&S.mipmapsAutoUpdate===!0&&M(lt),yt.__version=dt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Ct(R,S,k){if(S.image.length!==6)return;let lt=ue(R,S),et=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let dt=n.get(et);if(et.version!==dt.__version||lt===!0){e.activeTexture(i.TEXTURE0+k);let yt=_e.getPrimaries(_e.workingColorSpace),j=S.colorSpace===Bi?null:_e.getPrimaries(S.colorSpace),Q=S.colorSpace===Bi||yt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let mt=S.isCompressedTexture||S.image[0].isCompressedTexture,P=S.image[0]&&S.image[0].isDataTexture,tt=[];for(let Et=0;Et<6;Et++)!mt&&!P?tt[Et]=y(S.image[Et],!0,s.maxCubemapSize):tt[Et]=P?S.image[Et].image:S.image[Et],tt[Et]=Yt(S,tt[Et]);let K=tt[0],gt=r.convert(S.format,S.colorSpace),ht=r.convert(S.type),ft=w(S.internalFormat,gt,ht,S.normalized,S.colorSpace),Vt=S.isVideoTexture!==!0,ie=dt.__version===void 0||lt===!0,ct=et.dataReady,Wt=E(S,K);re(i.TEXTURE_CUBE_MAP,S);let ne;if(S.isDepthTexture){if(ft=_(S.format===Oi,S.type),ie)if(Vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,K.width,K.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ft,K.width,K.height,0,gt,ht,null)}else if(mt){Vt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,ft,K.width,K.height);for(let Et=0;Et<6;Et++){ne=tt[Et].mipmaps;for(let Te=0;Te<ne.length;Te++){let en=ne[Te];S.format!==ii?gt!==null?Vt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Te,0,0,en.width,en.height,gt,en.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Te,ft,en.width,en.height,0,en.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Te,0,0,en.width,en.height,gt,ht,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Te,ft,en.width,en.height,0,gt,ht,en.data)}}}else{if(ne=S.mipmaps,Vt&&ie){ne.length>0&&Wt++;let Et=jt(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,ft,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(P){Vt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,tt[Et].width,tt[Et].height,gt,ht,tt[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ft,tt[Et].width,tt[Et].height,0,gt,ht,tt[Et].data);for(let Te=0;Te<ne.length;Te++){let Ji=ne[Te].image[Et].image;Vt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Te+1,0,0,Ji.width,Ji.height,gt,ht,Ji.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Te+1,ft,Ji.width,Ji.height,0,gt,ht,Ji.data)}}else{Vt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,gt,ht,tt[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ft,gt,ht,tt[Et]);for(let Te=0;Te<ne.length;Te++){let en=ne[Te];Vt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Te+1,0,0,gt,ht,en.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Te+1,ft,gt,ht,en.image[Et])}}}v(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),dt.__version=et.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function vt(R,S,k,lt,et,dt){let yt=r.convert(k.format,k.colorSpace),j=r.convert(k.type),Q=w(k.internalFormat,yt,j,k.normalized,k.colorSpace),mt=n.get(S),P=n.get(k);if(P.__renderTarget=S,!mt.__hasExternalTextures){let tt=Math.max(1,S.width>>dt),K=Math.max(1,S.height>>dt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,dt,Q,tt,K,S.depth,0,yt,j,null):e.texImage2D(et,dt,Q,tt,K,0,yt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),xt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,et,P.__webglTexture,0,we(S)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,et,P.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(R,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let lt=S.depthTexture,et=lt&&lt.isDepthTexture?lt.type:null,dt=_(S.stencilBuffer,et),yt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(S),dt,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(S),dt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,dt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,R)}else{let lt=S.textures;for(let et=0;et<lt.length;et++){let dt=lt[et],yt=r.convert(dt.format,dt.colorSpace),j=r.convert(dt.type),Q=w(dt.internalFormat,yt,j,dt.normalized,dt.colorSpace);xt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(S),Q,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(S),Q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Q,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(R,S,k){let lt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(S.depthTexture);et.__renderTarget=S;let dt=lt?S.depthTexture.image[0]:S.depthTexture.image;(!et.__webglTexture||dt.width!==S.width||dt.height!==S.height)&&(dt.width=S.width,dt.height=S.height,S.depthTexture.needsUpdate=!0),lt?bt(S.depthTexture,0):St(S.depthTexture,0);let yt=et.__webglTexture,j=we(S),Q=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,mt=S.depthTexture.format===Oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ii)xt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,Q,yt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,mt,Q,yt,0);else if(S.depthTexture.format===Oi)xt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,Q,yt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,mt,Q,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(R){let S=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let lt=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),lt){let et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,lt.removeEventListener("dispose",et)};lt.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=lt}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let lt=0;lt<6;lt++)Gt(S.__webglFramebuffer[lt],R,lt);else R.texture.mipmaps.length>0?Gt(S.__webglFramebuffer[0],R,0):Gt(S.__webglFramebuffer,R,0);else if(k){S.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[lt]),S.__webglDepthbuffer[lt]===void 0)S.__webglDepthbuffer[lt]=i.createRenderbuffer(),ee(S.__webglDepthbuffer[lt],R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,dt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ee(S.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(R,S,k){let lt=n.get(R);S!==void 0&&vt(lt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&de(R)}function Me(R){let S=R.texture,k=n.get(R),lt=n.get(S);R.addEventListener("dispose",B),O(R);let et=R.textures,dt=R.isWebGLCubeRenderTarget===!0,yt=et.length>1;if(yt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=S.version,a.memory.textures++),dt){k.__webglFramebuffer=[];for(let j=0;j<6;j++)if(S.mipmaps.length>0){k.__webglFramebuffer[j]=[];for(let Q=0;Q<S.mipmaps.length;Q++)k.__webglFramebuffer[j][Q]=i.createFramebuffer()}else k.__webglFramebuffer[j]=i.createFramebuffer()}else{if(S.mipmaps.length>0){k.__webglFramebuffer=[];for(let j=0;j<S.mipmaps.length;j++)k.__webglFramebuffer[j]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(yt)for(let j=0,Q=et.length;j<Q;j++){let mt=n.get(et[j]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&xt(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let Q=et[j];k.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[j]);let mt=r.convert(Q.format,Q.colorSpace),P=r.convert(Q.type),tt=w(Q.internalFormat,mt,P,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),K=we(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,tt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,k.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),re(i.TEXTURE_CUBE_MAP,S);for(let j=0;j<6;j++)if(S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)vt(k.__webglFramebuffer[j][Q],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else vt(k.__webglFramebuffer[j],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);v(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let j=0,Q=et.length;j<Q;j++){let mt=et[j],P=n.get(mt),tt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,P.__webglTexture),re(tt,mt),vt(k.__webglFramebuffer,R,mt,i.COLOR_ATTACHMENT0+j,tt,0),v(mt)&&M(tt)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,lt.__webglTexture),re(j,S),S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)vt(k.__webglFramebuffer[Q],R,S,i.COLOR_ATTACHMENT0,j,Q);else vt(k.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,j,0);v(S)?M(j):S.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&de(R)}function F(R){let S=R.textures;for(let k=0,lt=S.length;k<lt;k++){let et=S[k];if(v(et)&&et.mipmapsAutoUpdate===!0){let dt=A(R),yt=n.get(et).__webglTexture;e.bindTexture(dt,yt),M(dt),e.unbindTexture()}}}let Xe=[];function le(R){if(R.samples>0){if(xt(R)===!1){let S=R.textures,k=R.width,lt=R.height,et=i.COLOR_BUFFER_BIT,dt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(R),j=S.length>1;if(j)for(let mt=0;mt<S.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let mt=0;mt<S.length;mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[mt]);let P=n.get(S[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,k,lt,0,0,k,lt,et,i.NEAREST),l===!0&&(Xe.length=0,Xe.push(i.COLOR_ATTACHMENT0+mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Xe.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let mt=0;mt<S.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[mt]);let P=n.get(S[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,P,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function we(R){return Math.min(s.maxSamples,R.samples)}function xt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function He(R){let S=a.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function Yt(R,S){let k=R.colorSpace,lt=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==ua&&k!==Bi&&(_e.getTransfer(k)===Se?(lt!==ii||et!==Pn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",k)),S}function jt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Zt,this.resetTextureUnits=nt,this.getTextureUnits=st,this.setTextureUnits=It,this.setTexture2D=St,this.setTexture2DArray=Lt,this.setTexture3D=Xt,this.setTextureCube=bt,this.rebindTextures=pe,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=xt,this.dispose=W}function cM(i,t){function e(n,s=Bi){let r,a=_e.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yh)return i.BYTE;if(n===Zh)return i.SHORT;if(n===Fr)return i.UNSIGNED_SHORT;if(n===Il)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===ni)return i.HALF_FLOAT;if(n===$h)return i.ALPHA;if(n===jh)return i.RGB;if(n===ii)return i.RGBA;if(n===Ii)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===Nl)return i.RED;if(n===Ul)return i.RED_INTEGER;if(n===os)return i.RG;if(n===Fl)return i.RG_INTEGER;if(n===Ol)return i.RGBA_INTEGER;if(n===ja||n===Qa||n===to||n===eo)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bl||n===zl||n===kl||n===Hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===no||n===Yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gl||n===Vl)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xl)return r.COMPRESSED_R11_EAC;if(n===ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===no)return r.COMPRESSED_RG11_EAC;if(n===Yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zl||n===Jl||n===Kl||n===$l||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$l)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ic)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ac)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lc||n===cc||n===hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===lc)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uc||n===dc||n===io||n===fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var hM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uM=`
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

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Pa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ui({vertexShader:hM,fragmentShader:uM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pt(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends li{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new _u,p={},y=e.getContextAttributes(),v=null,M=null,A=[],w=[],_=new rt,E=null,O=null,I=new cn;I.viewport=new Fe;let U=new cn;U.viewport=new Fe;let B=[I,U],q=new Al,L=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let St=A[$];return St===void 0&&(St=new Sr,A[$]=St),St.getTargetRaySpace()},this.getControllerGrip=function($){let St=A[$];return St===void 0&&(St=new Sr,A[$]=St),St.getGripSpace()},this.getHand=function($){let St=A[$];return St===void 0&&(St=new Sr,A[$]=St),St.getHandSpace()};function Z($){let St=w.indexOf($.inputSource);if(St===-1)return;let Lt=A[St];Lt!==void 0&&(Lt.update($.inputSource,$.frame,c||a),Lt.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ot);for(let $=0;$<A.length;$++){let St=w[$];St!==null&&(w[$]=null,A[$].disconnect(St))}L=null,W=null,g.reset();for(let $ in p)delete p[$];if(t.setRenderTarget(v),f=null,d=null,h=null,s=null,M=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),O!==null){let $=O.camera;$.fov=O.fov,$.zoom=O.zoom,$.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ot),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Xt=null,bt=null;y.depth&&(bt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=y.stencil?Oi:Ii,Xt=y.stencil?Ds:ei);let qt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(qt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Nn(d.textureWidth,d.textureHeight,{format:ii,type:Pn,depthTexture:new Ni(d.textureWidth,d.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Lt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Nn(f.framebufferWidth,f.framebufferHeight,{format:ii,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ot($){for(let St=0;St<$.removed.length;St++){let Lt=$.removed[St],Xt=w.indexOf(Lt);Xt>=0&&(w[Xt]=null,A[Xt].disconnect(Lt))}for(let St=0;St<$.added.length;St++){let Lt=$.added[St],Xt=w.indexOf(Lt);if(Xt===-1){for(let qt=0;qt<A.length;qt++)if(qt>=w.length){w.push(Lt),Xt=qt;break}else if(w[qt]===null){w[qt]=Lt,Xt=qt;break}if(Xt===-1)break}let bt=A[Xt];bt&&bt.connect(Lt)}}function J($,St){St===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(St.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let St=$.near,Lt=$.far;g.texture!==null&&(g.depthNear>0&&(St=g.depthNear),g.depthFar>0&&(Lt=g.depthFar)),q.near=U.near=I.near=St,q.far=U.far=I.far=Lt,(L!==q.near||W!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),L=q.near,W=q.far),q.layers.mask=$.layers.mask|6,I.layers.mask=q.layers.mask&-5,U.layers.mask=q.layers.mask&-3;let Xt=$.parent,bt=q.cameras;J(q,Xt);for(let qt=0;qt<bt.length;qt++)J(bt[qt],Xt);q.projectionMatrix.copy(I.projectionMatrix),q.projectionMatrixInverse.copy(I.projectionMatrixInverse),O===null&&$.isPerspectiveCamera&&(O={camera:$,fov:$.fov,zoom:$.zoom}),nt($,q,Xt)};function nt($,St,Lt){Lt===null?$.matrix.copy(St.matrixWorld):($.matrix.copy(Lt.matrixWorld),$.matrix.invert(),$.matrix.multiply(St.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(St.projectionMatrix),$.projectionMatrixInverse.copy(St.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ma*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(q)},this.getCameraTexture=function($){return p[$]};let st=null;function It($,St){if(u=St.getViewerPose(c||a),m=St,u!==null){let Lt=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Xt=!1;Lt.length!==q.cameras.length&&(q.cameras.length=0,Xt=!0);for(let Jt=0;Jt<Lt.length;Jt++){let re=Lt[Jt],ue=null;if(f!==null)ue=f.getViewport(re);else{let pt=h.getViewSubImage(d,re);ue=pt.viewport,Jt===0&&(t.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(M))}let it=B[Jt];it===void 0&&(it=new cn,it.layers.enable(Jt),it.viewport=new Fe,B[Jt]=it),it.matrix.fromArray(re.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(re.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(ue.x,ue.y,ue.width,ue.height),Jt===0&&(q.matrix.copy(it.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Xt===!0&&q.cameras.push(it)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Jt=h.getDepthInformation(Lt[0]);Jt&&Jt.isValid&&Jt.texture&&g.init(Jt,s.renderState)}if(bt&&bt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let Jt=0;Jt<Lt.length;Jt++){let re=Lt[Jt].camera;if(re){let ue=p[re];ue||(ue=new Pa,p[re]=ue);let it=h.getCameraImage(re);ue.sourceTexture=it}}}}for(let Lt=0;Lt<A.length;Lt++){let Xt=w[Lt],bt=A[Lt];Xt!==null&&bt!==void 0&&bt.update(Xt,St,c||a)}st&&st($,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),m=null}let Zt=new ep;Zt.setAnimationLoop(It),this.setAnimationLoop=function($){st=$},this.dispose=function(){}}},dM=new be,up=new Qt;up.set(-1,0,0,0,1,0,0,0,1);function fM(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ru(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,v,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,y,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Tn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Tn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,M=y.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(dM.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(up),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pM(i,t,e,n){let s={},r={};function a(y,v){let M=v.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,v){let M=s[y.id];M===void 0&&(m(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",g));let A=v.program;n.updateUBOMapping(y,A);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let v=i.createBuffer(),M=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(y){let v=s[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,_=M.length;w<_;w++){let E=M[w];if(Array.isArray(E))for(let O=0,I=E.length;O<I;O++)u(E[O],w,O,A);else u(E,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,v,M,A){if(d(y,v,M,A)===!0){let w=y.__offset,_=y.value;if(Array.isArray(_)){let E=0;for(let O=0;O<_.length;O++){let I=_[O],U=x(I,!0);h(I,y.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function h(y,v,M){typeof y=="number"||typeof y=="boolean"?v[M]=y:y.isMatrix3?(v[M]=y.elements[0],v[M+1]=y.elements[1],v[M+2]=y.elements[2],v[M+3]=0,v[M+4]=y.elements[3],v[M+5]=y.elements[4],v[M+6]=y.elements[5],v[M+7]=0,v[M+8]=y.elements[6],v[M+9]=y.elements[7],v[M+10]=y.elements[8],v[M+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-M),M):y.toArray(v,M)}function d(y,v,M,A){let w=y.value,_=v+"_"+M;if(Array.isArray(w)){A[_]===void 0&&(A[_]=[]);let E=A[_],O=!1;for(let I=0;I<w.length;I++)f(w[I],E,I)===!0&&(O=!0);return O}return f(w,A,_)}function f(y,v,M){if(v[M]===void 0)return typeof y=="number"||typeof y=="boolean"?v[M]=y:ArrayBuffer.isView(y)?v[M]=y.slice():v[M]=y.clone(),!0;{let A=v[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return v[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function m(y){let v=y.uniforms,M=0,A=16;for(let _=0,E=v.length;_<E;_++){let O=Array.isArray(v[_])?v[_]:[v[_]];for(let I=0,U=O.length;I<U;I++){let B=O[I],q=Array.isArray(B.value)?B.value:[B.value],L=Array.isArray(v[_])||Array.isArray(B.value),W=M;for(let X=0,ot=q.length;X<ot;X++){let J=q[X],nt=x(J,L),st=M%A,It=st%nt.boundary,Zt=st+It;M+=It,Zt!==0&&A-Zt<nt.storage&&(M+=A-Zt),X===0&&(W=M),M+=nt.storage}let Z=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Z((M-W)/Float32Array.BYTES_PER_ELEMENT),B.__offset=W}}let w=M%A;return w>0&&(M+=A-w),y.__size=M,y.__cache={},this}function x(y,v){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let v=y.target;v.removeEventListener("dispose",g),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var mM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function gM(){return fi===null&&(fi=new Ea(mM,16,16,os,ni),fi.name="DFG_LUT",fi.minFilter=vn,fi.magFilter=vn,fi.wrapS=oi,fi.wrapT=oi,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var yc=class{constructor(t={}){let{canvas:e=xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Pn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=f,g=new Set([Ol,Fl,Ul]),p=new Set([Pn,ei,Fr,Ds,Ll,Dl]),y=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,w=null,_=[],E=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,U=!1,B=null,q=null,L=null,W=null;this._outputColorSpace=Ue;let Z=0,X=0,ot=null,J=-1,nt=null,st=new Fe,It=new Fe,Zt=null,$=new kt(0),St=0,Lt=e.width,Xt=e.height,bt=1,qt=null,Pe=null,Jt=new Fe(0,0,Lt,Xt),re=new Fe(0,0,Lt,Xt),ue=!1,it=new ns,pt=new ll,ut=!1,Ct=!1,vt=new be,ee=new D,Gt=new Fe,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function Me(){return ot===null?bt:1}let F=n;function Xe(b,N){return e.getContext(b,N)}let le,we,xt,He,Yt,jt,R,S,k,lt,et,dt,yt,j,Q,mt,P,tt,K,gt,ht,ft,Vt;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",Et,!1),F===null){let N="webgl2";if(F=Xe(N,b),F===null)throw Xe(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(b){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),$t("WebGLRenderer: "+b.message),b}function ie(){le=new Ax(F),le.init(),ht=new cM(F,le),we=new gx(F,le,t,ht),xt=new oM(F,le),we.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),q=F.createFramebuffer(),L=F.createFramebuffer(),W=F.createFramebuffer(),He=new Px(F),Yt=new Yy,jt=new lM(F,le,xt,Yt,we,ht,He),R=new wx(I),S=new Lm(F),ft=new px(F,S),k=new Rx(F,S,He,ft),lt=new Lx(F,k,S,ft,He),tt=new Ix(F,we,jt),Q=new _x(Yt),et=new qy(I,R,le,we,ft,Q),dt=new fM(I,Yt),yt=new Jy,j=new eM(le),P=new fx(I,R,xt,lt,m,l),mt=new aM(I,lt,we),Vt=new pM(F,He,we,xt),K=new mx(F,le,He),gt=new Cx(F,le,He),He.programs=et.programs,I.capabilities=we,I.extensions=le,I.properties=Yt,I.renderLists=yt,I.shadowMap=mt,I.state=xt,I.info=He}x!==Pn&&(O=new Nx(x,e.width,e.height,o,s,r));let ct=new xu(I,F);this.xr=ct,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=le.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=le.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(b){b!==void 0&&(bt=b,this.setSize(Lt,Xt,!1))},this.getSize=function(b){return b.set(Lt,Xt)},this.setSize=function(b,N,Y=!0){if(ct.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=b,Xt=N,e.width=Math.floor(b*bt),e.height=Math.floor(N*bt),Y===!0&&(e.style.width=b+"px",e.style.height=N+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(Lt*bt,Xt*bt).floor()},this.setDrawingBufferSize=function(b,N,Y){Lt=b,Xt=N,bt=Y,e.width=Math.floor(b*Y),e.height=Math.floor(N*Y),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(x===Pn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(st)},this.getViewport=function(b){return b.copy(Jt)},this.setViewport=function(b,N,Y,z){b.isVector4?Jt.set(b.x,b.y,b.z,b.w):Jt.set(b,N,Y,z),xt.viewport(st.copy(Jt).multiplyScalar(Me()).round())},this.getScissor=function(b){return b.copy(re)},this.setScissor=function(b,N,Y,z){b.isVector4?re.set(b.x,b.y,b.z,b.w):re.set(b,N,Y,z),xt.scissor(It.copy(re).multiplyScalar(Me()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(b){xt.setScissorTest(ue=b)},this.setOpaqueSort=function(b){qt=b},this.setTransparentSort=function(b){Pe=b},this.getClearColor=function(b){return b.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,Y=!0){let z=0;if(b){let G=!1;if(ot!==null){let Mt=ot.texture.format;G=g.has(Mt)}if(G){let Mt=ot.texture.type,Nt=p.has(Mt),_t=P.getClearColor(),wt=P.getClearAlpha(),Bt=_t.r,te=_t.g,me=_t.b;Nt?(y[0]=Bt,y[1]=te,y[2]=me,y[3]=wt,F.clearBufferuiv(F.COLOR,0,y)):(v[0]=Bt,v[1]=te,v[2]=me,v[3]=wt,F.clearBufferiv(F.COLOR,0,v))}else z|=F.COLOR_BUFFER_BIT}N&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),B=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),P.dispose(),yt.dispose(),j.dispose(),jt.dispose(),Yt.dispose(),R.dispose(),lt.dispose(),k.dispose(),ft.dispose(),Vt.dispose(),et.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Yu),ct.removeEventListener("sessionend",Zu),ms.stop()};function Wt(b){b.preventDefault(),pa("WebGLRenderer: Context Lost."),U=!0}function ne(){pa("WebGLRenderer: Context Restored."),U=!1;let b=He.autoReset,N=mt.enabled,Y=mt.autoUpdate,z=mt.needsUpdate,G=mt.type;ie(),He.autoReset=b,mt.enabled=N,mt.autoUpdate=Y,mt.needsUpdate=z,mt.type=G}function Et(b){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Te(b){let N=b.target;N.removeEventListener("dispose",Te),en(N)}function en(b){Ji(b),Yt.remove(b)}function Ji(b){let N=Yt.get(b).programs;N!==void 0&&(N.forEach(function(Y){et.releaseProgram(Y)}),b.isShaderMaterial&&et.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,Y,z,G,Mt){N===null&&(N=de);let Nt=G.isMesh&&G.matrixWorld.determinantAffine()<0,_t=M0(b,N,Y,z,G);xt.setMaterial(z,Nt);let wt=Y.index,Bt=1;if(z.wireframe===!0){if(wt=k.getWireframeAttribute(Y),wt===void 0)return;Bt=2}let te=Y.drawRange,me=Y.attributes.position,Ut=te.start*Bt,ge=(te.start+te.count)*Bt;Mt!==null&&(Ut=Math.max(Ut,Mt.start*Bt),ge=Math.min(ge,(Mt.start+Mt.count)*Bt)),wt!==null?(Ut=Math.max(Ut,0),ge=Math.min(ge,wt.count)):me!=null&&(Ut=Math.max(Ut,0),ge=Math.min(ge,me.count));let qe=ge-Ut;if(qe<0||qe===1/0)return;ft.setup(G,z,_t,Y,wt);let Re,Ae=K;if(wt!==null&&(Re=S.get(wt),Ae=gt,Ae.setIndex(Re)),G.isMesh)z.wireframe===!0?(xt.setLineWidth(z.wireframeLinewidth*Me()),Ae.setMode(F.LINES)):Ae.setMode(F.TRIANGLES);else if(G.isLine){let un=z.linewidth;un===void 0&&(un=1),xt.setLineWidth(un*Me()),G.isLineSegments?Ae.setMode(F.LINES):G.isLineLoop?Ae.setMode(F.LINE_LOOP):Ae.setMode(F.LINE_STRIP)}else G.isPoints?Ae.setMode(F.POINTS):G.isSprite&&Ae.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Ae.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let un=G._multiDrawStarts,Ft=G._multiDrawCounts,yn=G._multiDrawCount,ve=wt?S.get(wt).bytesPerElement:1,gs=Yt.get(z).currentProgram.getUniforms();for(let dn=0;dn<yn;dn++)gs.setValue(F,"_gl_DrawID",dn),Ae.render(un[dn]/ve,Ft[dn])}else if(G.isInstancedMesh)Ae.renderInstances(Ut,qe,G.count);else if(Y.isInstancedBufferGeometry){let un=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ft=Math.min(Y.instanceCount,un);Ae.renderInstances(Ut,qe,Ft)}else Ae.render(Ut,qe)};function qu(b,N,Y,z){B!==null&&b.isNodeMaterial&&B.setObject(z,b),ut===!0&&Q.setState(b,Y,!1),b.transparent===!0&&b.side===an&&b.forceSinglePass===!1?(b.side=Tn,b.needsUpdate=!0,$r(b,N,z),b.side=as,b.needsUpdate=!0,$r(b,N,z),b.side=an):$r(b,N,z)}this.compile=function(b,N,Y=null){Y===null&&(Y=b),B!==null&&B.renderStart(b,N,Y),w=j.get(Y),w.init(N),E.push(w),Y.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),b!==Y&&b.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),Ct=this.localClippingEnabled,ut=Q.init(this.clippingPlanes,Ct),ut===!0&&Q.setGlobalState(this.clippingPlanes,N),B!==null&&mt.render(w.state.shadowsArray,Y,N);let z=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Mt=G.material;if(Mt)if(Array.isArray(Mt))for(let Nt=0;Nt<Mt.length;Nt++){let _t=Mt[Nt];qu(_t,Y,N,G),z.add(_t)}else qu(Mt,Y,N,G),z.add(Mt)}),w=E.pop(),B!==null&&B.renderEnd(),z},this.compileAsync=function(b,N,Y=null){let z=this.compile(b,N,Y);return new Promise(G=>{function Mt(){if(z.forEach(function(Nt){let wt=Yt.get(Nt).currentProgram;(wt===void 0||wt.isReady())&&z.delete(Nt)}),z.size===0){G(b);return}setTimeout(Mt,10)}le.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let qc=null;function x0(b){qc&&qc(b)}function Yu(){ms.stop()}function Zu(){ms.start()}let ms=new ep;ms.setAnimationLoop(x0),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(b){qc=b,ct.setAnimationLoop(b),b===null?ms.stop():ms.start()},ct.addEventListener("sessionstart",Yu),ct.addEventListener("sessionend",Zu),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(b,N);let Y=ct.enabled===!0&&ct.isPresenting===!0,z=O!==null&&(ot===null||Y)&&O.begin(I,ot);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(N),N=ct.getCamera()),b.isScene===!0&&b.onBeforeRender(I,b,N,ot),w=j.get(b,E.length),w.init(N),w.state.textureUnits=jt.getTextureUnits(),E.push(w),vt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?pt.setFromArrayCamera(N):it.setFromProjectionMatrix(vt,Wn,N.reversedDepth),Ct=this.localClippingEnabled,ut=Q.init(this.clippingPlanes,Ct),A=yt.get(b,_.length),A.init(),_.push(A),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Nt=I.xr.getDepthSensingMesh();Nt!==null&&Yc(Nt,N,-1/0,I.sortObjects)}Yc(b,N,0,I.sortObjects),A.finish(),B!==null&&B.updateLights(w.state.lightsArray),I.sortObjects===!0&&A.sort(qt,Pe),pe=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,pe&&P.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),ut===!0&&Q.beginShadows();let G=w.state.shadowsArray;if(mt.render(G,b,N),ut===!0&&Q.endShadows(),(z&&O.hasRenderPass())===!1){let Nt=A.opaque,_t=A.transmissive;if(w.setupLights(),N.isArrayCamera){let wt=N.cameras;if(_t.length>0)for(let Bt=0,te=wt.length;Bt<te;Bt++){let me=wt[Bt];Ku(Nt,_t,b,me)}pe&&P.render(b);for(let Bt=0,te=wt.length;Bt<te;Bt++){let me=wt[Bt];Ju(A,b,me,me.viewport)}}else _t.length>0&&Ku(Nt,_t,b,N),pe&&P.render(b),Ju(A,b,N)}ot!==null&&X===0&&(jt.updateMultisampleRenderTarget(ot),jt.updateRenderTargetMipmap(ot)),z&&O.end(I),b.isScene===!0&&b.onAfterRender(I,b,N),ft.resetDefaultState(),J=-1,nt=null,E.pop(),E.length>0?(w=E[E.length-1],jt.setTextureUnits(w.state.textureUnits),ut===!0&&Q.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,B!==null&&B.renderEnd()};function Yc(b,N,Y,z){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){let Nt=N.isArrayCamera?pt:it;if(!b.frustumCulled||b.intersectsFrustum(Nt)){z&&Gt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(vt);let _t=lt.update(b),wt=b.material;wt.visible&&A.push(b,_t,wt,Y,Gt.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){let Nt=N.isArrayCamera?pt:it;if(!b.frustumCulled||b.intersectsFrustum(Nt)){let _t=lt.update(b),wt=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Gt.copy(b.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Gt.copy(_t.boundingSphere.center)),Gt.applyMatrix4(b.matrixWorld).applyMatrix4(vt)),Array.isArray(wt)){let Bt=_t.groups;for(let te=0,me=Bt.length;te<me;te++){let Ut=Bt[te],ge=wt[Ut.materialIndex];ge&&ge.visible&&A.push(b,_t,ge,Y,Gt.z,Ut,N)}}else wt.visible&&A.push(b,_t,wt,Y,Gt.z,null,N)}}}let Mt=b.children;for(let Nt=0,_t=Mt.length;Nt<_t;Nt++)Yc(Mt[Nt],N,Y,z)}function Ju(b,N,Y,z){let{opaque:G,transmissive:Mt,transparent:Nt}=b;w.setupLightsView(Y),ut===!0&&Q.setGlobalState(I.clippingPlanes,Y),z&&xt.viewport(st.copy(z)),G.length>0&&_o(G,N,Y),Mt.length>0&&_o(Mt,N,Y),Nt.length>0&&_o(Nt,N,Y),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Ku(b,N,Y,z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[z.id]===void 0){let Ut=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[z.id]=new Nn(1,1,{generateMipmaps:!0,type:Ut?ni:Pn,minFilter:Fi,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let Mt=w.state.transmissionRenderTarget[z.id],Nt=z.viewport||st;Mt.setSize(Nt.z*I.transmissionResolutionScale,Nt.w*I.transmissionResolutionScale);let _t=I.getRenderTarget(),wt=I.getActiveCubeFace(),Bt=I.getActiveMipmapLevel();I.setRenderTarget(Mt),I.getClearColor($),St=I.getClearAlpha(),St<1&&I.setClearColor(16777215,.5),I.clear(),pe&&P.render(Y);let te=I.toneMapping;I.toneMapping=di;let me=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),w.setupLightsView(z),ut===!0&&Q.setGlobalState(I.clippingPlanes,z),_o(b,Y,z),jt.updateMultisampleRenderTarget(Mt),jt.updateRenderTargetMipmap(Mt),le.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ge=0,qe=N.length;ge<qe;ge++){let Re=N[ge],{object:Ae,geometry:un,material:Ft,group:yn}=Re;if(Ft.side===an&&Ae.layers.test(z.layers)){let ve=Ft.side;Ft.side=Tn,Ft.needsUpdate=!0,$u(Ae,Y,z,un,Ft,yn),Ft.side=ve,Ft.needsUpdate=!0,Ut=!0}}Ut===!0&&(jt.updateMultisampleRenderTarget(Mt),jt.updateRenderTargetMipmap(Mt))}I.setRenderTarget(_t,wt,Bt),I.setClearColor($,St),me!==void 0&&(z.viewport=me),I.toneMapping=te}function _o(b,N,Y){let z=N.isScene===!0?N.overrideMaterial:null;for(let G=0,Mt=b.length;G<Mt;G++){let Nt=b[G],{object:_t,geometry:wt,group:Bt}=Nt,te=Nt.material;te.allowOverride===!0&&z!==null&&(te=z),_t.layers.test(Y.layers)&&$u(_t,N,Y,wt,te,Bt)}}function $u(b,N,Y,z,G,Mt){B!==null&&G.isNodeMaterial&&B.setObject(b,G),b.onBeforeRender(I,N,Y,z,G,Mt),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(I,N,Y,z,b,Mt),G.transparent===!0&&G.side===an&&G.forceSinglePass===!1?(G.side=Tn,G.needsUpdate=!0,I.renderBufferDirect(Y,N,z,G,b,Mt),G.side=as,G.needsUpdate=!0,I.renderBufferDirect(Y,N,z,G,b,Mt),G.side=an):I.renderBufferDirect(Y,N,z,G,b,Mt),b.onAfterRender(I,N,Y,z,G,Mt)}function ju(b){let N=0;for(let Y of b)Y.texture!==null&&N++;return N}function $r(b,N,Y){N.isScene!==!0&&(N=de);let z=Yt.get(b),G=w.state.lights,Mt=w.state.shadowsArray,Nt=G.state.version,_t=et.getParameters(b,G.state,Mt,N,Y,w.state.lightProbeGridArray),wt=et.getProgramCacheKey(_t),Bt=z.programs;z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let te=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;z.envMap=R.get(b.envMap||z.environment,te),z.envMapRotation=z.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Bt===void 0&&(b.addEventListener("dispose",Te),Bt=new Map,z.programs=Bt,z.programVariants=new Map);let me=Bt.get(wt);if(me!==void 0){if(z.currentProgram===me&&z.lightsStateVersion===Nt)return td(b,_t),me}else _t.uniforms=et.getUniforms(b),B!==null&&b.isNodeMaterial&&B.build(b,Y,_t),b.onBeforeCompile(_t,I),me=et.acquireProgram(_t,wt),Bt.set(wt,me),z.uniforms=_t.uniforms;let Ut=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ut.clippingPlanes=Q.uniform),td(b,_t),z.needsLights=S0(b),z.lightsStateVersion=Nt,z.needsLights&&(Ut.ambientLightColor.value=G.state.ambient,Ut.lightProbe.value=G.state.probe,Ut.sunLights.value=G.state.sun,Ut.sunLightShadows.value=G.state.sunShadow,Ut.directionalLights.value=G.state.directional,Ut.directionalLightShadows.value=G.state.directionalShadow,Ut.spotLights.value=G.state.spot,Ut.spotLightShadows.value=G.state.spotShadow,Ut.rectAreaLights.value=G.state.rectArea,Ut.ltc_1.value=G.state.rectAreaLTC1,Ut.ltc_2.value=G.state.rectAreaLTC2,Ut.pointLights.value=G.state.point,Ut.pointLightShadows.value=G.state.pointShadow,Ut.hemisphereLights.value=G.state.hemi,Ut.sunShadowMatrix.value=G.state.sunShadowMatrix,Ut.sunShadowCascade.value=G.state.sunShadowCascade,Ut.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ut.spotLightMatrix.value=G.state.spotLightMatrix,Ut.spotLightMap.value=G.state.spotLightMap,Ut.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=ju(w.state.lightProbeGridArray),z.currentProgram=me,z.uniformsList=null,me}function y0(b,N,Y,z,G){let Mt=Yt.get(b),Nt=Mt.currentProgram.id+","+z+","+G,_t=Mt.programVariants.get(Nt);return _t===void 0?(_t=$r(b,N,Y),Mt.programVariants.set(Nt,_t)):(Mt.currentProgram=_t,Mt.uniformsList=null,Mt.outputColorSpace=z,Mt.toneMapping=G),_t}function Qu(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=Or.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function td(b,N){let Y=Yt.get(b);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function M0(b,N,Y,z,G){N.isScene!==!0&&(N=de),jt.resetTextureUnits();let Mt=N.fog,Nt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,_t=ot===null?I.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:_e.workingColorSpace,wt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Bt=R.get(z.envMap||Nt,wt),te=z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,me=!!Y.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ut=!!Y.morphAttributes.position,ge=!!Y.morphAttributes.normal,qe=!!Y.morphAttributes.color,Re=di;z.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Re=I.toneMapping);let Ae=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,un=Ae!==void 0?Ae.length:0,Ft=Yt.get(z),yn=w.state.lights;if(ut===!0&&(Ct===!0||b!==nt)){let ze=b===nt&&z.id===J;Q.setState(z,b,ze)}let ve=!1,gs=!1;z.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==yn.state.version||G.isBatchedMesh&&Ft.batching===!1||!G.isBatchedMesh&&Ft.batching===!0||G.isBatchedMesh&&Ft.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ft.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ft.instancing===!1||!G.isInstancedMesh&&Ft.instancing===!0||G.isSkinnedMesh&&Ft.skinning===!1||!G.isSkinnedMesh&&Ft.skinning===!0||G.isInstancedMesh&&Ft.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ft.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ft.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ft.instancingMorph===!1&&G.morphTexture!==null||Ft.envMap!==Bt||z.fog===!0&&Ft.fog!==Mt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==Q.numPlanes||Ft.numIntersection!==Q.numIntersection)||Ft.vertexAlphas!==te||Ft.vertexTangents!==me||Ft.morphTargets!==Ut||Ft.morphNormals!==ge||Ft.morphColors!==qe||Ft.morphTargetsCount!==un||Ft.numLightProbeGrids!==ju(w.state.lightProbeGridArray)?ve=!0:(Ft.outputColorSpace!==_t||Ft.toneMapping!==Re)&&(gs=!0):(ve=!0,Ft.__version=z.version);let dn=Ft.currentProgram;(ve===!0||gs===!0)&&(dn=gs===!0?y0(z,N,G,_t,Re):$r(z,N,G),B&&z.isNodeMaterial&&B.onUpdateProgram(z,dn,Ft));let xo=!1,Ki=!1,_s=!1,ye=dn.getUniforms(),ln=Ft.uniforms;if(xt.useProgram(dn.program)&&(xo=!0,Ki=!0,_s=!0),z.id!==J&&(J=z.id,Ki=!0),xo||nt!==b){xt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ye.setValue(F,"projectionMatrix",b.projectionMatrix),ye.setValue(F,"viewMatrix",b.matrixWorldInverse);let nn=ye.map.cameraPosition;nn!==void 0&&nn.setValue(F,ee.setFromMatrixPosition(b.matrixWorld)),we.logarithmicDepthBuffer&&ye.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ye.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),nt!==b&&(nt=b,Ki=!0,_s=!0)}if(Ft.needsLights&&(yn.state.sunShadowMap.length>0&&ye.setValue(F,"sunShadowMap",yn.state.sunShadowMap,jt),yn.state.directionalShadowMap.length>0&&ye.setValue(F,"directionalShadowMap",yn.state.directionalShadowMap,jt),yn.state.spotShadowMap.length>0&&ye.setValue(F,"spotShadowMap",yn.state.spotShadowMap,jt),yn.state.pointShadowMap.length>0&&ye.setValue(F,"pointShadowMap",yn.state.pointShadowMap,jt)),G.isSkinnedMesh){ye.setOptional(F,G,"bindMatrix"),ye.setOptional(F,G,"bindMatrixInverse");let ze=G.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),ye.setValue(F,"boneTexture",ze.boneTexture,jt))}G.isBatchedMesh&&(ye.setOptional(F,G,"batchingTexture"),ye.setValue(F,"batchingTexture",G._matricesTexture,jt),ye.setOptional(F,G,"batchingIdTexture"),ye.setValue(F,"batchingIdTexture",G._indirectTexture,jt),ye.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&ye.setValue(F,"batchingColorTexture",G._colorsTexture,jt));let Kn=Y.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&tt.update(G,Y,dn),(Ki||Ft.receiveShadow!==G.receiveShadow)&&(Ft.receiveShadow=G.receiveShadow,ye.setValue(F,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(ln.envMapIntensity.value=N.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=gM()),Ki){if(ye.setValue(F,"toneMappingExposure",I.toneMappingExposure),Ft.needsLights&&v0(ln,_s),Mt&&z.fog===!0&&dt.refreshFogUniforms(ln,Mt),dt.refreshMaterialUniforms(ln,z,bt,Xt,w.state.transmissionRenderTarget[b.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let ze=M,nn=0;for(let bi of w.state.lightProbeGridArray)bi.texture!==null&&(ze.textures[nn]=bi.texture,ze.min[nn]=bi.boundingBox.min,ze.max[nn]=bi.boundingBox.max,ze.resolution[nn]=bi.resolution,nn++);for(let bi in ze)ze[bi].length=nn;ln.probesSH.value=ze.textures,ln.probesMin.value=ze.min,ln.probesMax.value=ze.max,ln.probesResolution.value=ze.resolution}Or.upload(F,Qu(Ft),ln,jt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Or.upload(F,Qu(Ft),ln,jt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ye.setValue(F,"center",G.center),ye.setValue(F,"modelViewMatrix",G.modelViewMatrix),ye.setValue(F,"normalMatrix",G.normalMatrix),ye.setValue(F,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let ze=z.uniformsGroups;for(let nn=0,bi=ze.length;nn<bi;nn++){let nd=ze[nn];Vt.update(nd,dn),Vt.bind(nd,dn)}}return dn}function v0(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function S0(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(b,N,Y){let z=Yt.get(b);z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Yt.get(b.texture).__webglTexture=N,Yt.get(b.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:Y,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let Y=Yt.get(b);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,Y=0){ot=b,Z=N,X=Y;let z=null,G=!1,Mt=!1;if(b){let _t=Yt.get(b);if(_t.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(F.FRAMEBUFFER,_t.__webglFramebuffer),st.copy(b.viewport),It.copy(b.scissor),Zt=b.scissorTest,xt.viewport(st),xt.scissor(It),xt.setScissorTest(Zt),J=-1;return}else if(_t.__webglFramebuffer===void 0)jt.setupRenderTarget(b);else if(_t.__hasExternalTextures)jt.rebindTextures(b,Yt.get(b.texture).__webglTexture,Yt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let te=b.depthTexture;if(_t.__boundDepthTexture!==te){if(te!==null&&Yt.has(te)&&(b.width!==te.image.width||b.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(b)}}let wt=b.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(Mt=!0);let Bt=Yt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Bt[N])?z=Bt[N][Y]:z=Bt[N],G=!0):b.samples>0&&jt.useMultisampledRTT(b)===!1?z=Yt.get(b).__webglMultisampledFramebuffer:Array.isArray(Bt)?z=Bt[Y]:z=Bt,st.copy(b.viewport),It.copy(b.scissor),Zt=b.scissorTest}else st.copy(Jt).multiplyScalar(bt).floor(),It.copy(re).multiplyScalar(bt).floor(),Zt=ue;if(Y!==0&&(z=q),xt.bindFramebuffer(F.FRAMEBUFFER,z)&&xt.drawBuffers(b,z),xt.viewport(st),xt.scissor(It),xt.setScissorTest(Zt),G){let _t=Yt.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,_t.__webglTexture,Y)}else if(Mt){let _t=N;for(let wt=0;wt<b.textures.length;wt++){let Bt=Yt.get(b.textures[wt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+wt,Bt.__webglTexture,Y,_t)}}else if(b!==null&&Y!==0){let _t=Yt.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_t.__webglTexture,Y)}J=-1};function ed(b){let N=Yt.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=we.textureFormatReadable(b.format),N.__typeReadable=we.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,Y,z,G,Mt,Nt,_t=0){if(!(b&&b.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Yt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Nt!==void 0&&(wt=wt[Nt],Array.isArray(wt)&&(wt=wt[0])),wt){xt.bindFramebuffer(F.FRAMEBUFFER,wt);try{let Bt=b.textures[_t],te=Bt.format,me=Bt.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_t);let Ut=ed(Bt);if(Ut.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-z&&Y>=0&&Y<=b.height-G&&F.readPixels(N,Y,z,G,ht.convert(te),ht.convert(me),Mt)}finally{let Bt=ot!==null?Yt.get(ot).__webglFramebuffer:null;xt.bindFramebuffer(F.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(b,N,Y,z,G,Mt,Nt,_t=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Yt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Nt!==void 0&&(wt=wt[Nt],Array.isArray(wt)&&(wt=wt[0])),wt)if(N>=0&&N<=b.width-z&&Y>=0&&Y<=b.height-G){xt.bindFramebuffer(F.FRAMEBUFFER,wt);let Bt=b.textures[_t],te=Bt.format,me=Bt.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_t);let Ut=ed(Bt);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ge),F.bufferData(F.PIXEL_PACK_BUFFER,Mt.byteLength,F.STREAM_READ),F.readPixels(N,Y,z,G,ht.convert(te),ht.convert(me),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let qe=ot!==null?Yt.get(ot).__webglFramebuffer:null;xt.bindFramebuffer(F.FRAMEBUFFER,qe);let Re=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Mf(F,Re,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ge),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Mt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ge),F.deleteSync(Re),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,Y=0){let z=Math.pow(2,-Y),G=Math.floor(b.image.width*z),Mt=Math.floor(b.image.height*z),Nt=N!==null?N.x:0,_t=N!==null?N.y:0;jt.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Nt,_t,G,Mt),xt.unbindTexture()},this.copyTextureToTexture=function(b,N,Y=null,z=null,G=0,Mt=0){let Nt,_t,wt,Bt,te,me,Ut,ge,qe,Re=b.isCompressedTexture?b.mipmaps[Mt]:b.image;if(Y!==null)Nt=Y.max.x-Y.min.x,_t=Y.max.y-Y.min.y,wt=Y.isBox3?Y.max.z-Y.min.z:1,Bt=Y.min.x,te=Y.min.y,me=Y.isBox3?Y.min.z:0;else{let ye=Math.pow(2,-G);Nt=Math.floor(Re.width*ye),_t=Math.floor(Re.height*ye),b.isDataArrayTexture?wt=Re.depth:b.isData3DTexture?wt=Math.floor(Re.depth*ye):wt=1,Bt=0,te=0,me=0}z!==null?(Ut=z.x,ge=z.y,qe=z.z):(Ut=0,ge=0,qe=0);let Ae=ht.convert(N.format),un=ht.convert(N.type),Ft;N.isData3DTexture?(jt.setTexture3D(N,0),Ft=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(jt.setTexture2DArray(N,0),Ft=F.TEXTURE_2D_ARRAY):(jt.setTexture2D(N,0),Ft=F.TEXTURE_2D),xt.activeTexture(F.TEXTURE0),xt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),xt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),xt.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let yn=xt.getParameter(F.UNPACK_ROW_LENGTH),ve=xt.getParameter(F.UNPACK_IMAGE_HEIGHT),gs=xt.getParameter(F.UNPACK_SKIP_PIXELS),dn=xt.getParameter(F.UNPACK_SKIP_ROWS),xo=xt.getParameter(F.UNPACK_SKIP_IMAGES);xt.pixelStorei(F.UNPACK_ROW_LENGTH,Re.width),xt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Re.height),xt.pixelStorei(F.UNPACK_SKIP_PIXELS,Bt),xt.pixelStorei(F.UNPACK_SKIP_ROWS,te),xt.pixelStorei(F.UNPACK_SKIP_IMAGES,me);let Ki=b.isDataArrayTexture||b.isData3DTexture,_s=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let ye=Yt.get(b),ln=Yt.get(N),Kn=Yt.get(ye.__renderTarget),ze=Yt.get(ln.__renderTarget);xt.bindFramebuffer(F.READ_FRAMEBUFFER,Kn.__webglFramebuffer),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let nn=0;nn<wt;nn++)Ki&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yt.get(b).__webglTexture,G,me+nn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yt.get(N).__webglTexture,Mt,qe+nn)),F.blitFramebuffer(Bt,te,Bt+Nt,te+_t,Ut,ge,Ut+Nt,ge+_t,F.DEPTH_BUFFER_BIT,F.NEAREST);xt.bindFramebuffer(F.READ_FRAMEBUFFER,null),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||Yt.has(b)){let ye=Yt.get(b),ln=Yt.get(N);xt.bindFramebuffer(F.READ_FRAMEBUFFER,L),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,W);for(let Kn=0;Kn<wt;Kn++)Ki?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ye.__webglTexture,G,me+Kn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ye.__webglTexture,G),_s?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ln.__webglTexture,Mt,qe+Kn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ln.__webglTexture,Mt),G!==0?F.blitFramebuffer(Bt,te,Bt+Nt,te+_t,Ut,ge,Ut+Nt,ge+_t,F.COLOR_BUFFER_BIT,F.NEAREST):_s?F.copyTexSubImage3D(Ft,Mt,Ut,ge,qe+Kn,Bt,te,Nt,_t):F.copyTexSubImage2D(Ft,Mt,Ut,ge,Bt,te,Nt,_t);xt.bindFramebuffer(F.READ_FRAMEBUFFER,null),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else _s?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(Ft,Mt,Ut,ge,qe,Nt,_t,wt,Ae,un,Re.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Ft,Mt,Ut,ge,qe,Nt,_t,wt,Ae,Re.data):F.texSubImage3D(Ft,Mt,Ut,ge,qe,Nt,_t,wt,Ae,un,Re):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Mt,Ut,ge,Nt,_t,Ae,un,Re.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Mt,Ut,ge,Re.width,Re.height,Ae,Re.data):F.texSubImage2D(F.TEXTURE_2D,Mt,Ut,ge,Nt,_t,Ae,un,Re);xt.pixelStorei(F.UNPACK_ROW_LENGTH,yn),xt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ve),xt.pixelStorei(F.UNPACK_SKIP_PIXELS,gs),xt.pixelStorei(F.UNPACK_SKIP_ROWS,dn),xt.pixelStorei(F.UNPACK_SKIP_IMAGES,xo),Mt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Ft),xt.unbindTexture()},this.initRenderTarget=function(b){Yt.get(b).__webglFramebuffer===void 0&&jt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?jt.setTextureCube(b,0):b.isData3DTexture?jt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?jt.setTexture2DArray(b,0):jt.setTexture2D(b,0),xt.unbindTexture()},this.resetState=function(){Z=0,X=0,ot=null,xt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var lo=new D;function Yn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;lo.copy(t),lo[n]=0,lo.normalize();let c=.5*a/(a+o),u=1-lo.angleTo(i)/l;return Math.sign(lo[e])===1?u*c:o/(a+o)+c+c*(1-u)}var Sc=class i extends mn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,c=new D,u=new D(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,x=new D,g=.5/a;for(let p=0,y=0;p<h.length;p+=3,y+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[y+0]=Yn(x,c,"z","y",r,n),f[y+1]=1-Yn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[y+0]=1-Yn(x,c,"z","y",r,n),f[y+1]=1-Yn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[y+0]=1-Yn(x,c,"x","z",r,t),f[y+1]=Yn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[y+0]=1-Yn(x,c,"x","z",r,t),f[y+1]=1-Yn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[y+0]=1-Yn(x,c,"x","y",r,t),f[y+1]=1-Yn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[y+0]=Yn(x,c,"x","y",r,t),f[y+1]=1-Yn(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function _M(i,t){let e=new Ar,n=i.length,s=r=>i[(r+n)%n];for(let r=0;r<n;r++){let a=s(r),o=s(r-1),l=s(r+1),c=Math.hypot(o[0]-a[0],o[1]-a[1]),u=Math.hypot(l[0]-a[0],l[1]-a[1]),h=Math.min(.5,t/c),d=Math.min(.5,t/u),f=[a[0]+(o[0]-a[0])*h,a[1]+(o[1]-a[1])*h],m=[a[0]+(l[0]-a[0])*d,a[1]+(l[1]-a[1])*d];r===0?e.moveTo(f[0],f[1]):e.lineTo(f[0],f[1]),e.quadraticCurveTo(a[0],a[1],m[0],m[1])}return e.closePath(),e}function zi(i,t,e=.12,n=.07){let s=new Ha(_M(i,e),{depth:t-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n*.8,bevelOffset:-n*.8,bevelSegments:2,curveSegments:5});return s.translate(0,0,-(t-2*n)/2),s.rotateY(-Math.PI/2),s}var V=(i,t,e,n=.08)=>new Sc(i,t,e,2,Math.min(n,i/2-.001,t/2-.001,e/2-.001)),at=(i,t,e)=>new mn(i,t,e);function T(i,t,e,n=0,s=0,r=0,a={}){let o=new Pt(t,e);return o.position.set(n,s,r),a.rx&&(o.rotation.x=a.rx),a.ry&&(o.rotation.y=a.ry),a.rz&&(o.rotation.z=a.rz),o.castShadow=!a.noShadow,i.add(o),o}var C={dark:new Ht({color:"#2a2d33",roughness:.6,metalness:.2}),trim:new Ht({color:"#15171a",roughness:.5,metalness:.1}),rubber:new Ht({color:"#2b2c30",roughness:.92}),chrome:new Ht({color:"#dfe4ea",roughness:.22,metalness:1}),white:new Ht({color:"#f6f5f1",roughness:.45,metalness:.05}),grey:new Ht({color:"#a4abb5",roughness:.55,metalness:.35}),red:new Ht({color:"#e07a74",roughness:.5,metalness:.1}),seat:new Ht({color:"#7c8591",roughness:.9}),dash:new Ht({color:"#3a3e46",roughness:.8}),skin:new Ht({color:"#e9b88f",roughness:.8}),shirt:new Ht({color:"#6f95c9",roughness:.9}),head:new Ht({color:"#fffaf0",emissive:"#fff2b0",emissiveIntensity:.4,roughness:.15,metalness:.2}),lens:new Ht({color:"#d9e4ee",roughness:.05,metalness:.9}),tail:new Ht({color:"#7a0d0d",emissive:"#ff1a1a",emissiveIntensity:.5,roughness:.3}),amber:new Ht({color:"#ffb300",emissive:"#ff9100",emissiveIntensity:.6,roughness:.3})},Mu={};function mp(i,t,e,n=512,s=128,r=!1){let a=i+t+e+r;if(Mu[a])return Mu[a];let o=document.createElement("canvas");o.width=n,o.height=s;let l=o.getContext("2d");if(t&&(l.fillStyle=t,l.fillRect(0,0,n,s)),l.fillStyle=e,l.textAlign="center",l.textBaseline="middle",l.font="700 "+Math.floor(s*.62)+"px Nunito, Arial, sans-serif",r){l.fillText(i,n/2+s*.3,s/2+4),l.fillStyle="#d32f2f";let u=s*.62,h=n/2-l.measureText(i).width/2-s*.1,d=s/2;l.fillRect(h-u*.12,d-u/2,u*.24,u),l.fillRect(h-u/2,d-u*.12,u,u*.24)}else l.fillText(i,n/2,s/2+4);let c=new Cn(o);return c.colorSpace=Ue,c.anisotropy=4,Mu[a]=c,c}function cs(i,t,e,n,s,r,a,o={}){let l=new bn({map:mp(t,o.bg||null,o.fg||"#222",512,128,o.cross),transparent:!o.bg,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(let c of[1,-1]){let u=new Pt(new Fn(e,n),l);u.position.set(c*s,r,a),u.rotation.y=c*Math.PI/2,i.add(u)}}var bc={std:{name:"Standar",icon:"\u{1F6DE}",scale:1,tireW:.24,rimR:.62,spokes:5,knobs:0},offroad:{name:"Offroad",icon:"\u26F0\uFE0F",scale:1.28,tireW:.3,rimR:.5,spokes:6,knobs:18},sport:{name:"Sport",icon:"\u{1F3CE}\uFE0F",scale:.96,tireW:.28,rimR:.74,spokes:10,knobs:0},monster:{name:"Raksasa",icon:"\u{1F69C}",scale:1.9,tireW:.42,rimR:.46,spokes:8,knobs:22}},xM={chrome:{name:"Krom",color:"#e3e8ef",metal:1,rough:.15},hitam:{name:"Hitam",color:"#232427",metal:.5,rough:.4},emas:{name:"Emas",color:"#e0b030",metal:1,rough:.25},merah:{name:"Merah",color:"#d32f2f",metal:.6,rough:.3},putih:{name:"Putih",color:"#f4f6f8",metal:.2,rough:.4},biru:{name:"Biru",color:"#1e88e5",metal:.7,rough:.25}},vu={};function yM(i,t,e){let n=[i.toFixed(2),t.toFixed(2),e.toFixed(2)].join("_");if(vu[n])return vu[n];let s=t/2,r=Math.min(i*.14,t*.45),a=[];a.push(new rt(e*.98,-s*.78)),a.push(new rt(i-r*1.6,-s*.98));for(let l=0;l<=5;l++){let c=-Math.PI/2+l/5*(Math.PI/2);a.push(new rt(i-r+Math.cos(c)*r,-s+r*.3+(Math.sin(c)+1)*r*.7-r*0))}a.push(new rt(i,-s*.5)),a.push(new rt(i,s*.5));for(let l=0;l<=5;l++){let c=l/5*(Math.PI/2);a.push(new rt(i-r+Math.cos(c)*r,s-r*.3-(1-Math.sin(c))*r*.7))}a.push(new rt(i-r*1.6,s*.98)),a.push(new rt(e*.98,s*.78));let o=new Cr(a,28);return o.rotateZ(Math.PI/2),vu[n]=o,o.userData={shared:!0},o}function gp(i,t,e,n=!1){let s=bc[t],r=xM[e],a=new zt,o=s.tireW*Math.min(1.6,.8+i*.5),l=i*s.rimR,c=new Pt(yM(i,o,l*.92),C.rubber);if(c.castShadow=!0,c.geometry.userData.shared=!0,a.add(c),s.knobs)for(let f=0;f<s.knobs;f++){let m=f/s.knobs*Math.PI*2,x=new Pt(V(o*.98,i*.11,i*.2,.03),C.rubber);x.position.set(0,Math.sin(m)*i*.985,Math.cos(m)*i*.985),x.rotation.x=-m,a.add(x)}if(n)return a;let u=new Ht({color:r.color,metalness:r.metal*.85,roughness:Math.max(.25,r.rough)}),h=new Ht({color:"#e07a74",roughness:.5}),d=new Ht({color:r.color,metalness:r.metal*.85,roughness:Math.max(.3,r.rough)});for(let f of[1,-1]){let m=f*(o/2-.012),x=new Pt(new At(l*.97,l*.8,.05,24).rotateZ(Math.PI/2*f),C.dark);x.position.x=m-f*.01,a.add(x);let g=new Pt(new Ve(l*.97,i*.035,8,28).rotateY(Math.PI/2),u);g.position.x=m+f*.012,a.add(g);let p=new Pt(new At(l*.66,l*.66,.025,20).rotateZ(Math.PI/2),C.grey);p.position.x=m-f*.025,a.add(p);let y=new Pt(V(.07,l*.28,l*.4,.02),h);y.position.set(m-f*.04,l*.18,l*.48),a.add(y);for(let A=0;A<s.spokes;A++){let w=A/s.spokes*Math.PI*2,_=l*(s.spokes>8?.09:.15),E=new Pt(V(.04,l*.78,_,.015),d);E.position.set(m+f*.018,Math.sin(w)*l*.47,Math.cos(w)*l*.47),E.rotation.x=Math.PI/2-w,a.add(E)}let v=new Pt(new At(l*.2,l*.24,.07,14).rotateZ(Math.PI/2),u);v.position.x=m+f*.035,a.add(v);let M=new Pt(new At(l*.09,l*.09,.08,8).rotateZ(Math.PI/2),C.dark);M.position.x=m+f*.05,a.add(M)}return a}var Su={};function MM(i){if(Su[i])return Su[i];let t=document.createElement("canvas");t.width=256,t.height=64;let e=t.getContext("2d");e.fillStyle="#f7f5ee",e.fillRect(0,0,256,64),e.strokeStyle="#222",e.lineWidth=5,e.strokeRect(3,3,250,58),e.fillStyle="#222",e.font="700 40px Nunito, Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,128,34);let n=new Cn(t);return n.colorSpace=Ue,Su[i]=new Ht({map:n,roughness:.45})}function je(i,t,e,n,s,r="AD 1 CUN"){let a=new Pt(new Fn(.46,.115),MM(r));a.position.set(t,e,n),s&&(a.rotation.y=Math.PI),i.add(a)}function dp(i,t,e,n,s,r){let a=e[0]-t[0],o=e[1]-t[1],l=Math.hypot(a,o),c=T(i,at(s,s,l+s*.6),r,n,(t[1]+e[1])/2,(t[0]+e[0])/2);return c.rotation.x=-Math.atan2(o,a),c}function Us(i,t,e,n,s){for(let r of[-1,1])T(i,at(.014,s-n,.016),C.trim,r*(t/2+.004),(n+s)/2,e,{noShadow:!0})}function Fs(i,t,e,n){for(let s of[-1,1])T(i,V(.04,.035,.16,.012),C.chrome,s*(t/2+.012),e,n,{noShadow:!0})}function si(i,t,e,n,s=.4,r=.17,a=!1){let o=r*.5;T(i,a?new At(o*1.25,o*1.25,.06,18).rotateX(Math.PI/2):V(s+.05,r+.05,.06,.03),C.trim,t,e,n-.01,{noShadow:!0}),T(i,a?new At(o,o,.07,18).rotateX(Math.PI/2):V(s,r,.07,.04),C.head,t,e,n+.01,{noShadow:!0}),T(i,new At(o*.42,o*.42,.04,10).rotateX(Math.PI/2),C.chrome,t+(a?0:s*.18),e,n+.05,{noShadow:!0}),a||T(i,at(s*.9,.022,.03),C.amber,t,e-r*.38,n+.04,{noShadow:!0})}function mi(i,t,e,n,s=.34,r=.14,a=!0){let o=a?-1:1;T(i,V(s+.04,r+.04,.05,.03),C.trim,t,e,n,{noShadow:!0}),T(i,V(s,r,.06,.03),C.tail,t,e,n+o*.012,{noShadow:!0}),T(i,at(s*.22,r*.55,.04),C.head,t-Math.sign(t||1)*s*.28,e,n+o*.03,{noShadow:!0})}function hs(i,t,e,n,s){for(let r of[-1,1])T(i,V(.17,.15,.09,.05),s,r*(t/2+.14),e,n),T(i,at(.1,.035,.035),C.trim,r*(t/2+.05),e-.04,n),T(i,at(.012,.12,.075),C.lens,r*(t/2+.14),e,n-.012*4*0,{noShadow:!0})}function Bn(i,t,e,n,s=C.seat,r=.42,a=1){let o=new zt;o.position.set(t,e,n),o.scale.setScalar(a),i.add(o),t=0,e=0,n=0,T(o,V(r,.12,.46,.05),s,t,e,n,{noShadow:!0}),T(o,V(r,.52,.1,.05),s,t,e+.3,n-.21,{noShadow:!0,rx:-.12}),T(o,V(r*.55,.16,.07,.03),s,t,e+.66,n-.25,{noShadow:!0,rx:-.12})}function ki(i,t,e,n,s,r=1){let a=new zt;a.position.set(t,e,n),a.scale.setScalar(r),i.add(a),t=0,e=0,n=0,T(a,V(.34,.42,.2,.08),C.shirt,t,e+.4,n-.12,{noShadow:!0}),T(a,new En(.115,14,10),C.skin,t,e+.77,n-.1,{noShadow:!0});for(let o of[-1,1])T(a,V(.07,.07,.38,.03),C.shirt,t+o*.2,e+.5,n+.1,{noShadow:!0,rx:.5});if(s){let o=new Ht({color:"#41507a",roughness:.8});T(a,new At(.125,.135,.07,14),o,t,e+.9,n-.1,{noShadow:!0}),T(a,V(.2,.02,.1,.01),o,t,e+.87,n+0,{noShadow:!0})}}function fp(i,t){let e=t.W*.22,n=t.sc||1;Bn(i,e,t.y+.07,t.fz,C.seat,.42,n),Bn(i,-e,t.y+.07,t.fz,C.seat,.42,n),t.rz!==void 0&&(T(i,V(t.W*.72,.12,.46,.05),C.seat,0,t.y+.07,t.rz,{noShadow:!0}),T(i,V(t.W*.72,.55*n,.1,.05),C.seat,0,t.y+.07+.3*n,t.rz-.2,{noShadow:!0,rx:-.12})),T(i,V(t.W-.28,.16,.42,.05),C.dash,0,t.dy,t.dz,{noShadow:!0}),T(i,V(t.W-.45,.06,.26,.03),C.dash,0,t.dy+.1,t.dz+.05,{noShadow:!0}),T(i,new Ve(.15,.02,6,18),C.trim,-e,t.dy+.12,t.dz-.22,{noShadow:!0,rx:-1.1}),ki(i,-e,t.y+.07,t.fz,t.hat,n)}var pp=new Ht({color:"#6b8fd6",roughness:.5}),vM={sedan(i,t){let e=i.body,n=t.W,s=t.L/4.4,r=a=>a*s;T(e,zi([[r(-2.2),.3],[r(2.2),.3],[r(2.2),.76],[r(1.6),.95],[r(.98),1],[r(-1.7),1],[r(-2.2),.9]],n,.14),i.paint);for(let a of[-1,1])T(e,V(.04,.03,1.25*s,.01),i.paint,a*n*.26,.985,r(1.45),{rx:.1});T(e,zi([[r(-1.3),1],[r(-.85),1.5],[r(.35),1.5],[r(.98),1]],n-.14,.07,.04),i.glass),T(e,V(n-.28,.08,1.3*s,.03),i.paint,0,1.5,r(-.25));for(let a of[-1,1]){let o=a*(n/2-.09);dp(e,[r(.35),1.5],[r(.98),1],o,.07,i.paint),dp(e,[r(-.85),1.5],[r(-1.3),1],o,.09,i.paint),T(e,at(.05,.5,.07),C.trim,o,1.25,r(-.28))}fp(e,{W:n-.12,y:.58,sc:.8,fz:r(.12),dz:r(.7),dy:1.12,rz:r(-.9),hat:t.cop});for(let a of[.66,-.3,-1.14])Us(e,n,r(a),.4,.98);Fs(e,n,.9,r(0)),Fs(e,n,.9,r(-.85));for(let a of[-1,1])T(e,at(.016,.03,2.9*s),C.trim,a*(n/2+.004),.99,r(-.3),{noShadow:!0}),T(e,V(.05,.09,2.9*s,.02),C.trim,a*(n/2-.01),.34,0,{noShadow:!0});T(e,V(n+.03,.27,.26,.09),i.paint,0,.46,r(2.15)),T(e,V(n+.03,.27,.26,.09),i.paint,0,.5,r(-2.15)),T(e,V(n*.62,.1,.06,.03),C.trim,0,.4,r(2.15)+.12,{noShadow:!0}),T(e,V(n*.5,.17,.06,.03),C.trim,0,.7,r(2.2)+.005,{noShadow:!0}),T(e,at(n*.5,.028,.04),C.chrome,0,.7,r(2.2)+.03,{noShadow:!0});for(let a of[-1,1])si(e,a*n*.34,.76,r(2.19),.36,.15),mi(e,a*n*.35,.86,r(-2.2),.4,.13),T(e,new At(.035,.035,.12,10).rotateX(Math.PI/2),C.chrome,a*n*.3,.34,r(-2.24));if(je(e,0,.47,r(2.15)+.131,!1),je(e,0,.55,r(-2.15)-.131,!0),hs(e,n,1.08,r(.78),i.paint),t.cop){let a=n/2+.006;for(let o of[-1,1])T(e,at(.02,.36,2.4*s),C.trim,o*a,.66,r(-.4),{noShadow:!0}),T(e,at(.02,.05,2.4*s),pp,o*a,.9,r(-.4),{noShadow:!0});cs(e,"POLISI",1.45,.3,n/2+.018,.66,r(-.3),{fg:"#ffffff"}),T(e,new At(.01,.01,.55,5),C.trim,n*.3,1.78,r(-1))}i.anchor={roof:{y:1.54,z:r(-.25),w:n-.4,len:1.1*s},front:{z:r(2.3),y:.55,w:n-.2},rear:{z:r(-2),y:1.02,w:n-.3},hood:{y:1,z:r(1.4)}}},jeep(i,t){let e=i.body,n=t.W;T(e,V(n,.6,3.7,.12),i.paint,0,.8,-.1),T(e,V(n-.08,.4,1.25,.12),i.paint,0,1.17,1.35),T(e,V(n-.1,.5,1.3,.06),i.paint,0,1.2,-1);for(let r of[-1,1])T(e,V(.06,.05,.16,.02),C.trim,r*.52,1.4,1.95,{noShadow:!0});T(e,V(.5,.06,.5,.03),C.trim,0,1.4,1.1,{noShadow:!0});for(let r of[-1,1])T(e,at(.07,.56,.08),C.trim,r*(n/2-.2),1.65,.62,{rx:-.35});T(e,at(n-.3,.46,.03),i.glass,0,1.64,.66,{rx:-.35}),T(e,at(n-.16,.06,.07),C.trim,0,1.9,.52),T(e,at(n-.16,.06,.07),C.trim,0,1.4,.78);for(let r of[-1,1])T(e,new At(.035,.035,.95,8),C.dark,r*(n/2-.2),1.62,-.7),T(e,new At(.035,.035,1.3,8).rotateX(Math.PI/2),C.dark,r*(n/2-.2),2.08,-.05),T(e,new At(.03,.03,.9,8),C.dark,r*(n/2-.2),1.62,.5);T(e,new At(.035,.035,n-.4,8).rotateZ(Math.PI/2),C.dark,0,2.08,-.7),Bn(e,n*.22,1.17,.35),Bn(e,-n*.22,1.17,.35),T(e,V(n-.2,.46,.4,.05),C.seat,0,1.4,-.75,{noShadow:!0}),T(e,V(n-.3,.16,.34,.05),C.dash,0,1.48,.95,{noShadow:!0}),T(e,new Ve(.15,.02,6,18),C.trim,-n*.22,1.62,.7,{noShadow:!0,rx:-1}),ki(e,-n*.22,1.17,.35,!1);for(let r of[-1,1])for(let a of[1.1,-1.15])T(e,V(.42,.1,1,.05),C.trim,r*(n/2-0),.92,a);T(e,V(n+.04,.17,.2,.06),C.trim,0,.55,2),T(e,V(n+.04,.17,.2,.06),C.trim,0,.55,-1.98);for(let r of[-1,1])si(e,r*(n/2-.35),1.2,2,.34,.34,!0),mi(e,r*(n/2-.14),1.05,-1.96,.12,.3),T(e,new At(.04,.04,.1,8).rotateX(Math.PI/2),C.amber,r*(n/2-.12),1.33,2,{noShadow:!0});T(e,V(n*.6,.38,.06,.03),C.trim,0,1.15,2);for(let r=-3;r<=3;r++)T(e,V(.04,.3,.04,.015),C.chrome,r*.115,1.15,2.03,{noShadow:!0});T(e,new At(.03,.03,.05,8).rotateX(Math.PI/2),C.chrome,0,.62,2.12),je(e,0,.6,2.101,!1),je(e,.3,.75,-1.98,!0),hs(e,n,1.45,.7,C.trim);let s=gp(.4,"offroad","hitam",!0);s.rotation.y=Math.PI/2,s.position.set(0,1.25,-2.12),s.traverse(r=>r.castShadow=!0),e.add(s),T(e,new At(.2,.2,.05,14).rotateX(Math.PI/2),C.dark,0,1.25,-2.28),i.anchor={roof:{y:2.1,z:-.2,w:n-.5,len:1.1},front:{z:2.05,y:.55,w:n},rear:{z:-2,y:1.5,w:n-.3},hood:{y:1.4,z:1.35}}},bus(i,t){let e=i.body,n=t.W,s=t.L;T(e,V(n,1.5,s,.16),i.paint,0,1.2,0),T(e,V(n-.02,1.12,s-.14,.12),i.glass,0,2.38,0),T(e,V(n-.08,.22,s-.04,.1),i.paint,0,3.08,0);let r=9;for(let h=0;h<=r;h++){let d=-s/2+.55+(s-1.1)*(h/r);for(let f of[-1,1])T(e,at(.05,1.12,.12),i.paint,f*(n/2-.02),2.38,d)}for(let h of[-1,0,1])T(e,at(.06,1,.06),C.trim,h*(n/2-.15)*(h===0?0:1),2.38,s/2+0);T(e,at(n-.2,.05,.06),C.trim,0,1.86,s/2+0);for(let h of[-1,1])T(e,at(.016,.06,s-.3),C.trim,h*(n/2+.006),1.78,0,{noShadow:!0}),T(e,at(.02,.22,s-.3),C.trim,h*(n/2+.006),.56,0,{noShadow:!0});for(let h=0;h<6;h++)for(let d of[-1,1]){if(d===1&&h===5)continue;let f=-s/2+1.1+h*1.12;T(e,V(.5,.1,.48,.04),C.seat,d*(n/2-.45),1.6,f,{noShadow:!0}),T(e,V(.5,.48,.09,.04),C.seat,d*(n/2-.45),1.9,f-.22,{noShadow:!0})}for(let h=0;h<5;h++)T(e,new At(.02,.02,1.5,6),C.amber,0,2.3,-s/2+1.7+h*1.7,{noShadow:!0});T(e,V(.46,.12,.5,.04),C.seat,-.6,1.6,s/2-1.1,{noShadow:!0}),T(e,V(.46,.5,.1,.04),C.seat,-.6,1.92,s/2-1.32,{noShadow:!0}),T(e,V(n-.4,.5,.5,.06),C.dash,0,1.78,s/2-.35,{noShadow:!0}),T(e,new Ve(.2,.025,6,18),C.trim,-.6,2.05,s/2-.8,{noShadow:!0,rx:-1}),ki(e,-.6,1.6,s/2-1.1,!1),T(e,V(n+.04,.26,.3,.08),C.trim,0,.62,s/2+0),T(e,V(n+.04,.26,.3,.08),C.trim,0,.62,-s/2-0);for(let h of[-1,1])si(e,h*(n/2-.35),.98,s/2+.02,.4,.2),mi(e,h*(n/2-.3),1,-s/2-.02,.36,.3),T(e,V(.1,.26,.04,.02),C.amber,h*(n/2-.08),1.18,s/2+.02,{noShadow:!0});je(e,0,.95,s/2+.035,!1,"AD 7 KOTA"),je(e,0,.95,-s/2-.035,!0,"AD 7 KOTA");let a=new bn({map:mp("KOTA 01","#101418","#ffb300",512,128),toneMapped:!1}),o=new Pt(new Fn(n*.5,.26),a);o.position.set(0,3,s/2-.02),e.add(o);for(let h=0;h<6;h++)T(e,at(n*.5,.03,.03),C.trim,0,1.5+h*.1,-s/2-.01,{noShadow:!0});let l=3.19,c=3.34;if(t.deck){T(e,V(n-.02,1.12,s-.14,.12),i.glass,0,3.78,0);for(let h=0;h<=r;h++){let d=-s/2+.55+(s-1.1)*(h/r);for(let f of[-1,1])T(e,at(.05,1.12,.12),i.paint,f*(n/2-.02),3.78,d)}T(e,V(n-.08,.22,s-.04,.1),i.paint,0,4.48,0);for(let h=0;h<7;h++)for(let d of[-1,1])T(e,V(.5,.1,.48,.04),C.seat,d*(n/2-.45),3.3,-s/2+1+h*1.3,{noShadow:!0}),T(e,V(.5,.48,.09,.04),C.seat,d*(n/2-.45),3.6,-s/2+.78+h*1.3,{noShadow:!0});for(let h=0;h<4;h++)T(e,new At(.02,.02,1,6),C.amber,0,3.8,-s/2+1.9+h*2.2,{noShadow:!0});T(e,at(n-.2,.05,.06),C.trim,0,3.3,s/2-0),l=4.59,c=4.74}T(e,V(1.4,.3,2.4,.1),C.white,0,c,-s*.2);for(let h=0;h<3;h++)T(e,new At(.2,.2,.03,14),C.trim,0,c+.16,-s*.2-.7+h*.7,{noShadow:!0});let u=s/2-1.15;T(e,at(.03,1.92,1.3),C.trim,n/2+.01,1.6,u),T(e,at(.05,.05,1.3),i.paint,n/2+.02,2.58,u,{noShadow:!0}),i.parts.doors=[];for(let h of[-1,1]){let d=new zt;d.position.set(n/2+.03,0,u+h*.63),e.add(d),T(d,at(.03,1.7,.56),i.glass,0,1.68,-h*.3,{noShadow:!0}),T(d,at(.045,1.76,.04),i.paint,0,1.68,-h*.03),T(d,at(.045,1.76,.04),i.paint,0,1.68,-h*.59),T(d,at(.045,.05,.6),i.paint,0,2.55,-h*.3),T(d,at(.045,.05,.6),i.paint,0,.82,-h*.3),d.userData.s=h,i.parts.doors.push(d)}cs(e,"BUS KOTA",3,.58,n/2+.014,.98,-1.2,{fg:"#ffffff"}),hs(e,n,2.05,s/2-.2,C.trim),i.anchor={roof:{y:l,z:s*.1,w:n-.6,len:3},front:{z:s/2+.15,y:.6,w:n},rear:{z:-s/2,y:t.deck?4.3:2.9,w:n-.3},hood:{y:2.2,z:s/2},wellFront:u-.7}},truck(i,t){let e=i.body,n=t.W,s=t.kind||(t.fire?"fire":"dump"),r=s==="fire",a=r?3:2.8;T(e,V(n-.5,.28,t.L-.3,.05),C.trim,0,.62,-.1),T(e,V(n,1.75,2.3,.2),i.paint,0,1.7,a),T(e,at(n-.18,.74,.05),i.glass,0,2.17,a+1.15,{rx:.08});for(let o of[-1,1])T(e,at(.05,.62,1.1),i.glass,o*(n/2+.004),2.15,a+.2);T(e,V(n*.8,.12,1.5,.05),i.paint,0,2.62,a+.3),T(e,V(n+.04,.32,.3,.09),i.paint,0,.62,a+1.18),T(e,V(n-.5,.5,.06,.04),C.trim,0,1.12,a+1.17);for(let o=0;o<4;o++)T(e,at(n-.6,.03,.04),C.chrome,0,.95+o*.12,a+1.21,{noShadow:!0});for(let o of[-1,1])si(e,o*(n/2-.25),1.2,a+1.17,.34,.22),mi(e,o*(n/2-.3),1,-t.L/2+.05,.3,.24),T(e,V(.3,.06,.7,.03),C.grey,o*(n/2+.05),.95,a+.3),T(e,new At(.26,.26,1.1,14).rotateX(Math.PI/2),C.grey,o*(n/2-.3),.78,a-2.2);for(let o of[-1,1])Us(e,n,a-.4,1,2.5);if(Fs(e,n,1.7,a-.1),je(e,0,.62,a+1.335,!1,"AD 9 CUN"),je(e,0,.7,-t.L/2-.16,!0,"AD 9 CUN"),hs(e,n+.1,2.05,a+1,C.trim),T(e,new At(.07,.07,1.9,10),C.chrome,n/2-.2,2.2,a-1.4),r){T(e,V(n-.06,1.95,4.5,.12),i.paint,0,1.78,-1.55),T(e,V(n+.03,.18,6.6,.04),C.white,0,1.25,-.2,{noShadow:!0});for(let p of[-1,1])for(let y=0;y<3;y++){T(e,V(.03,1,1.1,.02),C.grey,p*(n/2-.01),1.95,-.3-y*1.35,{noShadow:!0});for(let v=0;v<6;v++)T(e,at(.025,.02,1.1),C.trim,p*(n/2-.005),1.55+v*.16,-.3-y*1.35,{noShadow:!0});T(e,V(.04,.06,.2,.02),C.chrome,p*(n/2+.01),1.45,-0-y*1.35,{noShadow:!0})}let o=new zt;o.position.set(0,2.76,-3),e.add(o),T(o,new At(.58,.64,.24,20),C.dark,0,.12,0),T(o,V(1.1,.2,.46,.04),C.chrome,0,.34,0);let l=new zt;l.position.set(0,.5,0),o.add(l);for(let p of[-1,1])T(o,new At(.05,.05,.12,8).rotateZ(Math.PI/2),C.chrome,p*.5,.5,0);let c=(p,y,v)=>{let M=new zt;M.position.y=v,l.add(M);for(let A of[-1,1])T(M,at(.07,.09,p),C.chrome,A*y,0,p/2);for(let A=.16;A<p-.05;A+=.34)T(M,at(y*2,.035,.04),C.grey,0,0,A,{noShadow:!0});return M},u=c(4.2,.42,0),h=c(4,.31,.1),d=c(3.8,.2,.2),f=new zt;f.position.set(0,.1,3.8),f.rotation.x=.42,d.add(f),T(f,V(.34,.1,.2,.03),C.chrome,0,-.02,.02),T(f,new At(.05,.065,.42,10).rotateX(Math.PI/2),C.chrome,0,.04,.2,{noShadow:!0});let m=new Ce;m.position.set(0,.04,.43),f.add(m),i.parts.tt=o,i.parts.lad=l,i.parts.s2=h,i.parts.s3=d,i.parts.tipMuz=m,T(e,new At(.11,.13,.22,12),C.chrome,0,.9,a+1.4);let x=new zt;x.position.set(0,1.03,a+1.4),x.rotation.x=-.32,e.add(x),T(x,new At(.05,.07,.4,10).rotateX(Math.PI/2),C.chrome,0,0,.18,{noShadow:!0});let g=new Ce;g.position.set(0,0,.4),x.add(g),i.parts.bMuz=g,T(e,new At(.4,.4,.6,14).rotateZ(Math.PI/2),C.dark,0,2.95,-4),cs(e,"DAMKAR",2.6,.55,n/2+.014,2.35,a-5,{fg:"#ffffff"});for(let p of[-1,1])T(e,new At(.12,.12,1.3,10).rotateX(Math.PI/2),C.chrome,p*(n/2-.1),.95,-3.6);T(e,V(n-.3,.12,.35,.04),C.chrome,0,.75,a+1.4)}else if(s==="dump"){for(let p of[-1,1])T(e,at(.12,.34,4.9),C.dark,p*.72,.96,-1.6);let o=new zt;o.position.set(0,1.13,-4.05),e.add(o);let l=n-.1,c=5.2,u=1.15;T(o,V(l,.14,c,.04),i.cargo,0,.07,c/2);for(let p of[-1,1])T(o,V(.1,u,c,.03),i.cargo,p*(l/2-.05),.07+u/2,c/2);T(o,V(l,u+.5,.1,.03),i.cargo,0,.07+(u+.5)/2,c-.05);for(let p=0;p<6;p++)for(let y of[-1,1])T(o,V(.06,u+.02,.1,.02),C.grey,y*(l/2+.01),.07+u/2,.45+p*.86,{noShadow:!0});for(let p of[-1,1])T(o,at(.12,.06,c),C.grey,p*(l/2-.05),.07+u+.02,c/2,{noShadow:!0});let h=new zt;h.position.set(0,.07+u,.05),o.add(h),T(h,V(l-.14,u-.02,.08,.03),i.cargo,0,-u/2,0);for(let p=0;p<3;p++)T(h,V(.06,u-.1,.1,.02),C.grey,-.8+p*.8,-u/2,0,{noShadow:!0});T(h,new At(.035,.035,l-.1,8).rotateZ(Math.PI/2),C.chrome,0,0,0,{noShadow:!0});let d=new Ht({color:"#b39266",roughness:1}),f=T(o,new En(1,18,10),d,0,.12,c/2-.1,{noShadow:!1});f.scale.set(l/2-.12,.85,c/2-.28),f.userData.base=f.scale.clone();let m=new zt;e.add(m);let x=T(m,new At(.085,.085,1,10).rotateX(Math.PI/2),C.dark,0,0,.5,{noShadow:!0}),g=T(m,new At(.05,.05,1,10).rotateX(Math.PI/2),C.chrome,0,0,.5,{noShadow:!0});i.parts.bed=o,i.parts.gate=h,i.parts.load=f,i.parts.hyd=m,i.parts.hOut=x,i.parts.hIn=g,i.parts.hydA=new D(0,0,2),i.parts.hydB=new D(0,.75,-.9),i.parts.hinge=o.position.clone()}else if(s==="mixer"){for(let y of[-1,1])T(e,at(.12,.3,4.6),C.dark,y*.7,.95,-1.55);T(e,V(n-.7,.16,4.5,.05),C.trim,0,1.12,-1.6);let o=0,l=2.4,c=-1.5,u=new zt;u.position.set(o,l,c),u.rotation.x=-.2,e.add(u);let h=new zt;u.add(h);let d=[[.52,-2.4],[.78,-2.1],[1,-1.4],[1.12,-.2],[1.1,.7],[.92,1.6],[.5,2.2],[.22,2.42],[0,2.45]],f=new Cr(d.map(y=>new rt(y[0],y[1])),36);f.rotateX(Math.PI/2);let m=new As({color:"#f1efe6",roughness:.45,metalness:.15,clearcoat:.4});T(h,f,m,0,0,0);let x=y=>{for(let v=0;v<d.length-1;v++){let M=d[v],A=d[v+1];if(y>=M[1]&&y<=A[1])return M[0]+(A[0]-M[0])*(y-M[1])/(A[1]-M[1])}return .5};for(let y=0;y<2;y++){let v=[];for(let A=0;A<=80;A++){let w=A/80,_=-2+w*4,E=w*Math.PI*5+y*Math.PI,O=x(_)+.025;v.push(new D(Math.cos(E)*O,_,Math.sin(E)*O))}let M=new Ga(new wr(v),160,.06,6);M.rotateX(Math.PI/2),T(h,M,i.paint,0,0,0,{noShadow:!0})}T(h,new Ve(1.1,.07,6,30),C.grey,0,0,-.2+0,{noShadow:!0}),T(h,new Ve(.62,.045,6,22),C.grey,0,0,-2.3,{noShadow:!0}),T(u,new At(.12,.12,.3,10).rotateX(Math.PI/2),C.dark,0,0,2.55),T(e,V(n-1,1.1,.4,.06),C.dark,0,1.75,.45),T(e,V(1.5,.7,.5,.06),C.dark,0,1.55,-3.35),T(e,V(1,.5,.5,.06),C.grey,0,2.15,-3.95);let g=new zt;g.position.set(0,1.9,-4.1),e.add(g),T(g,at(.7,.06,2.4),C.chrome,0,0,-1.2);for(let y of[-1,1])T(g,at(.06,.26,2.4),C.chrome,y*.37,.12,-1.2);let p=new Ce;p.position.set(0,0,-2.4),g.add(p),T(e,new At(.05,.05,.8,8),C.dark,.9,1.5,-4.1,{noShadow:!0}),i.parts.spin=h,i.parts.chute=g,i.parts.chuteTip=p}else if(s==="garbage"){for(let h of[-1,1])T(e,at(.12,.3,4.6),C.dark,h*.72,.95,-1.5);T(e,V(n-.1,2.1,4.7,.18),i.cargo,0,2.2,-1.45);for(let h=0;h<5;h++)T(e,at(n-.06,.03,.03),C.grey,0,1.4+h*.4,-3.8,{noShadow:!0});T(e,V(n-.3,.9,1.15,.12),i.paint,0,1.55,-4.1),T(e,V(n-.5,.1,.9,.03),C.dark,0,1.97,-4.1);let o=new zt;o.position.set(0,2,-3.55),e.add(o),T(o,V(n-.5,.06,.8,.02),C.grey,0,.03,-.4);let l=new zt;l.position.set(0,1.35,-4.75),e.add(l);for(let h of[-1,1])T(l,at(.1,.1,1.2),C.chrome,h*.55,0,-.6);T(l,at(1.2,.1,.1),C.chrome,0,0,-1.2);let c=new zt;c.position.set(0,0,-1.25),l.add(c);let u=new Ht({color:"#58a86e",roughness:.6});T(c,V(.7,.95,.6,.06),u,0,-.5,-.32),T(c,V(.76,.08,.66,.03),u,0,-.02,-.32);for(let h of[-1,1])T(c,new At(.1,.1,.06,10).rotateZ(Math.PI/2),C.dark,h*.38,-.9,-.1);T(e,V(n-.2,.1,.1,.03),C.amber,0,3.35,0,{noShadow:!0}),cs(e,"KEBERSIHAN",2,.4,n/2-.045,2.35,-1.5,{fg:"#2e7d4f"}),i.parts.glift=l,i.parts.gbin=c,i.parts.hlid=o}else if(s==="tow"){for(let h of[-1,1])T(e,at(.12,.3,4.4),C.dark,h*.72,.92,-1.4);T(e,V(n-.1,.16,4.4,.04),i.cargo,0,1.1,-1.4);for(let h of[-1,1])T(e,V(.06,.22,4.4,.02),C.grey,h*(n/2-.08),1.28,-1.4,{noShadow:!0});T(e,V(n-.1,.6,.08,.03),i.paint,0,1.45,.78);for(let h=0;h<6;h++)T(e,at(n-.5,.012,.16),C.rubber,0,1.19,-3.4+h*.7,{noShadow:!0});T(e,V(1.1,.7,.9,.08),C.dark,0,1.55,-.2);let o=new zt;o.position.set(0,1.9,-.2),e.add(o),T(o,at(.34,.34,3.6),C.chrome,0,0,-1.8),T(o,at(.26,.26,2.6),C.amber,0,0,-1.4,{noShadow:!0}),T(o,new At(.22,.22,.4,14).rotateZ(Math.PI/2),C.dark,0,0,-3.6),T(o,new At(.17,.17,.5,14).rotateZ(Math.PI/2),C.dark,0,0,0);let l=new zt;l.position.set(0,0,-3.62),o.add(l);let c=T(l,new At(.03,.03,1,6),C.dark,0,-.5,0,{noShadow:!0}),u=new zt;l.add(u),T(u,V(.2,.22,.2,.05),C.amber,0,0,0),T(u,new Ve(.11,.035,6,14,Math.PI*1.4).rotateZ(Math.PI*.8),C.chrome,0,-.2,0),i.parts.boom=o,i.parts.cab=l,i.parts.cable=c,i.parts.hook=u}for(let o of[-1,1])T(e,V(.04,.36,.42,.02),C.trim,o*(n/2-.2),.55,-t.L/2+1.4);T(e,V(n,.2,.3,.06),C.trim,0,.5,-t.L/2),i.anchor=r?{roof:{y:2.68,z:a+.3,w:n-.7,len:1.2},front:{z:a+1.4,y:.7,w:n},rear:{z:-t.L/2+.5,y:2.8,w:n-.3},hood:{y:2,z:a}}:{roof:{y:2.68,z:a+.3,w:n-.7,len:1.2},front:{z:a+1.4,y:.7,w:n},rear:{z:-t.L/2+.3,y:2.55,w:n-.3},hood:{y:2,z:a}}},tractor(i,t){let e=i.body,n=t.W;T(e,V(.95,.85,2.1,.14),i.paint,0,1.38,1.25),T(e,V(.85,.12,1.9,.05),C.dark,0,1.86,1.25),T(e,V(.8,.8,2.6,.1),C.dark,0,1,0),T(e,V(1.3,.7,1.2,.1),C.grey,0,1.18,-.7),T(e,V(.9,.5,.5,.1),C.dark,0,.95,2.35);for(let l=0;l<5;l++)T(e,at(.7,.035,.04),C.chrome,0,1.15+l*.13,2.31,{noShadow:!0});for(let l of[-1,1])si(e,l*.34,1.62,2.31,.26,.2,!0);T(e,new At(.06,.06,1.4,8),C.chrome,.32,2.55,1.9),T(e,new At(.1,.07,.1,8),C.dark,.32,3.28,1.9);let s=-.65;for(let l of[-.55,.55])for(let c of[-.55,.55])T(e,at(.07,1.6,.07),C.dark,l,2.3,s+c);T(e,V(1.35,.1,1.6,.04),i.paint,0,3.12,s);for(let l of[-1,1])T(e,at(.03,1.2,1),i.glass,l*.56,2.35,s,{noShadow:!0});T(e,at(1.05,1.2,.03),i.glass,0,2.35,s+.58,{noShadow:!0}),T(e,at(1.05,1.2,.03),i.glass,0,2.35,s-.58,{noShadow:!0}),Bn(e,0,1.65,s-.1,C.seat,.5),T(e,new Ve(.17,.022,6,16),C.trim,0,2.1,s+.32,{noShadow:!0,rx:-1}),ki(e,0,1.65,s-.1,!0,.95);for(let l of[-1,1])T(e,V(.18,.1,.1,.03),C.amber,l*.6,3.1,s-.82,{noShadow:!0});T(e,V(.2,.14,.04,.02),C.tail,.45,2.05,s-.85,{noShadow:!0}),T(e,V(.2,.14,.04,.02),C.tail,-.45,2.05,s-.85,{noShadow:!0}),T(e,at(.1,.1,.7),C.dark,0,.9,-1.55),je(e,0,1,-1.62,!0,"AD 45 TR"),i.parts.arms=new zt;let r=i.parts.arms;r.position.set(0,1.55,.35),e.add(r);for(let l of[-1,1])T(r,at(.09,.16,2.9),C.chrome,l*.53,0,1.45),T(e,V(.1,.5,.26,.03),C.chrome,l*.53,1.35,.35);T(r,at(1.1,.1,.1),C.chrome,0,-.02,1.3);let a=new zt;a.position.set(0,0,2.9),r.add(a);let o=1.8;T(a,V(o,.07,.95,.03),C.grey,0,-.28,.45),T(a,V(o,.62,.07,.03),C.grey,0,.03,-0),T(a,V(o,.18,.07,.02),C.grey,0,-.1,.9,{rx:.5});for(let l of[-1,1])T(a,V(.06,.5,.95,.02),C.grey,l*(o/2-.03),-.04,.45);for(let l=0;l<6;l++)T(a,at(.13,.05,.16),C.chrome,-.75+l*.3,-.31,.99,{noShadow:!0});i.parts.bk=a,i.anchor={roof:{y:3.17,z:s,w:1,len:1.2},front:{z:2.55,y:1,w:1},rear:{z:-1.7,y:2.2,w:1},hood:{y:1.9,z:1.25}}},excavator(i,t){let e=i.body,n=t.W;T(e,V(n-.5,.5,5.4,.1),C.dark,0,1,0),T(e,V(n-.1,.5,.2,.05),i.paint,0,.62,3.1),T(e,V(n+.1,.42,.18,.05),C.chrome,0,.5,3.2);for(let h of[-1,1])T(e,at(.1,.1,.5),C.dark,h*.9,.6,3),si(e,h*.9,1.05,3,.3,.2),mi(e,h*.95,1,-2.78,.3,.2);je(e,0,.85,-2.82,!0,"AD 77 EX");let s=new zt;s.position.set(0,1.25,-.1),e.add(s),T(s,new At(1,1.1,.22,24),C.grey,0,.11,0),T(s,V(2.35,.26,3.3,.08),i.paint,0,.35,-.4),T(s,V(2,1,1,.12),C.dark,0,.98,-1.55),T(s,V(1.5,.75,1.5,.1),i.paint,-.2,.85,-.45);for(let h=0;h<5;h++)T(s,at(1.2,.03,.05),C.trim,-.2,1+h*0,-1+h*0-0,{noShadow:!0});let r=.7,a=.7;for(let h of[-.5,.5])for(let d of[-.55,.55])T(s,at(.06,1.35,.06),C.dark,r+h*.9,1.25,a+d);T(s,V(1.15,.09,1.35,.04),i.paint,r,1.95,a),T(s,at(1,1.1,.03),i.glass,r,1.4,a+.57,{noShadow:!0,rx:.1}),T(s,at(.03,1,.95),i.glass,r+.5,1.4,a,{noShadow:!0}),T(s,at(.03,1,.95),i.glass,r-.5,1.4,a,{noShadow:!0}),T(s,at(1,1,.03),i.glass,r,1.4,a-.57,{noShadow:!0}),Bn(s,r,.78,a-.15,C.seat,.5),ki(s,r,.78,a-.15,!0,.95),T(s,new Ve(.16,.02,6,16),C.trim,r,1.25,a+.3,{noShadow:!0,rx:-1}),T(s,V(.25,.1,.1,.03),C.amber,r,2.05,a-.4,{noShadow:!0}),T(s,new At(.05,.05,.9,8),C.chrome,-.8,1.55,-.25);let o=new zt;o.position.set(-.55,.75,1.15),s.add(o),T(o,V(.42,.5,3.3,.08),i.paint,0,0,1.65),T(o,new At(.2,.2,.55,14).rotateZ(Math.PI/2),C.dark,0,0,0);let l=new zt;l.position.set(0,0,3.3),o.add(l),T(l,new At(.17,.17,.5,14).rotateZ(Math.PI/2),C.dark,0,0,0),T(l,V(.3,.38,2.1,.07),i.paint,0,0,1.05);let c=new zt;c.position.set(0,0,2.1),l.add(c),T(c,new At(.14,.14,.4,12).rotateZ(Math.PI/2),C.dark,0,0,0);let u=1.25;T(c,new At(.7,.7,u,20,1,!0,Math.PI*.5,Math.PI*1.1).rotateZ(Math.PI/2),C.grey,0,-.15,.35);for(let h of[-1,1])T(c,new Ui(.7,14,Math.PI*.5,Math.PI*1.1).rotateY(Math.PI/2),C.grey,h*u/2,-.15,.35);for(let h=0;h<6;h++)T(c,at(.12,.14,.22),C.chrome,-.52+h*.21,-.82,.74,{noShadow:!0});i.parts.exTT=s,i.parts.boomE=o,i.parts.stickE=l,i.parts.bucketE=c,i.anchor={roof:{y:2,z:.7,w:.9,len:1},front:{z:3.3,y:.7,w:n},rear:{z:-2.85,y:2,w:n-.3},hood:{y:1.4,z:.5}}},angkot(i,t){let e=i.body,n=t.W;T(e,zi([[-2.1,.36],[2.1,.36],[2.1,.98],[1.75,1.12],[1.2,1.95],[1,2.2],[-2.08,2.2],[-2.1,2]],n,.16),i.paint),T(e,V(n-.12,.08,.1,.03),C.trim,0,2.18,1),T(e,at(n-.2,.62,.04),i.glass,0,1.62,1.55,{rx:.62});for(let r of[-1,1])T(e,at(.05,.55,.62),i.glass,r*(n/2+.004),1.7,1),T(e,at(.05,.5,1.05),i.glass,r*(n/2+.004),1.7,-1.3);T(e,at(.05,.5,.9),i.glass,-(n/2+.004),1.7,.1);for(let r of[-1,1]);T(e,at(n-.3,.45,.04),i.glass,0,1.75,-2.1,{noShadow:!0});for(let r of[-1,1])T(e,at(.016,.18,4),C.amber,r*(n/2+.004),1.18,0,{noShadow:!0}),T(e,at(.016,.05,4),C.white,r*(n/2+.005),.95,0,{noShadow:!0});for(let r of[-1,1])T(e,V(.4,.12,2.2,.04),C.seat,r*(n/2-.35),.98,-1,{noShadow:!0});for(let r of[-1,1])T(e,V(.1,.5,2.2,.04),C.seat,r*(n/2-.12),1.3,-1,{noShadow:!0});Bn(e,n*.2,1,1),Bn(e,-n*.2,1,1),ki(e,-n*.2,1,1,!1),T(e,new Ve(.15,.02,6,18),C.trim,-n*.2,1.4,1.42,{noShadow:!0,rx:-1}),T(e,at(.03,1.4,1),C.trim,n/2+.004,1.3,.1,{noShadow:!0});let s=new zt;s.position.set(n/2+.032,0,.1),e.add(s),T(s,V(.04,1.4,1,.03),i.paint,0,1.3,0),T(s,at(.03,.45,.8),i.glass,.018,1.65,0,{noShadow:!0}),T(s,V(.04,.04,.2,.01),C.chrome,.03,1.2,.35,{noShadow:!0}),i.parts.sdoor=s;for(let r of[1.35,.6])Us(e,n,r,.45,2.1);T(e,V(n+.03,.26,.26,.09),C.chrome,0,.5,2.08),T(e,V(n+.03,.26,.26,.09),C.chrome,0,.5,-2.08);for(let r of[-1,1])si(e,r*n*.34,.9,2.09,.3,.16),mi(e,r*(n/2-.12),1.15,-2.09,.16,.5);T(e,V(n*.5,.18,.06,.03),C.trim,0,.78,2.1,{noShadow:!0}),je(e,0,.55,-2.2,!0,"AD 1234 KT"),je(e,0,.5,2.22,!1,"AD 1234 KT"),hs(e,n,1.55,1.3,C.trim),cs(e,"ANGKOT 05",1.9,.42,n/2+.014,1.2,-1.15,{fg:"#ffffff"}),T(e,V(.7,.16,.22,.05),C.white,0,2.3,.7),i.anchor={roof:{y:2.2,z:-.3,w:n-.5,len:2.2},front:{z:2.1,y:.6,w:n-.2},rear:{z:-2.1,y:2,w:n-.3},hood:{y:1.1,z:1.7}}},pickup(i,t){let e=i.body,n=t.W;T(e,V(n,.62,1.9,.14),i.paint,0,.95,1.7),T(e,zi([[-.95,.65],[1.1,.65],[1.1,1.2],[.75,1.3],[.4,1.95],[-.7,1.95],[-.95,1.8]],n-.02,.12),i.paint),T(e,zi([[.4,1.25],[.2,1.88],[-.6,1.88],[-.85,1.25]],n-.08,.05,.03),i.glass),T(e,at(n-.2,.55,.04),i.glass,0,1.62,.92,{rx:.58}),fp(e,{W:n-.1,y:1,sc:.8,fz:.4,dz:.8,dy:1.3,rz:-.35,hat:!1});for(let a of[.05,.78])Us(e,n,a,.7,1.22);Us(e,n,-.45,.7,1.22),Fs(e,n,1.18,.55),Fs(e,n,1.18,-.2);let s=1;T(e,V(n-.1,.1,2,.03),C.dark,0,s,-1.75);for(let a of[-1,1])T(e,V(.08,.5,2,.03),i.paint,a*(n/2-.05),s+.28,-1.75);T(e,V(n-.1,.5,.08,.03),i.paint,0,s+.28,-.8);for(let a=0;a<4;a++)T(e,at(n-.3,.012,.05),C.trim,0,s+.06,-2.5+a*.5,{noShadow:!0});let r=new zt;r.position.set(0,s+.03,-2.76),e.add(r),T(r,V(n-.16,.5,.07,.03),i.paint,0,.27,-0),T(r,V(.3,.08,.04,.02),C.chrome,0,.42,-.05,{noShadow:!0}),i.parts.tgate=r,T(e,V(n+.03,.22,.24,.08),C.chrome,0,.62,2.72),T(e,V(n+.03,.22,.24,.08),C.chrome,0,.66,-2.78),T(e,V(n*.6,.38,.06,.03),C.trim,0,1,2.66);for(let a=-3;a<=3;a++)T(e,V(.04,.3,.04,.015),C.chrome,a*.12,1,2.69,{noShadow:!0});for(let a of[-1,1])si(e,a*(n/2-.3),1,2.66,.34,.2),mi(e,a*(n/2-.12),1.2,-2.79,.12,.3);je(e,0,.62,2.84,!1,"AD 88 PK"),je(e,0,.7,-2.91,!0,"AD 88 PK"),hs(e,n,1.4,.78,C.trim),i.anchor={roof:{y:1.99,z:0,w:n-.5,len:1.1},front:{z:2.7,y:.65,w:n-.1},rear:{z:-2.7,y:1.5,w:n-.3},hood:{y:1.3,z:1.9}}},icecream(i,t){let e=i.body,n=t.W;T(e,zi([[-2.2,.42],[2.2,.42],[2.2,1.02],[1.7,1.15],[1.3,1.9],[1.15,2.5],[-2.18,2.5],[-2.2,2.3]],n,.18),i.paint),T(e,at(n-.2,.7,.04),i.glass,0,1.72,1.55,{rx:.5});for(let o of[-1,1])T(e,at(.05,.6,.75),i.glass,o*(n/2+.004),1.8,.95);Bn(e,n*.2,1.05,1),Bn(e,-n*.2,1.05,1),ki(e,-n*.2,1.05,1,!1),T(e,new Ve(.15,.02,6,18),C.trim,-n*.2,1.45,1.4,{noShadow:!0,rx:-1}),T(e,at(.03,.85,1.7),C.trim,n/2+.004,1.6,-.55,{noShadow:!0}),T(e,V(.4,.07,1.9,.03),C.chrome,n/2+.12,1.14,-.55);let s=new zt;s.position.set(n/2+.03,2.05,-.55),e.add(s);let r=new Ht({roughness:.8,map:(()=>{let o=document.createElement("canvas");o.width=64,o.height=64;let l=o.getContext("2d");for(let u=0;u<8;u++)l.fillStyle=u%2?"#ffffff":"#f27e9c",l.fillRect(u*8,0,8,64);let c=new Cn(o);return c.colorSpace=Ue,c})()});T(s,V(.9,.04,1.85,.015),r,.45,0,0),T(s,V(.04,.12,1.85,.015),r,.9,-.05,0),i.parts.shutter=s;let a=new Ht({color:"#e4b36c",roughness:.8});T(e,new At(.42,.04,.9,14),a,0,2.95,-1.3),T(e,new En(.46,16,12),new Ht({color:"#f9b9cc",roughness:.6}),0,3.5,-1.3),T(e,new En(.38,16,12),new Ht({color:"#fff3dc",roughness:.6}),0,4,-1.3),T(e,new En(.09,10,8),new Ht({color:"#d63a4c",roughness:.4}),0,4.4,-1.3),T(e,new At(.1,.1,.22,10),C.dark,.7,2.63,.6,{noShadow:!0}),cs(e,"ES KRIM",2,.55,n/2+.014,1.12,-1.2,{fg:"#e0527a"}),T(e,at(.016,.07,4.2),C.white,-(n/2+.004),.78,0,{noShadow:!0}),T(e,at(.016,.07,4.2),C.white,n/2+.004,.78,0,{noShadow:!0}),Us(e,n,1.3,.5,2),T(e,V(n+.03,.26,.26,.09),C.chrome,0,.52,2.2),T(e,V(n+.03,.26,.26,.09),C.chrome,0,.54,-2.2);for(let o of[-1,1])si(e,o*n*.34,.92,2.21,.3,.16,!0),mi(e,o*(n/2-.12),1.2,-2.21,.16,.45);T(e,V(n*.5,.2,.06,.03),C.trim,0,.8,2.22,{noShadow:!0}),je(e,0,.58,-2.3,!0,"AD 9 ESKRIM"),je(e,0,.52,2.35,!1,"AD 9 ESKRIM"),hs(e,n,1.55,1.3,C.trim),i.anchor={roof:{y:2.5,z:.45,w:n-.6,len:.9},front:{z:2.25,y:.6,w:n-.2},rear:{z:-2.2,y:2.2,w:n-.3},hood:{y:1.1,z:1.8}}},racer(i,t){let e=i.body,n=t.W;T(e,zi([[-2.3,.3],[2.3,.3],[2.3,.52],[1.7,.62],[.7,.88],[-.5,.95],[-1.5,.82],[-2.3,.8]],n,.14),i.paint),T(e,zi([[-1,.9],[-.6,1.25],[.2,1.25],[.62,.9]],n-.7,.08,.04),i.glass),T(e,at(.42,.015,3.2),C.white,0,.9,.6,{noShadow:!0,rx:-.08});for(let r of[-1,1])T(e,at(.016,.1,1.5),C.white,r*(n/2+.004),.5,.3,{noShadow:!0}),T(e,V(.3,.03,.4,.01),C.trim,r*.45,.89,1,{noShadow:!0});cs(e,"7",.5,.45,n/2+.016,.68,-.5,{fg:"#ffffff",bg:"#e0527a"}),T(e,V(n+.2,.05,.5,.02),C.dark,0,.3,2.32),T(e,V(n+.05,.1,.1,.03),C.dark,0,.42,2.34),Bn(e,0,.5,-.15,C.seat,.5),ki(e,0,.5,-.15,!0,.85),T(e,new Ve(.13,.02,6,16),C.trim,0,.88,.3,{noShadow:!0,rx:-1.1});for(let r of[-1,1])si(e,r*n*.33,.58,2.2,.32,.1),mi(e,r*n*.34,.66,-2.3,.34,.1),T(e,new At(.06,.06,.2,10).rotateX(Math.PI/2),C.chrome,r*.3,.42,-2.36);for(let r of[-1,1])T(e,at(.06,.45,.2),C.dark,r*.55,1,-2),T(e,V(.04,.36,.75,.02),i.paint,r*(n/2-.02),1.16,-2.1);T(e,V(n-.1,.05,.5,.02),i.paint,0,1.2,-2,{rx:-.1});let s=new zt;s.position.set(0,1.28,-2.2),e.add(s),T(s,V(n-.14,.04,.3,.015),i.paint,0,0,.14),i.parts.flap=s,je(e,0,.45,-2.31,!0,"AD 7 RACE"),i.anchor={roof:{y:1.27,z:-.2,w:.7,len:.8},front:{z:2.3,y:.4,w:n-.2},rear:{z:-2.2,y:1.3,w:n-.4},hood:{y:.8,z:1.6}}},van(i,t){let e=i.body,n=t.W;T(e,zi([[-2.8,.34],[2.8,.34],[2.8,.98],[2.35,1.16],[1.45,2.1],[1.1,2.4],[-2.78,2.4],[-2.8,2.2]],n,.18),i.paint),T(e,at(n-.2,.7,.04),i.glass,0,1.68,1.8,{rx:.64});for(let s of[-1,1])T(e,at(.05,.6,.85),i.glass,s*(n/2+.004),1.8,1.2),T(e,at(.05,.18,.4),i.glass,s*(n/2+.004),1.95,-2.55,{noShadow:!0}),T(e,at(.03,.04,.95),C.trim,s*(n/2+.006),2.13,1.2);Bn(e,n*.2,1.1,1.1),Bn(e,-n*.2,1.1,1.1),ki(e,-n*.2,1.1,1.1,!1),T(e,new Ve(.15,.02,6,18),C.trim,-n*.2,1.52,1.55,{noShadow:!0,rx:-1});for(let s of[-1,1])T(e,at(.016,.2,4),C.red,s*(n/2+.004),1.2,-.8,{noShadow:!0}),T(e,at(.016,.05,4),pp,s*(n/2+.005),1.02,-.8,{noShadow:!0});for(let s of[1.85,.62,-.9])Us(e,n,s,.45,2.3);Fs(e,n,1.4,.3),Fs(e,n,1.4,1.5),cs(e,"AMBULANS",2.1,.5,n/2+.014,1.85,-1.1,{fg:"#d96b66",cross:!0}),T(e,V(n+.03,.26,.26,.09),i.paint,0,.48,2.78),T(e,V(n+.03,.26,.26,.09),i.paint,0,.5,-2.78),T(e,V(n*.6,.1,.06,.03),C.trim,0,.42,2.92,{noShadow:!0}),T(e,V(n*.5,.2,.06,.03),C.trim,0,.82,2.81,{noShadow:!0}),T(e,at(n*.5,.03,.04),C.chrome,0,.82,2.84,{noShadow:!0});for(let s of[-1,1])si(e,s*n*.37,.9,2.79,.34,.17),mi(e,s*(n/2-.1),1.2,-2.79,.16,.7);T(e,at(n-.36,1.46,.02),C.trim,0,1.46,-2.806,{noShadow:!0}),T(e,V(n-.5,.06,.5,.02),C.grey,0,.8,-2.55,{noShadow:!0}),T(e,V(.55,.12,1.5,.04),C.seat,0,.92,-2,{noShadow:!0}),i.parts.rdoors=[];for(let s of[-1,1]){let r=new zt;r.position.set(s*(n/2-.2),1.46,-2.84),e.add(r);let a=n/2-.22;T(r,V(a,1.44,.05,.02),i.paint,-s*a/2,0,0),T(r,at(a*.55,.34,.012),i.glass,-s*a/2,.36,-.03,{noShadow:!0}),T(r,at(.03,.22,.03),C.chrome,-s*(a-.08),-.1,-.04,{noShadow:!0}),r.userData.s=s,i.parts.rdoors.push(r)}je(e,0,.55,-2.93,!0,"AD 118 CUN"),je(e,0,.5,2.935,!1,"AD 118 CUN"),hs(e,n,1.55,1.7,C.trim),i.anchor={roof:{y:2.4,z:-.4,w:n-.4,len:2.2},front:{z:2.85,y:.6,w:n-.2},rear:{z:-2.8,y:2.4,w:n-.3},hood:{y:1.1,z:2.3}}}},zn=[{id:"mobil",name:"Mobil",icon:"\u{1F697}",build:"sedan",o:{L:4.4,W:1.8},R:.34,axles:[{z:1.35,steer:1},{z:-1.35}],paint:"#ee8b86",top:32,accel:15,defaults:{}},{id:"polisi",name:"Mobil Polisi",icon:"\u{1F693}",build:"sedan",o:{L:4.8,W:1.9,cop:!0},R:.35,axles:[{z:1.48,steer:1},{z:-1.48}],paint:"#f6f3ec",top:36,accel:17,defaults:{siren:"polisi"}},{id:"jeep",name:"Jip Offroad",icon:"\u{1F699}",build:"jeep",o:{W:1.85},R:.4,axles:[{z:1.2,steer:1},{z:-1.2}],paint:"#9fcb7c",top:27,accel:14,defaults:{wheel:"offroad",rack:!0,lamps:!0,bull:!0}},{id:"bus",name:"Bus",icon:"\u{1F68C}",build:"bus",o:{L:10.5,W:2.5},R:.52,axles:[{z:2.5,steer:1},{z:-3.1}],paint:"#f4cf7b",top:22,accel:8,defaults:{},feats:[{id:"door",icon:"\u{1F6AA}",name:"Buka / tutup pintu"}]},{id:"truk",name:"Truk",icon:"\u{1F69A}",build:"truck",arch:!1,o:{L:8.6,W:2.5},R:.52,axles:[{z:2.9,steer:1},{z:-1.3},{z:-2.65}],paint:"#86b6ec",top:21,accel:8.5,defaults:{},feats:[{id:"dump",icon:"\u23EB",name:"Bak naik / bongkar muatan"}]},{id:"pemadam",name:"Pemadam",icon:"\u{1F692}",build:"truck",arch:!1,aim:!0,o:{L:9,W:2.5,fire:!0},R:.52,axles:[{z:3,steer:1},{z:-1.9},{z:-3.2}],paint:"#ec7f78",top:23,accel:9,defaults:{siren:"pemadam"},feats:[{id:"ladder",icon:"\u{1FA9C}",name:"Tangga naik / turun"},{id:"ext",icon:"\u2194\uFE0F",name:"Tangga panjang / pendek"},{id:"spray",icon:"\u{1F4A6}",name:"Semprot air"}]},{id:"ambulans",name:"Ambulans",icon:"\u{1F691}",build:"van",o:{W:2},R:.4,axles:[{z:1.85,steer:1},{z:-1.75}],paint:"#f6f3ec",top:30,accel:13,defaults:{siren:"ambulans"},feats:[{id:"door",icon:"\u{1F6AA}",name:"Buka / tutup pintu belakang"}]},{id:"traktor",name:"Traktor",icon:"\u{1F69C}",build:"tractor",arch:!1,o:{W:1.7,L:4.4},R:.95,axles:[{z:1.55,steer:1,k:.55},{z:-.6}],paint:"#8fcf9e",top:17,accel:11,defaults:{},feats:[{id:"arm",icon:"\u2B06\uFE0F",name:"Lengan bucket naik / turun"},{id:"curl",icon:"\u{1FAA3}",name:"Bucket menuang / menggaruk"}]},{id:"ekskavator",name:"Ekskavator",icon:"\u{1F3D7}\uFE0F",build:"excavator",arch:!1,aim:!0,o:{W:2.5,L:6},R:.7,axles:[{z:2,steer:1},{z:-2}],paint:"#f6d46a",top:14,accel:8,defaults:{},feats:[{id:"xboom",icon:"\u{1F4AA}",name:"Boom naik / turun"},{id:"xstick",icon:"\u{1F9BE}",name:"Lengan tekuk / lurus"},{id:"xbucket",icon:"\u26CF\uFE0F",name:"Bucket menggali / menuang"}]},{id:"molen",name:"Truk Molen",icon:"\u{1F69B}",build:"truck",arch:!1,o:{L:8.6,W:2.5,kind:"mixer"},R:.52,axles:[{z:2.9,steer:1},{z:-1.3},{z:-2.65}],paint:"#f0b97a",top:20,accel:8,defaults:{},feats:[{id:"drum",icon:"\u{1F300}",name:"Drum berputar / berhenti"},{id:"chute",icon:"\u{1F9F1}",name:"Corong tuang beton"}]},{id:"derek",name:"Mobil Derek",icon:"\u{1F6FB}",build:"truck",arch:!1,o:{L:8.2,W:2.5,kind:"tow"},R:.52,axles:[{z:2.9,steer:1},{z:-1.7}],paint:"#f6f3ec",top:24,accel:10,defaults:{siren:"kuning"},feats:[{id:"tboom",icon:"\u{1F3D7}\uFE0F",name:"Boom naik / turun"},{id:"hook",icon:"\u{1FA9D}",name:"Kait turun / naik"}]},{id:"angkot",name:"Angkot",icon:"\u{1F690}",build:"angkot",o:{W:1.8,L:4.2},R:.36,axles:[{z:1.3,steer:1},{z:-1.3}],paint:"#79c28a",top:29,accel:13,defaults:{},feats:[{id:"door",icon:"\u{1F6AA}",name:"Buka / tutup pintu geser"}]},{id:"bustingkat",name:"Bus Tingkat",icon:"\u{1F68D}",build:"bus",o:{L:10.5,W:2.5,deck:!0},R:.52,axles:[{z:2.5,steer:1},{z:-3.1}],paint:"#ee8b86",top:20,accel:7.5,defaults:{},feats:[{id:"door",icon:"\u{1F6AA}",name:"Buka / tutup pintu"}]},{id:"pickup",name:"Pickup",icon:"\u{1F6FB}",build:"pickup",o:{W:1.95,L:5.5},R:.42,axles:[{z:1.7,steer:1},{z:-1.6}],paint:"#86b6ec",top:31,accel:14,defaults:{wheel:"offroad",bull:!0},feats:[{id:"door",icon:"\u{1F6FB}",name:"Buka / tutup bak belakang"}]},{id:"sampah",name:"Truk Sampah",icon:"\u{1F5D1}\uFE0F",build:"truck",arch:!1,o:{L:8.6,W:2.5,kind:"garbage"},R:.52,axles:[{z:2.9,steer:1},{z:-1.6}],paint:"#9ad0a6",top:21,accel:9,defaults:{},feats:[{id:"lift",icon:"\u267B\uFE0F",name:"Angkat tong sampah / turunkan"}]},{id:"eskrim",name:"Mobil Es Krim",icon:"\u{1F366}",build:"icecream",o:{W:2,L:4.4},R:.38,axles:[{z:1.55,steer:1},{z:-1.5}],paint:"#f9c6d4",top:24,accel:11,defaults:{},feats:[{id:"door",icon:"\u{1F366}",name:"Buka / tutup jendela jualan"},{id:"music",icon:"\u{1F3B5}",name:"Musik es krim"}]},{id:"balap",name:"Mobil Balap",icon:"\u{1F3CE}\uFE0F",build:"racer",o:{W:2,L:4.6},R:.34,axles:[{z:1.5,steer:1},{z:-1.45}],paint:"#ee8b86",top:46,accel:22,defaults:{wheel:"sport",spoiler:!1},feats:[{id:"drs",icon:"\u26A1",name:"Sayap DRS terbuka / tertutup"}]}],SM={none:{name:"Tanpa",icon:"\u{1F6AB}"},polisi:{name:"Polisi",icon:"\u{1F6A8}",a:"#ff1f1f",b:"#1f5bff"},kuning:{name:"Kuning",icon:"\u{1F7E1}",a:"#ffb000",b:"#ffb000"},ambulans:{name:"Ambulans",icon:"\u{1F691}",a:"#ff2a2a",b:"#ffffff"},pemadam:{name:"Pemadam",icon:"\u{1F692}",a:"#ff2a2a",b:"#ff2a2a"}},bM={terang:{name:"Terang",color:"#9dbdd3",op:.42},gelap:{name:"Gelap",color:"#1a2630",op:.86},biru:{name:"Biru",color:"#5b86bf",op:.62}},Ec=class{constructor(){this.group=new zt,this.body=new zt,this.group.add(this.body),this.paint=new As({color:"#ee8b86",metalness:.12,roughness:.4,clearcoat:.7,clearcoatRoughness:.15}),this.cargo=new Ht({color:"#e3e8ef",roughness:.6,metalness:.05}),this.glass=new As({color:"#8fb0c8",metalness:.15,roughness:.05,transparent:!0,opacity:.45,depthWrite:!1}),this.opt={paint:"#ee8b86",wheel:"std",rim:"chrome",siren:"none",rack:!1,bull:!1,spoiler:!1,lamps:!1,flag:!1,tint:"terang"},this.def=zn[0],this.wheels=[],this.lampMats=[],this.sirenA=null,this.sirenB=null,this.sirenLight=null,this.flagMesh=null,this.night=!1,this.braking=!1,this.parts={},this._resetState(),this.dumping=!1,this.rebuild()}setType(t){let e=zn.find(s=>s.id===t)||zn[0];this.def=e;let n={paint:e.paint,wheel:"std",rim:this.opt.rim,siren:"none",rack:!1,bull:!1,spoiler:!1,lamps:!1,flag:this.opt.flag,tint:this.opt.tint};this.opt=Object.assign(n,e.defaults),this._resetState(),this.rebuild()}set(t,e){this.opt[t]=e,this.rebuild()}clear(){for(let t of[this.body,...this.wheels.map(e=>e.pivot)])t.traverse(e=>{e.geometry&&!e.geometry.userData.shared&&e.geometry.dispose()});for(;this.body.children.length;)this.body.remove(this.body.children[0]);for(let t of this.wheels)this.group.remove(t.pivot);this.wheels=[];for(let t of this.fenders||[])this.group.remove(t),t.geometry.dispose();this.fenders=[];for(let t of this.discs||[])this.group.remove(t);this.discs=[]}get wheelR(){return this._r||this.def.R*bc[this.opt.wheel].scale}get lift(){return this._lift||0}get axleZ(){return this._zs||this.def.axles.map(t=>t.z)}_layout(){let t=this.def,e=this.anchor,n=bc[this.opt.wheel].scale,s=t.R*n,r;for(let a=0;a<40;a++){r=t.axles.map(u=>u.z);let o=u=>s*(t.axles[u].k||1);for(let u=1;u<r.length;u++){let h=1.15*(o(u-1)+o(u))+.12;r[u-1]-r[u]<h&&(r[u]=r[u-1]-h)}let l=r[0]+1.13*o(0)<=(e.wellFront!==void 0?e.wellFront:e.front.z+.3),c=r[r.length-1]-1.13*o(r.length-1)>=e.rear.z-.3;if(l&&c||s<=t.R*1.001)break;s=Math.max(t.R,s*.95)}this._r=s,this._zs=r,this._lift=2*(s-t.R)}_resetState(){let t={arm:.5,curl:.5,xboom:.35,xstick:.55,xbucket:.5,tboom:.12,hook:0,lift:0,drs:0};this.st=Object.assign({ladder:0,ext:0,spray:!1,dump:0,door:0,yaw:0,drum:1,chute:0,music:!1},t),this.cur=Object.assign({ladder:0,ext:0,dump:0,door:0,yaw:0,dumped:0,chute:0},t),this._dt=0,this._pose=Object.keys(t)}featOn(t){let e=this.def.feats&&this.def.feats[t];if(!e)return!1;let n=this.st;return this._pose.includes(e.id)?n[e.id]>.7:e.id==="music"?!!n.music:e.id==="ladder"?!!n.ladder:e.id==="ext"?!!n.ext:e.id==="spray"?n.spray:e.id==="dump"?!!n.dump:e.id==="drum"?!!n.drum:e.id==="chute"?!!n.chute:!!n.door}toggle(t){let e=this.def.feats&&this.def.feats[t];if(!e)return null;let n=this.st;if(this._pose.includes(e.id))return n[e.id]=n[e.id]>.7?0:1,e.name.split(" / ")[n[e.id]>.5?0:1];switch(e.id){case"music":return n.music=!n.music,n.music?"Musik es krim \u{1F3B5}":"Musik berhenti";case"drum":return n.drum=n.drum?0:1,n.drum?"Drum berputar":"Drum berhenti";case"chute":return n.chute=n.chute?0:1,n.chute?"Corong turun, beton keluar":"Corong naik";case"ladder":return n.ladder=n.ladder?0:1,n.ladder||(n.ext=0,n.yaw=0),n.ladder?"Tangga naik":"Tangga turun";case"ext":return n.ladder?(n.ext=n.ext?0:1,n.ext?"Tangga memanjang":"Tangga memendek"):(n.ladder=1,n.ext=1,"Tangga naik lalu memanjang");case"spray":return n.spray=!n.spray,n.spray?"Air menyembur \u{1F4A6}":"Air berhenti";case"dump":return n.dump=n.dump?0:1,n.dump?"Bak naik, muatan dibongkar":"Bak turun";default:return n.door=n.door?0:1,n.door?"Pintu terbuka":"Pintu tertutup"}}aim(t,e){(this.st.ladder||this.parts.exTT)&&(this.st.yaw=Math.max(-1.25,Math.min(1.25,this.st.yaw+t*e*.8)))}sprayAim(t,e){let n=this.parts;if(!this.st.spray||!(n.tipMuz||n.bMuz))return!1;let s=this.cur.ladder>.5&&n.tipMuz?n.tipMuz:n.bMuz;return this.group.updateMatrixWorld(!0),s.getWorldPosition(t),e.set(0,0,1).transformDirection(s.matrixWorld),!0}_anim(t){let e=this.parts,n=this.st,s=this.cur,r=(l,c,u)=>{let h=c-s[l];s[l]+=Math.max(-u*t,Math.min(u*t,h))},a=l=>l*l*(3-2*l),o=l=>Math.max(0,Math.min(1,l));if(this.dumping=!1,e.lad){r("ext",n.ext&&s.ladder>.97?1:0,.3),r("yaw",s.ladder>.6?n.yaw:0,1),r("ladder",n.ladder||s.ext>.02||Math.abs(s.yaw)>.03?1:0,.45),e.lad.rotation.x=-a(s.ladder)*.95,e.tt.rotation.y=s.yaw;let l=a(s.ext);e.s2.position.z=l*3.7,e.s3.position.z=l*7.2}if(e.bed){r("dump",n.dump?1:0,.28),s.dump>.95?this._dt=1:s.dump<.05&&(this._dt=0);let l=s.dumped;r("dumped",this._dt,.55),this.dumping=this._dt===1&&s.dump>.9&&s.dumped<.97;let c=a(s.dump)*.85;e.bed.rotation.x=-c,e.gate.rotation.x=a(o((s.dump-.2)/.3))*1.2;let u=e.load.userData.base,h=s.dumped;e.load.scale.set(u.x,u.y*(1-.85*h),u.z*(1-.35*h)),e.load.position.z=2.5-h*1.3;let d=e.hinge,f=e.hydA,m=e.hydB,x=d.y+f.z*Math.sin(c),g=d.z+f.z*Math.cos(c),p=0,y=x-m.y,v=g-m.z,M=Math.hypot(y,v);e.hyd.position.copy(m),e.hyd.quaternion.setFromUnitVectors(new D(0,0,1),new D(p,y/M,v/M));let A=Math.min(.95,M-.1),w=Math.min(M-.05,Math.max(.4,M-.6));e.hOut.scale.z=A,e.hOut.position.z=A/2,e.hIn.scale.z=w,e.hIn.position.z=M-w/2}for(let l of this._pose)r(l,n[l],l==="hook"?.6:.55);if(e.arms&&(e.arms.rotation.x=.3-1.05*a(s.arm),e.bk.rotation.x=-e.arms.rotation.x+(-.35+1.3*a(s.curl))),e.exTT&&(r("yaw",n.yaw,1.3),e.exTT.rotation.y=s.yaw,e.boomE.rotation.x=-(.15+.85*a(s.xboom)),e.stickE.rotation.x=.2+1.9*a(s.xstick),e.bucketE.rotation.x=-1.5+2.1*a(s.xbucket)),e.spin&&(r("chute",n.chute?1:0,.8),e.spin.rotation.z+=t*(n.drum?n.chute?2.4:1.5:0),e.chute.rotation.x=1.35-1.65*a(s.chute)),e.boom){e.boom.rotation.x=.08+.9*a(s.tboom),e.cab.rotation.x=-e.boom.rotation.x;let l=e.boom.position.y+3.62*Math.sin(e.boom.rotation.x),c=.35+(Math.max(.45,Math.min(2.7,l-.4))-.35)*a(s.hook);e.cable.scale.y=c,e.cable.position.y=-c/2,e.hook.position.y=-c-.1}if(e.tgate&&(r("door",n.door?1:0,1.2),e.tgate.rotation.x=-a(s.door)*1.55),e.shutter&&(r("door",n.door?1:0,1.1),e.shutter.rotation.z=-Math.PI/2+a(s.door)*1.85),e.flap&&(e.flap.rotation.x=-a(s.drs)*.65),e.glift&&(e.glift.rotation.x=-.5+2.75*a(s.lift),e.gbin.rotation.x=2.3*a(o((s.lift-.55)/.4)),e.hlid.rotation.x=-1.25*a(o((s.lift-.45)/.3))),e.sdoor&&(r("door",n.door?1:0,1),e.sdoor.position.z=.1-a(s.door)*1.05),e.doors){r("door",n.door?1:0,1.1);for(let l of e.doors)l.rotation.y=-l.userData.s*a(s.door)*1.75}if(e.rdoors){r("door",n.door?1:0,.9);for(let l of e.rdoors)l.rotation.y=-l.userData.s*a(s.door)*1.9}}pourPoint(t){return!this.parts.chuteTip||!this.st.chute||this.cur.chute<.95?!1:(this.group.updateMatrixWorld(!0),this.parts.chuteTip.getWorldPosition(t),!0)}dumpPoint(t){return this.dumping?(t.set(0,1.5,-4.5),this.body.localToWorld(t),!0):!1}rebuild(){this.clear();let t=this.def,e=this.opt;this.paint.color.set(e.paint),this.cargo.color.set(e.paint).lerp(new kt("#ffffff"),.7);let n=bM[e.tint];this.glass.color.set(n.color),this.glass.opacity=n.op,this.parts={},vM[t.build](this,t.o);let s=this.anchor;this._layout(),this.body.position.y=this.lift;let r=s.roof.y,a=r,o=s.roof.w;if(e.rack){let u=Math.max(1.2,s.roof.len*1.3),h=o*.92;for(let d of[-1,1])T(this.body,at(.05,.05,u),C.dark,d*h/2,r+.12,s.roof.z);for(let d=0;d<=4;d++)T(this.body,at(h,.05,.05),C.dark,0,r+.12,s.roof.z-u/2+u*d/4);for(let d of[-1,1])for(let f of[-1,1])T(this.body,at(.05,.12,.05),C.dark,d*h/2,r+.06,s.roof.z+f*u/2);T(this.body,V(h*.55,.28,u*.4,.05),C.dark,0,r+.28,s.roof.z-u*.2),a=r+.14}if(e.siren!=="none"){let u=SM[e.siren],h=Math.min(o,1.2);T(this.body,V(h,.07,.3,.03),C.dark,0,a+.04,s.roof.z+.1);let d=new Ht({color:u.a,emissive:u.a,emissiveIntensity:.2,roughness:.2,transparent:!0,opacity:.95}),f=new Ht({color:u.b,emissive:u.b,emissiveIntensity:.2,roughness:.2,transparent:!0,opacity:.95});T(this.body,V(h*.47,.13,.26,.05),d,-h*.25,a+.12,s.roof.z+.1,{noShadow:!0}),T(this.body,V(h*.47,.13,.26,.05),f,h*.25,a+.12,s.roof.z+.1,{noShadow:!0}),this.sirenA=d,this.sirenB=f,this.sirenCol=[new kt(u.a),new kt(u.b)],this.sirenPos=[-h*.25,h*.25],a+=.19}else this.sirenA=this.sirenB=null;if(e.lamps){let u=o*.9,h=s.roof.z+s.roof.len*.5;T(this.body,V(u,.1,.12,.03),C.dark,0,(e.rack?r+.18:r)+.07,h);for(let d=0;d<5;d++)T(this.body,new At(.06,.06,.05,10).rotateX(Math.PI/2),C.head,-u/2*.8+d*u*.8/4,(e.rack?r+.18:r)+.07,h+.08,{noShadow:!0})}if(e.bull){let u=s.front,h=u.w*.86,d=u.z+.14;for(let f of[-1,1])T(this.body,new At(.04,.04,.62,8),C.chrome,f*h/2,u.y+.15,d);T(this.body,new At(.04,.04,h,8).rotateZ(Math.PI/2),C.chrome,0,u.y+.46,d),T(this.body,new At(.04,.04,h,8).rotateZ(Math.PI/2),C.chrome,0,u.y-.14,d),T(this.body,new At(.035,.035,.6,8),C.chrome,0,u.y+.15,d);for(let f of[-1,1])T(this.body,at(.05,.05,.16),C.chrome,f*h/2,u.y+.46,d-.08)}if(e.spoiler){let u=s.rear,h=u.w*.95;for(let d of[-1,1])T(this.body,at(.06,.2,.08),C.dark,d*h*.36,u.y+.1,u.z);T(this.body,V(h,.05,.34,.02),this.paint,0,u.y+.22,u.z-.02,{rx:-.1});for(let d of[-1,1])T(this.body,at(.03,.14,.38),this.paint,d*h/2,u.y+.22,u.z-.02)}if(this.flagMesh=null,e.flag){let u=s.roof.w*.46,h=s.roof.z-s.roof.len*.4,d=a;T(this.body,new At(.012,.012,.95,6),C.chrome,u,d+.47,h,{noShadow:!0});let f=new Fn(.42,.28).translate(.21,0,0),m=document.createElement("canvas");m.width=60,m.height=40;let x=m.getContext("2d");x.fillStyle="#e8112d",x.fillRect(0,0,60,20),x.fillStyle="#fff",x.fillRect(0,20,60,20);let g=new Cn(m);g.colorSpace=Ue;let p=new Pt(f,new bn({map:g,side:an,toneMapped:!1}));p.position.set(u,d+.82,h),this.body.add(p),this.flagMesh=p}let l=this.wheelR,c=bc[e.wheel];for(let u=0;u<t.axles.length;u++)for(let h of[-1,1]){let d={z:this._zs[u],steer:t.axles[u].steer},f=l*(t.axles[u].k||1),m=c.tireW*Math.min(1.6,.8+f*.5),x=t.o.W/2+.03-m/2,g=new zt;g.position.set(h*x,f,d.z);let p=gp(f,e.wheel,e.rim);h<0&&(p.rotation.y=Math.PI*0),g.add(p),this.group.add(g),this.wheels.push({pivot:g,spin:p,steer:!!d.steer,r:f});let y=m+.1,v=new Pt(new At(f*1.13,f*1.13,y,24,1,!0,0,Math.PI).rotateZ(Math.PI/2),this.paint.clone?this.paint:this.paint);if(v.material=this.paint,v.material.side=an,v.position.set(h*x,f,d.z),v.castShadow=!0,this.group.add(v),this.fenders=this.fenders||[],this.fenders.push(v),t.arch!==!1){let M=new Pt(new Ui(f*1.2,22,0,Math.PI),C.trim);M.rotation.y=h*Math.PI/2,M.position.set(h*(t.o.W/2+.006),f,d.z),this.group.add(M),this.discs.push(M)}}this.lampsReady=!0,this.applyNight(),this._anim(0)}applyNight(){C.head.emissiveIntensity=this.night?3.2:.35,C.tail.emissiveIntensity=this.braking?3.2:this.night?1.2:.35}update(t,e,n,s,r,a,o){this._anim(t),(a!==this.night||o!==this.braking)&&(this.night=a,this.braking=o,this.applyNight());for(let l of this.wheels)l.spin.rotation.x+=e/l.r*t,l.steer&&(l.pivot.rotation.y=n*.5);if(this.sirenA){let l=r?Math.sin(s*14)>0:null;this.sirenA.emissiveIntensity=l===null?.2:l?4:.15,this.sirenB.emissiveIntensity=l===null?.2:l?.15:4}this.flagMesh&&(this.flagMesh.rotation.y=Math.sin(s*9)*.35-.2-Math.min(.8,Math.abs(e)*.03))}sirenPhase(t){return Math.sin(t*14)>0?0:1}};function _p(i=4.2){let t=new zt,e=new zt;t.add(e);let n=i+1.1;e.position.y=n;let s=new Ht({color:"#f4f7fb",roughness:.45,metalness:.35}),r=new Ht({color:"#4a5568",roughness:.5,metalness:.4}),a=[],o=[],l=["#ff5d73","#ffb347","#ffe066","#6ee7a8","#5ec8ff","#a78bfa","#ff8fd0"];for(let y of[-.45,.45]){let v=new Pt(new Ve(i,.09,8,72),s);v.position.z=y,v.castShadow=!0,e.add(v);let M=new Pt(new Ve(i*.55,.06,8,48),s);M.position.z=y,e.add(M)}let c=16,u=new At(.045,.045,i,6);for(let y=0;y<c;y++){let v=y/c*Math.PI*2;for(let A of[-.45,.45]){let w=new Pt(u,s);w.position.set(Math.cos(v)*i/2,Math.sin(v)*i/2,A),w.rotation.z=v-Math.PI/2,e.add(w)}let M=new Pt(new At(.03,.03,.9,5).rotateX(Math.PI/2),s);M.position.set(Math.cos(v)*i,Math.sin(v)*i,0),e.add(M)}let h=new En(.1,8,6);for(let y=0;y<48;y++){let v=y/48*Math.PI*2,M=new Ht({color:"#222",emissive:new kt(l[y%l.length]),emissiveIntensity:1.6});a.push(M);for(let A of[-.6,.6]){let w=new Pt(h,M);w.position.set(Math.cos(v)*(i+.14),Math.sin(v)*(i+.14),A),e.add(w)}}let d=[];for(let y=0;y<c;y++){let v=y/c*Math.PI*2,M=new zt;M.position.set(Math.cos(v)*i,Math.sin(v)*i,0),e.add(M);let A=new Ht({color:l[y%l.length],roughness:.4,metalness:.1});o.push(A);let w=new Pt(new At(.02,.02,.5,4),r);w.position.y=-.2,M.add(w);let _=new Pt(new mn(.78,.5,.8),A);_.position.y=-.62,_.castShadow=!0,M.add(_);let E=new Pt(new At(.3,.46,.18,10),s);E.position.y=-.3,M.add(E);let O=new Pt(new mn(.62,.26,.84),new Ht({color:"#bfe6ff",roughness:.1,transparent:!0,opacity:.7}));O.position.y=-.58,M.add(O),d.push(M)}let f=new Pt(new At(.4,.4,1.3,16).rotateX(Math.PI/2),r);e.add(f);for(let y of[-1,1])for(let v of[-.75,.75]){let M=Math.hypot(n,2.6),A=new Pt(new At(.12,.16,M,8),s);A.position.set(y*1.3,n/2,v),A.rotation.z=-y*Math.atan2(2.6,n),A.castShadow=!0,t.add(A)}let m=new Pt(new At(i*.95,i*1.05,.35,32),new Ht({color:"#d9d2c5",roughness:.8}));m.position.y=.17,m.receiveShadow=!0,t.add(m);let x=new Pt(new Ve(i*.95,.07,8,48).rotateX(Math.PI/2),new Ht({color:"#222",emissive:new kt("#ffe066"),emissiveIntensity:2}));x.position.y=.36,t.add(x);let g=.25,p=0;return t.userData.update=(y,v,M)=>{g+=((M?1.2:.22)-g)*Math.min(1,2*y),e.rotation.z-=g*y;for(let w of d)w.rotation.z=-e.rotation.z;p+=y*(M?7:2.4),a.forEach((w,_)=>{w.emissiveIntensity=.5+1.8*(.5+.5*Math.sin(p+_*.55))}),x.material.emissiveIntensity=1.3+Math.sin(v*3)*.8},t.userData.height=n+i+.6,t}var Dt=null,In=null,bu=null,Hi=null,Eu=null,Os=null,zr=null,Tc=null,Tu=!1,xp=.7;function EM(){let i=Dt.sampleRate*2,t=Dt.createBuffer(1,i,Dt.sampleRate),e=t.getChannelData(0);for(let n=0;n<i;n++)e[n]=Math.random()*2-1;return t}var xe={get ready(){return!!Dt},init(){if(Dt){Dt.state==="suspended"&&Dt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Dt=new i,In=Dt.createGain(),In.gain.value=Tu?0:xp*.6,In.connect(Dt.destination),Tc=EM();let t=Dt.createOscillator(),e=Dt.createOscillator(),n=Dt.createOscillator();t.type="sawtooth",e.type="square",n.type="triangle";let s=Dt.createBiquadFilter();s.type="lowpass",s.frequency.value=500,s.Q.value=2;let r=Dt.createGain();r.gain.value=0;let a=Dt.createGain(),o=Dt.createGain(),l=Dt.createGain();a.gain.value=.5,o.gain.value=.3,l.gain.value=.35;let c=Dt.createWaveShaper(),u=new Float32Array(256);for(let Z=0;Z<256;Z++){let X=Z/128-1;u[Z]=Math.tanh(X*3.2)}c.curve=u;let h=Dt.createBiquadFilter();h.type="lowpass",h.frequency.value=900,h.Q.value=.7;let d=Dt.createGain();d.gain.value=.7;let f=Dt.createOscillator();f.type="sine",f.frequency.value=8;let m=Dt.createGain();m.gain.value=.3,f.connect(m),m.connect(d.gain),t.connect(a),e.connect(o),n.connect(l),a.connect(s),o.connect(s),l.connect(s),s.connect(c),c.connect(h),h.connect(d),d.connect(r),r.connect(In),t.start(),e.start(),n.start(),f.start(),Hi={o1:t,o2:e,o3:n,lp:s,lp2:h,g:r,lfo:f,lg2:m};let x=Dt.createBufferSource();x.buffer=Tc,x.loop=!0;let g=Dt.createBiquadFilter();g.type="bandpass",g.frequency.value=700,g.Q.value=.6;let p=Dt.createGain();p.gain.value=0,x.connect(g),g.connect(p),p.connect(In),x.start(),Eu={bp:g,g:p};let y=Dt.createBufferSource();y.buffer=Tc,y.loop=!0;let v=Dt.createBiquadFilter();v.type="bandpass",v.frequency.value=2200,v.Q.value=.5;let M=Dt.createGain();M.gain.value=0,y.connect(v),v.connect(M),M.connect(In),y.start(),bu={g:M};let A=Dt.createOscillator();A.type="triangle",A.frequency.value=900;let w=Dt.createOscillator();w.type="sine",w.frequency.value=1;let _=Dt.createGain();_.gain.value=300,w.connect(_),_.connect(A.frequency);let E=Dt.createGain();E.gain.value=0;let O=Dt.createBiquadFilter();O.type="lowpass",O.frequency.value=3200,A.connect(O),O.connect(E),E.connect(In),A.start(),w.start(),Os={so:A,lfo:w,lg:_,g:E};let I=Dt.createOscillator(),U=Dt.createOscillator(),B=Dt.createOscillator();I.type=U.type="square",B.type="sawtooth";let q=Dt.createBiquadFilter();q.type="lowpass",q.frequency.value=1800,q.Q.value=1.2;let L=Dt.createGain();L.gain.value=0;let W=Dt.createGain();W.gain.value=.5,I.connect(q),U.connect(q),B.connect(W),W.connect(q),q.connect(L),L.connect(In),I.start(),U.start(),B.start(),zr={h1:I,h2:U,h3:B,hf:q,g:L}},setMuted(i){Tu=i,In&&In.gain.setTargetAtTime(i?0:xp*.6,Dt.currentTime,.05)},get muted(){return Tu},engine(i,t,e,n){if(!Dt)return;let s=Dt.currentTime,r=5,a=Math.min(.999,i)*r,o=Math.floor(a),l=a-o,c=.18+.82*(.25+.75*l)*(o===0?.8+.2*l:1)*(.55+.45*Math.min(1,i*2.5))*(t>.05?1:.8),u=n==="bus"||n==="truk"||n==="pemadam",f=(u?34:44)+c*(u?90:150);Hi.o1.frequency.setTargetAtTime(f,s,.05),Hi.o2.frequency.setTargetAtTime(f*.5,s,.05),Hi.o3.frequency.setTargetAtTime(f*1.5,s,.05),Hi.lp.frequency.setTargetAtTime(280+c*900+t*400,s,.08),Hi.lp2.frequency.setTargetAtTime(500+c*900+t*500,s,.08),Hi.lfo.frequency.setTargetAtTime((u?5:7)+c*(u?14:20),s,.08),Hi.lg2.gain.setTargetAtTime(.22+.16*t,s,.08),Hi.g.gain.setTargetAtTime(.1+.2*t+.06*c,s,.06),Eu.bp.frequency.setTargetAtTime(e?400:500+i*1400,s,.1),Eu.g.gain.setTargetAtTime(Math.min(.28,i*.2+(e?Math.min(.12,i*.3):0)),s,.1)},siren(i,t){if(!Dt)return;let e=Dt.currentTime;if(!i){Os.g.gain.setTargetAtTime(0,e,.08);return}let n={polisi:["sine",3.4,380,1050],ambulans:["square",1.25,160,820],pemadam:["sine",.5,520,950],kuning:["square",2.2,260,1250]}[t]||["sine",1,300,900];Os.lfo.type=n[0],Os.lfo.frequency.setTargetAtTime(n[1],e,.05),Os.lg.gain.setTargetAtTime(n[2],e,.05),Os.so.frequency.setTargetAtTime(n[3],e,.05),Os.g.gain.setTargetAtTime(.09,e,.05)},horn(i,t){if(!Dt)return;let e=Dt.currentTime,n={mobil:[420,530,840,2200,.12],polisi:[400,500,800,2400,.13],jeep:[330,415,660,1800,.14],bus:[196,247,392,1500,.17],truk:[140,175,280,1200,.2],pemadam:[165,208,330,1300,.2],ambulans:[520,650,1040,2800,.12]}[t]||[420,530,840,2200,.12];zr.h1.frequency.setTargetAtTime(n[0],e,.01),zr.h2.frequency.setTargetAtTime(n[1],e,.01),zr.h3.frequency.setTargetAtTime(n[2],e,.01),zr.hf.frequency.setTargetAtTime(n[3],e,.01),zr.g.gain.setTargetAtTime(i?n[4]:0,e,i?.015:.05)},jingle(i){if(!Dt||(this._jt&&(clearInterval(this._jt),this._jt=null),!i))return;let t=[523,659,784,659,587,698,880,698,659,784,1047,784,698,587,523,0],e=0,n=()=>{let s=t[e++%t.length];if(!s)return;let r=Dt.currentTime,a=Dt.createOscillator(),o=Dt.createGain();a.type="triangle",a.frequency.value=s,o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(.16,r+.02),o.gain.exponentialRampToValueAtTime(.001,r+.32),a.connect(o),o.connect(In),a.start(r),a.stop(r+.35)};n(),this._jt=setInterval(n,260)},beep(i=880,t=.18,e="sine",n=.25){if(!Dt)return;let s=Dt.currentTime,r=Dt.createOscillator(),a=Dt.createGain();r.type=e,r.frequency.setValueAtTime(i,s),r.frequency.exponentialRampToValueAtTime(i*1.5,s+t),a.gain.setValueAtTime(n,s),a.gain.exponentialRampToValueAtTime(.001,s+t+.05),r.connect(a),a.connect(In),r.start(s),r.stop(s+t+.08)},spray(i){bu&&bu.g.gain.setTargetAtTime(i?.22:0,Dt.currentTime,.12)},splash(i=1){if(!Dt)return;let t=Dt.currentTime,e=Dt.createBufferSource();e.buffer=Tc;let n=Dt.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(3500,t),n.frequency.exponentialRampToValueAtTime(400,t+.6);let s=Dt.createGain();s.gain.setValueAtTime(.35*Math.min(1,i),t),s.gain.exponentialRampToValueAtTime(.001,t+.7),e.connect(n),n.connect(s),s.connect(In),e.start(t,Math.random(),.8)},thud(i=1){if(!Dt)return;let t=Dt.currentTime,e=Dt.createOscillator();e.type="sine",e.frequency.setValueAtTime(120,t),e.frequency.exponentialRampToValueAtTime(40,t+.25);let n=Dt.createGain();n.gain.setValueAtTime(.4*Math.min(1,i),t),n.gain.exponentialRampToValueAtTime(.001,t+.3),e.connect(n),n.connect(In),e.start(t),e.stop(t+.35)}};var Oe=Math.PI*2,Hr="#d62828",zs="#1f5fbf",yp="#ffcc1a",Je="#111";function Ee(i,t){if(i.save(),i.translate(128,128),i.lineJoin="round",t==="ringW"||t==="ringB")i.fillStyle=t==="ringB"?zs:"#fff",i.beginPath(),i.arc(0,0,122,0,Oe),i.fill(),i.strokeStyle=Hr,i.lineWidth=26,i.beginPath(),i.arc(0,0,108,0,Oe),i.stroke(),i.strokeStyle="#fff",i.lineWidth=5,i.beginPath(),i.arc(0,0,124,0,Oe),i.stroke();else if(t==="blue")i.fillStyle=zs,i.beginPath(),i.arc(0,0,122,0,Oe),i.fill(),i.strokeStyle="#fff",i.lineWidth=8,i.beginPath(),i.arc(0,0,112,0,Oe),i.stroke();else if(t==="diamond")i.rotate(Math.PI/4),i.fillStyle="#111",Zn(i,-88,-88,176,176,14),i.fill(),i.fillStyle=yp,Zn(i,-80,-80,160,160,10),i.fill(),i.rotate(-Math.PI/4);else if(t==="rect")i.fillStyle="#fff",Zn(i,-118,-118,236,236,26),i.fill(),i.fillStyle=zs,Zn(i,-108,-108,216,216,18),i.fill();else if(t==="octa"){i.beginPath();for(let e=0;e<8;e++){let n=(e+.5)/8*Oe;i.lineTo(Math.cos(n)*124,Math.sin(n)*124)}i.closePath(),i.fillStyle="#fff",i.fill(),i.beginPath();for(let e=0;e<8;e++){let n=(e+.5)/8*Oe;i.lineTo(Math.cos(n)*110,Math.sin(n)*110)}i.closePath(),i.fillStyle=Hr,i.fill()}i.restore()}function Zn(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}var Le=(i,t,e,n=1)=>{i.save(),i.translate(128,128),i.scale(n,n),i.fillStyle=t,i.strokeStyle=t,i.lineCap="round",i.lineJoin="round",e(i),i.restore()},us=(i,t=0,e=0,n=1)=>{i.save(),i.translate(t,e),i.scale(n,n),i.lineWidth=11,i.beginPath(),i.arc(0,-46,10,0,Oe),i.fill(),i.beginPath(),i.moveTo(0,-30),i.lineTo(0,10),i.moveTo(0,-22),i.lineTo(-18,0),i.moveTo(0,-22),i.lineTo(20,-6),i.moveTo(0,10),i.lineTo(-14,42),i.moveTo(0,10),i.lineTo(16,42),i.stroke(),i.restore()},wc=(i,t=0,e=0,n=1)=>{i.save(),i.translate(t,e),i.scale(n,n),Zn(i,-42,-8,84,30,8),i.fill(),Zn(i,-26,-30,52,28,9),i.fill(),i.fillStyle="rgba(255,255,255,.0)",i.restore(),i.save(),i.translate(t,e),i.scale(n,n);let s=i.fillStyle;i.beginPath(),i.arc(-24,24,11,0,Oe),i.arc(24,24,11,0,Oe),i.fill(),i.restore()},TM=(i,t=0,e=0,n=1)=>{i.save(),i.translate(t,e),i.scale(n,n),i.lineWidth=9,i.beginPath(),i.arc(-34,22,17,0,Oe),i.stroke(),i.beginPath(),i.arc(34,22,17,0,Oe),i.stroke(),i.beginPath(),i.moveTo(-34,22),i.lineTo(-8,-6),i.lineTo(26,-6),i.lineTo(34,22),i.moveTo(26,-6),i.lineTo(20,-28),i.lineTo(36,-30),i.moveTo(-8,-6),i.lineTo(-4,-20),i.lineTo(-22,-20),i.stroke(),i.beginPath(),i.arc(-6,-34,9,0,Oe),i.fill(),i.fillRect(-16,-8,38,24),Zn(i,-34,-22,40,12,5),i.fill(),i.lineWidth=12,i.beginPath(),i.moveTo(-6,-22),i.lineTo(-2,-42),i.stroke(),i.restore()},wM=(i,t,e,n=18,s=34)=>{i.lineWidth=n,i.beginPath(),i.moveTo(t,0),i.lineTo(e-s*.5,0),i.stroke(),i.beginPath(),i.moveTo(e,0),i.lineTo(e-s,-s*.8),i.lineTo(e-s,s*.8),i.closePath(),i.fill()},AM=(i,t,e,n,s=20)=>{i.save(),i.translate(128,128),i.strokeStyle=t,i.lineWidth=s,i.lineCap="butt",i.beginPath(),i.moveTo(e[0],e[1]),i.lineTo(n[0],n[1]),i.stroke(),i.restore()},co=(i,t,e,n,s=0)=>{i.save(),i.translate(128,128),i.fillStyle=e,i.font=`900 ${n}px Nunito, Arial, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillText(t,0,s),i.restore()},Bs=i=>AM(i,Hr,[-72,-72],[72,72],20);var gi=[{id:"stop",cat:"larangan",name:"Berhenti (STOP)",mean:"Berhenti dulu sebentar. Lihat kanan dan kiri, kalau aman baru jalan lagi.",draw:i=>{Ee(i,"octa"),co(i,"STOP","#fff",62)}},{id:"masuk",cat:"larangan",name:"Dilarang Masuk",mean:"Kendaraan tidak boleh masuk lewat jalan ini.",draw:i=>{Ee(i,"ringW"),i.fillStyle=Hr,i.fillRect(38,108,180,40),i.clearRect(0,0,0,0)}},{id:"berhenti",cat:"larangan",name:"Dilarang Berhenti",mean:"Kendaraan tidak boleh berhenti di sini, walau sebentar.",draw:i=>{Ee(i,"ringW"),co(i,"S",Je,128,6),Bs(i)}},{id:"parkir",cat:"larangan",name:"Dilarang Parkir",mean:"Kendaraan boleh lewat, tetapi tidak boleh diparkir di sini.",draw:i=>{Ee(i,"ringW"),co(i,"P",Je,128,6),Bs(i)}},{id:"kiri",cat:"larangan",name:"Dilarang Belok Kiri",mean:"Kendaraan tidak boleh belok ke kiri di sini.",draw:i=>{Ee(i,"ringW"),Le(i,Je,t=>{t.save(),t.rotate(-Math.PI/2),t.translate(0,8),t.lineWidth=20,t.beginPath(),t.moveTo(0,50),t.lineTo(0,-6),t.stroke(),t.restore(),t.beginPath(),t.moveTo(-6,-2),t.lineTo(-56,-2),t.stroke(),t.beginPath(),t.moveTo(-72,-2),t.lineTo(-40,-30),t.lineTo(-40,26),t.fill(),t.lineWidth=20,t.beginPath(),t.moveTo(-6,-2),t.lineTo(-6,56),t.stroke()}),Bs(i)}},{id:"putar",cat:"larangan",name:"Dilarang Putar Balik",mean:"Kendaraan tidak boleh berbalik arah di sini.",draw:i=>{Ee(i,"ringW"),Le(i,Je,t=>{t.lineWidth=20,t.beginPath(),t.moveTo(-34,56),t.lineTo(-34,-14),t.arc(0,-14,34,Math.PI,0),t.lineTo(34,8),t.stroke(),t.beginPath(),t.moveTo(34,46),t.lineTo(8,4),t.lineTo(60,4),t.fill()},.95),Bs(i)}},{id:"kec40",cat:"larangan",name:"Batas Kecepatan 40",mean:"Kendaraan tidak boleh lebih cepat dari 40 kilometer per jam.",draw:i=>{Ee(i,"ringW"),co(i,"40",Je,92)}},{id:"motor",cat:"larangan",name:"Dilarang Masuk Sepeda Motor",mean:"Sepeda motor tidak boleh masuk lewat jalan ini.",draw:i=>{Ee(i,"ringW"),Le(i,Je,t=>TM(t,0,4,.95)),Bs(i)}},{id:"pejalan",cat:"larangan",name:"Dilarang Pejalan Kaki",mean:"Orang yang berjalan kaki tidak boleh lewat di sini.",walk:!0,draw:i=>{Ee(i,"ringW"),Le(i,Je,t=>us(t,0,4,1)),Bs(i)}},{id:"klakson",cat:"larangan",name:"Dilarang Membunyikan Klakson",mean:"Jangan membunyikan klakson di sini, supaya tenang. Misalnya dekat rumah sakit.",draw:i=>{Ee(i,"ringW"),Le(i,Je,t=>{t.beginPath(),t.moveTo(-50,-14),t.lineTo(-20,-14),t.lineTo(26,-48),t.lineTo(26,48),t.lineTo(-20,14),t.lineTo(-50,14),t.closePath(),t.fill(),t.lineWidth=9,t.beginPath(),t.arc(30,0,24,-.9,.9),t.stroke(),t.beginPath(),t.arc(30,0,44,-.9,.9),t.stroke()},.9),Bs(i)}},{id:"tikkanan",cat:"peringatan",name:"Tikungan ke Kanan",mean:"Hati-hati, di depan ada tikungan ke kanan. Pelankan kendaraan.",draw:i=>{Ee(i,"diamond"),Le(i,Je,t=>{t.lineWidth=18,t.beginPath(),t.moveTo(-22,56),t.lineTo(-22,0),t.quadraticCurveTo(-22,-30,10,-30),t.lineTo(26,-30),t.stroke(),t.beginPath(),t.moveTo(52,-30),t.lineTo(22,-56),t.lineTo(22,-4),t.fill()},.82)}},{id:"tikkiri",cat:"peringatan",name:"Tikungan ke Kiri",mean:"Hati-hati, di depan ada tikungan ke kiri. Pelankan kendaraan.",draw:i=>{Ee(i,"diamond"),Le(i,Je,t=>{t.scale(-1,1),t.lineWidth=18,t.beginPath(),t.moveTo(-22,56),t.lineTo(-22,0),t.quadraticCurveTo(-22,-30,10,-30),t.lineTo(26,-30),t.stroke(),t.beginPath(),t.moveTo(52,-30),t.lineTo(22,-56),t.lineTo(22,-4),t.fill()},.82)}},{id:"perempatan",cat:"peringatan",name:"Persimpangan Empat",mean:"Di depan ada perempatan jalan. Hati-hati dan pelan-pelan.",draw:i=>{Ee(i,"diamond"),Le(i,Je,t=>{t.lineWidth=18,t.beginPath(),t.moveTo(0,-62),t.lineTo(0,62),t.moveTo(-62,0),t.lineTo(62,0),t.stroke()},.8)}},{id:"tanjakan",cat:"peringatan",name:"Tanjakan Curam",mean:"Di depan jalan menanjak curam. Gunakan tenaga mesin yang cukup.",draw:i=>{Ee(i,"diamond"),Le(i,Je,t=>{t.beginPath(),t.moveTo(-56,46),t.lineTo(56,46),t.lineTo(56,-30),t.closePath(),t.fill(),t.save(),t.rotate(-.5),t.translate(10,-40),wc(t,0,0,.55),t.restore()},.82)}},{id:"turunan",cat:"peringatan",name:"Turunan Curam",mean:"Di depan jalan menurun curam. Pelan-pelan dan jangan ngebut.",draw:i=>{Ee(i,"diamond"),Le(i,Je,t=>{t.scale(-1,1),t.beginPath(),t.moveTo(-56,46),t.lineTo(56,46),t.lineTo(56,-30),t.closePath(),t.fill(),t.save(),t.rotate(-.5),t.translate(10,-40),wc(t,0,0,.55),t.restore()},.82)}},{id:"anak",cat:"peringatan",name:"Hati-hati Anak-anak",mean:"Banyak anak-anak menyeberang, misalnya dekat sekolah. Kendaraan harus pelan-pelan.",walk:!0,draw:i=>{Ee(i,"diamond"),Le(i,Je,t=>{us(t,-20,2,.62),us(t,22,14,.42)},.95)}},{id:"kereta",cat:"peringatan",name:"Perlintasan Kereta Api",mean:"Di depan ada rel kereta api. Berhenti, lihat, dengar, baru lewat kalau aman.",draw:i=>{Ee(i,"diamond"),Le(i,Je,t=>{Zn(t,-36,-50,72,70,10),t.fill(),t.fillStyle=yp,t.fillRect(-26,-40,20,22),t.fillRect(6,-40,20,22),t.fillStyle=Je,t.lineWidth=8,t.beginPath(),t.moveTo(-44,56),t.lineTo(-16,22),t.moveTo(44,56),t.lineTo(16,22),t.moveTo(-34,44),t.lineTo(34,44),t.stroke(),t.beginPath(),t.arc(-18,26,6,0,Oe),t.arc(18,26,6,0,Oe),t.fill()},.82)}},{id:"lampu",cat:"peringatan",name:"Ada Lampu Lalu Lintas",mean:"Di depan ada lampu lalu lintas. Merah berhenti, kuning hati-hati, hijau jalan.",walk:!0,draw:i=>{Ee(i,"diamond"),Le(i,Je,t=>{Zn(t,-22,-56,44,112,10),t.fill(),[["#e63946",-34],["#ffcc1a",0],["#2fbf71",34]].forEach(([e,n])=>{t.fillStyle=e,t.beginPath(),t.arc(0,n,13,0,Oe),t.fill()})},.8)}},{id:"awasorang",cat:"peringatan",name:"Awas Penyeberangan Orang",mean:"Di depan banyak orang menyeberang. Kendaraan harus pelan dan berhenti kalau ada yang menyeberang.",walk:!0,draw:i=>{Ee(i,"diamond"),Le(i,Je,t=>{us(t,0,-14,.78);for(let e=0;e<4;e++)t.fillRect(-60+e*32,46,20,16)},.85)}},{id:"licin",cat:"peringatan",name:"Jalan Licin",mean:"Jalan di depan licin. Jangan ngebut dan jangan mengerem mendadak.",draw:i=>{Ee(i,"diamond"),Le(i,Je,t=>{wc(t,0,-10,.7),t.lineWidth=8,t.beginPath(),t.moveTo(-34,40),t.quadraticCurveTo(-20,28,-6,40),t.quadraticCurveTo(8,52,22,40),t.quadraticCurveTo(34,32,40,38),t.stroke()},.85)}},{id:"polisitidur",cat:"peringatan",name:"Polisi Tidur",mean:"Di depan ada gundukan di jalan. Pelankan kendaraan supaya tidak terguncang.",draw:i=>{Ee(i,"diamond"),Le(i,Je,t=>{t.beginPath(),t.moveTo(-60,40),t.lineTo(-24,40),t.quadraticCurveTo(0,-14,24,40),t.lineTo(60,40),t.lineTo(60,52),t.lineTo(-60,52),t.closePath(),t.fill(),wc(t,-2,-16,.45)},.8)}},{id:"sepeda",cat:"perintah",name:"Jalur Sepeda",mean:"Jalur khusus untuk pengendara sepeda.",draw:i=>{Ee(i,"blue"),Le(i,"#fff",t=>{t.lineWidth=8,t.beginPath(),t.arc(-38,26,24,0,Oe),t.arc(38,26,24,0,Oe),t.stroke(),t.beginPath(),t.moveTo(-38,26),t.lineTo(-6,-16),t.lineTo(26,-16),t.lineTo(38,26),t.moveTo(-6,-16),t.lineTo(8,26),t.lineTo(-38,26),t.moveTo(26,-16),t.lineTo(20,-36),t.lineTo(36,-36),t.moveTo(-6,-16),t.lineTo(-10,-30),t.lineTo(-24,-30),t.stroke()},.8)}},{id:"jalurpejalan",cat:"perintah",name:"Jalur Pejalan Kaki",mean:"Jalur khusus untuk orang yang berjalan kaki. Pejalan kaki jalan di sini.",walk:!0,draw:i=>{Ee(i,"blue"),Le(i,"#fff",t=>us(t,-22,2,.78)),Le(i,"#fff",t=>us(t,34,14,.5))}},{id:"wajibkiri",cat:"perintah",name:"Wajib Belok Kiri",mean:"Kendaraan harus belok ke kiri di sini.",draw:i=>{Ee(i,"blue"),Le(i,"#fff",t=>{t.lineWidth=22,t.beginPath(),t.moveTo(26,56),t.lineTo(26,0),t.quadraticCurveTo(26,-24,0,-24),t.lineTo(-20,-24),t.stroke(),t.beginPath(),t.moveTo(-58,-24),t.lineTo(-20,-58),t.lineTo(-20,10),t.fill()},.85)}},{id:"wajiblurus",cat:"perintah",name:"Wajib Lurus",mean:"Kendaraan harus terus lurus ke depan.",draw:i=>{Ee(i,"blue"),Le(i,"#fff",t=>{t.rotate(-Math.PI/2),wM(t,-52,60,24,56)})}},{id:"parkirok",cat:"petunjuk",name:"Tempat Parkir",mean:"Kendaraan boleh parkir di sini.",draw:i=>{Ee(i,"rect"),co(i,"P","#fff",150,6)}},{id:"rs",cat:"petunjuk",name:"Rumah Sakit",mean:"Di dekat sini ada rumah sakit, tempat orang sakit dirawat.",walk:!0,draw:i=>{Ee(i,"rect"),i.save(),i.translate(128,128),i.fillStyle="#fff",i.fillRect(-26,-64,52,128),i.fillRect(-64,-26,128,52),i.fillStyle=Hr,i.fillRect(-12,-50,24,100),i.fillRect(-50,-12,100,24),i.restore()}},{id:"halte",cat:"petunjuk",name:"Halte Bus",mean:"Tempat menunggu bus dan naik bus.",walk:!0,draw:i=>{Ee(i,"rect"),Le(i,"#fff",t=>{Zn(t,-62,-50,124,86,14),t.fill(),t.fillStyle=zs,t.fillRect(-50,-38,36,30),t.fillRect(-8,-38,36,30),t.fillRect(34,-38,18,30),t.fillStyle="#fff",t.beginPath(),t.arc(-34,44,12,0,Oe),t.arc(34,44,12,0,Oe),t.fill()},.85)}},{id:"sebrang",cat:"petunjuk",name:"Tempat Penyeberangan",mean:"Menyeberang di sini, di zebra cross, dan tunggu lampu hijau untuk pejalan kaki.",walk:!0,draw:i=>{Ee(i,"rect"),Le(i,"#fff",t=>{t.beginPath(),t.moveTo(0,-66),t.lineTo(-62,52),t.lineTo(62,52),t.closePath(),t.fill(),t.fillStyle=zs,us(t,0,8,.6)},.82),Le(i,zs,t=>us(t,0,10,.6),.82)}},{id:"masjid",cat:"petunjuk",name:"Masjid",mean:"Tempat ibadah umat Islam. Jaga ketenangan di dekat masjid.",walk:!0,draw:i=>{Ee(i,"rect"),Le(i,"#fff",t=>{t.beginPath(),t.arc(0,-4,40,Math.PI,0),t.fillRect(-40,-4,80,56),t.fill(),t.fillRect(-4,-62,8,20),t.fillRect(-60,-16,14,68),t.fillRect(46,-16,14,68),t.beginPath(),t.arc(-53,-20,9,0,Oe),t.arc(53,-20,9,0,Oe),t.fill(),t.fillStyle=zs,Zn(t,-12,20,24,32,12),t.fill()},.82)}}];gi.forEach((i,t)=>{i.i=t});gi[1].draw=i=>{i.save(),i.translate(128,128),i.fillStyle="#fff",i.beginPath(),i.arc(0,0,124,0,Oe),i.fill(),i.fillStyle=Hr,i.beginPath(),i.arc(0,0,114,0,Oe),i.fill(),i.fillStyle="#fff",Zn(i,-84,-17,168,34,6),i.fill(),i.restore()};var Gr={larangan:{n:"Rambu Larangan",col:"#d62828",d:"Melarang"},peringatan:{n:"Rambu Peringatan",col:"#e0a800",d:"Mengingatkan"},perintah:{n:"Rambu Perintah",col:"#1f5fbf",d:"Memerintah"},petunjuk:{n:"Rambu Petunjuk",col:"#2a8fd6",d:"Menunjukkan"}},kr={};function wu(i,t=256){let e=i.id+t;if(kr[e])return kr[e];let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d");if(i.draw(s),t!==256){let r=document.createElement("canvas");return r.width=r.height=t,r.getContext("2d").drawImage(n,0,0,t,t),kr[e]=r}return kr[e]=n}function Vr(i,t=96){let e="u"+i.id+t;return kr[e]||(kr[e]=wu(i,t).toDataURL("image/png"))}var Rt=i=>document.getElementById(i),ds=(i,t,e)=>Math.max(t,Math.min(e,i)),fs=(i,t,e)=>i+(t-i)*e,RM=i=>{for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i},Hs=Rt("c"),ri=new yc({canvas:Hs,antialias:!0,powerPreference:"high-performance"}),Du=Math.min(window.devicePixelRatio||1,1.75),Gi=Du;ri.setPixelRatio(Gi);ri.shadowMap.enabled=!0;ri.shadowMap.type=Cs;ri.toneMapping=Ka;var xn=new ya;xn.background=new kt("#bfe3ff");xn.fog=new xa("#bfe3ff",140,330);var Mi=new cn(42,1,.5,700);function Uc(){ri.setSize(innerWidth,innerHeight,!1),Mi.aspect=innerWidth/innerHeight,Mi.updateProjectionMatrix()}addEventListener("resize",Uc);Uc();var Pc=new Wa("#dff0ff","#6f9a5a",.95);xn.add(Pc);var Jn=new Ja("#fff3d6",2.1);Jn.castShadow=!0;Jn.shadow.mapSize.set(2048,2048);Object.assign(Jn.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:1,far:160});Jn.shadow.bias=-6e-4;Jn.shadow.normalBias=.04;xn.add(Jn,Jn.target);var Hp=new Ze,Gp=[];for(let i=0;i<420;i++){let t=Math.random()*Math.PI*2,e=Math.random()*1.2+.15,n=420;Gp.push(Math.cos(t)*Math.cos(e)*n,Math.sin(e)*n,Math.sin(t)*Math.cos(e)*n)}Hp.setAttribute("position",new fe(Gp,3));var Ou=new Aa(Hp,new Er({color:"#ffffff",size:2.2,transparent:!0,opacity:0,fog:!1,depthWrite:!1}));xn.add(Ou);var Bu={pagi:{sky:"#ffd6b0",fog:"#ffe2c6",hs:"#ffe9d6",hg:"#7da36a",hi:.9,sc:"#ffc08a",si:1.7,sp:[-34,34,22],exp:1,night:0},siang:{sky:"#bfe3ff",fog:"#bfe3ff",hs:"#dff0ff",hg:"#6f9a5a",hi:.95,sc:"#fff3d6",si:2.1,sp:[22,60,14],exp:1.05,night:0},sore:{sky:"#ff9a68",fog:"#ffb184",hs:"#ffd0a8",hg:"#80684a",hi:.8,sc:"#ff9450",si:1.6,sp:[38,26,-18],exp:1,night:0},malam:{sky:"#0a1330",fog:"#0a1330",hs:"#5a70b8",hg:"#26324a",hi:.75,sc:"#9fb4ff",si:.9,sp:[-22,52,10],exp:1.1,night:1}},oe={sky:new kt,fog:new kt,hs:new kt,hg:new kt,sc:new kt,hi:1,si:1,exp:1,night:0,sp:new D},Vp="siang",ho=new kt;function kc(i,t){Vp=i;let e=Bu[i];[...document.querySelectorAll("[data-tod]")].forEach(n=>n.classList.toggle("on",n.dataset.tod===i));try{localStorage.setItem("rambu.tod",i)}catch{}t&&(oe.sky.set(e.sky),oe.fog.set(e.fog),oe.hs.set(e.hs),oe.hg.set(e.hg),oe.sc.set(e.sc),oe.hi=e.hi,oe.si=e.si,oe.exp=e.exp,oe.night=e.night,oe.sp.set(...e.sp),Wp(1))}function Wp(i){let t=Bu[Vp];oe.sky.lerp(ho.set(t.sky),i),oe.fog.lerp(ho.set(t.fog),i),oe.hs.lerp(ho.set(t.hs),i),oe.hg.lerp(ho.set(t.hg),i),oe.sc.lerp(ho.set(t.sc),i),oe.hi=fs(oe.hi,t.hi,i),oe.si=fs(oe.si,t.si,i),oe.exp=fs(oe.exp,t.exp,i),oe.night=fs(oe.night,t.night,i),oe.sp.lerp(CM.set(...t.sp),i),xn.background.copy(oe.sky),xn.fog.color.copy(oe.fog),Pc.color.copy(oe.hs),Pc.groundColor.copy(oe.hg),Pc.intensity=oe.hi,Jn.color.copy(oe.sc),Jn.intensity=oe.si,ri.toneMappingExposure=oe.exp,Ou.material.opacity=ds((oe.night-.3)/.6,0,1);let e=oe.night;js&&(js.intensity=e>.5?220*e:0),Xr&&(Xr.intensity=fs(30,120,e))}var CM=new D,hn=8,We=118,wn=[],Js=[],Fc=[],fo=[],Xp=[],yi=null,_i=0,po=1.5,Ic=112,Zs=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function qp(i,t){let e=Math.hypot(i,t),n=Zs(12,60,e)*(1-Zs(92,116,e)),[s,r,a,o,l]=fo,c=Math.cos(l)*i+Math.sin(l)*t,u=0;for(let h of Xp){let d=(i-h.x)**2+(t-h.z)**2;u+=h.A*Math.exp(-d/(2*h.s*h.s))}return n*(3.6*Math.sin(i*.046+s)*Math.sin(t*.05+r)+1.8*Math.sin(c*.07+a)+1*Math.sin((i-t)*.04+o)+u)}function PM(i,t){let e=Math.hypot(i,t);return Zs(12,60,e)*(1-Zs(92,116,e))*(1.5*Math.sin(i*.23+fo[5])*Math.sin(t*.19+fo[6])+.9*Math.sin(i*.11-t*.17+fo[7]))}function Ks(i,t){let e=1e9;for(let n=0;n<Js.length;n++){let s=Js[n],r=s[0]-i,a=s[1]-t,o=r*r+a*a;o<e&&(e=o)}return Math.sqrt(e)}function Ge(i,t){if(!yi)return 0;let e=(i+We)/po,n=(t+We)/po,s=Math.floor(e),r=Math.floor(n);if(s<0||r<0||s>=_i||r>=_i)return 0;let a=e-s,o=n-r,l=_i+1,c=yi[r*l+s],u=yi[r*l+s+1],h=yi[(r+1)*l+s],d=yi[(r+1)*l+s+1];return(c*(1-a)+u*a)*(1-o)+(h*(1-a)+d*a)*o}function IM(i,t){let e=i.length;for(let n=0;n<e;n++){let s,r,a;if(t)s=i[(n-3+e)%e],r=i[n],a=i[(n+3)%e];else{if(n<3||n>=e-3)continue;s=i[n-3],r=i[n],a=i[n+3]}let o=r[0]-s[0],l=r[1]-s[1],c=a[0]-r[0],u=a[1]-r[1];if(Math.abs(Math.atan2(o*u-l*c,o*c+l*u))>.62)return!1}return!0}function LM(i,t){for(let n of i)if(!IM(n.pts,n.closed))return t&&t.push("turn"),!1;let e=[];i.forEach((n,s)=>n.pts.forEach((r,a)=>e.push({p:r,ri:s,k:a,n:n.pts.length,spoke:!n.closed})));for(let n=0;n<e.length;n++)for(let s=n+1;s<e.length;s++){let r=e[n],a=e[s];if(Math.abs(r.p[0]-a.p[0])>15||Math.abs(r.p[1]-a.p[1])>15||Math.hypot(r.p[0]-a.p[0],r.p[1]-a.p[1])>=15)continue;if(r.ri===a.ri){let c=Math.abs(r.k-a.k);if(r.n-c<c&&(c=r.n-c),c<22)continue;return t&&t.push("self"+r.ri),!1}let o=r.spoke&&(r.k<14||r.k>r.n-15),l=a.spoke&&(a.k<14||a.k>a.n-15);if(!(o||l))return t&&t.push("near"+r.ri+"-"+a.ri),!1}return!0}function Mp(i,t,e){let n=i.length,s=[],r=(l,c)=>{let u=c[0]-l[0],h=c[1]-l[1],d=Math.hypot(u,h)||1;return[u/d,h/d,d]},a=(l,c)=>{let u=r(l,c),h=Math.max(1,Math.round(u[2]/2));for(let d=0;d<h;d++)s.push([l[0]+(c[0]-l[0])*d/h,l[1]+(c[1]-l[1])*d/h])},o=[];for(let l=0;l<n;l++){if(!t&&(l===0||l===n-1)){o.push(null);continue}let c=i[l],u=i[(l-1+n)%n],h=i[(l+1)%n],d=r(u,c),f=r(c,h),m=d[0]*f[1]-d[1]*f[0],x=d[0]*f[0]+d[1]*f[1],g=Math.abs(Math.atan2(m,x));if(g<.02){o.push({A:c,B:c,arc:[],phi:g});continue}let p=e*Math.tan(g/2),y=.48*Math.min(d[2],f[2]);p>y&&(p=y);let v=p/Math.tan(g/2),M=[c[0]-d[0]*p,c[1]-d[1]*p],A=[c[0]+f[0]*p,c[1]+f[1]*p],w=m>0?1:-1,_=[M[0]+-d[1]*w*v,M[1]+d[0]*w*v],E=Math.atan2(M[1]-_[1],M[0]-_[0]),O=[],I=Math.max(3,Math.ceil(g*v/1.5));for(let U=1;U<I;U++){let B=E+w*g*U/I;O.push([_[0]+Math.cos(B)*v,_[1]+Math.sin(B)*v])}o.push({A:M,B:A,arc:O,phi:g,r:v})}if(t)for(let l=0;l<n;l++){let c=o[l],u=o[(l-1+n)%n];a(u.B,c.A),s.push(c.A.slice());for(let h of c.arc)s.push(h)}else{let l=i[0];for(let c=1;c<n;c++)if(c===n-1)a(l,i[c]),s.push(i[c].slice());else{let u=o[c];a(l,u.A),s.push(u.A.slice());for(let h of u.arc)s.push(h);l=u.B}}return s}var De=null;function DM(i){let t=i()<.5?-1:1,e=i()<.5?-1:1,n=h=>[h[0]*t,h[1]*e],s=77+i()*5,r=64+i()*3,a=[];a.push({pts:Mp([[-s,-r],[s,-r],[s,r],[-s,r]].map(n),!0,26),closed:!0});let o=[],l=66;for(let h=0;h<l;h++){let d=h/l*Math.PI*2;o.push([Math.cos(d)*21,Math.sin(d)*21])}a.push({pts:o,closed:!0});let c=(h,d=16)=>a.push({pts:Mp(h.map(n),!1,d),closed:!1});c([[0,-21],[0,-r]]),c([[21,0],[s,0]]),c([[-21,0],[-s,0]]);{let h=-(.55+i()*.2),d=-(32+i()*5),f=[21*Math.cos(h),21*Math.sin(h)],m=(d-f[1])/Math.sin(h),x=[f[0]+m*Math.cos(h),d];c([[s,d],x,f])}{let h=-(Math.PI-.95-i()*.15),d=-(36+i()*4),f=[21*Math.cos(h),21*Math.sin(h)],m=(d-f[1])/Math.sin(h),x=[f[0]+m*Math.cos(h),d];c([[-s,d],x,f])}let u=47+i()*1.5;return c([[-s,22],[-48,22],[-30,u],[30,u],[48,22],[s,22]],20),De={x:0,z:31*e,r:8},a}function NM(i){fo=[i()*6.28,i()*6.28,i()*6.28,i()*6.28,i()*6.28,i()*6.28,i()*6.28,i()*6.28],wn=DM(i);{let n=[];console.log("layout",LM(wn,n),n.join("|"))}Js=[];for(let n of wn)for(let s of n.pts)Js.push(s);let t=i()<.5?-1:1,e=i()<.5?-1:1;Xp=[{x:54*t,z:6,A:10+i()*2.5,s:19},{x:-50*t,z:-42*e,A:8+i()*2,s:17},{x:-58*t,z:40*e,A:7+i()*2,s:16}];{let n=1e9,s=null;for(let r of wn[1].pts){let a=Math.hypot(r[0],r[1]-21);a<n&&(n=a,s=r)}$s=[s[0],s[1]]}}function UM(){_i=Math.round(We*2/po),yi=new Float32Array((_i+1)*(_i+1));let i=_i+1;for(let t=0;t<=_i;t++)for(let e=0;e<=_i;e++){let n=-We+e*po,s=-We+t*po,r=qp(n,s),a=Ks(n,s),o=r+PM(n,s)*Zs(6,16,a);if(De){let l=Math.hypot(n-De.x,s-De.z),c=1-Zs(6,15,l);o=o*(1-c)+-2.6*c}for(let l of Fc){let c=Math.hypot(n-l.x,s-l.z);c<l.r+9&&(o=o+(l.h-o)*(1-Zs(l.r,l.r+9,c)))}yi[t*i+e]=o}}var Yp=Math.random()*1e9|0,FM=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},vp={toko:{icon:"\u{1F3EA}",name:"Toko",col:"#f6b27e",roof:"#e0674f"},rumah:{icon:"\u{1F3E0}",name:"Rumah",col:"#f7e3a1",roof:"#d9714e"},sekolah:{icon:"\u{1F3EB}",name:"Sekolah",col:"#9fd0f0",roof:"#4f86c6"},rs:{icon:"\u{1F3E5}",name:"Rumah Sakit",col:"#f6f3ec",roof:"#e5484d"},pasar:{icon:"\u{1F6D2}",name:"Pasar",col:"#b5e0a0",roof:"#58a55c"},pabrik:{icon:"\u{1F3ED}",name:"Pabrik",col:"#c9ced6",roof:"#6b7480"},proyek:{icon:"\u{1F3D7}\uFE0F",name:"Proyek",col:"#f2d36b",roof:"#c79a1e"},bengkel:{icon:"\u{1F527}",name:"Bengkel",col:"#d6b8ef",roof:"#8a5fc0"}},Yr=[],qi=[],mo=[],$s=[0,15.5],Zp=new zt;xn.add(Zp);var Qe=Zp,uo=new Ce,Xs=null,Xr=null;function OM(){for(let i of[...Qe.children])Qe.remove(i),i.traverse(t=>{t.geometry&&!t.geometry.userData.keep&&t.geometry.dispose()});Xs=null,Xr=null}var Au={};function BM(i){if(Au[i])return Au[i];let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.font='92px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,64,70);let n=new Cn(t);return n.colorSpace=Ue,Au[i]=n}function Jp(i,t){let e=new br(new Ts({map:BM(i),transparent:!0,depthWrite:!1}));return e.scale.set(t,t,1),e.renderOrder=5,e}function zM(){let t=2048/(We*2),e=document.createElement("canvas");e.width=e.height=2048;let n=e.getContext("2d"),s=o=>(o+We)*t;n.fillStyle="#8fcf6e",n.fillRect(0,0,2048,2048);for(let o=0;o<2600;o++){n.fillStyle=Math.random()<.5?"rgba(70,140,60,.22)":"rgba(190,235,130,.25)";let l=3+Math.random()*10;n.fillRect(Math.random()*2048,Math.random()*2048,l,l)}n.fillStyle="#9ed48a",n.beginPath(),n.arc(s(0),s(0),15*t,0,7),n.fill(),n.strokeStyle="#eef0f2",n.lineWidth=3,n.stroke(),De&&(n.fillStyle="#f0dc96",n.beginPath(),n.arc(s(De.x),s(De.z),15*t,0,7),n.fill());for(let o of Fc)n.fillStyle="#d5d9dd",n.fillRect(s(o.x)-o.hx*t-6,s(o.z)-o.hz*t-6,o.hx*2*t+12,o.hz*2*t+12);let r=(o,l)=>{n.beginPath(),o.forEach((c,u)=>u?n.lineTo(s(c[0]),s(c[1])):n.moveTo(s(c[0]),s(c[1]))),l&&n.closePath()};n.lineJoin="round",n.lineCap="round",n.strokeStyle="#d5d9dd",n.lineWidth=(hn+3)*t;for(let o of wn)r(o.pts,o.closed),n.stroke();n.strokeStyle="#62707e",n.lineWidth=hn*t;for(let o of wn)r(o.pts,o.closed),n.stroke();n.strokeStyle="#ffe27a",n.lineWidth=2.6,n.setLineDash([16,16]),n.lineCap="butt";for(let o of wn)r(o.closed?o.pts:o.pts.slice(7,o.pts.length-7),o.closed),n.stroke();n.setLineDash([]);let a=new Cn(e);return a.colorSpace=Ue,a.anisotropy=8,a}function Kp(i){let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d");e.fillStyle=i?"#000":"#ffffff",e.fillRect(0,0,128,128);for(let s=0;s<4;s++)for(let r=0;r<4;r++)e.fillStyle=i?(s*7+r*3)%5<3?"#ffe9a8":"#2a2210":"#8fb4d6",e.fillRect(s*32+6,r*32+8,20,16);let n=new Cn(t);return n.wrapS=n.wrapT=Es,n.colorSpace=Ue,n}var Ac=null,kM=Kp(!1),HM=Kp(!0),GM=(()=>{let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d");t.fillStyle="#8fcf6e",t.fillRect(0,0,128,128);for(let n=0;n<260;n++)t.fillStyle=Math.random()<.5?"rgba(70,140,60,.25)":"rgba(190,235,130,.25)",t.fillRect(Math.random()*128,Math.random()*128,3,3);let e=new Cn(i);return e.wrapS=e.wrapT=Es,e.colorSpace=Ue,e.repeat.set(60,60),e})(),tn={box:new mn(1,1,1),cone:new Ia(1,1,8),cyl:new At(1,1,1,10),sph:new En(1,10,8)};for(let i in tn)tn[i].userData.keep=!0;var Nu=[];function Sp(i,t,e=1){let n=new zt;n.position.set(i,Ge(i,t),t);let s=new Pt(tn.cyl,new Ht({color:"#7a5636"}));s.scale.set(.45*e,2*e,.45*e),s.position.y=e,s.castShadow=!0,n.add(s);let r=new Pt(tn.cone,new Ht({color:"#2f8a4f",roughness:.9}));r.scale.set(2*e,5*e,2*e),r.position.y=4.2*e,r.castShadow=!0,n.add(r),Qe.add(n),qi.push({x:i,z:t,r:.95*e})}function $p(){OM(),Yr=[],qi=[],mo=[],Nu.length=0,Fc=[],yi=null;let i=FM(Yp);NM(i);let t=Object.keys(vp),e=h=>{let d=h.slice();for(let f=d.length-1;f>0;f--){let m=i()*(f+1)|0;[d[f],d[m]]=[d[m],d[f]]}return d},n=[...e(t),...e(t)].slice(0,16),s=[];for(let h=0;h<4e3&&s.length<n.length;h++){let d=Js[i()*Js.length|0],f=6.2+i()*2.4,m=6.2+i()*2.4,x=i()*6.28,g=hn/2+3+Math.max(f,m)*1.45+i()*4,p=d[0]+Math.cos(x)*g,y=d[1]+Math.sin(x)*g;Math.hypot(p,y)<30||Math.abs(p)>98||Math.abs(y)>80||Math.hypot(p-De.x,y-De.z)<17||Ks(p,y)<hn/2+3+Math.hypot(f,m)+.5||s.some(M=>Math.hypot(M.x-p,M.z-y)<21)||s.push({x:p,z:y,hx:f,hz:m,h:qp(p,y),r:Math.hypot(f,m)+2,cx:d[0],cz:d[1]})}Fc=s,UM(),Ac&&Ac.dispose(),Ac=zM();let r=_i,a=new Fn(We*2,We*2,r,r),o=a.attributes.position;for(let h=0;h<o.count;h++)o.setZ(h,yi[h]);let l=new Float32Array(o.count*3);for(let h=0;h<o.count;h++){let d=Math.max(0,Math.min(1,(yi[h]+7)/15)),f=.78+.3*d;l[h*3]=f,l[h*3+1]=f,l[h*3+2]=f*(.97+.03*d)}a.setAttribute("color",new Rn(l,3)),a.computeVertexNormals();let c=new Ht({map:GM,roughness:1});for(let[h,d,f,m]of[[0,-(We+500),1e3+We*2,1e3],[0,We+500,1e3+We*2,1e3],[-(We+500),0,1e3,We*2],[We+500,0,1e3,We*2]]){let x=new Pt(new Fn(f,m),c);x.rotation.x=-Math.PI/2,x.position.set(h,-.03,d),x.receiveShadow=!0,Qe.add(x)}let u=new Pt(a,new Ht({map:Ac,roughness:.95,vertexColors:!0}));u.rotation.x=-Math.PI/2,u.receiveShadow=!0,Qe.add(u);{let h=new Pt(new Ui(De.r+1.6,40),new Ht({color:"#3fb8ee",roughness:.15,metalness:.1,transparent:!0,opacity:.88}));h.rotation.x=-Math.PI/2,h.position.set(De.x,-.9,De.z),Qe.add(h),qi.push({x:De.x,z:De.z,r:De.r+.6})}s.forEach((h,d)=>{let f=n[d],m=vp[f],x=h.x,g=h.z,p=h.h,y=h.hx*2,v=h.hz*2,M=5+i()*3.5+(i()<.25?3:0),A=new Ht({color:m.col,roughness:.85,map:kM,emissive:"#ffd98a",emissiveMap:HM,emissiveIntensity:0});A.map.repeat.set(3,2),Nu.push(A);let w=new Pt(tn.box,A);w.scale.set(y,M+2,v),w.position.set(x,p+M/2-1,g),w.castShadow=w.receiveShadow=!0,Qe.add(w);let _=new Pt(tn.box,new Ht({color:m.roof,roughness:.8}));_.scale.set(y+1.2,.9,v+1.2),_.position.set(x,p+M+.45,g),_.castShadow=!0,Qe.add(_);let E=new Pt(tn.box,new Ht({color:m.roof,roughness:.8}));E.scale.set(y*.35,1.6,v*.35),E.position.set(x+(i()-.5)*y*.4,p+M+1.7,g+(i()-.5)*v*.4),E.castShadow=!0,Qe.add(E);let O=Jp(m.icon,8);O.position.set(x,p+M+5.2,g),Qe.add(O),Yr.push({x,z:g,hx:h.hx,hz:h.hz}),mo.push({type:f,icon:m.icon,name:m.name,x:h.cx,z:h.cz,bx:x,bz:g})}),Xs=_p(5),Xs.position.set(0,0,0),Xs.rotation.x=.5,Qe.add(Xs),qi.push({x:0,z:0,r:5.8}),Xr=new Ya("#ffd98a",40,34,1.6),Xr.position.set(0,7,4),Qe.add(Xr);for(let h=0;h<8;h++){let d=h/8*Math.PI*2+.4;Sp(Math.cos(d)*9.5,Math.sin(d)*9.5,.85+i()*.3)}for(let[h,d]of[[-9,-9],[9,-9],[-9,9],[9,9]]){let f=new Pt(tn.cyl,new Ht({color:"#f2a3c0"}));f.scale.set(1.8,.4,1.8),f.position.set(h*.62,.2,d*.62),Qe.add(f)}for(let h=0,d=0;h<900&&d<110;h++){let f=(i()*2-1)*100,m=(i()*2-1)*100,x=Math.hypot(f,m);x<26||x>104||Ks(f,m)<hn/2+5||s.some(g=>Math.hypot(g.x-g.x*0-f,g.z-m)<g.r+4)||(Sp(f,m,.8+i()*.7),d++)}for(let h=0;h<60;h++){let d=i()*Math.PI*2,f=126+i()*50,m=Math.cos(d)*f,x=Math.sin(d)*f,g=new zt,p=new Pt(tn.cone,new Ht({color:"#2f8a4f"}));p.scale.set(2.4,6,2.4),p.position.y=3.5,p.castShadow=!0,g.add(p),g.position.set(m,0,x),Qe.add(g)}JM(i),p1()}var vi=(()=>{try{return new Set(JSON.parse(localStorage.getItem("rambu.found")||"[]"))}catch{return new Set}})(),VM=()=>{try{localStorage.setItem("rambu.found",JSON.stringify([...vi]))}catch{}},he=!1,_n={x:0,z:0,h:0,y:0,pt:0,rl:0},Zi=[],Gn=[],jp=()=>he?6.8:9.5,Ru={};function WM(i){if(!Ru[i.id]){let t=new Cn(wu(i,256));t.colorSpace=Ue,t.anisotropy=4,Ru[i.id]=t}return Ru[i.id]}var zu=i=>(i.userData.keep=!0,i),Qp=zu(new At(.1,.12,1,8)),bp=zu(new En(1,12,10)),Rc=zu(new mn(1,1,1)),t0=new Ht({color:"#8d96a3",roughness:.6,metalness:.4}),Ep=new Ht({color:"#23272e",roughness:.7}),Tp=new Ht({color:"#f4f4f0",roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Lc=(i,t)=>{let e=i.pts[Math.max(0,t-1)],n=i.pts[Math.min(i.pts.length-1,t+1)],s=n[0]-e[0],r=n[1]-e[1],a=Math.hypot(s,r)||1;return[s/a,r/a]},Oc=(i,t)=>{let e=i.slice();for(let n=e.length-1;n>0;n--){let s=t()*(n+1)|0;[e[n],e[s]]=[e[s],e[n]]}return e},Cu={r:16724016,y:16764970,g:3073658},ps={r:4857117,y:4866592,g:1919539},XM=21;function Hc(i){let t=(Be+i.off)%XM;return{car:t<9?"g":t<11.5?"y":"r",ped:t>=13&&t<19.5?"g":"r"}}function wp(i,t,e){let n=new zt,s=new Pt(Qp,t0);s.scale.set(1,3.4,1),s.position.y=1.7,n.add(s);let r=new br(new Ts({map:WM(i),transparent:!0,depthWrite:!1}));r.scale.set(3.3,3.3,1),r.position.y=4.2,r.renderOrder=4,n.add(r),n.position.set(t,Ge(t,e),e),Qe.add(n),qi.push({x:t,z:e,r:.5});let a={s:i,x:t,z:e,g:n,sp:r,cool:0};return Zi.push(a),a}function Ap(i,t,e){if(Math.hypot(i,t)>Ic-8||Math.hypot(i-De.x,t-De.z)<De.r+3.5||Ks(i,t)<hn/2+.9||Math.hypot(i-$s[0],t-$s[1])<9||Yr.some(n=>Math.abs(n.x-i)<n.hx+1.4&&Math.abs(n.z-t)<n.hz+1.4)||qi.some(n=>Math.hypot(n.x-i,n.z-t)<n.r+1.3)||Zi.some(n=>Math.hypot(n.x-i,n.z-t)<e))return!1;for(let n of Gn)if(Math.hypot(i-n.x,t-n.z)<7)return!1;return!0}function qM(i){let t=[];wn.forEach((n,s)=>{let r=n.pts;for(let a=9;a<r.length-9;a+=2){let o=r[a],l=Math.hypot(o[0],o[1]);if(l<30||l>98||Math.hypot(o[0]-$s[0],o[1]-$s[1])<22)continue;let c=Lc(n,a-8),u=Lc(n,a+8);if(c[0]*u[0]+c[1]*u[1]<.994)continue;let h=Lc(n,a);if(Math.abs(Ge(o[0]+h[0]*4,o[1]+h[1]*4)-Ge(o[0]-h[0]*4,o[1]-h[1]*4))/8>.16||Math.hypot(o[0]-De.x,o[1]-De.z)<De.r+8)continue;let f=!0;for(let m=0;m<wn.length&&f;m++)if(m!==s){for(let x of wn[m].pts)if(Math.hypot(x[0]-o[0],x[1]-o[1])<hn/2+17){f=!1;break}}!f||Yr.some(m=>Math.abs(m.x-o[0])<m.hx+11&&Math.abs(m.z-o[1])<m.hz+11)||t.push({x:o[0],z:o[1],tx:h[0],tz:h[1]})}});let e=[];for(let n of Oc(t,i)){if(e.length>=3)break;e.every(s=>Math.hypot(s.x-n.x,s.z-n.z)>48)&&e.push(n)}if(!e.length)for(let n of Oc(t,i).slice(0,1))e.push(n);return e}function YM(i){i.nx=-i.tz,i.nz=i.tx,i.off=i.off===void 0?0:i.off,i.was=!1,i.warn=-9,i.lastU=1,i.entryOk=!1,i.entrySide=1,i.last="";let t=new zt,e=Ge(i.x,i.z),n=Math.atan2(i.tx,i.tz),s=Math.sin(n),r=Math.cos(n),a=Math.cos(n),o=-Math.sin(n);t.position.set(i.x,e+.09,i.z),t.rotation.order="YXZ";let l=Math.atan2(Ge(i.x+s*1.8,i.z+r*1.8)-Ge(i.x-s*1.8,i.z-r*1.8),3.6),c=Math.atan2(Ge(i.x+a*1.2,i.z+o*1.2)-Ge(i.x-a*1.2,i.z-o*1.2),2.4);t.rotation.set(-l,n,c);for(let h=0;h<7;h++){let d=new Pt(Rc,Tp);d.scale.set(.62,.06,3.6),d.position.x=(h-3)*1.08,t.add(d)}for(let h of[-1,1]){let d=new Pt(Rc,Tp);d.scale.set(hn-.6,.06,.5),d.position.z=h*3.2,t.add(d)}Qe.add(t);let u=h=>new bn({color:h});i.mats={r:u(ps.r),y:u(ps.y),g:u(ps.g),pr:u(ps.r),pg:u(ps.g)},[[-4.6,hn/2+1.5],[4.6,-(hn/2+1.5)]].forEach(([h,d])=>{let f=i.x+i.tx*h+i.nx*d,m=i.z+i.tz*h+i.nz*d,x=new zt;x.position.set(f,Ge(f,m),m);let g=new Pt(Qp,t0);g.scale.set(1.4,5.4,1.4),g.position.y=2.7,x.add(g);let p=new zt;p.position.y=5.6,p.rotation.x=-.8,x.add(p);let y=new Pt(Rc,Ep);y.scale.set(1.3,3.7,.7),p.add(y),[["r",1.2],["y",0],["g",-1.2]].forEach(([A,w])=>{let _=new Pt(bp,i.mats[A]);_.scale.setScalar(.5),_.position.set(0,w,.42),p.add(_)});let v=new zt;v.position.y=2.6,v.rotation.x=-.8,x.add(v);let M=new Pt(Rc,Ep);M.scale.set(1.1,2.3,.6),v.add(M),[["pr",.6],["pg",-.6]].forEach(([A,w])=>{let _=new Pt(bp,i.mats[A]);_.scale.setScalar(.38),_.position.set(0,w,.36),v.add(_)}),Qe.add(x),qi.push({x:f,z:m,r:.5})})}function ZM(i){let t=Hc(i),e=t.car+t.ped;if(e!==i.last){i.last=e;for(let n of["r","y","g"])i.mats[n].color.setHex(t.car===n?Cu[n]:ps[n]);i.mats.pr.color.setHex(t.ped==="r"?Cu.r:ps.r),i.mats.pg.color.setHex(t.ped==="g"?Cu.g:ps.g)}}function JM(i){Zi=[],Gn=qM(i),Gn.forEach((s,r)=>{s.off=r*7.3,YM(s)});let t=new Map(gi.map(s=>[s.id,s])),e=s=>{let r=t.get(s);return t.delete(s),r},n=[["sebrang","awasorang"],["lampu","anak"],["halte","jalurpejalan"]];Gn.forEach((s,r)=>{for(let a of n[r%n.length]){if(!t.has(a))continue;let o=!1;for(let l=0;l<80&&!o;l++){let c=(i()<.5?-1:1)*(9+i()*8),u=i()<.5?-1:1,h=hn/2+1.7,d=s.x+s.tx*c+s.nx*u*h,f=s.z+s.tz*c+s.nz*u*h;Ap(d,f,9)&&(wp(e(a),d,f),o=!0)}}});for(let s of[24,19,14,10]){for(let r=0;r<3e3&&t.size;r++){let a=i()*wn.length|0,o=wn[a],l=2+(i()*(o.pts.length-4)|0),[c,u]=Lc(o,l),h=i()<.5?-1:1,d=o.pts[l],f=hn/2+1.7,m=d[0]-u*h*f,x=d[1]+c*h*f;if(!Ap(m,x,s))continue;let g=[...t.keys()][i()*t.size|0];wp(e(g),m,x)}if(!t.size)break}}var Uu=null;function Rp(){try{let i=speechSynthesis.getVoices();Uu=i.find(t=>/^id[-_]/i.test(t.lang))||i.find(t=>/^in[-_]ID/i.test(t.lang))||null}catch{}}"speechSynthesis"in window&&(Rp(),speechSynthesis.onvoiceschanged=Rp);function Yi(i){if(!(!Uu||xe.muted))try{speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(i);t.lang="id-ID",t.voice=Uu,t.rate=.88,t.pitch=1.15,speechSynthesis.speak(t)}catch{}}var Pu=i=>{let t=i.mean.indexOf(". ");return t>0?i.mean.slice(0,t+1):i.mean},Cp=0,e0=-9;function ku(i,t){e0=Be;let e=Rt("scard"),n=Gr[i.cat];Rt("scImg").src=Vr(i,128),Rt("scCat").textContent=n.n,Rt("scCat").style.background=n.col,Rt("scName").textContent=i.name,Rt("scMean").textContent=i.mean,e.classList.add("show"),clearTimeout(Cp),Cp=setTimeout(()=>e.classList.remove("show"),t?9e3:6500),e._s=i,Yi(`${i.name}. ${i.mean}`),vi.has(i.id)||(vi.add(i.id),VM(),Si(`\u{1F4D6} Rambu baru! ${vi.size}/${gi.length}`))}function KM(){if(on!=="play"||Be-e0<2.6)return;let i=jp();for(let t of Zi)if(!(t.cool>Be)&&!(Ot&&Ot.cur&&Ot.cur.o===t)&&Math.hypot(H.x-t.x,H.z-t.z)<i){t.cool=Be+40,ku(t.s,!1);break}}var Ot=null,Bc=[];function $M(i,t){let e=new zt,n=new Pt(new Pr(3.3,3.9,40),new bn({color:t,transparent:!0,opacity:.9,side:an}));n.rotation.x=-Math.PI/2,n.position.y=.08,e.add(n);let s=new Pt(new Ui(3.3,40),new bn({color:t,transparent:!0,opacity:.22,side:an}));s.rotation.x=-Math.PI/2,s.position.y=.06,e.add(s);let r=new Pt(new At(.5,2.4,9,16,1,!0),new bn({color:t,transparent:!0,opacity:.2,side:an,depthWrite:!1}));if(r.position.y=4.5,e.add(r),e.userData={ring:n,beam:r},i){let a=Jp(i,4.6);a.position.y=5.4,e.add(a),e.userData.sp=a}return Qe.add(e),Bc.push(e),e}function Gc(){for(let i of Bc)Qe.remove(i);Bc.length=0}var Pp={jalan:["find","find","quiz","find","cross","quiz"],mobil:["find","find","quiz","find","cross","find"]};function Ip(){return he?Zi.filter(i=>i.s.walk):Zi}function jM(){let i=Ip().filter(n=>!Ot.used.has(n.s.id));i.length<2&&(Ot.used.clear(),i=Ip());let t=n=>Math.hypot(n.x-H.x,n.z-H.z)+(vi.has(n.s.id)?22:0)+Math.random()*25;i=i.slice().sort((n,s)=>t(n)-t(s));let e=i.filter(n=>Math.hypot(n.x-H.x,n.z-H.z)>15).slice(0,4);return e.length?e[Math.random()*e.length|0]:i[0]}function Zr(){Ot&&Ot.t&&clearTimeout(Ot.t),Gc(),Ot={i:0,n:6,done:0,wrong:0,used:new Set,cur:null,kinds:(he?Pp.jalan:Pp.mobil).slice(),t:0},on="play",Rt("win").classList.remove("show"),Rt("qz").classList.remove("show"),n0()}function n0(){if(!Ot||!Zi.length)return;let i=Ot.kinds[Ot.i];if(i==="cross"&&!Gn.length&&(i="find"),i==="cross"){let n=Gn.slice().sort((r,a)=>Math.hypot(r.x-H.x,r.z-H.z)-Math.hypot(a.x-H.x,a.z-H.z)).filter(r=>Math.hypot(r.x-H.x,r.z-H.z)>12),s=n.length?n[0]:Gn[0];Ot.cur={k:i,c:s,x:s.x,z:s.z}}else{let n=jM();Ot.used.add(n.s.id),Ot.cur={k:i,o:n,s:n.s,x:n.x,z:n.z}}Gc(),$M(null,i==="cross"?"#ffffff":"#ffd166").position.set(Ot.cur.x,Ge(Ot.cur.x,Ot.cur.z),Ot.cur.z);let e=i==="cross"?he?"Menyeberang di zebra cross. Tunggu lampu hijau ya!":"Lewati zebra cross saat lampu hijau.":`Cari rambu ${Ot.cur.s.name}`;Yi(e),c0(),QM()}function Hu(){if(!Ot||!Ot.cur)return;Ot.done++;let i=Ot.cur;Ot.cur=null,Gc(),xe.beep(660,.12,"triangle",.22),setTimeout(()=>xe.beep(880,.14,"triangle",.22),110),setTimeout(()=>xe.beep(1175,.2,"triangle",.22),230);for(let t=0;t<18;t++)l0(i.x,2,i.z,(Math.random()-.5)*9,3+Math.random()*5,(Math.random()-.5)*9,.9,"#ffe14d",.9);if(c0(),Ot.done>=Ot.n){Ot.t=setTimeout(()=>{on==="play"&&f1()},1500);return}Si(`\u2B50 Hebat! ${Ot.done}/${Ot.n}`),Ot.i++,Ot.t=setTimeout(()=>{on==="play"&&n0()},1800)}function Vc(){return Ot&&Ot.cur?[{x:Ot.cur.x,z:Ot.cur.z,icon:Ot.cur.k==="cross"?"\u{1F993}":"\u2B50",sign:Ot.cur.s}]:[]}function Gu(){return on==="win"?"Selesai! \u{1F389}":!Ot||!Ot.cur?"Bagus! Bersiap\u2026":Ot.cur.k==="cross"?he?"\u{1F993} Menyeberang di zebra cross saat lampu hijau":"\u{1F993} Lewati zebra cross saat lampu hijau":`Cari rambu: ${Ot.cur.s.name}`}function QM(){Ot&&(Rt("mIcon").textContent=he?"\u{1F6B6}":"\u{1F697}",Rt("mTitle").textContent=he?"Jalan kaki: kenali rambu":"Berkendara: kenali rambu",Rt("mDesc").textContent=`Ronde ${Math.min(Ot.n,Ot.done+1)} dari ${Ot.n} \xB7 ikuti panah \u2B50`)}function t1(){if(!Ot||on!=="play"||!Ot.cur||Ot.cur.k==="cross")return;let i=Ot.cur;Math.hypot(H.x-i.x,H.z-i.z)<jp()&&(xe.init(),ku(i.s,!0),i.k==="quiz"?i0(i.s):Hu(),i.o.cool=Be+40)}function i0(i){on="quiz",H.sp=0;let t=Oc(gi.filter(s=>s.id!==i.id&&Pu(s)!==Pu(i)),Math.random).slice(0,2),e=Oc([i,...t],Math.random),n=Rt("qzOpts");n.innerHTML="",Rt("qzImg").src=Vr(i,160),Rt("qzQ").textContent="Apa arti rambu ini?",Rt("qzSub").textContent=i.name,e.forEach(s=>{let r=document.createElement("button");r.textContent=Pu(s),r.addEventListener("click",()=>{xe.init(),s===i?(r.classList.add("ok"),Yi("Benar! Hebat!"),n.querySelectorAll("button").forEach(a=>a.disabled=!0),setTimeout(()=>{Rt("qz").classList.remove("show"),Ot&&(on="play",Hu())},1100)):(r.classList.add("bad"),r.disabled=!0,Ot.wrong++,Yi("Coba lagi ya"))}),n.appendChild(r)}),setTimeout(()=>Rt("qz").classList.add("show"),700),setTimeout(()=>Yi("Apa arti rambu ini?"),900)}var Lp=0,Dp=0;function e1(i){if(on==="play"){for(let t of Gn){let e=H.x-t.x,n=H.z-t.z,s=e*t.tx+n*t.tz,r=e*t.nx+n*t.nz,a=he?2.1:3.7,o=Math.abs(r)<hn/2+.5&&Math.abs(s)<a,l=Hc(t),c=he?l.ped==="g":l.car==="g";if(o&&!t.was){if(!c){let u=t.lastU>=0?1:-1,h=u*(a+.5);H.x=t.x+t.tx*h+t.nx*r,H.z=t.z+t.tz*h+t.nz*r,H.sp=0,Be-t.warn>3.5&&(t.warn=Be,Si(he?"\u{1F534} Tunggu lampu hijau pejalan kaki ya!":l.car==="y"?"\u{1F7E1} Lampu kuning, pelan-pelan dan berhenti!":"\u{1F534} Lampu merah, berhenti dulu!"),Yi(he?"Tunggu lampu hijau dulu ya":"Lampu merah, berhenti dulu"));continue}t.was=!0,t.entryOk=!0,t.entrySide=s>=0?1:-1}else if(!o){if(t.was){t.was=!1;let u=s>=0?1:-1;t.entryOk&&u!==t.entrySide&&(Ot&&Ot.cur&&Ot.cur.k==="cross"?Hu():Be-Dp>8&&(Dp=Be,Si(he?"\u{1F993} Pintar! Menyeberang dengan aman":"\u{1F7E2} Pintar! Lewat saat lampu hijau"))),t.entryOk=!1}}o||(t.lastU=s)}he&&Be-Lp>14&&Ks(H.x,H.z)<hn/2-1&&!Gn.some(t=>Math.hypot(H.x-t.x,H.z-t.z)<12)&&(Lp=Be,Si("\u{1F993} Menyeberang di zebra cross lebih aman ya"),Yi("Menyeberang di zebra cross lebih aman ya"))}}function n1(){let i=Rt("tlight"),t=null,e=1e9;for(let a of Gn){let o=Math.hypot(H.x-a.x,H.z-a.z);o<e&&(e=o,t=a)}if(!t||e>24||on==="win"){i.classList.remove("show");return}let n=Hc(t),s=he?n.ped:n.car,r=he?s==="g"?["\u{1F7E2}","Ayo seberang!"]:["\u{1F534}","Tunggu"]:s==="g"?["\u{1F7E2}","Jalan"]:s==="y"?["\u{1F7E1}","Hati-hati"]:["\u{1F534}","Berhenti"];i.className="show "+s,i.textContent=`${r[0]} ${r[1]}`}function i1(){let i=new zt,t=f=>new Ht({color:f,roughness:.8}),e=t("#f1c9a0"),n=t("#ff6b6b"),s=t("#3b5ba9"),r=t("#2b1d16"),a=t("#ffd166"),o=t("#f4f4f4"),l=(f,m,x,g,p,y,v,M,A)=>{let w=new Pt(m,x);return w.position.set(g,p,y),w.scale.set(v,M,A),w.castShadow=!0,f.add(w),w};l(i,tn.box,n,0,1.55,0,.9,1,.55),l(i,tn.sph,e,0,2.55,0,.5,.52,.5),l(i,tn.sph,r,0,2.72,-.06,.54,.4,.54),l(i,tn.box,a,0,1.6,-.45,.7,.8,.3),l(i,tn.sph,t("#222"),-.17,2.6,.42,.06,.06,.06),l(i,tn.sph,t("#222"),.17,2.6,.42,.06,.06,.06);let c=f=>{let m=new zt;return m.position.set(f,1.05,0),l(m,tn.box,s,0,-.45,0,.34,.9,.34),l(m,tn.box,o,0,-.95,.08,.38,.2,.55),i.add(m),m},u=f=>{let m=new zt;return m.position.set(f,1.95,0),l(m,tn.box,n,0,-.2,0,.24,.5,.24),l(m,tn.box,e,0,-.62,0,.2,.36,.2),i.add(m),m},h={group:i,legL:c(-.22),legR:c(.22),armL:u(-.58),armR:u(.58),ph:0},d=new Pt(new Pr(1.5,1.9,32),new bn({color:"#38bdf8",transparent:!0,opacity:.85,side:an,depthWrite:!1}));return d.rotation.x=-Math.PI/2,d.position.y=.12,i.add(d),i.scale.setScalar(.95),h}var kn=i1();xn.add(kn.group);kn.group.visible=!1;var Ne=new Ec;xn.add(Ne.group);var js=new qa("#fff0c8",0,46,.62,.55,1.2);js.position.set(0,1.4,1.5);js.target.position.set(0,0,14);Ne.group.add(js,js.target);var Jr=0,Gs=1,s0=[{o:0,r:1.3}],qs=!1;function r0(){Ne.group.scale.setScalar(1),Ne.group.rotation.set(0,0,0),Ne.group.position.set(0,0,0),Ne.group.updateMatrixWorld(!0);let i=new Xn().setFromObject(Ne.body),t=i.max.z-i.min.z,e=i.max.x-i.min.x;Gs=Math.min(1,5.2/t,2.7/e),Ne.group.scale.setScalar(Gs);let n=t*Gs,s=e*Gs,r=Math.max(.9,s/2*.95),a=(i.max.z+i.min.z)/2*Gs,o=Math.max(0,n/2-r);s0=o<.3?[{o:a,r}]:[{o:a-o,r},{o:a,r},{o:a+o,r}],js.position.set(0,1.4/Gs,i.max.z-.3)}function Vu(i,t){Jr=i,Ne.setType(zn[i].id),r0(),qs=!1,xe.siren(!1),Rt("btnSiren").classList.remove("on");try{localStorage.setItem("rambu.veh",zn[i].id)}catch{}_1(),r1(),mo.length&&(he||Wc(),Zr())}var s1=["#ee8b86","#f6b27e","#f7da7a","#8fcf9e","#7cc9d4","#86b6ec","#b69be0","#f2a3c0","#f6f3ec","#a9b9ba","#555b66","#b2d57a"];function a0(){xe.init(),Ne.opt.siren==="none"&&(Ne.set("siren","kuning"),r0(),Si("Sirine dipasang \u{1F6A8}")),qs=!qs,xe.siren(qs,Ne.opt.siren),Rt("btnSiren").classList.toggle("on",qs)}function r1(){let i=Rt("feats");i.innerHTML="";let t=(Ne.def.feats||[]).map((e,n)=>({f:e,i:n})).filter(e=>e.f.id!=="spray");Rt("featsSec").style.display=t.length?"":"none",t.forEach(({f:e,i:n})=>{let s=document.createElement("button");s.className="pb",s.innerHTML=`<span class="e">${e.icon}</span><span class="t">${e.name.split(" / ")[0].replace(/ \/.*/,"")}</span>`,s.addEventListener("click",()=>{xe.init();let r=Ne.toggle(n);e.id==="music"&&xe.jingle(!!Ne.st.music),s.classList.toggle("on",Ne.featOn(n)),r&&Si(r)}),i.appendChild(s)})}var H={x:0,z:0,y:0,h:0,sp:0,steer:0,pt:0,rl:0},Wr=0,on="play",a1=0,Np=!1,Be=0,Xi=!1,Ys=1,Vs=0,Ws=0,Up=0,qr=0,Hn={},Vi={x:0,y:0};function Wc(){H.x=$s[0],H.z=$s[1],H.y=Ge(H.x,H.z),Wr=H.y,H.pt=0,H.rl=0,H.sp=0,H.steer=0,H.h=Math.PI/2,Vs=H.x,Ws=H.z}function Wu(i=!0){i&&(Yp=Math.random()*1e9|0),he&&(he=!1,document.body.classList.remove("walk","mdWalk"),kn.group.visible=!1,Rt("mdDrive").classList.add("on"),Rt("mdWalk").classList.remove("on"),Rt("btnMode").querySelector(".e").textContent="\u{1F697}"),$p(),Wc(),Wi.length=0,xi.count=0,Zr()}function o1(){let i=(Hn.KeyD||Hn.ArrowRight?1:0)-(Hn.KeyA||Hn.ArrowLeft?1:0),t=(Hn.KeyS||Hn.ArrowDown?1:0)-(Hn.KeyW||Hn.ArrowUp?1:0);if(i||t){let e=Math.hypot(i,t);i/=e,t/=e}else i=Vi.x,t=Vi.y;return[i,t]}var l1=[{o:0,r:.55}];function c1(i){let[t,e]=on==="play"?o1():[0,0],n=Math.min(1,Math.hypot(t,e)),s=he?4.8:17*(zn[Jr].id==="balap"?1.25:1),r=0;if(n>.08){let c=Math.atan2(t,e),u=RM(c-H.h),h=(he?13:7.5)*i;H.h+=ds(u,-h,h);let d=Math.sin(H.h),f=Math.cos(H.h),m=(Ge(H.x+d*2.2,H.z+f*2.2)-Ge(H.x-d*2.2,H.z-f*2.2))/4.4,x=!he&&Ks(H.x,H.z)>hn/2+2.2?.6:1,g=s*x*ds(1-1.5*m,.5,1.25)*Math.min(1,n*1.2)*Math.max(.1,Math.cos(u));H.sp+=(g-H.sp)*Math.min(1,5*i),r=ds(u*1.2,-1,1),Np=!0}else H.sp+=(0-H.sp)*Math.min(1,6*i);H.steer=fs(H.steer,r,Math.min(1,8*i));let a=Math.max(1,Math.ceil(Math.abs(H.sp)*i/.35)),o=i/a,l=0;for(let c=0;c<a;c++){H.x+=Math.sin(H.h)*H.sp*o,H.z+=Math.cos(H.h)*H.sp*o;for(let u=0;u<2;u++)for(let h of he?l1:s0){let d=H.x+Math.sin(H.h)*h.o,f=H.z+Math.cos(H.h)*h.o;for(let m of Yr){if(Math.abs(m.x-d)>m.hx+4||Math.abs(m.z-f)>m.hz+4)continue;let x=ds(d,m.x-m.hx,m.x+m.hx),g=ds(f,m.z-m.hz,m.z+m.hz),p=d-x,y=f-g,v=Math.hypot(p,y);if(v<h.r){v<1e-4&&(p=H.x-m.x,y=H.z-m.z,v=Math.hypot(p,y)||1);let M=h.r-v+.001;H.x+=p/v*M,H.z+=y/v*M,l=Math.max(l,M)}}if(he)for(let m of[-1.3,1.3]){let x=_n.x+Math.sin(_n.h)*m,g=_n.z+Math.cos(_n.h)*m,p=d-x,y=f-g,v=Math.hypot(p,y),M=h.r+1.2;if(v<M&&v>1e-4){let A=M-v+.001;H.x+=p/v*A,H.z+=y/v*A}}for(let m of qi){if(Math.abs(m.x-d)>5||Math.abs(m.z-f)>5)continue;let x=d-m.x,g=f-m.z,p=Math.hypot(x,g),y=h.r+m.r;if(p<y&&p>1e-4){let v=y-p+.001;H.x+=x/p*v,H.z+=g/p*v,l=Math.max(l,v)}}}}{let c=Math.hypot(H.x,H.z);c>Ic&&(H.x*=Ic/c,H.z*=Ic/c,l=Math.max(l,.05))}l>.02&&(H.sp*=Math.exp(-6*i),H.sp>6&&Be-Up>.35&&(xe.thud(H.sp/20),Up=Be)),Np&&on==="play"&&(a1+=i)}var o0=360,Wi=[],xi=new wa(new En(.22,6,5),new bn({color:"#ffffff"}),o0);xi.count=0;xi.frustumCulled=!1;xn.add(xi);var h1=new kt;function l0(i,t,e,n,s,r,a,o,l=1,c=12){Wi.length<o0&&Wi.push({x:i,y:t+Ge(i,e),z:e,vx:n,vy:s,vz:r,life:a,max:a,c:new kt(o),s:l,g:c})}function u1(i,t,e){let n=Math.random();for(let s=0;s<36;s++){let r=Math.random()*Math.PI*2,a=Math.acos(2*Math.random()-1),o=6+Math.random()*7,l=h1.setHSL((n+Math.random()*.12)%1,.9,.62).getStyle();l0(i,t,e,Math.sin(a)*Math.cos(r)*o,Math.cos(a)*o*.8+4,Math.sin(a)*Math.sin(r)*o,1.3+Math.random()*.8,l,1.1)}}function d1(i){for(let t=Wi.length-1;t>=0;t--){let e=Wi[t];e.life-=i,e.life<=0?Wi.splice(t,1):(e.vy-=e.g*i,e.x+=e.vx*i,e.y=Math.max(.05,e.y+e.vy*i),e.z+=e.vz*i)}xi.count=Wi.length,Wi.forEach((t,e)=>{uo.position.set(t.x,t.y,t.z),uo.rotation.set(0,0,0),uo.scale.setScalar(t.s*Math.max(.15,Math.min(1,t.life/t.max*1.5))),uo.updateMatrix(),xi.setMatrixAt(e,uo.matrix),xi.setColorAt(e,t.c)}),Wi.length&&(xi.instanceMatrix.needsUpdate=!0,xi.instanceColor&&(xi.instanceColor.needsUpdate=!0))}var Dc=0;function f1(){on="win",H.sp=0,Gc(),xe.jingle(!0),setTimeout(()=>xe.jingle(!1),4200);let i=Ot.wrong===0?3:Ot.wrong<=2?2:1;Rt("winTime").textContent=`\u{1F4D6} ${vi.size}/${gi.length} rambu dikenal`,Rt("winBest").textContent=Ot.wrong===0?"Semua jawaban benar! \u{1F3C6}":"Ayo main lagi, makin pintar!",Rt("winStars").textContent="\u2B50".repeat(i)+"\u2606".repeat(3-i),Rt("winSub").textContent=he?"Kamu pandai mengenal rambu saat berjalan kaki! \u{1F6B6}":"Kamu pandai mengenal rambu saat berkendara! \u{1F697}",Yi("Hebat sekali! Kamu pandai mengenal rambu lalu lintas"),setTimeout(()=>Rt("win").classList.add("show"),900),Dc=0,Rt("obj").textContent=Gu()}function Xu(){if(on!=="play")return;let i=Vc();if(!i.length)return;let t=1e9;for(let e of i){let n=Math.hypot(e.x-H.x,e.z-H.z);n<t&&(t=n)}qr=6,Si(`\u{1F4A1} ${Gu()} \u2014 ${Math.round(t)} m lagi`)}var zc=Rt("mini"),ce=zc.getContext("2d"),Nc=document.createElement("canvas");function p1(){Nc.width=Nc.height=360;let t=Nc.getContext("2d"),e=360/(We*2),n=360/2,s=t.createImageData(360,360);for(let a=0;a<360;a++)for(let o=0;o<360;o++){let l=(o-n)/e,c=(a-n)/e,u=Ge(l,c),h=Math.max(0,Math.min(1,(u+10)/22)),d=(a*360+o)*4;s.data[d]=120+h*90,s.data[d+1]=190+h*26-(1-h)*30,s.data[d+2]=96+h*70,s.data[d+3]=255}t.putImageData(s,0,0),t.lineJoin="round",t.lineCap="round";let r=(a,o)=>{t.beginPath(),a.forEach((l,c)=>c?t.lineTo(n+l[0]*e,n+l[1]*e):t.moveTo(n+l[0]*e,n+l[1]*e)),o&&t.closePath()};t.strokeStyle="#eef0f2",t.lineWidth=hn*e*1.9+2;for(let a of wn)r(a.pts,a.closed),t.stroke();t.strokeStyle="#5e6f7d",t.lineWidth=hn*e*1.9;for(let a of wn)r(a.pts,a.closed),t.stroke();De&&(t.fillStyle="#4cc0f0",t.beginPath(),t.arc(n+De.x*e,n+De.z*e,(De.r+1.5)*e,0,7),t.fill()),t.font="24px sans-serif",t.textAlign="center",t.textBaseline="middle";for(let a of mo)t.fillText(a.icon,n+a.bx*e,n+a.bz*e);t.fillText("\u{1F3A1}",n,n),zc.width=zc.height=360}function m1(){let i=zc.width,t=i/(We*2),e=i/2;ce.clearRect(0,0,i,i),ce.drawImage(Nc,0,0),ce.font="20px sans-serif",ce.textAlign="center",ce.textBaseline="middle";for(let s of Gn)ce.fillText("\u{1F993}",e+s.x*t,e+s.z*t);for(let s of Zi)ce.fillStyle=vi.has(s.s.id)?Gr[s.s.cat].col:"#9aa6b8",ce.beginPath(),ce.arc(e+s.x*t,e+s.z*t,4.5,0,7),ce.fill(),ce.strokeStyle="#fff",ce.lineWidth=1.2,ce.stroke();let n=Vc();for(let s of n)ce.fillStyle=qr>0&&Math.sin(Be*10)>0?"#ffffff":"#ffd166",ce.beginPath(),ce.arc(e+s.x*t,e+s.z*t,7,0,7),ce.fill(),ce.strokeStyle="#1b2a44",ce.lineWidth=1.5,ce.stroke();if(qr>0&&n.length){let s=n[0],r=1e9;for(let a of n){let o=Math.hypot(a.x-H.x,a.z-H.z);o<r&&(r=o,s=a)}ce.strokeStyle="#4de1ff",ce.lineWidth=2,ce.setLineDash([4,3]),ce.beginPath(),ce.moveTo(e+H.x*t,e+H.z*t),ce.lineTo(e+s.x*t,e+s.z*t),ce.stroke(),ce.setLineDash([])}ce.fillStyle="#ff6b6b",ce.beginPath(),ce.arc(e+H.x*t,e+H.z*t,7,0,7),ce.fill(),ce.strokeStyle="#fff",ce.lineWidth=2,ce.beginPath(),ce.moveTo(e+H.x*t,e+H.z*t),ce.lineTo(e+H.x*t+Math.sin(H.h)*16,e+H.z*t+Math.cos(H.h)*16),ce.stroke()}var Fp=0;function Si(i){let t=Rt("toast");t.textContent=i,t.classList.add("show"),clearTimeout(Fp),Fp=setTimeout(()=>t.classList.remove("show"),1700)}function c0(){if(!Ot)return;Rt("lvl").textContent=he?"\u{1F6B6} Berjalan kaki":"\u{1F697} Berkendara",Rt("stars").textContent=`\u2B50 ${Ot.done}/${Ot.n}`;let i=Ot.cur;Rt("obj").innerHTML=i&&i.k!=="cross"?`<img src="${Vr(i.s,48)}" alt=""> Cari rambu: ${i.s.name}`:Gu()}function g1(){zn.forEach((i,t)=>{let e=document.createElement("button");e.className="vt",e.innerHTML=`<span class="e">${i.icon}</span>${i.name}`,e.addEventListener("click",()=>{Vu(t),he||Wc()}),Rt("vlist").appendChild(e)}),s1.forEach(i=>{let t=document.createElement("button");t.className="sw",t.style.background=i,t.addEventListener("click",()=>{Ne.set("paint",i)}),Rt("vpaint").appendChild(t)})}function go(i){if(i!==he){if(he=i,document.body.classList.toggle("walk",i),document.body.classList.toggle("mdWalk",i),i){_n={x:H.x,z:H.z,h:H.h,y:H.y,pt:H.pt,rl:H.rl};let t=Math.cos(H.h),e=-Math.sin(H.h);H.x+=t*3.4,H.z+=e*3.4,H.sp=0,xe.horn(!1),xe.siren(!1),qs=!1,Rt("btnSiren").classList.remove("on")}else H.x=_n.x,H.z=_n.z,H.h=_n.h,H.sp=0,H.pt=_n.pt,H.rl=_n.rl,Vs=H.x,Ws=H.z;kn.group.visible=i,Rt("mdDrive").classList.toggle("on",!i),Rt("mdWalk").classList.toggle("on",i),Rt("btnMode").querySelector(".e").textContent=i?"\u{1F6B6}":"\u{1F697}",Si(i?"\u{1F6B6} Sekarang berjalan kaki":"\u{1F697} Kembali ke kendaraan"),Zr()}}function Xc(){let i=Rt("bookGrid");i.innerHTML="",Rt("bookCnt").textContent=`${vi.size} dari ${gi.length} rambu dikenal`;for(let t of Object.keys(Gr)){let e=document.createElement("h3");e.textContent=Gr[t].n,e.style.borderColor=Gr[t].col,i.appendChild(e);let n=document.createElement("div");n.className="brow",i.appendChild(n),gi.filter(s=>s.cat===t).forEach(s=>{let r=document.createElement("button"),a=vi.has(s.id);r.className="btile"+(a?"":" lock"),r.innerHTML=a?`<img src="${Vr(s,96)}" alt=""><span>${s.name}</span>`:"<i>\u2754</i><span>Belum ketemu</span>",r.addEventListener("click",()=>{xe.init(),a&&(Rt("book").classList.remove("show"),ku(s,!0))}),n.appendChild(r)})}Rt("book").classList.add("show")}function _1(){[...Rt("vlist").children].forEach((i,t)=>i.classList.toggle("sel",t===Jr))}function h0(i){Kr(!0)}function u0(){Xi=!Xi,Rt("btnOv").classList.toggle("on",Xi)}function d0(){xe.setMuted(!xe.muted),Rt("btnMute").querySelector(".e").textContent=xe.muted?"\u{1F507}":"\u{1F50A}"}function Kr(i){let t=Rt("side"),e=i===void 0?t.classList.contains("closed"):i;t.classList.toggle("closed",!e),document.body.classList.toggle("pclosed",!e),Rt("btnPanel").classList.toggle("hide",e)}Rt("closePanel").addEventListener("click",()=>Kr(!1));var An=(i,t)=>{Rt(""+i).addEventListener("click",e=>{e.preventDefault(),xe.init(),t()})},f0=i=>{let t=n=>{n.preventDefault(),n.stopPropagation(),xe.init(),xe.horn(!0,zn[Jr].id),i.classList.add("down");try{i.setPointerCapture(n.pointerId)}catch{}},e=()=>{xe.horn(!1),i.classList.remove("down")};i.addEventListener("pointerdown",t),i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),i.addEventListener("lostpointercapture",e)};f0(Rt("btnHorn"));f0(Rt("tHorn"));An("btnSiren",a0);An("btnHint",Xu);An("btnOv",u0);An("btnNew",()=>Wu());An("btnRetry",()=>Zr());An("btnMute",d0);An("btnNext",()=>Zr());An("btnAgain",()=>{Rt("win").classList.remove("show"),Xc()});An("btnPick2",()=>{Rt("win").classList.remove("show"),h0(!0)});An("mdDrive",()=>go(!1));An("mdWalk",()=>go(!0));An("btnMode",()=>go(!he));An("btnBook",Xc);An("btnBook2",Xc);An("bookX",()=>Rt("book").classList.remove("show"));Rt("scard").addEventListener("click",i=>{if(i.target.id==="scSpeak"&&Rt("scard")._s){xe.init();let t=Rt("scard")._s;Yi(`${t.name}. ${t.mean}`)}else Rt("scard").classList.remove("show")});Rt("btnPanel").addEventListener("click",()=>Kr());[...document.querySelectorAll("[data-tod]")].forEach(i=>i.addEventListener("click",()=>{xe.init(),kc(i.dataset.tod)}));addEventListener("keydown",i=>{i.repeat&&i.code!=="KeyH"||(xe.init(),Hn[i.code]=!0,["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i.code)&&i.preventDefault(),i.code==="KeyH"?xe.horn(!0,zn[Jr].id):i.code==="KeyV"?h0():i.code==="KeyO"?u0():i.code==="KeyT"?Xu():i.code==="KeyK"?go(!he):i.code==="KeyB"?Xc():i.code==="KeyN"?Wu():i.code==="KeyM"?d0():i.code==="KeyL"?a0():i.code==="KeyG"?Kr():["Digit1","Digit2","Digit3","Digit4"].includes(i.code)&&kc(["pagi","siang","sore","malam"][+i.code.slice(5)-1]))});addEventListener("keyup",i=>{Hn[i.code]=!1,i.code==="KeyH"&&xe.horn(!1)});addEventListener("blur",()=>{for(let i in Hn)Hn[i]=!1;xe.horn(!1)});{let i=Rt("joy"),t=Rt("joyBase"),e=Rt("joyKnob"),n=null,s=a=>{let o=t.getBoundingClientRect(),l=o.width/2,c=a.clientX-(o.left+l),u=a.clientY-(o.top+l),h=Math.hypot(c,u),d=l*.9;h>d&&(c*=d/h,u*=d/h),e.style.transform=`translate(${c}px,${u}px)`;let f=c/d,m=u/d,x=Math.hypot(f,m);if(x<.16)Vi.x=Vi.y=0;else{let g=Math.min(1,(x-.16)/.6)/x;Vi.x=f*g,Vi.y=m*g}},r=a=>{a.pointerId===n&&(n=null,Vi.x=Vi.y=0,e.style.transform="",i.classList.remove("on"))};i.addEventListener("pointerdown",a=>{if(n===null){a.preventDefault(),a.stopPropagation(),xe.init(),n=a.pointerId;try{i.setPointerCapture(n)}catch{}i.classList.add("on"),s(a)}}),i.addEventListener("pointermove",a=>{a.pointerId===n&&(a.preventDefault(),s(a))}),i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r),i.addEventListener("lostpointercapture",r)}{let i=new Map,t=0,e=()=>{let s=[...i.values()];return Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y)};Hs.addEventListener("pointerdown",s=>{xe.init(),i.set(s.pointerId,{x:s.clientX,y:s.clientY});try{Hs.setPointerCapture(s.pointerId)}catch{}i.size===2&&(t=e())}),Hs.addEventListener("pointermove",s=>{let r=i.get(s.pointerId);if(r&&(r.x=s.clientX,r.y=s.clientY,i.size>=2)){let a=e();t>0&&a>0&&(Ys=ds(Ys*(t/a),.45,2.4)),t=a}});let n=s=>i.delete(s.pointerId);Hs.addEventListener("pointerup",n),Hs.addEventListener("pointercancel",n),Hs.addEventListener("wheel",s=>{Ys=ds(Ys*(1+s.deltaY*.001),.45,2.4)},{passive:!0})}(matchMedia("(pointer:coarse)").matches||matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0||"ontouchstart"in window)&&document.body.classList.add("touch");var Op=new D,Bp=new D,ks=new D,zp="",kp=performance.now(),Cc=0,Iu=0,Lu=0,p0=!0;function m0(i){if(!p0)return;requestAnimationFrame(m0);let t=Math.min(.05,(i-kp)/1e3);if(kp=i,Be+=t,g0(t),ri.render(xn,Mi),Cc+=t,Iu++,Cc>1.2){let e=Iu/Cc;Cc=0,Iu=0,e<40&&Gi>.6?(Gi=Math.max(.6,Gi-.15),ri.setPixelRatio(Gi),Uc()):e>57&&Gi<Du&&(Gi=Math.min(Du,Gi+.1),ri.setPixelRatio(Gi),Uc())}}function g0(i){c1(i),t1(i),KM(),e1(i),Wp(Math.min(1,2.2*i));for(let u of Gn)ZM(u);{let u=Ge(H.x,H.z);H.y=H.y+(u-H.y)*Math.min(1,14*i);let h=Math.sin(H.h),d=Math.cos(H.h),f=Math.cos(H.h),m=-Math.sin(H.h),x=Math.atan2(Ge(H.x+h*1.8,H.z+d*1.8)-Ge(H.x-h*1.8,H.z-d*1.8),3.6),g=Math.atan2(Ge(H.x+f*1.2,H.z+m*1.2)-Ge(H.x-f*1.2,H.z-m*1.2),2.4);if(he||(H.pt+=(x-H.pt)*Math.min(1,9*i),H.rl+=(g-H.rl)*Math.min(1,9*i)),he){Ne.group.position.set(_n.x,_n.y,_n.z),Ne.group.rotation.order="YXZ",Ne.group.rotation.set(-_n.pt,_n.h,_n.rl),kn.ph+=H.sp*i*2.6;let p=Math.sin(kn.ph)*.8*Math.min(1,H.sp/2.5);kn.legL.rotation.x=p,kn.legR.rotation.x=-p,kn.armL.rotation.x=-p*.9,kn.armR.rotation.x=p*.9,kn.group.position.set(H.x,H.y+Math.abs(Math.sin(kn.ph))*.1*Math.min(1,H.sp/2.5),H.z),kn.group.rotation.y=H.h}else Ne.group.position.set(H.x,H.y,H.z),Ne.group.rotation.order="YXZ",Ne.group.rotation.set(-H.pt,H.h,H.rl)}Ne.update(i,he?0:H.sp,he?0:H.steer,Be,qs,oe.night>.5,!1),xe.ready&&xe.engine(he?0:Math.abs(H.sp)/17,he?0:Math.min(1,Math.abs(H.sp)/10),!1,zn[Jr].id);for(let u of Nu)u.emissiveIntensity=oe.night*.9;for(let u of Bc){let h=u.userData;h.sp&&(h.sp.position.y=5.4+Math.sin(Be*3+u.position.x)*.5);let d=1+.05*Math.sin(Be*4)+(qr>0?.12*Math.sin(Be*12):0);h.ring.scale.setScalar(d),h.beam.material.opacity=.16+.06*Math.sin(Be*4)}Xs&&Xs.userData.update(i,Be,on==="win"),on==="win"&&(Dc-=i,Dc<=0&&(Dc=.35,u1((Math.random()-.5)*30,10+Math.random()*8,(Math.random()-.5)*30))),d1(i),qr>0&&(qr-=i),Vs=fs(Vs,H.x,Math.min(1,6*i)),Ws=fs(Ws,H.z,Math.min(1,6*i));let t=innerWidth/innerHeight<.85,e,n,s,r;Xi?(e=0,n=0,s=We*2*(t?1.55:1.15)*Ys,r=s*.12):(e=Vs,n=Ws,s=(he?21:34)*Ys*(t?1.5:1),r=s*.36),xn.fog.near=Xi?700:140,xn.fog.far=Xi?1400:330,Wr+=((Xi?0:H.y)-Wr)*Math.min(1,3*i),Op.set(e,s+Wr,n+r),Mi.position.lerp(Op,Math.min(1,7*i)),Bp.set(e,Wr,n),Mi.lookAt(Bp),Jn.position.set(Vs+oe.sp.x,oe.sp.y,Ws+oe.sp.z),Jn.target.position.set(Vs,Wr,Ws),Jn.target.updateMatrixWorld(),Ou.position.copy(Mi.position),n1();let a=Vc(),o=null,l=1e9;for(let u of a){let h=Math.hypot(u.x-H.x,u.z-H.z);h<l&&(l=h,o=u)}let c=Rt("goalArrow");if(o&&on==="play"&&!Xi)if(ks.set(o.x,4,o.z).project(Mi),Math.abs(ks.x)>.9||Math.abs(ks.y)>.88||ks.z>1){let u=ks.x,h=ks.y;ks.z>1&&(u=-u,h=-h);let d=Math.max(Math.abs(u)/.86,Math.abs(h)/.8,.001);u/=d,h/=d,c.style.display="flex",c.style.left=(u*.5+.5)*innerWidth+"px",c.style.top=(-h*.5+.5)*innerHeight+"px",c.firstElementChild.style.transform=`rotate(${Math.atan2(u,h)}rad)`;let f=o.sign?o.sign.id:o.icon;f!==zp&&(zp=f,Rt("goalIcon").innerHTML=o.sign?`<img src="${Vr(o.sign,64)}" alt="">`:o.icon)}else c.style.display="none";else c.style.display="none";Lu-=i,Lu<=0&&(Lu=.08,m1())}g1();var _0=null,Fu=null;try{_0=localStorage.getItem("rambu.veh"),Fu=localStorage.getItem("rambu.tod")}catch{}$p();Vu(Math.max(0,zn.findIndex(i=>i.id===_0)));kc(Bu[Fu]?Fu:"siang",!0);innerWidth<760&&Kr(!1);Wc();Mi.position.set(H.x,34,H.z+12);Rt("loading").classList.add("hide");Si("Ikuti panah \u2B50 dan kenali rambu! \u{1FAA7}");requestAnimationFrame(m0);window.__game={get RSAMP(){return Js},get ROADS(){return wn},get WORLD(){return We},hAt:Ge,roadDist:Ks,P:H,scene:xn,camera:Mi,renderer:ri,step:g0,veh:Ne,keys:Hn,joy:Vi,get M(){return Ot},get boxes(){return Yr},get solids(){return qi},get places(){return mo},get state(){return on},setVehicle:Vu,newCity:Wu,startMission:Zr,get simT(){return Be},set simT(i){Be=i},setMode:go,openQuiz:i0,get crossings(){return Gn},get signObjs(){return Zi},SIGNS:gi,FOUND:vi,lightState:Hc,get walking(){return he},applyTod:kc,showHint:Xu,stop(){p0=!1},render(){ri.render(xn,Mi)},VEHICLES:zn,get vScale(){return Gs},set overview(i){Xi=i},set zoom(i){Ys=i},togglePanel:Kr,activeTargets:Vc};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
