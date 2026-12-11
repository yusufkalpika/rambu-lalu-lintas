(()=>{var rf=0,Yh=1,af=2;var Ws=1,of=2,Wr=3,ps=0,wn=1,An=2,Xs=0,Xr=1,Zh=2,Jh=3,Kh=4,lf=5;var qs=100,cf=101,hf=102,uf=103,df=104,ff=200,pf=201,mf=202,gf=203,$h=204,jh=205,xf=206,_f=207,yf=208,Mf=209,vf=210,Sf=211,bf=212,Ef=213,Tf=214,ul=0,dl=1,fl=2,Pr=3,pl=4,ml=5,gl=6,xl=7,Qh=0,wf=1,Af=2,gi=0,tu=1,eu=2,nu=3,no=4,iu=5,su=6,ru=7;var au=300,Ys=301,qr=302,Wl=303,Xl=304,ks=1e3,di=1001,_l=1002,on=1003,Rf=1004;var io=1005;var Sn=1006,ql=1007;var Gi=1008;var Ln=1009,ou=1010,lu=1011,Yr=1012,Yl=1013,ai=1014,Jn=1015,oi=1016,Zl=1017,Jl=1018,Zs=1020,cu=35902,hu=35899,uu=1021,du=1022,li=1023,Oi=1026,Vi=1027,Kl=1028,$l=1029,ms=1030,jl=1031;var Ql=1033,so=33776,ro=33777,ao=33778,oo=33779,tc=35840,ec=35841,nc=35842,ic=35843,sc=36196,rc=37492,ac=37496,oc=37488,lc=37489,lo=37490,cc=37491,hc=37808,uc=37809,dc=37810,fc=37811,pc=37812,mc=37813,gc=37814,xc=37815,_c=37816,yc=37817,Mc=37818,vc=37819,Sc=37820,bc=37821,Ec=36492,Tc=36494,wc=36495,Ac=36283,Rc=36284,co=36285,Cc=36286;var ga=2300,yl=2301,cl=2302,Nh=2303,Uh=2400,Fh=2401,Oh=2402;var Cf=3200;var Pc=0,Pf=1,Wi="",ze="srgb",xa="srgb-linear",_a="linear",we="srgb";var hl=7680;var If=519,Lf=512,Df=513,Nf=514,fu=515,Uf=516,Ff=517,pu=518,mu=519,gu=35044;var xu="300 es",qn=2e3,Ir=2001;function q0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Y0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Of(){let i=ya("canvas");return i.style.display="block",i}var Sd={},Lr=null;function Ma(...i){let t="THREE."+i.shift();Lr?Lr("log",t,...i):console.log(t,...i)}function Bf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=Bf(i);let t="THREE."+i.shift();if(Lr)Lr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=Bf(i);let t="THREE."+i.shift();if(Lr)Lr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Bs(...i){let t=i.join(" ");t in Sd||(Sd[t]=!0,Jt(...i))}function kf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var zf={[ul]:ul,[fl]:gl,[pl]:pl,[Pr]:ml,[dl]:dl,[gl]:fl,[xl]:xl,[ml]:Pr},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lh=Math.PI/180,va=180/Math.PI;function gs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function Z0(i,t){return(i%t+t)%t}function ch(i,t,e){return(1-e)*i+e*t}function Hf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ic(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gf(i,t){if(t.constructor===Float32Array)return i;let e=Ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Vf(i,t){if(t.constructor===Float32Array)return i;let e=Ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*x;p<0&&(d=-d,f=-f,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let _=Math.acos(p),v=Math.sin(_);g=Math.sin(g*_)/v,o=Math.sin(o*_)/v,l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hh.copy(this).projectOnVector(t),this.sub(hh)}reflect(t){return this.sub(hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hh=new F,bd=new Fn,Qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],p=s[3],g=s[6],_=s[1],v=s[4],y=s[7],b=s[2],E=s[5],M=s[8];return r[0]=a*x+o*_+l*b,r[3]=a*p+o*v+l*E,r[6]=a*g+o*y+l*M,r[1]=c*x+h*_+u*b,r[4]=c*p+h*v+u*E,r[7]=c*g+h*y+u*M,r[2]=d*x+f*_+m*b,r[5]=d*p+f*v+m*E,r[8]=d*g+f*y+m*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uh.makeScale(t,e)),this}rotate(t){return Bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uh.makeRotation(-t)),this}translate(t,e){return Bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uh=new Qt,Ed=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function J0(){let i={enabled:!0,workingColorSpace:xa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?_a:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xa]:{primaries:t,whitePoint:n,transfer:_a,toXYZ:Ed,fromXYZ:Td,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Ed,fromXYZ:Td,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}var ge=J0();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ur,Ml=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ur===void 0&&(ur=ya("canvas")),ur.width=t.width,ur.height=t.height;let s=ur.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ur}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ya("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fi(e[n]/255)*255):e[n]=Fi(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},K0=0,Dr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(dh(s[a].image)):r.push(dh(s[a]))}else r=dh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function dh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var $0=0,fh=new F,bn=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=di,s=di,r=Sn,a=Gi,o=li,l=Ln,c=i.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=gs(),this.name="",this.source=new Dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fh).x}get height(){return this.source.getSize(fh).y}get depth(){return this.source.getSize(fh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ks:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ks:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=au;bn.DEFAULT_ANISOTROPY=1;var He=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(f+1)/2,b=(g+1)/2,E=(h+d)/4,M=(u+x)/4,S=(m+p)/4;return v>y&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=M/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=M/r,s=S/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vl=class extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Dr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends vl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Sa=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Me=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,x,p)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/dr.setFromMatrixColumn(t,0).length(),r=1/dr.setFromMatrixColumn(t,1).length(),a=1/dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d+x*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(j0,t,Q0)}lookAt(t,e,n){let s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),ss.crossVectors(n,Nn),ss.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),ss.crossVectors(n,Nn)),ss.normalize(),Uo.crossVectors(Nn,ss),s[0]=ss.x,s[4]=Uo.x,s[8]=Nn.x,s[1]=ss.y,s[5]=Uo.y,s[9]=Nn.y,s[2]=ss.z,s[6]=Uo.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],E=s[0],M=s[4],S=s[8],I=s[12],C=s[1],N=s[5],k=s[9],H=s[13],D=s[2],q=s[6],Z=s[10],X=s[14],ot=s[3],J=s[7],it=s[11],et=s[15];return r[0]=a*E+o*C+l*D+c*ot,r[4]=a*M+o*N+l*q+c*J,r[8]=a*S+o*k+l*Z+c*it,r[12]=a*I+o*H+l*X+c*et,r[1]=h*E+u*C+d*D+f*ot,r[5]=h*M+u*N+d*q+f*J,r[9]=h*S+u*k+d*Z+f*it,r[13]=h*I+u*H+d*X+f*et,r[2]=m*E+x*C+p*D+g*ot,r[6]=m*M+x*N+p*q+g*J,r[10]=m*S+x*k+p*Z+g*it,r[14]=m*I+x*H+p*X+g*et,r[3]=_*E+v*C+y*D+b*ot,r[7]=_*M+v*N+y*q+b*J,r[11]=_*S+v*k+y*Z+b*it,r[15]=_*I+v*H+y*X+b*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],p=t[11],g=t[15],_=l*f-c*d,v=o*f-c*u,y=o*d-l*u,b=a*f-c*h,E=a*d-l*h,M=a*u-o*h;return e*(x*_-p*v+g*y)-n*(m*_-p*b+g*E)+s*(m*v-x*b+g*M)-r*(m*y-x*E+p*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],p=t[14],g=t[15],_=e*o-n*a,v=e*l-s*a,y=e*c-r*a,b=n*l-s*o,E=n*c-r*o,M=s*c-r*l,S=h*x-u*m,I=h*p-d*m,C=h*g-f*m,N=u*p-d*x,k=u*g-f*x,H=d*g-f*p,D=_*H-v*k+y*N+b*C-E*I+M*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/D;return t[0]=(o*H-l*k+c*N)*q,t[1]=(s*k-n*H-r*N)*q,t[2]=(x*M-p*E+g*b)*q,t[3]=(d*E-u*M-f*b)*q,t[4]=(l*C-a*H-c*I)*q,t[5]=(e*H-s*C+r*I)*q,t[6]=(p*y-m*M-g*v)*q,t[7]=(h*M-d*y+f*v)*q,t[8]=(a*k-o*C+c*S)*q,t[9]=(n*C-e*k-r*S)*q,t[10]=(m*E-x*y+g*_)*q,t[11]=(u*y-h*E-f*_)*q,t[12]=(o*I-a*N-l*S)*q,t[13]=(e*N-n*I+s*S)*q,t[14]=(x*v-m*b-p*_)*q,t[15]=(h*b-u*v+d*_)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,x=a*h,p=a*u,g=o*u,_=l*c,v=l*h,y=l*u,b=n.x,E=n.y,M=n.z;return s[0]=(1-(x+g))*b,s[1]=(f+y)*b,s[2]=(m-v)*b,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(d+g))*E,s[6]=(p+_)*E,s[7]=0,s[8]=(m+v)*M,s[9]=(p-_)*M,s[10]=(1-(d+x))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=dr.set(s[0],s[1],s[2]).length(),o=dr.set(s[4],s[5],s[6]).length(),l=dr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ni.copy(this);let c=1/a,h=1/o,u=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,e.setFromRotationMatrix(ni),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=qn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===qn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ir)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===qn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ir)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},dr=new F,ni=new Me,j0=new F(0,0,0),Q0=new F(1,1,1),ss=new F,Uo=new F,Nn=new F,wd=new Me,Ad=new Fn,Bi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ad.setFromEuler(this),this.setFromQuaternion(Ad,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";var ba=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tm=0,Rd=new F,fr=new Fn,Pi=new Me,Fo=new F,sa=new F,em=new F,nm=new Fn,Cd=new F(1,0,0),Pd=new F(0,1,0),Id=new F(0,0,1),Ld={type:"added"},im={type:"removed"},pr={type:"childadded",child:null},ph={type:"childremoved",child:null},Be=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Bi,n=new Fn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Qt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.multiply(fr),this}rotateOnWorldAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.premultiply(fr),this}rotateX(t){return this.rotateOnAxis(Cd,t)}rotateY(t){return this.rotateOnAxis(Pd,t)}rotateZ(t){return this.rotateOnAxis(Id,t)}translateOnAxis(t,e){return Rd.copy(t).applyQuaternion(this.quaternion),this.position.add(Rd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cd,t)}translateY(t){return this.translateOnAxis(Pd,t)}translateZ(t){return this.translateOnAxis(Id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fo.copy(t):Fo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(sa,Fo,this.up):Pi.lookAt(Fo,sa,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),fr.setFromRotationMatrix(Pi),this.quaternion.premultiply(fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ld),pr.child=t,this.dispatchEvent(pr),pr.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(im),ph.child=t,this.dispatchEvent(ph),ph.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ld),pr.child=t,this.dispatchEvent(pr),pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,t,em),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,nm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Be.DEFAULT_UP=new F(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vt=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},sm={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Oo={h:0,s:0,l:0};function mh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=Z0(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=mh(a,r,t+1/3),this.g=mh(a,r,t),this.b=mh(a,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=Wf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=Cr(t.r),this.g=Cr(t.g),this.b=Cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ge.workingToColorSpace(xn.copy(this),t),Math.round(ae(xn.r*255,0,255))*65536+Math.round(ae(xn.g*255,0,255))*256+Math.round(ae(xn.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=ze){ge.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(rs),this.setHSL(rs.h+t,rs.s+e,rs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(rs),t.getHSL(Oo);let n=ch(rs.h,Oo.h,e),s=ch(rs.s,Oo.s,e),r=ch(rs.l,Oo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Ot;Ot.NAMES=Wf;var Ea=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ta=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ii=new F,Ii=new F,gh=new F,Li=new F,mr=new F,gr=new F,Dd=new F,xh=new F,_h=new F,yh=new F,Mh=new He,vh=new He,Sh=new He,Ui=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ii.subVectors(t,e),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ii.subVectors(s,e),Ii.subVectors(n,e),gh.subVectors(t,e);let a=ii.dot(ii),o=ii.dot(Ii),l=ii.dot(gh),c=Ii.dot(Ii),h=Ii.dot(gh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(a,Li.y),l.addScaledVector(o,Li.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Mh.setScalar(0),vh.setScalar(0),Sh.setScalar(0),Mh.fromBufferAttribute(t,e),vh.fromBufferAttribute(t,n),Sh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Mh,r.x),a.addScaledVector(vh,r.y),a.addScaledVector(Sh,r.z),a}static isFrontFacing(t,e,n,s){return ii.subVectors(n,e),Ii.subVectors(t,e),ii.cross(Ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ii.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;mr.subVectors(s,n),gr.subVectors(r,n),xh.subVectors(t,n);let l=mr.dot(xh),c=gr.dot(xh);if(l<=0&&c<=0)return e.copy(n);_h.subVectors(t,s);let h=mr.dot(_h),u=gr.dot(_h);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(mr,a);yh.subVectors(t,r);let f=mr.dot(yh),m=gr.dot(yh);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(gr,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return Dd.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Dd,o);let g=1/(p+x+d);return a=x*g,o=d*g,e.copy(n).addScaledVector(mr,a).addScaledVector(gr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,si):si.fromBufferAttribute(r,a),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ra),ko.subVectors(this.max,ra),xr.subVectors(t.a,ra),_r.subVectors(t.b,ra),yr.subVectors(t.c,ra),as.subVectors(_r,xr),os.subVectors(yr,_r),Ds.subVectors(xr,yr);let e=[0,-as.z,as.y,0,-os.z,os.y,0,-Ds.z,Ds.y,as.z,0,-as.x,os.z,0,-os.x,Ds.z,0,-Ds.x,-as.y,as.x,0,-os.y,os.x,0,-Ds.y,Ds.x,0];return!bh(e,xr,_r,yr,ko)||(e=[1,0,0,0,1,0,0,0,1],!bh(e,xr,_r,yr,ko))?!1:(zo.crossVectors(as,os),e=[zo.x,zo.y,zo.z],bh(e,xr,_r,yr,ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Di=[new F,new F,new F,new F,new F,new F,new F,new F],si=new F,Bo=new Yn,xr=new F,_r=new F,yr=new F,as=new F,os=new F,Ds=new F,ra=new F,ko=new F,zo=new F,Ns=new F;function bh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ns.fromArray(i,r);let o=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=t.dot(Ns),c=e.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $e=new F,Ho=new rt,rm=0,In=class extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gu,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=t!==void 0?Ic(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ho.fromBufferAttribute(this,e),Ho.applyMatrix3(t),this.setXY(e,Ho.x,Ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vf(t,this.array)}};var wa=class extends In{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Aa=class extends In{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends In{constructor(t,e,n){super(new Float32Array(t),e,n)}},am=new Yn,aa=new F,Eh=new F,ki=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):am.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);let e=aa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(aa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Eh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(Eh)),this.expandByPoint(aa.copy(t.center).sub(Eh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},om=0,Xn=new Me,Th=new Be,Mr=new F,Un=new Yn,oa=new Yn,an=new F,Ye=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(q0(t)?Aa:wa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return Th.lookAt(t),Th.updateMatrix(),this.applyMatrix4(Th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Un.min,oa.min),Un.expandByPoint(an),an.addVectors(Un.max,oa.max),Un.expandByPoint(an)):(Un.expandByPoint(oa.min),Un.expandByPoint(oa.max))}Un.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)an.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(an));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)an.fromBufferAttribute(o,c),l&&(Mr.fromBufferAttribute(t,c),an.add(Mr)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new In(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new F,l[I]=new F;let h=new F,u=new F,d=new F,f=new rt,m=new rt,x=new rt,p=new F,g=new F;function _(I,C,N){c[I]=c[C]=c[N]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,N),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,C),x.fromBufferAttribute(r,N),u.sub(h),d.sub(h),m.sub(f),x.sub(f);let k=1/(m.x*x.y-x.x*m.y);isFinite(k)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(k),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(k),o[I].add(p),o[C].add(p),o[N].add(p),l[I].add(g),l[C].add(g),l[N].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,C=v.length;I<C;++I){let N=v[I],k=N.start,H=N.count;for(let D=k,q=k+H;D<q;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new F,b=new F,E=new F,M=new F;function S(I){E.fromBufferAttribute(s,I),M.copy(E);let C=o[I];y.copy(C),y.sub(E.multiplyScalar(E.dot(C))).normalize(),b.crossVectors(M,C);let k=b.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,k)}for(let I=0,C=n.count;I<C;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new In(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new In(d,h,u)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},bl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gu,this.updateRanges=[],this.version=0,this.uuid=gs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Nd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Nd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Nd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=gs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var vn=new F,Ra=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ic(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ma("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new In(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ma("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vf(t,this.data.array)}},wh=new F,lm=new F,cm=new Qt,ri=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wh.subVectors(n,e).cross(lm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(wh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cm.getNormalMatrix(t),s=this.coplanarPoint(wh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hm=0,pi=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=Xr,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$h,this.blendDst=jh,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=If,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hl,this.stencilZFail=hl,this.stencilZPass=hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ri().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},zs=class extends pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vr,la=new F,Sr=new F,br=new F,Er=new rt,ca=new rt,Xf=new Me,Go=new F,ha=new F,Vo=new F,Ud=new rt,Ah=new rt,Fd=new rt,Ur=class extends Be{constructor(t=new zs){if(super(),this.isSprite=!0,this.type="Sprite",vr===void 0){vr=new Ye;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bl(e,5);vr.setIndex([0,1,2,0,2,3]),vr.setAttribute("position",new Ra(n,3,0,!1)),vr.setAttribute("uv",new Ra(n,2,3,!1))}this.geometry=vr,this.material=t,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sr.setFromMatrixScale(this.matrixWorld),Xf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),br.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sr.multiplyScalar(-br.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Wo(Go.set(-.5,-.5,0),br,a,Sr,s,r),Wo(ha.set(.5,-.5,0),br,a,Sr,s,r),Wo(Vo.set(.5,.5,0),br,a,Sr,s,r),Ud.set(0,0),Ah.set(1,0),Fd.set(1,1);let o=t.ray.intersectTriangle(Go,ha,Vo,!1,la);if(o===null&&(Wo(ha.set(-.5,.5,0),br,a,Sr,s,r),Ah.set(0,1),o=t.ray.intersectTriangle(Go,Vo,ha,!1,la),o===null))return;let l=t.ray.origin.distanceTo(la);l<t.near||l>t.far||e.push({distance:l,point:la.clone(),uv:Ui.getInterpolation(la,Go,ha,Vo,Ud,Ah,Fd,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Wo(i,t,e,n,s,r){Er.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ca.x=r*Er.x-s*Er.y,ca.y=s*Er.x+r*Er.y):ca.copy(Er),i.copy(t),i.x+=ca.x,i.y+=ca.y,i.applyMatrix4(Xf)}var Ni=new F,Rh=new F,Xo=new F,qo=new F,Ca=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Rh.copy(t).add(e).multiplyScalar(.5),Xo.copy(e).sub(t).normalize(),qo.copy(this.origin).sub(Rh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xo),o=qo.dot(this.direction),l=-qo.dot(Xo),c=qo.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Rh).addScaledVector(Xo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ni.subVectors(t.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(l),b=Math.abs(c),E=Math.abs(h),M,S,I,C,N,k,H,D,q,Z,X,ot;if(y>=b&&y>=E?(I=l,k=u,q=m,ot=g,l>=0?(M=c,S=h,C=d,N=f,H=x,D=p,Z=_,X=v):(M=h,S=c,C=f,N=d,H=p,D=x,Z=v,X=_)):b>=E?(I=c,k=d,q=x,ot=_,c>=0?(M=h,S=l,C=f,N=u,H=p,D=m,Z=v,X=g):(M=l,S=h,C=u,N=f,H=m,D=p,Z=g,X=v)):(I=h,k=f,q=p,ot=v,h>=0?(M=l,S=c,C=u,N=d,H=m,D=x,Z=g,X=_):(M=c,S=l,C=d,N=u,H=x,D=m,Z=_,X=g)),I===0)return null;let J=M/I,it=S/I,et=1/I,St=C-J*k,Ft=N-it*k,$=H-J*q,ut=D-it*q,Pt=Z-J*ot,Wt=X-it*ot,bt=Pt*ut-Wt*$,Xt=St*Wt-Ft*Pt,Le=$*Ft-ut*St;if(s){if(bt<0||Xt<0||Le<0)return null}else if((bt<0||Xt<0||Le<0)&&(bt>0||Xt>0||Le>0))return null;let qt=bt+Xt+Le;if(qt===0)return null;let $t=et*(bt*k+Xt*q+Le*ot);return(qt>0?$t<0:$t>0)?null:this.at($t/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zn=class extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Od=new Me,Us=new Ca,Yo=new ki,Bd=new F,Zo=new F,Jo=new F,Ko=new F,Ch=new F,$o=new F,kd=new F,jo=new F,zt=class extends Be{constructor(t=new Ye,e=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){$o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ch.fromBufferAttribute(u,t),a?$o.addScaledVector(Ch,h):$o.addScaledVector(Ch.sub(e),h))}e.add($o)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(r),Us.copy(t.ray).recast(t.near),!(Yo.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Yo,Bd)===null||Us.origin.distanceToSquared(Bd)>(t.far-t.near)**2))&&(Od.copy(r).invert(),Us.copy(t.ray).applyMatrix4(Od),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=a[p.materialIndex],_=Math.max(p.start,f.start),v=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=_,b=v;y<b;y+=3){let E=o.getX(y),M=o.getX(y+1),S=o.getX(y+2);s=Qo(this,g,t,n,c,h,u,E,M,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let _=o.getX(p),v=o.getX(p+1),y=o.getX(p+2);s=Qo(this,a,t,n,c,h,u,_,v,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=a[p.materialIndex],_=Math.max(p.start,f.start),v=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=_,b=v;y<b;y+=3){let E=y,M=y+1,S=y+2;s=Qo(this,g,t,n,c,h,u,E,M,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let _=p,v=p+1,y=p+2;s=Qo(this,a,t,n,c,h,u,_,v,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function um(i,t,e,n,s,r,a,o){let l;if(t.side===wn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ps,o),l===null)return null;jo.copy(o),jo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(jo);return c<e.near||c>e.far?null:{distance:c,point:jo.clone(),object:i}}function Qo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Zo),i.getVertexPosition(l,Jo),i.getVertexPosition(c,Ko);let h=um(i,t,e,n,Zo,Jo,Ko,kd);if(h){let u=new F;Ui.getBarycoord(kd,Zo,Jo,Ko,u),s&&(h.uv=Ui.getInterpolatedAttribute(s,o,l,c,u,new rt)),r&&(h.uv1=Ui.getInterpolatedAttribute(r,o,l,c,u,new rt)),a&&(h.normal=Ui.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Ui.getNormal(Zo,Jo,Ko,d.normal),h.face=d,h.barycoord=u}return h}var Pa=class extends bn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=on,h=on,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ia=class extends In{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Tr=new Me,zd=new Me,tl=[],Hd=new Yn,dm=new Me,ua=new zt,da=new ki,zi=class extends zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ia(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),Hd.copy(t.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Hd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),da.copy(t.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ua.geometry=this.geometry,ua.material=this.material,ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(n),t.ray.intersectsSphere(da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),zd.multiplyMatrices(n,Tr),ua.matrixWorld=zd,ua.raycast(t,tl);for(let a=0,o=tl.length;a<o;a++){let l=tl[a];l.instanceId=r,l.object=this,e.push(l)}tl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ia(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pa(new Float32Array(s*this.count),s,this.count,Kl,Jn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fs=new ki,fm=new rt(.5,.5),el=new F,cs=class{constructor(t=new ri,e=new ri,n=new ri,s=new ri,r=new ri,a=new ri){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],_=r[12],v=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-a,f-h,g-m,b-_).normalize(),s[1].setComponents(c+a,f+h,g+m,b+_).normalize(),s[2].setComponents(c+o,f+u,g+x,b+v).normalize(),s[3].setComponents(c-o,f-u,g-x,b-v).normalize(),n)s[4].setComponents(l,d,p,y).normalize(),s[5].setComponents(c-l,f-d,g-p,b-y).normalize();else if(s[4].setComponents(c-l,f-d,g-p,b-y).normalize(),e===qn)s[5].setComponents(c+l,f+d,g+p,b+y).normalize();else if(e===Ir)s[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){Fs.center.set(0,0,0);let e=fm.distanceTo(t.center);return Fs.radius=.7071067811865476+e,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(el.x=s.normal.x>0?t.max.x:t.min.x,el.y=s.normal.y>0?t.max.y:t.min.y,el.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(el)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gd=new Me,El=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new cs),n[s].setFromProjectionMatrix(Gd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new cs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Fr=class extends pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vd=new Me,Bh=new Ca,nl=new ki,il=new F,La=class extends Be{constructor(t=new Ye,e=new Fr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(s),nl.radius+=r,t.ray.intersectsSphere(nl)===!1)return;Vd.copy(s).invert(),Bh.copy(t.ray).applyMatrix4(Vd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,x=f;m<x;m++){let p=c.getX(m);il.fromBufferAttribute(u,p),Wd(il,p,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,x=f;m<x;m++)il.fromBufferAttribute(u,m),Wd(il,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wd(i,t,e,n,s,r,a){let o=Bh.distanceSqToPoint(i);if(o<e){let l=new F;Bh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Da=class extends bn{constructor(t=[],e=Ys,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},En=class extends bn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends bn{constructor(t,e,n=ai,s,r,a,o=on,l=on,c,h=Oi,u=1){if(h!==Oi&&h!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Na=class extends Hi{constructor(t,e=ai,n=Ys,s,r,a=on,o=on,l,c=Oi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ua=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},je=class i extends Ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function m(x,p,g,_,v,y,b,E,M,S,I){let C=y/M,N=b/S,k=y/2,H=b/2,D=E/2,q=M+1,Z=S+1,X=0,ot=0,J=new F;for(let it=0;it<Z;it++){let et=it*N-H;for(let St=0;St<q;St++){let Ft=St*C-k;J[x]=Ft*_,J[p]=et*v,J[g]=D,c.push(J.x,J.y,J.z),J[x]=0,J[p]=0,J[g]=E>0?1:-1,h.push(J.x,J.y,J.z),u.push(St/M),u.push(1-it/S),X+=1}}for(let it=0;it<S;it++)for(let et=0;et<M;et++){let St=d+et+q*it,Ft=d+et+q*(it+1),$=d+(et+1)+q*(it+1),ut=d+(et+1)+q*it;l.push(St,Ft,ut),l.push(Ft,$,ut),ot+=6}o.addGroup(f,ot,I),f+=ot,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var hs=class i extends Ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Rt=class i extends Ye{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],p=n/2,g=0;_(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function _(){let y=new F,b=new F,E=0,M=(e-t)/n;for(let S=0;S<=r;S++){let I=[],C=S/r,N=C*(e-t)+t;for(let k=0;k<=s;k++){let H=k/s,D=H*l+o,q=Math.sin(D),Z=Math.cos(D);b.x=N*q,b.y=-C*n+p,b.z=N*Z,u.push(b.x,b.y,b.z),y.set(q,M,Z).normalize(),d.push(y.x,y.y,y.z),f.push(H,1-C),I.push(m++)}x.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let C=x[I][S],N=x[I+1][S],k=x[I+1][S+1],H=x[I][S+1];(t>0||I!==0)&&(h.push(C,N,H),E+=3),(e>0||I!==r-1)&&(h.push(N,k,H),E+=3)}c.addGroup(g,E,0),g+=E}function v(y){let b=m,E=new rt,M=new F,S=0,I=y===!0?t:e,C=y===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,p*C,0),d.push(0,C,0),f.push(.5,.5),m++;let N=m;for(let k=0;k<=s;k++){let D=k/s*l+o,q=Math.cos(D),Z=Math.sin(D);M.x=I*Z,M.y=p*C,M.z=I*q,u.push(M.x,M.y,M.z),d.push(0,C,0),E.x=q*.5+.5,E.y=Z*.5*C+.5,f.push(E.x,E.y),m++}for(let k=0;k<s;k++){let H=b+k,D=N+k;y===!0?h.push(D,D+1,H):h.push(D+1,D,H),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fa=class i extends Rt{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new rt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new Me;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ae(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ae(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Or=class extends Bn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Tl=class extends Or{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function _u(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Xd=new F,qd=new F,Ph=new _u,Ih=new _u,Lh=new _u,Br=class extends Bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(qd.subVectors(s[0],s[1]).add(s[0]),c=qd);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Xd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Ph.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,p),Ih.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,p),Lh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(Ph.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ih.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Lh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ph.calc(l),Ih.calc(l),Lh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function pm(i,t){let e=1-i;return e*e*t}function mm(i,t){return 2*(1-i)*i*t}function gm(i,t){return i*i*t}function pa(i,t,e,n){return pm(i,t)+mm(i,e)+gm(i,n)}function xm(i,t){let e=1-i;return e*e*e*t}function _m(i,t){let e=1-i;return 3*e*e*i*t}function ym(i,t){return 3*(1-i)*i*i*t}function Mm(i,t){return i*i*i*t}function ma(i,t,e,n,s){return xm(i,t)+_m(i,e)+ym(i,n)+Mm(i,s)}var Oa=class extends Bn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ma(t,s.x,r.x,a.x,o.x),ma(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wl=class extends Bn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ma(t,s.x,r.x,a.x,o.x),ma(t,s.y,r.y,a.y,o.y),ma(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ba=class extends Bn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Al=class extends Bn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends Bn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(pa(t,s.x,r.x,a.x),pa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends Bn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(pa(t,s.x,r.x,a.x),pa(t,s.y,r.y,a.y),pa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Yd(o,l.x,c.x,h.x,u.x),Yd(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},Rl=Object.freeze({__proto__:null,ArcCurve:Tl,CatmullRomCurve3:Br,CubicBezierCurve:Oa,CubicBezierCurve3:wl,EllipseCurve:Or,LineCurve:Ba,LineCurve3:Al,QuadraticBezierCurve:ka,QuadraticBezierCurve3:za,SplineCurve:Ha}),Cl=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Rl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ga=class extends Cl{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ba(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ka(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Oa(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ha(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Or(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},kr=class extends Ga{constructor(t){super(t),this.uuid=gs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ga().fromJSON(s))}return this}};function vm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=qf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=wm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],m=i[d+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Va(r,a,e,o,l,c,0),a}function qf(i,t,e,n,s){let r;if(s===Om(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Zd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Zd(a/n|0,i[a],i[a+1],r);return r&&zr(r,r.next)&&(Xa(r),r=r.next),r}function Hs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(zr(e,e.next)||We(e.prev,e,e.next)===0)){if(Xa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Va(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Im(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?bm(i,n,s,r):Sm(i)){t.push(l.i,i.i,c.i),Xa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Em(Hs(i),t),Va(i,t,e,n,s,r,2)):a===2&&Tm(i,t,e,n,s,r):Va(Hs(i),t,e,n,s,r,1);break}}}function Sm(i){let t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&fa(s,o,r,l,a,c,m.x,m.y)&&We(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function bm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(We(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(h,u,d),x=Math.max(o,l,c),p=Math.max(h,u,d),g=kh(f,m,t,e,n),_=kh(x,p,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==a&&fa(o,h,l,u,c,d,v.x,v.y)&&We(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&fa(o,h,l,u,c,d,y.x,y.y)&&We(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==a&&fa(o,h,l,u,c,d,v.x,v.y)&&We(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&fa(o,h,l,u,c,d,y.x,y.y)&&We(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Em(i,t){let e=i;do{let n=e.prev,s=e.next.next;!zr(n,s)&&Zf(n,e,e.next,s)&&Wa(n,s)&&Wa(s,n)&&(t.push(n.i,e.i,s.i),Xa(e),Xa(e.next),e=i=s),e=e.next}while(e!==i);return Hs(e)}function Tm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Nm(a,o)){let l=Jf(a,o);a=Hs(a,a.next),l=Hs(l,l.next),Va(a,t,e,n,s,r,0),Va(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function wm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=qf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Dm(c))}s.sort(Am);for(let r=0;r<s.length;r++)e=Rm(s[r],e);return e}function Am(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Rm(i,t){let e=Cm(i,t);if(!e)return t;let n=Jf(e,i);return Hs(n,n.next),Hs(e,e.next)}function Cm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(zr(i,e))return e;do{if(zr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Yf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Wa(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Pm(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Pm(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function Im(i,t,e,n){let s=i;do s.z===0&&(s.z=kh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Lm(s)}function Lm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function kh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Dm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Yf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function fa(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Yf(i,t,e,n,s,r,a,o)}function Nm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Um(i,t)&&(Wa(i,t)&&Wa(t,i)&&Fm(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||zr(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function zr(i,t){return i.x===t.x&&i.y===t.y}function Zf(i,t,e,n){let s=rl(We(i,t,e)),r=rl(We(i,t,n)),a=rl(We(e,n,i)),o=rl(We(e,n,t));return!!(s!==r&&a!==o||s===0&&sl(i,e,t)||r===0&&sl(i,n,t)||a===0&&sl(e,i,n)||o===0&&sl(e,t,n))}function sl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function rl(i){return i>0?1:i<0?-1:0}function Um(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Zf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Wa(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function Fm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Jf(i,t){let e=zh(i.i,i.x,i.y),n=zh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Zd(i,t,e,n){let s=zh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Om(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Hh=class{static triangulate(t,e,n=2){return vm(t,e,n)}},Os=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Jd(t),Kd(n,t);let a=t.length;e.forEach(Jd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Kd(n,e[l]);let o=Hh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Jd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Kd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var qa=class i extends Ye{constructor(t=new kr([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Bm,v,y=!1,b,E,M,S;if(g){v=g.getSpacedPoints(h),y=!0,d=!1;let st=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,st),E=new F,M=new F,S=new F}d||(p=0,f=0,m=0,x=0);let I=o.extractPoints(c),C=I.shape,N=I.holes;if(!Os.isClockWise(C)){C=C.reverse();for(let st=0,mt=N.length;st<mt;st++){let dt=N[st];Os.isClockWise(dt)&&(N[st]=dt.reverse())}}function H(st){let dt=10000000000000001e-36,Ct=st[0];for(let Et=1;Et<=st.length;Et++){let ee=Et%st.length,Ht=st[ee],de=Ht.x-Ct.x,fe=Ht.y-Ct.y,be=de*de+fe*fe,B=Math.max(Math.abs(Ht.x),Math.abs(Ht.y),Math.abs(Ct.x),Math.abs(Ct.y)),Je=dt*B*B;if(be<=Je){st.splice(ee,1),Et--;continue}Ct=Ht}}H(C),N.forEach(H);let D=N.length,q=C;for(let st=0;st<D;st++){let mt=N[st];C=C.concat(mt)}function Z(st,mt,dt){return mt||Kt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(mt,dt)}let X=C.length;function ot(st,mt,dt){let Ct,Et,ee,Ht=st.x-mt.x,de=st.y-mt.y,fe=dt.x-st.x,be=dt.y-st.y,B=Ht*Ht+de*de,Je=Ht*be-de*fe;if(Math.abs(Je)>Number.EPSILON){let he=Math.sqrt(B),De=Math.sqrt(fe*fe+be*be),yt=mt.x-de/he,Xe=mt.y+Ht/he,Zt=dt.x-be/De,jt=dt.y+fe/De,R=((Zt-yt)*be-(jt-Xe)*fe)/(Ht*be-de*fe);Ct=yt+Ht*R-st.x,Et=Xe+de*R-st.y;let T=Ct*Ct+Et*Et;if(T<=2)return new rt(Ct,Et);ee=Math.sqrt(T/2)}else{let he=!1;Ht>Number.EPSILON?fe>Number.EPSILON&&(he=!0):Ht<-Number.EPSILON?fe<-Number.EPSILON&&(he=!0):Math.sign(de)===Math.sign(be)&&(he=!0),he?(Ct=-de,Et=Ht,ee=Math.sqrt(B)):(Ct=Ht,Et=de,ee=Math.sqrt(B/2))}return new rt(Ct/ee,Et/ee)}let J=[];for(let st=0,mt=q.length,dt=mt-1,Ct=st+1;st<mt;st++,dt++,Ct++)dt===mt&&(dt=0),Ct===mt&&(Ct=0),J[st]=ot(q[st],q[dt],q[Ct]);let it=[],et,St=J.concat();for(let st=0,mt=D;st<mt;st++){let dt=N[st];et=[];for(let Ct=0,Et=dt.length,ee=Et-1,Ht=Ct+1;Ct<Et;Ct++,ee++,Ht++)ee===Et&&(ee=0),Ht===Et&&(Ht=0),et[Ct]=ot(dt[Ct],dt[ee],dt[Ht]);it.push(et),St=St.concat(et)}let Ft;if(p===0)Ft=Os.triangulateShape(q,N);else{let st=[],mt=[];for(let dt=0;dt<p;dt++){let Ct=dt/p,Et=f*Math.cos(Ct*Math.PI/2),ee=m*Math.sin(Ct*Math.PI/2)+x;for(let Ht=0,de=q.length;Ht<de;Ht++){let fe=Z(q[Ht],J[Ht],ee);Xt(fe.x,fe.y,-Et),Ct===0&&st.push(fe)}for(let Ht=0,de=D;Ht<de;Ht++){let fe=N[Ht];et=it[Ht];let be=[];for(let B=0,Je=fe.length;B<Je;B++){let he=Z(fe[B],et[B],ee);Xt(he.x,he.y,-Et),Ct===0&&be.push(he)}Ct===0&&mt.push(be)}}Ft=Os.triangulateShape(st,mt)}let $=Ft.length,ut=m+x;for(let st=0;st<X;st++){let mt=d?Z(C[st],St[st],ut):C[st];y?(M.copy(b.normals[0]).multiplyScalar(mt.x),E.copy(b.binormals[0]).multiplyScalar(mt.y),S.copy(v[0]).add(M).add(E),Xt(S.x,S.y,S.z)):Xt(mt.x,mt.y,0)}for(let st=1;st<=h;st++)for(let mt=0;mt<X;mt++){let dt=d?Z(C[mt],St[mt],ut):C[mt];y?(M.copy(b.normals[st]).multiplyScalar(dt.x),E.copy(b.binormals[st]).multiplyScalar(dt.y),S.copy(v[st]).add(M).add(E),Xt(S.x,S.y,S.z)):Xt(dt.x,dt.y,u/h*st)}for(let st=p-1;st>=0;st--){let mt=st/p,dt=f*Math.cos(mt*Math.PI/2),Ct=m*Math.sin(mt*Math.PI/2)+x;for(let Et=0,ee=q.length;Et<ee;Et++){let Ht=Z(q[Et],J[Et],Ct);Xt(Ht.x,Ht.y,u+dt)}for(let Et=0,ee=N.length;Et<ee;Et++){let Ht=N[Et];et=it[Et];for(let de=0,fe=Ht.length;de<fe;de++){let be=Z(Ht[de],et[de],Ct);y?Xt(be.x,be.y+v[h-1].y,v[h-1].x+dt):Xt(be.x,be.y,u+dt)}}}Pt(),Wt();function Pt(){let st=s.length/3;if(d){let mt=0,dt=X*mt;for(let Ct=0;Ct<$;Ct++){let Et=Ft[Ct];Le(Et[2]+dt,Et[1]+dt,Et[0]+dt)}mt=h+p*2,dt=X*mt;for(let Ct=0;Ct<$;Ct++){let Et=Ft[Ct];Le(Et[0]+dt,Et[1]+dt,Et[2]+dt)}}else{for(let mt=0;mt<$;mt++){let dt=Ft[mt];Le(dt[2],dt[1],dt[0])}for(let mt=0;mt<$;mt++){let dt=Ft[mt];Le(dt[0]+X*h,dt[1]+X*h,dt[2]+X*h)}}n.addGroup(st,s.length/3-st,0)}function Wt(){let st=s.length/3,mt=0;bt(q,mt),mt+=q.length;for(let dt=0,Ct=N.length;dt<Ct;dt++){let Et=N[dt];bt(Et,mt),mt+=Et.length}n.addGroup(st,s.length/3-st,1)}function bt(st,mt){let dt=st.length;for(;--dt>=0;){let Ct=dt,Et=dt-1;Et<0&&(Et=st.length-1);for(let ee=0,Ht=h+p*2;ee<Ht;ee++){let de=X*ee,fe=X*(ee+1),be=mt+Ct+de,B=mt+Et+de,Je=mt+Et+fe,he=mt+Ct+fe;qt(be,B,Je,he)}}}function Xt(st,mt,dt){l.push(st),l.push(mt),l.push(dt)}function Le(st,mt,dt){$t(st),$t(mt),$t(dt);let Ct=s.length/3,Et=_.generateTopUV(n,s,Ct-3,Ct-2,Ct-1);ue(Et[0]),ue(Et[1]),ue(Et[2])}function qt(st,mt,dt,Ct){$t(st),$t(mt),$t(Ct),$t(mt),$t(dt),$t(Ct);let Et=s.length/3,ee=_.generateSideWallUV(n,s,Et-6,Et-3,Et-2,Et-1);ue(ee[0]),ue(ee[1]),ue(ee[3]),ue(ee[1]),ue(ee[2]),ue(ee[3])}function $t(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function ue(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return km(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Rl[s.type]().fromJSON(s)),new i(n,t.options)}},Bm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-u),new rt(d,1-m),new rt(x,1-g)]:[new rt(o,1-l),new rt(h,1-u),new rt(f,1-m),new rt(p,1-g)]}};function km(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Hr=class i extends Ye{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new F,d=new rt,f=new F,m=new F,x=new F,p=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-p,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let _=0;_<=e;_++){let v=n+_*h*s,y=Math.sin(v),b=Math.cos(v);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*y,u.y=t[E].y,u.z=t[E].x*b,a.push(u.x,u.y,u.z),d.x=_/e,d.y=E/(t.length-1),o.push(d.x,d.y);let M=l[3*E+0]*y,S=l[3*E+1],I=l[3*E+0]*b;c.push(M,S,I)}}for(let _=0;_<e;_++)for(let v=0;v<t.length-1;v++){let y=v+_*t.length,b=y,E=y+t.length,M=y+t.length+1,S=y+1;r.push(b,E,S),r.push(M,S,E)}this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("uv",new oe(o,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var kn=class i extends Ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let _=g*d-a;for(let v=0;v<c;v++){let y=v*u-r;m.push(y,-_,0),x.push(0,0,1),p.push(v/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let v=_+c*g,y=_+c*(g+1),b=_+1+c*(g+1),E=_+1+c*g;f.push(v,y,E),f.push(y,b,E)}this.setIndex(f),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ya=class i extends Ye{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new F,m=new rt;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let g=r+p/n*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<s;x++){let p=x*(n+1);for(let g=0;g<n;g++){let _=g+p,v=_,y=_+n+1,b=_+n+2,E=_+1;o.push(v,y,E),o.push(y,b,E)}}this.setIndex(o),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Tn=class i extends Ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,d=new F,f=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let _=[],v=g/n,y=a+v*o,b=t*Math.cos(y),E=Math.sqrt(t*t-b*b),M=0;g===0&&a===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let S=0;S<=e;S++){let I=S/e,C=s+I*r;u.x=-E*Math.cos(C),u.y=b,u.z=E*Math.sin(C),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(I+M,1-v),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let v=h[g][_+1],y=h[g][_],b=h[g+1][_],E=h[g+1][_+1];(g!==0||a>0)&&f.push(v,y,E),(g!==n-1||l<Math.PI)&&f.push(y,b,E)}this.setIndex(f),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ze=class i extends Ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new F,f=new F,m=new F;for(let x=0;x<=n;x++){let p=a+x/n*o;for(let g=0;g<=s;g++){let _=g/s*r;f.x=(t+e*Math.cos(p))*Math.cos(_),f.y=(t+e*Math.cos(p))*Math.sin(_),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let g=(s+1)*x+p-1,_=(s+1)*(x-1)+p-1,v=(s+1)*(x-1)+p,y=(s+1)*x+p;l.push(g,_,y),l.push(_,v,y)}this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Za=class i extends Ye{constructor(t=new za(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new rt,h=new F,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function x(){for(let v=0;v<e;v++)p(v);p(r===!1?e:0),_(),g()}function p(v){h=t.getPointAt(v/e,h);let y=a.normals[v],b=a.binormals[v];for(let E=0;E<=s;E++){let M=E/s*Math.PI*2,S=Math.sin(M),I=-Math.cos(M);l.x=I*y.x+S*b.x,l.y=I*y.y+S*b.y,l.z=I*y.z+S*b.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let b=(s+1)*(v-1)+(y-1),E=(s+1)*v+(y-1),M=(s+1)*v+y,S=(s+1)*(v-1)+y;m.push(b,E,S),m.push(E,M,S)}}function _(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)c.x=v/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Rl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if($d(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if($d(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=Js(i[e]);for(let s in n)t[s]=n[s]}return t}function $d(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Kf={clone:Js,merge:_n},Hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hm,this.fragmentShader=Gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=zm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new He().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Pl=class extends mi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dt=class extends pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pc,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Gs=class extends Dt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Il=class extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ll=class extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function wr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function al(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var us=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dl=class extends us{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uh,endingEnd:Uh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fh:r=t,o=2*e-n;break;case Oh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fh:a=t,l=2*n-e;break;case Oh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,p=x*m,g=-d*p+2*d*x-d*m,_=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,v=(-1-f)*p+(1.5+f)*x+.5*m,y=f*p-f*x;for(let b=0;b!==o;++b)r[b]=g*a[h+b]+_*a[c+b]+v*a[l+b]+y*a[u+b];return r}},Nl=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ul=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fl=class extends us{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),x=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*m;return r}let d=o*2,f=t-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[l+m],g=f*d+m*2,_=u[g],v=u[g+1],y=t*d+m*2,b=h[y],E=h[y+1],M=Wm(n,e,_,b,s);r[m]=$f(M,x,v,E,p)}return r}};function $f(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Vm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Wm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=$f(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Vm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wr(e,this.TimeBufferType),this.values=wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wr(t.times,Array),values:wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),al(t.settings)&&(n.settings={inTangents:wr(t.settings.inTangents,Array),outTangents:wr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ga:e=this.InterpolantFactoryMethodDiscrete;break;case yl:e=this.InterpolantFactoryMethodLinear;break;case cl:e=this.InterpolantFactoryMethodSmooth;break;case Nh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return cl;case this.InterpolantFactoryMethodBezier:return Nh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;al(this.settings)&&(jd(this.settings.inTangents,t),jd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;al(this.settings)&&(Qd(this.settings.inTangents,t),Qd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Y0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,al(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Qd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=yl;var ds=class extends zn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=ga;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Ol.prototype.ValueTypeName="color";var Bl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Bl.prototype.ValueTypeName="number";var kl=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Fn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ja=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}};Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends zn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=ga;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};zl.prototype.ValueTypeName="vector";var Hl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jf=new Hl,Gl=class{constructor(t){this.manager=t!==void 0?t:jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs=class extends Be{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ka=class extends Vs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Dh=new Me,tf=new F,ef=new F,Gr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;tf.setFromMatrixPosition(t.matrixWorld),e.position.copy(tf),ef.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ef),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Dh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ir||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Dh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ol=new F,ll=new Fn,ui=new F,$a=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ol,ll,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,ll,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ol,ll,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,ll,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ls=new F,nf=new rt,sf=new rt,hn=class extends $a{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return va*2*Math.atan(Math.tan(lh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,nf,sf),e.subVectors(sf,nf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gh=class extends Gr{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=va*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ja=class extends Vs{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Gh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Vh=class extends Gr{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},Qa=class extends Vs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},to=class extends $a{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wh=class extends Gr{constructor(){super(new to(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eo=class extends Vs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new Wh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ar=-90,Rr=1,Vr=class extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Ar,Rr,t,e);s.layers=this.layers,this.add(s);let r=new hn(Ar,Rr,t,e);r.layers=this.layers,this.add(r);let a=new hn(Ar,Rr,t,e);a.layers=this.layers,this.add(a);let o=new hn(Ar,Rr,t,e);o.layers=this.layers,this.add(o);let l=new hn(Ar,Rr,t,e);l.layers=this.layers,this.add(l);let c=new hn(Ar,Rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Vl=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mu="\\[\\]\\.:\\/",Xm=new RegExp("["+Mu+"]","g"),vu="[^"+Mu+"]",qm="[^"+Mu.replace("\\.","")+"]",Ym=/((?:WC+[\/:])*)/.source.replace("WC",vu),Zm=/(WCOD+)?/.source.replace("WCOD",qm),Jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vu),Km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vu),$m=new RegExp("^"+Ym+Zm+Jm+Km+"$"),jm=["material","materials","bones","map"],Xh=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xm,"")}static parseTrackName(t){let e=$m.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Xh;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $M=new Float32Array(1);var qh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Su(i,t,e,n){let s=Qm(n);switch(e){case uu:return i*t;case Kl:return i*t/s.components*s.byteLength;case $l:return i*t/s.components*s.byteLength;case ms:return i*t*2/s.components*s.byteLength;case jl:return i*t*2/s.components*s.byteLength;case du:return i*t*3/s.components*s.byteLength;case li:return i*t*4/s.components*s.byteLength;case Ql:return i*t*4/s.components*s.byteLength;case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ao:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:case ic:return Math.max(i,16)*Math.max(t,8)/4;case tc:case nc:return Math.max(i,8)*Math.max(t,8)/2;case sc:case rc:case oc:case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ac:case lo:case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ec:case Tc:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ac:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case co:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qm(i){switch(i){case Ln:case ou:return{byteLength:1,components:1};case Yr:case lu:case oi:return{byteLength:2,components:1};case Zl:case Jl:return{byteLength:2,components:4};case ai:case Yl:case Jn:return{byteLength:4,components:1};case cu:case hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Mp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function eg(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ig=`#ifdef USE_ALPHAHASH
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
#endif`,sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lg=`#ifdef USE_AOMAP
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
#endif`,cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hg=`#ifdef USE_BATCHING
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
#endif`,ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mg=`#ifdef USE_IRIDESCENCE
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
#endif`,gg=`#ifdef USE_BUMPMAP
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
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tg=`#define PI 3.141592653589793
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
} // validated`,wg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gg=`#ifdef USE_GRADIENTMAP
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
}`,Vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jg=`PhysicalMaterial material;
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
#endif`,Qg=`uniform sampler2D dfgLUT;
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
}`,tx=`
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
#endif`,ex=`#if defined( RE_IndirectDiffuse )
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
#endif`,nx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ix=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ux=`#if defined( USE_POINTS_UV )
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
#endif`,dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,px=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mx=`#if defined( USE_MORPHCOLORS )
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
#endif`,gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xx=`#ifdef USE_MORPHTARGETS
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
#endif`,_x=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ex=`#ifdef USE_NORMALMAP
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
#endif`,Tx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Px=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ux=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zx=`float getShadowMask() {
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
}`,Hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gx=`#ifdef USE_SKINNING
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
#endif`,Vx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wx=`#ifdef USE_SKINNING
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
#endif`,Xx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jx=`#ifdef USE_TRANSMISSION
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
#endif`,Kx=`#ifdef USE_TRANSMISSION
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n_=`uniform sampler2D t2D;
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`uniform float backgroundBlurriness;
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`#include <common>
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
}`,l_=`#if DEPTH_PACKING == 3200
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
}`,c_=`#define DISTANCE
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
}`,h_=`#define DISTANCE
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f_=`uniform float scale;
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#include <common>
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
}`,g_=`uniform vec3 diffuse;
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
}`,x_=`#define LAMBERT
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
}`,__=`#define LAMBERT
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
}`,y_=`#define MATCAP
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
}`,M_=`#define MATCAP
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
}`,v_=`#define NORMAL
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
}`,S_=`#define NORMAL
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
}`,b_=`#define PHONG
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
}`,E_=`#define PHONG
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
}`,T_=`#define STANDARD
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
}`,w_=`#define STANDARD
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
}`,A_=`#define TOON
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
}`,R_=`#define TOON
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
}`,C_=`uniform float size;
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
}`,P_=`uniform vec3 diffuse;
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
}`,I_=`#include <common>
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
}`,L_=`uniform vec3 color;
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
}`,D_=`uniform float rotation;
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
}`,N_=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:ng,alphahash_pars_fragment:ig,alphamap_fragment:sg,alphamap_pars_fragment:rg,alphatest_fragment:ag,alphatest_pars_fragment:og,aomap_fragment:lg,aomap_pars_fragment:cg,batching_pars_vertex:hg,batching_vertex:ug,begin_vertex:dg,beginnormal_vertex:fg,bsdfs:pg,iridescence_fragment:mg,bumpmap_pars_fragment:gg,clipping_planes_fragment:xg,clipping_planes_pars_fragment:_g,clipping_planes_pars_vertex:yg,clipping_planes_vertex:Mg,color_fragment:vg,color_pars_fragment:Sg,color_pars_vertex:bg,color_vertex:Eg,common:Tg,defaultnormal_vertex:wg,displacementmap_pars_vertex:Ag,displacementmap_vertex:Rg,emissivemap_fragment:Cg,emissivemap_pars_fragment:Pg,colorspace_fragment:Ig,colorspace_pars_fragment:Lg,envmap_fragment:Dg,envmap_common_pars_fragment:Ng,envmap_pars_fragment:Ug,envmap_pars_vertex:Fg,envmap_physical_pars_fragment:Yg,envmap_vertex:Og,fog_vertex:Bg,fog_pars_vertex:kg,fog_fragment:zg,fog_pars_fragment:Hg,gradientmap_pars_fragment:Gg,lightmap_pars_fragment:Vg,lights_lambert_fragment:Wg,lights_lambert_pars_fragment:Xg,lights_pars_begin:qg,lights_toon_fragment:Zg,lights_toon_pars_fragment:Jg,lights_phong_fragment:Kg,lights_phong_pars_fragment:$g,lights_physical_fragment:jg,lights_physical_pars_fragment:Qg,lights_fragment_begin:tx,lights_fragment_maps:ex,lights_fragment_end:nx,lightprobes_pars_fragment:ix,logdepthbuf_fragment:sx,logdepthbuf_pars_fragment:rx,logdepthbuf_pars_vertex:ax,logdepthbuf_vertex:ox,map_fragment:lx,map_pars_fragment:cx,map_particle_fragment:hx,map_particle_pars_fragment:ux,metalnessmap_fragment:dx,metalnessmap_pars_fragment:fx,morphinstance_vertex:px,morphcolor_vertex:mx,morphnormal_vertex:gx,morphtarget_pars_vertex:xx,morphtarget_vertex:_x,normal_fragment_begin:yx,normal_fragment_maps:Mx,normal_pars_fragment:vx,normal_pars_vertex:Sx,normal_vertex:bx,normalmap_pars_fragment:Ex,clearcoat_normal_fragment_begin:Tx,clearcoat_normal_fragment_maps:wx,clearcoat_pars_fragment:Ax,iridescence_pars_fragment:Rx,opaque_fragment:Cx,packing:Px,premultiplied_alpha_fragment:Ix,project_vertex:Lx,dithering_fragment:Dx,dithering_pars_fragment:Nx,roughnessmap_fragment:Ux,roughnessmap_pars_fragment:Fx,shadowmap_pars_fragment:Ox,shadowmap_pars_vertex:Bx,shadowmap_vertex:kx,shadowmask_pars_fragment:zx,skinbase_vertex:Hx,skinning_pars_vertex:Gx,skinning_vertex:Vx,skinnormal_vertex:Wx,specularmap_fragment:Xx,specularmap_pars_fragment:qx,tonemapping_fragment:Yx,tonemapping_pars_fragment:Zx,transmission_fragment:Jx,transmission_pars_fragment:Kx,uv_pars_fragment:$x,uv_pars_vertex:jx,uv_vertex:Qx,worldpos_vertex:t_,background_vert:e_,background_frag:n_,backgroundCube_vert:i_,backgroundCube_frag:s_,cube_vert:r_,cube_frag:a_,depth_vert:o_,depth_frag:l_,distance_vert:c_,distance_frag:h_,equirect_vert:u_,equirect_frag:d_,linedashed_vert:f_,linedashed_frag:p_,meshbasic_vert:m_,meshbasic_frag:g_,meshlambert_vert:x_,meshlambert_frag:__,meshmatcap_vert:y_,meshmatcap_frag:M_,meshnormal_vert:v_,meshnormal_frag:S_,meshphong_vert:b_,meshphong_frag:E_,meshphysical_vert:T_,meshphysical_frag:w_,meshtoon_vert:A_,meshtoon_frag:R_,points_vert:C_,points_frag:P_,shadow_vert:I_,shadow_frag:L_,sprite_vert:D_,sprite_frag:N_},wt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},_i={basic:{uniforms:_n([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:_n([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:_n([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:_n([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:_n([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:_n([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:_n([wt.points,wt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:_n([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:_n([wt.common,wt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:_n([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:_n([wt.sprite,wt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:_n([wt.common,wt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:_n([wt.lights,wt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};_i.physical={uniforms:_n([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Lc={r:0,b:0,g:0},U_=new Me,vp=new Qt;vp.set(-1,0,0,0,1,0,0,0,1);function F_(i,t,e,n,s,r){let a=new Ot(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let y=_.backgroundBlurriness>0;v=t.get(v,y)}return v}function m(_){let v=!1,y=f(_);y===null?p(a,o):y&&y.isColor&&(p(y,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,v){let y=f(v);y&&y.isCubeTexture?(c===void 0&&(c=new zt(new je(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:Js(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(U_.makeRotationFromEuler(v.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vp),c.material.toneMapped=ge.getTransfer(y.colorSpace)!==we,(h!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new zt(new kn(2,2),new mi({name:"BackgroundMaterial",uniforms:Js(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ge.getTransfer(y.colorSpace)!==we,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,v){_.getRGB(Lc,yu(i)),e.buffers.color.setClear(Lc.r,Lc.g,Lc.b,v,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),o=v,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:m,addToRenderList:x,dispose:g}}function O_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(N,k,H,D,q){let Z=!1,X=u(N,D,H,k);r!==X&&(r=X,c(r.object)),Z=f(N,D,H,q),Z&&m(N,D,H,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,y(N,k,H,D),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,k,H,D){let q=D.wireframe===!0,Z=n[k.id];Z===void 0&&(Z={},n[k.id]=Z);let X=N.isInstancedMesh===!0?N.id:0,ot=Z[X];ot===void 0&&(ot={},Z[X]=ot);let J=ot[H.id];J===void 0&&(J={},ot[H.id]=J);let it=J[q];return it===void 0&&(it=d(l()),J[q]=it),it}function d(N){let k=[],H=[],D=[];for(let q=0;q<e;q++)k[q]=0,H[q]=0,D[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:H,attributeDivisors:D,object:N,attributes:{},index:null}}function f(N,k,H,D){let q=r.attributes,Z=k.attributes,X=0,ot=H.getAttributes();for(let J in ot)if(ot[J].location>=0){let et=q[J],St=Z[J];if(St===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(St=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(St=N.instanceColor)),et===void 0||et.attribute!==St||St&&et.data!==St.data)return!0;X++}return r.attributesNum!==X||r.index!==D}function m(N,k,H,D){let q={},Z=k.attributes,X=0,ot=H.getAttributes();for(let J in ot)if(ot[J].location>=0){let et=Z[J];et===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(et=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(et=N.instanceColor));let St={};St.attribute=et,et&&et.data&&(St.data=et.data),q[J]=St,X++}r.attributes=q,r.attributesNum=X,r.index=D}function x(){let N=r.newAttributes;for(let k=0,H=N.length;k<H;k++)N[k]=0}function p(N){g(N,0)}function g(N,k){let H=r.newAttributes,D=r.enabledAttributes,q=r.attributeDivisors;H[N]=1,D[N]===0&&(i.enableVertexAttribArray(N),D[N]=1),q[N]!==k&&(i.vertexAttribDivisor(N,k),q[N]=k)}function _(){let N=r.newAttributes,k=r.enabledAttributes;for(let H=0,D=k.length;H<D;H++)k[H]!==N[H]&&(i.disableVertexAttribArray(H),k[H]=0)}function v(N,k,H,D,q,Z,X){X===!0?i.vertexAttribIPointer(N,k,H,q,Z):i.vertexAttribPointer(N,k,H,D,q,Z)}function y(N,k,H,D){x();let q=D.attributes,Z=H.getAttributes(),X=k.defaultAttributeValues;for(let ot in Z){let J=Z[ot];if(J.location>=0){let it=q[ot];if(it===void 0&&(ot==="instanceMatrix"&&N.instanceMatrix&&(it=N.instanceMatrix),ot==="instanceColor"&&N.instanceColor&&(it=N.instanceColor)),it!==void 0){let et=it.normalized,St=it.itemSize,Ft=t.get(it);if(Ft===void 0)continue;let $=Ft.buffer,ut=Ft.type,Pt=Ft.bytesPerElement,Wt=ut===i.INT||ut===i.UNSIGNED_INT||it.gpuType===Yl;if(it.isInterleavedBufferAttribute){let bt=it.data,Xt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Le=it.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let qt=0;qt<J.locationSize;qt++)g(J.location+qt,bt.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let qt=0;qt<J.locationSize;qt++)p(J.location+qt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let qt=0;qt<J.locationSize;qt++)v(J.location+qt,St/J.locationSize,ut,et,Xt*Pt,(Le+St/J.locationSize*qt)*Pt,Wt)}else{if(it.isInstancedBufferAttribute){for(let bt=0;bt<J.locationSize;bt++)g(J.location+bt,it.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let bt=0;bt<J.locationSize;bt++)p(J.location+bt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let bt=0;bt<J.locationSize;bt++)v(J.location+bt,St/J.locationSize,ut,et,St*Pt,St/J.locationSize*bt*Pt,Wt)}}else if(X!==void 0){let et=X[ot];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(J.location,et);break;case 3:i.vertexAttrib3fv(J.location,et);break;case 4:i.vertexAttrib4fv(J.location,et);break;default:i.vertexAttrib1fv(J.location,et)}}}}_()}function b(){I();for(let N in n){let k=n[N];for(let H in k){let D=k[H];for(let q in D){let Z=D[q];for(let X in Z)h(Z[X].object),delete Z[X];delete D[q]}}delete n[N]}}function E(N){if(n[N.id]===void 0)return;let k=n[N.id];for(let H in k){let D=k[H];for(let q in D){let Z=D[q];for(let X in Z)h(Z[X].object),delete Z[X];delete D[q]}}delete n[N.id]}function M(N){for(let k in n){let H=n[k];for(let D in H){let q=H[D];if(q[N.id]===void 0)continue;let Z=q[N.id];for(let X in Z)h(Z[X].object),delete Z[X];delete q[N.id]}}}function S(N){for(let k in n){let H=n[k],D=N.isInstancedMesh===!0?N.id:0,q=H[D];if(q!==void 0){for(let Z in q){let X=q[Z];for(let ot in X)h(X[ot].object),delete X[ot];delete q[Z]}delete H[D],Object.keys(H).length===0&&delete n[k]}}}function I(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function B_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function k_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==li&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let S=M===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Ln&&M!==Jn&&!S&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,maxSamples:b,samples:E}}function z_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ri,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,v=_*4,y=g.clippingState||null;l.value=y,y=h(m,d,v,f);for(let b=0;b!==v;++b)y[b]=e[b];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=f+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let v=0,y=f;v!==x;++v,y+=4)a.copy(u[v]).applyMatrix4(_,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var fo=class extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Da(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new je(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:Xs});r.uniforms.tEquirect.value=e;let a=new zt(s,r),o=e.minFilter;return e.minFilter===Gi&&(e.minFilter=Sn),new Vr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Qf=256,H_=3,G_=20,Sp=256,bp=16,V_=3,W_=new F,X_=new Ot,Nc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vr(1,10,null),this._boxMesh=new zt(new je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=W_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(X_));let p=new Vr(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ep(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qf,Hf(t))}_fromTexture(t,e){t.mapping===Ys||t.mapping===qr?this._setSize(t.image.length===0?Qf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tp(t,!1,!1),n=Math.log2(t)-H_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ys||t.mapping===qr?(this._cubemapMaterial===null&&(this._cubemapMaterial=np()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ep()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=q_(),this._integrationMaterial=Y_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/bp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-V_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Sp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Z_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function tp(i,t,e){return new fo(i,{minFilter:Gi,generateMipmaps:t,type:oi,colorSpace:xa,depthBuffer:e})}function po(i,t,e){return new mi({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:wn,blending:Xs,depthTest:!1,depthWrite:!1})}function q_(){return po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sp}u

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
	`)}function Y_(){return po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bp}},`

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
	`)}function Z_(){return po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${G_}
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
	`)}function ep(){return po("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function np(){return po("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function J_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Wl||f===Xl)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new fo(m.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Wl||f===Xl,x=f===Ys||f===qr;if(m||x){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Nc(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let _=d.image;return m&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new Nc(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Wl?d.mapping=Ys:f===Xl&&(d.mapping=qr),d}function l(d){let f=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function K_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Bs("WebGLRenderer: "+n+" extension not supported."),s}}}function $_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=x!==null?x.array.length:p.array.length/3-1,v=p.count>=65535?Aa:wa,y=new v(Math.ceil(_/3)*6,1),b=y.array;if(x!==null){let M=x.array;g=x.version;for(let S=0,I=0;S<_;S+=3){let C=M[S+0],N=M[S+1],k=M[S+2];b[I++]=C,b[I++]=N,b[I++]=N,b[I++]=k,b[I++]=k,b[I++]=C}}else{g=p.version;for(let M=0,S=0;M<_;M+=3){let I=M+0,C=M+1,N=M+2;b[S++]=I,b[S++]=C,b[S++]=C,b[S++]=N,b[S++]=N,b[S++]=I}}y.version=g;let E=r.get(m);E&&t.remove(E),r.set(m,y)}function d(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function j_(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Q_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ty(i,t,e){let n=new WeakMap,s=new He;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let I=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let y=o.attributes.position.count*v,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*b*4*u),M=new Sa(E,y,b,u);M.type=Jn,M.needsUpdate=!0;let S=v*4;for(let C=0;C<u;C++){let N=p[C],k=g[C],H=_[C],D=y*b*4*C;for(let q=0;q<N.count;q++){let Z=q*S;f===!0&&(s.fromBufferAttribute(N,q),E[D+Z+0]=s.x,E[D+Z+1]=s.y,E[D+Z+2]=s.z,E[D+Z+3]=0),m===!0&&(s.fromBufferAttribute(k,q),E[D+Z+4]=s.x,E[D+Z+5]=s.y,E[D+Z+6]=s.z,E[D+Z+7]=0),x===!0&&(s.fromBufferAttribute(H,q),E[D+Z+8]=s.x,E[D+Z+9]=s.y,E[D+Z+10]=s.z,E[D+Z+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:M,size:new rt(y,b)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ey(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var ny={[tu]:"LINEAR_TONE_MAPPING",[eu]:"REINHARD_TONE_MAPPING",[nu]:"CINEON_TONE_MAPPING",[no]:"ACES_FILMIC_TONE_MAPPING",[su]:"AGX_TONE_MAPPING",[ru]:"NEUTRAL_TONE_MAPPING",[iu]:"CUSTOM_TONE_MAPPING"};function iy(i,t,e,n,s,r){let a=new On(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ye;h.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new oe([0,2,0,0,2,0],2));let u=new Pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new zt(h,u),f=new to(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,_=null,v=[],y=!1;this.setSize=function(b,E){a.setSize(b,E),o!==null&&o.setSize(b,E),l!==null&&l.setSize(b,E);for(let M=0;M<v.length;M++){let S=v[M];S.setSize&&S.setSize(b,E)}},this.setEffects=function(b){v=b,y=v.length>0&&v[0].isRenderPass===!0;let E=a.width,M=a.height;v.length>0&&o===null&&(o=new On(E,M,{type:oi,depthBuffer:!1,stencilBuffer:!1}),l=new On(E,M,{type:oi,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&v.some(I=>I.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Hi(E,M),r===!0&&(c.format=Vi,c.type=Zs)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let I=0;I<v.length;I++){let C=v[I];C.setSize&&C.setSize(E,M),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(b,E){if(p||b.toneMapping===gi&&v.length===0)return!1;if(_=E,E!==null){let M=E.width,S=E.height;(a.width!==M||a.height!==S)&&this.setSize(M,S)}return y===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=gi,!0},this.hasRenderPass=function(){return y},this.end=function(b,E){b.toneMapping=g,p=!0;let M=a,S=o;for(let I=0;I<v.length;I++){let C=v[I];C.enabled!==!1&&(C.render(b,S,M,E),C.needsSwap!==!1&&(M=S,S=S===o?l:o))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,u.defines={},ge.getTransfer(m)===we&&(u.defines.SRGB_TRANSFER="");let I=ny[x];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,b.setRenderTarget(_),b.render(d,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Ep=new bn,Tp=new Hi(1,1),wp=new Na(1),Ap=new Sa,Rp=new Sl,Cp=new Da,ip=[],sp=[],rp=new Float32Array(16),ap=new Float32Array(9),op=new Float32Array(4);function Jr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ip[s];if(r===void 0&&(r=new Float32Array(s),ip[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fc(i,t){let e=sp[t];e===void 0&&(e=new Int32Array(t),sp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function sy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function ly(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;op.set(n),i.uniformMatrix2fv(this.addr,!1,op),tn(e,n)}}function cy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;ap.set(n),i.uniformMatrix3fv(this.addr,!1,ap),tn(e,n)}}function hy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;rp.set(n),i.uniformMatrix4fv(this.addr,!1,rp),tn(e,n)}}function uy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function my(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function Oc(i){return i.version===0&&(i.compareFunction=mu,i.needsUpdate=!0),i}function yy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Oc(Tp):r=Ep,e.setTexture2D(t||r,s)}function My(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rp,s)}function vy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Oc(wp):r=Cp,e.setTextureCube(t||r,s)}function Sy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ap,s)}function by(i){switch(i){case 5126:return sy;case 35664:return ry;case 35665:return ay;case 35666:return oy;case 35674:return ly;case 35675:return cy;case 35676:return hy;case 5124:case 35670:return uy;case 35667:case 35671:return dy;case 35668:case 35672:return fy;case 35669:case 35673:return py;case 5125:return my;case 36294:return gy;case 36295:return xy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return yy;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return Sy}}function Ey(i,t){i.uniform1fv(this.addr,t)}function Ty(i,t){let e=Jr(t,this.size,2);i.uniform2fv(this.addr,e)}function wy(i,t){let e=Jr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ay(i,t){let e=Jr(t,this.size,4);i.uniform4fv(this.addr,e)}function Ry(i,t){let e=Jr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Cy(i,t){let e=Jr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Py(i,t){let e=Jr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Iy(i,t){i.uniform1iv(this.addr,t)}function Ly(i,t){i.uniform2iv(this.addr,t)}function Dy(i,t){i.uniform3iv(this.addr,t)}function Ny(i,t){i.uniform4iv(this.addr,t)}function Uy(i,t){i.uniform1uiv(this.addr,t)}function Fy(i,t){i.uniform2uiv(this.addr,t)}function Oy(i,t){i.uniform3uiv(this.addr,t)}function By(i,t){i.uniform4uiv(this.addr,t)}function ky(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Oc(Tp):a=Ep;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function zy(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Rp,r[a])}function Hy(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Oc(wp):a=Cp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Gy(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ap,r[a])}function Vy(i){switch(i){case 5126:return Ey;case 35664:return Ty;case 35665:return wy;case 35666:return Ay;case 35674:return Ry;case 35675:return Cy;case 35676:return Py;case 5124:case 35670:return Iy;case 35667:case 35671:return Ly;case 35668:case 35672:return Dy;case 35669:case 35673:return Ny;case 5125:return Uy;case 36294:return Fy;case 36295:return Oy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Gy}}var Tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=by(e.type)}},wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vy(e.type)}},Au=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},bu=/(\w+)(\])?(\[|\.)?/g;function lp(i,t){i.seq.push(t),i.map[t.id]=t}function Wy(i,t,e){let n=i.name,s=n.length;for(bu.lastIndex=0;;){let r=bu.exec(n),a=bu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){lp(e,c===void 0?new Tu(o,i,t):new wu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Au(o),lp(e,u)),e=u}}}var Zr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Wy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function cp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Xy=37297,qy=0;function Yy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var hp=new Qt;function Zy(i){ge._getMatrix(hp,ge.workingColorSpace,i);let t=`mat3( ${hp.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case _a:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function up(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Yy(i.getShaderSource(t),o)}else return r}function Jy(i,t){let e=Zy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ky={[tu]:"Linear",[eu]:"Reinhard",[nu]:"Cineon",[no]:"ACESFilmic",[su]:"AgX",[ru]:"Neutral",[iu]:"Custom"};function $y(i,t){let e=Ky[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Dc=new F;function jy(){ge.getLuminanceCoefficients(Dc);let i=Dc.x.toFixed(4),t=Dc.y.toFixed(4),e=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function t1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function e1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function uo(i){return i!==""}function dp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var n1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ru(i){return i.replace(n1,i1)}function i1(i,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ru(e)}var s1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pp(i){return i.replace(s1,r1)}function r1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var a1={[Ws]:"SHADOWMAP_TYPE_PCF",[Wr]:"SHADOWMAP_TYPE_VSM"};function o1(i){return a1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var l1={[qr]:"ENVMAP_MODE_REFRACTION"};function c1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":l1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var h1={[Qh]:"ENVMAP_BLENDING_MULTIPLY",[wf]:"ENVMAP_BLENDING_MIX",[Af]:"ENVMAP_BLENDING_ADD"};function u1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":h1[i.combine]||"ENVMAP_BLENDING_NONE"}function d1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=o1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=c1(e),u=u1(e),d=Qy(e),f=t1(r),m=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(uo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(uo).join(`
`),p.length>0&&(p+=`
`)):(x=[mp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),p=[mp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?re.tonemapping_pars_fragment:"",e.toneMapping!==gi?$y("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,Jy("linearToOutputTexel",e.outputColorSpace),jy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uo).join(`
`)),a=Ru(a),a=dp(a,e),a=fp(a,e),o=Ru(o),o=dp(o,e),o=fp(o,e),a=pp(a),o=pp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+x+a,v=g+p+o,y=cp(s,s.VERTEX_SHADER,_),b=cp(s,s.FRAGMENT_SHADER,v);s.attachShader(m,y),s.attachShader(m,b),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",k=s.getShaderInfoLog(y)||"",H=s.getShaderInfoLog(b)||"",D=N.trim(),q=k.trim(),Z=H.trim(),X=!0,ot=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,b);else{let J=up(s,y,"vertex"),it=up(s,b,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+J+`
`+it)}else D!==""?Jt("WebGLProgram: Program Info Log:",D):(q===""||Z==="")&&(ot=!1);ot&&(C.diagnostics={runnable:X,programLog:D,vertexShader:{log:q,prefix:x},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(y),s.deleteShader(b),M=new Zr(s,m),S=e1(s,m)}let M;this.getUniforms=function(){return M===void 0&&E(this),M};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,Xy)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=b,this}var f1=0,Cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pu(t),e.set(t,n)),n}},Pu=class{constructor(t){this.id=f1++,this.code=t,this.usedTimes=0}};function p1(i){return i===ms||i===lo||i===co}function m1(i,t,e,n,s,r){let a=new ba,o=new Cu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,S,I,C,N,k){let H=C.fog,D=N.geometry,q=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?C.environment:null,Z=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,X=t.get(M.envMap||q,Z),ot=d[M.type],J=n.precision;M.precision!==null&&(J=n.getMaxPrecision(M.precision),J!==M.precision&&Jt("WebGLProgram.getParameters:",M.precision,"not supported, using",J,"instead."));let it=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,et=it!==void 0?it.length:0,St=0;D.morphAttributes.position!==void 0&&(St=1),D.morphAttributes.normal!==void 0&&(St=2),D.morphAttributes.color!==void 0&&(St=3);let Ft,$,ut,Pt;if(ot){let Tt=_i[ot];Ft=Tt.vertexShader,$=Tt.fragmentShader}else{Ft=M.vertexShader,$=M.fragmentShader;let Tt=o.getVertexShaderStage(M),Ae=o.getFragmentShaderStage(M);o.update(M,Tt,Ae),ut=Tt.id,Pt=Ae.id}let Wt=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Xt=N.isInstancedMesh===!0,Le=N.isBatchedMesh===!0,qt=!!M.map,$t=!!M.matcap,ue=!!X,st=ue&&X.isPMREMTexture===!0,mt=!!M.aoMap,dt=!!M.lightMap,Ct=!!M.bumpMap&&M.wireframe===!1,Et=!!M.normalMap,ee=!!M.displacementMap,Ht=!!M.emissiveMap,de=!!M.metalnessMap,fe=!!M.roughnessMap,be=M.anisotropy>0,B=M.clearcoat>0,Je=M.diffuseRoughness>0,he=M.dispersion>0,De=M.retroreflectivity>0,yt=M.iridescence>0,Xe=M.sheen>0,Zt=M.transmission>0,jt=be&&!!M.anisotropyMap,R=B&&!!M.clearcoatMap,T=B&&!!M.clearcoatNormalMap,G=B&&!!M.clearcoatRoughnessMap,lt=Je&&!!M.diffuseRoughnessMap,nt=yt&&!!M.iridescenceMap,ft=yt&&!!M.iridescenceThicknessMap,Mt=Xe&&!!M.sheenColorMap,j=Xe&&!!M.sheenRoughnessMap,Q=!!M.specularMap,gt=!!M.specularColorMap,U=!!M.specularIntensityMap,tt=Zt&&!!M.transmissionMap,K=Zt&&!!M.thicknessMap,xt=!!M.gradientMap,ht=!!M.alphaMap,pt=M.alphaTest>0,Gt=!!M.alphaHash,se=!!M.extensions,ct=gi;M.toneMapped&&(Wt===null||Wt.isXRRenderTarget===!0)&&(ct=i.toneMapping);let Yt=st?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,ie={shaderID:ot,shaderType:M.type,shaderName:M.name,vertexShader:Ft,fragmentShader:$,defines:M.defines,customVertexShaderID:ut,customFragmentShaderID:Pt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:J,batching:Le,batchingColor:Le&&N._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&N.instanceColor!==null,instancingMorph:Xt&&N.morphTexture!==null,outputColorSpace:Wt===null?i.outputColorSpace:Wt.isXRRenderTarget===!0?Wt.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:qt,matcap:$t,envMap:ue,envMapMode:ue&&X.mapping,envMapPMREM:st,envMapMaxLod:st?Yt.length-1:null,envMapSize:st?Yt[0].width:null,aoMap:mt,lightMap:dt,bumpMap:Ct,normalMap:Et,displacementMap:ee,emissiveMap:Ht,normalMapObjectSpace:Et&&M.normalMapType===Pf,normalMapTangentSpace:Et&&M.normalMapType===Pc,packedNormalMap:Et&&M.normalMapType===Pc&&p1(M.normalMap.format),metalnessMap:de,roughnessMap:fe,anisotropy:be,anisotropyMap:jt,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:Je,diffuseRoughnessMap:lt,dispersion:he,retroreflection:De,iridescence:yt,iridescenceMap:nt,iridescenceThicknessMap:ft,sheen:Xe,sheenColorMap:Mt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:gt,specularIntensityMap:U,transmission:Zt,transmissionMap:tt,thicknessMap:K,gradientMap:xt,opaque:M.transparent===!1&&M.blending===Xr&&M.alphaToCoverage===!1,alphaMap:ht,alphaTest:pt,alphaHash:Gt,combine:M.combine,mapUv:qt&&f(M.map.channel),aoMapUv:mt&&f(M.aoMap.channel),lightMapUv:dt&&f(M.lightMap.channel),bumpMapUv:Ct&&f(M.bumpMap.channel),normalMapUv:Et&&f(M.normalMap.channel),displacementMapUv:ee&&f(M.displacementMap.channel),emissiveMapUv:Ht&&f(M.emissiveMap.channel),metalnessMapUv:de&&f(M.metalnessMap.channel),roughnessMapUv:fe&&f(M.roughnessMap.channel),anisotropyMapUv:jt&&f(M.anisotropyMap.channel),clearcoatMapUv:R&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(M.sheenRoughnessMap.channel),specularMapUv:Q&&f(M.specularMap.channel),specularColorMapUv:gt&&f(M.specularColorMap.channel),specularIntensityMapUv:U&&f(M.specularIntensityMap.channel),transmissionMapUv:tt&&f(M.transmissionMap.channel),thicknessMapUv:K&&f(M.thicknessMap.channel),alphaMapUv:ht&&f(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Et||be),vertexNormals:!!D.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(qt||ht),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||D.attributes.normal===void 0&&Et===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:bt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:St,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:k.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:qt&&M.map.isVideoTexture===!0&&ge.getTransfer(M.map.colorSpace)===we,decodeVideoTextureEmissive:Ht&&M.emissiveMap.isVideoTexture===!0&&ge.getTransfer(M.emissiveMap.colorSpace)===we,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===An,flipSided:M.side===wn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:se&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&M.extensions.multiDraw===!0||Le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function x(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)S.push(I),S.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(p(S,M),g(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function p(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapPMREM),M.push(S.envMapMaxLod),M.push(S.envMapSize),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.diffuseRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.numSunLights),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numSunLightShadows),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.numLightProbeGrids),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function g(M,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function _(M){let S=d[M.type],I;if(S){let C=_i[S];I=Kf.clone(C.uniforms)}else I=M.uniforms;return I}function v(M,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new d1(i,S,M,s),c.push(I),h.set(S,I)),I}function y(M){if(--M.usedTimes===0){let S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function b(M){o.remove(M)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:v,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:E}}function g1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function x1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function gp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,x,p,g){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:g},i[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=m,_.materialVariant=a(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=p,_.group=g),t++,_}function l(d,f,m,x,p,g,_){_.reversedDepth===!0&&(p=-p);let v=o(d,f,m,x,p,g);m.transmission>0?n.push(v):m.transparent===!0?s.push(v):e.push(v)}function c(d,f,m,x,p,g){let _=o(d,f,m,x,p,g);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||x1),n.length>1&&n.sort(f||gp),s.length>1&&s.sort(f||gp)}function u(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function _1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new xp,i.set(n,[a])):s>=r.length?(a=new xp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function y1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Ot};break;case"SpotLight":e={position:new F,direction:new F,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function M1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var v1=0;function S1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function b1(i){let t=new y1,e=M1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Me,a=new Me;function o(c){let h=0,u=0,d=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,_=0,v=0,y=0,b=0,E=0,M=0,S=0,I=0,C=0;c.sort(S1);for(let k=0,H=c.length;k<H;k++){let D=c[k],q=D.color,Z=D.intensity,X=D.distance,ot=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ms?ot=D.shadow.map.texture:ot=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=q.r*Z,u+=q.g*Z,d+=q.b*Z;else if(D.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(D.sh.coefficients[J],Z);C++}else if(D.isSunLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let it=D.shadow,et=e.get(D);et.shadowIntensity=it.intensity,et.shadowBias=it.bias,et.shadowNormalBias=it.normalBias,et.shadowRadius=it.radius,et.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),n.sunShadow[m]=et,n.sunShadowMap[m]=ot;let St=it.getViewportCount();for(let Ft=0;Ft<St;Ft++)n.sunShadowMatrix[x+Ft]=it.getMatrix(Ft),n.sunShadowCascade[x+Ft]=it._cascadeData[Ft];x+=St,m++}n.sun[f]=J,f++}else if(D.isDirectionalLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let it=D.shadow,et=e.get(D);et.shadowIntensity=it.intensity,et.shadowBias=it.bias,et.shadowNormalBias=it.normalBias,et.shadowRadius=it.radius,et.shadowMapSize=it.mapSize,n.directionalShadow[p]=et,n.directionalShadowMap[p]=ot,n.directionalShadowMatrix[p]=D.shadow.matrix,b++}n.directional[p]=J,p++}else if(D.isSpotLight){let J=t.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(q).multiplyScalar(Z),J.distance=X,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,n.spot[_]=J;let it=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,it.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[_]=it.matrix,D.castShadow){let et=e.get(D);et.shadowIntensity=it.intensity,et.shadowBias=it.bias,et.shadowNormalBias=it.normalBias,et.shadowRadius=it.radius,et.shadowMapSize=it.mapSize,n.spotShadow[_]=et,n.spotShadowMap[_]=ot,M++}_++}else if(D.isRectAreaLight){let J=t.get(D);J.color.copy(q).multiplyScalar(Z),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),n.rectArea[v]=J,v++}else if(D.isPointLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){let it=D.shadow,et=e.get(D);et.shadowIntensity=it.intensity,et.shadowBias=it.bias,et.shadowNormalBias=it.normalBias,et.shadowRadius=it.radius,et.shadowMapSize=it.mapSize,et.shadowCameraNear=it.camera.near,et.shadowCameraFar=it.camera.far,n.pointShadow[g]=et,n.pointShadowMap[g]=ot,n.pointShadowMatrix[g]=D.shadow.matrix,E++}n.point[g]=J,g++}else if(D.isHemisphereLight){let J=t.get(D);J.skyColor.copy(D.color).multiplyScalar(Z),J.groundColor.copy(D.groundColor).multiplyScalar(Z),n.hemi[y]=J,y++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let N=n.hash;(N.sunLength!==f||N.directionalLength!==p||N.pointLength!==g||N.spotLength!==_||N.rectAreaLength!==v||N.hemiLength!==y||N.numSunShadows!==m||N.numDirectionalShadows!==b||N.numPointShadows!==E||N.numSpotShadows!==M||N.numSpotMaps!==S||N.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=p,n.spot.length=_,n.rectArea.length=v,n.point.length=g,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=C,N.sunLength=f,N.directionalLength=p,N.pointLength=g,N.spotLength=_,N.rectAreaLength=v,N.hemiLength=y,N.numSunShadows=m,N.numDirectionalShadows=b,N.numPointShadows=E,N.numSpotShadows=M,N.numSpotMaps=S,N.numLightProbes=C,n.version=v1++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let _=0,v=c.length;_<v;_++){let y=c[_];if(y.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(y.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function _p(i){let t=new b1(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function E1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new _p(i),t.set(s,[o])):r>=a.length?(o=new _p(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var T1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w1=`uniform sampler2D shadow_pass;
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
}`,A1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],R1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],yp=new Me,ho=new F,Eu=new F;function C1(i,t,e){let n=new cs,s=new rt,r=new rt,a=new He,o=new Il,l=new Ll,c={},h=e.maxTextureSize,u={[ps]:wn,[wn]:ps,[An]:An},d=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:T1,fragmentShader:w1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ye;m.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new zt(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let g=this.type;this.render=function(E,M,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===of&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Xs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let H=g!==this.type;H&&M.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(q=>q.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,q=E.length;D<q;D++){let Z=E[D],X=Z.shadow;if(X===void 0){Jt("WebGLShadowMap:",Z,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ot=X.getFrameExtents();s.multiply(ot),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,X.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=J,X.map===null||H===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Wr){if(Z.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new On(s.x,s.y,{format:ms,type:oi,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),X.map.texture.name=Z.name+".shadowMap",X.map.depthTexture=new Hi(s.x,s.y,Jn),X.map.depthTexture.name=Z.name+".shadowMapDepth",X.map.depthTexture.format=Oi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=on,X.map.depthTexture.magFilter=on}else Z.isPointLight?(X.map=new fo(s.x),X.map.depthTexture=new Na(s.x,ai)):(X.map=new On(s.x,s.y),X.map.depthTexture=new Hi(s.x,s.y,ai)),X.map.depthTexture.name=Z.name+".shadowMap",X.map.depthTexture.format=Oi,this.type===Ws?(X.map.depthTexture.compareFunction=J?pu:fu,X.map.depthTexture.minFilter=Sn,X.map.depthTexture.magFilter=Sn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=on,X.map.depthTexture.magFilter=on);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let it=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Z.isPointLight!==!0&&X.updateMatrices(Z,S);let et=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:S.layers;for(let St=0;St<it;St++){let Ft=X.getCamera(St);if(Z.isPointLight){let $=X.camera,ut=X.matrix,Pt=Z.distance||$.far;Pt!==$.far&&($.far=Pt,$.updateProjectionMatrix()),ho.setFromMatrixPosition(Z.matrixWorld),$.position.copy(ho),Eu.copy($.position),Eu.add(A1[St]),$.up.copy(R1[St]),$.lookAt(Eu),$.updateMatrixWorld(),ut.makeTranslation(-ho.x,-ho.y,-ho.z),yp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),X._frustum.setFromProjectionMatrix(yp,$.coordinateSystem,$.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,St),i.clear();else{St===0&&(i.setRenderTarget(X.map),i.clear());let $=X.getViewport(St);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),k.viewport(a)}n=X.getFrustum(St),y(M,S,Ft,Z,et,this.type)}X.isPointLightShadow!==!0&&this.type===Wr&&_(X,S),X.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(I,C,N)};function _(E,M){let S=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new On(s.x,s.y,{format:ms,type:oi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(M,null,S,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(M,null,S,f,x,null)}function v(E,M,S,I){let C=null,N=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)C=N;else if(C=S.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let k=C.uuid,H=M.uuid,D=c[k];D===void 0&&(D={},c[k]=D);let q=D[H];q===void 0&&(q=C.clone(),D[H]=q,M.addEventListener("dispose",b)),C=q}if(C.visible=M.visible,C.wireframe=M.wireframe,I===Wr?C.side=M.shadowSide!==null?M.shadowSide:M.side:C.side=M.shadowSide!==null?M.shadowSide:u[M.side],C.alphaMap=M.alphaMap,C.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,C.map=M.map,C.clipShadows=M.clipShadows,C.clippingPlanes=M.clippingPlanes,C.clipIntersection=M.clipIntersection,C.displacementMap=M.displacementMap,C.displacementScale=M.displacementScale,C.displacementBias=M.displacementBias,C.wireframeLinewidth=M.wireframeLinewidth,C.linewidth=M.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=i.properties.get(C);k.light=S}return C}function y(E,M,S,I,C,N){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===Wr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let D=t.update(E),q=E.material;if(Array.isArray(q)){let Z=D.groups;for(let X=0,ot=Z.length;X<ot;X++){let J=Z[X],it=q[J.materialIndex];if(it&&it.visible){let et=v(E,it,I,N);E.onBeforeShadow(i,E,M,S,D,et,J),i.renderBufferDirect(S,null,D,et,E,J),E.onAfterShadow(i,E,M,S,D,et,J)}}}else if(q.visible){let Z=v(E,q,I,N);E.onBeforeShadow(i,E,M,S,D,Z,null),i.renderBufferDirect(S,null,D,Z,E,null),E.onAfterShadow(i,E,M,S,D,Z,null)}}let H=E.children;for(let D=0,q=H.length;D<q;D++)y(H[D],M,S,I,C,N)}function b(E){E.target.removeEventListener("dispose",b);for(let S in c){let I=c[S],C=E.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function P1(i,t){function e(){let U=!1,tt=new He,K=null,xt=new He(0,0,0,0);return{setMask:function(ht){K!==ht&&!U&&(i.colorMask(ht,ht,ht,ht),K=ht)},setLocked:function(ht){U=ht},setClear:function(ht,pt,Gt,se,ct){ct===!0&&(ht*=se,pt*=se,Gt*=se),tt.set(ht,pt,Gt,se),xt.equals(tt)===!1&&(i.clearColor(ht,pt,Gt,se),xt.copy(tt))},reset:function(){U=!1,K=null,xt.set(-1,0,0,0)}}}function n(){let U=!1,tt=!1,K=null,xt=null,ht=null;return{setReversed:function(pt){if(tt!==pt){let Gt=t.get("EXT_clip_control");pt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),tt=pt;let se=ht;ht=null,this.setClear(se)}},getReversed:function(){return tt},setTest:function(pt){pt?bt(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(pt){K!==pt&&!U&&(i.depthMask(pt),K=pt)},setFunc:function(pt){if(tt&&(pt=zf[pt]),xt!==pt){switch(pt){case ul:i.depthFunc(i.NEVER);break;case dl:i.depthFunc(i.ALWAYS);break;case fl:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case pl:i.depthFunc(i.EQUAL);break;case ml:i.depthFunc(i.GEQUAL);break;case gl:i.depthFunc(i.GREATER);break;case xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=pt}},setLocked:function(pt){U=pt},setClear:function(pt){ht!==pt&&(ht=pt,tt&&(pt=1-pt),i.clearDepth(pt))},reset:function(){U=!1,K=null,xt=null,ht=null,tt=!1}}}function s(){let U=!1,tt=null,K=null,xt=null,ht=null,pt=null,Gt=null,se=null,ct=null;return{setTest:function(Yt){U||(Yt?bt(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(Yt){tt!==Yt&&!U&&(i.stencilMask(Yt),tt=Yt)},setFunc:function(Yt,ie,Tt){(K!==Yt||xt!==ie||ht!==Tt)&&(i.stencilFunc(Yt,ie,Tt),K=Yt,xt=ie,ht=Tt)},setOp:function(Yt,ie,Tt){(pt!==Yt||Gt!==ie||se!==Tt)&&(i.stencilOp(Yt,ie,Tt),pt=Yt,Gt=ie,se=Tt)},setLocked:function(Yt){U=Yt},setClear:function(Yt){ct!==Yt&&(i.clearStencil(Yt),ct=Yt)},reset:function(){U=!1,tt=null,K=null,xt=null,ht=null,pt=null,Gt=null,se=null,ct=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],x=null,p=!1,g=null,_=null,v=null,y=null,b=null,E=null,M=null,S=new Ot(0,0,0),I=0,C=!1,N=null,k=null,H=null,D=null,q=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ot=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=ot>=1):J.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=ot>=2);let it=null,et={},St=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),$=new He().fromArray(St),ut=new He().fromArray(Ft);function Pt(U,tt,K,xt){let ht=new Uint8Array(4),pt=i.createTexture();i.bindTexture(U,pt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<K;Gt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(tt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return pt}let Wt={};Wt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Wt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Wt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Wt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(Pr),Ct(!1),Et(Yh),bt(i.CULL_FACE),mt(Xs);function bt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Xt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Le(U,tt){return d[U]!==tt?(i.bindFramebuffer(U,tt),d[U]=tt,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=tt),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function qt(U,tt){let K=m,xt=!1;if(U){K=f.get(tt),K===void 0&&(K=[],f.set(tt,K));let ht=U.textures;if(K.length!==ht.length||K[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Gt=ht.length;pt<Gt;pt++)K[pt]=i.COLOR_ATTACHMENT0+pt;K.length=ht.length,xt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,xt=!0);xt&&i.drawBuffers(K)}function $t(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let ue={[qs]:i.FUNC_ADD,[cf]:i.FUNC_SUBTRACT,[hf]:i.FUNC_REVERSE_SUBTRACT};ue[uf]=i.MIN,ue[df]=i.MAX;let st={[ff]:i.ZERO,[pf]:i.ONE,[mf]:i.SRC_COLOR,[$h]:i.SRC_ALPHA,[vf]:i.SRC_ALPHA_SATURATE,[yf]:i.DST_COLOR,[xf]:i.DST_ALPHA,[gf]:i.ONE_MINUS_SRC_COLOR,[jh]:i.ONE_MINUS_SRC_ALPHA,[Mf]:i.ONE_MINUS_DST_COLOR,[_f]:i.ONE_MINUS_DST_ALPHA,[Sf]:i.CONSTANT_COLOR,[bf]:i.ONE_MINUS_CONSTANT_COLOR,[Ef]:i.CONSTANT_ALPHA,[Tf]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(U,tt,K,xt,ht,pt,Gt,se,ct,Yt){if(U===Xs){p===!0&&(Xt(i.BLEND),p=!1);return}if(p===!1&&(bt(i.BLEND),p=!0),U!==lf){if(U!==g||Yt!==C){if((_!==qs||b!==qs)&&(i.blendEquation(i.FUNC_ADD),_=qs,b=qs),Yt)switch(U){case Xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zh:i.blendFunc(i.ONE,i.ONE);break;case Jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",U);break}else switch(U){case Xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jh:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kh:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",U);break}v=null,y=null,E=null,M=null,S.set(0,0,0),I=0,g=U,C=Yt}return}ht=ht||tt,pt=pt||K,Gt=Gt||xt,(tt!==_||ht!==b)&&(i.blendEquationSeparate(ue[tt],ue[ht]),_=tt,b=ht),(K!==v||xt!==y||pt!==E||Gt!==M)&&(i.blendFuncSeparate(st[K],st[xt],st[pt],st[Gt]),v=K,y=xt,E=pt,M=Gt),(se.equals(S)===!1||ct!==I)&&(i.blendColor(se.r,se.g,se.b,ct),S.copy(se),I=ct),g=U,C=!1}function dt(U,tt){U.side===An?Xt(i.CULL_FACE):bt(i.CULL_FACE);let K=U.side===wn;tt&&(K=!K),Ct(K),U.blending===Xr&&U.transparent===!1?mt(Xs):mt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let xt=U.stencilWrite;o.setTest(xt),xt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ht(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(U){N!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),N=U)}function Et(U){U!==rf?(bt(i.CULL_FACE),U!==k&&(U===Yh?i.cullFace(i.BACK):U===af?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),k=U}function ee(U){U!==H&&(X&&i.lineWidth(U),H=U)}function Ht(U,tt,K){U?(bt(i.POLYGON_OFFSET_FILL),(D!==tt||q!==K)&&(D=tt,q=K,a.getReversed()&&(tt=-tt,K=-K),i.polygonOffset(tt,K))):Xt(i.POLYGON_OFFSET_FILL)}function de(U){U?bt(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function fe(U){U===void 0&&(U=i.TEXTURE0+Z-1),it!==U&&(i.activeTexture(U),it=U)}function be(U,tt,K){K===void 0&&(it===null?K=i.TEXTURE0+Z-1:K=it);let xt=et[K];xt===void 0&&(xt={type:void 0,texture:void 0},et[K]=xt),(xt.type!==U||xt.texture!==tt)&&(it!==K&&(i.activeTexture(K),it=K),i.bindTexture(U,tt||Wt[U]),xt.type=U,xt.texture=tt)}function B(){let U=et[it];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Je(){try{i.compressedTexImage2D(...arguments)}catch(U){Kt("WebGLState:",U)}}function he(){try{i.compressedTexImage3D(...arguments)}catch(U){Kt("WebGLState:",U)}}function De(){try{i.texSubImage2D(...arguments)}catch(U){Kt("WebGLState:",U)}}function yt(){try{i.texSubImage3D(...arguments)}catch(U){Kt("WebGLState:",U)}}function Xe(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Kt("WebGLState:",U)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Kt("WebGLState:",U)}}function jt(){try{i.texStorage2D(...arguments)}catch(U){Kt("WebGLState:",U)}}function R(){try{i.texStorage3D(...arguments)}catch(U){Kt("WebGLState:",U)}}function T(){try{i.texImage2D(...arguments)}catch(U){Kt("WebGLState:",U)}}function G(){try{i.texImage3D(...arguments)}catch(U){Kt("WebGLState:",U)}}function lt(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function nt(U,tt){u[U]!==tt&&(i.pixelStorei(U,tt),u[U]=tt)}function ft(U){$.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),$.copy(U))}function Mt(U){ut.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ut.copy(U))}function j(U,tt){let K=c.get(tt);K===void 0&&(K=new WeakMap,c.set(tt,K));let xt=K.get(U);xt===void 0&&(xt=i.getUniformBlockIndex(tt,U.name),i.uniformBlockBinding(tt,xt,xt),K.set(U,xt))}function Q(U,tt,K){let ht=c.get(tt).get(U);l[ht]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,K),l[ht]=K)}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},it=null,et={},d={},l={},f=new WeakMap,m=[],x=null,p=!1,g=null,_=null,v=null,y=null,b=null,E=null,M=null,S=new Ot(0,0,0),I=0,C=!1,N=null,k=null,H=null,D=null,q=null,$.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Xt,bindFramebuffer:Le,drawBuffers:qt,useProgram:$t,setBlending:mt,setMaterial:dt,setFlipSided:Ct,setCullFace:Et,setLineWidth:ee,setPolygonOffset:Ht,setScissorTest:de,activeTexture:fe,bindTexture:be,unbindTexture:B,compressedTexImage2D:Je,compressedTexImage3D:he,texImage2D:T,texImage3D:G,pixelStorei:nt,getParameter:lt,updateUBOMapping:j,uniformBlockBinding:Q,texStorage2D:jt,texStorage3D:R,texSubImage2D:De,texSubImage3D:yt,compressedTexSubImage2D:Xe,compressedTexSubImage3D:Zt,scissor:ft,viewport:Mt,reset:gt}}function I1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,x=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return p?new OffscreenCanvas(R,T):ya("canvas")}function _(R,T,G){let lt=1,nt=jt(R);if((nt.width>G||nt.height>G)&&(lt=G/Math.max(nt.width,nt.height)),lt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ft=Math.floor(lt*nt.width),Mt=Math.floor(lt*nt.height);d===void 0&&(d=g(ft,Mt));let j=T?g(ft,Mt):d;return j.width=ft,j.height=Mt,j.getContext("2d").drawImage(R,0,0,ft,Mt),Jt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+ft+"x"+Mt+")."),j}else return"data"in R&&Jt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function v(R){return R.generateMipmaps}function y(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(R,T,G,lt,nt,ft=!1){if(R!==null){if(i[R]!==void 0)return i[R];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Mt;lt&&(Mt=t.get("EXT_texture_norm16"),Mt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8),G===i.UNSIGNED_SHORT&&Mt&&(j=Mt.R16_EXT),G===i.SHORT&&Mt&&(j=Mt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),T===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8),G===i.UNSIGNED_SHORT&&Mt&&(j=Mt.RG16_EXT),G===i.SHORT&&Mt&&(j=Mt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),T===i.RGB&&(G===i.UNSIGNED_SHORT&&Mt&&(j=Mt.RGB16_EXT),G===i.SHORT&&Mt&&(j=Mt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),T===i.RGBA){let Q=ft?_a:ge.getTransfer(nt);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=Q===we?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&Mt&&(j=Mt.RGBA16_EXT),G===i.SHORT&&Mt&&(j=Mt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function M(R,T){let G;return R?T===null||T===ai||T===Zs?G=i.DEPTH24_STENCIL8:T===Jn?G=i.DEPTH32F_STENCIL8:T===Yr&&(G=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ai||T===Zs?G=i.DEPTH_COMPONENT24:T===Jn?G=i.DEPTH_COMPONENT32F:T===Yr&&(G=i.DEPTH_COMPONENT16),G}function S(R,T){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==on&&R.minFilter!==Sn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function I(R){let T=new WeakRef(R);n.get(R).__ref=T,m.add(T),x.register(R,T,T)}function C(R){let T=n.get(R).__ref;T!==void 0&&(m.delete(T),x.unregister(T))}function N(R){H(R.target)}function k(R){D(R.target)}function H(R){R.removeEventListener("dispose",N),C(R),Z(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function D(R){R.removeEventListener("dispose",k),C(R),ot(R)}function q(){for(let R of m){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):H(T))}m.clear(),u.clear()}function Z(R){let T=n.get(R);if(T.__webglInit===void 0)return;let G=R.source,lt=f.get(G);if(lt){let nt=lt[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&X(R),Object.keys(lt).length===0&&f.delete(G)}n.remove(R)}function X(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let G=R.source,lt=f.get(G);delete lt[T.__cacheKey],a.memory.textures--}function ot(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&H(G),R.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(T.__webglFramebuffer[nt]))for(let ft=0;ft<T.__webglFramebuffer[nt].length;ft++)i.deleteFramebuffer(T.__webglFramebuffer[nt][ft]);else i.deleteFramebuffer(T.__webglFramebuffer[nt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[nt])}else{if(Array.isArray(T.__webglFramebuffer))for(let nt=0;nt<T.__webglFramebuffer.length;nt++)i.deleteFramebuffer(T.__webglFramebuffer[nt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let nt=0;nt<T.__webglColorRenderbuffer.length;nt++)T.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[nt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let lt=R.textures;for(let nt=0,ft=lt.length;nt<ft;nt++){let Mt=n.get(lt[nt]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),a.memory.textures--),n.remove(lt[nt])}n.remove(R)}let J=0;function it(){J=0}function et(){return J}function St(R){J=R}function Ft(){let R=J;return R>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,R}function $(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function ut(R,T){let G=n.get(R);if(R.isVideoTexture&&Xe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let lt=R.image;if(lt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(G,R,T);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function Pt(R,T){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){dt(G,R,T);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function Wt(R,T){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){dt(G,R,T);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function bt(R,T){let G=n.get(R);if(R.version>0&&G.__version!==R.version){Ct(G,R,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}let Xt={[ks]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[_l]:i.MIRRORED_REPEAT},Le={[on]:i.NEAREST,[Rf]:i.NEAREST_MIPMAP_NEAREST,[io]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[ql]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},qt={[Lf]:i.NEVER,[mu]:i.ALWAYS,[Df]:i.LESS,[fu]:i.LEQUAL,[Nf]:i.EQUAL,[pu]:i.GEQUAL,[Uf]:i.GREATER,[Ff]:i.NOTEQUAL};function $t(R,T){if(T.type===Jn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Sn||T.magFilter===ql||T.magFilter===io||T.magFilter===Gi||T.minFilter===Sn||T.minFilter===ql||T.minFilter===io||T.minFilter===Gi)&&Jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Xt[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Xt[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Xt[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Le[T.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Le[T.minFilter]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,qt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===on||T.minFilter!==io&&T.minFilter!==Gi||T.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ue(R,T){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",N),I(T));let lt=T.source,nt=f.get(lt);nt===void 0&&(nt={},f.set(lt,nt));let ft=$(T);if(ft!==R.__cacheKey){nt[ft]===void 0&&(nt[ft]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),nt[ft].usedTimes++;let Mt=nt[R.__cacheKey];Mt!==void 0&&(nt[R.__cacheKey].usedTimes--,Mt.usedTimes===0&&X(T)),R.__cacheKey=ft,R.__webglTexture=nt[ft].texture}return G}function st(R,T,G){return Math.floor(Math.floor(R/G)/T)}function mt(R,T,G,lt){let ft=R.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,G,lt,T.data);else{ft.sort((U,tt)=>U.start-tt.start);let Mt=0;for(let U=1;U<ft.length;U++){let tt=ft[Mt],K=ft[U],xt=tt.start+tt.count,ht=st(K.start,T.width,4),pt=st(tt.start,T.width,4);K.start<=xt+1&&ht===pt&&st(K.start+K.count-1,T.width,4)===ht?tt.count=Math.max(tt.count,K.start+K.count-tt.start):(++Mt,ft[Mt]=K)}ft.length=Mt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let U=0,tt=ft.length;U<tt;U++){let K=ft[U],xt=Math.floor(K.start/4),ht=Math.ceil(K.count/4),pt=xt%T.width,Gt=Math.floor(xt/T.width),se=ht,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,pt,Gt,se,ct,G,lt,T.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function dt(R,T,G){let lt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(lt=i.TEXTURE_3D);let nt=ue(R,T),ft=T.source;e.bindTexture(lt,R.__webglTexture,i.TEXTURE0+G);let Mt=n.get(ft);if(ft.version!==Mt.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ct=ge.getPrimaries(ge.workingColorSpace),Yt=T.colorSpace===Wi?null:ge.getPrimaries(T.colorSpace),ie=T.colorSpace===Wi||ct===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=_(T.image,!1,s.maxTextureSize);Q=Zt(T,Q);let gt=r.convert(T.format,T.colorSpace),U=r.convert(T.type),tt=E(T.internalFormat,gt,U,T.normalized,T.colorSpace,T.isVideoTexture);$t(lt,T);let K,xt=T.mipmaps,ht=T.isVideoTexture!==!0,pt=Mt.__version===void 0||nt===!0,Gt=ft.dataReady,se=S(T,Q);if(T.isDepthTexture)tt=M(T.format===Vi,T.type),pt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,tt,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,tt,Q.width,Q.height,0,gt,U,null));else if(T.isDataTexture)if(xt.length>0){ht&&pt&&e.texStorage2D(i.TEXTURE_2D,se,tt,xt[0].width,xt[0].height);for(let ct=0,Yt=xt.length;ct<Yt;ct++)K=xt[ct],ht?Gt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,gt,U,K.data):e.texImage2D(i.TEXTURE_2D,ct,tt,K.width,K.height,0,gt,U,K.data);T.generateMipmaps=!1}else ht?(pt&&e.texStorage2D(i.TEXTURE_2D,se,tt,Q.width,Q.height),Gt&&mt(T,Q,gt,U)):e.texImage2D(i.TEXTURE_2D,0,tt,Q.width,Q.height,0,gt,U,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ht&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,tt,xt[0].width,xt[0].height,Q.depth);for(let ct=0,Yt=xt.length;ct<Yt;ct++)if(K=xt[ct],T.format!==li)if(gt!==null)if(ht){if(Gt)if(T.layerUpdates.size>0){let ie=Su(K.width,K.height,T.format,T.type);for(let Tt of T.layerUpdates){let Ae=K.data.subarray(Tt*ie/K.data.BYTES_PER_ELEMENT,(Tt+1)*ie/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Tt,K.width,K.height,1,gt,Ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,Q.depth,gt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,tt,K.width,K.height,Q.depth,0,K.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,Q.depth,gt,U,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,tt,K.width,K.height,Q.depth,0,gt,U,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ht&&pt&&e.texStorage2D(i.TEXTURE_2D,se,tt,xt[0].width,xt[0].height);for(let ct=0,Yt=xt.length;ct<Yt;ct++)K=xt[ct],T.format!==li?gt!==null?ht?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,gt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,tt,K.width,K.height,0,K.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Gt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,gt,U,K.data):e.texImage2D(i.TEXTURE_2D,ct,tt,K.width,K.height,0,gt,U,K.data)}else if(T.isDataArrayTexture)if(ht){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,tt,Q.width,Q.height,Q.depth),Gt)if(T.layerUpdates.size>0){let ct=Su(Q.width,Q.height,T.format,T.type);for(let Yt of T.layerUpdates){let ie=Q.data.subarray(Yt*ct/Q.data.BYTES_PER_ELEMENT,(Yt+1)*ct/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,Q.width,Q.height,1,gt,U,ie)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,gt,U,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,Q.width,Q.height,Q.depth,0,gt,U,Q.data);else if(T.isData3DTexture)ht?(pt&&e.texStorage3D(i.TEXTURE_3D,se,tt,Q.width,Q.height,Q.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,gt,U,Q.data)):e.texImage3D(i.TEXTURE_3D,0,tt,Q.width,Q.height,Q.depth,0,gt,U,Q.data);else if(T.isFramebufferTexture){if(pt)if(ht)e.texStorage2D(i.TEXTURE_2D,se,tt,Q.width,Q.height);else{let ct=Q.width,Yt=Q.height;for(let ie=0;ie<se;ie++)e.texImage2D(i.TEXTURE_2D,ie,tt,ct,Yt,0,gt,U,null),ct>>=1,Yt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let ct=i.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),Q.parentNode!==ct){ct.appendChild(Q),u.add(T),ct.onpaint=Yt=>{let ie=Yt.changedElements;for(let Tt of u)ie.includes(Tt.image)&&(Tt.needsUpdate=!0)},ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let ie=i.RGBA,Tt=i.RGBA,Ae=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ie,Tt,Ae,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(ht&&pt){let ct=jt(xt[0]);e.texStorage2D(i.TEXTURE_2D,se,tt,ct.width,ct.height)}for(let ct=0,Yt=xt.length;ct<Yt;ct++)K=xt[ct],ht?Gt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,gt,U,K):e.texImage2D(i.TEXTURE_2D,ct,tt,gt,U,K);T.generateMipmaps=!1}else if(ht){if(pt){let ct=jt(Q);e.texStorage2D(i.TEXTURE_2D,se,tt,ct.width,ct.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,U,Q)}else e.texImage2D(i.TEXTURE_2D,0,tt,gt,U,Q);v(T)&&T.mipmapsAutoUpdate===!0&&y(lt),Mt.__version=ft.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Ct(R,T,G){if(T.image.length!==6)return;let lt=ue(R,T),nt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);let ft=n.get(nt);if(nt.version!==ft.__version||lt===!0){e.activeTexture(i.TEXTURE0+G);let Mt=ge.getPrimaries(ge.workingColorSpace),j=T.colorSpace===Wi?null:ge.getPrimaries(T.colorSpace),Q=T.colorSpace===Wi||Mt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let gt=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,tt=[];for(let Tt=0;Tt<6;Tt++)!gt&&!U?tt[Tt]=_(T.image[Tt],!0,s.maxCubemapSize):tt[Tt]=U?T.image[Tt].image:T.image[Tt],tt[Tt]=Zt(T,tt[Tt]);let K=tt[0],xt=r.convert(T.format,T.colorSpace),ht=r.convert(T.type),pt=E(T.internalFormat,xt,ht,T.normalized,T.colorSpace),Gt=T.isVideoTexture!==!0,se=ft.__version===void 0||lt===!0,ct=nt.dataReady,Yt=S(T,K);$t(i.TEXTURE_CUBE_MAP,T);let ie;if(T.isDepthTexture){if(pt=M(T.format===Vi,T.type),se)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,K.width,K.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,pt,K.width,K.height,0,xt,ht,null)}else if(gt){Gt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,pt,K.width,K.height);for(let Tt=0;Tt<6;Tt++){ie=tt[Tt].mipmaps;for(let Ae=0;Ae<ie.length;Ae++){let sn=ie[Ae];T.format!==li?xt!==null?Gt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ae,0,0,sn.width,sn.height,xt,sn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ae,pt,sn.width,sn.height,0,sn.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ae,0,0,sn.width,sn.height,xt,ht,sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ae,pt,sn.width,sn.height,0,xt,ht,sn.data)}}}else{if(ie=T.mipmaps,Gt&&se){ie.length>0&&Yt++;let Tt=jt(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,pt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(U){Gt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,tt[Tt].width,tt[Tt].height,xt,ht,tt[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,pt,tt[Tt].width,tt[Tt].height,0,xt,ht,tt[Tt].data);for(let Ae=0;Ae<ie.length;Ae++){let ns=ie[Ae].image[Tt].image;Gt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ae+1,0,0,ns.width,ns.height,xt,ht,ns.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ae+1,pt,ns.width,ns.height,0,xt,ht,ns.data)}}else{Gt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,xt,ht,tt[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,pt,xt,ht,tt[Tt]);for(let Ae=0;Ae<ie.length;Ae++){let sn=ie[Ae];Gt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ae+1,0,0,xt,ht,sn.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ae+1,pt,xt,ht,sn.image[Tt])}}}v(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ft.__version=nt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Et(R,T,G,lt,nt,ft){let Mt=r.convert(G.format,G.colorSpace),j=r.convert(G.type),Q=E(G.internalFormat,Mt,j,G.normalized,G.colorSpace),gt=n.get(T),U=n.get(G);if(U.__renderTarget=T,!gt.__hasExternalTextures){let tt=Math.max(1,T.width>>ft),K=Math.max(1,T.height>>ft);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,ft,Q,tt,K,T.depth,0,Mt,j,null):e.texImage2D(nt,ft,Q,tt,K,0,Mt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),yt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,nt,U.__webglTexture,0,De(T)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,nt,U.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(R,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let lt=T.depthTexture,nt=lt&&lt.isDepthTexture?lt.type:null,ft=M(T.stencilBuffer,nt),Mt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(T),ft,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(T),ft,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ft,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,R)}else{let lt=T.textures;for(let nt=0;nt<lt.length;nt++){let ft=lt[nt],Mt=r.convert(ft.format,ft.colorSpace),j=r.convert(ft.type),Q=E(ft.internalFormat,Mt,j,ft.normalized,ft.colorSpace);yt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(T),Q,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(T),Q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Q,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(R,T,G){let lt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(T.depthTexture);nt.__renderTarget=T;let ft=lt?T.depthTexture.image[0]:T.depthTexture.image;(!nt.__webglTexture||ft.width!==T.width||ft.height!==T.height)&&(ft.width=T.width,ft.height=T.height,T.depthTexture.needsUpdate=!0),lt?bt(T.depthTexture,0):ut(T.depthTexture,0);let Mt=nt.__webglTexture,j=De(T),Q=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,gt=T.depthTexture.format===Vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Oi)yt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,Q,Mt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,gt,Q,Mt,0);else if(T.depthTexture.format===Vi)yt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,Q,Mt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,gt,Q,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(R){let T=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let lt=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),lt){let nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,lt.removeEventListener("dispose",nt)};lt.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=lt}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let lt=0;lt<6;lt++)Ht(T.__webglFramebuffer[lt],R,lt);else R.texture.mipmaps.length>0?Ht(T.__webglFramebuffer[0],R,0):Ht(T.__webglFramebuffer,R,0);else if(G){T.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[lt]),T.__webglDepthbuffer[lt]===void 0)T.__webglDepthbuffer[lt]=i.createRenderbuffer(),ee(T.__webglDepthbuffer[lt],R,!1);else{let nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ft)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ee(T.__webglDepthbuffer,R,!1);else{let nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(R,T,G){let lt=n.get(R);T!==void 0&&Et(lt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&de(R)}function be(R){let T=R.texture,G=n.get(R),lt=n.get(T);R.addEventListener("dispose",k),I(R);let nt=R.textures,ft=R.isWebGLCubeRenderTarget===!0,Mt=nt.length>1;if(Mt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=T.version,a.memory.textures++),ft){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let Q=0;Q<T.mipmaps.length;Q++)G.__webglFramebuffer[j][Q]=i.createFramebuffer()}else G.__webglFramebuffer[j]=i.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)G.__webglFramebuffer[j]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let j=0,Q=nt.length;j<Q;j++){let gt=n.get(nt[j]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&yt(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<nt.length;j++){let Q=nt[j];G.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let gt=r.convert(Q.format,Q.colorSpace),U=r.convert(Q.type),tt=E(Q.internalFormat,gt,U,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),K=De(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,tt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,G.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),$t(i.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)Et(G.__webglFramebuffer[j][Q],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else Et(G.__webglFramebuffer[j],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);v(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let j=0,Q=nt.length;j<Q;j++){let gt=nt[j],U=n.get(gt),tt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,U.__webglTexture),$t(tt,gt),Et(G.__webglFramebuffer,R,gt,i.COLOR_ATTACHMENT0+j,tt,0),v(gt)&&y(tt)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,lt.__webglTexture),$t(j,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)Et(G.__webglFramebuffer[Q],R,T,i.COLOR_ATTACHMENT0,j,Q);else Et(G.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,j,0);v(T)?y(j):T.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&de(R)}function B(R){let T=R.textures;for(let G=0,lt=T.length;G<lt;G++){let nt=T[G];if(v(nt)&&nt.mipmapsAutoUpdate===!0){let ft=b(R),Mt=n.get(nt).__webglTexture;e.bindTexture(ft,Mt),y(ft),e.unbindTexture()}}}let Je=[];function he(R){if(R.samples>0){if(yt(R)===!1){let T=R.textures,G=R.width,lt=R.height,nt=i.COLOR_BUFFER_BIT,ft=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(R),j=T.length>1;if(j)for(let gt=0;gt<T.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let gt=0;gt<T.length;gt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[gt]);let U=n.get(T[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,G,lt,0,0,G,lt,nt,i.NEAREST),l===!0&&(Je.length=0,Je.push(i.COLOR_ATTACHMENT0+gt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Je.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Je))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let gt=0;gt<T.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[gt]);let U=n.get(T[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function De(R){return Math.min(s.maxSamples,R.samples)}function yt(R){let T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Xe(R){let T=a.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Zt(R,T){let G=R.colorSpace,lt=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==xa&&G!==Wi&&(ge.getTransfer(G)===we?(lt!==li||nt!==Ln)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",G)),T}function jt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=it,this.getTextureUnits=et,this.setTextureUnits=St,this.setTexture2D=ut,this.setTexture2DArray=Pt,this.setTexture3D=Wt,this.setTextureCube=bt,this.rebindTextures=fe,this.setupRenderTarget=be,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=yt,this.dispose=q}function L1(i,t){function e(n,s=Wi){let r,a=ge.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ou)return i.BYTE;if(n===lu)return i.SHORT;if(n===Yr)return i.UNSIGNED_SHORT;if(n===Yl)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===oi)return i.HALF_FLOAT;if(n===uu)return i.ALPHA;if(n===du)return i.RGB;if(n===li)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===Kl)return i.RED;if(n===$l)return i.RED_INTEGER;if(n===ms)return i.RG;if(n===jl)return i.RG_INTEGER;if(n===Ql)return i.RGBA_INTEGER;if(n===so||n===ro||n===ao||n===oo)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===so)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===so)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sc||n===rc||n===ac||n===oc||n===lc||n===lo||n===cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sc||n===rc)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ac)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oc)return r.COMPRESSED_R11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===lo)return r.COMPRESSED_RG11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===_c||n===yc||n===Mc||n===vc||n===Sc||n===bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===Tc||n===wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ac||n===Rc||n===co||n===Cc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ac)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var D1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N1=`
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

}`,Iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ua(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mi({vertexShader:D1,fragmentShader:N1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new zt(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lu=class extends fi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new Iu,g={},_=e.getContextAttributes(),v=null,y=null,b=[],E=[],M=new rt,S=null,I=null,C=new hn;C.viewport=new He;let N=new hn;N.viewport=new He;let k=[C,N],H=new Vl,D=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ut=b[$];return ut===void 0&&(ut=new Nr,b[$]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function($){let ut=b[$];return ut===void 0&&(ut=new Nr,b[$]=ut),ut.getGripSpace()},this.getHand=function($){let ut=b[$];return ut===void 0&&(ut=new Nr,b[$]=ut),ut.getHandSpace()};function Z($){let ut=E.indexOf($.inputSource);if(ut===-1)return;let Pt=b[ut];Pt!==void 0&&(Pt.update($.inputSource,$.frame,c||a),Pt.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ot);for(let $=0;$<b.length;$++){let ut=E[$];ut!==null&&(E[$]=null,b[$].disconnect(ut))}D=null,q=null,p.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(v),f=null,d=null,u=null,s=null,y=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(M.width,M.height,!1),I!==null){let $=I.camera;$.fov=I.fov,$.zoom=I.zoom,$.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ot),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Wt=null,bt=null;_.depth&&(bt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=_.stencil?Vi:Oi,Wt=_.stencil?Zs:ai);let Xt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Xt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new On(d.textureWidth,d.textureHeight,{format:li,type:Ln,depthTexture:new Hi(d.textureWidth,d.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Pt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new On(f.framebufferWidth,f.framebufferHeight,{format:li,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ot($){for(let ut=0;ut<$.removed.length;ut++){let Pt=$.removed[ut],Wt=E.indexOf(Pt);Wt>=0&&(E[Wt]=null,b[Wt].disconnect(Pt))}for(let ut=0;ut<$.added.length;ut++){let Pt=$.added[ut],Wt=E.indexOf(Pt);if(Wt===-1){for(let Xt=0;Xt<b.length;Xt++)if(Xt>=E.length){E.push(Pt),Wt=Xt;break}else if(E[Xt]===null){E[Xt]=Pt,Wt=Xt;break}if(Wt===-1)break}let bt=b[Wt];bt&&bt.connect(Pt)}}function J($,ut){ut===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ut.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ut=$.near,Pt=$.far;p.texture!==null&&(p.depthNear>0&&(ut=p.depthNear),p.depthFar>0&&(Pt=p.depthFar)),H.near=N.near=C.near=ut,H.far=N.far=C.far=Pt,(D!==H.near||q!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,q=H.far),H.layers.mask=$.layers.mask|6,C.layers.mask=H.layers.mask&-5,N.layers.mask=H.layers.mask&-3;let Wt=$.parent,bt=H.cameras;J(H,Wt);for(let Xt=0;Xt<bt.length;Xt++)J(bt[Xt],Wt);H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&$.isPerspectiveCamera&&(I={camera:$,fov:$.fov,zoom:$.zoom}),it($,H,Wt)};function it($,ut,Pt){Pt===null?$.matrix.copy(ut.matrixWorld):($.matrix.copy(Pt.matrixWorld),$.matrix.invert(),$.matrix.multiply(ut.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ut.projectionMatrix),$.projectionMatrixInverse.copy(ut.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=va*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function($){return g[$]};let et=null;function St($,ut){if(h=ut.getViewerPose(c||a),m=ut,h!==null){let Pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Wt=!1;Pt.length!==H.cameras.length&&(H.cameras.length=0,Wt=!0);for(let qt=0;qt<Pt.length;qt++){let $t=Pt[qt],ue=null;if(f!==null)ue=f.getViewport($t);else{let mt=u.getViewSubImage(d,$t);ue=mt.viewport,qt===0&&(t.setRenderTargetTextures(y,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(y))}let st=k[qt];st===void 0&&(st=new hn,st.layers.enable(qt),st.viewport=new He,k[qt]=st),st.matrix.fromArray($t.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray($t.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ue.x,ue.y,ue.width,ue.height),qt===0&&(H.matrix.copy(st.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Wt===!0&&H.cameras.push(st)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let qt=u.getDepthInformation(Pt[0]);qt&&qt.isValid&&qt.texture&&p.init(qt,s.renderState)}if(bt&&bt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let qt=0;qt<Pt.length;qt++){let $t=Pt[qt].camera;if($t){let ue=g[$t];ue||(ue=new Ua,g[$t]=ue);let st=u.getCameraImage($t);ue.sourceTexture=st}}}}for(let Pt=0;Pt<b.length;Pt++){let Wt=E[Pt],bt=b[Pt];Wt!==null&&bt!==void 0&&bt.update(Wt,ut,c||a)}et&&et($,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),m=null}let Ft=new Mp;Ft.setAnimationLoop(St),this.setAnimationLoop=function($){et=$},this.dispose=function(){}}},U1=new Me,Pp=new Qt;Pp.set(-1,0,0,0,1,0,0,0,1);function F1(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,yu(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,v,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,_,v):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===wn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===wn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),v=_.envMap,y=_.envMapRotation;v&&(p.envMap.value=v,p.envMapRotation.value.setFromMatrix4(U1.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Pp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,v){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=v*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===wn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function O1(i,t,e,n){let s={},r={};function a(_,v){let y=v.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,v){let y=s[_.id];y===void 0&&(m(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",p));let b=v.program;n.updateUBOMapping(_,b);let E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let v=i.createBuffer(),y=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(_){let v=s[_.id],y=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,M=y.length;E<M;E++){let S=y[E];if(Array.isArray(S))for(let I=0,C=S.length;I<C;I++)h(S[I],E,I,b);else h(S,E,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,v,y,b){if(d(_,v,y,b)===!0){let E=_.__offset,M=_.value;if(Array.isArray(M)){let S=0;for(let I=0;I<M.length;I++){let C=M[I],N=x(C,!0);u(C,_.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function u(_,v,y){typeof _=="number"||typeof _=="boolean"?v[y]=_:_.isMatrix3?(v[y]=_.elements[0],v[y+1]=_.elements[1],v[y+2]=_.elements[2],v[y+3]=0,v[y+4]=_.elements[3],v[y+5]=_.elements[4],v[y+6]=_.elements[5],v[y+7]=0,v[y+8]=_.elements[6],v[y+9]=_.elements[7],v[y+10]=_.elements[8],v[y+11]=0):ArrayBuffer.isView(_)?v.set(_.subarray(0,v.length-y),y):_.toArray(v,y)}function d(_,v,y,b){let E=_.value,M=v+"_"+y;if(Array.isArray(E)){b[M]===void 0&&(b[M]=[]);let S=b[M],I=!1;for(let C=0;C<E.length;C++)f(E[C],S,C)===!0&&(I=!0);return I}return f(E,b,M)}function f(_,v,y){if(v[y]===void 0)return typeof _=="number"||typeof _=="boolean"?v[y]=_:ArrayBuffer.isView(_)?v[y]=_.slice():v[y]=_.clone(),!0;{let b=v[y];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return v[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function m(_){let v=_.uniforms,y=0,b=16;for(let M=0,S=v.length;M<S;M++){let I=Array.isArray(v[M])?v[M]:[v[M]];for(let C=0,N=I.length;C<N;C++){let k=I[C],H=Array.isArray(k.value)?k.value:[k.value],D=Array.isArray(v[M])||Array.isArray(k.value),q=y;for(let X=0,ot=H.length;X<ot;X++){let J=H[X],it=x(J,D),et=y%b,St=et%it.boundary,Ft=et+St;y+=St,Ft!==0&&b-Ft<it.storage&&(y+=b-Ft),X===0&&(q=y),y+=it.storage}let Z=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Z((y-q)/Float32Array.BYTES_PER_ELEMENT),k.__offset=q}}let E=y%b;return E>0&&(y+=b-E),_.__size=y,_.__cache={},this}function x(_,v){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",_),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){let v=_.target;v.removeEventListener("dispose",p),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var B1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function k1(){return xi===null&&(xi=new Pa(B1,16,16,ms,oi),xi.name="DFG_LUT",xi.minFilter=Sn,xi.magFilter=Sn,xi.wrapS=di,xi.wrapT=di,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var Uc=class{constructor(t={}){let{canvas:e=Of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ln}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=f,p=new Set([Ql,jl,$l]),g=new Set([Ln,ai,Yr,Zs,Zl,Jl]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,E=null,M=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,k=null,H=null,D=null,q=null;this._outputColorSpace=ze;let Z=0,X=0,ot=null,J=-1,it=null,et=new He,St=new He,Ft=null,$=new Ot(0),ut=0,Pt=e.width,Wt=e.height,bt=1,Xt=null,Le=null,qt=new He(0,0,Pt,Wt),$t=new He(0,0,Pt,Wt),ue=!1,st=new cs,mt=new El,dt=!1,Ct=!1,Et=new Me,ee=new F,Ht=new He,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function be(){return ot===null?bt:1}let B=n;function Je(w,O){return e.getContext(w,O)}let he,De,yt,Xe,Zt,jt,R,T,G,lt,nt,ft,Mt,j,Q,gt,U,tt,K,xt,ht,pt,Gt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),B===null){let O="webgl2";if(B=Je(O,w),B===null)throw Je(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(w){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Kt("WebGLRenderer: "+w.message),w}function se(){he=new K_(B),he.init(),ht=new L1(B,he),De=new k_(B,he,t,ht),yt=new P1(B,he),De.reversedDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),H=B.createFramebuffer(),D=B.createFramebuffer(),q=B.createFramebuffer(),Xe=new Q_(B),Zt=new g1,jt=new I1(B,he,yt,Zt,De,ht,Xe),R=new J_(C),T=new eg(B),pt=new O_(B,T),G=new $_(B,T,Xe,pt),lt=new ey(B,G,T,pt,Xe),tt=new ty(B,De,jt),Q=new z_(Zt),nt=new m1(C,R,he,De,pt,Q),ft=new F1(C,Zt),Mt=new _1,j=new E1(he),U=new F_(C,R,yt,lt,m,l),gt=new C1(C,lt,De),Gt=new O1(B,Xe,De,yt),K=new B_(B,he,Xe),xt=new j_(B,he,Xe),Xe.programs=nt.programs,C.capabilities=De,C.extensions=he,C.properties=Zt,C.renderLists=Mt,C.shadowMap=gt,C.state=yt,C.info=Xe}x!==Ln&&(I=new iy(x,e.width,e.height,o,s,r));let ct=new Lu(C,B);this.xr=ct,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=he.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=he.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(w){w!==void 0&&(bt=w,this.setSize(Pt,Wt,!1))},this.getSize=function(w){return w.set(Pt,Wt)},this.setSize=function(w,O,Y=!0){if(ct.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=w,Wt=O,e.width=Math.floor(w*bt),e.height=Math.floor(O*bt),Y===!0&&(e.style.width=w+"px",e.style.height=O+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(Pt*bt,Wt*bt).floor()},this.setDrawingBufferSize=function(w,O,Y){Pt=w,Wt=O,bt=Y,e.width=Math.floor(w*Y),e.height=Math.floor(O*Y),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(x===Ln){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(et)},this.getViewport=function(w){return w.copy(qt)},this.setViewport=function(w,O,Y,z){w.isVector4?qt.set(w.x,w.y,w.z,w.w):qt.set(w,O,Y,z),yt.viewport(et.copy(qt).multiplyScalar(be()).round())},this.getScissor=function(w){return w.copy($t)},this.setScissor=function(w,O,Y,z){w.isVector4?$t.set(w.x,w.y,w.z,w.w):$t.set(w,O,Y,z),yt.scissor(St.copy($t).multiplyScalar(be()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(w){yt.setScissorTest(ue=w)},this.setOpaqueSort=function(w){Xt=w},this.setTransparentSort=function(w){Le=w},this.getClearColor=function(w){return w.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,Y=!0){let z=0;if(w){let V=!1;if(ot!==null){let vt=ot.texture.format;V=p.has(vt)}if(V){let vt=ot.texture.type,Lt=g.has(vt),_t=U.getClearColor(),At=U.getClearAlpha(),kt=_t.r,te=_t.g,pe=_t.b;Lt?(_[0]=kt,_[1]=te,_[2]=pe,_[3]=At,B.clearBufferuiv(B.COLOR,0,_)):(v[0]=kt,v[1]=te,v[2]=pe,v[3]=At,B.clearBufferiv(B.COLOR,0,v))}else z|=B.COLOR_BUFFER_BIT}O&&(z|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&B.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),k=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),U.dispose(),Mt.dispose(),j.dispose(),jt.dispose(),Zt.dispose(),R.dispose(),lt.dispose(),G.dispose(),pt.dispose(),Gt.dispose(),nt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",dd),ct.removeEventListener("sessionend",fd),Ps.stop()};function Yt(w){w.preventDefault(),Ma("WebGLRenderer: Context Lost."),N=!0}function ie(){Ma("WebGLRenderer: Context Restored."),N=!1;let w=Xe.autoReset,O=gt.enabled,Y=gt.autoUpdate,z=gt.needsUpdate,V=gt.type;se(),Xe.autoReset=w,gt.enabled=O,gt.autoUpdate=Y,gt.needsUpdate=z,gt.type=V}function Tt(w){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ae(w){let O=w.target;O.removeEventListener("dispose",Ae),sn(O)}function sn(w){ns(w),Zt.remove(w)}function ns(w){let O=Zt.get(w).programs;O!==void 0&&(O.forEach(function(Y){nt.releaseProgram(Y)}),w.isShaderMaterial&&nt.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,Y,z,V,vt){O===null&&(O=de);let Lt=V.isMesh&&V.matrixWorld.determinantAffine()<0,_t=V0(w,O,Y,z,V);yt.setMaterial(z,Lt);let At=Y.index,kt=1;if(z.wireframe===!0){if(At=G.getWireframeAttribute(Y),At===void 0)return;kt=2}let te=Y.drawRange,pe=Y.attributes.position,Nt=te.start*kt,me=(te.start+te.count)*kt;vt!==null&&(Nt=Math.max(Nt,vt.start*kt),me=Math.min(me,(vt.start+vt.count)*kt)),At!==null?(Nt=Math.max(Nt,0),me=Math.min(me,At.count)):pe!=null&&(Nt=Math.max(Nt,0),me=Math.min(me,pe.count));let Ke=me-Nt;if(Ke<0||Ke===1/0)return;pt.setup(V,z,_t,Y,At);let Oe,Ne=K;if(At!==null&&(Oe=T.get(At),Ne=xt,Ne.setIndex(Oe)),V.isMesh)z.wireframe===!0?(yt.setLineWidth(z.wireframeLinewidth*be()),Ne.setMode(B.LINES)):Ne.setMode(B.TRIANGLES);else if(V.isLine){let pn=z.linewidth;pn===void 0&&(pn=1),yt.setLineWidth(pn*be()),V.isLineSegments?Ne.setMode(B.LINES):V.isLineLoop?Ne.setMode(B.LINE_LOOP):Ne.setMode(B.LINE_STRIP)}else V.isPoints?Ne.setMode(B.POINTS):V.isSprite&&Ne.setMode(B.TRIANGLES);if(V.isBatchedMesh)if(he.get("WEBGL_multi_draw"))Ne.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let pn=V._multiDrawStarts,Ut=V._multiDrawCounts,Mn=V._multiDrawCount,Te=At?T.get(At).bytesPerElement:1,Is=Zt.get(z).currentProgram.getUniforms();for(let mn=0;mn<Mn;mn++)Is.setValue(B,"_gl_DrawID",mn),Ne.render(pn[mn]/Te,Ut[mn])}else if(V.isInstancedMesh)Ne.renderInstances(Nt,Ke,V.count);else if(Y.isInstancedBufferGeometry){let pn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ut=Math.min(Y.instanceCount,pn);Ne.renderInstances(Nt,Ke,Ut)}else Ne.render(Nt,Ke)};function ud(w,O,Y,z){k!==null&&w.isNodeMaterial&&k.setObject(z,w),dt===!0&&Q.setState(w,Y,!1),w.transparent===!0&&w.side===An&&w.forceSinglePass===!1?(w.side=wn,w.needsUpdate=!0,ia(w,O,z),w.side=ps,w.needsUpdate=!0,ia(w,O,z),w.side=An):ia(w,O,z)}this.compile=function(w,O,Y=null){Y===null&&(Y=w),k!==null&&k.renderStart(w,O,Y),E=j.get(Y),E.init(O),S.push(E),Y.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),w!==Y&&w.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),k!==null&&k.updateLights(E.state.lightsArray),Ct=this.localClippingEnabled,dt=Q.init(this.clippingPlanes,Ct),dt===!0&&Q.setGlobalState(this.clippingPlanes,O),k!==null&&gt.render(E.state.shadowsArray,Y,O);let z=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let vt=V.material;if(vt)if(Array.isArray(vt))for(let Lt=0;Lt<vt.length;Lt++){let _t=vt[Lt];ud(_t,Y,O,V),z.add(_t)}else ud(vt,Y,O,V),z.add(vt)}),E=S.pop(),k!==null&&k.renderEnd(),z},this.compileAsync=function(w,O,Y=null){let z=this.compile(w,O,Y);return new Promise(V=>{function vt(){if(z.forEach(function(Lt){let At=Zt.get(Lt).currentProgram;(At===void 0||At.isReady())&&z.delete(Lt)}),z.size===0){V(w);return}setTimeout(vt,10)}he.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let ah=null;function H0(w){ah&&ah(w)}function dd(){Ps.stop()}function fd(){Ps.start()}let Ps=new Mp;Ps.setAnimationLoop(H0),typeof self<"u"&&Ps.setContext(self),this.setAnimationLoop=function(w){ah=w,ct.setAnimationLoop(w),w===null?Ps.stop():Ps.start()},ct.addEventListener("sessionstart",dd),ct.addEventListener("sessionend",fd),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(w,O);let Y=ct.enabled===!0&&ct.isPresenting===!0,z=I!==null&&(ot===null||Y)&&I.begin(C,ot);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(O),O=ct.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,O,ot),E=j.get(w,S.length),E.init(O),E.state.textureUnits=jt.getTextureUnits(),S.push(E),Et.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?mt.setFromArrayCamera(O):st.setFromProjectionMatrix(Et,qn,O.reversedDepth),Ct=this.localClippingEnabled,dt=Q.init(this.clippingPlanes,Ct),b=Mt.get(w,M.length),b.init(),M.push(b),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Lt=C.xr.getDepthSensingMesh();Lt!==null&&oh(Lt,O,-1/0,C.sortObjects)}oh(w,O,0,C.sortObjects),b.finish(),k!==null&&k.updateLights(E.state.lightsArray),C.sortObjects===!0&&b.sort(Xt,Le),fe=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,fe&&U.addToRenderList(b,w),this.info.autoReset===!0&&this.info.reset(),dt===!0&&Q.beginShadows();let V=E.state.shadowsArray;if(gt.render(V,w,O),dt===!0&&Q.endShadows(),(z&&I.hasRenderPass())===!1){let Lt=b.opaque,_t=b.transmissive;if(E.setupLights(),O.isArrayCamera){let At=O.cameras;if(_t.length>0)for(let kt=0,te=At.length;kt<te;kt++){let pe=At[kt];md(Lt,_t,w,pe)}fe&&U.render(w);for(let kt=0,te=At.length;kt<te;kt++){let pe=At[kt];pd(b,w,pe,pe.viewport)}}else _t.length>0&&md(Lt,_t,w,O),fe&&U.render(w),pd(b,w,O)}ot!==null&&X===0&&(jt.updateMultisampleRenderTarget(ot),jt.updateRenderTargetMipmap(ot)),z&&I.end(C),w.isScene===!0&&w.onAfterRender(C,w,O),pt.resetDefaultState(),J=-1,it=null,S.pop(),S.length>0?(E=S[S.length-1],jt.setTextureUnits(E.state.textureUnits),dt===!0&&Q.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,M.pop(),M.length>0?b=M[M.length-1]:b=null,k!==null&&k.renderEnd()};function oh(w,O,Y,z){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Lt=O.isArrayCamera?mt:st;if(!w.frustumCulled||w.intersectsFrustum(Lt)){z&&Ht.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Et);let _t=lt.update(w),At=w.material;At.visible&&b.push(w,_t,At,Y,Ht.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Lt=O.isArrayCamera?mt:st;if(!w.frustumCulled||w.intersectsFrustum(Lt)){let _t=lt.update(w),At=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ht.copy(w.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ht.copy(_t.boundingSphere.center)),Ht.applyMatrix4(w.matrixWorld).applyMatrix4(Et)),Array.isArray(At)){let kt=_t.groups;for(let te=0,pe=kt.length;te<pe;te++){let Nt=kt[te],me=At[Nt.materialIndex];me&&me.visible&&b.push(w,_t,me,Y,Ht.z,Nt,O)}}else At.visible&&b.push(w,_t,At,Y,Ht.z,null,O)}}}let vt=w.children;for(let Lt=0,_t=vt.length;Lt<_t;Lt++)oh(vt[Lt],O,Y,z)}function pd(w,O,Y,z){let{opaque:V,transmissive:vt,transparent:Lt}=w;E.setupLightsView(Y),dt===!0&&Q.setGlobalState(C.clippingPlanes,Y),z&&yt.viewport(et.copy(z)),V.length>0&&Do(V,O,Y),vt.length>0&&Do(vt,O,Y),Lt.length>0&&Do(Lt,O,Y),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function md(w,O,Y,z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let Nt=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new On(1,1,{generateMipmaps:!0,type:Nt?oi:Ln,minFilter:Gi,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let vt=E.state.transmissionRenderTarget[z.id],Lt=z.viewport||et;vt.setSize(Lt.z*C.transmissionResolutionScale,Lt.w*C.transmissionResolutionScale);let _t=C.getRenderTarget(),At=C.getActiveCubeFace(),kt=C.getActiveMipmapLevel();C.setRenderTarget(vt),C.getClearColor($),ut=C.getClearAlpha(),ut<1&&C.setClearColor(16777215,.5),C.clear(),fe&&U.render(Y);let te=C.toneMapping;C.toneMapping=gi;let pe=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),dt===!0&&Q.setGlobalState(C.clippingPlanes,z),Do(w,Y,z),jt.updateMultisampleRenderTarget(vt),jt.updateRenderTargetMipmap(vt),he.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let me=0,Ke=O.length;me<Ke;me++){let Oe=O[me],{object:Ne,geometry:pn,material:Ut,group:Mn}=Oe;if(Ut.side===An&&Ne.layers.test(z.layers)){let Te=Ut.side;Ut.side=wn,Ut.needsUpdate=!0,gd(Ne,Y,z,pn,Ut,Mn),Ut.side=Te,Ut.needsUpdate=!0,Nt=!0}}Nt===!0&&(jt.updateMultisampleRenderTarget(vt),jt.updateRenderTargetMipmap(vt))}C.setRenderTarget(_t,At,kt),C.setClearColor($,ut),pe!==void 0&&(z.viewport=pe),C.toneMapping=te}function Do(w,O,Y){let z=O.isScene===!0?O.overrideMaterial:null;for(let V=0,vt=w.length;V<vt;V++){let Lt=w[V],{object:_t,geometry:At,group:kt}=Lt,te=Lt.material;te.allowOverride===!0&&z!==null&&(te=z),_t.layers.test(Y.layers)&&gd(_t,O,Y,At,te,kt)}}function gd(w,O,Y,z,V,vt){k!==null&&V.isNodeMaterial&&k.setObject(w,V),w.onBeforeRender(C,O,Y,z,V,vt),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(C,O,Y,z,w,vt),V.transparent===!0&&V.side===An&&V.forceSinglePass===!1?(V.side=wn,V.needsUpdate=!0,C.renderBufferDirect(Y,O,z,V,w,vt),V.side=ps,V.needsUpdate=!0,C.renderBufferDirect(Y,O,z,V,w,vt),V.side=An):C.renderBufferDirect(Y,O,z,V,w,vt),w.onAfterRender(C,O,Y,z,V,vt)}function xd(w){let O=0;for(let Y of w)Y.texture!==null&&O++;return O}function ia(w,O,Y){O.isScene!==!0&&(O=de);let z=Zt.get(w),V=E.state.lights,vt=E.state.shadowsArray,Lt=V.state.version,_t=nt.getParameters(w,V.state,vt,O,Y,E.state.lightProbeGridArray),At=nt.getProgramCacheKey(_t),kt=z.programs;z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,z.fog=O.fog;let te=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;z.envMap=R.get(w.envMap||z.environment,te),z.envMapRotation=z.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,kt===void 0&&(w.addEventListener("dispose",Ae),kt=new Map,z.programs=kt,z.programVariants=new Map);let pe=kt.get(At);if(pe!==void 0){if(z.currentProgram===pe&&z.lightsStateVersion===Lt)return yd(w,_t),pe}else _t.uniforms=nt.getUniforms(w),k!==null&&w.isNodeMaterial&&k.build(w,Y,_t),w.onBeforeCompile(_t,C),pe=nt.acquireProgram(_t,At),kt.set(At,pe),z.uniforms=_t.uniforms;let Nt=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Nt.clippingPlanes=Q.uniform),yd(w,_t),z.needsLights=X0(w),z.lightsStateVersion=Lt,z.needsLights&&(Nt.ambientLightColor.value=V.state.ambient,Nt.lightProbe.value=V.state.probe,Nt.sunLights.value=V.state.sun,Nt.sunLightShadows.value=V.state.sunShadow,Nt.directionalLights.value=V.state.directional,Nt.directionalLightShadows.value=V.state.directionalShadow,Nt.spotLights.value=V.state.spot,Nt.spotLightShadows.value=V.state.spotShadow,Nt.rectAreaLights.value=V.state.rectArea,Nt.ltc_1.value=V.state.rectAreaLTC1,Nt.ltc_2.value=V.state.rectAreaLTC2,Nt.pointLights.value=V.state.point,Nt.pointLightShadows.value=V.state.pointShadow,Nt.hemisphereLights.value=V.state.hemi,Nt.sunShadowMatrix.value=V.state.sunShadowMatrix,Nt.sunShadowCascade.value=V.state.sunShadowCascade,Nt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Nt.spotLightMatrix.value=V.state.spotLightMatrix,Nt.spotLightMap.value=V.state.spotLightMap,Nt.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=xd(E.state.lightProbeGridArray),z.currentProgram=pe,z.uniformsList=null,pe}function G0(w,O,Y,z,V){let vt=Zt.get(w),Lt=vt.currentProgram.id+","+z+","+V,_t=vt.programVariants.get(Lt);return _t===void 0?(_t=ia(w,O,Y),vt.programVariants.set(Lt,_t)):(vt.currentProgram=_t,vt.uniformsList=null,vt.outputColorSpace=z,vt.toneMapping=V),_t}function _d(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Zr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function yd(w,O){let Y=Zt.get(w);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function V0(w,O,Y,z,V){O.isScene!==!0&&(O=de),jt.resetTextureUnits();let vt=O.fog,Lt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?O.environment:null,_t=ot===null?C.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:ge.workingColorSpace,At=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,kt=R.get(z.envMap||Lt,At),te=z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pe=!!Y.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Nt=!!Y.morphAttributes.position,me=!!Y.morphAttributes.normal,Ke=!!Y.morphAttributes.color,Oe=gi;z.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Oe=C.toneMapping);let Ne=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,pn=Ne!==void 0?Ne.length:0,Ut=Zt.get(z),Mn=E.state.lights;if(dt===!0&&(Ct===!0||w!==it)){let Ve=w===it&&z.id===J;Q.setState(z,w,Ve)}let Te=!1,Is=!1;z.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==Mn.state.version||V.isBatchedMesh&&Ut.batching===!1||!V.isBatchedMesh&&Ut.batching===!0||V.isBatchedMesh&&Ut.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ut.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ut.instancing===!1||!V.isInstancedMesh&&Ut.instancing===!0||V.isSkinnedMesh&&Ut.skinning===!1||!V.isSkinnedMesh&&Ut.skinning===!0||V.isInstancedMesh&&Ut.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ut.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ut.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ut.instancingMorph===!1&&V.morphTexture!==null||Ut.envMap!==kt||z.fog===!0&&Ut.fog!==vt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==Q.numPlanes||Ut.numIntersection!==Q.numIntersection)||Ut.vertexAlphas!==te||Ut.vertexTangents!==pe||Ut.morphTargets!==Nt||Ut.morphNormals!==me||Ut.morphColors!==Ke||Ut.morphTargetsCount!==pn||Ut.numLightProbeGrids!==xd(E.state.lightProbeGridArray)?Te=!0:(Ut.outputColorSpace!==_t||Ut.toneMapping!==Oe)&&(Is=!0):(Te=!0,Ut.__version=z.version);let mn=Ut.currentProgram;(Te===!0||Is===!0)&&(mn=Is===!0?G0(z,O,V,_t,Oe):ia(z,O,V),k&&z.isNodeMaterial&&k.onUpdateProgram(z,mn,Ut));let No=!1,is=!1,Ls=!1,ye=mn.getUniforms(),cn=Ut.uniforms;if(yt.useProgram(mn.program)&&(No=!0,is=!0,Ls=!0),z.id!==J&&(J=z.id,is=!0),No||it!==w){yt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ye.setValue(B,"projectionMatrix",w.projectionMatrix),ye.setValue(B,"viewMatrix",w.matrixWorldInverse);let rn=ye.map.cameraPosition;rn!==void 0&&rn.setValue(B,ee.setFromMatrixPosition(w.matrixWorld)),De.logarithmicDepthBuffer&&ye.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ye.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),it!==w&&(it=w,is=!0,Ls=!0)}if(Ut.needsLights&&(Mn.state.sunShadowMap.length>0&&ye.setValue(B,"sunShadowMap",Mn.state.sunShadowMap,jt),Mn.state.directionalShadowMap.length>0&&ye.setValue(B,"directionalShadowMap",Mn.state.directionalShadowMap,jt),Mn.state.spotShadowMap.length>0&&ye.setValue(B,"spotShadowMap",Mn.state.spotShadowMap,jt),Mn.state.pointShadowMap.length>0&&ye.setValue(B,"pointShadowMap",Mn.state.pointShadowMap,jt)),V.isSkinnedMesh){ye.setOptional(B,V,"bindMatrix"),ye.setOptional(B,V,"bindMatrixInverse");let Ve=V.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),ye.setValue(B,"boneTexture",Ve.boneTexture,jt))}V.isBatchedMesh&&(ye.setOptional(B,V,"batchingTexture"),ye.setValue(B,"batchingTexture",V._matricesTexture,jt),ye.setOptional(B,V,"batchingIdTexture"),ye.setValue(B,"batchingIdTexture",V._indirectTexture,jt),ye.setOptional(B,V,"batchingColorTexture"),V._colorsTexture!==null&&ye.setValue(B,"batchingColorTexture",V._colorsTexture,jt));let ei=Y.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&tt.update(V,Y,mn),(is||Ut.receiveShadow!==V.receiveShadow)&&(Ut.receiveShadow=V.receiveShadow,ye.setValue(B,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&O.environment!==null&&(cn.envMapIntensity.value=O.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=k1()),is){if(ye.setValue(B,"toneMappingExposure",C.toneMappingExposure),Ut.needsLights&&W0(cn,Ls),vt&&z.fog===!0&&ft.refreshFogUniforms(cn,vt),ft.refreshMaterialUniforms(cn,z,bt,Wt,E.state.transmissionRenderTarget[w.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Ve=y,rn=0;for(let Ci of E.state.lightProbeGridArray)Ci.texture!==null&&(Ve.textures[rn]=Ci.texture,Ve.min[rn]=Ci.boundingBox.min,Ve.max[rn]=Ci.boundingBox.max,Ve.resolution[rn]=Ci.resolution,rn++);for(let Ci in Ve)Ve[Ci].length=rn;cn.probesSH.value=Ve.textures,cn.probesMin.value=Ve.min,cn.probesMax.value=Ve.max,cn.probesResolution.value=Ve.resolution}Zr.upload(B,_d(Ut),cn,jt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Zr.upload(B,_d(Ut),cn,jt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ye.setValue(B,"center",V.center),ye.setValue(B,"modelViewMatrix",V.modelViewMatrix),ye.setValue(B,"normalMatrix",V.normalMatrix),ye.setValue(B,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let Ve=z.uniformsGroups;for(let rn=0,Ci=Ve.length;rn<Ci;rn++){let vd=Ve[rn];Gt.update(vd,mn),Gt.bind(vd,mn)}}return mn}function W0(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function X0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(w,O,Y){let z=Zt.get(w);z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Zt.get(w.texture).__webglTexture=O,Zt.get(w.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:Y,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let Y=Zt.get(w);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,Y=0){ot=w,Z=O,X=Y;let z=null,V=!1,vt=!1;if(w){let _t=Zt.get(w);if(_t.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(B.FRAMEBUFFER,_t.__webglFramebuffer),et.copy(w.viewport),St.copy(w.scissor),Ft=w.scissorTest,yt.viewport(et),yt.scissor(St),yt.setScissorTest(Ft),J=-1;return}else if(_t.__webglFramebuffer===void 0)jt.setupRenderTarget(w);else if(_t.__hasExternalTextures)jt.rebindTextures(w,Zt.get(w.texture).__webglTexture,Zt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let te=w.depthTexture;if(_t.__boundDepthTexture!==te){if(te!==null&&Zt.has(te)&&(w.width!==te.image.width||w.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(w)}}let At=w.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(vt=!0);let kt=Zt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(kt[O])?z=kt[O][Y]:z=kt[O],V=!0):w.samples>0&&jt.useMultisampledRTT(w)===!1?z=Zt.get(w).__webglMultisampledFramebuffer:Array.isArray(kt)?z=kt[Y]:z=kt,et.copy(w.viewport),St.copy(w.scissor),Ft=w.scissorTest}else et.copy(qt).multiplyScalar(bt).floor(),St.copy($t).multiplyScalar(bt).floor(),Ft=ue;if(Y!==0&&(z=H),yt.bindFramebuffer(B.FRAMEBUFFER,z)&&yt.drawBuffers(w,z),yt.viewport(et),yt.scissor(St),yt.setScissorTest(Ft),V){let _t=Zt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,_t.__webglTexture,Y)}else if(vt){let _t=O;for(let At=0;At<w.textures.length;At++){let kt=Zt.get(w.textures[At]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+At,kt.__webglTexture,Y,_t)}}else if(w!==null&&Y!==0){let _t=Zt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_t.__webglTexture,Y)}J=-1};function Md(w){let O=Zt.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=De.textureFormatReadable(w.format),O.__typeReadable=De.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,Y,z,V,vt,Lt,_t=0){if(!(w&&w.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Zt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt],Array.isArray(At)&&(At=At[0])),At){yt.bindFramebuffer(B.FRAMEBUFFER,At);try{let kt=w.textures[_t],te=kt.format,pe=kt.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_t);let Nt=Md(kt);if(Nt.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-z&&Y>=0&&Y<=w.height-V&&B.readPixels(O,Y,z,V,ht.convert(te),ht.convert(pe),vt)}finally{let kt=ot!==null?Zt.get(ot).__webglFramebuffer:null;yt.bindFramebuffer(B.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(w,O,Y,z,V,vt,Lt,_t=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Zt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt],Array.isArray(At)&&(At=At[0])),At)if(O>=0&&O<=w.width-z&&Y>=0&&Y<=w.height-V){yt.bindFramebuffer(B.FRAMEBUFFER,At);let kt=w.textures[_t],te=kt.format,pe=kt.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_t);let Nt=Md(kt);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,me),B.bufferData(B.PIXEL_PACK_BUFFER,vt.byteLength,B.STREAM_READ),B.readPixels(O,Y,z,V,ht.convert(te),ht.convert(pe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ke=ot!==null?Zt.get(ot).__webglFramebuffer:null;yt.bindFramebuffer(B.FRAMEBUFFER,Ke);let Oe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await kf(B,Oe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,me),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,vt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(me),B.deleteSync(Oe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,Y=0){let z=Math.pow(2,-Y),V=Math.floor(w.image.width*z),vt=Math.floor(w.image.height*z),Lt=O!==null?O.x:0,_t=O!==null?O.y:0;jt.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,Lt,_t,V,vt),yt.unbindTexture()},this.copyTextureToTexture=function(w,O,Y=null,z=null,V=0,vt=0){let Lt,_t,At,kt,te,pe,Nt,me,Ke,Oe=w.isCompressedTexture?w.mipmaps[vt]:w.image;if(Y!==null)Lt=Y.max.x-Y.min.x,_t=Y.max.y-Y.min.y,At=Y.isBox3?Y.max.z-Y.min.z:1,kt=Y.min.x,te=Y.min.y,pe=Y.isBox3?Y.min.z:0;else{let ye=Math.pow(2,-V);Lt=Math.floor(Oe.width*ye),_t=Math.floor(Oe.height*ye),w.isDataArrayTexture?At=Oe.depth:w.isData3DTexture?At=Math.floor(Oe.depth*ye):At=1,kt=0,te=0,pe=0}z!==null?(Nt=z.x,me=z.y,Ke=z.z):(Nt=0,me=0,Ke=0);let Ne=ht.convert(O.format),pn=ht.convert(O.type),Ut;O.isData3DTexture?(jt.setTexture3D(O,0),Ut=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(jt.setTexture2DArray(O,0),Ut=B.TEXTURE_2D_ARRAY):(jt.setTexture2D(O,0),Ut=B.TEXTURE_2D),yt.activeTexture(B.TEXTURE0),yt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),yt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),yt.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let Mn=yt.getParameter(B.UNPACK_ROW_LENGTH),Te=yt.getParameter(B.UNPACK_IMAGE_HEIGHT),Is=yt.getParameter(B.UNPACK_SKIP_PIXELS),mn=yt.getParameter(B.UNPACK_SKIP_ROWS),No=yt.getParameter(B.UNPACK_SKIP_IMAGES);yt.pixelStorei(B.UNPACK_ROW_LENGTH,Oe.width),yt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Oe.height),yt.pixelStorei(B.UNPACK_SKIP_PIXELS,kt),yt.pixelStorei(B.UNPACK_SKIP_ROWS,te),yt.pixelStorei(B.UNPACK_SKIP_IMAGES,pe);let is=w.isDataArrayTexture||w.isData3DTexture,Ls=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let ye=Zt.get(w),cn=Zt.get(O),ei=Zt.get(ye.__renderTarget),Ve=Zt.get(cn.__renderTarget);yt.bindFramebuffer(B.READ_FRAMEBUFFER,ei.__webglFramebuffer),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let rn=0;rn<At;rn++)is&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Zt.get(w).__webglTexture,V,pe+rn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Zt.get(O).__webglTexture,vt,Ke+rn)),B.blitFramebuffer(kt,te,kt+Lt,te+_t,Nt,me,Nt+Lt,me+_t,B.DEPTH_BUFFER_BIT,B.NEAREST);yt.bindFramebuffer(B.READ_FRAMEBUFFER,null),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||Zt.has(w)){let ye=Zt.get(w),cn=Zt.get(O);yt.bindFramebuffer(B.READ_FRAMEBUFFER,D),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,q);for(let ei=0;ei<At;ei++)is?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ye.__webglTexture,V,pe+ei):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ye.__webglTexture,V),Ls?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,cn.__webglTexture,vt,Ke+ei):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,cn.__webglTexture,vt),V!==0?B.blitFramebuffer(kt,te,kt+Lt,te+_t,Nt,me,Nt+Lt,me+_t,B.COLOR_BUFFER_BIT,B.NEAREST):Ls?B.copyTexSubImage3D(Ut,vt,Nt,me,Ke+ei,kt,te,Lt,_t):B.copyTexSubImage2D(Ut,vt,Nt,me,kt,te,Lt,_t);yt.bindFramebuffer(B.READ_FRAMEBUFFER,null),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ls?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Ut,vt,Nt,me,Ke,Lt,_t,At,Ne,pn,Oe.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Ut,vt,Nt,me,Ke,Lt,_t,At,Ne,Oe.data):B.texSubImage3D(Ut,vt,Nt,me,Ke,Lt,_t,At,Ne,pn,Oe):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,vt,Nt,me,Lt,_t,Ne,pn,Oe.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,vt,Nt,me,Oe.width,Oe.height,Ne,Oe.data):B.texSubImage2D(B.TEXTURE_2D,vt,Nt,me,Lt,_t,Ne,pn,Oe);yt.pixelStorei(B.UNPACK_ROW_LENGTH,Mn),yt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Te),yt.pixelStorei(B.UNPACK_SKIP_PIXELS,Is),yt.pixelStorei(B.UNPACK_SKIP_ROWS,mn),yt.pixelStorei(B.UNPACK_SKIP_IMAGES,No),vt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Ut),yt.unbindTexture()},this.initRenderTarget=function(w){Zt.get(w).__webglFramebuffer===void 0&&jt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?jt.setTextureCube(w,0):w.isData3DTexture?jt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?jt.setTexture2DArray(w,0):jt.setTexture2D(w,0),yt.unbindTexture()},this.resetState=function(){Z=0,X=0,ot=null,yt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var mo=new F;function Kn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;mo.copy(t),mo[n]=0,mo.normalize();let c=.5*a/(a+o),h=1-mo.angleTo(i)/l;return Math.sign(mo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Bc=class i extends je{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,h=new F(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,x=new F,p=.5/a;for(let g=0,_=0;g<u.length;g+=3,_+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),f[_+0]=Kn(x,c,"z","y",r,n),f[_+1]=1-Kn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[_+0]=1-Kn(x,c,"z","y",r,n),f[_+1]=1-Kn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[_+0]=1-Kn(x,c,"x","z",r,t),f[_+1]=Kn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[_+0]=1-Kn(x,c,"x","z",r,t),f[_+1]=1-Kn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[_+0]=1-Kn(x,c,"x","y",r,t),f[_+1]=1-Kn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[_+0]=Kn(x,c,"x","y",r,t),f[_+1]=1-Kn(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function z1(i,t){let e=new kr,n=i.length,s=r=>i[(r+n)%n];for(let r=0;r<n;r++){let a=s(r),o=s(r-1),l=s(r+1),c=Math.hypot(o[0]-a[0],o[1]-a[1]),h=Math.hypot(l[0]-a[0],l[1]-a[1]),u=Math.min(.5,t/c),d=Math.min(.5,t/h),f=[a[0]+(o[0]-a[0])*u,a[1]+(o[1]-a[1])*u],m=[a[0]+(l[0]-a[0])*d,a[1]+(l[1]-a[1])*d];r===0?e.moveTo(f[0],f[1]):e.lineTo(f[0],f[1]),e.quadraticCurveTo(a[0],a[1],m[0],m[1])}return e.closePath(),e}function Xi(i,t,e=.12,n=.07){let s=new qa(z1(i,e),{depth:t-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n*.8,bevelOffset:-n*.8,bevelSegments:2,curveSegments:5});return s.translate(0,0,-(t-2*n)/2),s.rotateY(-Math.PI/2),s}var W=(i,t,e,n=.08)=>new Bc(i,t,e,2,Math.min(n,i/2-.001,t/2-.001,e/2-.001)),at=(i,t,e)=>new je(i,t,e);function A(i,t,e,n=0,s=0,r=0,a={}){let o=new zt(t,e);return o.position.set(n,s,r),a.rx&&(o.rotation.x=a.rx),a.ry&&(o.rotation.y=a.ry),a.rz&&(o.rotation.z=a.rz),o.castShadow=!a.noShadow,i.add(o),o}var P={dark:new Dt({color:"#2a2d33",roughness:.6,metalness:.2}),trim:new Dt({color:"#15171a",roughness:.5,metalness:.1}),rubber:new Dt({color:"#2b2c30",roughness:.92}),chrome:new Dt({color:"#dfe4ea",roughness:.22,metalness:1}),white:new Dt({color:"#f6f5f1",roughness:.45,metalness:.05}),grey:new Dt({color:"#a4abb5",roughness:.55,metalness:.35}),red:new Dt({color:"#e07a74",roughness:.5,metalness:.1}),seat:new Dt({color:"#7c8591",roughness:.9}),dash:new Dt({color:"#3a3e46",roughness:.8}),skin:new Dt({color:"#e9b88f",roughness:.8}),shirt:new Dt({color:"#6f95c9",roughness:.9}),head:new Dt({color:"#fffaf0",emissive:"#fff2b0",emissiveIntensity:.4,roughness:.15,metalness:.2}),lens:new Dt({color:"#d9e4ee",roughness:.05,metalness:.9}),tail:new Dt({color:"#7a0d0d",emissive:"#ff1a1a",emissiveIntensity:.5,roughness:.3}),amber:new Dt({color:"#ffb300",emissive:"#ff9100",emissiveIntensity:.6,roughness:.3})},Nu={};function Np(i,t,e,n=512,s=128,r=!1){let a=i+t+e+r;if(Nu[a])return Nu[a];let o=document.createElement("canvas");o.width=n,o.height=s;let l=o.getContext("2d");if(t&&(l.fillStyle=t,l.fillRect(0,0,n,s)),l.fillStyle=e,l.textAlign="center",l.textBaseline="middle",l.font="700 "+Math.floor(s*.62)+"px Nunito, Arial, sans-serif",r){l.fillText(i,n/2+s*.3,s/2+4),l.fillStyle="#d32f2f";let h=s*.62,u=n/2-l.measureText(i).width/2-s*.1,d=s/2;l.fillRect(u-h*.12,d-h/2,h*.24,h),l.fillRect(u-h/2,d-h*.12,h,h*.24)}else l.fillText(i,n/2,s/2+4);let c=new En(o);return c.colorSpace=ze,c.anisotropy=4,Nu[a]=c,c}function xs(i,t,e,n,s,r,a,o={}){let l=new Zn({map:Np(t,o.bg||null,o.fg||"#222",512,128,o.cross),transparent:!o.bg,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(let c of[1,-1]){let h=new zt(new kn(e,n),l);h.position.set(c*s,r,a),h.rotation.y=c*Math.PI/2,i.add(h)}}var kc={std:{name:"Standar",icon:"\u{1F6DE}",scale:1,tireW:.24,rimR:.62,spokes:5,knobs:0},offroad:{name:"Offroad",icon:"\u26F0\uFE0F",scale:1.28,tireW:.3,rimR:.5,spokes:6,knobs:18},sport:{name:"Sport",icon:"\u{1F3CE}\uFE0F",scale:.96,tireW:.28,rimR:.74,spokes:10,knobs:0},monster:{name:"Raksasa",icon:"\u{1F69C}",scale:1.9,tireW:.42,rimR:.46,spokes:8,knobs:22}},H1={chrome:{name:"Krom",color:"#e3e8ef",metal:1,rough:.15},hitam:{name:"Hitam",color:"#232427",metal:.5,rough:.4},emas:{name:"Emas",color:"#e0b030",metal:1,rough:.25},merah:{name:"Merah",color:"#d32f2f",metal:.6,rough:.3},putih:{name:"Putih",color:"#f4f6f8",metal:.2,rough:.4},biru:{name:"Biru",color:"#1e88e5",metal:.7,rough:.25}},Uu={};function G1(i,t,e){let n=[i.toFixed(2),t.toFixed(2),e.toFixed(2)].join("_");if(Uu[n])return Uu[n];let s=t/2,r=Math.min(i*.14,t*.45),a=[];a.push(new rt(e*.98,-s*.78)),a.push(new rt(i-r*1.6,-s*.98));for(let l=0;l<=5;l++){let c=-Math.PI/2+l/5*(Math.PI/2);a.push(new rt(i-r+Math.cos(c)*r,-s+r*.3+(Math.sin(c)+1)*r*.7-r*0))}a.push(new rt(i,-s*.5)),a.push(new rt(i,s*.5));for(let l=0;l<=5;l++){let c=l/5*(Math.PI/2);a.push(new rt(i-r+Math.cos(c)*r,s-r*.3-(1-Math.sin(c))*r*.7))}a.push(new rt(i-r*1.6,s*.98)),a.push(new rt(e*.98,s*.78));let o=new Hr(a,28);return o.rotateZ(Math.PI/2),Uu[n]=o,o.userData={shared:!0},o}function Up(i,t,e,n=!1){let s=kc[t],r=H1[e],a=new Vt,o=s.tireW*Math.min(1.6,.8+i*.5),l=i*s.rimR,c=new zt(G1(i,o,l*.92),P.rubber);if(c.castShadow=!0,c.geometry.userData.shared=!0,a.add(c),s.knobs)for(let f=0;f<s.knobs;f++){let m=f/s.knobs*Math.PI*2,x=new zt(W(o*.98,i*.11,i*.2,.03),P.rubber);x.position.set(0,Math.sin(m)*i*.985,Math.cos(m)*i*.985),x.rotation.x=-m,a.add(x)}if(n)return a;let h=new Dt({color:r.color,metalness:r.metal*.85,roughness:Math.max(.25,r.rough)}),u=new Dt({color:"#e07a74",roughness:.5}),d=new Dt({color:r.color,metalness:r.metal*.85,roughness:Math.max(.3,r.rough)});for(let f of[1,-1]){let m=f*(o/2-.012),x=new zt(new Rt(l*.97,l*.8,.05,24).rotateZ(Math.PI/2*f),P.dark);x.position.x=m-f*.01,a.add(x);let p=new zt(new Ze(l*.97,i*.035,8,28).rotateY(Math.PI/2),h);p.position.x=m+f*.012,a.add(p);let g=new zt(new Rt(l*.66,l*.66,.025,20).rotateZ(Math.PI/2),P.grey);g.position.x=m-f*.025,a.add(g);let _=new zt(W(.07,l*.28,l*.4,.02),u);_.position.set(m-f*.04,l*.18,l*.48),a.add(_);for(let b=0;b<s.spokes;b++){let E=b/s.spokes*Math.PI*2,M=l*(s.spokes>8?.09:.15),S=new zt(W(.04,l*.78,M,.015),d);S.position.set(m+f*.018,Math.sin(E)*l*.47,Math.cos(E)*l*.47),S.rotation.x=Math.PI/2-E,a.add(S)}let v=new zt(new Rt(l*.2,l*.24,.07,14).rotateZ(Math.PI/2),h);v.position.x=m+f*.035,a.add(v);let y=new zt(new Rt(l*.09,l*.09,.08,8).rotateZ(Math.PI/2),P.dark);y.position.x=m+f*.05,a.add(y)}return a}var Fu={};function V1(i){if(Fu[i])return Fu[i];let t=document.createElement("canvas");t.width=256,t.height=64;let e=t.getContext("2d");e.fillStyle="#f7f5ee",e.fillRect(0,0,256,64),e.strokeStyle="#222",e.lineWidth=5,e.strokeRect(3,3,250,58),e.fillStyle="#222",e.font="700 40px Nunito, Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,128,34);let n=new En(t);return n.colorSpace=ze,Fu[i]=new Dt({map:n,roughness:.45})}function en(i,t,e,n,s,r="AD 1 CUN"){let a=new zt(new kn(.46,.115),V1(r));a.position.set(t,e,n),s&&(a.rotation.y=Math.PI),i.add(a)}function Ip(i,t,e,n,s,r){let a=e[0]-t[0],o=e[1]-t[1],l=Math.hypot(a,o),c=A(i,at(s,s,l+s*.6),r,n,(t[1]+e[1])/2,(t[0]+e[0])/2);return c.rotation.x=-Math.atan2(o,a),c}function Ks(i,t,e,n,s){for(let r of[-1,1])A(i,at(.014,s-n,.016),P.trim,r*(t/2+.004),(n+s)/2,e,{noShadow:!0})}function $s(i,t,e,n){for(let s of[-1,1])A(i,W(.04,.035,.16,.012),P.chrome,s*(t/2+.012),e,n,{noShadow:!0})}function ci(i,t,e,n,s=.4,r=.17,a=!1){let o=r*.5;A(i,a?new Rt(o*1.25,o*1.25,.06,18).rotateX(Math.PI/2):W(s+.05,r+.05,.06,.03),P.trim,t,e,n-.01,{noShadow:!0}),A(i,a?new Rt(o,o,.07,18).rotateX(Math.PI/2):W(s,r,.07,.04),P.head,t,e,n+.01,{noShadow:!0}),A(i,new Rt(o*.42,o*.42,.04,10).rotateX(Math.PI/2),P.chrome,t+(a?0:s*.18),e,n+.05,{noShadow:!0}),a||A(i,at(s*.9,.022,.03),P.amber,t,e-r*.38,n+.04,{noShadow:!0})}function yi(i,t,e,n,s=.34,r=.14,a=!0){let o=a?-1:1;A(i,W(s+.04,r+.04,.05,.03),P.trim,t,e,n,{noShadow:!0}),A(i,W(s,r,.06,.03),P.tail,t,e,n+o*.012,{noShadow:!0}),A(i,at(s*.22,r*.55,.04),P.head,t-Math.sign(t||1)*s*.28,e,n+o*.03,{noShadow:!0})}function _s(i,t,e,n,s){for(let r of[-1,1])A(i,W(.17,.15,.09,.05),s,r*(t/2+.14),e,n),A(i,at(.1,.035,.035),P.trim,r*(t/2+.05),e-.04,n),A(i,at(.012,.12,.075),P.lens,r*(t/2+.14),e,n-.012*4*0,{noShadow:!0})}function Hn(i,t,e,n,s=P.seat,r=.42,a=1){let o=new Vt;o.position.set(t,e,n),o.scale.setScalar(a),i.add(o),t=0,e=0,n=0,A(o,W(r,.12,.46,.05),s,t,e,n,{noShadow:!0}),A(o,W(r,.52,.1,.05),s,t,e+.3,n-.21,{noShadow:!0,rx:-.12}),A(o,W(r*.55,.16,.07,.03),s,t,e+.66,n-.25,{noShadow:!0,rx:-.12})}function qi(i,t,e,n,s,r=1){let a=new Vt;a.position.set(t,e,n),a.scale.setScalar(r),i.add(a),t=0,e=0,n=0,A(a,W(.34,.42,.2,.08),P.shirt,t,e+.4,n-.12,{noShadow:!0}),A(a,new Tn(.115,14,10),P.skin,t,e+.77,n-.1,{noShadow:!0});for(let o of[-1,1])A(a,W(.07,.07,.38,.03),P.shirt,t+o*.2,e+.5,n+.1,{noShadow:!0,rx:.5});if(s){let o=new Dt({color:"#41507a",roughness:.8});A(a,new Rt(.125,.135,.07,14),o,t,e+.9,n-.1,{noShadow:!0}),A(a,W(.2,.02,.1,.01),o,t,e+.87,n+0,{noShadow:!0})}}function Lp(i,t){let e=t.W*.22,n=t.sc||1;Hn(i,e,t.y+.07,t.fz,P.seat,.42,n),Hn(i,-e,t.y+.07,t.fz,P.seat,.42,n),t.rz!==void 0&&(A(i,W(t.W*.72,.12,.46,.05),P.seat,0,t.y+.07,t.rz,{noShadow:!0}),A(i,W(t.W*.72,.55*n,.1,.05),P.seat,0,t.y+.07+.3*n,t.rz-.2,{noShadow:!0,rx:-.12})),A(i,W(t.W-.28,.16,.42,.05),P.dash,0,t.dy,t.dz,{noShadow:!0}),A(i,W(t.W-.45,.06,.26,.03),P.dash,0,t.dy+.1,t.dz+.05,{noShadow:!0}),A(i,new Ze(.15,.02,6,18),P.trim,-e,t.dy+.12,t.dz-.22,{noShadow:!0,rx:-1.1}),qi(i,-e,t.y+.07,t.fz,t.hat,n)}var Dp=new Dt({color:"#6b8fd6",roughness:.5}),W1={sedan(i,t){let e=i.body,n=t.W,s=t.L/4.4,r=a=>a*s;A(e,Xi([[r(-2.2),.3],[r(2.2),.3],[r(2.2),.76],[r(1.6),.95],[r(.98),1],[r(-1.7),1],[r(-2.2),.9]],n,.14),i.paint);for(let a of[-1,1])A(e,W(.04,.03,1.25*s,.01),i.paint,a*n*.26,.985,r(1.45),{rx:.1});A(e,Xi([[r(-1.3),1],[r(-.85),1.5],[r(.35),1.5],[r(.98),1]],n-.14,.07,.04),i.glass),A(e,W(n-.28,.08,1.3*s,.03),i.paint,0,1.5,r(-.25));for(let a of[-1,1]){let o=a*(n/2-.09);Ip(e,[r(.35),1.5],[r(.98),1],o,.07,i.paint),Ip(e,[r(-.85),1.5],[r(-1.3),1],o,.09,i.paint),A(e,at(.05,.5,.07),P.trim,o,1.25,r(-.28))}Lp(e,{W:n-.12,y:.58,sc:.8,fz:r(.12),dz:r(.7),dy:1.12,rz:r(-.9),hat:t.cop});for(let a of[.66,-.3,-1.14])Ks(e,n,r(a),.4,.98);$s(e,n,.9,r(0)),$s(e,n,.9,r(-.85));for(let a of[-1,1])A(e,at(.016,.03,2.9*s),P.trim,a*(n/2+.004),.99,r(-.3),{noShadow:!0}),A(e,W(.05,.09,2.9*s,.02),P.trim,a*(n/2-.01),.34,0,{noShadow:!0});A(e,W(n+.03,.27,.26,.09),i.paint,0,.46,r(2.15)),A(e,W(n+.03,.27,.26,.09),i.paint,0,.5,r(-2.15)),A(e,W(n*.62,.1,.06,.03),P.trim,0,.4,r(2.15)+.12,{noShadow:!0}),A(e,W(n*.5,.17,.06,.03),P.trim,0,.7,r(2.2)+.005,{noShadow:!0}),A(e,at(n*.5,.028,.04),P.chrome,0,.7,r(2.2)+.03,{noShadow:!0});for(let a of[-1,1])ci(e,a*n*.34,.76,r(2.19),.36,.15),yi(e,a*n*.35,.86,r(-2.2),.4,.13),A(e,new Rt(.035,.035,.12,10).rotateX(Math.PI/2),P.chrome,a*n*.3,.34,r(-2.24));if(en(e,0,.47,r(2.15)+.131,!1),en(e,0,.55,r(-2.15)-.131,!0),_s(e,n,1.08,r(.78),i.paint),t.cop){let a=n/2+.006;for(let o of[-1,1])A(e,at(.02,.36,2.4*s),P.trim,o*a,.66,r(-.4),{noShadow:!0}),A(e,at(.02,.05,2.4*s),Dp,o*a,.9,r(-.4),{noShadow:!0});xs(e,"POLISI",1.45,.3,n/2+.018,.66,r(-.3),{fg:"#ffffff"}),A(e,new Rt(.01,.01,.55,5),P.trim,n*.3,1.78,r(-1))}i.anchor={roof:{y:1.54,z:r(-.25),w:n-.4,len:1.1*s},front:{z:r(2.3),y:.55,w:n-.2},rear:{z:r(-2),y:1.02,w:n-.3},hood:{y:1,z:r(1.4)}}},jeep(i,t){let e=i.body,n=t.W;A(e,W(n,.6,3.7,.12),i.paint,0,.8,-.1),A(e,W(n-.08,.4,1.25,.12),i.paint,0,1.17,1.35),A(e,W(n-.1,.5,1.3,.06),i.paint,0,1.2,-1);for(let r of[-1,1])A(e,W(.06,.05,.16,.02),P.trim,r*.52,1.4,1.95,{noShadow:!0});A(e,W(.5,.06,.5,.03),P.trim,0,1.4,1.1,{noShadow:!0});for(let r of[-1,1])A(e,at(.07,.56,.08),P.trim,r*(n/2-.2),1.65,.62,{rx:-.35});A(e,at(n-.3,.46,.03),i.glass,0,1.64,.66,{rx:-.35}),A(e,at(n-.16,.06,.07),P.trim,0,1.9,.52),A(e,at(n-.16,.06,.07),P.trim,0,1.4,.78);for(let r of[-1,1])A(e,new Rt(.035,.035,.95,8),P.dark,r*(n/2-.2),1.62,-.7),A(e,new Rt(.035,.035,1.3,8).rotateX(Math.PI/2),P.dark,r*(n/2-.2),2.08,-.05),A(e,new Rt(.03,.03,.9,8),P.dark,r*(n/2-.2),1.62,.5);A(e,new Rt(.035,.035,n-.4,8).rotateZ(Math.PI/2),P.dark,0,2.08,-.7),Hn(e,n*.22,1.17,.35),Hn(e,-n*.22,1.17,.35),A(e,W(n-.2,.46,.4,.05),P.seat,0,1.4,-.75,{noShadow:!0}),A(e,W(n-.3,.16,.34,.05),P.dash,0,1.48,.95,{noShadow:!0}),A(e,new Ze(.15,.02,6,18),P.trim,-n*.22,1.62,.7,{noShadow:!0,rx:-1}),qi(e,-n*.22,1.17,.35,!1);for(let r of[-1,1])for(let a of[1.1,-1.15])A(e,W(.42,.1,1,.05),P.trim,r*(n/2-0),.92,a);A(e,W(n+.04,.17,.2,.06),P.trim,0,.55,2),A(e,W(n+.04,.17,.2,.06),P.trim,0,.55,-1.98);for(let r of[-1,1])ci(e,r*(n/2-.35),1.2,2,.34,.34,!0),yi(e,r*(n/2-.14),1.05,-1.96,.12,.3),A(e,new Rt(.04,.04,.1,8).rotateX(Math.PI/2),P.amber,r*(n/2-.12),1.33,2,{noShadow:!0});A(e,W(n*.6,.38,.06,.03),P.trim,0,1.15,2);for(let r=-3;r<=3;r++)A(e,W(.04,.3,.04,.015),P.chrome,r*.115,1.15,2.03,{noShadow:!0});A(e,new Rt(.03,.03,.05,8).rotateX(Math.PI/2),P.chrome,0,.62,2.12),en(e,0,.6,2.101,!1),en(e,.3,.75,-1.98,!0),_s(e,n,1.45,.7,P.trim);let s=Up(.4,"offroad","hitam",!0);s.rotation.y=Math.PI/2,s.position.set(0,1.25,-2.12),s.traverse(r=>r.castShadow=!0),e.add(s),A(e,new Rt(.2,.2,.05,14).rotateX(Math.PI/2),P.dark,0,1.25,-2.28),i.anchor={roof:{y:2.1,z:-.2,w:n-.5,len:1.1},front:{z:2.05,y:.55,w:n},rear:{z:-2,y:1.5,w:n-.3},hood:{y:1.4,z:1.35}}},bus(i,t){let e=i.body,n=t.W,s=t.L;A(e,W(n,1.5,s,.16),i.paint,0,1.2,0),A(e,W(n-.02,1.12,s-.14,.12),i.glass,0,2.38,0),A(e,W(n-.08,.22,s-.04,.1),i.paint,0,3.08,0);let r=9;for(let u=0;u<=r;u++){let d=-s/2+.55+(s-1.1)*(u/r);for(let f of[-1,1])A(e,at(.05,1.12,.12),i.paint,f*(n/2-.02),2.38,d)}for(let u of[-1,0,1])A(e,at(.06,1,.06),P.trim,u*(n/2-.15)*(u===0?0:1),2.38,s/2+0);A(e,at(n-.2,.05,.06),P.trim,0,1.86,s/2+0);for(let u of[-1,1])A(e,at(.016,.06,s-.3),P.trim,u*(n/2+.006),1.78,0,{noShadow:!0}),A(e,at(.02,.22,s-.3),P.trim,u*(n/2+.006),.56,0,{noShadow:!0});for(let u=0;u<6;u++)for(let d of[-1,1]){if(d===1&&u===5)continue;let f=-s/2+1.1+u*1.12;A(e,W(.5,.1,.48,.04),P.seat,d*(n/2-.45),1.6,f,{noShadow:!0}),A(e,W(.5,.48,.09,.04),P.seat,d*(n/2-.45),1.9,f-.22,{noShadow:!0})}for(let u=0;u<5;u++)A(e,new Rt(.02,.02,1.5,6),P.amber,0,2.3,-s/2+1.7+u*1.7,{noShadow:!0});A(e,W(.46,.12,.5,.04),P.seat,-.6,1.6,s/2-1.1,{noShadow:!0}),A(e,W(.46,.5,.1,.04),P.seat,-.6,1.92,s/2-1.32,{noShadow:!0}),A(e,W(n-.4,.5,.5,.06),P.dash,0,1.78,s/2-.35,{noShadow:!0}),A(e,new Ze(.2,.025,6,18),P.trim,-.6,2.05,s/2-.8,{noShadow:!0,rx:-1}),qi(e,-.6,1.6,s/2-1.1,!1),A(e,W(n+.04,.26,.3,.08),P.trim,0,.62,s/2+0),A(e,W(n+.04,.26,.3,.08),P.trim,0,.62,-s/2-0);for(let u of[-1,1])ci(e,u*(n/2-.35),.98,s/2+.02,.4,.2),yi(e,u*(n/2-.3),1,-s/2-.02,.36,.3),A(e,W(.1,.26,.04,.02),P.amber,u*(n/2-.08),1.18,s/2+.02,{noShadow:!0});en(e,0,.95,s/2+.035,!1,"AD 7 KOTA"),en(e,0,.95,-s/2-.035,!0,"AD 7 KOTA");let a=new Zn({map:Np("KOTA 01","#101418","#ffb300",512,128),toneMapped:!1}),o=new zt(new kn(n*.5,.26),a);o.position.set(0,3,s/2-.02),e.add(o);for(let u=0;u<6;u++)A(e,at(n*.5,.03,.03),P.trim,0,1.5+u*.1,-s/2-.01,{noShadow:!0});let l=3.19,c=3.34;if(t.deck){A(e,W(n-.02,1.12,s-.14,.12),i.glass,0,3.78,0);for(let u=0;u<=r;u++){let d=-s/2+.55+(s-1.1)*(u/r);for(let f of[-1,1])A(e,at(.05,1.12,.12),i.paint,f*(n/2-.02),3.78,d)}A(e,W(n-.08,.22,s-.04,.1),i.paint,0,4.48,0);for(let u=0;u<7;u++)for(let d of[-1,1])A(e,W(.5,.1,.48,.04),P.seat,d*(n/2-.45),3.3,-s/2+1+u*1.3,{noShadow:!0}),A(e,W(.5,.48,.09,.04),P.seat,d*(n/2-.45),3.6,-s/2+.78+u*1.3,{noShadow:!0});for(let u=0;u<4;u++)A(e,new Rt(.02,.02,1,6),P.amber,0,3.8,-s/2+1.9+u*2.2,{noShadow:!0});A(e,at(n-.2,.05,.06),P.trim,0,3.3,s/2-0),l=4.59,c=4.74}A(e,W(1.4,.3,2.4,.1),P.white,0,c,-s*.2);for(let u=0;u<3;u++)A(e,new Rt(.2,.2,.03,14),P.trim,0,c+.16,-s*.2-.7+u*.7,{noShadow:!0});let h=s/2-1.15;A(e,at(.03,1.92,1.3),P.trim,n/2+.01,1.6,h),A(e,at(.05,.05,1.3),i.paint,n/2+.02,2.58,h,{noShadow:!0}),i.parts.doors=[];for(let u of[-1,1]){let d=new Vt;d.position.set(n/2+.03,0,h+u*.63),e.add(d),A(d,at(.03,1.7,.56),i.glass,0,1.68,-u*.3,{noShadow:!0}),A(d,at(.045,1.76,.04),i.paint,0,1.68,-u*.03),A(d,at(.045,1.76,.04),i.paint,0,1.68,-u*.59),A(d,at(.045,.05,.6),i.paint,0,2.55,-u*.3),A(d,at(.045,.05,.6),i.paint,0,.82,-u*.3),d.userData.s=u,i.parts.doors.push(d)}xs(e,"BUS KOTA",3,.58,n/2+.014,.98,-1.2,{fg:"#ffffff"}),_s(e,n,2.05,s/2-.2,P.trim),i.anchor={roof:{y:l,z:s*.1,w:n-.6,len:3},front:{z:s/2+.15,y:.6,w:n},rear:{z:-s/2,y:t.deck?4.3:2.9,w:n-.3},hood:{y:2.2,z:s/2},wellFront:h-.7}},truck(i,t){let e=i.body,n=t.W,s=t.kind||(t.fire?"fire":"dump"),r=s==="fire",a=r?3:2.8;A(e,W(n-.5,.28,t.L-.3,.05),P.trim,0,.62,-.1),A(e,W(n,1.75,2.3,.2),i.paint,0,1.7,a),A(e,at(n-.18,.74,.05),i.glass,0,2.17,a+1.15,{rx:.08});for(let o of[-1,1])A(e,at(.05,.62,1.1),i.glass,o*(n/2+.004),2.15,a+.2);A(e,W(n*.8,.12,1.5,.05),i.paint,0,2.62,a+.3),A(e,W(n+.04,.32,.3,.09),i.paint,0,.62,a+1.18),A(e,W(n-.5,.5,.06,.04),P.trim,0,1.12,a+1.17);for(let o=0;o<4;o++)A(e,at(n-.6,.03,.04),P.chrome,0,.95+o*.12,a+1.21,{noShadow:!0});for(let o of[-1,1])ci(e,o*(n/2-.25),1.2,a+1.17,.34,.22),yi(e,o*(n/2-.3),1,-t.L/2+.05,.3,.24),A(e,W(.3,.06,.7,.03),P.grey,o*(n/2+.05),.95,a+.3),A(e,new Rt(.26,.26,1.1,14).rotateX(Math.PI/2),P.grey,o*(n/2-.3),.78,a-2.2);for(let o of[-1,1])Ks(e,n,a-.4,1,2.5);if($s(e,n,1.7,a-.1),en(e,0,.62,a+1.335,!1,"AD 9 CUN"),en(e,0,.7,-t.L/2-.16,!0,"AD 9 CUN"),_s(e,n+.1,2.05,a+1,P.trim),A(e,new Rt(.07,.07,1.9,10),P.chrome,n/2-.2,2.2,a-1.4),r){A(e,W(n-.06,1.95,4.5,.12),i.paint,0,1.78,-1.55),A(e,W(n+.03,.18,6.6,.04),P.white,0,1.25,-.2,{noShadow:!0});for(let g of[-1,1])for(let _=0;_<3;_++){A(e,W(.03,1,1.1,.02),P.grey,g*(n/2-.01),1.95,-.3-_*1.35,{noShadow:!0});for(let v=0;v<6;v++)A(e,at(.025,.02,1.1),P.trim,g*(n/2-.005),1.55+v*.16,-.3-_*1.35,{noShadow:!0});A(e,W(.04,.06,.2,.02),P.chrome,g*(n/2+.01),1.45,-0-_*1.35,{noShadow:!0})}let o=new Vt;o.position.set(0,2.76,-3),e.add(o),A(o,new Rt(.58,.64,.24,20),P.dark,0,.12,0),A(o,W(1.1,.2,.46,.04),P.chrome,0,.34,0);let l=new Vt;l.position.set(0,.5,0),o.add(l);for(let g of[-1,1])A(o,new Rt(.05,.05,.12,8).rotateZ(Math.PI/2),P.chrome,g*.5,.5,0);let c=(g,_,v)=>{let y=new Vt;y.position.y=v,l.add(y);for(let b of[-1,1])A(y,at(.07,.09,g),P.chrome,b*_,0,g/2);for(let b=.16;b<g-.05;b+=.34)A(y,at(_*2,.035,.04),P.grey,0,0,b,{noShadow:!0});return y},h=c(4.2,.42,0),u=c(4,.31,.1),d=c(3.8,.2,.2),f=new Vt;f.position.set(0,.1,3.8),f.rotation.x=.42,d.add(f),A(f,W(.34,.1,.2,.03),P.chrome,0,-.02,.02),A(f,new Rt(.05,.065,.42,10).rotateX(Math.PI/2),P.chrome,0,.04,.2,{noShadow:!0});let m=new Be;m.position.set(0,.04,.43),f.add(m),i.parts.tt=o,i.parts.lad=l,i.parts.s2=u,i.parts.s3=d,i.parts.tipMuz=m,A(e,new Rt(.11,.13,.22,12),P.chrome,0,.9,a+1.4);let x=new Vt;x.position.set(0,1.03,a+1.4),x.rotation.x=-.32,e.add(x),A(x,new Rt(.05,.07,.4,10).rotateX(Math.PI/2),P.chrome,0,0,.18,{noShadow:!0});let p=new Be;p.position.set(0,0,.4),x.add(p),i.parts.bMuz=p,A(e,new Rt(.4,.4,.6,14).rotateZ(Math.PI/2),P.dark,0,2.95,-4),xs(e,"DAMKAR",2.6,.55,n/2+.014,2.35,a-5,{fg:"#ffffff"});for(let g of[-1,1])A(e,new Rt(.12,.12,1.3,10).rotateX(Math.PI/2),P.chrome,g*(n/2-.1),.95,-3.6);A(e,W(n-.3,.12,.35,.04),P.chrome,0,.75,a+1.4)}else if(s==="dump"){for(let g of[-1,1])A(e,at(.12,.34,4.9),P.dark,g*.72,.96,-1.6);let o=new Vt;o.position.set(0,1.13,-4.05),e.add(o);let l=n-.1,c=5.2,h=1.15;A(o,W(l,.14,c,.04),i.cargo,0,.07,c/2);for(let g of[-1,1])A(o,W(.1,h,c,.03),i.cargo,g*(l/2-.05),.07+h/2,c/2);A(o,W(l,h+.5,.1,.03),i.cargo,0,.07+(h+.5)/2,c-.05);for(let g=0;g<6;g++)for(let _ of[-1,1])A(o,W(.06,h+.02,.1,.02),P.grey,_*(l/2+.01),.07+h/2,.45+g*.86,{noShadow:!0});for(let g of[-1,1])A(o,at(.12,.06,c),P.grey,g*(l/2-.05),.07+h+.02,c/2,{noShadow:!0});let u=new Vt;u.position.set(0,.07+h,.05),o.add(u),A(u,W(l-.14,h-.02,.08,.03),i.cargo,0,-h/2,0);for(let g=0;g<3;g++)A(u,W(.06,h-.1,.1,.02),P.grey,-.8+g*.8,-h/2,0,{noShadow:!0});A(u,new Rt(.035,.035,l-.1,8).rotateZ(Math.PI/2),P.chrome,0,0,0,{noShadow:!0});let d=new Dt({color:"#b39266",roughness:1}),f=A(o,new Tn(1,18,10),d,0,.12,c/2-.1,{noShadow:!1});f.scale.set(l/2-.12,.85,c/2-.28),f.userData.base=f.scale.clone();let m=new Vt;e.add(m);let x=A(m,new Rt(.085,.085,1,10).rotateX(Math.PI/2),P.dark,0,0,.5,{noShadow:!0}),p=A(m,new Rt(.05,.05,1,10).rotateX(Math.PI/2),P.chrome,0,0,.5,{noShadow:!0});i.parts.bed=o,i.parts.gate=u,i.parts.load=f,i.parts.hyd=m,i.parts.hOut=x,i.parts.hIn=p,i.parts.hydA=new F(0,0,2),i.parts.hydB=new F(0,.75,-.9),i.parts.hinge=o.position.clone()}else if(s==="mixer"){for(let _ of[-1,1])A(e,at(.12,.3,4.6),P.dark,_*.7,.95,-1.55);A(e,W(n-.7,.16,4.5,.05),P.trim,0,1.12,-1.6);let o=0,l=2.4,c=-1.5,h=new Vt;h.position.set(o,l,c),h.rotation.x=-.2,e.add(h);let u=new Vt;h.add(u);let d=[[.52,-2.4],[.78,-2.1],[1,-1.4],[1.12,-.2],[1.1,.7],[.92,1.6],[.5,2.2],[.22,2.42],[0,2.45]],f=new Hr(d.map(_=>new rt(_[0],_[1])),36);f.rotateX(Math.PI/2);let m=new Gs({color:"#f1efe6",roughness:.45,metalness:.15,clearcoat:.4});A(u,f,m,0,0,0);let x=_=>{for(let v=0;v<d.length-1;v++){let y=d[v],b=d[v+1];if(_>=y[1]&&_<=b[1])return y[0]+(b[0]-y[0])*(_-y[1])/(b[1]-y[1])}return .5};for(let _=0;_<2;_++){let v=[];for(let b=0;b<=80;b++){let E=b/80,M=-2+E*4,S=E*Math.PI*5+_*Math.PI,I=x(M)+.025;v.push(new F(Math.cos(S)*I,M,Math.sin(S)*I))}let y=new Za(new Br(v),160,.06,6);y.rotateX(Math.PI/2),A(u,y,i.paint,0,0,0,{noShadow:!0})}A(u,new Ze(1.1,.07,6,30),P.grey,0,0,-.2+0,{noShadow:!0}),A(u,new Ze(.62,.045,6,22),P.grey,0,0,-2.3,{noShadow:!0}),A(h,new Rt(.12,.12,.3,10).rotateX(Math.PI/2),P.dark,0,0,2.55),A(e,W(n-1,1.1,.4,.06),P.dark,0,1.75,.45),A(e,W(1.5,.7,.5,.06),P.dark,0,1.55,-3.35),A(e,W(1,.5,.5,.06),P.grey,0,2.15,-3.95);let p=new Vt;p.position.set(0,1.9,-4.1),e.add(p),A(p,at(.7,.06,2.4),P.chrome,0,0,-1.2);for(let _ of[-1,1])A(p,at(.06,.26,2.4),P.chrome,_*.37,.12,-1.2);let g=new Be;g.position.set(0,0,-2.4),p.add(g),A(e,new Rt(.05,.05,.8,8),P.dark,.9,1.5,-4.1,{noShadow:!0}),i.parts.spin=u,i.parts.chute=p,i.parts.chuteTip=g}else if(s==="garbage"){for(let u of[-1,1])A(e,at(.12,.3,4.6),P.dark,u*.72,.95,-1.5);A(e,W(n-.1,2.1,4.7,.18),i.cargo,0,2.2,-1.45);for(let u=0;u<5;u++)A(e,at(n-.06,.03,.03),P.grey,0,1.4+u*.4,-3.8,{noShadow:!0});A(e,W(n-.3,.9,1.15,.12),i.paint,0,1.55,-4.1),A(e,W(n-.5,.1,.9,.03),P.dark,0,1.97,-4.1);let o=new Vt;o.position.set(0,2,-3.55),e.add(o),A(o,W(n-.5,.06,.8,.02),P.grey,0,.03,-.4);let l=new Vt;l.position.set(0,1.35,-4.75),e.add(l);for(let u of[-1,1])A(l,at(.1,.1,1.2),P.chrome,u*.55,0,-.6);A(l,at(1.2,.1,.1),P.chrome,0,0,-1.2);let c=new Vt;c.position.set(0,0,-1.25),l.add(c);let h=new Dt({color:"#58a86e",roughness:.6});A(c,W(.7,.95,.6,.06),h,0,-.5,-.32),A(c,W(.76,.08,.66,.03),h,0,-.02,-.32);for(let u of[-1,1])A(c,new Rt(.1,.1,.06,10).rotateZ(Math.PI/2),P.dark,u*.38,-.9,-.1);A(e,W(n-.2,.1,.1,.03),P.amber,0,3.35,0,{noShadow:!0}),xs(e,"KEBERSIHAN",2,.4,n/2-.045,2.35,-1.5,{fg:"#2e7d4f"}),i.parts.glift=l,i.parts.gbin=c,i.parts.hlid=o}else if(s==="tow"){for(let u of[-1,1])A(e,at(.12,.3,4.4),P.dark,u*.72,.92,-1.4);A(e,W(n-.1,.16,4.4,.04),i.cargo,0,1.1,-1.4);for(let u of[-1,1])A(e,W(.06,.22,4.4,.02),P.grey,u*(n/2-.08),1.28,-1.4,{noShadow:!0});A(e,W(n-.1,.6,.08,.03),i.paint,0,1.45,.78);for(let u=0;u<6;u++)A(e,at(n-.5,.012,.16),P.rubber,0,1.19,-3.4+u*.7,{noShadow:!0});A(e,W(1.1,.7,.9,.08),P.dark,0,1.55,-.2);let o=new Vt;o.position.set(0,1.9,-.2),e.add(o),A(o,at(.34,.34,3.6),P.chrome,0,0,-1.8),A(o,at(.26,.26,2.6),P.amber,0,0,-1.4,{noShadow:!0}),A(o,new Rt(.22,.22,.4,14).rotateZ(Math.PI/2),P.dark,0,0,-3.6),A(o,new Rt(.17,.17,.5,14).rotateZ(Math.PI/2),P.dark,0,0,0);let l=new Vt;l.position.set(0,0,-3.62),o.add(l);let c=A(l,new Rt(.03,.03,1,6),P.dark,0,-.5,0,{noShadow:!0}),h=new Vt;l.add(h),A(h,W(.2,.22,.2,.05),P.amber,0,0,0),A(h,new Ze(.11,.035,6,14,Math.PI*1.4).rotateZ(Math.PI*.8),P.chrome,0,-.2,0),i.parts.boom=o,i.parts.cab=l,i.parts.cable=c,i.parts.hook=h}for(let o of[-1,1])A(e,W(.04,.36,.42,.02),P.trim,o*(n/2-.2),.55,-t.L/2+1.4);A(e,W(n,.2,.3,.06),P.trim,0,.5,-t.L/2),i.anchor=r?{roof:{y:2.68,z:a+.3,w:n-.7,len:1.2},front:{z:a+1.4,y:.7,w:n},rear:{z:-t.L/2+.5,y:2.8,w:n-.3},hood:{y:2,z:a}}:{roof:{y:2.68,z:a+.3,w:n-.7,len:1.2},front:{z:a+1.4,y:.7,w:n},rear:{z:-t.L/2+.3,y:2.55,w:n-.3},hood:{y:2,z:a}}},tractor(i,t){let e=i.body,n=t.W;A(e,W(.95,.85,2.1,.14),i.paint,0,1.38,1.25),A(e,W(.85,.12,1.9,.05),P.dark,0,1.86,1.25),A(e,W(.8,.8,2.6,.1),P.dark,0,1,0),A(e,W(1.3,.7,1.2,.1),P.grey,0,1.18,-.7),A(e,W(.9,.5,.5,.1),P.dark,0,.95,2.35);for(let l=0;l<5;l++)A(e,at(.7,.035,.04),P.chrome,0,1.15+l*.13,2.31,{noShadow:!0});for(let l of[-1,1])ci(e,l*.34,1.62,2.31,.26,.2,!0);A(e,new Rt(.06,.06,1.4,8),P.chrome,.32,2.55,1.9),A(e,new Rt(.1,.07,.1,8),P.dark,.32,3.28,1.9);let s=-.65;for(let l of[-.55,.55])for(let c of[-.55,.55])A(e,at(.07,1.6,.07),P.dark,l,2.3,s+c);A(e,W(1.35,.1,1.6,.04),i.paint,0,3.12,s);for(let l of[-1,1])A(e,at(.03,1.2,1),i.glass,l*.56,2.35,s,{noShadow:!0});A(e,at(1.05,1.2,.03),i.glass,0,2.35,s+.58,{noShadow:!0}),A(e,at(1.05,1.2,.03),i.glass,0,2.35,s-.58,{noShadow:!0}),Hn(e,0,1.65,s-.1,P.seat,.5),A(e,new Ze(.17,.022,6,16),P.trim,0,2.1,s+.32,{noShadow:!0,rx:-1}),qi(e,0,1.65,s-.1,!0,.95);for(let l of[-1,1])A(e,W(.18,.1,.1,.03),P.amber,l*.6,3.1,s-.82,{noShadow:!0});A(e,W(.2,.14,.04,.02),P.tail,.45,2.05,s-.85,{noShadow:!0}),A(e,W(.2,.14,.04,.02),P.tail,-.45,2.05,s-.85,{noShadow:!0}),A(e,at(.1,.1,.7),P.dark,0,.9,-1.55),en(e,0,1,-1.62,!0,"AD 45 TR"),i.parts.arms=new Vt;let r=i.parts.arms;r.position.set(0,1.55,.35),e.add(r);for(let l of[-1,1])A(r,at(.09,.16,2.9),P.chrome,l*.53,0,1.45),A(e,W(.1,.5,.26,.03),P.chrome,l*.53,1.35,.35);A(r,at(1.1,.1,.1),P.chrome,0,-.02,1.3);let a=new Vt;a.position.set(0,0,2.9),r.add(a);let o=1.8;A(a,W(o,.07,.95,.03),P.grey,0,-.28,.45),A(a,W(o,.62,.07,.03),P.grey,0,.03,-0),A(a,W(o,.18,.07,.02),P.grey,0,-.1,.9,{rx:.5});for(let l of[-1,1])A(a,W(.06,.5,.95,.02),P.grey,l*(o/2-.03),-.04,.45);for(let l=0;l<6;l++)A(a,at(.13,.05,.16),P.chrome,-.75+l*.3,-.31,.99,{noShadow:!0});i.parts.bk=a,i.anchor={roof:{y:3.17,z:s,w:1,len:1.2},front:{z:2.55,y:1,w:1},rear:{z:-1.7,y:2.2,w:1},hood:{y:1.9,z:1.25}}},excavator(i,t){let e=i.body,n=t.W;A(e,W(n-.5,.5,5.4,.1),P.dark,0,1,0),A(e,W(n-.1,.5,.2,.05),i.paint,0,.62,3.1),A(e,W(n+.1,.42,.18,.05),P.chrome,0,.5,3.2);for(let u of[-1,1])A(e,at(.1,.1,.5),P.dark,u*.9,.6,3),ci(e,u*.9,1.05,3,.3,.2),yi(e,u*.95,1,-2.78,.3,.2);en(e,0,.85,-2.82,!0,"AD 77 EX");let s=new Vt;s.position.set(0,1.25,-.1),e.add(s),A(s,new Rt(1,1.1,.22,24),P.grey,0,.11,0),A(s,W(2.35,.26,3.3,.08),i.paint,0,.35,-.4),A(s,W(2,1,1,.12),P.dark,0,.98,-1.55),A(s,W(1.5,.75,1.5,.1),i.paint,-.2,.85,-.45);for(let u=0;u<5;u++)A(s,at(1.2,.03,.05),P.trim,-.2,1+u*0,-1+u*0-0,{noShadow:!0});let r=.7,a=.7;for(let u of[-.5,.5])for(let d of[-.55,.55])A(s,at(.06,1.35,.06),P.dark,r+u*.9,1.25,a+d);A(s,W(1.15,.09,1.35,.04),i.paint,r,1.95,a),A(s,at(1,1.1,.03),i.glass,r,1.4,a+.57,{noShadow:!0,rx:.1}),A(s,at(.03,1,.95),i.glass,r+.5,1.4,a,{noShadow:!0}),A(s,at(.03,1,.95),i.glass,r-.5,1.4,a,{noShadow:!0}),A(s,at(1,1,.03),i.glass,r,1.4,a-.57,{noShadow:!0}),Hn(s,r,.78,a-.15,P.seat,.5),qi(s,r,.78,a-.15,!0,.95),A(s,new Ze(.16,.02,6,16),P.trim,r,1.25,a+.3,{noShadow:!0,rx:-1}),A(s,W(.25,.1,.1,.03),P.amber,r,2.05,a-.4,{noShadow:!0}),A(s,new Rt(.05,.05,.9,8),P.chrome,-.8,1.55,-.25);let o=new Vt;o.position.set(-.55,.75,1.15),s.add(o),A(o,W(.42,.5,3.3,.08),i.paint,0,0,1.65),A(o,new Rt(.2,.2,.55,14).rotateZ(Math.PI/2),P.dark,0,0,0);let l=new Vt;l.position.set(0,0,3.3),o.add(l),A(l,new Rt(.17,.17,.5,14).rotateZ(Math.PI/2),P.dark,0,0,0),A(l,W(.3,.38,2.1,.07),i.paint,0,0,1.05);let c=new Vt;c.position.set(0,0,2.1),l.add(c),A(c,new Rt(.14,.14,.4,12).rotateZ(Math.PI/2),P.dark,0,0,0);let h=1.25;A(c,new Rt(.7,.7,h,20,1,!0,Math.PI*.5,Math.PI*1.1).rotateZ(Math.PI/2),P.grey,0,-.15,.35);for(let u of[-1,1])A(c,new hs(.7,14,Math.PI*.5,Math.PI*1.1).rotateY(Math.PI/2),P.grey,u*h/2,-.15,.35);for(let u=0;u<6;u++)A(c,at(.12,.14,.22),P.chrome,-.52+u*.21,-.82,.74,{noShadow:!0});i.parts.exTT=s,i.parts.boomE=o,i.parts.stickE=l,i.parts.bucketE=c,i.anchor={roof:{y:2,z:.7,w:.9,len:1},front:{z:3.3,y:.7,w:n},rear:{z:-2.85,y:2,w:n-.3},hood:{y:1.4,z:.5}}},angkot(i,t){let e=i.body,n=t.W;A(e,Xi([[-2.1,.36],[2.1,.36],[2.1,.98],[1.75,1.12],[1.2,1.95],[1,2.2],[-2.08,2.2],[-2.1,2]],n,.16),i.paint),A(e,W(n-.12,.08,.1,.03),P.trim,0,2.18,1),A(e,at(n-.2,.62,.04),i.glass,0,1.62,1.55,{rx:.62});for(let r of[-1,1])A(e,at(.05,.55,.62),i.glass,r*(n/2+.004),1.7,1),A(e,at(.05,.5,1.05),i.glass,r*(n/2+.004),1.7,-1.3);A(e,at(.05,.5,.9),i.glass,-(n/2+.004),1.7,.1);for(let r of[-1,1]);A(e,at(n-.3,.45,.04),i.glass,0,1.75,-2.1,{noShadow:!0});for(let r of[-1,1])A(e,at(.016,.18,4),P.amber,r*(n/2+.004),1.18,0,{noShadow:!0}),A(e,at(.016,.05,4),P.white,r*(n/2+.005),.95,0,{noShadow:!0});for(let r of[-1,1])A(e,W(.4,.12,2.2,.04),P.seat,r*(n/2-.35),.98,-1,{noShadow:!0});for(let r of[-1,1])A(e,W(.1,.5,2.2,.04),P.seat,r*(n/2-.12),1.3,-1,{noShadow:!0});Hn(e,n*.2,1,1),Hn(e,-n*.2,1,1),qi(e,-n*.2,1,1,!1),A(e,new Ze(.15,.02,6,18),P.trim,-n*.2,1.4,1.42,{noShadow:!0,rx:-1}),A(e,at(.03,1.4,1),P.trim,n/2+.004,1.3,.1,{noShadow:!0});let s=new Vt;s.position.set(n/2+.032,0,.1),e.add(s),A(s,W(.04,1.4,1,.03),i.paint,0,1.3,0),A(s,at(.03,.45,.8),i.glass,.018,1.65,0,{noShadow:!0}),A(s,W(.04,.04,.2,.01),P.chrome,.03,1.2,.35,{noShadow:!0}),i.parts.sdoor=s;for(let r of[1.35,.6])Ks(e,n,r,.45,2.1);A(e,W(n+.03,.26,.26,.09),P.chrome,0,.5,2.08),A(e,W(n+.03,.26,.26,.09),P.chrome,0,.5,-2.08);for(let r of[-1,1])ci(e,r*n*.34,.9,2.09,.3,.16),yi(e,r*(n/2-.12),1.15,-2.09,.16,.5);A(e,W(n*.5,.18,.06,.03),P.trim,0,.78,2.1,{noShadow:!0}),en(e,0,.55,-2.2,!0,"AD 1234 KT"),en(e,0,.5,2.22,!1,"AD 1234 KT"),_s(e,n,1.55,1.3,P.trim),xs(e,"ANGKOT 05",1.9,.42,n/2+.014,1.2,-1.15,{fg:"#ffffff"}),A(e,W(.7,.16,.22,.05),P.white,0,2.3,.7),i.anchor={roof:{y:2.2,z:-.3,w:n-.5,len:2.2},front:{z:2.1,y:.6,w:n-.2},rear:{z:-2.1,y:2,w:n-.3},hood:{y:1.1,z:1.7}}},pickup(i,t){let e=i.body,n=t.W;A(e,W(n,.62,1.9,.14),i.paint,0,.95,1.7),A(e,Xi([[-.95,.65],[1.1,.65],[1.1,1.2],[.75,1.3],[.4,1.95],[-.7,1.95],[-.95,1.8]],n-.02,.12),i.paint),A(e,Xi([[.4,1.25],[.2,1.88],[-.6,1.88],[-.85,1.25]],n-.08,.05,.03),i.glass),A(e,at(n-.2,.55,.04),i.glass,0,1.62,.92,{rx:.58}),Lp(e,{W:n-.1,y:1,sc:.8,fz:.4,dz:.8,dy:1.3,rz:-.35,hat:!1});for(let a of[.05,.78])Ks(e,n,a,.7,1.22);Ks(e,n,-.45,.7,1.22),$s(e,n,1.18,.55),$s(e,n,1.18,-.2);let s=1;A(e,W(n-.1,.1,2,.03),P.dark,0,s,-1.75);for(let a of[-1,1])A(e,W(.08,.5,2,.03),i.paint,a*(n/2-.05),s+.28,-1.75);A(e,W(n-.1,.5,.08,.03),i.paint,0,s+.28,-.8);for(let a=0;a<4;a++)A(e,at(n-.3,.012,.05),P.trim,0,s+.06,-2.5+a*.5,{noShadow:!0});let r=new Vt;r.position.set(0,s+.03,-2.76),e.add(r),A(r,W(n-.16,.5,.07,.03),i.paint,0,.27,-0),A(r,W(.3,.08,.04,.02),P.chrome,0,.42,-.05,{noShadow:!0}),i.parts.tgate=r,A(e,W(n+.03,.22,.24,.08),P.chrome,0,.62,2.72),A(e,W(n+.03,.22,.24,.08),P.chrome,0,.66,-2.78),A(e,W(n*.6,.38,.06,.03),P.trim,0,1,2.66);for(let a=-3;a<=3;a++)A(e,W(.04,.3,.04,.015),P.chrome,a*.12,1,2.69,{noShadow:!0});for(let a of[-1,1])ci(e,a*(n/2-.3),1,2.66,.34,.2),yi(e,a*(n/2-.12),1.2,-2.79,.12,.3);en(e,0,.62,2.84,!1,"AD 88 PK"),en(e,0,.7,-2.91,!0,"AD 88 PK"),_s(e,n,1.4,.78,P.trim),i.anchor={roof:{y:1.99,z:0,w:n-.5,len:1.1},front:{z:2.7,y:.65,w:n-.1},rear:{z:-2.7,y:1.5,w:n-.3},hood:{y:1.3,z:1.9}}},icecream(i,t){let e=i.body,n=t.W;A(e,Xi([[-2.2,.42],[2.2,.42],[2.2,1.02],[1.7,1.15],[1.3,1.9],[1.15,2.5],[-2.18,2.5],[-2.2,2.3]],n,.18),i.paint),A(e,at(n-.2,.7,.04),i.glass,0,1.72,1.55,{rx:.5});for(let o of[-1,1])A(e,at(.05,.6,.75),i.glass,o*(n/2+.004),1.8,.95);Hn(e,n*.2,1.05,1),Hn(e,-n*.2,1.05,1),qi(e,-n*.2,1.05,1,!1),A(e,new Ze(.15,.02,6,18),P.trim,-n*.2,1.45,1.4,{noShadow:!0,rx:-1}),A(e,at(.03,.85,1.7),P.trim,n/2+.004,1.6,-.55,{noShadow:!0}),A(e,W(.4,.07,1.9,.03),P.chrome,n/2+.12,1.14,-.55);let s=new Vt;s.position.set(n/2+.03,2.05,-.55),e.add(s);let r=new Dt({roughness:.8,map:(()=>{let o=document.createElement("canvas");o.width=64,o.height=64;let l=o.getContext("2d");for(let h=0;h<8;h++)l.fillStyle=h%2?"#ffffff":"#f27e9c",l.fillRect(h*8,0,8,64);let c=new En(o);return c.colorSpace=ze,c})()});A(s,W(.9,.04,1.85,.015),r,.45,0,0),A(s,W(.04,.12,1.85,.015),r,.9,-.05,0),i.parts.shutter=s;let a=new Dt({color:"#e4b36c",roughness:.8});A(e,new Rt(.42,.04,.9,14),a,0,2.95,-1.3),A(e,new Tn(.46,16,12),new Dt({color:"#f9b9cc",roughness:.6}),0,3.5,-1.3),A(e,new Tn(.38,16,12),new Dt({color:"#fff3dc",roughness:.6}),0,4,-1.3),A(e,new Tn(.09,10,8),new Dt({color:"#d63a4c",roughness:.4}),0,4.4,-1.3),A(e,new Rt(.1,.1,.22,10),P.dark,.7,2.63,.6,{noShadow:!0}),xs(e,"ES KRIM",2,.55,n/2+.014,1.12,-1.2,{fg:"#e0527a"}),A(e,at(.016,.07,4.2),P.white,-(n/2+.004),.78,0,{noShadow:!0}),A(e,at(.016,.07,4.2),P.white,n/2+.004,.78,0,{noShadow:!0}),Ks(e,n,1.3,.5,2),A(e,W(n+.03,.26,.26,.09),P.chrome,0,.52,2.2),A(e,W(n+.03,.26,.26,.09),P.chrome,0,.54,-2.2);for(let o of[-1,1])ci(e,o*n*.34,.92,2.21,.3,.16,!0),yi(e,o*(n/2-.12),1.2,-2.21,.16,.45);A(e,W(n*.5,.2,.06,.03),P.trim,0,.8,2.22,{noShadow:!0}),en(e,0,.58,-2.3,!0,"AD 9 ESKRIM"),en(e,0,.52,2.35,!1,"AD 9 ESKRIM"),_s(e,n,1.55,1.3,P.trim),i.anchor={roof:{y:2.5,z:.45,w:n-.6,len:.9},front:{z:2.25,y:.6,w:n-.2},rear:{z:-2.2,y:2.2,w:n-.3},hood:{y:1.1,z:1.8}}},racer(i,t){let e=i.body,n=t.W;A(e,Xi([[-2.3,.3],[2.3,.3],[2.3,.52],[1.7,.62],[.7,.88],[-.5,.95],[-1.5,.82],[-2.3,.8]],n,.14),i.paint),A(e,Xi([[-1,.9],[-.6,1.25],[.2,1.25],[.62,.9]],n-.7,.08,.04),i.glass),A(e,at(.42,.015,3.2),P.white,0,.9,.6,{noShadow:!0,rx:-.08});for(let r of[-1,1])A(e,at(.016,.1,1.5),P.white,r*(n/2+.004),.5,.3,{noShadow:!0}),A(e,W(.3,.03,.4,.01),P.trim,r*.45,.89,1,{noShadow:!0});xs(e,"7",.5,.45,n/2+.016,.68,-.5,{fg:"#ffffff",bg:"#e0527a"}),A(e,W(n+.2,.05,.5,.02),P.dark,0,.3,2.32),A(e,W(n+.05,.1,.1,.03),P.dark,0,.42,2.34),Hn(e,0,.5,-.15,P.seat,.5),qi(e,0,.5,-.15,!0,.85),A(e,new Ze(.13,.02,6,16),P.trim,0,.88,.3,{noShadow:!0,rx:-1.1});for(let r of[-1,1])ci(e,r*n*.33,.58,2.2,.32,.1),yi(e,r*n*.34,.66,-2.3,.34,.1),A(e,new Rt(.06,.06,.2,10).rotateX(Math.PI/2),P.chrome,r*.3,.42,-2.36);for(let r of[-1,1])A(e,at(.06,.45,.2),P.dark,r*.55,1,-2),A(e,W(.04,.36,.75,.02),i.paint,r*(n/2-.02),1.16,-2.1);A(e,W(n-.1,.05,.5,.02),i.paint,0,1.2,-2,{rx:-.1});let s=new Vt;s.position.set(0,1.28,-2.2),e.add(s),A(s,W(n-.14,.04,.3,.015),i.paint,0,0,.14),i.parts.flap=s,en(e,0,.45,-2.31,!0,"AD 7 RACE"),i.anchor={roof:{y:1.27,z:-.2,w:.7,len:.8},front:{z:2.3,y:.4,w:n-.2},rear:{z:-2.2,y:1.3,w:n-.4},hood:{y:.8,z:1.6}}},van(i,t){let e=i.body,n=t.W;A(e,Xi([[-2.8,.34],[2.8,.34],[2.8,.98],[2.35,1.16],[1.45,2.1],[1.1,2.4],[-2.78,2.4],[-2.8,2.2]],n,.18),i.paint),A(e,at(n-.2,.7,.04),i.glass,0,1.68,1.8,{rx:.64});for(let s of[-1,1])A(e,at(.05,.6,.85),i.glass,s*(n/2+.004),1.8,1.2),A(e,at(.05,.18,.4),i.glass,s*(n/2+.004),1.95,-2.55,{noShadow:!0}),A(e,at(.03,.04,.95),P.trim,s*(n/2+.006),2.13,1.2);Hn(e,n*.2,1.1,1.1),Hn(e,-n*.2,1.1,1.1),qi(e,-n*.2,1.1,1.1,!1),A(e,new Ze(.15,.02,6,18),P.trim,-n*.2,1.52,1.55,{noShadow:!0,rx:-1});for(let s of[-1,1])A(e,at(.016,.2,4),P.red,s*(n/2+.004),1.2,-.8,{noShadow:!0}),A(e,at(.016,.05,4),Dp,s*(n/2+.005),1.02,-.8,{noShadow:!0});for(let s of[1.85,.62,-.9])Ks(e,n,s,.45,2.3);$s(e,n,1.4,.3),$s(e,n,1.4,1.5),xs(e,"AMBULANS",2.1,.5,n/2+.014,1.85,-1.1,{fg:"#d96b66",cross:!0}),A(e,W(n+.03,.26,.26,.09),i.paint,0,.48,2.78),A(e,W(n+.03,.26,.26,.09),i.paint,0,.5,-2.78),A(e,W(n*.6,.1,.06,.03),P.trim,0,.42,2.92,{noShadow:!0}),A(e,W(n*.5,.2,.06,.03),P.trim,0,.82,2.81,{noShadow:!0}),A(e,at(n*.5,.03,.04),P.chrome,0,.82,2.84,{noShadow:!0});for(let s of[-1,1])ci(e,s*n*.37,.9,2.79,.34,.17),yi(e,s*(n/2-.1),1.2,-2.79,.16,.7);A(e,at(n-.36,1.46,.02),P.trim,0,1.46,-2.806,{noShadow:!0}),A(e,W(n-.5,.06,.5,.02),P.grey,0,.8,-2.55,{noShadow:!0}),A(e,W(.55,.12,1.5,.04),P.seat,0,.92,-2,{noShadow:!0}),i.parts.rdoors=[];for(let s of[-1,1]){let r=new Vt;r.position.set(s*(n/2-.2),1.46,-2.84),e.add(r);let a=n/2-.22;A(r,W(a,1.44,.05,.02),i.paint,-s*a/2,0,0),A(r,at(a*.55,.34,.012),i.glass,-s*a/2,.36,-.03,{noShadow:!0}),A(r,at(.03,.22,.03),P.chrome,-s*(a-.08),-.1,-.04,{noShadow:!0}),r.userData.s=s,i.parts.rdoors.push(r)}en(e,0,.55,-2.93,!0,"AD 118 CUN"),en(e,0,.5,2.935,!1,"AD 118 CUN"),_s(e,n,1.55,1.7,P.trim),i.anchor={roof:{y:2.4,z:-.4,w:n-.4,len:2.2},front:{z:2.85,y:.6,w:n-.2},rear:{z:-2.8,y:2.4,w:n-.3},hood:{y:1.1,z:2.3}}}},Rn=[{id:"mobil",name:"Mobil",icon:"\u{1F697}",build:"sedan",o:{L:4.4,W:1.8},R:.34,axles:[{z:1.35,steer:1},{z:-1.35}],paint:"#ee8b86",top:32,accel:15,defaults:{}},{id:"polisi",name:"Mobil Polisi",icon:"\u{1F693}",build:"sedan",o:{L:4.8,W:1.9,cop:!0},R:.35,axles:[{z:1.48,steer:1},{z:-1.48}],paint:"#f6f3ec",top:36,accel:17,defaults:{siren:"polisi"}},{id:"jeep",name:"Jip Offroad",icon:"\u{1F699}",build:"jeep",o:{W:1.85},R:.4,axles:[{z:1.2,steer:1},{z:-1.2}],paint:"#9fcb7c",top:27,accel:14,defaults:{wheel:"offroad",rack:!0,lamps:!0,bull:!0}},{id:"bus",name:"Bus",icon:"\u{1F68C}",build:"bus",o:{L:10.5,W:2.5},R:.52,axles:[{z:2.5,steer:1},{z:-3.1}],paint:"#f4cf7b",top:22,accel:8,defaults:{},feats:[{id:"door",icon:"\u{1F6AA}",name:"Buka / tutup pintu"}]},{id:"truk",name:"Truk",icon:"\u{1F69A}",build:"truck",arch:!1,o:{L:8.6,W:2.5},R:.52,axles:[{z:2.9,steer:1},{z:-1.3},{z:-2.65}],paint:"#86b6ec",top:21,accel:8.5,defaults:{},feats:[{id:"dump",icon:"\u23EB",name:"Bak naik / bongkar muatan"}]},{id:"pemadam",name:"Pemadam",icon:"\u{1F692}",build:"truck",arch:!1,aim:!0,o:{L:9,W:2.5,fire:!0},R:.52,axles:[{z:3,steer:1},{z:-1.9},{z:-3.2}],paint:"#ec7f78",top:23,accel:9,defaults:{siren:"pemadam"},feats:[{id:"ladder",icon:"\u{1FA9C}",name:"Tangga naik / turun"},{id:"ext",icon:"\u2194\uFE0F",name:"Tangga panjang / pendek"},{id:"spray",icon:"\u{1F4A6}",name:"Semprot air"}]},{id:"ambulans",name:"Ambulans",icon:"\u{1F691}",build:"van",o:{W:2},R:.4,axles:[{z:1.85,steer:1},{z:-1.75}],paint:"#f6f3ec",top:30,accel:13,defaults:{siren:"ambulans"},feats:[{id:"door",icon:"\u{1F6AA}",name:"Buka / tutup pintu belakang"}]},{id:"traktor",name:"Traktor",icon:"\u{1F69C}",build:"tractor",arch:!1,o:{W:1.7,L:4.4},R:.95,axles:[{z:1.55,steer:1,k:.55},{z:-.6}],paint:"#8fcf9e",top:17,accel:11,defaults:{},feats:[{id:"arm",icon:"\u2B06\uFE0F",name:"Lengan bucket naik / turun"},{id:"curl",icon:"\u{1FAA3}",name:"Bucket menuang / menggaruk"}]},{id:"ekskavator",name:"Ekskavator",icon:"\u{1F3D7}\uFE0F",build:"excavator",arch:!1,aim:!0,o:{W:2.5,L:6},R:.7,axles:[{z:2,steer:1},{z:-2}],paint:"#f6d46a",top:14,accel:8,defaults:{},feats:[{id:"xboom",icon:"\u{1F4AA}",name:"Boom naik / turun"},{id:"xstick",icon:"\u{1F9BE}",name:"Lengan tekuk / lurus"},{id:"xbucket",icon:"\u26CF\uFE0F",name:"Bucket menggali / menuang"}]},{id:"molen",name:"Truk Molen",icon:"\u{1F69B}",build:"truck",arch:!1,o:{L:8.6,W:2.5,kind:"mixer"},R:.52,axles:[{z:2.9,steer:1},{z:-1.3},{z:-2.65}],paint:"#f0b97a",top:20,accel:8,defaults:{},feats:[{id:"drum",icon:"\u{1F300}",name:"Drum berputar / berhenti"},{id:"chute",icon:"\u{1F9F1}",name:"Corong tuang beton"}]},{id:"derek",name:"Mobil Derek",icon:"\u{1F6FB}",build:"truck",arch:!1,o:{L:8.2,W:2.5,kind:"tow"},R:.52,axles:[{z:2.9,steer:1},{z:-1.7}],paint:"#f6f3ec",top:24,accel:10,defaults:{siren:"kuning"},feats:[{id:"tboom",icon:"\u{1F3D7}\uFE0F",name:"Boom naik / turun"},{id:"hook",icon:"\u{1FA9D}",name:"Kait turun / naik"}]},{id:"angkot",name:"Angkot",icon:"\u{1F690}",build:"angkot",o:{W:1.8,L:4.2},R:.36,axles:[{z:1.3,steer:1},{z:-1.3}],paint:"#79c28a",top:29,accel:13,defaults:{},feats:[{id:"door",icon:"\u{1F6AA}",name:"Buka / tutup pintu geser"}]},{id:"bustingkat",name:"Bus Tingkat",icon:"\u{1F68D}",build:"bus",o:{L:10.5,W:2.5,deck:!0},R:.52,axles:[{z:2.5,steer:1},{z:-3.1}],paint:"#ee8b86",top:20,accel:7.5,defaults:{},feats:[{id:"door",icon:"\u{1F6AA}",name:"Buka / tutup pintu"}]},{id:"pickup",name:"Pickup",icon:"\u{1F6FB}",build:"pickup",o:{W:1.95,L:5.5},R:.42,axles:[{z:1.7,steer:1},{z:-1.6}],paint:"#86b6ec",top:31,accel:14,defaults:{wheel:"offroad",bull:!0},feats:[{id:"door",icon:"\u{1F6FB}",name:"Buka / tutup bak belakang"}]},{id:"sampah",name:"Truk Sampah",icon:"\u{1F5D1}\uFE0F",build:"truck",arch:!1,o:{L:8.6,W:2.5,kind:"garbage"},R:.52,axles:[{z:2.9,steer:1},{z:-1.6}],paint:"#9ad0a6",top:21,accel:9,defaults:{},feats:[{id:"lift",icon:"\u267B\uFE0F",name:"Angkat tong sampah / turunkan"}]},{id:"eskrim",name:"Mobil Es Krim",icon:"\u{1F366}",build:"icecream",o:{W:2,L:4.4},R:.38,axles:[{z:1.55,steer:1},{z:-1.5}],paint:"#f9c6d4",top:24,accel:11,defaults:{},feats:[{id:"door",icon:"\u{1F366}",name:"Buka / tutup jendela jualan"},{id:"music",icon:"\u{1F3B5}",name:"Musik es krim"}]},{id:"balap",name:"Mobil Balap",icon:"\u{1F3CE}\uFE0F",build:"racer",o:{W:2,L:4.6},R:.34,axles:[{z:1.5,steer:1},{z:-1.45}],paint:"#ee8b86",top:46,accel:22,defaults:{wheel:"sport",spoiler:!1},feats:[{id:"drs",icon:"\u26A1",name:"Sayap DRS terbuka / tertutup"}]}],X1={none:{name:"Tanpa",icon:"\u{1F6AB}"},polisi:{name:"Polisi",icon:"\u{1F6A8}",a:"#ff1f1f",b:"#1f5bff"},kuning:{name:"Kuning",icon:"\u{1F7E1}",a:"#ffb000",b:"#ffb000"},ambulans:{name:"Ambulans",icon:"\u{1F691}",a:"#ff2a2a",b:"#ffffff"},pemadam:{name:"Pemadam",icon:"\u{1F692}",a:"#ff2a2a",b:"#ff2a2a"}},q1={terang:{name:"Terang",color:"#9dbdd3",op:.42},gelap:{name:"Gelap",color:"#1a2630",op:.86},biru:{name:"Biru",color:"#5b86bf",op:.62}},zc=class{constructor(){this.group=new Vt,this.body=new Vt,this.group.add(this.body),this.paint=new Gs({color:"#ee8b86",metalness:.12,roughness:.4,clearcoat:.7,clearcoatRoughness:.15}),this.cargo=new Dt({color:"#e3e8ef",roughness:.6,metalness:.05}),this.glass=new Gs({color:"#8fb0c8",metalness:.15,roughness:.05,transparent:!0,opacity:.45,depthWrite:!1}),this.opt={paint:"#ee8b86",wheel:"std",rim:"chrome",siren:"none",rack:!1,bull:!1,spoiler:!1,lamps:!1,flag:!1,tint:"terang"},this.def=Rn[0],this.wheels=[],this.lampMats=[],this.sirenA=null,this.sirenB=null,this.sirenLight=null,this.flagMesh=null,this.night=!1,this.braking=!1,this.parts={},this._resetState(),this.dumping=!1,this.rebuild()}setType(t){let e=Rn.find(s=>s.id===t)||Rn[0];this.def=e;let n={paint:e.paint,wheel:"std",rim:this.opt.rim,siren:"none",rack:!1,bull:!1,spoiler:!1,lamps:!1,flag:this.opt.flag,tint:this.opt.tint};this.opt=Object.assign(n,e.defaults),this._resetState(),this.rebuild()}set(t,e){this.opt[t]=e,this.rebuild()}clear(){for(let t of[this.body,...this.wheels.map(e=>e.pivot)])t.traverse(e=>{e.geometry&&!e.geometry.userData.shared&&e.geometry.dispose()});for(;this.body.children.length;)this.body.remove(this.body.children[0]);for(let t of this.wheels)this.group.remove(t.pivot);this.wheels=[];for(let t of this.fenders||[])this.group.remove(t),t.geometry.dispose();this.fenders=[];for(let t of this.discs||[])this.group.remove(t);this.discs=[]}get wheelR(){return this._r||this.def.R*kc[this.opt.wheel].scale}get lift(){return this._lift||0}get axleZ(){return this._zs||this.def.axles.map(t=>t.z)}_layout(){let t=this.def,e=this.anchor,n=kc[this.opt.wheel].scale,s=t.R*n,r;for(let a=0;a<40;a++){r=t.axles.map(h=>h.z);let o=h=>s*(t.axles[h].k||1);for(let h=1;h<r.length;h++){let u=1.15*(o(h-1)+o(h))+.12;r[h-1]-r[h]<u&&(r[h]=r[h-1]-u)}let l=r[0]+1.13*o(0)<=(e.wellFront!==void 0?e.wellFront:e.front.z+.3),c=r[r.length-1]-1.13*o(r.length-1)>=e.rear.z-.3;if(l&&c||s<=t.R*1.001)break;s=Math.max(t.R,s*.95)}this._r=s,this._zs=r,this._lift=2*(s-t.R)}_resetState(){let t={arm:.5,curl:.5,xboom:.35,xstick:.55,xbucket:.5,tboom:.12,hook:0,lift:0,drs:0};this.st=Object.assign({ladder:0,ext:0,spray:!1,dump:0,door:0,yaw:0,drum:1,chute:0,music:!1},t),this.cur=Object.assign({ladder:0,ext:0,dump:0,door:0,yaw:0,dumped:0,chute:0},t),this._dt=0,this._pose=Object.keys(t)}featOn(t){let e=this.def.feats&&this.def.feats[t];if(!e)return!1;let n=this.st;return this._pose.includes(e.id)?n[e.id]>.7:e.id==="music"?!!n.music:e.id==="ladder"?!!n.ladder:e.id==="ext"?!!n.ext:e.id==="spray"?n.spray:e.id==="dump"?!!n.dump:e.id==="drum"?!!n.drum:e.id==="chute"?!!n.chute:!!n.door}toggle(t){let e=this.def.feats&&this.def.feats[t];if(!e)return null;let n=this.st;if(this._pose.includes(e.id))return n[e.id]=n[e.id]>.7?0:1,e.name.split(" / ")[n[e.id]>.5?0:1];switch(e.id){case"music":return n.music=!n.music,n.music?"Musik es krim \u{1F3B5}":"Musik berhenti";case"drum":return n.drum=n.drum?0:1,n.drum?"Drum berputar":"Drum berhenti";case"chute":return n.chute=n.chute?0:1,n.chute?"Corong turun, beton keluar":"Corong naik";case"ladder":return n.ladder=n.ladder?0:1,n.ladder||(n.ext=0,n.yaw=0),n.ladder?"Tangga naik":"Tangga turun";case"ext":return n.ladder?(n.ext=n.ext?0:1,n.ext?"Tangga memanjang":"Tangga memendek"):(n.ladder=1,n.ext=1,"Tangga naik lalu memanjang");case"spray":return n.spray=!n.spray,n.spray?"Air menyembur \u{1F4A6}":"Air berhenti";case"dump":return n.dump=n.dump?0:1,n.dump?"Bak naik, muatan dibongkar":"Bak turun";default:return n.door=n.door?0:1,n.door?"Pintu terbuka":"Pintu tertutup"}}aim(t,e){(this.st.ladder||this.parts.exTT)&&(this.st.yaw=Math.max(-1.25,Math.min(1.25,this.st.yaw+t*e*.8)))}sprayAim(t,e){let n=this.parts;if(!this.st.spray||!(n.tipMuz||n.bMuz))return!1;let s=this.cur.ladder>.5&&n.tipMuz?n.tipMuz:n.bMuz;return this.group.updateMatrixWorld(!0),s.getWorldPosition(t),e.set(0,0,1).transformDirection(s.matrixWorld),!0}_anim(t){let e=this.parts,n=this.st,s=this.cur,r=(l,c,h)=>{let u=c-s[l];s[l]+=Math.max(-h*t,Math.min(h*t,u))},a=l=>l*l*(3-2*l),o=l=>Math.max(0,Math.min(1,l));if(this.dumping=!1,e.lad){r("ext",n.ext&&s.ladder>.97?1:0,.3),r("yaw",s.ladder>.6?n.yaw:0,1),r("ladder",n.ladder||s.ext>.02||Math.abs(s.yaw)>.03?1:0,.45),e.lad.rotation.x=-a(s.ladder)*.95,e.tt.rotation.y=s.yaw;let l=a(s.ext);e.s2.position.z=l*3.7,e.s3.position.z=l*7.2}if(e.bed){r("dump",n.dump?1:0,.28),s.dump>.95?this._dt=1:s.dump<.05&&(this._dt=0);let l=s.dumped;r("dumped",this._dt,.55),this.dumping=this._dt===1&&s.dump>.9&&s.dumped<.97;let c=a(s.dump)*.85;e.bed.rotation.x=-c,e.gate.rotation.x=a(o((s.dump-.2)/.3))*1.2;let h=e.load.userData.base,u=s.dumped;e.load.scale.set(h.x,h.y*(1-.85*u),h.z*(1-.35*u)),e.load.position.z=2.5-u*1.3;let d=e.hinge,f=e.hydA,m=e.hydB,x=d.y+f.z*Math.sin(c),p=d.z+f.z*Math.cos(c),g=0,_=x-m.y,v=p-m.z,y=Math.hypot(_,v);e.hyd.position.copy(m),e.hyd.quaternion.setFromUnitVectors(new F(0,0,1),new F(g,_/y,v/y));let b=Math.min(.95,y-.1),E=Math.min(y-.05,Math.max(.4,y-.6));e.hOut.scale.z=b,e.hOut.position.z=b/2,e.hIn.scale.z=E,e.hIn.position.z=y-E/2}for(let l of this._pose)r(l,n[l],l==="hook"?.6:.55);if(e.arms&&(e.arms.rotation.x=.3-1.05*a(s.arm),e.bk.rotation.x=-e.arms.rotation.x+(-.35+1.3*a(s.curl))),e.exTT&&(r("yaw",n.yaw,1.3),e.exTT.rotation.y=s.yaw,e.boomE.rotation.x=-(.15+.85*a(s.xboom)),e.stickE.rotation.x=.2+1.9*a(s.xstick),e.bucketE.rotation.x=-1.5+2.1*a(s.xbucket)),e.spin&&(r("chute",n.chute?1:0,.8),e.spin.rotation.z+=t*(n.drum?n.chute?2.4:1.5:0),e.chute.rotation.x=1.35-1.65*a(s.chute)),e.boom){e.boom.rotation.x=.08+.9*a(s.tboom),e.cab.rotation.x=-e.boom.rotation.x;let l=e.boom.position.y+3.62*Math.sin(e.boom.rotation.x),c=.35+(Math.max(.45,Math.min(2.7,l-.4))-.35)*a(s.hook);e.cable.scale.y=c,e.cable.position.y=-c/2,e.hook.position.y=-c-.1}if(e.tgate&&(r("door",n.door?1:0,1.2),e.tgate.rotation.x=-a(s.door)*1.55),e.shutter&&(r("door",n.door?1:0,1.1),e.shutter.rotation.z=-Math.PI/2+a(s.door)*1.85),e.flap&&(e.flap.rotation.x=-a(s.drs)*.65),e.glift&&(e.glift.rotation.x=-.5+2.75*a(s.lift),e.gbin.rotation.x=2.3*a(o((s.lift-.55)/.4)),e.hlid.rotation.x=-1.25*a(o((s.lift-.45)/.3))),e.sdoor&&(r("door",n.door?1:0,1),e.sdoor.position.z=.1-a(s.door)*1.05),e.doors){r("door",n.door?1:0,1.1);for(let l of e.doors)l.rotation.y=-l.userData.s*a(s.door)*1.75}if(e.rdoors){r("door",n.door?1:0,.9);for(let l of e.rdoors)l.rotation.y=-l.userData.s*a(s.door)*1.9}}pourPoint(t){return!this.parts.chuteTip||!this.st.chute||this.cur.chute<.95?!1:(this.group.updateMatrixWorld(!0),this.parts.chuteTip.getWorldPosition(t),!0)}dumpPoint(t){return this.dumping?(t.set(0,1.5,-4.5),this.body.localToWorld(t),!0):!1}rebuild(){this.clear();let t=this.def,e=this.opt;this.paint.color.set(e.paint),this.cargo.color.set(e.paint).lerp(new Ot("#ffffff"),.7);let n=q1[e.tint];this.glass.color.set(n.color),this.glass.opacity=n.op,this.parts={},W1[t.build](this,t.o);let s=this.anchor;this._layout(),this.body.position.y=this.lift;let r=s.roof.y,a=r,o=s.roof.w;if(e.rack){let h=Math.max(1.2,s.roof.len*1.3),u=o*.92;for(let d of[-1,1])A(this.body,at(.05,.05,h),P.dark,d*u/2,r+.12,s.roof.z);for(let d=0;d<=4;d++)A(this.body,at(u,.05,.05),P.dark,0,r+.12,s.roof.z-h/2+h*d/4);for(let d of[-1,1])for(let f of[-1,1])A(this.body,at(.05,.12,.05),P.dark,d*u/2,r+.06,s.roof.z+f*h/2);A(this.body,W(u*.55,.28,h*.4,.05),P.dark,0,r+.28,s.roof.z-h*.2),a=r+.14}if(e.siren!=="none"){let h=X1[e.siren],u=Math.min(o,1.2);A(this.body,W(u,.07,.3,.03),P.dark,0,a+.04,s.roof.z+.1);let d=new Dt({color:h.a,emissive:h.a,emissiveIntensity:.2,roughness:.2,transparent:!0,opacity:.95}),f=new Dt({color:h.b,emissive:h.b,emissiveIntensity:.2,roughness:.2,transparent:!0,opacity:.95});A(this.body,W(u*.47,.13,.26,.05),d,-u*.25,a+.12,s.roof.z+.1,{noShadow:!0}),A(this.body,W(u*.47,.13,.26,.05),f,u*.25,a+.12,s.roof.z+.1,{noShadow:!0}),this.sirenA=d,this.sirenB=f,this.sirenCol=[new Ot(h.a),new Ot(h.b)],this.sirenPos=[-u*.25,u*.25],a+=.19}else this.sirenA=this.sirenB=null;if(e.lamps){let h=o*.9,u=s.roof.z+s.roof.len*.5;A(this.body,W(h,.1,.12,.03),P.dark,0,(e.rack?r+.18:r)+.07,u);for(let d=0;d<5;d++)A(this.body,new Rt(.06,.06,.05,10).rotateX(Math.PI/2),P.head,-h/2*.8+d*h*.8/4,(e.rack?r+.18:r)+.07,u+.08,{noShadow:!0})}if(e.bull){let h=s.front,u=h.w*.86,d=h.z+.14;for(let f of[-1,1])A(this.body,new Rt(.04,.04,.62,8),P.chrome,f*u/2,h.y+.15,d);A(this.body,new Rt(.04,.04,u,8).rotateZ(Math.PI/2),P.chrome,0,h.y+.46,d),A(this.body,new Rt(.04,.04,u,8).rotateZ(Math.PI/2),P.chrome,0,h.y-.14,d),A(this.body,new Rt(.035,.035,.6,8),P.chrome,0,h.y+.15,d);for(let f of[-1,1])A(this.body,at(.05,.05,.16),P.chrome,f*u/2,h.y+.46,d-.08)}if(e.spoiler){let h=s.rear,u=h.w*.95;for(let d of[-1,1])A(this.body,at(.06,.2,.08),P.dark,d*u*.36,h.y+.1,h.z);A(this.body,W(u,.05,.34,.02),this.paint,0,h.y+.22,h.z-.02,{rx:-.1});for(let d of[-1,1])A(this.body,at(.03,.14,.38),this.paint,d*u/2,h.y+.22,h.z-.02)}if(this.flagMesh=null,e.flag){let h=s.roof.w*.46,u=s.roof.z-s.roof.len*.4,d=a;A(this.body,new Rt(.012,.012,.95,6),P.chrome,h,d+.47,u,{noShadow:!0});let f=new kn(.42,.28).translate(.21,0,0),m=document.createElement("canvas");m.width=60,m.height=40;let x=m.getContext("2d");x.fillStyle="#e8112d",x.fillRect(0,0,60,20),x.fillStyle="#fff",x.fillRect(0,20,60,20);let p=new En(m);p.colorSpace=ze;let g=new zt(f,new Zn({map:p,side:An,toneMapped:!1}));g.position.set(h,d+.82,u),this.body.add(g),this.flagMesh=g}let l=this.wheelR,c=kc[e.wheel];for(let h=0;h<t.axles.length;h++)for(let u of[-1,1]){let d={z:this._zs[h],steer:t.axles[h].steer},f=l*(t.axles[h].k||1),m=c.tireW*Math.min(1.6,.8+f*.5),x=t.o.W/2+.03-m/2,p=new Vt;p.position.set(u*x,f,d.z);let g=Up(f,e.wheel,e.rim);u<0&&(g.rotation.y=Math.PI*0),p.add(g),this.group.add(p),this.wheels.push({pivot:p,spin:g,steer:!!d.steer,r:f});let _=m+.1,v=new zt(new Rt(f*1.13,f*1.13,_,24,1,!0,0,Math.PI).rotateZ(Math.PI/2),this.paint.clone?this.paint:this.paint);if(v.material=this.paint,v.material.side=An,v.position.set(u*x,f,d.z),v.castShadow=!0,this.group.add(v),this.fenders=this.fenders||[],this.fenders.push(v),t.arch!==!1){let y=new zt(new hs(f*1.2,22,0,Math.PI),P.trim);y.rotation.y=u*Math.PI/2,y.position.set(u*(t.o.W/2+.006),f,d.z),this.group.add(y),this.discs.push(y)}}this.lampsReady=!0,this.applyNight(),this._anim(0)}applyNight(){P.head.emissiveIntensity=this.night?3.2:.35,P.tail.emissiveIntensity=this.braking?3.2:this.night?1.2:.35}update(t,e,n,s,r,a,o){this._anim(t),(a!==this.night||o!==this.braking)&&(this.night=a,this.braking=o,this.applyNight());for(let l of this.wheels)l.spin.rotation.x+=e/l.r*t,l.steer&&(l.pivot.rotation.y=n*.5);if(this.sirenA){let l=r?Math.sin(s*14)>0:null;this.sirenA.emissiveIntensity=l===null?.2:l?4:.15,this.sirenB.emissiveIntensity=l===null?.2:l?.15:4}this.flagMesh&&(this.flagMesh.rotation.y=Math.sin(s*9)*.35-.2-Math.min(.8,Math.abs(e)*.03))}sirenPhase(t){return Math.sin(t*14)>0?0:1}};function Fp(i=4.2){let t=new Vt,e=new Vt;t.add(e);let n=i+1.1;e.position.y=n;let s=new Dt({color:"#f4f7fb",roughness:.45,metalness:.35}),r=new Dt({color:"#4a5568",roughness:.5,metalness:.4}),a=[],o=[],l=["#ff5d73","#ffb347","#ffe066","#6ee7a8","#5ec8ff","#a78bfa","#ff8fd0"];for(let _ of[-.45,.45]){let v=new zt(new Ze(i,.09,8,72),s);v.position.z=_,v.castShadow=!0,e.add(v);let y=new zt(new Ze(i*.55,.06,8,48),s);y.position.z=_,e.add(y)}let c=16,h=new Rt(.045,.045,i,6);for(let _=0;_<c;_++){let v=_/c*Math.PI*2;for(let b of[-.45,.45]){let E=new zt(h,s);E.position.set(Math.cos(v)*i/2,Math.sin(v)*i/2,b),E.rotation.z=v-Math.PI/2,e.add(E)}let y=new zt(new Rt(.03,.03,.9,5).rotateX(Math.PI/2),s);y.position.set(Math.cos(v)*i,Math.sin(v)*i,0),e.add(y)}let u=new Tn(.1,8,6);for(let _=0;_<48;_++){let v=_/48*Math.PI*2,y=new Dt({color:"#222",emissive:new Ot(l[_%l.length]),emissiveIntensity:1.6});a.push(y);for(let b of[-.6,.6]){let E=new zt(u,y);E.position.set(Math.cos(v)*(i+.14),Math.sin(v)*(i+.14),b),e.add(E)}}let d=[];for(let _=0;_<c;_++){let v=_/c*Math.PI*2,y=new Vt;y.position.set(Math.cos(v)*i,Math.sin(v)*i,0),e.add(y);let b=new Dt({color:l[_%l.length],roughness:.4,metalness:.1});o.push(b);let E=new zt(new Rt(.02,.02,.5,4),r);E.position.y=-.2,y.add(E);let M=new zt(new je(.78,.5,.8),b);M.position.y=-.62,M.castShadow=!0,y.add(M);let S=new zt(new Rt(.3,.46,.18,10),s);S.position.y=-.3,y.add(S);let I=new zt(new je(.62,.26,.84),new Dt({color:"#bfe6ff",roughness:.1,transparent:!0,opacity:.7}));I.position.y=-.58,y.add(I),d.push(y)}let f=new zt(new Rt(.4,.4,1.3,16).rotateX(Math.PI/2),r);e.add(f);for(let _ of[-1,1])for(let v of[-.75,.75]){let y=Math.hypot(n,2.6),b=new zt(new Rt(.12,.16,y,8),s);b.position.set(_*1.3,n/2,v),b.rotation.z=-_*Math.atan2(2.6,n),b.castShadow=!0,t.add(b)}let m=new zt(new Rt(i*.95,i*1.05,.35,32),new Dt({color:"#d9d2c5",roughness:.8}));m.position.y=.17,m.receiveShadow=!0,t.add(m);let x=new zt(new Ze(i*.95,.07,8,48).rotateX(Math.PI/2),new Dt({color:"#222",emissive:new Ot("#ffe066"),emissiveIntensity:2}));x.position.y=.36,t.add(x);let p=.25,g=0;return t.userData.update=(_,v,y)=>{p+=((y?1.2:.22)-p)*Math.min(1,2*_),e.rotation.z-=p*_;for(let E of d)E.rotation.z=-e.rotation.z;g+=_*(y?7:2.4),a.forEach((E,M)=>{E.emissiveIntensity=.5+1.8*(.5+.5*Math.sin(g+M*.55))}),x.material.emissiveIntensity=1.3+Math.sin(v*3)*.8},t.userData.height=n+i+.6,t}var It=null,Dn=null,Ou=null,Yi=null,Bu=null,js=null,Kr=null,Hc=null,ku=!1,Op=.7;function Y1(){let i=It.sampleRate*2,t=It.createBuffer(1,i,It.sampleRate),e=t.getChannelData(0);for(let n=0;n<i;n++)e[n]=Math.random()*2-1;return t}var ve={get ready(){return!!It},init(){if(It){It.state==="suspended"&&It.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;It=new i,Dn=It.createGain(),Dn.gain.value=ku?0:Op*.6,Dn.connect(It.destination),Hc=Y1();let t=It.createOscillator(),e=It.createOscillator(),n=It.createOscillator();t.type="sawtooth",e.type="square",n.type="triangle";let s=It.createBiquadFilter();s.type="lowpass",s.frequency.value=500,s.Q.value=2;let r=It.createGain();r.gain.value=0;let a=It.createGain(),o=It.createGain(),l=It.createGain();a.gain.value=.5,o.gain.value=.3,l.gain.value=.35;let c=It.createWaveShaper(),h=new Float32Array(256);for(let Z=0;Z<256;Z++){let X=Z/128-1;h[Z]=Math.tanh(X*3.2)}c.curve=h;let u=It.createBiquadFilter();u.type="lowpass",u.frequency.value=900,u.Q.value=.7;let d=It.createGain();d.gain.value=.7;let f=It.createOscillator();f.type="sine",f.frequency.value=8;let m=It.createGain();m.gain.value=.3,f.connect(m),m.connect(d.gain),t.connect(a),e.connect(o),n.connect(l),a.connect(s),o.connect(s),l.connect(s),s.connect(c),c.connect(u),u.connect(d),d.connect(r),r.connect(Dn),t.start(),e.start(),n.start(),f.start(),Yi={o1:t,o2:e,o3:n,lp:s,lp2:u,g:r,lfo:f,lg2:m};let x=It.createBufferSource();x.buffer=Hc,x.loop=!0;let p=It.createBiquadFilter();p.type="bandpass",p.frequency.value=700,p.Q.value=.6;let g=It.createGain();g.gain.value=0,x.connect(p),p.connect(g),g.connect(Dn),x.start(),Bu={bp:p,g};let _=It.createBufferSource();_.buffer=Hc,_.loop=!0;let v=It.createBiquadFilter();v.type="bandpass",v.frequency.value=2200,v.Q.value=.5;let y=It.createGain();y.gain.value=0,_.connect(v),v.connect(y),y.connect(Dn),_.start(),Ou={g:y};let b=It.createOscillator();b.type="triangle",b.frequency.value=900;let E=It.createOscillator();E.type="sine",E.frequency.value=1;let M=It.createGain();M.gain.value=300,E.connect(M),M.connect(b.frequency);let S=It.createGain();S.gain.value=0;let I=It.createBiquadFilter();I.type="lowpass",I.frequency.value=3200,b.connect(I),I.connect(S),S.connect(Dn),b.start(),E.start(),js={so:b,lfo:E,lg:M,g:S};let C=It.createOscillator(),N=It.createOscillator(),k=It.createOscillator();C.type=N.type="square",k.type="sawtooth";let H=It.createBiquadFilter();H.type="lowpass",H.frequency.value=1800,H.Q.value=1.2;let D=It.createGain();D.gain.value=0;let q=It.createGain();q.gain.value=.5,C.connect(H),N.connect(H),k.connect(q),q.connect(H),H.connect(D),D.connect(Dn),C.start(),N.start(),k.start(),Kr={h1:C,h2:N,h3:k,hf:H,g:D}},setMuted(i){ku=i,Dn&&Dn.gain.setTargetAtTime(i?0:Op*.6,It.currentTime,.05)},get muted(){return ku},engine(i,t,e,n){if(!It)return;let s=It.currentTime,r=5,a=Math.min(.999,i)*r,o=Math.floor(a),l=a-o,c=.18+.82*(.25+.75*l)*(o===0?.8+.2*l:1)*(.55+.45*Math.min(1,i*2.5))*(t>.05?1:.8),h=n==="bus"||n==="truk"||n==="pemadam",f=(h?34:44)+c*(h?90:150);Yi.o1.frequency.setTargetAtTime(f,s,.05),Yi.o2.frequency.setTargetAtTime(f*.5,s,.05),Yi.o3.frequency.setTargetAtTime(f*1.5,s,.05),Yi.lp.frequency.setTargetAtTime(280+c*900+t*400,s,.08),Yi.lp2.frequency.setTargetAtTime(500+c*900+t*500,s,.08),Yi.lfo.frequency.setTargetAtTime((h?5:7)+c*(h?14:20),s,.08),Yi.lg2.gain.setTargetAtTime(.22+.16*t,s,.08),Yi.g.gain.setTargetAtTime(.1+.2*t+.06*c,s,.06),Bu.bp.frequency.setTargetAtTime(e?400:500+i*1400,s,.1),Bu.g.gain.setTargetAtTime(Math.min(.28,i*.2+(e?Math.min(.12,i*.3):0)),s,.1)},siren(i,t){if(!It)return;let e=It.currentTime;if(!i){js.g.gain.setTargetAtTime(0,e,.08);return}let n={polisi:["sine",3.4,380,1050],ambulans:["square",1.25,160,820],pemadam:["sine",.5,520,950],kuning:["square",2.2,260,1250]}[t]||["sine",1,300,900];js.lfo.type=n[0],js.lfo.frequency.setTargetAtTime(n[1],e,.05),js.lg.gain.setTargetAtTime(n[2],e,.05),js.so.frequency.setTargetAtTime(n[3],e,.05),js.g.gain.setTargetAtTime(.09,e,.05)},horn(i,t){if(!It)return;let e=It.currentTime,n={mobil:[420,530,840,2200,.12],polisi:[400,500,800,2400,.13],jeep:[330,415,660,1800,.14],bus:[196,247,392,1500,.17],truk:[140,175,280,1200,.2],pemadam:[165,208,330,1300,.2],ambulans:[520,650,1040,2800,.12]}[t]||[420,530,840,2200,.12];Kr.h1.frequency.setTargetAtTime(n[0],e,.01),Kr.h2.frequency.setTargetAtTime(n[1],e,.01),Kr.h3.frequency.setTargetAtTime(n[2],e,.01),Kr.hf.frequency.setTargetAtTime(n[3],e,.01),Kr.g.gain.setTargetAtTime(i?n[4]:0,e,i?.015:.05)},jingle(i){if(!It||(this._jt&&(clearInterval(this._jt),this._jt=null),!i))return;let t=[523,659,784,659,587,698,880,698,659,784,1047,784,698,587,523,0],e=0,n=()=>{let s=t[e++%t.length];if(!s)return;let r=It.currentTime,a=It.createOscillator(),o=It.createGain();a.type="triangle",a.frequency.value=s,o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(.16,r+.02),o.gain.exponentialRampToValueAtTime(.001,r+.32),a.connect(o),o.connect(Dn),a.start(r),a.stop(r+.35)};n(),this._jt=setInterval(n,260)},beep(i=880,t=.18,e="sine",n=.25){if(!It)return;let s=It.currentTime,r=It.createOscillator(),a=It.createGain();r.type=e,r.frequency.setValueAtTime(i,s),r.frequency.exponentialRampToValueAtTime(i*1.5,s+t),a.gain.setValueAtTime(n,s),a.gain.exponentialRampToValueAtTime(.001,s+t+.05),r.connect(a),a.connect(Dn),r.start(s),r.stop(s+t+.08)},spray(i){Ou&&Ou.g.gain.setTargetAtTime(i?.22:0,It.currentTime,.12)},splash(i=1){if(!It)return;let t=It.currentTime,e=It.createBufferSource();e.buffer=Hc;let n=It.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(3500,t),n.frequency.exponentialRampToValueAtTime(400,t+.6);let s=It.createGain();s.gain.setValueAtTime(.35*Math.min(1,i),t),s.gain.exponentialRampToValueAtTime(.001,t+.7),e.connect(n),n.connect(s),s.connect(Dn),e.start(t,Math.random(),.8)},thud(i=1){if(!It)return;let t=It.currentTime,e=It.createOscillator();e.type="sine",e.frequency.setValueAtTime(120,t),e.frequency.exponentialRampToValueAtTime(40,t+.25);let n=It.createGain();n.gain.setValueAtTime(.4*Math.min(1,i),t),n.gain.exponentialRampToValueAtTime(.001,t+.3),e.connect(n),n.connect(Dn),e.start(t),e.stop(t+.35)}};var Pe=Math.PI*2,tr="#d62828",Ms="#1f5fbf",Bp="#ffcc1a",Ue="#111";function le(i,t){if(i.save(),i.translate(128,128),i.lineJoin="round",t==="ringW"||t==="ringB")i.fillStyle=t==="ringB"?Ms:"#fff",i.beginPath(),i.arc(0,0,122,0,Pe),i.fill(),i.strokeStyle=tr,i.lineWidth=26,i.beginPath(),i.arc(0,0,108,0,Pe),i.stroke(),i.strokeStyle="#fff",i.lineWidth=5,i.beginPath(),i.arc(0,0,124,0,Pe),i.stroke();else if(t==="blue")i.fillStyle=Ms,i.beginPath(),i.arc(0,0,122,0,Pe),i.fill(),i.strokeStyle="#fff",i.lineWidth=8,i.beginPath(),i.arc(0,0,112,0,Pe),i.stroke();else if(t==="diamond")i.rotate(Math.PI/4),i.fillStyle="#111",Cn(i,-88,-88,176,176,14),i.fill(),i.fillStyle=Bp,Cn(i,-80,-80,160,160,10),i.fill(),i.rotate(-Math.PI/4);else if(t==="rect")i.fillStyle="#fff",Cn(i,-118,-118,236,236,26),i.fill(),i.fillStyle=Ms,Cn(i,-108,-108,216,216,18),i.fill();else if(t==="octa"){i.beginPath();for(let e=0;e<8;e++){let n=(e+.5)/8*Pe;i.lineTo(Math.cos(n)*124,Math.sin(n)*124)}i.closePath(),i.fillStyle="#fff",i.fill(),i.beginPath();for(let e=0;e<8;e++){let n=(e+.5)/8*Pe;i.lineTo(Math.cos(n)*110,Math.sin(n)*110)}i.closePath(),i.fillStyle=tr,i.fill()}i.restore()}function Cn(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}var xe=(i,t,e,n=1)=>{i.save(),i.translate(128,128),i.scale(n,n),i.fillStyle=t,i.strokeStyle=t,i.lineCap="round",i.lineJoin="round",e(i),i.restore()},Mi=(i,t=0,e=0,n=1)=>{i.save(),i.translate(t,e),i.scale(n,n),i.lineWidth=11,i.beginPath(),i.arc(0,-46,10,0,Pe),i.fill(),i.beginPath(),i.moveTo(0,-30),i.lineTo(0,10),i.moveTo(0,-22),i.lineTo(-18,0),i.moveTo(0,-22),i.lineTo(20,-6),i.moveTo(0,10),i.lineTo(-14,42),i.moveTo(0,10),i.lineTo(16,42),i.stroke(),i.restore()},Qs=(i,t=0,e=0,n=1)=>{i.save(),i.translate(t,e),i.scale(n,n),Cn(i,-42,-8,84,30,8),i.fill(),Cn(i,-26,-30,52,28,9),i.fill(),i.fillStyle="rgba(255,255,255,.0)",i.restore(),i.save(),i.translate(t,e),i.scale(n,n);let s=i.fillStyle;i.beginPath(),i.arc(-24,24,11,0,Pe),i.arc(24,24,11,0,Pe),i.fill(),i.restore()},Z1=(i,t=0,e=0,n=1)=>{i.save(),i.translate(t,e),i.scale(n,n),i.lineWidth=9,i.beginPath(),i.arc(-34,22,17,0,Pe),i.stroke(),i.beginPath(),i.arc(34,22,17,0,Pe),i.stroke(),i.beginPath(),i.moveTo(-34,22),i.lineTo(-8,-6),i.lineTo(26,-6),i.lineTo(34,22),i.moveTo(26,-6),i.lineTo(20,-28),i.lineTo(36,-30),i.moveTo(-8,-6),i.lineTo(-4,-20),i.lineTo(-22,-20),i.stroke(),i.beginPath(),i.arc(-6,-34,9,0,Pe),i.fill(),i.fillRect(-16,-8,38,24),Cn(i,-34,-22,40,12,5),i.fill(),i.lineWidth=12,i.beginPath(),i.moveTo(-6,-22),i.lineTo(-2,-42),i.stroke(),i.restore()},J1=(i,t,e,n=18,s=34)=>{i.lineWidth=n,i.beginPath(),i.moveTo(t,0),i.lineTo(e-s*.5,0),i.stroke(),i.beginPath(),i.moveTo(e,0),i.lineTo(e-s,-s*.8),i.lineTo(e-s,s*.8),i.closePath(),i.fill()},K1=(i,t,e,n,s=20)=>{i.save(),i.translate(128,128),i.strokeStyle=t,i.lineWidth=s,i.lineCap="butt",i.beginPath(),i.moveTo(e[0],e[1]),i.lineTo(n[0],n[1]),i.stroke(),i.restore()},$r=(i,t,e,n,s=0)=>{i.save(),i.translate(128,128),i.fillStyle=e,i.font=`900 ${n}px Nunito, Arial, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillText(t,0,s),i.restore()},ys=i=>K1(i,tr,[-72,-72],[72,72],20);var Pn=[{id:"stop",cat:"larangan",name:"Berhenti (STOP)",mean:"Berhenti dulu sebentar. Lihat kanan dan kiri, kalau aman baru jalan lagi.",draw:i=>{le(i,"octa"),$r(i,"STOP","#fff",62)}},{id:"masuk",cat:"larangan",name:"Dilarang Masuk",mean:"Kendaraan tidak boleh masuk lewat jalan ini. Biasanya ini ujung jalan satu arah.",draw:i=>{i.fillStyle=tr,i.beginPath(),i.arc(128,128,118,0,7),i.fill(),i.strokeStyle="#fff",i.lineWidth=8,i.stroke(),i.fillStyle="#fff",i.fillRect(48,106,160,44)}},{id:"satuarah",cat:"perintah",name:"Jalan Satu Arah",mean:"Kendaraan hanya boleh lewat searah dengan panah. Jangan melawan arah.",draw:i=>{le(i,"rect"),xe(i,"#fff",t=>{t.fillRect(-14,-8,28,66),t.beginPath(),t.moveTo(-46,-8),t.lineTo(0,-58),t.lineTo(46,-8),t.fill()},.95)}},{id:"berhenti",cat:"larangan",name:"Dilarang Berhenti",mean:"Kendaraan tidak boleh berhenti di sini, walau sebentar.",draw:i=>{le(i,"ringW"),$r(i,"S",Ue,128,6),ys(i)}},{id:"parkir",cat:"larangan",name:"Dilarang Parkir",mean:"Kendaraan boleh lewat, tetapi tidak boleh diparkir di sini.",draw:i=>{le(i,"ringW"),$r(i,"P",Ue,128,6),ys(i)}},{id:"kiri",cat:"larangan",name:"Dilarang Belok Kiri",mean:"Kendaraan tidak boleh belok ke kiri di sini.",draw:i=>{le(i,"ringW"),xe(i,Ue,t=>{t.save(),t.rotate(-Math.PI/2),t.translate(0,8),t.lineWidth=20,t.beginPath(),t.moveTo(0,50),t.lineTo(0,-6),t.stroke(),t.restore(),t.beginPath(),t.moveTo(-6,-2),t.lineTo(-56,-2),t.stroke(),t.beginPath(),t.moveTo(-72,-2),t.lineTo(-40,-30),t.lineTo(-40,26),t.fill(),t.lineWidth=20,t.beginPath(),t.moveTo(-6,-2),t.lineTo(-6,56),t.stroke()}),ys(i)}},{id:"putar",cat:"larangan",name:"Dilarang Putar Balik",mean:"Kendaraan tidak boleh berbalik arah di sini.",draw:i=>{le(i,"ringW"),xe(i,Ue,t=>{t.lineWidth=20,t.beginPath(),t.moveTo(-34,56),t.lineTo(-34,-14),t.arc(0,-14,34,Math.PI,0),t.lineTo(34,8),t.stroke(),t.beginPath(),t.moveTo(34,46),t.lineTo(8,4),t.lineTo(60,4),t.fill()},.95),ys(i)}},...[30,40,50,60,70].map(i=>({id:"kec"+i,cat:"larangan",name:"Batas Kecepatan "+i,mean:"Kendaraan tidak boleh lebih cepat dari "+i+" kilometer per jam.",draw:t=>{le(t,"ringW"),$r(t,String(i),Ue,92)}})),{id:"motor",cat:"larangan",name:"Dilarang Masuk Sepeda Motor",mean:"Sepeda motor tidak boleh masuk lewat jalan ini.",draw:i=>{le(i,"ringW"),xe(i,Ue,t=>Z1(t,0,4,.95)),ys(i)}},{id:"pejalan",cat:"larangan",name:"Dilarang Pejalan Kaki",mean:"Orang yang berjalan kaki tidak boleh lewat di sini.",walk:!0,draw:i=>{le(i,"ringW"),xe(i,Ue,t=>Mi(t,0,4,1)),ys(i)}},{id:"klakson",cat:"larangan",name:"Dilarang Membunyikan Klakson",mean:"Jangan membunyikan klakson di sini, supaya tenang. Misalnya dekat rumah sakit.",draw:i=>{le(i,"ringW"),xe(i,Ue,t=>{t.beginPath(),t.moveTo(-50,-14),t.lineTo(-20,-14),t.lineTo(26,-48),t.lineTo(26,48),t.lineTo(-20,14),t.lineTo(-50,14),t.closePath(),t.fill(),t.lineWidth=9,t.beginPath(),t.arc(30,0,24,-.9,.9),t.stroke(),t.beginPath(),t.arc(30,0,44,-.9,.9),t.stroke()},.9),ys(i)}},{id:"tikkanan",cat:"peringatan",name:"Tikungan ke Kanan",mean:"Hati-hati, di depan ada tikungan ke kanan. Pelankan kendaraan.",draw:i=>{le(i,"diamond"),xe(i,Ue,t=>{t.lineWidth=18,t.beginPath(),t.moveTo(-22,56),t.lineTo(-22,0),t.quadraticCurveTo(-22,-30,10,-30),t.lineTo(26,-30),t.stroke(),t.beginPath(),t.moveTo(52,-30),t.lineTo(22,-56),t.lineTo(22,-4),t.fill()},.82)}},{id:"tikkiri",cat:"peringatan",name:"Tikungan ke Kiri",mean:"Hati-hati, di depan ada tikungan ke kiri. Pelankan kendaraan.",draw:i=>{le(i,"diamond"),xe(i,Ue,t=>{t.scale(-1,1),t.lineWidth=18,t.beginPath(),t.moveTo(-22,56),t.lineTo(-22,0),t.quadraticCurveTo(-22,-30,10,-30),t.lineTo(26,-30),t.stroke(),t.beginPath(),t.moveTo(52,-30),t.lineTo(22,-56),t.lineTo(22,-4),t.fill()},.82)}},{id:"perempatan",cat:"peringatan",name:"Persimpangan Empat",mean:"Di depan ada perempatan jalan. Hati-hati dan pelan-pelan.",draw:i=>{le(i,"diamond"),xe(i,Ue,t=>{t.lineWidth=18,t.beginPath(),t.moveTo(0,-62),t.lineTo(0,62),t.moveTo(-62,0),t.lineTo(62,0),t.stroke()},.8)}},{id:"tanjakan",cat:"peringatan",name:"Tanjakan Curam",mean:"Di depan jalan menanjak curam. Gunakan tenaga mesin yang cukup.",draw:i=>{le(i,"diamond"),xe(i,Ue,t=>{t.beginPath(),t.moveTo(-56,46),t.lineTo(56,46),t.lineTo(56,-30),t.closePath(),t.fill(),t.save(),t.rotate(-.5),t.translate(10,-40),Qs(t,0,0,.55),t.restore()},.82)}},{id:"turunan",cat:"peringatan",name:"Turunan Curam",mean:"Di depan jalan menurun curam. Pelan-pelan dan jangan ngebut.",draw:i=>{le(i,"diamond"),xe(i,Ue,t=>{t.scale(-1,1),t.beginPath(),t.moveTo(-56,46),t.lineTo(56,46),t.lineTo(56,-30),t.closePath(),t.fill(),t.save(),t.rotate(-.5),t.translate(10,-40),Qs(t,0,0,.55),t.restore()},.82)}},{id:"anak",cat:"peringatan",name:"Hati-hati Anak-anak",mean:"Banyak anak-anak menyeberang, misalnya dekat sekolah. Kendaraan harus pelan-pelan.",walk:!0,draw:i=>{le(i,"diamond"),xe(i,Ue,t=>{Mi(t,-20,2,.62),Mi(t,22,14,.42)},.95)}},{id:"kereta",cat:"peringatan",name:"Perlintasan Kereta Api",mean:"Di depan ada rel kereta api. Berhenti, lihat, dengar, baru lewat kalau aman.",draw:i=>{le(i,"diamond"),xe(i,Ue,t=>{Cn(t,-36,-50,72,70,10),t.fill(),t.fillStyle=Bp,t.fillRect(-26,-40,20,22),t.fillRect(6,-40,20,22),t.fillStyle=Ue,t.lineWidth=8,t.beginPath(),t.moveTo(-44,56),t.lineTo(-16,22),t.moveTo(44,56),t.lineTo(16,22),t.moveTo(-34,44),t.lineTo(34,44),t.stroke(),t.beginPath(),t.arc(-18,26,6,0,Pe),t.arc(18,26,6,0,Pe),t.fill()},.82)}},{id:"lampu",cat:"peringatan",name:"Ada Lampu Lalu Lintas",mean:"Di depan ada lampu lalu lintas. Merah berhenti, kuning hati-hati, hijau jalan.",walk:!0,draw:i=>{le(i,"diamond"),xe(i,Ue,t=>{Cn(t,-22,-56,44,112,10),t.fill(),[["#e63946",-34],["#ffcc1a",0],["#2fbf71",34]].forEach(([e,n])=>{t.fillStyle=e,t.beginPath(),t.arc(0,n,13,0,Pe),t.fill()})},.8)}},{id:"awasorang",cat:"peringatan",name:"Awas Penyeberangan Orang",mean:"Di depan banyak orang menyeberang. Kendaraan harus pelan dan berhenti kalau ada yang menyeberang.",walk:!0,draw:i=>{le(i,"diamond"),xe(i,Ue,t=>{Mi(t,0,-14,.78);for(let e=0;e<4;e++)t.fillRect(-60+e*32,46,20,16)},.85)}},{id:"licin",cat:"peringatan",name:"Jalan Licin",mean:"Jalan di depan licin. Jangan ngebut dan jangan mengerem mendadak.",draw:i=>{le(i,"diamond"),xe(i,Ue,t=>{Qs(t,0,-10,.7),t.lineWidth=8,t.beginPath(),t.moveTo(-34,40),t.quadraticCurveTo(-20,28,-6,40),t.quadraticCurveTo(8,52,22,40),t.quadraticCurveTo(34,32,40,38),t.stroke()},.85)}},{id:"polisitidur",cat:"peringatan",name:"Polisi Tidur",mean:"Di depan ada gundukan di jalan. Pelankan kendaraan supaya tidak terguncang.",draw:i=>{le(i,"diamond"),xe(i,Ue,t=>{t.beginPath(),t.moveTo(-60,40),t.lineTo(-24,40),t.quadraticCurveTo(0,-14,24,40),t.lineTo(60,40),t.lineTo(60,52),t.lineTo(-60,52),t.closePath(),t.fill(),Qs(t,-2,-16,.45)},.8)}},{id:"sepeda",cat:"perintah",name:"Jalur Sepeda",mean:"Jalur khusus untuk pengendara sepeda.",draw:i=>{le(i,"blue"),xe(i,"#fff",t=>{t.lineWidth=8,t.beginPath(),t.arc(-38,26,24,0,Pe),t.arc(38,26,24,0,Pe),t.stroke(),t.beginPath(),t.moveTo(-38,26),t.lineTo(-6,-16),t.lineTo(26,-16),t.lineTo(38,26),t.moveTo(-6,-16),t.lineTo(8,26),t.lineTo(-38,26),t.moveTo(26,-16),t.lineTo(20,-36),t.lineTo(36,-36),t.moveTo(-6,-16),t.lineTo(-10,-30),t.lineTo(-24,-30),t.stroke()},.8)}},{id:"jalurpejalan",cat:"perintah",name:"Jalur Pejalan Kaki",mean:"Jalur khusus untuk orang yang berjalan kaki. Pejalan kaki jalan di sini.",walk:!0,draw:i=>{le(i,"blue"),xe(i,"#fff",t=>Mi(t,-22,2,.78)),xe(i,"#fff",t=>Mi(t,34,14,.5))}},{id:"wajibkiri",cat:"perintah",name:"Wajib Belok Kiri",mean:"Kendaraan harus belok ke kiri di sini.",draw:i=>{le(i,"blue"),xe(i,"#fff",t=>{t.lineWidth=22,t.beginPath(),t.moveTo(26,56),t.lineTo(26,0),t.quadraticCurveTo(26,-24,0,-24),t.lineTo(-20,-24),t.stroke(),t.beginPath(),t.moveTo(-58,-24),t.lineTo(-20,-58),t.lineTo(-20,10),t.fill()},.85)}},{id:"wajiblurus",cat:"perintah",name:"Wajib Lurus",mean:"Kendaraan harus terus lurus ke depan.",draw:i=>{le(i,"blue"),xe(i,"#fff",t=>{t.rotate(-Math.PI/2),J1(t,-52,60,24,56)})}},{id:"parkirok",cat:"petunjuk",name:"Tempat Parkir",mean:"Kendaraan boleh parkir di sini.",draw:i=>{le(i,"rect"),$r(i,"P","#fff",150,6)}},{id:"rs",cat:"petunjuk",name:"Rumah Sakit",mean:"Di dekat sini ada rumah sakit, tempat orang sakit dirawat.",walk:!0,draw:i=>{le(i,"rect"),i.save(),i.translate(128,128),i.fillStyle="#fff",i.fillRect(-26,-64,52,128),i.fillRect(-64,-26,128,52),i.fillStyle=tr,i.fillRect(-12,-50,24,100),i.fillRect(-50,-12,100,24),i.restore()}},{id:"halte",cat:"petunjuk",name:"Halte Bus",mean:"Tempat menunggu bus dan naik bus.",walk:!0,draw:i=>{le(i,"rect"),xe(i,"#fff",t=>{Cn(t,-62,-50,124,86,14),t.fill(),t.fillStyle=Ms,t.fillRect(-50,-38,36,30),t.fillRect(-8,-38,36,30),t.fillRect(34,-38,18,30),t.fillStyle="#fff",t.beginPath(),t.arc(-34,44,12,0,Pe),t.arc(34,44,12,0,Pe),t.fill()},.85)}},{id:"sebrang",cat:"petunjuk",name:"Tempat Penyeberangan",mean:"Menyeberang di sini, di zebra cross, dan tunggu lampu hijau untuk pejalan kaki.",walk:!0,draw:i=>{le(i,"rect"),xe(i,"#fff",t=>{t.beginPath(),t.moveTo(0,-66),t.lineTo(-62,52),t.lineTo(62,52),t.closePath(),t.fill(),t.fillStyle=Ms,Mi(t,0,8,.6)},.82),xe(i,Ms,t=>Mi(t,0,10,.6),.82)}},{id:"masjid",cat:"petunjuk",name:"Masjid",mean:"Tempat ibadah umat Islam. Jaga ketenangan di dekat masjid.",walk:!0,draw:i=>{le(i,"rect"),xe(i,"#fff",t=>{t.beginPath(),t.arc(0,-4,40,Math.PI,0),t.fillRect(-40,-4,80,56),t.fill(),t.fillRect(-4,-62,8,20),t.fillRect(-60,-16,14,68),t.fillRect(46,-16,14,68),t.beginPath(),t.arc(-53,-20,9,0,Pe),t.arc(53,-20,9,0,Pe),t.fill(),t.fillStyle=Ms,Cn(t,-12,20,24,32,12),t.fill()},.82)}}];Pn.forEach((i,t)=>{i.i=t});Pn[1].draw=i=>{i.save(),i.translate(128,128),i.fillStyle="#fff",i.beginPath(),i.arc(0,0,124,0,Pe),i.fill(),i.fillStyle=tr,i.beginPath(),i.arc(0,0,114,0,Pe),i.fill(),i.fillStyle="#fff",Cn(i,-84,-17,168,34,6),i.fill(),i.restore()};var kp=(i,t,e,n)=>{let s=Pn.find(r=>r.id===i);Pn.push({id:t,cat:s.cat,name:e,mean:n,draw:r=>{r.save(),r.translate(256,0),r.scale(-1,1),s.draw(r),r.restore()}})};kp("kiri","kanan","Dilarang Belok Kanan","Kendaraan tidak boleh belok ke kanan di sini.");kp("wajibkiri","wajibkanan","Wajib Belok Kanan","Kendaraan harus belok ke kanan di sini.");var $1=(i,t=0,e=0,n=1)=>{i.save(),i.translate(t,e),i.scale(n,n),Cn(i,-50,-26,64,46,5),i.fill(),Cn(i,18,-10,34,30,6),i.fill(),i.beginPath(),i.arc(-28,26,12,0,Pe),i.arc(32,26,12,0,Pe),i.fill(),i.restore()};Pn.push({id:"salip",cat:"larangan",name:"Dilarang Menyalip",mean:"Kendaraan tidak boleh mendahului kendaraan lain di jalan ini.",draw:i=>{le(i,"ringW"),xe(i,Ue,t=>Qs(t,-26,0,.5)),xe(i,tr,t=>Qs(t,26,0,.5))}},{id:"truk",cat:"larangan",name:"Dilarang Masuk Truk",mean:"Truk tidak boleh masuk ke jalan ini.",draw:i=>{le(i,"ringW"),xe(i,Ue,t=>$1(t,0,0,.8)),ys(i)}},{id:"menyempit",cat:"peringatan",name:"Jalan Menyempit",mean:"Di depan jalan menjadi lebih sempit. Pelankan kendaraan.",draw:i=>{le(i,"diamond"),xe(i,Ue,t=>{t.lineWidth=16,t.beginPath(),t.moveTo(-40,60),t.quadraticCurveTo(-40,10,-22,-10),t.lineTo(-22,-60),t.moveTo(40,60),t.quadraticCurveTo(40,10,22,-10),t.lineTo(22,-60),t.stroke()},.85)}},{id:"jalanrusak",cat:"peringatan",name:"Jalan Rusak",mean:"Jalan di depan bergelombang atau berlubang. Pelan-pelan saja.",draw:i=>{le(i,"diamond"),xe(i,Ue,t=>{t.lineWidth=12,t.beginPath(),t.moveTo(-60,36),t.quadraticCurveTo(-40,10,-20,36),t.quadraticCurveTo(0,62,20,36),t.quadraticCurveTo(40,10,60,36),t.stroke(),Qs(t,0,-22,.55)},.85)}},{id:"simpang3",cat:"peringatan",name:"Persimpangan Tiga",mean:"Di depan ada pertigaan jalan. Hati-hati dan pelan-pelan.",draw:i=>{le(i,"diamond"),xe(i,Ue,t=>{t.lineWidth=18,t.beginPath(),t.moveTo(0,62),t.lineTo(0,-6),t.moveTo(-62,-6),t.lineTo(62,-6),t.stroke()},.8)}},{id:"sekolah",cat:"peringatan",name:"Zona Sekolah",mean:"Di depan ada sekolah. Banyak anak menyeberang, kecepatan maksimal 20 kilometer per jam.",walk:!0,draw:i=>{le(i,"diamond"),xe(i,Ue,t=>{Mi(t,-22,-4,.66),Mi(t,24,8,.5),t.fillRect(-52,50,104,10)},.95)}},{id:"bundaran",cat:"perintah",name:"Bundaran",mean:"Ikuti arah bundaran. Kendaraan di dalam bundaran didahulukan.",draw:i=>{le(i,"blue"),xe(i,"#fff",t=>{t.lineWidth=14;for(let e=0;e<3;e++){let n=e*Pe/3;t.beginPath(),t.arc(0,0,44,n+.25,n+1.7),t.stroke();let s=Math.cos(n+1.7)*44,r=Math.sin(n+1.7)*44;t.beginPath(),t.arc(s,r,11,0,Pe),t.fill()}})}},{id:"spbu",cat:"petunjuk",name:"Pompa Bensin (SPBU)",mean:"Tempat mengisi bensin untuk kendaraan.",draw:i=>{le(i,"rect"),xe(i,"#fff",t=>{Cn(t,-40,-56,56,96,8),t.fill(),t.fillStyle=Ms,t.fillRect(-30,-46,36,30),t.fillStyle="#fff",t.lineWidth=10,t.beginPath(),t.moveTo(18,-30),t.lineTo(44,-14),t.lineTo(44,30),t.stroke(),t.fillRect(-52,40,80,12)})}},{id:"kec20",cat:"larangan",name:"Batas Kecepatan 20",mean:"Kendaraan tidak boleh lebih cepat dari 20 kilometer per jam.",draw:i=>{le(i,"ringW"),$r(i,"20",Ue,92)}});Pn.forEach((i,t)=>{i.i=t});var go={larangan:{n:"Rambu Larangan",col:"#d62828",d:"Melarang"},peringatan:{n:"Rambu Peringatan",col:"#e0a800",d:"Mengingatkan"},perintah:{n:"Rambu Perintah",col:"#1f5fbf",d:"Memerintah"},petunjuk:{n:"Rambu Petunjuk",col:"#2a8fd6",d:"Menunjukkan"}},jr={};function zu(i,t=256){let e=i.id+t;if(jr[e])return jr[e];let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d");if(i.draw(s),t!==256){let r=document.createElement("canvas");return r.width=r.height=t,r.getContext("2d").drawImage(n,0,0,t,t),jr[e]=r}return jr[e]=n}function xo(i,t=96){let e="u"+i.id+t;return jr[e]||(jr[e]=zu(i,t).toDataURL("image/png"))}var Bt=i=>document.getElementById(i),Vn=(i,t,e)=>Math.max(t,Math.min(e,i)),vs=(i,t,e)=>i+(t-i)*e,j1=i=>{for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i},nr=Bt("c"),hi=new Uc({canvas:nr,antialias:!0,powerPreference:"high-performance"}),Ju=Math.min(window.devicePixelRatio||1,1.75),Zi=Ju;hi.setPixelRatio(Zi);hi.shadowMap.enabled=!0;hi.shadowMap.type=Ws;hi.toneMapping=no;var ln=new Ta;ln.background=new Ot("#bfe3ff");ln.fog=new Ea("#bfe3ff",140,330);var un=new hn(58,1,.5,1400);function Jc(){hi.setSize(innerWidth,innerHeight,!1),un.aspect=innerWidth/innerHeight,un.updateProjectionMatrix()}addEventListener("resize",Jc);Jc();var qc=new Ka("#dff0ff","#6f9a5a",.95);ln.add(qc);var Qn=new eo("#fff3d6",2.1);Qn.castShadow=!0;Qn.shadow.mapSize.set(2048,2048);Object.assign(Qn.shadow.camera,{left:-60,right:60,top:60,bottom:-60,near:1,far:220});Qn.shadow.bias=-6e-4;Qn.shadow.normalBias=.04;ln.add(Qn,Qn.target);var s0=new Ye,r0=[];for(let i=0;i<420;i++){let t=Math.random()*Math.PI*2,e=Math.random()*1.2+.15,n=420;r0.push(Math.cos(t)*Math.cos(e)*n,Math.sin(e)*n,Math.sin(t)*Math.cos(e)*n)}s0.setAttribute("position",new oe(r0,3));var sd=new La(s0,new Fr({color:"#ffffff",size:2.2,transparent:!0,opacity:0,fog:!1,depthWrite:!1}));ln.add(sd);var rd={pagi:{sky:"#ffd6b0",fog:"#ffe2c6",hs:"#ffe9d6",hg:"#7da36a",hi:.9,sc:"#ffc08a",si:1.7,sp:[-34,34,22],exp:1,night:0},siang:{sky:"#bfe3ff",fog:"#bfe3ff",hs:"#dff0ff",hg:"#6f9a5a",hi:.95,sc:"#fff3d6",si:2.1,sp:[22,60,14],exp:1.05,night:0},sore:{sky:"#ff9a68",fog:"#ffb184",hs:"#ffd0a8",hg:"#80684a",hi:.8,sc:"#ff9450",si:1.6,sp:[38,26,-18],exp:1,night:0},malam:{sky:"#0a1330",fog:"#0a1330",hs:"#5a70b8",hg:"#26324a",hi:.75,sc:"#9fb4ff",si:.9,sp:[-22,52,10],exp:1.1,night:1}},ce={sky:new Ot,fog:new Ot,hs:new Ot,hg:new Ot,sc:new Ot,hi:1,si:1,exp:1,night:0,sp:new F},a0="siang",_o=new Ot;function eh(i,t){a0=i;let e=rd[i];[...document.querySelectorAll("[data-tod]")].forEach(n=>n.classList.toggle("on",n.dataset.tod===i));try{localStorage.setItem("rambu.tod",i)}catch{}t&&(ce.sky.set(e.sky),ce.fog.set(e.fog),ce.hs.set(e.hs),ce.hg.set(e.hg),ce.sc.set(e.sc),ce.hi=e.hi,ce.si=e.si,ce.exp=e.exp,ce.night=e.night,ce.sp.set(...e.sp),o0(1))}function o0(i){let t=rd[a0];ce.sky.lerp(_o.set(t.sky),i),ce.fog.lerp(_o.set(t.fog),i),ce.hs.lerp(_o.set(t.hs),i),ce.hg.lerp(_o.set(t.hg),i),ce.sc.lerp(_o.set(t.sc),i),ce.hi=vs(ce.hi,t.hi,i),ce.si=vs(ce.si,t.si,i),ce.exp=vs(ce.exp,t.exp,i),ce.night=vs(ce.night,t.night,i),ce.sp.lerp(Q1.set(...t.sp),i),ln.background.copy(ce.sky),ln.fog.color.copy(ce.fog),qc.color.copy(ce.hs),qc.groundColor.copy(ce.hg),qc.intensity=ce.hi,Qn.color.copy(ce.sc),Qn.intensity=ce.si,hi.toneMappingExposure=ce.exp,sd.material.opacity=Vn((ce.night-.3)/.6,0,1);let e=ce.night;hr&&(hr.intensity=e>.5?220*e:0),ea&&(ea.intensity=vs(30,120,e))}var Q1=new F,Se=8,nn=3.4,Ee=Math.round(118*nn),qe=[],Qi=[],Ku=[],$u=[],Kc=[],So=[],l0=[],Ti=null,bi=0,bo=2.2,Eo=Math.round(118*3.4)-10,rr=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function c0(i,t){let e=i/nn,n=t/nn,s=Math.hypot(e,n),r=rr(12,60,s)*(1-rr(92,116,s)),[a,o,l,c,h]=So,u=Math.cos(h)*e+Math.sin(h)*n,d=0;for(let f of l0){let m=(e-f.x)**2+(n-f.z)**2;d+=f.A*Math.exp(-m/(2*f.s*f.s))}return 1.3*r*(3.6*Math.sin(e*.046+a)*Math.sin(n*.05+o)+1.8*Math.sin(u*.07+l)+1*Math.sin((e-n)*.04+c)+d)}function tM(i,t){let e=Math.hypot(i,t)/nn;return rr(12,60,e)*(1-rr(92,116,e))*(1.5*Math.sin(i*.23+So[5])*Math.sin(t*.19+So[6])+.9*Math.sin(i*.11-t*.17+So[7]))}var To=null,$c=8;function eM(){To=new Map;for(let i of Qi){let t=Math.floor((i[0]+Ee)/$c)*1e3+Math.floor((i[1]+Ee)/$c),e=To.get(t);e||(e=[],To.set(t,e)),e.push(i)}}function Rs(i,t){if(!To)return 99;let e=Math.floor((i+Ee)/$c),n=Math.floor((t+Ee)/$c),s=1e9;for(let r=-2;r<=2;r++)for(let a=-2;a<=2;a++){let o=To.get((e+r)*1e3+n+a);if(o)for(let l of o){let c=l[0]-i,h=l[1]-t,u=c*c+h*h;u<s&&(s=u)}}return s<1e8?Math.sqrt(s):20}function zp(i,t){let e=1e9,n=-1,s=0;for(let r=0;r<Qi.length;r++){let a=Qi[r],o=a[0]-i,l=a[1]-t,c=o*o+l*l;c<e&&(e=c,n=Ku[r],s=r)}return{id:n,ix:s,d:Math.sqrt(e)}}function Ge(i,t){if(!Ti)return 0;let e=(i+Ee)/bo,n=(t+Ee)/bo,s=Math.floor(e),r=Math.floor(n);if(s<0||r<0||s>=bi||r>=bi)return 0;let a=e-s,o=n-r,l=bi+1,c=Ti[r*l+s],h=Ti[r*l+s+1],u=Ti[(r+1)*l+s],d=Ti[(r+1)*l+s+1];return(c*(1-a)+h*a)*(1-o)+(u*(1-a)+d*a)*o}function nM(i,t){let e=i.length;for(let n=0;n<e;n++){let s,r,a;if(t)s=i[(n-3+e)%e],r=i[n],a=i[(n+3)%e];else{if(n<3||n>=e-3)continue;s=i[n-3],r=i[n],a=i[n+3]}let o=r[0]-s[0],l=r[1]-s[1],c=a[0]-r[0],h=a[1]-r[1];if(Math.abs(Math.atan2(o*h-l*c,o*c+l*h))>.62)return!1}return!0}function iM(i,t){for(let n of i)if(!nM(n.pts,n.closed))return t&&t.push("turn"),!1;let e=[];i.forEach((n,s)=>n.pts.forEach((r,a)=>e.push({p:r,ri:s,k:a,n:n.pts.length,spoke:!n.closed})));for(let n=0;n<e.length;n++)for(let s=n+1;s<e.length;s++){let r=e[n],a=e[s];if(Math.abs(r.p[0]-a.p[0])>15||Math.abs(r.p[1]-a.p[1])>15||Math.hypot(r.p[0]-a.p[0],r.p[1]-a.p[1])>=15)continue;if(r.ri===a.ri){let c=Math.abs(r.k-a.k);if(r.n-c<c&&(c=r.n-c),c<22)continue;return t&&t.push("self"+r.ri),!1}let o=r.spoke&&(r.k<14||r.k>r.n-15),l=a.spoke&&(a.k<14||a.k>a.n-15);if(!(o||l))return t&&t.push("near"+r.ri+"-"+a.ri),!1}return!0}function Hp(i,t,e){let n=i.length,s=[],r=(l,c)=>{let h=c[0]-l[0],u=c[1]-l[1],d=Math.hypot(h,u)||1;return[h/d,u/d,d]},a=(l,c)=>{let h=r(l,c),u=Math.max(1,Math.round(h[2]/2));for(let d=0;d<u;d++)s.push([l[0]+(c[0]-l[0])*d/u,l[1]+(c[1]-l[1])*d/u])},o=[];for(let l=0;l<n;l++){if(!t&&(l===0||l===n-1)){o.push(null);continue}let c=i[l],h=i[(l-1+n)%n],u=i[(l+1)%n],d=r(h,c),f=r(c,u),m=d[0]*f[1]-d[1]*f[0],x=d[0]*f[0]+d[1]*f[1],p=Math.abs(Math.atan2(m,x));if(p<.02){o.push({A:c,B:c,arc:[],phi:p});continue}let g=e*Math.tan(p/2),_=.48*Math.min(d[2],f[2]);g>_&&(g=_);let v=g/Math.tan(p/2),y=[c[0]-d[0]*g,c[1]-d[1]*g],b=[c[0]+f[0]*g,c[1]+f[1]*g],E=m>0?1:-1,M=[y[0]+-d[1]*E*v,y[1]+d[0]*E*v],S=Math.atan2(y[1]-M[1],y[0]-M[0]),I=[],C=Math.max(3,Math.ceil(p*v/1.5));for(let N=1;N<C;N++){let k=S+E*p*N/C;I.push([M[0]+Math.cos(k)*v,M[1]+Math.sin(k)*v])}o.push({A:y,B:b,arc:I,phi:p,r:v})}if(t)for(let l=0;l<n;l++){let c=o[l],h=o[(l-1+n)%n];a(h.B,c.A),s.push(c.A.slice());for(let u of c.arc)s.push(u)}else{let l=i[0];for(let c=1;c<n;c++)if(c===n-1)a(l,i[c]),s.push(i[c].slice());else{let h=o[c];a(l,h.A),s.push(h.A.slice());for(let u of h.arc)s.push(u);l=h.B}}return s}var Ce=null;function sM(i){let t=i()<.5?-1:1,e=i()<.5?-1:1,n=y=>[y[0]*t,y[1]*e],s=(77+i()*5)*nn,r=(64+i()*3)*nn,a=[];a.push({pts:Hp([[-s,-r],[s,-r],[s,r],[-s,r]].map(n),!0,26*nn),closed:!0});let o=[],l=66;for(let y=0;y<l;y++){let b=y/l*Math.PI*2;o.push([Math.cos(b)*21,Math.sin(b)*21])}a.push({pts:o,closed:!0});let c=0,h=0,u=0,d=0,f=(y,b=16*nn)=>a.push({pts:Hp(y.map(n),!1,b),closed:!1});f([[0,-21],[0,-r]]),f([[21,0],[s,0]]),f([[-21,0],[-s,0]]);{let y=-(.55+i()*.2),b=-(32+i()*5)*nn,E=[21*Math.cos(y),21*Math.sin(y)],M=(b-E[1])/Math.sin(y),S=[E[0]+M*Math.cos(y),b];c=b,h=S[0],f([[s,b],S,E])}{let y=-(Math.PI-.95-i()*.15),b=-(36+i()*4)*nn,E=[21*Math.cos(y),21*Math.sin(y)],M=(b-E[1])/Math.sin(y),S=[E[0]+M*Math.cos(y),b];u=b,d=S[0],f([[-s,b],S,E])}let m=(47+i()*1.5)*nn,x=22*nn;f([[-s,x],[-48*nn,x],[-30*nn,m],[30*nn,m],[48*nn,x],[s,x]],20*nn),Ce={x:0,z:31*nn*e,r:8*nn};let p=(y,b)=>{let E=1e9,M=null;for(let S of a[y].pts){let I=Math.hypot(S[0]-b[0],S[1]-b[1]);I<E&&(E=I,M=S)}return M.slice()},g=(y,b,E,M,S)=>{let I=p(y,n(b)),C=p(E,n(M)),N=Math.hypot(C[0]-I[0],C[1]-I[1]),k=Math.max(2,Math.round(N/2)),H=[];for(let D=0;D<=k;D++)H.push([I[0]+(C[0]-I[0])*D/k,I[1]+(C[1]-I[1])*D/k]);a.push({pts:H,closed:!1,oneway:S?i()<.5?1:-1:0})},_=(h+s)/2,v=(-s+d)/2;return g(0,[_,-r],5,[_,c],!0),g(0,[v,-r],6,[v,u],!1),g(3,[.8*s,0],7,[.8*s,x],!1),g(4,[-.8*s,0],7,[-.8*s,x],!0),g(7,[.3*s,m],0,[.3*s,r],!1),g(7,[-.3*s,m],0,[-.3*s,r],!0),a}function rM(i){So=[i()*6.28,i()*6.28,i()*6.28,i()*6.28,i()*6.28,i()*6.28,i()*6.28,i()*6.28],qe=sM(i);{let n=[];console.log("layout",iM(qe,n),n.join("|"))}Qi=[],Ku=[],$u=[],qe.forEach((n,s)=>{$u.push(Qi.length),n.pts.forEach(r=>{Qi.push(r),Ku.push(s)})}),eM();let t=i()<.5?-1:1,e=i()<.5?-1:1;l0=[{x:54*t,z:6,A:10+i()*2.5,s:19},{x:-50*t,z:-42*e,A:8+i()*2,s:17},{x:-58*t,z:40*e,A:7+i()*2,s:16},{x:30*t,z:-78*e,A:8+i()*2,s:17},{x:-20*t,z:80*e,A:7+i()*2,s:15}];{let n=qe[3],s=Math.min(n.pts.length-8,Math.round(78/2)),r=n.pts[s],a=n.pts[s+2];es=[r[0],r[1]],Yc=Math.atan2(a[0]-r[0],a[1]-r[1])}}function aM(){bi=Math.round(Ee*2/bo),Ti=new Float32Array((bi+1)*(bi+1));let i=bi+1;for(let t=0;t<=bi;t++)for(let e=0;e<=bi;e++){let n=-Ee+e*bo,s=-Ee+t*bo,r=c0(n,s),a=Rs(n,s),o=r+tM(n,s)*rr(6,16,a);if(Ce){let l=Math.hypot(n-Ce.x,s-Ce.z),c=1-rr(Ce.r-2,Ce.r+7,l);o=o*(1-c)+-2.6*c}for(let l of Kc){let c=Math.hypot(n-l.x,s-l.z);c<l.r+9&&(o=o+(l.h-o)*(1-rr(l.r,l.r+9,c)))}Ti[t*i+e]=o}}var h0=Math.random()*1e9|0,oM=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Hu={toko:{icon:"\u{1F3EA}",name:"Toko",col:"#f6b27e",roof:"#e0674f"},rumah:{icon:"\u{1F3E0}",name:"Rumah",col:"#f7e3a1",roof:"#d9714e"},sekolah:{icon:"\u{1F3EB}",name:"Sekolah",col:"#9fd0f0",roof:"#4f86c6"},rs:{icon:"\u{1F3E5}",name:"Rumah Sakit",col:"#f6f3ec",roof:"#e5484d"},pasar:{icon:"\u{1F6D2}",name:"Pasar",col:"#b5e0a0",roof:"#58a55c"},pabrik:{icon:"\u{1F3ED}",name:"Pabrik",col:"#c9ced6",roof:"#6b7480"},proyek:{icon:"\u{1F3D7}\uFE0F",name:"Proyek",col:"#f2d36b",roof:"#c79a1e"},bengkel:{icon:"\u{1F527}",name:"Bengkel",col:"#d6b8ef",roof:"#8a5fc0"}},lr=[],ts=[],Co=[],es=[0,15.5],Yc=Math.PI/2,u0=new Vt;ln.add(u0);var dn=u0,yo=new Be,sr=null,ea=null;function lM(){for(let i of[...dn.children])dn.remove(i),i.traverse(t=>{t.geometry&&!t.geometry.userData.keep&&t.geometry.dispose()});sr=null,ea=null}var Gu={};function cM(i){if(Gu[i])return Gu[i];let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.font='92px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,64,70);let n=new En(t);return n.colorSpace=ze,Gu[i]=n}function d0(i,t){let e=new Ur(new zs({map:cM(i),transparent:!0,depthWrite:!1}));return e.scale.set(t,t,1),e.renderOrder=5,e}function hM(){let i=innerWidth<900||navigator.maxTouchPoints>0?3072:4096,t=i/(Ee*2),e=document.createElement("canvas");e.width=e.height=i;let n=e.getContext("2d"),s=o=>(o+Ee)*t;n.fillStyle="#8fcf6e",n.fillRect(0,0,i,i);for(let o=0;o<14e3;o++){n.fillStyle=Math.random()<.5?"rgba(70,140,60,.22)":"rgba(190,235,130,.25)";let l=3+Math.random()*10;n.fillRect(Math.random()*i,Math.random()*i,l,l)}n.fillStyle="#9ed48a",n.beginPath(),n.arc(s(0),s(0),15*t,0,7),n.fill(),n.strokeStyle="#eef0f2",n.lineWidth=.4*t,n.stroke(),Ce&&(n.fillStyle="#f0dc96",n.beginPath(),n.arc(s(Ce.x),s(Ce.z),(Ce.r+7)*t,0,7),n.fill());for(let o of Kc)n.fillStyle="#d5d9dd",n.fillRect(s(o.x)-o.hx*t-6,s(o.z)-o.hz*t-6,o.hx*2*t+12,o.hz*2*t+12);let r=(o,l)=>{n.beginPath(),o.forEach((c,h)=>h?n.lineTo(s(c[0]),s(c[1])):n.moveTo(s(c[0]),s(c[1]))),l&&n.closePath()};n.lineJoin="round",n.lineCap="round",n.strokeStyle="#d5d9dd",n.lineWidth=(Se+3)*t;for(let o of qe)r(o.pts,o.closed),n.stroke();n.strokeStyle="#62707e",n.lineWidth=Se*t;for(let o of qe)r(o.pts,o.closed),n.stroke();n.strokeStyle="#ffe27a",n.lineWidth=.34*t,n.setLineDash([3.2*t,3.2*t]),n.lineCap="butt";for(let o of qe)n.strokeStyle=o.oneway?"#ffffff":"#ffe27a",r(o.closed?o.pts:o.pts.slice(7,o.pts.length-7),o.closed),n.stroke();n.setLineDash([]);let a=new En(e);return a.colorSpace=ze,a.anisotropy=8,a}function f0(i){let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d");e.fillStyle=i?"#000":"#ffffff",e.fillRect(0,0,128,128);for(let s=0;s<4;s++)for(let r=0;r<4;r++)e.fillStyle=i?(s*7+r*3)%5<3?"#ffe9a8":"#2a2210":"#8fb4d6",e.fillRect(s*32+6,r*32+8,20,16);let n=new En(t);return n.wrapS=n.wrapT=ks,n.colorSpace=ze,n}var Gc=null,uM=f0(!1),dM=f0(!0),fM=(()=>{let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d");t.fillStyle="#8fcf6e",t.fillRect(0,0,128,128);for(let n=0;n<260;n++)t.fillStyle=Math.random()<.5?"rgba(70,140,60,.25)":"rgba(190,235,130,.25)",t.fillRect(Math.random()*128,Math.random()*128,3,3);let e=new En(i);return e.wrapS=e.wrapT=ks,e.colorSpace=ze,e.repeat.set(60,60),e})(),fn={box:new je(1,1,1),cone:new Fa(1,1,8),cyl:new Rt(1,1,1,10),sph:new Tn(1,10,8)};for(let i in fn)fn[i].userData.keep=!0;var ju=[],ir=[],Vc=[];function Gp(i,t,e=1){ir.push([i,Ge(i,t),t,e]),ts.push({x:i,z:t,r:.95*e})}function p0(){lM(),lr=[],ts=[],Co=[],ju.length=0,Kc=[],Ti=null;let i=oM(h0);rM(i);let t=Object.keys(Hu),e=_=>{let v=_.slice();for(let y=v.length-1;y>0;y--){let b=i()*(y+1)|0;[v[y],v[b]]=[v[b],v[y]]}return v},n=[...e(t),...e(t),...e(t),...e(t),...e(t),...e(t),...e(t),...e(t),...e(t)].slice(0,160),s=[];for(let _=0;_<4e4&&s.length<n.length;_++){let v=Qi[i()*Qi.length|0],y=6.2+i()*2.4,b=6.2+i()*2.4,E=i()*6.28,M=Se/2+3+Math.max(y,b)*1.45+i()*4,S=v[0]+Math.cos(E)*M,I=v[1]+Math.sin(E)*M,C=Math.hypot(S,I);C<34||Math.abs(S)>Ee-26||Math.abs(I)>Ee-26||C>Ee-18||Math.hypot(S-Ce.x,I-Ce.z)<Ce.r+10||Rs(S,I)<Se/2+3+Math.hypot(y,b)+.5||s.some(N=>Math.hypot(N.x-S,N.z-I)<26)||s.push({x:S,z:I,hx:y,hz:b,h:c0(S,I),r:Math.hypot(y,b)+2,cx:v[0],cz:v[1]})}Kc=s,aM(),Gc&&Gc.dispose(),Gc=hM();let r=bi,a=new kn(Ee*2,Ee*2,r,r),o=a.attributes.position;for(let _=0;_<o.count;_++)o.setZ(_,Ti[_]);let l=new Float32Array(o.count*3);for(let _=0;_<o.count;_++){let v=Math.max(0,Math.min(1,(Ti[_]+7)/15)),y=.78+.3*v;l[_*3]=y,l[_*3+1]=y,l[_*3+2]=y*(.97+.03*v)}a.setAttribute("color",new In(l,3)),a.computeVertexNormals();let c=new Dt({map:fM,roughness:1});for(let[_,v,y,b]of[[0,-(Ee+500),1e3+Ee*2,1e3],[0,Ee+500,1e3+Ee*2,1e3],[-(Ee+500),0,1e3,Ee*2],[Ee+500,0,1e3,Ee*2]]){let E=new zt(new kn(y,b),c);E.rotation.x=-Math.PI/2,E.position.set(_,-.03,v),E.receiveShadow=!0,dn.add(E)}let h=new zt(a,new Dt({map:Gc,roughness:.95,vertexColors:!0}));h.rotation.x=-Math.PI/2,h.receiveShadow=!0,dn.add(h);{let _=new zt(new hs(Ce.r+1.6,40),new Dt({color:"#3fb8ee",roughness:.15,metalness:.1,transparent:!0,opacity:.88}));_.rotation.x=-Math.PI/2,_.position.set(Ce.x,-.9,Ce.z),dn.add(_),ts.push({x:Ce.x,z:Ce.z,r:Ce.r+.6})}let u={},d=[];s.forEach((_,v)=>{let y=n[v],b=Hu[y],E=_.x,M=_.z,S=_.h,I=_.hx*2,C=_.hz*2,N=5+i()*3.5+(i()<.25?3:0);(u[y]=u[y]||[]).push([E,S+N/2-1,M,I,N+2,C]),d.push([E,S+N+.45,M,I+1.2,.9,C+1.2,b.roof],[E+(i()-.5)*I*.4,S+N+1.7,M+(i()-.5)*C*.4,I*.35,1.6,C*.35,b.roof]);let k=d0(b.icon,8);k.position.set(E,S+N+5.2,M),dn.add(k),lr.push({x:E,z:M,hx:_.hx,hz:_.hz}),Co.push({type:y,icon:b.icon,name:b.name,x:_.cx,z:_.cz,bx:E,bz:M})});let f=new Me,m=new Fn,x=new F,p=new F,g=new Ot;for(let _ in u){let v=Hu[_],y=new Dt({color:v.col,roughness:.85,map:uM,emissive:"#ffd98a",emissiveMap:dM,emissiveIntensity:0});y.map.repeat.set(3,2),ju.push(y);let b=new zi(fn.box,y,u[_].length);u[_].forEach((E,M)=>{f.compose(x.set(E[0],E[1],E[2]),m,p.set(E[3],E[4],E[5])),b.setMatrixAt(M,f)}),b.castShadow=b.receiveShadow=!0,b.frustumCulled=!1,dn.add(b)}{let _=new zi(fn.box,new Dt({color:"#ffffff",roughness:.8}),d.length);d.forEach((v,y)=>{f.compose(x.set(v[0],v[1],v[2]),m,p.set(v[3],v[4],v[5])),_.setMatrixAt(y,f),_.setColorAt(y,g.set(v[6]))}),_.castShadow=!0,_.frustumCulled=!1,dn.add(_)}sr=Fp(5),sr.position.set(0,0,0),sr.rotation.x=.5,dn.add(sr),ts.push({x:0,z:0,r:5.8}),ea=new Qa("#ffd98a",40,34,1.6),ea.position.set(0,7,4),dn.add(ea);for(let _=0;_<8;_++){let v=_/8*Math.PI*2+.4;Gp(Math.cos(v)*9.5,Math.sin(v)*9.5,.85+i()*.3)}for(let[_,v]of[[-9,-9],[9,-9],[-9,9],[9,9]]){let y=new zt(fn.cyl,new Dt({color:"#f2a3c0"}));y.scale.set(1.8,.4,1.8),y.position.set(_*.62,.2,v*.62),dn.add(y)}for(let _=0,v=0;_<4e4&&v<1500;_++){let y=(i()*2-1)*(Ee-18),b=(i()*2-1)*(Ee-18),E=Math.hypot(y,b);E<28||E>Ee-16||Rs(y,b)<Se/2+5||s.some(M=>Math.hypot(M.x-M.x*0-y,M.z-b)<M.r+4)||(Gp(y,b,.8+i()*.7),v++)}for(let _=0;_<220;_++){let v=i()*Math.PI*2,y=Ee+8+i()*120;Vc.push([Math.cos(v)*y,3.5,Math.sin(v)*y,1.2+i()*.4])}{let _=new Me,v=new Fn,y=new F,b=new F,E=ir.length+Vc.length,M=new zi(fn.cyl,new Dt({color:"#7a5636"}),Math.max(1,ir.length)),S=new zi(fn.cone,new Dt({color:"#2f8a4f",roughness:.9}),Math.max(1,E));ir.forEach(([I,C,N,k],H)=>{_.compose(y.set(I,C+k,N),v,b.set(.45*k,2*k,.45*k)),M.setMatrixAt(H,_),_.compose(y.set(I,C+4.2*k,N),v,b.set(2*k,5*k,2*k)),S.setMatrixAt(H,_)}),Vc.forEach(([I,C,N,k],H)=>{_.compose(y.set(I,C,N),v,b.set(2*k,5*k,2*k)),S.setMatrixAt(ir.length+H,_)}),M.count=ir.length,S.count=E,M.castShadow=S.castShadow=!0,M.frustumCulled=S.frustumCulled=!1,dn.add(M,S),ir.length=0,Vc.length=0}bM(i),qM()}var Ai=(()=>{try{return new Set(JSON.parse(localStorage.getItem("rambu.found")||"[]"))}catch{return new Set}})(),m0=()=>{try{localStorage.setItem("rambu.found",JSON.stringify([...Ai]))}catch{}},ne=!1,yn={x:0,z:0,h:0,y:0,pt:0,rl:0},Io=[],jn=[];var Vu={};function pM(i){if(!Vu[i.id]){let t=new En(zu(i,256));t.colorSpace=ze,t.anisotropy=4,Vu[i.id]=t}return Vu[i.id]}var ad=i=>(i.userData.keep=!0,i),g0=ad(new Rt(.1,.12,1,8)),Vp=ad(new Tn(1,12,10)),Wp=ad(new je(1,1,1)),x0=new Dt({color:"#8d96a3",roughness:.6,metalness:.4}),Xp=new Dt({color:"#23272e",roughness:.7}),ta=new Dt({color:"#f4f4f0",roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Ss=(i,t)=>{let e=i.pts[Math.max(0,t-1)],n=i.pts[Math.min(i.pts.length-1,t+1)],s=n[0]-e[0],r=n[1]-e[1],a=Math.hypot(s,r)||1;return[s/a,r/a]},mM=(i,t)=>{let e=i.slice();for(let n=e.length-1;n>0;n--){let s=t()*(n+1)|0;[e[n],e[s]]=[e[s],e[n]]}return e},Wu={r:16724016,y:16764970,g:3073658},bs={r:4857117,y:4866592,g:1919539},_0=21;function nh(i){let t=(Ie+i.off)%_0;return{car:t<9?"g":t<11.5?"y":"r",ped:t>=13&&t<19.5?"g":"r"}}function qp(i,t,e){i=[].concat(i);let n=i.length,s=new Vt,r=new zt(g0,x0),a=3+2.3*(n-1);r.scale.set(1,a,1),r.position.y=a/2,s.add(r);let o=[];i.forEach((l,c)=>{let h=new Ur(new zs({map:pM(l),transparent:!0,depthWrite:!1}));h.scale.set(2.3,2.3,1),h.position.y=3.65+2.3*c,h.renderOrder=4,s.add(h),o.push({s:l,x:t,z:e,g:s,sp:h,cool:0})}),s.position.set(t,Ge(t,e),e),dn.add(s),ts.push({x:t,z:e,r:.5});for(let l of o)Io.push(l);return o}function Yp(i,t,e){if(Math.hypot(i,t)>Eo-8||Math.hypot(i-Ce.x,t-Ce.z)<Ce.r+3.5||Rs(i,t)<Se/2+.9||Math.hypot(i-es[0],t-es[1])<9||lr.some(n=>Math.abs(n.x-i)<n.hx+1.4&&Math.abs(n.z-t)<n.hz+1.4)||ts.some(n=>Math.hypot(n.x-i,n.z-t)<n.r+1.3)||Io.some(n=>Math.hypot(n.x-i,n.z-t)<e))return!1;for(let n of jn)if(Math.hypot(i-n.x,t-n.z)<7)return!1;return!0}var Re=Se/2+1.7;function y0(i,t=12,e=22){let n=[];return qe.forEach((s,r)=>{let a=s.pts;for(let o=9;o<a.length-9;o+=2){let l=a[o],c=Math.hypot(l[0],l[1]);if(c<34||c>Eo-14||Math.hypot(l[0]-es[0],l[1]-es[1])<40)continue;let h=Ss(s,o-8),u=Ss(s,o+8);if(h[0]*u[0]+h[1]*u[1]<.994)continue;let d=Ss(s,o);if(Math.abs(Ge(l[0]+d[0]*4,l[1]+d[1]*4)-Ge(l[0]-d[0]*4,l[1]-d[1]*4))/8>.12||Math.hypot(l[0]-Ce.x,l[1]-Ce.z)<Ce.r+8)continue;let m=!0;for(let x=0;x<qe.length&&m;x++)if(x!==r){for(let p of qe[x].pts)if(Math.hypot(p[0]-l[0],p[1]-l[1])<Se/2+e){m=!1;break}}!m||lr.some(x=>Math.abs(x.x-l[0])<x.hx+t&&Math.abs(x.z-l[1])<x.hz+t)||n.push({x:l[0],z:l[1],tx:d[0],tz:d[1],ri:r})}}),mM(n,i)}function gM(i){let t=[];for(let e of y0(i)){if(t.length>=10)break;t.every(n=>Math.hypot(n.x-e.x,n.z-e.z)>100)&&t.push(e)}return t}function Si(i,t,e,n,s,r,a,o,l,c=.08){let h=n,u=-e,d=Math.max(1,Math.ceil((r-s)/1.2)),f=Math.max(1,Math.ceil((o-a)/1.2)),m=[],x=[];for(let v=0;v<=d;v++)for(let y=0;y<=f;y++){let b=s+(r-s)*v/d,E=a+(o-a)*y/f,M=i+e*b+h*E,S=t+n*b+u*E;m.push(M,Ge(M,S)+c,S)}for(let v=0;v<d;v++)for(let y=0;y<f;y++){let b=v*(f+1)+y,E=b+1,M=b+f+1,S=M+1;x.push(b,M,E,E,M,S)}let p=[];for(let v=0;v<=d;v++)for(let y=0;y<=f;y++)p.push(v/d,y/f);let g=new Ye;g.setAttribute("position",new oe(m,3)),g.setAttribute("uv",new oe(p,2)),g.setIndex(x),g.computeVertexNormals();let _=new zt(g,l);return _.receiveShadow=!0,dn.add(_),_}var xM=new Dt({color:"#d93a2f",roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),_M=(()=>{let i=document.createElement("canvas");i.width=256,i.height=128;let t=i.getContext("2d");t.fillStyle="#fff",t.fillRect(10,48,150,32),t.beginPath(),t.moveTo(150,14),t.lineTo(246,64),t.lineTo(150,114),t.closePath(),t.fill();let e=new En(i);return new Dt({map:e,transparent:!0,roughness:.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})})(),yM=new Dt({color:"#ffcc1a",roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),MM=new Dt({color:"#7cc4ff",roughness:.9,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),Zp=["#ff6b6b","#4da3ff","#ffd166","#7bd88f","#c792ea","#ff9f43","#f78fb3"],Jp=["#3b5ba9","#2f3a4a","#6b4f3a","#555b66","#7a3d3d"],Qu=[];function vM(i){i.nx=-i.tz,i.nz=i.tx,i.was=!1,i.last="",i.nextWalk=5+Math.random()*6,i.peds=[];for(let t=0;t<7;t++){let e=(t-3)*1.08;Si(i.x,i.z,i.tx,i.tz,-1.8,1.8,e-.31,e+.31,ta)}for(let t of[-1,1])Si(i.x,i.z,i.tx,i.tz,t*3.2-.25,t*3.2+.25,-Se/2+.3,Se/2-.3,ta);if(i.light){let t=e=>new Zn({color:e});i.mats={r:t(bs.r),y:t(bs.y),g:t(bs.g),pr:t(bs.r),pg:t(bs.g)},[[-5.2,-1,-1],[5.2,1,1]].forEach(([e,n,s])=>{let r=n*(Se/2+1.5),a=i.x+i.tx*e+i.nx*r,o=i.z+i.tz*e+i.nz*r,l=new Vt,c=Math.atan2(s*i.tx,s*i.tz);l.position.set(a,Ge(a,o),o),l.rotation.y=c;let h=new zt(g0,x0);h.scale.set(1.5,6,1.5),h.position.y=3,l.add(h);let u=new Vt;u.position.y=6.3,u.scale.setScalar(1.25),l.add(u);let d=new zt(Wp,Xp);d.scale.set(1.3,3.7,.7),u.add(d),[["r",1.2],["y",0],["g",-1.2]].forEach(([x,p])=>{let g=new zt(Vp,i.mats[x]);g.scale.setScalar(.5),g.position.set(0,p,.42),u.add(g)});let f=new Vt;f.position.y=2.7,f.rotation.y=Math.atan2(-n*i.nx,-n*i.nz)-c,l.add(f);let m=new zt(Wp,Xp);m.scale.set(1.1,2.3,.6),f.add(m),[["pr",.6],["pg",-.6]].forEach(([x,p])=>{let g=new zt(Vp,i.mats[x]);g.scale.setScalar(.38),g.position.set(0,p,.36),f.add(g)}),dn.add(l),ts.push({x:a,z:o,r:.5})})}[-2.6,.1,2.5].forEach((t,e)=>{let n=w0({npc:!0,shirt:Zp[Math.random()*Zp.length|0],pants:Jp[Math.random()*Jp.length|0],scale:.5+Math.random()*.08});ln.add(n.group),Qu.push(n);let s=e%2?1:-1;i.peds.push({k:n,u:t,dir:s,v:-s*Re,phase:"wait",d0:Math.random()*.8,hold:0,wx:i.x,wz:i.z,up:0})})}function SM(i){if(!i.light)return;let t=nh(i),e=t.car+t.ped;if(e!==i.last){i.last=e;for(let n of["r","y","g"])i.mats[n].color.setHex(t.car===n?Wu[n]:bs[n]);i.mats.pr.color.setHex(t.ped==="r"?Wu.r:bs.r),i.mats.pg.color.setHex(t.ped==="g"?Wu.g:bs.g)}}function bM(i){for(let m of Qu)ln.remove(m.group);Qu.length=0,Io=[],ar=[],Ki=[],jn=gM(i),jn.forEach((m,x)=>{m.light=x%3!==2,m.off=x*7.3,vM(m)});let t=m=>Pn.find(x=>x.id===m),e=(m,x,p)=>[m.x+m.tx*x+m.nx*p,m.z+m.tz*x+m.nz*p],n=(m,x,p,g=9,_)=>{if(!Yp(x,p,g))return null;let v=qp(_?[t(m),t(_)]:t(m),x,p);return _&&s.add(_),v},s=new Set,r=(m,x)=>(x&&s.add(m),x);jn.forEach(m=>{for(let[x,p]of[[-22,-1],[22,1]]){let g=e(m,x,p*Re);r("awasorang",n("awasorang",g[0],g[1],9,m.light?"lampu":"sebrang"))}for(let[x,p]of[[-9,-1],[9,1]]){let g=e(m,x,p*Re);r("sebrang",n("sebrang",g[0],g[1],5))}}),qe.forEach((m,x)=>{if(m.closed)return;let p=m.pts,g=p.length;for(let _ of[0,1]){let v=_?g-1:0,y=p[v],b=1e9;for(let et=0;et<qe.length;et++)if(et!==x)for(let St of qe[et].pts)b=Math.min(b,Math.hypot(St[0]-y[0],St[1]-y[1]));if(b>5)continue;if(m.oneway){let et=m.oneway>0?1:0,St=_?-1:1,$=(Le=>{let qt=0,$t=v;for(;qt<Le&&$t+St>=0&&$t+St<g;)qt+=Math.hypot(p[$t+St][0]-p[$t][0],p[$t+St][1]-p[$t][1]),$t+=St;return $t})(14),ut=p[$],Pt=p[$-St*2<0?0:Math.min(g-1,$-St*2)],Wt=Math.hypot(y[0]-ut[0],y[1]-ut[1])||1,bt=(y[0]-ut[0])/Wt,Xt=(y[1]-ut[1])/Wt;if(_!==et){n("satuarah",ut[0]+Xt*Re,ut[1]-bt*Re,6);continue}n("masuk",ut[0]-Xt*Re,ut[1]+bt*Re,6,"satuarah")}let E=_?-1:1,M=et=>{let St=0,Ft=v;for(;St<et&&Ft+E>=0&&Ft+E<g;)St+=Math.hypot(p[Ft+E][0]-p[Ft][0],p[Ft+E][1]-p[Ft][1]),Ft+=E;return p[Ft]},S=M(13),I=Math.hypot(y[0]-S[0],y[1]-S[1])||1,C=(y[0]-S[0])/I,N=(y[1]-S[1])/I,k=N,H=-C;if(Math.hypot(S[0]-es[0],S[1]-es[1])<12)continue;let D=S[0]+k*Re,q=S[1]+H*Re,Z=n("stop",D,q,4);Si(S[0],S[1],C,N,-.25,.25,.2,Se/2-.2,ta),ar.push({x:S[0],z:S[1],dx:C,dz:N,lx:k,lz:H,min:99,hold:0,armed:!1,so:Z});let X=M(44),ot=Math.hypot(y[0]-X[0],y[1]-X[1])||1,J=(y[0]-X[0])/ot,it=(y[1]-X[1])/ot;n("simpang3",X[0]+it*Re,X[1]-J*Re,9,Math.hypot(y[0],y[1])<30?"bundaran":null)}}),qe.forEach(m=>{if(!m.oneway)return;let x=m.pts;for(let p=14;p<x.length-14;p+=30){let g=x[p-1],_=x[p+1],v=Math.hypot(_[0]-g[0],_[1]-g[1])||1,y=(_[0]-g[0])/v*m.oneway,b=(_[1]-g[1])/v*m.oneway;Si(x[p][0],x[p][1],y,b,-3.2,3.2,-1.6,1.6,_M,.09)}});let a=["anak","licin","polisitidur","klakson","putar","menyempit","jalanrusak","salip","truk","spbu","halte","motor"];qe.forEach((m,x)=>{let p=m.pts,g="kec"+S0[x],_=0;for(let M=1;M<p.length;M++)_+=Math.hypot(p[M][0]-p[M-1][0],p[M][1]-p[M-1][1]);let v=m.closed?Array.from({length:Math.max(1,Math.round(_/520))},(M,S)=>(S+.5)*_/Math.max(1,Math.round(_/520))):[40,_-40,..._>700?[_/2]:[]],y=0,b=0,E=v.slice().sort((M,S)=>M-S);for(let M=1;M<p.length&&b<E.length;M++)if(y+=Math.hypot(p[M][0]-p[M-1][0],p[M][1]-p[M-1][1]),y>=E[b]){b++;let[S,I]=Ss(m,M),C=p[M],N=b%2?1:-1,k=i()<.5?a[i()*a.length|0]:null;r(k,n(g,C[0]-I*N*Re,C[1]+S*N*Re,7,k))}});let o=y0(i,6,18).filter(m=>jn.every(x=>Math.hypot(x.x-m.x,x.z-m.z)>45)&&ar.every(x=>Math.hypot(x.x-m.x,x.z-m.z)>40)),l=["parkir","sekolah","putar","bay","sekolah","berhenti","putar","parkir","bay","sekolah","putar","berhenti","parkir","bay","putar","sekolah","parkir","berhenti","bay","putar"];for(let m of l){let x=o.find(v=>Ki.every(y=>Math.hypot(y.x-v.x,y.z-v.z)>80));if(!x)break;o.splice(o.indexOf(x),1);let p=x.tz,g=-x.tx,_=m==="bay"?7:m==="sekolah"?30:m==="putar"?24:16;if(m==="bay"){let v=Se/2-.8;Si(x.x,x.z,x.tx,x.tz,-_,_,v-1.2,v+1.2,MM,.07);for(let b of[-1,1])Si(x.x,x.z,x.tx,x.tz,b*_-.12,b*_+.12,v-1.2,v+1.2,ta,.09);for(let b of[-1,1])Si(x.x,x.z,x.tx,x.tz,-_,_,v+b*1.2-.07,v+b*1.2+.07,ta,.09);let y=[x.x+p*Re,x.z+g*Re];r("parkirok",n("parkirok",y[0],y[1],4)),Ki.push({kind:"bay",x:x.x,z:x.z,tx:x.tx,tz:x.tz,lx:p,lz:g,hl:_,v0:v,t:0})}else if(m==="sekolah"){Si(x.x,x.z,x.tx,x.tz,-_,_,Se/2-.3,Se/2,yM,.07);for(let v of[-1,1]){let y=[x.x+x.tx*v*(_-3)+p*Re,x.z+x.tz*v*(_-3)+g*Re];r("sekolah",n("kec20",y[0],y[1],4,"sekolah"))}{let v=x.x+p*(Re+12),y=x.z+g*(Re+12),b=Ge(v,y),E=20,M=9,S=Math.atan2(x.tx,x.tz),I=new Vt;I.position.set(v,b,y),I.rotation.y=S;let C=new zt(new je(E,6,M),new Dt({color:"#ffd9a0",roughness:.9}));C.position.y=3-.5,I.add(C);let N=new zt(new je(E+1.2,.8,M+1.2),new Dt({color:"#d9534f",roughness:.8}));N.position.y=6.2,I.add(N);let k=new zt(new je(3,3.4,.2),new Dt({color:"#6b4a2b"}));k.position.set(0,1.2,-M/2-.05),I.add(k),dn.add(I);let H=d0("\u{1F3EB}",7);H.position.set(v,b+11.5,y),dn.add(H),lr.push({x:v,z:y,hx:Math.max(Math.abs(Math.cos(S))*E/2+Math.abs(Math.sin(S))*M/2,2),hz:Math.max(Math.abs(Math.sin(S))*E/2+Math.abs(Math.cos(S))*M/2,2)}),Si(x.x,x.z,x.tx,x.tz,-1.2,1.2,-Se/2+.2,Se/2-.2,ta,.08)}Ki.push({kind:"sekolah",x:x.x,z:x.z,tx:x.tx,tz:x.tz,lx:p,lz:g,hl:_,t:0})}else if(m==="putar"){for(let v of[-1,1]){let y=[x.x+x.tx*v*(_-2)+p*Re,x.z+x.tz*v*(_-2)+g*Re];r("putar",n("putar",y[0],y[1],4))}Ki.push({kind:"putar",x:x.x,z:x.z,tx:x.tx,tz:x.tz,lx:p,lz:g,hl:_,t:0,h0:null,hp:0})}else{Si(x.x,x.z,x.tx,x.tz,-_,_,Se/2-.35,Se/2,xM,.07);for(let v of[-1,1]){let y=[x.x+x.tx*v*(_-2)+p*Re,x.z+x.tz*v*(_-2)+g*Re];r(m,n(m,y[0],y[1],4))}Ki.push({kind:m,x:x.x,z:x.z,tx:x.tx,tz:x.tz,lx:p,lz:g,hl:_,t:0})}}let c=[];qe.forEach((m,x)=>{let p=m.pts,g=p.length,_=8;for(let v=_*2;v<g-_*2;v+=3){let y=Ss(m,v-_),b=Ss(m,v+_),E=y[0]*b[1]-y[1]*b[0],M=y[0]*b[0]+y[1]*b[1];Math.abs(E)>.45&&M>0&&!c.some(I=>Math.hypot(I.x-p[v][0],I.z-p[v][1])<70)&&c.push({x:p[v][0],z:p[v][1],i:v,rd:m,cr:E,k:"curve"});let S=(Ge(p[v+_][0],p[v+_][1])-Ge(p[v-_][0],p[v-_][1]))/(2*_*2);Math.abs(S)>.1&&!c.some(I=>Math.hypot(I.x-p[v][0],I.z-p[v][1])<70)&&c.push({x:p[v][0],z:p[v][1],i:v,rd:m,sl:S,k:"slope"})}});for(let m of c.slice(0,14)){let x=m.rd.pts;for(let p of[1,-1]){let g=Vn(m.i-p*14,1,x.length-2),[_,v]=Ss(m.rd,g),y=_*p,b=v*p,E=x[g],M=b,S=-y,I=m.k==="curve"?m.cr*p>0?"tikkiri":"tikkanan":m.sl*p>0?"tanjakan":"turunan";r(I,n(I,E[0]+M*Re,E[1]+S*Re,12))}}let h=Pn.filter(m=>!/^kec/.test(m.id)&&!["stop","parkir","berhenti","parkirok","sekolah","lampu","awasorang","sebrang","simpang3","bundaran"].includes(m.id)),u=h.filter(m=>!s.has(m.id)),d=()=>u.length?u.splice(i()*u.length|0,1)[0]:h[i()*h.length|0],f=0;for(let m of[90,60,40,26])for(let x=0;x<3e3&&f<90;x++){let p=i()*qe.length|0,g=qe[p],_=2+(i()*(g.pts.length-4)|0),[v,y]=Ss(g,_),b=i()<.5?-1:1,E=g.pts[_],M=E[0]-y*b*Re,S=E[1]+v*b*Re;if(!Yp(M,S,m))continue;let I=d(),C=null;i()<.3&&(C=d(),(C.id===I.id||C.cat===I.cat&&i()<.5)&&(C=null)),qp(C?[I,C]:I,M,S),f++}}var td=null;function Kp(){try{let i=speechSynthesis.getVoices();td=i.find(t=>/^id[-_]/i.test(t.lang))||i.find(t=>/^in[-_]ID/i.test(t.lang))||null}catch{}}"speechSynthesis"in window&&(Kp(),speechSynthesis.onvoiceschanged=Kp);function od(i){if(!(!td||ve.muted))try{speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(i);t.lang="id-ID",t.voice=td,t.rate=.88,t.pitch=1.15,speechSynthesis.speak(t)}catch{}}var $p=0,M0=-9;function v0(i,t){M0=Ie;let e=Bt("scard"),n=go[i.cat];Bt("scImg").src=xo(i,128),Bt("scCat").textContent=n.n,Bt("scCat").style.background=n.col,Bt("scName").textContent=i.name,Bt("scMean").textContent=i.mean,e.classList.add("show"),clearTimeout($p),$p=setTimeout(()=>e.classList.remove("show"),t?9e3:6500),e._s=i,od(`${i.name}. ${i.mean}`),Ai.has(i.id)||(Ai.add(i.id),m0(),Cs(`\u{1F4D6} Rambu baru! ${Ai.size}/${Pn.length}`))}function EM(){if(Ri!=="play"||Ie-M0<5)return;let i=ne?9:26,t=Math.sin(L.h),e=Math.cos(L.h);for(let n of Io){if(n.cool>Ie||Ai.has(n.s.id))continue;let s=n.x-L.x,r=n.z-L.z,a=Math.hypot(s,r);if(a<i&&(a<8||(s*t+r*e)/a>.6)){n.cool=Ie+60,v0(n.s,!1);break}}}var S0=[70,30,40,40,40,50,50,40,40,40,40,40,30,30],er=0,cr=100,ih=0,b0=0,ed=0,Po=!0,ar=[],Ki=[],wi=40,Mo=0,wo=!1,Ao={},Xu={},nd=i=>Math.abs(i)*3.6;function E0(){cr=100,ih=0,b0=0,Po=!0;for(let i in Ao)delete Ao[i];TM()}function TM(){clearTimeout(ed),Bt("police").classList.remove("on"),Bt("vio").classList.remove("on")}function $n(i,t,e,n){if(Ri!=="play"||Ie-(Ao[i]===void 0?-99:Ao[i])<7)return!1;Ao[i]=Ie,cr=Math.max(0,cr-e),ih++,Po=!0;let s=n?Pn.find(a=>a.id===n):null;Bt("vioT").textContent=t;let r=Bt("vioImg");return s?(r.src=xo(s,96),r.style.display="",Ai.has(s.id)||(Ai.add(s.id),m0())):r.style.display="none",Bt("police").classList.add("on"),Bt("vio").classList.remove("on"),Bt("vio").offsetWidth,Bt("vio").classList.add("on"),ve.init(),ve.siren(!0,"polisi"),clearTimeout(ed),ed=setTimeout(()=>{Bt("police").classList.remove("on"),Bt("vio").classList.remove("on"),ve.siren(Es,Fe.opt.siren)},4300),od("Kamu melanggar lalu lintas. "+t),!0}function Wc(i,t,e){Ri!=="play"||Ie-(Xu[i]===void 0?-99:Xu[i])<8||(Xu[i]=Ie,cr=Math.min(100,cr+e),b0++,Po=!0,Cs(`\u2705 ${t}${e?" +"+e:""}`),ve.beep(740,.1,"triangle",.2),setTimeout(()=>ve.beep(990,.14,"triangle",.2),100))}var wM=null,AM=[];function RM(){}function T0(){return[]}function CM(){}function PM(){Cs("\u{1F6A6} Patuhi lampu, STOP, zebra cross, batas kecepatan & dilarang parkir!")}function IM(i){for(let t of jn){if(Math.abs(t.x-L.x)>140||Math.abs(t.z-L.z)>140)continue;let e=(Ie+t.off)%_0,n=!1;t.light||Ie>t.nextWalk&&t.peds.every(s=>s.phase==="wait")&&!(Math.hypot(L.x-t.x,L.z-t.z)<50&&Math.abs(L.sp)>2&&!ne)&&(n=!0,t.nextWalk=Ie+11+Math.random()*9);for(let s of t.peds){if(s.phase==="wait")n?(s.phase="walk",s.delay=s.d0):t.light&&e>=13+s.d0&&e<14.2&&(s.phase="walk"),n&&s.phase==="walk"&&(s.hold=s.d0);else if(s.phase==="walk")if(s.hold>0)s.hold-=i;else{let c=t.light&&(e>=19.2||e<2)?3:1;s.v+=s.dir*2.4*c*i,s.k.ph+=i*7,s.dir*s.v>=Re&&(s.v=s.dir*Re,s.phase="wait",s.dir=-s.dir)}else s.phase==="down"&&Ie>s.up&&(s.phase="wait",s.k.group.rotation.x=0);let r=t.x+t.tx*s.u+t.nx*s.v,a=t.z+t.tz*s.u+t.nz*s.v,o=s.phase==="walk"&&!(s.hold>0),l=o?Math.sin(s.k.ph)*.8:0;s.k.legL.rotation.x=l,s.k.legR.rotation.x=-l,s.k.armL.rotation.x=-l*.9,s.k.armR.rotation.x=l*.9,s.wx=r,s.wz=a,s.k.group.position.set(r,Ge(r,a)+(o?Math.abs(Math.sin(s.k.ph))*.05:0),a),s.k.group.rotation.y=Math.atan2(t.nx*s.dir,t.nz*s.dir),s.k.group.rotation.x=s.phase==="down"?-1.45:0}}}function LM(i){if(Ri!=="play")return;let t=ne?0:sh/2,e=L.x+Math.sin(L.h)*t,n=L.z+Math.cos(L.h)*t,s=Math.abs(L.sp);for(let r of jn){if(Math.abs(r.x-L.x)>60||Math.abs(r.z-L.z)>60){r.was=!1;continue}let a=e-r.x,o=n-r.z,l=a*r.tx+o*r.tz,c=a*r.nx+o*r.nz,h=Math.abs(c)<Se/2+.4&&Math.abs(l)<3.3;if(h&&!r.was){r.was=!0;let u=r.light?nh(r):{car:"g",ped:"g"};ne?r.light&&u.ped!=="g"?$n("red"+r.x,"Menyeberang saat lampu pejalan kaki merah",8,"lampu"):r.light&&Wc("gr","Menyeberang saat lampu hijau",2):r.light&&u.car==="r"&&s>.3?$n("red"+r.x,"Menerobos lampu merah",12,"lampu"):r.peds.some(d=>d.phase==="walk"&&Math.abs(d.v)<Se/2+1.2)&&s>1.5?$n("yield"+r.x,"Tidak mengalah pada pejalan kaki di zebra cross",10,"sebrang"):r.light&&u.car==="g"&&s>2&&Wc("green","Lewat saat lampu hijau",1)}else h?!ne&&s>1.5&&r.peds.some(u=>u.phase==="walk"&&u.hold<=0&&Math.hypot(u.wx-L.x,u.wz-L.z)<7+s*.4&&Math.abs(u.v)<Se/2+.8)&&$n("yield"+r.x,"Tidak mengalah pada pejalan kaki di zebra cross",10,"sebrang"):r.was=!1;if(!ne)for(let u of r.peds){if(u.phase!=="walk"||u.hold>0)continue;Math.hypot(u.wx-L.x,u.wz-L.z)<1.5+A0*.5&&s>1&&(u.phase="down",u.up=Ie+3,L.sp*=.3,$n("hit","Menabrak pejalan kaki!",25,"awasorang"))}}if(ne)Ie-jp>16&&Rs(L.x,L.z)<Se/2-1&&!jn.some(r=>Math.hypot(L.x-r.x,L.z-r.z)<10)&&(jp=Ie,$n("jay","Menyeberang bukan di zebra cross",6,"sebrang"));else{for(let l of ar){let c=e-l.x,h=n-l.z,u=c*l.dx+h*l.dz,d=c*l.lx+h*l.lz,f=Math.abs(d)<Se/2+1;f&&u>-16&&u<0?(l.armed||(l.armed=!0,l.hold=0),s<.4&&u>-9&&(l.hold+=i),l.show=!0):l.armed&&f&&u>=0&&u<9?(l.armed=!1,l.show=!1,l.hold<3?$n("stop"+l.x,l.hold<.3?"Tidak berhenti di rambu STOP":"Berhenti di rambu STOP kurang dari 3 detik",10,"stop"):Wc("stop","Berhenti di rambu STOP dengan benar",3),l.hold=0):l.armed&&(u<-16.5||u>9||!f)&&(l.armed=!1,l.show=!1,l.hold=0)}let r=zp(L.x,L.z);if(wo=r.d<Se/2+6,wo){wi=S0[r.id]||40;for(let l of Ki)l.kind==="sekolah"&&Math.abs(l.x-L.x)<l.hl+5&&Math.abs(l.z-L.z)<l.hl+5&&Math.abs((L.x-l.x)*l.tx+(L.z-l.z)*l.tz)<l.hl&&(wi=20)}wo&&nd(L.sp)>wi*1.1+3?(Mo+=i,Mo>.5&&($n("speed",`Melebihi batas kecepatan ${wi} km/jam`,6,"kec"+wi),Mo=.7)):Mo=Math.max(0,Mo-i*2);{let l=zp(L.x,L.z),c=l.id>=0?qe[l.id]:null;if(c&&c.oneway&&l.d<Se/2+1&&s>2){let h=c.pts,u=l.ix-$u[l.id],d=h[Math.max(0,u-2)],f=h[Math.min(h.length-1,u+2)],m=(f[0]-d[0])*c.oneway,x=(f[1]-d[1])*c.oneway;er=(Math.sin(L.h)*m+Math.cos(L.h)*x)/(Math.hypot(m,x)||1)<-.3?er+i:Math.max(0,er-i*2),er>.6&&($n("wrong","Melawan arah di jalan satu arah",8,"masuk"),er=0)}else er=Math.max(0,er-i*2)}let a=s<.3,o=Rs(L.x,L.z);for(let l of Ki){if(Math.abs(l.x-L.x)>40||Math.abs(l.z-L.z)>40){l.t=0;continue}let c=L.x-l.x,h=L.z-l.z,u=c*l.tx+h*l.tz,d=c*l.lx+h*l.lz;if(l.kind!=="sekolah"){if(l.kind==="putar"){let f=Math.abs(u)<l.hl&&o<Se/2+3;if(f&&s>.5){l.h0===null&&(l.h0=L.h,l.hp=L.h,l.turn=0);let m=L.h-l.hp;m=Math.atan2(Math.sin(m),Math.cos(m)),l.turn+=m,l.hp=L.h,Math.abs(l.turn)>2.4&&($n("putar"+l.x,"Putar balik di area dilarang putar balik",8,"putar"),l.turn=0,l.h0=null)}else f||(l.h0=null,l.turn=0);continue}if(l.kind==="bay"){let f=Math.abs(u)<l.hl-.8&&Math.abs(d-l.v0)<1.6;f&&a?(l.t+=i,l.t>2&&(Wc("bay","Parkir rapi di tempat parkir",5),l.t=-6)):!f&&l.t>-5&&(l.t=0)}else{let f=Math.abs(u)<l.hl&&o<Se/2+3.5;f&&a?(l.t+=i,l.t>(l.kind==="parkir"?2.5:1.2)&&($n("z"+l.x,l.kind==="parkir"?"Parkir di area dilarang parkir":"Berhenti di area dilarang berhenti",8,l.kind),l.t=-4)):!f&&l.t>-3&&(l.t=0)}}}}}var jp=-99;function DM(){Po&&(Po=!1,Bt("lvl").textContent=`\u2B50 ${cr} poin`,Bt("stars").textContent=`\u{1F6A8} ${ih}`,Bt("obj").textContent="");let i=Bt("spd"),t=Math.round(nd(L.sp)),e=!ne&&wo&&t>wi*1.1+3;i.firstElementChild.textContent=ne?Math.round(nd(L.sp)):t,i.classList.toggle("over",e);let n=Bt("lim");ne||!wo?n.style.display="none":(n.style.display="",n._n!==wi&&(n._n=wi,n.src=xo(Pn.find(s=>s.id==="kec"+wi),96)))}function NM(){let i=Bt("tlight"),t=null,e=1e9;for(let a of ar)if(a.show&&a.armed&&!ne){i.className="show "+(a.hold>=3?"g":"r"),i.textContent=a.hold>=3?"\u2705 Boleh jalan":"\u{1F6D1} STOP \u2014 tahan "+Math.ceil(3-a.hold)+" dtk";return}for(let a of jn){if(!a.light)continue;let o=Math.hypot(L.x-a.x,L.z-a.z);o<e&&(e=o,t=a)}if(!t||e>60||Ri==="win"){i.classList.remove("show");return}let n=nh(t),s=ne?n.ped:n.car,r=ne?s==="g"?["\u{1F7E2}","Boleh seberang"]:["\u{1F534}","Tunggu"]:s==="g"?["\u{1F7E2}","Jalan"]:s==="y"?["\u{1F7E1}","Hati-hati"]:["\u{1F534}","Berhenti"];i.className="show "+s,i.textContent=`${r[0]} ${r[1]}`}function w0(i={}){let t=new Vt,e=m=>new Dt({color:m,roughness:.8}),n=e("#f1c9a0"),s=e(i.shirt||"#ff6b6b"),r=e(i.pants||"#3b5ba9"),a=e("#2b1d16"),o=e("#ffd166"),l=e("#f4f4f4"),c=(m,x,p,g,_,v,y,b,E)=>{let M=new zt(x,p);return M.position.set(g,_,v),M.scale.set(y,b,E),M.castShadow=!0,m.add(M),M};c(t,fn.box,s,0,1.55,0,.9,1,.55),c(t,fn.sph,n,0,2.55,0,.5,.52,.5),c(t,fn.sph,a,0,2.72,-.06,.54,.4,.54),c(t,fn.box,o,0,1.6,-.45,.7,.8,.3),c(t,fn.sph,e("#222"),-.17,2.6,.42,.06,.06,.06),c(t,fn.sph,e("#222"),.17,2.6,.42,.06,.06,.06);let h=m=>{let x=new Vt;return x.position.set(m,1.05,0),c(x,fn.box,r,0,-.45,0,.34,.9,.34),c(x,fn.box,l,0,-.95,.08,.38,.2,.55),t.add(x),x},u=m=>{let x=new Vt;return x.position.set(m,1.95,0),c(x,fn.box,s,0,-.2,0,.24,.5,.24),c(x,fn.box,n,0,-.62,0,.2,.36,.2),t.add(x),x},d={group:t,legL:h(-.22),legR:h(.22),armL:u(-.58),armR:u(.58),ph:0},f=new zt(new Ya(1.5,1.9,32),new Zn({color:"#38bdf8",transparent:!0,opacity:.85,side:An,depthWrite:!1}));return f.rotation.x=-Math.PI/2,f.position.y=.12,i.npc||t.add(f),t.scale.setScalar(i.scale||.56),d}var Gn=w0();ln.add(Gn.group);Gn.group.visible=!1;var Fe=new zc;ln.add(Fe.group);var hr=new ja("#fff0c8",0,46,.62,.55,1.2);hr.position.set(0,1.4,1.5);hr.target.position.set(0,0,14);Fe.group.add(hr,hr.target);var sh=4.6,A0=1.9,As=0,Ji=1,R0=[{o:0,r:1.3}],Es=!1;function C0(){Fe.group.scale.setScalar(1),Fe.group.rotation.set(0,0,0),Fe.group.position.set(0,0,0),Fe.group.updateMatrixWorld(!0);let i=new Yn().setFromObject(Fe.body),t=i.max.z-i.min.z,e=i.max.x-i.min.x;Ji=Math.min(1,5.2/t,2.7/e),Fe.group.scale.setScalar(Ji),sh=t*Ji,A0=e*Ji;let n=t*Ji,s=e*Ji,r=Math.max(.9,s/2*.95),a=(i.max.z+i.min.z)/2*Ji,o=Math.max(0,n/2-r);R0=o<.3?[{o:a,r}]:[{o:a-o,r},{o:a,r},{o:a+o,r}],hr.position.set(0,1.4/Ji,i.max.z-.3)}function ld(i,t){As=i,Fe.setType(Rn[i].id),C0(),Es=!1,ve.siren(!1),Bt("btnSiren").classList.remove("on");try{localStorage.setItem("rambu.veh",Rn[i].id)}catch{}JM(),FM(),Co.length&&(ne||rh(),void 0)}var UM=["#ee8b86","#f6b27e","#f7da7a","#8fcf9e","#7cc9d4","#86b6ec","#b69be0","#f2a3c0","#f6f3ec","#a9b9ba","#555b66","#b2d57a"];function P0(){ve.init(),Fe.opt.siren==="none"&&(Fe.set("siren","kuning"),C0(),Cs("Sirine dipasang \u{1F6A8}")),Es=!Es,ve.siren(Es,Fe.opt.siren),Bt("btnSiren").classList.toggle("on",Es)}function FM(){let i=Bt("feats");i.innerHTML="";let t=(Fe.def.feats||[]).map((e,n)=>({f:e,i:n})).filter(e=>e.f.id!=="spray");Bt("featsSec").style.display=t.length?"":"none",t.forEach(({f:e,i:n})=>{let s=document.createElement("button");s.className="pb",s.innerHTML=`<span class="e">${e.icon}</span><span class="t">${e.name.split(" / ")[0].replace(/ \/.*/,"")}</span>`,s.addEventListener("click",()=>{ve.init();let r=Fe.toggle(n);e.id==="music"&&ve.jingle(!!Fe.st.music),s.classList.toggle("on",Fe.featOn(n)),r&&Cs(r)}),i.appendChild(s)})}var L={x:0,z:0,y:0,h:0,sp:0,steer:0,pt:0,rl:0},vi=0,vo=0,or=0,Ri="play",OM=0,Qp=!1,Ie=0,Ts=!1,ws=1,jc=0,Qc=0,t0=0,Ro=0,Wn={},$i={x:0,y:0};function rh(){L.h=Yc;let i=Math.cos(Yc),t=-Math.sin(Yc);L.x=es[0]+i*Se/4,L.z=es[1]+t*Se/4,L.y=Ge(L.x,L.z),vi=L.y+3,L.pt=0,L.rl=0,L.sp=0,L.steer=0,L.gas=0,vo=L.h,jc=L.x,Qc=L.z}function cd(i=!0){i&&(h0=Math.random()*1e9|0),ne&&(ne=!1,document.body.classList.remove("walk","mdWalk"),Gn.group.visible=!1,Bt("mdDrive").classList.add("on"),Bt("mdWalk").classList.remove("on"),Bt("btnMode").querySelector(".e").textContent="\u{1F697}"),p0(),rh(),ji.length=0,Ei.count=0,E0()}function BM(){let i=(Wn.KeyD||Wn.ArrowRight?1:0)-(Wn.KeyA||Wn.ArrowLeft?1:0),t=(Wn.KeyS||Wn.ArrowDown?1:0)-(Wn.KeyW||Wn.ArrowUp?1:0);return!i&&!t&&(i=$i.x,t=$i.y,Math.abs(i)<.12&&(i=0),Math.abs(t)<.12&&(t=0)),[i,t]}var kM=[{o:0,r:.5}],I0={balap:38,mobil:27,polisi:33,jeep:24,bus:19,truk:18,pemadam:20,ambulans:27,traktor:9,ekskavator:7,molen:16,derek:20,angkot:21,bustingkat:18,pickup:25,sampah:15,eskrim:20},zM={balap:11,mobil:7.5,polisi:9,bus:3.6,truk:3.2,pemadam:3.8,ambulans:6,traktor:3,ekskavator:2.5,molen:3,derek:4,angkot:5,bustingkat:3.4,pickup:6,sampah:3.2,eskrim:5,jeep:6.5};function HM(i){let t=0,e=0;Ri==="play"&&([t,e]=BM());let n=Vn(-e,-1,1),s=Vn(t,-1,1),r=Rn[As].id;if(L.gas=n,ne){let c=n>0?3.4*n:n*1.5;L.sp+=(c-L.sp)*Math.min(1,7*i),L.h-=s*2.7*i,L.steer=0}else{let c=I0[r]||24,h=zM[r]||6,u=Rs(L.x,L.z)>Se/2+2.4,d=c*(u?.5:1),f=Math.sin(L.h),m=Math.cos(L.h),x=Vn((Ge(L.x+f*2.5,L.z+m*2.5)-Ge(L.x-f*2.5,L.z-m*2.5))/5,-.4,.4),p;n>.05?p=h*n*Vn(1-L.sp/d,-.5,1):n<-.05?p=L.sp>.4?17*n:-h*.5*-n*Vn(1+L.sp/(d*.28),0,1):p=-Math.sign(L.sp)*(1.5+.011*L.sp*L.sp),p-=9.8*.55*x,L.sp>d&&(p-=8),u&&n<=.05&&(p-=Math.sign(L.sp)*2.5);let g=L.sp;L.sp+=p*i,n>-.05&&n<.05&&(Math.abs(L.sp)<.3||g*L.sp<0)&&(L.sp=0),L.sp<-d*.28&&(L.sp=-d*.28);let _=vs(.62,.09,Vn(Math.abs(L.sp)/30,0,1));L.steer+=(s-L.steer)*Math.min(1,8*i),L.h-=L.sp/Math.max(2.4,sh*.62)*Math.tan(L.steer*_)*i}Math.abs(L.sp)>.3&&(Qp=!0);let a=Math.max(1,Math.ceil(Math.abs(L.sp)*i/.35)),o=i/a,l=0;for(let c=0;c<a;c++){L.x+=Math.sin(L.h)*L.sp*o,L.z+=Math.cos(L.h)*L.sp*o;for(let h=0;h<2;h++)for(let u of ne?kM:R0){let d=L.x+Math.sin(L.h)*u.o,f=L.z+Math.cos(L.h)*u.o;for(let m of lr){if(Math.abs(m.x-d)>m.hx+4||Math.abs(m.z-f)>m.hz+4)continue;let x=Vn(d,m.x-m.hx,m.x+m.hx),p=Vn(f,m.z-m.hz,m.z+m.hz),g=d-x,_=f-p,v=Math.hypot(g,_);if(v<u.r){v<1e-4&&(g=L.x-m.x,_=L.z-m.z,v=Math.hypot(g,_)||1);let y=u.r-v+.001;L.x+=g/v*y,L.z+=_/v*y,l=Math.max(l,y)}}if(ne)for(let m of[-1.3,1.3]){let x=yn.x+Math.sin(yn.h)*m,p=yn.z+Math.cos(yn.h)*m,g=d-x,_=f-p,v=Math.hypot(g,_),y=u.r+1.2;if(v<y&&v>1e-4){let b=y-v+.001;L.x+=g/v*b,L.z+=_/v*b}}for(let m of ts){if(Math.abs(m.x-d)>5||Math.abs(m.z-f)>5)continue;let x=d-m.x,p=f-m.z,g=Math.hypot(x,p),_=u.r+m.r;if(g<_&&g>1e-4){let v=_-g+.001;L.x+=x/g*v,L.z+=p/g*v,l=Math.max(l,v)}}}}{let c=Math.hypot(L.x,L.z);c>Eo&&(L.x*=Eo/c,L.z*=Eo/c,l=Math.max(l,.05),L.sp*=.9)}l>.02&&(L.sp>5&&Ie-t0>.35&&(ve.thud(L.sp/25),t0=Ie),L.sp*=Math.exp(-5*i)),Qp&&Ri==="play"&&(OM+=i)}var L0=360,ji=[],Ei=new zi(new Tn(.22,6,5),new Zn({color:"#ffffff"}),L0);Ei.count=0;Ei.frustumCulled=!1;ln.add(Ei);var GM=new Ot;function VM(i,t,e,n,s,r,a,o,l=1,c=12){ji.length<L0&&ji.push({x:i,y:t+Ge(i,e),z:e,vx:n,vy:s,vz:r,life:a,max:a,c:new Ot(o),s:l,g:c})}function WM(i,t,e){let n=Math.random();for(let s=0;s<36;s++){let r=Math.random()*Math.PI*2,a=Math.acos(2*Math.random()-1),o=6+Math.random()*7,l=GM.setHSL((n+Math.random()*.12)%1,.9,.62).getStyle();VM(i,t,e,Math.sin(a)*Math.cos(r)*o,Math.cos(a)*o*.8+4,Math.sin(a)*Math.sin(r)*o,1.3+Math.random()*.8,l,1.1)}}function XM(i){for(let t=ji.length-1;t>=0;t--){let e=ji[t];e.life-=i,e.life<=0?ji.splice(t,1):(e.vy-=e.g*i,e.x+=e.vx*i,e.y=Math.max(.05,e.y+e.vy*i),e.z+=e.vz*i)}Ei.count=ji.length,ji.forEach((t,e)=>{yo.position.set(t.x,t.y,t.z),yo.rotation.set(0,0,0),yo.scale.setScalar(t.s*Math.max(.15,Math.min(1,t.life/t.max*1.5))),yo.updateMatrix(),Ei.setMatrixAt(e,yo.matrix),Ei.setColorAt(e,t.c)}),ji.length&&(Ei.instanceMatrix.needsUpdate=!0,Ei.instanceColor&&(Ei.instanceColor.needsUpdate=!0))}var qu=0;var th=Bt("mini"),_e=th.getContext("2d"),Zc=document.createElement("canvas");function qM(){Zc.width=Zc.height=512;let t=Zc.getContext("2d"),e=512/(Ee*2),n=512/2,s=t.createImageData(512,512);for(let a=0;a<512;a++)for(let o=0;o<512;o++){let l=(o-n)/e,c=(a-n)/e,h=Ge(l,c),u=Math.max(0,Math.min(1,(h+10)/22)),d=(a*512+o)*4;s.data[d]=120+u*90,s.data[d+1]=190+u*26-(1-u)*30,s.data[d+2]=96+u*70,s.data[d+3]=255}t.putImageData(s,0,0),t.lineJoin="round",t.lineCap="round";let r=(a,o)=>{t.beginPath(),a.forEach((l,c)=>c?t.lineTo(n+l[0]*e,n+l[1]*e):t.moveTo(n+l[0]*e,n+l[1]*e)),o&&t.closePath()};t.strokeStyle="#eef0f2",t.lineWidth=Se*e*1.9+2;for(let a of qe)r(a.pts,a.closed),t.stroke();t.strokeStyle="#5e6f7d",t.lineWidth=Se*e*1.9;for(let a of qe)r(a.pts,a.closed),t.stroke();Ce&&(t.fillStyle="#4cc0f0",t.beginPath(),t.arc(n+Ce.x*e,n+Ce.z*e,(Ce.r+1.5)*e,0,7),t.fill()),t.font="24px sans-serif",t.textAlign="center",t.textBaseline="middle";for(let a of Co)t.fillText(a.icon,n+a.bx*e,n+a.bz*e);t.fillText("\u{1F3A1}",n,n),th.width=th.height=512}function YM(){let i=th.width,t=i/(Ee*2),e=i/2;_e.clearRect(0,0,i,i),_e.drawImage(Zc,0,0),_e.font="16px sans-serif",_e.textAlign="center",_e.textBaseline="middle";for(let s of jn)_e.fillText("\u{1F993}",e+s.x*t,e+s.z*t);for(let s of ar)_e.fillStyle="#d62828",_e.beginPath(),_e.arc(e+s.x*t,e+s.z*t,3,0,7),_e.fill();let n=T0();for(let s of n)_e.fillStyle=Ro>0&&Math.sin(Ie*10)>0?"#ffffff":"#ffd166",_e.beginPath(),_e.arc(e+s.x*t,e+s.z*t,7,0,7),_e.fill(),_e.strokeStyle="#1b2a44",_e.lineWidth=1.5,_e.stroke();if(Ro>0&&n.length){let s=n[0],r=1e9;for(let a of n){let o=Math.hypot(a.x-L.x,a.z-L.z);o<r&&(r=o,s=a)}_e.strokeStyle="#4de1ff",_e.lineWidth=2,_e.setLineDash([4,3]),_e.beginPath(),_e.moveTo(e+L.x*t,e+L.z*t),_e.lineTo(e+s.x*t,e+s.z*t),_e.stroke(),_e.setLineDash([])}_e.fillStyle="#ff6b6b",_e.beginPath(),_e.arc(e+L.x*t,e+L.z*t,7,0,7),_e.fill(),_e.strokeStyle="#fff",_e.lineWidth=2,_e.beginPath(),_e.moveTo(e+L.x*t,e+L.z*t),_e.lineTo(e+L.x*t+Math.sin(L.h)*16,e+L.z*t+Math.cos(L.h)*16),_e.stroke()}var e0=0;function Cs(i){let t=Bt("toast");t.textContent=i,t.classList.add("show"),clearTimeout(e0),e0=setTimeout(()=>t.classList.remove("show"),1700)}function ZM(){Rn.forEach((i,t)=>{let e=document.createElement("button");e.className="vt",e.innerHTML=`<span class="e">${i.icon}</span>${i.name}`,e.addEventListener("click",()=>{ld(t),ne||rh()}),Bt("vlist").appendChild(e)}),UM.forEach(i=>{let t=document.createElement("button");t.className="sw",t.style.background=i,t.addEventListener("click",()=>{Fe.set("paint",i)}),Bt("vpaint").appendChild(t)})}function Lo(i){if(i!==ne){if(ne=i,document.body.classList.toggle("walk",i),document.body.classList.toggle("mdWalk",i),i){yn={x:L.x,z:L.z,h:L.h,y:L.y,pt:L.pt,rl:L.rl};let t=Math.cos(L.h),e=-Math.sin(L.h);L.x+=t*3.4,L.z+=e*3.4,L.sp=0,ve.horn(!1),ve.siren(!1),Es=!1,Bt("btnSiren").classList.remove("on")}else L.x=yn.x,L.z=yn.z,L.h=yn.h,L.sp=0,L.pt=yn.pt,L.rl=yn.rl,jc=L.x,Qc=L.z;Bt("mdDrive").classList.toggle("on",!i),Bt("mdWalk").classList.toggle("on",i),Bt("btnMode").querySelector(".e").textContent=i?"\u{1F6B6}":"\u{1F697}",Cs(i?"\u{1F6B6} Sekarang berjalan kaki":"\u{1F697} Kembali ke kendaraan")}}function hd(){let i=Bt("bookGrid");i.innerHTML="",Bt("bookCnt").textContent=`${Ai.size} dari ${Pn.length} rambu dikenal`;for(let t of Object.keys(go)){let e=document.createElement("h3");e.textContent=go[t].n,e.style.borderColor=go[t].col,i.appendChild(e);let n=document.createElement("div");n.className="brow",i.appendChild(n),Pn.filter(s=>s.cat===t).forEach(s=>{let r=document.createElement("button"),a=Ai.has(s.id);r.className="btile"+(a?"":" lock"),r.innerHTML=a?`<img src="${xo(s,96)}" alt=""><span>${s.name}</span>`:"<i>\u2754</i><span>Belum ketemu</span>",r.addEventListener("click",()=>{ve.init(),a&&(Bt("book").classList.remove("show"),v0(s,!0))}),n.appendChild(r)})}Bt("book").classList.add("show")}function JM(){[...Bt("vlist").children].forEach((i,t)=>i.classList.toggle("sel",t===As))}function KM(i){na(!0)}function D0(){or=(or+1)%3,Cs("\u{1F3A5} "+["Kamera belakang (jauh)","Kamera belakang (dekat)","Dari dalam "+(ne?"pandangan":"kendaraan")][or])}function N0(){Ts=!Ts,Bt("btnOv").classList.toggle("on",Ts)}function U0(){ve.setMuted(!ve.muted),Bt("btnMute").querySelector(".e").textContent=ve.muted?"\u{1F507}":"\u{1F50A}"}function na(i){let t=Bt("side"),e=i===void 0?t.classList.contains("closed"):i;t.classList.toggle("closed",!e),document.body.classList.toggle("pclosed",!e),Bt("btnPanel").classList.toggle("hide",e)}Bt("closePanel").addEventListener("click",()=>na(!1));var ti=(i,t)=>{Bt(""+i).addEventListener("click",e=>{e.preventDefault(),ve.init(),t()})},F0=i=>{let t=n=>{n.preventDefault(),n.stopPropagation(),ve.init(),ve.horn(!0,Rn[As].id),i.classList.add("down");try{i.setPointerCapture(n.pointerId)}catch{}},e=()=>{ve.horn(!1),i.classList.remove("down")};i.addEventListener("pointerdown",t),i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),i.addEventListener("lostpointercapture",e)};F0(Bt("btnHorn"));F0(Bt("tHorn"));ti("btnSiren",P0);ti("btnHint",D0);ti("btnOv",N0);ti("btnNew",()=>cd());ti("btnRetry",()=>E0());ti("btnMute",U0);ti("mdDrive",()=>Lo(!1));ti("mdWalk",()=>Lo(!0));ti("btnMode",()=>Lo(!ne));ti("btnBook",hd);ti("btnBook2",hd);ti("bookX",()=>Bt("book").classList.remove("show"));Bt("scard").addEventListener("click",i=>{if(i.target.id==="scSpeak"&&Bt("scard")._s){ve.init();let t=Bt("scard")._s;od(`${t.name}. ${t.mean}`)}else Bt("scard").classList.remove("show")});Bt("btnPanel").addEventListener("click",()=>na());[...document.querySelectorAll("[data-tod]")].forEach(i=>i.addEventListener("click",()=>{ve.init(),eh(i.dataset.tod)}));addEventListener("keydown",i=>{i.repeat&&i.code!=="KeyH"||(ve.init(),Wn[i.code]=!0,["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i.code)&&i.preventDefault(),i.code==="KeyH"?ve.horn(!0,Rn[As].id):i.code==="KeyV"?KM():i.code==="KeyO"?N0():i.code==="KeyT"||i.code==="KeyC"?D0():i.code==="KeyK"?Lo(!ne):i.code==="KeyB"?hd():i.code==="KeyN"?cd():i.code==="KeyM"?U0():i.code==="KeyL"?P0():i.code==="KeyG"?na():["Digit1","Digit2","Digit3","Digit4"].includes(i.code)&&eh(["pagi","siang","sore","malam"][+i.code.slice(5)-1]))});addEventListener("keyup",i=>{Wn[i.code]=!1,i.code==="KeyH"&&ve.horn(!1)});addEventListener("blur",()=>{for(let i in Wn)Wn[i]=!1;ve.horn(!1)});{let i=Bt("joy"),t=Bt("joyBase"),e=Bt("joyKnob"),n=null,s=a=>{let o=t.getBoundingClientRect(),l=o.width/2,c=a.clientX-(o.left+l),h=a.clientY-(o.top+l),u=Math.hypot(c,h),d=l*.9;u>d&&(c*=d/u,h*=d/u),e.style.transform=`translate(${c}px,${h}px)`;let f=c/d,m=h/d,x=Math.hypot(f,m);if(x<.16)$i.x=$i.y=0;else{let p=Math.min(1,(x-.16)/.6)/x;$i.x=f*p,$i.y=m*p}},r=a=>{a.pointerId===n&&(n=null,$i.x=$i.y=0,e.style.transform="",i.classList.remove("on"))};i.addEventListener("pointerdown",a=>{if(n===null){a.preventDefault(),a.stopPropagation(),ve.init(),n=a.pointerId;try{i.setPointerCapture(n)}catch{}i.classList.add("on"),s(a)}}),i.addEventListener("pointermove",a=>{a.pointerId===n&&(a.preventDefault(),s(a))}),i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r),i.addEventListener("lostpointercapture",r)}{let i=new Map,t=0,e=()=>{let s=[...i.values()];return Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y)};nr.addEventListener("pointerdown",s=>{ve.init(),i.set(s.pointerId,{x:s.clientX,y:s.clientY});try{nr.setPointerCapture(s.pointerId)}catch{}i.size===2&&(t=e())}),nr.addEventListener("pointermove",s=>{let r=i.get(s.pointerId);if(r&&(r.x=s.clientX,r.y=s.clientY,i.size>=2)){let a=e();t>0&&a>0&&(ws=Vn(ws*(t/a),.45,2.4)),t=a}});let n=s=>i.delete(s.pointerId);nr.addEventListener("pointerup",n),nr.addEventListener("pointercancel",n),nr.addEventListener("wheel",s=>{ws=Vn(ws*(1+s.deltaY*.001),.45,2.4)},{passive:!0})}(matchMedia("(pointer:coarse)").matches||matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0||"ontouchstart"in window)&&document.body.classList.add("touch");var n0=new F,Qr=new F,hE=new F;var i0=performance.now(),Xc=0,Yu=0,Zu=0,O0=!0;function B0(i){if(!O0)return;requestAnimationFrame(B0);let t=Math.min(.05,(i-i0)/1e3);if(i0=i,Ie+=t,k0(t),hi.render(ln,un),Xc+=t,Yu++,Xc>1.2){let e=Yu/Xc;Xc=0,Yu=0,e<40&&Zi>.6?(Zi=Math.max(.6,Zi-.15),hi.setPixelRatio(Zi),Jc()):e>57&&Zi<Ju&&(Zi=Math.min(Ju,Zi+.1),hi.setPixelRatio(Zi),Jc())}}function k0(i){HM(i),EM(),LM(i),IM(i),o0(Math.min(1,2.2*i));for(let n of jn)SM(n);{let n=Ge(L.x,L.z);L.y=L.y+(n-L.y)*Math.min(1,14*i);let s=Math.sin(L.h),r=Math.cos(L.h),a=Math.cos(L.h),o=-Math.sin(L.h),l=Math.atan2(Ge(L.x+s*1.8,L.z+r*1.8)-Ge(L.x-s*1.8,L.z-r*1.8),3.6),c=Math.atan2(Ge(L.x+a*1.2,L.z+o*1.2)-Ge(L.x-a*1.2,L.z-o*1.2),2.4);if(ne||(L.pt+=(l-L.pt)*Math.min(1,9*i),L.rl+=(c-L.rl)*Math.min(1,9*i)),ne){Fe.group.position.set(yn.x,yn.y,yn.z),Fe.group.rotation.order="YXZ",Fe.group.rotation.set(-yn.pt,yn.h,yn.rl),Gn.ph+=L.sp*i*2.6;let h=Math.sin(Gn.ph)*.8*Math.min(1,L.sp/2.5);Gn.legL.rotation.x=h,Gn.legR.rotation.x=-h,Gn.armL.rotation.x=-h*.9,Gn.armR.rotation.x=h*.9,Gn.group.position.set(L.x,L.y+Math.abs(Math.sin(Gn.ph))*.1*Math.min(1,L.sp/2.5),L.z),Gn.group.rotation.y=L.h}else Fe.group.position.set(L.x,L.y,L.z),Fe.group.rotation.order="YXZ",Fe.group.rotation.set(-L.pt,L.h,L.rl)}Fe.update(i,ne?0:L.sp,ne?0:-L.steer,Ie,Es,ce.night>.5,!1),ve.ready&&ve.engine(ne?0:Math.abs(L.sp)/((I0[Rn[As].id]||24)*.63),ne?0:L.gas>.05?1:.25,!1,Rn[As].id);for(let n of ju)n.emissiveIntensity=ce.night*.9;for(let n of AM){let s=n.userData;s.sp&&(s.sp.position.y=5.4+Math.sin(Ie*3+n.position.x)*.5);let r=1+.05*Math.sin(Ie*4)+(Ro>0?.12*Math.sin(Ie*12):0);s.ring.scale.setScalar(r),s.beam.material.opacity=.16+.06*Math.sin(Ie*4)}sr&&sr.userData.update(i,Ie,Ri==="win"),Ri==="win"&&(qu-=i,qu<=0&&(qu=.35,WM((Math.random()-.5)*30,10+Math.random()*8,(Math.random()-.5)*30))),XM(i),Ro>0&&(Ro-=i),jc=vs(jc,L.x,Math.min(1,6*i)),Qc=vs(Qc,L.z,Math.min(1,6*i)),vo+=j1(L.h-vo)*Math.min(1,5*i);let t=or===2;Fe.group.visible=ne||!t,Gn.group.visible=ne&&!t,document.body.classList.toggle("fpv",t&&!ne&&!Ts);let e=58+Vn(Math.abs(L.sp)/32,0,1)*13;if(Ts){let n=innerWidth/innerHeight<.85,s=Ee*2*(n?1.55:1.15)*ws;e=42,vi+=(0-vi)*Math.min(1,3*i),n0.set(0,s,s*.12),un.position.lerp(n0,Math.min(1,7*i)),Qr.set(0,0,0),un.lookAt(Qr)}else if(t){let n=ne?1.45:["bus","bustingkat","truk","molen","sampah","pemadam","derek","ekskavator"].includes(Rn[As].id)?2.4:1.35,s=Math.sin(L.h),r=Math.cos(L.h);vi+=(L.y+n-vi)*Math.min(1,14*i),un.position.set(L.x+s*(ne?.3:.5),vi,L.z+r*(ne?.3:.5)),Qr.set(L.x+s*30,Ge(L.x+s*30,L.z+r*30)+1.3+(vi-L.y-n),L.z+r*30),un.lookAt(Qr)}else{let n=[Math.sin(vo),Math.cos(vo)],s=Math.max(1,sh/4.6),r=or===1,a=(ne?4.6:(r?6.8:10.5)*s)*ws,o=(ne?2.4:(r?3:4.6)*Math.sqrt(s))*ws,l=L.x-n[0]*a,c=L.z-n[1]*a,h=Math.max(L.y+o,Ge(l,c)+1.2);vi+=(h-vi)*Math.min(1,9*i),un.position.set(l,vi,c);let u=ne?5:12;Qr.set(L.x+n[0]*u,Math.max(L.y+(ne?1.1:1.3),Ge(L.x+n[0]*u,L.z+n[1]*u)+.8),L.z+n[1]*u),un.lookAt(Qr)}Math.abs(un.fov-e)>.05&&(un.fov+=(e-un.fov)*Math.min(1,4*i),un.updateProjectionMatrix()),ln.fog.near=Ts?700:220,ln.fog.far=Ts?1400:640,Qn.position.set(L.x+ce.sp.x,L.y+ce.sp.y,L.z+ce.sp.z),Qn.target.position.set(L.x,L.y,L.z),Qn.target.updateMatrixWorld(),sd.position.copy(un.position),NM(),DM(),Zu-=i,Zu<=0&&(Zu=.08,YM())}ZM();var z0=null,id=null;try{z0=localStorage.getItem("rambu.veh"),id=localStorage.getItem("rambu.tod")}catch{}p0();ld(Math.max(0,Rn.findIndex(i=>i.id===z0)));eh(rd[id]?id:"siang",!0);innerWidth<760&&na(!1);rh();un.position.set(L.x-Math.sin(L.h)*10,L.y+5,L.z-Math.cos(L.h)*10);Bt("loading").classList.add("hide");Cs("\u{1F6A6} Free play! Patuhi rambu & lampu lalu lintas");requestAnimationFrame(B0);window.__game={get stops(){return ar},get zones(){return Ki},get score(){return cr},get vioN(){return ih},get camMode(){return or},set camMode(i){or=i},violate:$n,get curLim(){return wi},get RSAMP(){return Qi},get ROADS(){return qe},get WORLD(){return Ee},hAt:Ge,roadDist:Rs,P:L,scene:ln,camera:un,renderer:hi,step:k0,veh:Fe,keys:Wn,joy:$i,get M(){return wM},get boxes(){return lr},get solids(){return ts},get places(){return Co},get state(){return Ri},setVehicle:ld,newCity:cd,startMission:RM,get simT(){return Ie},set simT(i){Ie=i},setMode:Lo,openQuiz:CM,get crossings(){return jn},get signObjs(){return Io},SIGNS:Pn,FOUND:Ai,lightState:nh,get walking(){return ne},applyTod:eh,showHint:PM,stop(){O0=!1},render(){hi.render(ln,un)},VEHICLES:Rn,get vScale(){return Ji},set overview(i){Ts=i},set zoom(i){ws=i},togglePanel:na,activeTargets:T0};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
