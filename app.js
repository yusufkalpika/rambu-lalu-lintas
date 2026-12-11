(()=>{var tf=0,Wh=1,ef=2;var ks=1,nf=2,Fr=3,cs=0,Tn=1,wn=2,Hs=0,Or=1,Xh=2,qh=3,Yh=4,sf=5;var Gs=100,rf=101,af=102,of=103,lf=104,cf=200,hf=201,uf=202,df=203,Zh=204,Jh=205,ff=206,pf=207,mf=208,gf=209,_f=210,xf=211,yf=212,Mf=213,vf=214,ol=0,ll=1,cl=2,Sr=3,hl=4,ul=5,dl=6,fl=7,Kh=0,Sf=1,bf=2,mi=0,$h=1,jh=2,Qh=3,ja=4,tu=5,eu=6,nu=7;var iu=300,Vs=301,Br=302,kl=303,Hl=304,Us=1e3,hi=1001,pl=1002,an=1003,Ef=1004;var Qa=1005;var Sn=1006,Gl=1007;var Oi=1008;var Pn=1009,su=1010,ru=1011,zr=1012,Vl=1013,ii=1014,qn=1015,si=1016,Wl=1017,Xl=1018,Ws=1020,au=35902,ou=35899,lu=1021,cu=1022,ri=1023,Di=1026,Bi=1027,ql=1028,Yl=1029,hs=1030,Zl=1031;var Jl=1033,to=33776,eo=33777,no=33778,io=33779,Kl=35840,$l=35841,jl=35842,Ql=35843,tc=36196,ec=37492,nc=37496,ic=37488,sc=37489,so=37490,rc=37491,ac=37808,oc=37809,lc=37810,cc=37811,hc=37812,uc=37813,dc=37814,fc=37815,pc=37816,mc=37817,gc=37818,_c=37819,xc=37820,yc=37821,Mc=36492,vc=36494,Sc=36495,bc=36283,Ec=36284,ro=36285,Tc=36286;var ua=2300,ml=2301,rl=2302,Ih=2303,Lh=2400,Dh=2401,Nh=2402;var Tf=3200;var wc=0,wf=1,zi="",Be="srgb",da="srgb-linear",fa="linear",ve="srgb";var al=7680;var Af=519,Rf=512,Cf=513,Pf=514,hu=515,If=516,Lf=517,uu=518,du=519,fu=35044;var pu="300 es",Vn=2e3,br=2001;function z0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function k0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Df(){let i=pa("canvas");return i.style.display="block",i}var xd={},Er=null;function ma(...i){let t="THREE."+i.shift();Er?Er("log",t,...i):console.log(t,...i)}function Nf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=Nf(i);let t="THREE."+i.shift();if(Er)Er("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=Nf(i);let t="THREE."+i.shift();if(Er)Er("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ns(...i){let t=i.join(" ");t in xd||(xd[t]=!0,Jt(...i))}function Uf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ff={[ol]:ol,[cl]:dl,[hl]:hl,[Sr]:ul,[ll]:ll,[dl]:cl,[fl]:fl,[ul]:Sr},ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rh=Math.PI/180,ga=180/Math.PI;function us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function H0(i,t){return(i%t+t)%t}function ah(i,t,e){return(1-e)*i+e*t}function Of(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ac(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bf(i,t){if(t.constructor===Float32Array)return i;let e=Ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function zf(i,t){if(t.constructor===Float32Array)return i;let e=Ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},di=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(h!==_||l!==d||c!==f||u!==g){let p=l*d+c*f+u*g+h*_;p<0&&(d=-d,f=-f,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let x=Math.acos(p),v=Math.sin(x);m=Math.sin(m*x)/v,o=Math.sin(o*x)/v,l=l*m+d*o,c=c*m+f*o,u=u*m+g*o,h=h*m+_*o}else{l=l*m+d*o,c=c*m+f*o,u=u*m+g*o,h=h*m+_*o;let x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+u*h+l*f-c*d,t[e+1]=l*g+u*d+c*h-o*f,t[e+2]=c*g+u*f+o*d-l*h,t[e+3]=u*g-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oh.copy(this).projectOnVector(t),this.sub(oh)}reflect(t){return this.sub(oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oh=new D,yd=new di,jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],x=s[1],v=s[4],M=s[7],A=s[2],w=s[5],y=s[8];return r[0]=a*_+o*x+l*A,r[3]=a*p+o*v+l*w,r[6]=a*m+o*M+l*y,r[1]=c*_+u*x+h*A,r[4]=c*p+u*v+h*w,r[7]=c*m+u*M+h*y,r[2]=d*_+f*x+g*A,r[5]=d*p+f*v+g*w,r[8]=d*m+f*M+g*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,g=e*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=h*_,t[1]=(s*c-u*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ns("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lh.makeScale(t,e)),this}rotate(t){return Ns("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lh.makeRotation(-t)),this}translate(t,e){return Ns("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lh=new jt,Md=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function G0(){let i={enabled:!0,workingColorSpace:da,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[da]:{primaries:t,whitePoint:n,transfer:fa,toXYZ:Md,fromXYZ:vd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:Md,fromXYZ:vd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),i}var ge=G0();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ir,gl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ir===void 0&&(ir=pa("canvas")),ir.width=t.width,ir.height=t.height;let s=ir.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ir}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},V0=0,Tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ch(s[a].image)):r.push(ch(s[a]))}else r=ch(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ch(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var W0=0,hh=new D,bn=class i extends ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hi,s=hi,r=Sn,a=Oi,o=ri,l=Pn,c=i.DEFAULT_ANISOTROPY,u=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=us(),this.name="",this.source=new Tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hh).x}get height(){return this.source.getSize(hh).y}get depth(){return this.source.getSize(hh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Us:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Us:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=iu;bn.DEFAULT_ANISOTROPY=1;var ze=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(f+1)/2,A=(m+1)/2,w=(u+d)/4,y=(h+_)/4,E=(g+p)/4;return v>M&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=w/n,r=y/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=E/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=y/r,s=E/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(h-_)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_l=class extends ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Tr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends _l{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},_a=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xl=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Se=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,h,d,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,d,f,g,_,p)}set(t,e,n,s,r,a,o,l,c,u,h,d,f,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/sr.setFromMatrixColumn(t,0).length(),r=1/sr.setFromMatrixColumn(t,1).length(),a=1/sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*u,f=a*h,g=o*u,_=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,g=c*u,_=c*h;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,g=c*u,_=c*h;e[0]=d-_*o,e[4]=-a*h,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*u,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,f=a*h,g=o*u,_=o*h;e[0]=l*u,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*h,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*u,e[4]=_-d*h,e[8]=g*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*h+g,e[10]=d-_*h}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+_,e[5]=a*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=o*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(X0,t,q0)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Qi.crossVectors(n,Ln),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Qi.crossVectors(n,Ln)),Qi.normalize(),Io.crossVectors(Ln,Qi),s[0]=Qi.x,s[4]=Io.x,s[8]=Ln.x,s[1]=Qi.y,s[5]=Io.y,s[9]=Ln.y,s[2]=Qi.z,s[6]=Io.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],x=n[3],v=n[7],M=n[11],A=n[15],w=s[0],y=s[4],E=s[8],B=s[12],I=s[1],F=s[5],z=s[9],q=s[13],L=s[2],G=s[6],J=s[10],X=s[14],ot=s[3],Z=s[7],et=s[11],nt=s[15];return r[0]=a*w+o*I+l*L+c*ot,r[4]=a*y+o*F+l*G+c*Z,r[8]=a*E+o*z+l*J+c*et,r[12]=a*B+o*q+l*X+c*nt,r[1]=u*w+h*I+d*L+f*ot,r[5]=u*y+h*F+d*G+f*Z,r[9]=u*E+h*z+d*J+f*et,r[13]=u*B+h*q+d*X+f*nt,r[2]=g*w+_*I+p*L+m*ot,r[6]=g*y+_*F+p*G+m*Z,r[10]=g*E+_*z+p*J+m*et,r[14]=g*B+_*q+p*X+m*nt,r[3]=x*w+v*I+M*L+A*ot,r[7]=x*y+v*F+M*G+A*Z,r[11]=x*E+v*z+M*J+A*et,r[15]=x*B+v*q+M*X+A*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15],x=l*f-c*d,v=o*f-c*h,M=o*d-l*h,A=a*f-c*u,w=a*d-l*u,y=a*h-o*u;return e*(_*x-p*v+m*M)-n*(g*x-p*A+m*w)+s*(g*v-_*A+m*y)-r*(g*M-_*w+p*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],x=e*o-n*a,v=e*l-s*a,M=e*c-r*a,A=n*l-s*o,w=n*c-r*o,y=s*c-r*l,E=u*_-h*g,B=u*p-d*g,I=u*m-f*g,F=h*p-d*_,z=h*m-f*_,q=d*m-f*p,L=x*q-v*z+M*F+A*I-w*B+y*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/L;return t[0]=(o*q-l*z+c*F)*G,t[1]=(s*z-n*q-r*F)*G,t[2]=(_*y-p*w+m*A)*G,t[3]=(d*w-h*y-f*A)*G,t[4]=(l*I-a*q-c*B)*G,t[5]=(e*q-s*I+r*B)*G,t[6]=(p*M-g*y-m*v)*G,t[7]=(u*y-d*M+f*v)*G,t[8]=(a*z-o*I+c*E)*G,t[9]=(n*I-e*z-r*E)*G,t[10]=(g*w-_*M+m*x)*G,t[11]=(h*M-u*w-f*x)*G,t[12]=(o*B-a*F-l*E)*G,t[13]=(e*F-n*B+s*E)*G,t[14]=(_*v-g*A-p*x)*G,t[15]=(u*A-h*v+d*x)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,g=r*h,_=a*u,p=a*h,m=o*h,x=l*c,v=l*u,M=l*h,A=n.x,w=n.y,y=n.z;return s[0]=(1-(_+m))*A,s[1]=(f+M)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(d+m))*w,s[6]=(p+x)*w,s[7]=0,s[8]=(g+v)*y,s[9]=(p-x)*y,s[10]=(1-(d+_))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=sr.set(s[0],s[1],s[2]).length(),o=sr.set(s[4],s[5],s[6]).length(),l=sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qn.copy(this);let c=1/a,u=1/o,h=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,e.setFromRotationMatrix(Qn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Vn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Vn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===br)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Vn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Vn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===br)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},sr=new D,Qn=new Se,X0=new D(0,0,0),q0=new D(1,1,1),Qi=new D,Io=new D,Ln=new D,Sd=new Se,bd=new di,Ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bd.setFromEuler(this),this.setFromQuaternion(bd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Y0=0,Ed=new D,rr=new di,wi=new Se,Lo=new D,Qr=new D,Z0=new D,J0=new di,Td=new D(1,0,0),wd=new D(0,1,0),Ad=new D(0,0,1),Rd={type:"added"},K0={type:"removed"},ar={type:"childadded",child:null},uh={type:"childremoved",child:null},De=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Ni,n=new di,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new jt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.multiply(rr),this}rotateOnWorldAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.premultiply(rr),this}rotateX(t){return this.rotateOnAxis(Td,t)}rotateY(t){return this.rotateOnAxis(wd,t)}rotateZ(t){return this.rotateOnAxis(Ad,t)}translateOnAxis(t,e){return Ed.copy(t).applyQuaternion(this.quaternion),this.position.add(Ed.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Td,t)}translateY(t){return this.translateOnAxis(wd,t)}translateZ(t){return this.translateOnAxis(Ad,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lo.copy(t):Lo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Qr,Lo,this.up):wi.lookAt(Lo,Qr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(wi),this.quaternion.premultiply(rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rd),ar.child=t,this.dispatchEvent(ar),ar.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(K0),uh.child=t,this.dispatchEvent(uh),uh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rd),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,t,Z0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,J0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};De.DEFAULT_UP=new D(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kt=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},$0={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},Do={h:0,s:0,l:0};function dh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=H0(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=dh(a,r,t+1/3),this.g=dh(a,r,t),this.b=dh(a,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=kf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return ge.workingToColorSpace(gn.copy(this),t),Math.round(re(gn.r*255,0,255))*65536+Math.round(re(gn.g*255,0,255))*256+Math.round(re(gn.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(gn.copy(this),e);let n=gn.r,s=gn.g,r=gn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Be){ge.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,s=gn.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ts),this.setHSL(ts.h+t,ts.s+e,ts.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ts),t.getHSL(Do);let n=ah(ts.h,Do.h,e),s=ah(ts.s,Do.s,e),r=ah(ts.l,Do.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new zt;zt.NAMES=kf;var ya=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ma=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ti=new D,Ai=new D,fh=new D,Ri=new D,or=new D,lr=new D,Cd=new D,ph=new D,mh=new D,gh=new D,_h=new ze,xh=new ze,yh=new ze,Ii=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ti.subVectors(s,e),Ai.subVectors(n,e),fh.subVectors(t,e);let a=ti.dot(ti),o=ti.dot(Ai),l=ti.dot(fh),c=Ai.dot(Ai),u=Ai.dot(fh),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(a,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return _h.setScalar(0),xh.setScalar(0),yh.setScalar(0),_h.fromBufferAttribute(t,e),xh.fromBufferAttribute(t,n),yh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_h,r.x),a.addScaledVector(xh,r.y),a.addScaledVector(yh,r.z),a}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),Ai.subVectors(t,e),ti.cross(Ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ti.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;or.subVectors(s,n),lr.subVectors(r,n),ph.subVectors(t,n);let l=or.dot(ph),c=lr.dot(ph);if(l<=0&&c<=0)return e.copy(n);mh.subVectors(t,s);let u=or.dot(mh),h=lr.dot(mh);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(or,a);gh.subVectors(t,r);let f=or.dot(gh),g=lr.dot(gh);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(lr,o);let p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return Cd.subVectors(r,s),o=(h-u)/(h-u+(f-g)),e.copy(s).addScaledVector(Cd,o);let m=1/(p+_+d);return a=_*m,o=d*m,e.copy(n).addScaledVector(or,a).addScaledVector(lr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),No.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),No.copy(n.boundingBox)),No.applyMatrix4(t.matrixWorld),this.union(No)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ta),Uo.subVectors(this.max,ta),cr.subVectors(t.a,ta),hr.subVectors(t.b,ta),ur.subVectors(t.c,ta),es.subVectors(hr,cr),ns.subVectors(ur,hr),Cs.subVectors(cr,ur);let e=[0,-es.z,es.y,0,-ns.z,ns.y,0,-Cs.z,Cs.y,es.z,0,-es.x,ns.z,0,-ns.x,Cs.z,0,-Cs.x,-es.y,es.x,0,-ns.y,ns.x,0,-Cs.y,Cs.x,0];return!Mh(e,cr,hr,ur,Uo)||(e=[1,0,0,0,1,0,0,0,1],!Mh(e,cr,hr,ur,Uo))?!1:(Fo.crossVectors(es,ns),e=[Fo.x,Fo.y,Fo.z],Mh(e,cr,hr,ur,Uo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ci=[new D,new D,new D,new D,new D,new D,new D,new D],ei=new D,No=new Wn,cr=new D,hr=new D,ur=new D,es=new D,ns=new D,Cs=new D,ta=new D,Uo=new D,Fo=new D,Ps=new D;function Mh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ps.fromArray(i,r);let o=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=t.dot(Ps),c=e.dot(Ps),u=n.dot(Ps);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ye=new D,Oo=new rt,j0=0,Rn=class extends ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fu,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=t!==void 0?Ac(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Oo.fromBufferAttribute(this,e),Oo.applyMatrix3(t),this.setXY(e,Oo.x,Oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zf(t,this.array)}};var va=class extends Rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Sa=class extends Rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends Rn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Q0=new Wn,ea=new D,vh=new D,Ui=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Q0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ea.subVectors(t,this.center);let e=ea.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ea,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ea.copy(t.center).add(vh)),this.expandByPoint(ea.copy(t.center).sub(vh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},tm=0,Gn=new Se,Sh=new De,dr=new D,Dn=new Wn,na=new Wn,rn=new D,Ze=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(z0(t)?Sa:va)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Sh.lookAt(t),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];na.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(Dn.min,na.min),Dn.expandByPoint(rn),rn.addVectors(Dn.max,na.max),Dn.expandByPoint(rn)):(Dn.expandByPoint(na.min),Dn.expandByPoint(na.max))}Dn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(rn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)rn.fromBufferAttribute(o,c),l&&(dr.fromBufferAttribute(t,c),rn.add(dr)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let B=0;B<n.count;B++)o[B]=new D,l[B]=new D;let u=new D,h=new D,d=new D,f=new rt,g=new rt,_=new rt,p=new D,m=new D;function x(B,I,F){c[B]=c[I]=c[F]=1,u.fromBufferAttribute(n,B),h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,F),f.fromBufferAttribute(r,B),g.fromBufferAttribute(r,I),_.fromBufferAttribute(r,F),h.sub(u),d.sub(u),g.sub(f),_.sub(f);let z=1/(g.x*_.y-_.x*g.y);isFinite(z)&&(p.copy(h).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(z),m.copy(d).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(z),o[B].add(p),o[I].add(p),o[F].add(p),l[B].add(m),l[I].add(m),l[F].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let B=0,I=v.length;B<I;++B){let F=v[B],z=F.start,q=F.count;for(let L=z,G=z+q;L<G;L+=3)x(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new D,A=new D,w=new D,y=new D;function E(B){w.fromBufferAttribute(s,B),y.copy(w);let I=o[B];M.copy(I),M.sub(w.multiplyScalar(w.dot(I))).normalize(),A.crossVectors(y,I);let z=A.dot(l[B])<0?-1:1;a.setXYZW(B,M.x,M.y,M.z,z)}for(let B=0,I=n.count;B<I;++B)c[B]&&E(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,h=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let m=0;m<u;m++)d[g++]=c[f++]}return new Rn(d,u,h)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},yl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fu,this.updateRanges=[],this.version=0,this.uuid=us()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Pd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=us()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var vn=new D,ba=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ac(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ma("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ma("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zf(t,this.data.array)}},bh=new D,em=new D,nm=new jt,ni=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bh.subVectors(n,e).cross(em.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(bh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||nm.getNormalMatrix(t),s=this.coplanarPoint(bh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},im=0,fi=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=us(),this.name="",this.type="Material",this.blending=Or,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zh,this.blendDst=Jh,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=al,this.stencilZFail=al,this.stencilZPass=al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ni().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Fs=class extends fi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fr,ia=new D,pr=new D,mr=new D,gr=new rt,sa=new rt,Hf=new Se,Bo=new D,ra=new D,zo=new D,Id=new rt,Eh=new rt,Ld=new rt,Ar=class extends De{constructor(t=new Fs){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new Ze;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new yl(e,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new ba(n,3,0,!1)),fr.setAttribute("uv",new ba(n,2,3,!1))}this.geometry=fr,this.material=t,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pr.setFromMatrixScale(this.matrixWorld),Hf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),mr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pr.multiplyScalar(-mr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ko(Bo.set(-.5,-.5,0),mr,a,pr,s,r),ko(ra.set(.5,-.5,0),mr,a,pr,s,r),ko(zo.set(.5,.5,0),mr,a,pr,s,r),Id.set(0,0),Eh.set(1,0),Ld.set(1,1);let o=t.ray.intersectTriangle(Bo,ra,zo,!1,ia);if(o===null&&(ko(ra.set(-.5,.5,0),mr,a,pr,s,r),Eh.set(0,1),o=t.ray.intersectTriangle(Bo,zo,ra,!1,ia),o===null))return;let l=t.ray.origin.distanceTo(ia);l<t.near||l>t.far||e.push({distance:l,point:ia.clone(),uv:Ii.getInterpolation(ia,Bo,ra,zo,Id,Eh,Ld,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function ko(i,t,e,n,s,r){gr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(sa.x=r*gr.x-s*gr.y,sa.y=s*gr.x+r*gr.y):sa.copy(gr),i.copy(t),i.x+=sa.x,i.y+=sa.y,i.applyMatrix4(Hf)}var Pi=new D,Th=new D,Ho=new D,Go=new D,Ea=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Th.copy(t).add(e).multiplyScalar(.5),Ho.copy(e).sub(t).normalize(),Go.copy(this.origin).sub(Th);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ho),o=Go.dot(this.direction),l=-Go.dot(Ho),c=Go.lengthSq(),u=Math.abs(1-a*a),h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let _=1/u;h*=_,d*=_,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Th).addScaledVector(Ho,d),f}intersectSphere(t,e){if(t.radius<0)return null;Pi.subVectors(t.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,_=e.y-a.y,p=e.z-a.z,m=n.x-a.x,x=n.y-a.y,v=n.z-a.z,M=Math.abs(l),A=Math.abs(c),w=Math.abs(u),y,E,B,I,F,z,q,L,G,J,X,ot;if(M>=A&&M>=w?(B=l,z=h,G=g,ot=m,l>=0?(y=c,E=u,I=d,F=f,q=_,L=p,J=x,X=v):(y=u,E=c,I=f,F=d,q=p,L=_,J=v,X=x)):A>=w?(B=c,z=d,G=_,ot=x,c>=0?(y=u,E=l,I=f,F=h,q=p,L=g,J=v,X=m):(y=l,E=u,I=h,F=f,q=g,L=p,J=m,X=v)):(B=u,z=f,G=p,ot=v,u>=0?(y=l,E=c,I=h,F=d,q=g,L=_,J=m,X=x):(y=c,E=l,I=d,F=h,q=_,L=g,J=x,X=m)),B===0)return null;let Z=y/B,et=E/B,nt=1/B,Pt=I-Z*z,Yt=F-et*z,$=q-Z*G,St=L-et*G,It=J-Z*ot,Wt=X-et*ot,bt=It*St-Wt*$,Xt=Pt*Wt-Yt*It,Ne=$*Yt-St*Pt;if(s){if(bt<0||Xt<0||Ne<0)return null}else if((bt<0||Xt<0||Ne<0)&&(bt>0||Xt>0||Ne>0))return null;let Zt=bt+Xt+Ne;if(Zt===0)return null;let se=nt*(bt*z+Xt*G+Ne*ot);return(Zt>0?se<0:se>0)?null:this.at(se/Zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xn=class extends fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Dd=new Se,Is=new Ea,Vo=new Ui,Nd=new D,Wo=new D,Xo=new D,qo=new D,wh=new D,Yo=new D,Ud=new D,Zo=new D,Ct=class extends De{constructor(t=new Ze,e=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Yo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(wh.fromBufferAttribute(h,t),a?Yo.addScaledVector(wh,u):Yo.addScaledVector(wh.sub(e),u))}e.add(Yo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(r),Is.copy(t.ray).recast(t.near),!(Vo.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Vo,Nd)===null||Is.origin.distanceToSquared(Nd)>(t.far-t.near)**2))&&(Dd.copy(r).invert(),Is.copy(t.ray).applyMatrix4(Dd),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),v=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=x,A=v;M<A;M+=3){let w=o.getX(M),y=o.getX(M+1),E=o.getX(M+2);s=Jo(this,m,t,n,c,u,h,w,y,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let x=o.getX(p),v=o.getX(p+1),M=o.getX(p+2);s=Jo(this,a,t,n,c,u,h,x,v,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),v=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=x,A=v;M<A;M+=3){let w=M,y=M+1,E=M+2;s=Jo(this,m,t,n,c,u,h,w,y,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let x=p,v=p+1,M=p+2;s=Jo(this,a,t,n,c,u,h,x,v,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function sm(i,t,e,n,s,r,a,o){let l;if(t.side===Tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===cs,o),l===null)return null;Zo.copy(o),Zo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Zo);return c<e.near||c>e.far?null:{distance:c,point:Zo.clone(),object:i}}function Jo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Wo),i.getVertexPosition(l,Xo),i.getVertexPosition(c,qo);let u=sm(i,t,e,n,Wo,Xo,qo,Ud);if(u){let h=new D;Ii.getBarycoord(Ud,Wo,Xo,qo,h),s&&(u.uv=Ii.getInterpolatedAttribute(s,o,l,c,h,new rt)),r&&(u.uv1=Ii.getInterpolatedAttribute(r,o,l,c,h,new rt)),a&&(u.normal=Ii.getInterpolatedAttribute(a,o,l,c,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};Ii.getNormal(Wo,Xo,qo,d.normal),u.face=d,u.barycoord=h}return u}var Ta=class extends bn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=an,u=an,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wa=class extends Rn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_r=new Se,Fd=new Se,Ko=[],Od=new Wn,rm=new Se,aa=new Ct,oa=new Ui,Aa=class extends Ct{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_r),Od.copy(t.boundingBox).applyMatrix4(_r),this.boundingBox.union(Od)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_r),oa.copy(t.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(oa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(n),t.ray.intersectsSphere(oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),Fd.multiplyMatrices(n,_r),aa.matrixWorld=Fd,aa.raycast(t,Ko);for(let a=0,o=Ko.length;a<o;a++){let l=Ko[a];l.instanceId=r,l.object=this,e.push(l)}Ko.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ta(new Float32Array(s*this.count),s,this.count,ql,qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ls=new Ui,am=new rt(.5,.5),$o=new D,ss=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,a=new ni){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],x=r[12],v=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,f-u,m-g,A-x).normalize(),s[1].setComponents(c+a,f+u,m+g,A+x).normalize(),s[2].setComponents(c+o,f+h,m+_,A+v).normalize(),s[3].setComponents(c-o,f-h,m-_,A-v).normalize(),n)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,f-d,m-p,A-M).normalize();else if(s[4].setComponents(c-l,f-d,m-p,A-M).normalize(),e===Vn)s[5].setComponents(c+l,f+d,m+p,A+M).normalize();else if(e===br)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(t){Ls.center.set(0,0,0);let e=am.distanceTo(t.center);return Ls.radius=.7071067811865476+e,Ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($o.x=s.normal.x>0?t.max.x:t.min.x,$o.y=s.normal.y>0?t.max.y:t.min.y,$o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bd=new Se,Ml=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Bd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ss),n[s].setFromProjectionMatrix(Bd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ss),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Rr=class extends fi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zd=new Se,Uh=new Ea,jo=new Ui,Qo=new D,Ra=class extends De{constructor(t=new Ze,e=new Rr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,t.ray.intersectsSphere(jo)===!1)return;zd.copy(s).invert(),Uh.copy(t.ray).applyMatrix4(zd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,_=f;g<_;g++){let p=c.getX(g);Qo.fromBufferAttribute(h,p),kd(Qo,p,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,_=f;g<_;g++)Qo.fromBufferAttribute(h,g),kd(Qo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function kd(i,t,e,n,s,r,a){let o=Uh.distanceSqToPoint(i);if(o<e){let l=new D;Uh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ca=class extends bn{constructor(t=[],e=Vs,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cn=class extends bn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends bn{constructor(t,e,n=ii,s,r,a,o=an,l=an,c,u=Di,h=1){if(u!==Di&&u!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Pa=class extends Fi{constructor(t,e=ii,n=Vs,s,r,a=an,o=an,l,c=Di){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ia=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_n=class i extends Ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(h,2));function g(_,p,m,x,v,M,A,w,y,E,B){let I=M/y,F=A/E,z=M/2,q=A/2,L=w/2,G=y+1,J=E+1,X=0,ot=0,Z=new D;for(let et=0;et<J;et++){let nt=et*F-q;for(let Pt=0;Pt<G;Pt++){let Yt=Pt*I-z;Z[_]=Yt*x,Z[p]=nt*v,Z[m]=L,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[p]=0,Z[m]=w>0?1:-1,u.push(Z.x,Z.y,Z.z),h.push(Pt/y),h.push(1-et/E),X+=1}}for(let et=0;et<E;et++)for(let nt=0;nt<y;nt++){let Pt=d+nt+G*et,Yt=d+nt+G*(et+1),$=d+(nt+1)+G*(et+1),St=d+(nt+1)+G*et;l.push(Pt,Yt,St),l.push(Yt,$,St),ot+=6}o.addGroup(f,ot,B),f+=ot,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var rs=class i extends Ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,u=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(o,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},At=class i extends Ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,_=[],p=n/2,m=0;x(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new de(h,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(f,2));function x(){let M=new D,A=new D,w=0,y=(e-t)/n;for(let E=0;E<=r;E++){let B=[],I=E/r,F=I*(e-t)+t;for(let z=0;z<=s;z++){let q=z/s,L=q*l+o,G=Math.sin(L),J=Math.cos(L);A.x=F*G,A.y=-I*n+p,A.z=F*J,h.push(A.x,A.y,A.z),M.set(G,y,J).normalize(),d.push(M.x,M.y,M.z),f.push(q,1-I),B.push(g++)}_.push(B)}for(let E=0;E<s;E++)for(let B=0;B<r;B++){let I=_[B][E],F=_[B+1][E],z=_[B+1][E+1],q=_[B][E+1];(t>0||B!==0)&&(u.push(I,F,q),w+=3),(e>0||B!==r-1)&&(u.push(F,z,q),w+=3)}c.addGroup(m,w,0),m+=w}function v(M){let A=g,w=new rt,y=new D,E=0,B=M===!0?t:e,I=M===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,p*I,0),d.push(0,I,0),f.push(.5,.5),g++;let F=g;for(let z=0;z<=s;z++){let L=z/s*l+o,G=Math.cos(L),J=Math.sin(L);y.x=B*J,y.y=p*I,y.z=B*G,h.push(y.x,y.y,y.z),d.push(0,I,0),w.x=G*.5+.5,w.y=J*.5*I+.5,f.push(w.x,w.y),g++}for(let z=0;z<s;z++){let q=A+z,L=F+z;M===!0?u.push(L,L+1,q):u.push(L+1,L,q),E+=3}c.addGroup(m,E,M===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},La=class i extends At{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new rt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new Se;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(re(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(re(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Cr=class extends Un{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vl=class extends Cr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Hd=new D,Gd=new D,Ah=new mu,Rh=new mu,Ch=new mu,Pr=class extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Gd.subVectors(s[0],s[1]).add(s[0]),c=Gd);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Hd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Hd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Ah.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,_,p),Rh.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,_,p),Ch.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(Ah.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Rh.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Ch.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Ah.calc(l),Rh.calc(l),Ch.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function om(i,t){let e=1-i;return e*e*t}function lm(i,t){return 2*(1-i)*i*t}function cm(i,t){return i*i*t}function ca(i,t,e,n){return om(i,t)+lm(i,e)+cm(i,n)}function hm(i,t){let e=1-i;return e*e*e*t}function um(i,t){let e=1-i;return 3*e*e*i*t}function dm(i,t){return 3*(1-i)*i*i*t}function fm(i,t){return i*i*i*t}function ha(i,t,e,n,s){return hm(i,t)+um(i,e)+dm(i,n)+fm(i,s)}var Da=class extends Un{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ha(t,s.x,r.x,a.x,o.x),ha(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sl=class extends Un{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ha(t,s.x,r.x,a.x,o.x),ha(t,s.y,r.y,a.y,o.y),ha(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Na=class extends Un{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bl=class extends Un{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends Un{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ca(t,s.x,r.x,a.x),ca(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends Un{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ca(t,s.x,r.x,a.x),ca(t,s.y,r.y,a.y),ca(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Vd(o,l.x,c.x,u.x,h.x),Vd(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},El=Object.freeze({__proto__:null,ArcCurve:vl,CatmullRomCurve3:Pr,CubicBezierCurve:Da,CubicBezierCurve3:Sl,EllipseCurve:Cr,LineCurve:Na,LineCurve3:bl,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:Fa,SplineCurve:Oa}),Tl=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new El[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new El[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ba=class extends Tl{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Na(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ua(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Da(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Oa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Cr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ir=class extends Ba{constructor(t){super(t),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ba().fromJSON(s))}return this}};function pm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Gf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=ym(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,h=l;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<o&&(o=f),g<l&&(l=g),f>u&&(u=f),g>h&&(h=g)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return za(r,a,e,o,l,c,0),a}function Gf(i,t,e,n,s){let r;if(s===Pm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Wd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Wd(a/n|0,i[a],i[a+1],r);return r&&Lr(r,r.next)&&(Ha(r),r=r.next),r}function Os(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Lr(e,e.next)||Ge(e.prev,e,e.next)===0)){if(Ha(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function za(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Em(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?gm(i,n,s,r):mm(i)){t.push(l.i,i.i,c.i),Ha(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=_m(Os(i),t),za(i,t,e,n,s,r,2)):a===2&&xm(i,t,e,n,s,r):za(Os(i),t,e,n,s,r,1);break}}}function mm(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&la(s,o,r,l,a,c,g.x,g.y)&&Ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function gm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ge(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(u,h,d),_=Math.max(o,l,c),p=Math.max(u,h,d),m=Fh(f,g,t,e,n),x=Fh(_,p,t,e,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=m&&M&&M.z<=x;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&la(o,u,l,h,c,d,v.x,v.y)&&Ge(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=f&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&la(o,u,l,h,c,d,M.x,M.y)&&Ge(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&la(o,u,l,h,c,d,v.x,v.y)&&Ge(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=x;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&la(o,u,l,h,c,d,M.x,M.y)&&Ge(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function _m(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Lr(n,s)&&Wf(n,e,e.next,s)&&ka(n,s)&&ka(s,n)&&(t.push(n.i,e.i,s.i),Ha(e),Ha(e.next),e=i=s),e=e.next}while(e!==i);return Os(e)}function xm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Am(a,o)){let l=Xf(a,o);a=Os(a,a.next),l=Os(l,l.next),za(a,t,e,n,s,r,0),za(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ym(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Gf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(wm(c))}s.sort(Mm);for(let r=0;r<s.length;r++)e=vm(s[r],e);return e}function Mm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function vm(i,t){let e=Sm(i,t);if(!e)return t;let n=Xf(e,i);return Os(n,n.next),Os(e,e.next)}function Sm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Lr(i,e))return e;do{if(Lr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Vf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);ka(e,i)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&bm(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function bm(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function Em(i,t,e,n){let s=i;do s.z===0&&(s.z=Fh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Tm(s)}function Tm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Fh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function wm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Vf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function la(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Vf(i,t,e,n,s,r,a,o)}function Am(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Rm(i,t)&&(ka(i,t)&&ka(t,i)&&Cm(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||Lr(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Lr(i,t){return i.x===t.x&&i.y===t.y}function Wf(i,t,e,n){let s=el(Ge(i,t,e)),r=el(Ge(i,t,n)),a=el(Ge(e,n,i)),o=el(Ge(e,n,t));return!!(s!==r&&a!==o||s===0&&tl(i,e,t)||r===0&&tl(i,n,t)||a===0&&tl(e,i,n)||o===0&&tl(e,t,n))}function tl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function el(i){return i>0?1:i<0?-1:0}function Rm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Wf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ka(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function Cm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Xf(i,t){let e=Oh(i.i,i.x,i.y),n=Oh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Wd(i,t,e,n){let s=Oh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Oh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Bh=class{static triangulate(t,e,n=2){return pm(t,e,n)}},Ds=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Xd(t),qd(n,t);let a=t.length;e.forEach(Xd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,qd(n,e[l]);let o=Bh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Xd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function qd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ga=class i extends Ze{constructor(t=new Ir([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Im,v,M=!1,A,w,y,E;if(m){v=m.getSpacedPoints(u),M=!0,d=!1;let st=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(u,st),w=new D,y=new D,E=new D}d||(p=0,f=0,g=0,_=0);let B=o.extractPoints(c),I=B.shape,F=B.holes;if(!Ds.isClockWise(I)){I=I.reverse();for(let st=0,pt=F.length;st<pt;st++){let ut=F[st];Ds.isClockWise(ut)&&(F[st]=ut.reverse())}}function q(st){let ut=10000000000000001e-36,Rt=st[0];for(let vt=1;vt<=st.length;vt++){let te=vt%st.length,Ht=st[te],ue=Ht.x-Rt.x,fe=Ht.y-Rt.y,ye=ue*ue+fe*fe,O=Math.max(Math.abs(Ht.x),Math.abs(Ht.y),Math.abs(Rt.x),Math.abs(Rt.y)),Xe=ut*O*O;if(ye<=Xe){st.splice(te,1),vt--;continue}Rt=Ht}}q(I),F.forEach(q);let L=F.length,G=I;for(let st=0;st<L;st++){let pt=F[st];I=I.concat(pt)}function J(st,pt,ut){return pt||Kt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(pt,ut)}let X=I.length;function ot(st,pt,ut){let Rt,vt,te,Ht=st.x-pt.x,ue=st.y-pt.y,fe=ut.x-st.x,ye=ut.y-st.y,O=Ht*Ht+ue*ue,Xe=Ht*ye-ue*fe;if(Math.abs(Xe)>Number.EPSILON){let le=Math.sqrt(O),Re=Math.sqrt(fe*fe+ye*ye),xt=pt.x-ue/le,Ve=pt.y+Ht/le,qt=ut.x-ye/Re,$t=ut.y+fe/Re,R=((qt-xt)*ye-($t-Ve)*fe)/(Ht*ye-ue*fe);Rt=xt+Ht*R-st.x,vt=Ve+ue*R-st.y;let S=Rt*Rt+vt*vt;if(S<=2)return new rt(Rt,vt);te=Math.sqrt(S/2)}else{let le=!1;Ht>Number.EPSILON?fe>Number.EPSILON&&(le=!0):Ht<-Number.EPSILON?fe<-Number.EPSILON&&(le=!0):Math.sign(ue)===Math.sign(ye)&&(le=!0),le?(Rt=-ue,vt=Ht,te=Math.sqrt(O)):(Rt=Ht,vt=ue,te=Math.sqrt(O/2))}return new rt(Rt/te,vt/te)}let Z=[];for(let st=0,pt=G.length,ut=pt-1,Rt=st+1;st<pt;st++,ut++,Rt++)ut===pt&&(ut=0),Rt===pt&&(Rt=0),Z[st]=ot(G[st],G[ut],G[Rt]);let et=[],nt,Pt=Z.concat();for(let st=0,pt=L;st<pt;st++){let ut=F[st];nt=[];for(let Rt=0,vt=ut.length,te=vt-1,Ht=Rt+1;Rt<vt;Rt++,te++,Ht++)te===vt&&(te=0),Ht===vt&&(Ht=0),nt[Rt]=ot(ut[Rt],ut[te],ut[Ht]);et.push(nt),Pt=Pt.concat(nt)}let Yt;if(p===0)Yt=Ds.triangulateShape(G,F);else{let st=[],pt=[];for(let ut=0;ut<p;ut++){let Rt=ut/p,vt=f*Math.cos(Rt*Math.PI/2),te=g*Math.sin(Rt*Math.PI/2)+_;for(let Ht=0,ue=G.length;Ht<ue;Ht++){let fe=J(G[Ht],Z[Ht],te);Xt(fe.x,fe.y,-vt),Rt===0&&st.push(fe)}for(let Ht=0,ue=L;Ht<ue;Ht++){let fe=F[Ht];nt=et[Ht];let ye=[];for(let O=0,Xe=fe.length;O<Xe;O++){let le=J(fe[O],nt[O],te);Xt(le.x,le.y,-vt),Rt===0&&ye.push(le)}Rt===0&&pt.push(ye)}}Yt=Ds.triangulateShape(st,pt)}let $=Yt.length,St=g+_;for(let st=0;st<X;st++){let pt=d?J(I[st],Pt[st],St):I[st];M?(y.copy(A.normals[0]).multiplyScalar(pt.x),w.copy(A.binormals[0]).multiplyScalar(pt.y),E.copy(v[0]).add(y).add(w),Xt(E.x,E.y,E.z)):Xt(pt.x,pt.y,0)}for(let st=1;st<=u;st++)for(let pt=0;pt<X;pt++){let ut=d?J(I[pt],Pt[pt],St):I[pt];M?(y.copy(A.normals[st]).multiplyScalar(ut.x),w.copy(A.binormals[st]).multiplyScalar(ut.y),E.copy(v[st]).add(y).add(w),Xt(E.x,E.y,E.z)):Xt(ut.x,ut.y,h/u*st)}for(let st=p-1;st>=0;st--){let pt=st/p,ut=f*Math.cos(pt*Math.PI/2),Rt=g*Math.sin(pt*Math.PI/2)+_;for(let vt=0,te=G.length;vt<te;vt++){let Ht=J(G[vt],Z[vt],Rt);Xt(Ht.x,Ht.y,h+ut)}for(let vt=0,te=F.length;vt<te;vt++){let Ht=F[vt];nt=et[vt];for(let ue=0,fe=Ht.length;ue<fe;ue++){let ye=J(Ht[ue],nt[ue],Rt);M?Xt(ye.x,ye.y+v[u-1].y,v[u-1].x+ut):Xt(ye.x,ye.y,h+ut)}}}It(),Wt();function It(){let st=s.length/3;if(d){let pt=0,ut=X*pt;for(let Rt=0;Rt<$;Rt++){let vt=Yt[Rt];Ne(vt[2]+ut,vt[1]+ut,vt[0]+ut)}pt=u+p*2,ut=X*pt;for(let Rt=0;Rt<$;Rt++){let vt=Yt[Rt];Ne(vt[0]+ut,vt[1]+ut,vt[2]+ut)}}else{for(let pt=0;pt<$;pt++){let ut=Yt[pt];Ne(ut[2],ut[1],ut[0])}for(let pt=0;pt<$;pt++){let ut=Yt[pt];Ne(ut[0]+X*u,ut[1]+X*u,ut[2]+X*u)}}n.addGroup(st,s.length/3-st,0)}function Wt(){let st=s.length/3,pt=0;bt(G,pt),pt+=G.length;for(let ut=0,Rt=F.length;ut<Rt;ut++){let vt=F[ut];bt(vt,pt),pt+=vt.length}n.addGroup(st,s.length/3-st,1)}function bt(st,pt){let ut=st.length;for(;--ut>=0;){let Rt=ut,vt=ut-1;vt<0&&(vt=st.length-1);for(let te=0,Ht=u+p*2;te<Ht;te++){let ue=X*te,fe=X*(te+1),ye=pt+Rt+ue,O=pt+vt+ue,Xe=pt+vt+fe,le=pt+Rt+fe;Zt(ye,O,Xe,le)}}}function Xt(st,pt,ut){l.push(st),l.push(pt),l.push(ut)}function Ne(st,pt,ut){se(st),se(pt),se(ut);let Rt=s.length/3,vt=x.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);he(vt[0]),he(vt[1]),he(vt[2])}function Zt(st,pt,ut,Rt){se(st),se(pt),se(Rt),se(pt),se(ut),se(Rt);let vt=s.length/3,te=x.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);he(te[0]),he(te[1]),he(te[3]),he(te[1]),he(te[2]),he(te[3])}function se(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function he(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Lm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new El[s.type]().fromJSON(s)),new i(n,t.options)}},Im={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new rt(r,a),new rt(o,l),new rt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-h),new rt(d,1-g),new rt(_,1-m)]:[new rt(o,1-l),new rt(u,1-h),new rt(f,1-g),new rt(p,1-m)]}};function Lm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Dr=class i extends Ze{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=re(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,h=new D,d=new rt,f=new D,g=new D,_=new D,p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let x=0;x<=e;x++){let v=n+x*u*s,M=Math.sin(v),A=Math.cos(v);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*M,h.y=t[w].y,h.z=t[w].x*A,a.push(h.x,h.y,h.z),d.x=x/e,d.y=w/(t.length-1),o.push(d.x,d.y);let y=l[3*w+0]*M,E=l[3*w+1],B=l[3*w+0]*A;c.push(y,E,B)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){let M=v+x*t.length,A=M,w=M+t.length,y=M+t.length+1,E=M+1;r.push(A,w,E),r.push(y,E,w)}this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("uv",new de(o,2)),this.setAttribute("normal",new de(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Fn=class i extends Ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<u;m++){let x=m*d-a;for(let v=0;v<c;v++){let M=v*h-r;g.push(M,-x,0),_.push(0,0,1),p.push(v/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let v=x+c*m,M=x+c*(m+1),A=x+1+c*(m+1),w=x+1+c*m;f.push(v,M,w),f.push(M,A,w)}this.setIndex(f),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Va=class i extends Ze{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=t,d=(e-t)/s,f=new D,g=new rt;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,u.push(g.x,g.y)}h+=d}for(let _=0;_<s;_++){let p=_*(n+1);for(let m=0;m<n;m++){let x=m+p,v=x,M=x+n+1,A=x+n+2,w=x+1;o.push(v,M,w),o.push(M,A,w)}}this.setIndex(o),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var En=class i extends Ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new D,d=new D,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let x=[],v=m/n,M=a+v*o,A=t*Math.cos(M),w=Math.sqrt(t*t-A*A),y=0;m===0&&a===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let B=E/e,I=s+B*r;h.x=-w*Math.cos(I),h.y=A,h.z=w*Math.sin(I),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),p.push(B+y,1-v),x.push(c++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let v=u[m][x+1],M=u[m][x],A=u[m+1][x],w=u[m+1][x+1];(m!==0||a>0)&&f.push(v,M,w),(m!==n-1||l<Math.PI)&&f.push(M,A,w)}this.setIndex(f),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var We=class i extends Ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new D,f=new D,g=new D;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let m=0;m<=s;m++){let x=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),g.subVectors(f,d).normalize(),u.push(g.x,g.y,g.z),h.push(m/s),h.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,x=(s+1)*(_-1)+p-1,v=(s+1)*(_-1)+p,M=(s+1)*_+p;l.push(m,x,M),l.push(x,v,M)}this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Wa=class i extends Ze{constructor(t=new Fa(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new rt,u=new D,h=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new de(h,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(f,2));function _(){for(let v=0;v<e;v++)p(v);p(r===!1?e:0),x(),m()}function p(v){u=t.getPointAt(v/e,u);let M=a.normals[v],A=a.binormals[v];for(let w=0;w<=s;w++){let y=w/s*Math.PI*2,E=Math.sin(y),B=-Math.cos(y);l.x=B*M.x+E*A.x,l.y=B*M.y+E*A.y,l.z=B*M.z+E*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=e;v++)for(let M=1;M<=s;M++){let A=(s+1)*(v-1)+(M-1),w=(s+1)*v+(M-1),y=(s+1)*v+M,E=(s+1)*(v-1)+M;g.push(A,w,E),g.push(w,y,E)}}function x(){for(let v=0;v<=e;v++)for(let M=0;M<=s;M++)c.x=v/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new El[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Yd(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Yd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=Xs(i[e]);for(let s in n)t[s]=n[s]}return t}function Yd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Dm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var qf={clone:Xs,merge:xn},Nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pi=class extends fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nm,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=Dm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wl=class extends pi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ft=class extends fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Bs=class extends Ft{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Al=class extends fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rl=class extends fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function nl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var as=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cl=class extends as{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dh:r=t,o=2*e-n;break;case Nh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dh:a=t,l=2*n-e;break;case Nh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,x=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,v=(-1-f)*p+(1.5+f)*_+.5*g,M=f*p-f*_;for(let A=0;A!==o;++A)r[A]=m*a[u+A]+x*a[c+A]+v*a[l+A]+M*a[h+A];return r}},Pl=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},Il=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ll=class extends as{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-e)/(s-e),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=f*d+g*2,x=h[m],v=h[m+1],M=t*d+g*2,A=u[M],w=u[M+1],y=Om(n,e,x,A,s);r[g]=Yf(y,_,v,w,p)}return r}};function Yf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Fm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Om(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Yf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Fm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var On=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xr(e,this.TimeBufferType),this.values=xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xr(t.times,Array),values:xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),nl(t.settings)&&(n.settings={inTangents:xr(t.settings.inTangents,Array),outTangents:xr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ll(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ua:e=this.InterpolantFactoryMethodDiscrete;break;case ml:e=this.InterpolantFactoryMethodLinear;break;case rl:e=this.InterpolantFactoryMethodSmooth;break;case Ih:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return ml;case this.InterpolantFactoryMethodSmooth:return rl;case this.InterpolantFactoryMethodBezier:return Ih}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;nl(this.settings)&&(Zd(this.settings.inTangents,t),Zd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;nl(this.settings)&&(Jd(this.settings.inTangents,t),Jd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&k0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let _=e[h+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,nl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Jd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=ml;var os=class extends On{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=ua;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Dl.prototype.ValueTypeName="color";var Nl=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Nl.prototype.ValueTypeName="number";var Ul=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)di.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xa=class extends On{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}};Xa.prototype.ValueTypeName="quaternion";Xa.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends On{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=ua;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Fl.prototype.ValueTypeName="vector";var Ol=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zf=new Ol,Bl=class{constructor(t){this.manager=t!==void 0?t:Zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var zs=class extends De{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},qa=class extends zs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ph=new Se,Kd=new D,$d=new D,Nr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Kd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kd),$d.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($d),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ph.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ph,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===br||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ph)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},il=new D,sl=new di,ci=new D,Ya=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(il,sl,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(il,sl,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},is=new D,jd=new rt,Qd=new rt,hn=class extends Ya{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(rh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,jd,Qd),e.subVectors(Qd,jd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zh=class extends Nr{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=ga*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Za=class extends zs{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new zh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},kh=class extends Nr{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},Ja=class extends zs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ka=class extends Ya{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hh=class extends Nr{constructor(){super(new Ka(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$a=class extends zs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new Hh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var yr=-90,Mr=1,Ur=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(yr,Mr,t,e);s.layers=this.layers,this.add(s);let r=new hn(yr,Mr,t,e);r.layers=this.layers,this.add(r);let a=new hn(yr,Mr,t,e);a.layers=this.layers,this.add(a);let o=new hn(yr,Mr,t,e);o.layers=this.layers,this.add(o);let l=new hn(yr,Mr,t,e);l.layers=this.layers,this.add(l);let c=new hn(yr,Mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},zl=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _u="\\[\\]\\.:\\/",Bm=new RegExp("["+_u+"]","g"),xu="[^"+_u+"]",zm="[^"+_u.replace("\\.","")+"]",km=/((?:WC+[\/:])*)/.source.replace("WC",xu),Hm=/(WCOD+)?/.source.replace("WCOD",zm),Gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xu),Vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xu),Wm=new RegExp("^"+km+Hm+Gm+Vm+"$"),Xm=["material","materials","bones","map"],Gh=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bm,"")}static parseTrackName(t){let e=Wm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Gh;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var VM=new Float32Array(1);var Vh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function yu(i,t,e,n){let s=qm(n);switch(e){case lu:return i*t;case ql:return i*t/s.components*s.byteLength;case Yl:return i*t/s.components*s.byteLength;case hs:return i*t*2/s.components*s.byteLength;case Zl:return i*t*2/s.components*s.byteLength;case cu:return i*t*3/s.components*s.byteLength;case ri:return i*t*4/s.components*s.byteLength;case Jl:return i*t*4/s.components*s.byteLength;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $l:case Ql:return Math.max(i,16)*Math.max(t,8)/4;case Kl:case jl:return Math.max(i,8)*Math.max(t,8)/2;case tc:case ec:case ic:case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nc:case so:case rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Mc:case vc:case Sc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bc:case Ec:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ro:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qm(i){switch(i){case Pn:case su:return{byteLength:1,components:1};case zr:case ru:case si:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case ii:case Vl:case qn:return{byteLength:4,components:1};case au:case ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function gp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Zm(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let _=h[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Km=`#ifdef USE_ALPHAHASH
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
#endif`,$m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eg=`#ifdef USE_AOMAP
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
#endif`,ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ig=`#ifdef USE_BATCHING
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
#endif`,sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,og=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lg=`#ifdef USE_IRIDESCENCE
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
#endif`,cg=`#ifdef USE_BUMPMAP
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xg=`#define PI 3.141592653589793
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
} // validated`,yg=`vec3 transformedNormal = objectNormal;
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
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ug=`#ifdef USE_GRADIENTMAP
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
}`,Fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xg=`PhysicalMaterial material;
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
#endif`,qg=`uniform sampler2D dfgLUT;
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
}`,Yg=`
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
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s_=`#if defined( USE_POINTS_UV )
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
#endif`,r_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l_=`#if defined( USE_MORPHCOLORS )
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
#endif`,c_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h_=`#ifdef USE_MORPHTARGETS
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
#endif`,u_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,__=`#ifdef USE_NORMALMAP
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
#endif`,x_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D_=`float getShadowMask() {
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
}`,N_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U_=`#ifdef USE_SKINNING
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
#endif`,F_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O_=`#ifdef USE_SKINNING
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
#endif`,B_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G_=`#ifdef USE_TRANSMISSION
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
#endif`,V_=`#ifdef USE_TRANSMISSION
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J_=`uniform sampler2D t2D;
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$_=`uniform float backgroundBlurriness;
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
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`#include <common>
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
}`,ex=`#if DEPTH_PACKING == 3200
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
}`,nx=`#define DISTANCE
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
}`,ix=`#define DISTANCE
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`uniform float scale;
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
}`,ox=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,cx=`uniform vec3 diffuse;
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
}`,hx=`#define LAMBERT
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
}`,ux=`#define LAMBERT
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
}`,dx=`#define MATCAP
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
}`,fx=`#define MATCAP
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
}`,px=`#define NORMAL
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
}`,mx=`#define NORMAL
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
}`,gx=`#define PHONG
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
}`,_x=`#define PHONG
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
}`,xx=`#define STANDARD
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
}`,yx=`#define STANDARD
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
}`,Mx=`#define TOON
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
}`,vx=`#define TOON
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
}`,Sx=`uniform float size;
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
}`,bx=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,Tx=`uniform vec3 color;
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
}`,wx=`uniform float rotation;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Jm,alphahash_pars_fragment:Km,alphamap_fragment:$m,alphamap_pars_fragment:jm,alphatest_fragment:Qm,alphatest_pars_fragment:tg,aomap_fragment:eg,aomap_pars_fragment:ng,batching_pars_vertex:ig,batching_vertex:sg,begin_vertex:rg,beginnormal_vertex:ag,bsdfs:og,iridescence_fragment:lg,bumpmap_pars_fragment:cg,clipping_planes_fragment:hg,clipping_planes_pars_fragment:ug,clipping_planes_pars_vertex:dg,clipping_planes_vertex:fg,color_fragment:pg,color_pars_fragment:mg,color_pars_vertex:gg,color_vertex:_g,common:xg,defaultnormal_vertex:yg,displacementmap_pars_vertex:Mg,displacementmap_vertex:vg,emissivemap_fragment:Sg,emissivemap_pars_fragment:bg,colorspace_fragment:Eg,colorspace_pars_fragment:Tg,envmap_fragment:wg,envmap_common_pars_fragment:Ag,envmap_pars_fragment:Rg,envmap_pars_vertex:Cg,envmap_physical_pars_fragment:kg,envmap_vertex:Pg,fog_vertex:Ig,fog_pars_vertex:Lg,fog_fragment:Dg,fog_pars_fragment:Ng,gradientmap_pars_fragment:Ug,lightmap_pars_fragment:Fg,lights_lambert_fragment:Og,lights_lambert_pars_fragment:Bg,lights_pars_begin:zg,lights_toon_fragment:Hg,lights_toon_pars_fragment:Gg,lights_phong_fragment:Vg,lights_phong_pars_fragment:Wg,lights_physical_fragment:Xg,lights_physical_pars_fragment:qg,lights_fragment_begin:Yg,lights_fragment_maps:Zg,lights_fragment_end:Jg,lightprobes_pars_fragment:Kg,logdepthbuf_fragment:$g,logdepthbuf_pars_fragment:jg,logdepthbuf_pars_vertex:Qg,logdepthbuf_vertex:t_,map_fragment:e_,map_pars_fragment:n_,map_particle_fragment:i_,map_particle_pars_fragment:s_,metalnessmap_fragment:r_,metalnessmap_pars_fragment:a_,morphinstance_vertex:o_,morphcolor_vertex:l_,morphnormal_vertex:c_,morphtarget_pars_vertex:h_,morphtarget_vertex:u_,normal_fragment_begin:d_,normal_fragment_maps:f_,normal_pars_fragment:p_,normal_pars_vertex:m_,normal_vertex:g_,normalmap_pars_fragment:__,clearcoat_normal_fragment_begin:x_,clearcoat_normal_fragment_maps:y_,clearcoat_pars_fragment:M_,iridescence_pars_fragment:v_,opaque_fragment:S_,packing:b_,premultiplied_alpha_fragment:E_,project_vertex:T_,dithering_fragment:w_,dithering_pars_fragment:A_,roughnessmap_fragment:R_,roughnessmap_pars_fragment:C_,shadowmap_pars_fragment:P_,shadowmap_pars_vertex:I_,shadowmap_vertex:L_,shadowmask_pars_fragment:D_,skinbase_vertex:N_,skinning_pars_vertex:U_,skinning_vertex:F_,skinnormal_vertex:O_,specularmap_fragment:B_,specularmap_pars_fragment:z_,tonemapping_fragment:k_,tonemapping_pars_fragment:H_,transmission_fragment:G_,transmission_pars_fragment:V_,uv_pars_fragment:W_,uv_pars_vertex:X_,uv_vertex:q_,worldpos_vertex:Y_,background_vert:Z_,background_frag:J_,backgroundCube_vert:K_,backgroundCube_frag:$_,cube_vert:j_,cube_frag:Q_,depth_vert:tx,depth_frag:ex,distance_vert:nx,distance_frag:ix,equirect_vert:sx,equirect_frag:rx,linedashed_vert:ax,linedashed_frag:ox,meshbasic_vert:lx,meshbasic_frag:cx,meshlambert_vert:hx,meshlambert_frag:ux,meshmatcap_vert:dx,meshmatcap_frag:fx,meshnormal_vert:px,meshnormal_frag:mx,meshphong_vert:gx,meshphong_frag:_x,meshphysical_vert:xx,meshphysical_frag:yx,meshtoon_vert:Mx,meshtoon_frag:vx,points_vert:Sx,points_frag:bx,shadow_vert:Ex,shadow_frag:Tx,sprite_vert:wx,sprite_frag:Ax},Tt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},_i={basic:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:xn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:xn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:xn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:xn([Tt.points,Tt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:xn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:xn([Tt.common,Tt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:xn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:xn([Tt.sprite,Tt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:xn([Tt.common,Tt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:xn([Tt.lights,Tt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};_i.physical={uniforms:xn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Rc={r:0,b:0,g:0},Rx=new Se,_p=new jt;_p.set(-1,0,0,0,1,0,0,0,1);function Cx(i,t,e,n,s,r){let a=new zt(0),o=s===!0?0:1,l,c,u=null,h=0,d=null;function f(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let M=x.backgroundBlurriness>0;v=t.get(v,M)}return v}function g(x){let v=!1,M=f(x);M===null?p(a,o):M&&M.isColor&&(p(M,1),v=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,v){let M=f(v);M&&M.isCubeTexture?(c===void 0&&(c=new Ct(new _n(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:Xs(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_p),c.material.toneMapped=ge.getTransfer(M.colorSpace)!==ve,(u!==M||h!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ct(new Fn(2,2),new pi({name:"BackgroundMaterial",uniforms:Xs(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ge.getTransfer(M.colorSpace)!==ve,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,v){x.getRGB(Rc,gu(i)),e.buffers.color.setClear(Rc.r,Rc.g,Rc.b,v,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),o=v,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,p(a,o)},render:g,addToRenderList:_,dispose:m}}function Px(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(F,z,q,L,G){let J=!1,X=h(F,L,q,z);r!==X&&(r=X,c(r.object)),J=f(F,L,q,G),J&&g(F,L,q,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,M(F,z,q,L),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function h(F,z,q,L){let G=L.wireframe===!0,J=n[z.id];J===void 0&&(J={},n[z.id]=J);let X=F.isInstancedMesh===!0?F.id:0,ot=J[X];ot===void 0&&(ot={},J[X]=ot);let Z=ot[q.id];Z===void 0&&(Z={},ot[q.id]=Z);let et=Z[G];return et===void 0&&(et=d(l()),Z[G]=et),et}function d(F){let z=[],q=[],L=[];for(let G=0;G<e;G++)z[G]=0,q[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:q,attributeDivisors:L,object:F,attributes:{},index:null}}function f(F,z,q,L){let G=r.attributes,J=z.attributes,X=0,ot=q.getAttributes();for(let Z in ot)if(ot[Z].location>=0){let nt=G[Z],Pt=J[Z];if(Pt===void 0&&(Z==="instanceMatrix"&&F.instanceMatrix&&(Pt=F.instanceMatrix),Z==="instanceColor"&&F.instanceColor&&(Pt=F.instanceColor)),nt===void 0||nt.attribute!==Pt||Pt&&nt.data!==Pt.data)return!0;X++}return r.attributesNum!==X||r.index!==L}function g(F,z,q,L){let G={},J=z.attributes,X=0,ot=q.getAttributes();for(let Z in ot)if(ot[Z].location>=0){let nt=J[Z];nt===void 0&&(Z==="instanceMatrix"&&F.instanceMatrix&&(nt=F.instanceMatrix),Z==="instanceColor"&&F.instanceColor&&(nt=F.instanceColor));let Pt={};Pt.attribute=nt,nt&&nt.data&&(Pt.data=nt.data),G[Z]=Pt,X++}r.attributes=G,r.attributesNum=X,r.index=L}function _(){let F=r.newAttributes;for(let z=0,q=F.length;z<q;z++)F[z]=0}function p(F){m(F,0)}function m(F,z){let q=r.newAttributes,L=r.enabledAttributes,G=r.attributeDivisors;q[F]=1,L[F]===0&&(i.enableVertexAttribArray(F),L[F]=1),G[F]!==z&&(i.vertexAttribDivisor(F,z),G[F]=z)}function x(){let F=r.newAttributes,z=r.enabledAttributes;for(let q=0,L=z.length;q<L;q++)z[q]!==F[q]&&(i.disableVertexAttribArray(q),z[q]=0)}function v(F,z,q,L,G,J,X){X===!0?i.vertexAttribIPointer(F,z,q,G,J):i.vertexAttribPointer(F,z,q,L,G,J)}function M(F,z,q,L){_();let G=L.attributes,J=q.getAttributes(),X=z.defaultAttributeValues;for(let ot in J){let Z=J[ot];if(Z.location>=0){let et=G[ot];if(et===void 0&&(ot==="instanceMatrix"&&F.instanceMatrix&&(et=F.instanceMatrix),ot==="instanceColor"&&F.instanceColor&&(et=F.instanceColor)),et!==void 0){let nt=et.normalized,Pt=et.itemSize,Yt=t.get(et);if(Yt===void 0)continue;let $=Yt.buffer,St=Yt.type,It=Yt.bytesPerElement,Wt=St===i.INT||St===i.UNSIGNED_INT||et.gpuType===Vl;if(et.isInterleavedBufferAttribute){let bt=et.data,Xt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Ne=et.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Zt=0;Zt<Z.locationSize;Zt++)m(Z.location+Zt,bt.meshPerAttribute);F.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Zt=0;Zt<Z.locationSize;Zt++)p(Z.location+Zt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Zt=0;Zt<Z.locationSize;Zt++)v(Z.location+Zt,Pt/Z.locationSize,St,nt,Xt*It,(Ne+Pt/Z.locationSize*Zt)*It,Wt)}else{if(et.isInstancedBufferAttribute){for(let bt=0;bt<Z.locationSize;bt++)m(Z.location+bt,et.meshPerAttribute);F.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let bt=0;bt<Z.locationSize;bt++)p(Z.location+bt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let bt=0;bt<Z.locationSize;bt++)v(Z.location+bt,Pt/Z.locationSize,St,nt,Pt*It,Pt/Z.locationSize*bt*It,Wt)}}else if(X!==void 0){let nt=X[ot];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(Z.location,nt);break;case 3:i.vertexAttrib3fv(Z.location,nt);break;case 4:i.vertexAttrib4fv(Z.location,nt);break;default:i.vertexAttrib1fv(Z.location,nt)}}}}x()}function A(){B();for(let F in n){let z=n[F];for(let q in z){let L=z[q];for(let G in L){let J=L[G];for(let X in J)u(J[X].object),delete J[X];delete L[G]}}delete n[F]}}function w(F){if(n[F.id]===void 0)return;let z=n[F.id];for(let q in z){let L=z[q];for(let G in L){let J=L[G];for(let X in J)u(J[X].object),delete J[X];delete L[G]}}delete n[F.id]}function y(F){for(let z in n){let q=n[z];for(let L in q){let G=q[L];if(G[F.id]===void 0)continue;let J=G[F.id];for(let X in J)u(J[X].object),delete J[X];delete G[F.id]}}}function E(F){for(let z in n){let q=n[z],L=F.isInstancedMesh===!0?F.id:0,G=q[L];if(G!==void 0){for(let J in G){let X=G[J];for(let ot in X)u(X[ot].object),delete X[ot];delete G[J]}delete q[L],Object.keys(q).length===0&&delete n[z]}}}function B(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function Ix(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Lx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==ri&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let E=y===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Pn&&y!==qn&&!E&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Jt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:M,maxSamples:A,samples:w}}function Dx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ni,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let x=r?0:n,v=x*4,M=m.clippingState||null;l.value=M,M=u(g,d,v,f);for(let A=0;A!==v;++A)M[A]=e[A];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){let _=h!==null?h.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,M=f;v!==_;++v,M+=4)a.copy(h[v]).applyMatrix4(x,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var lo=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ca(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Hs});r.uniforms.tEquirect.value=e;let a=new Ct(s,r),o=e.minFilter;return e.minFilter===Oi&&(e.minFilter=Sn),new Ur(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Jf=256,Nx=3,Ux=20,xp=256,yp=16,Fx=3,Ox=new D,Bx=new zt,Pc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ur(1,10,null),this._boxMesh=new Ct(new _n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ox}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Bx));let p=new Ur(n,s,u);return p.position.copy(o),p.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Jf,Of(t))}_fromTexture(t,e){t.mapping===Vs||t.mapping===Br?this._setSize(t.image.length===0?Jf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Kf(t,!1,!1),n=Math.log2(t)-Nx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Kf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Vs||t.mapping===Br?(this._cubemapMaterial===null&&(this._cubemapMaterial=jf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$f()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zx(),this._integrationMaterial=kx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/yp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Fx)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(xp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Hx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Kf(i,t,e){return new lo(i,{minFilter:Oi,generateMipmaps:t,type:si,colorSpace:da,depthBuffer:e})}function co(i,t,e){return new pi({name:i,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:Tn,blending:Hs,depthTest:!1,depthWrite:!1})}function zx(){return co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xp}u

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
	`)}function kx(){return co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yp}},`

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
	`)}function Hx(){return co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ux}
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
	`)}function $f(){return co("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jf(){return co("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Gx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===kl||f===Hl)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new lo(g.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===kl||f===Hl,_=f===Vs||f===Br;if(g||_){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Pc(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let x=d.image;return g&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Pc(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,f){return f===kl?d.mapping=Vs:f===Hl&&(d.mapping=Br),d}function l(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Vx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ns("WebGLRenderer: "+n+" extension not supported."),s}}}function Wx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function u(g){let _=g.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function h(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let x=_!==null?_.array.length:p.array.length/3-1,v=p.count>=65535?Sa:va,M=new v(Math.ceil(x/3)*6,1),A=M.array;if(_!==null){let y=_.array;m=_.version;for(let E=0,B=0;E<x;E+=3){let I=y[E+0],F=y[E+1],z=y[E+2];A[B++]=I,A[B++]=F,A[B++]=F,A[B++]=z,A[B++]=z,A[B++]=I}}else{m=p.version;for(let y=0,E=0;y<x;y+=3){let B=y+0,I=y+1,F=y+2;A[E++]=B,A[E++]=I,A[E++]=I,A[E++]=F,A[E++]=F,A[E++]=B}}M.version=m;let w=r.get(g);w&&t.remove(w),r.set(g,M)}function d(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&h(g)}else h(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Xx(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),e.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),e.update(d,n,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function qx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yx(i,t,e){let n=new WeakMap,s=new ze;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let B=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",B)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let M=o.attributes.position.count*v,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*A*4*h),y=new _a(w,M,A,h);y.type=qn,y.needsUpdate=!0;let E=v*4;for(let I=0;I<h;I++){let F=p[I],z=m[I],q=x[I],L=M*A*4*I;for(let G=0;G<F.count;G++){let J=G*E;f===!0&&(s.fromBufferAttribute(F,G),w[L+J+0]=s.x,w[L+J+1]=s.y,w[L+J+2]=s.z,w[L+J+3]=0),g===!0&&(s.fromBufferAttribute(z,G),w[L+J+4]=s.x,w[L+J+5]=s.y,w[L+J+6]=s.z,w[L+J+7]=0),_===!0&&(s.fromBufferAttribute(q,G),w[L+J+8]=s.x,w[L+J+9]=s.y,w[L+J+10]=s.z,w[L+J+11]=q.itemSize===4?s.w:1)}}d={count:h,texture:y,size:new rt(M,A)},n.set(o,d),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Zx(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Jx={[$h]:"LINEAR_TONE_MAPPING",[jh]:"REINHARD_TONE_MAPPING",[Qh]:"CINEON_TONE_MAPPING",[ja]:"ACES_FILMIC_TONE_MAPPING",[eu]:"AGX_TONE_MAPPING",[nu]:"NEUTRAL_TONE_MAPPING",[tu]:"CUSTOM_TONE_MAPPING"};function Kx(i,t,e,n,s,r){let a=new Nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ze;u.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new de([0,2,0,0,2,0],2));let h=new wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ct(u,h),f=new Ka(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,x=null,v=[],M=!1;this.setSize=function(A,w){a.setSize(A,w),o!==null&&o.setSize(A,w),l!==null&&l.setSize(A,w);for(let y=0;y<v.length;y++){let E=v[y];E.setSize&&E.setSize(A,w)}},this.setEffects=function(A){v=A,M=v.length>0&&v[0].isRenderPass===!0;let w=a.width,y=a.height;v.length>0&&o===null&&(o=new Nn(w,y,{type:si,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(w,y,{type:si,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&v.some(B=>B.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Fi(w,y),r===!0&&(c.format=Bi,c.type=Ws)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let B=0;B<v.length;B++){let I=v[B];I.setSize&&I.setSize(w,y),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(A,w){if(p||A.toneMapping===mi&&v.length===0)return!1;if(x=w,w!==null){let y=w.width,E=w.height;(a.width!==y||a.height!==E)&&this.setSize(y,E)}return M===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=mi,!0},this.hasRenderPass=function(){return M},this.end=function(A,w){A.toneMapping=m,p=!0;let y=a,E=o;for(let B=0;B<v.length;B++){let I=v[B];I.enabled!==!1&&(I.render(A,E,y,w),I.needsSwap!==!1&&(y=E,E=E===o?l:o))}if(g!==A.outputColorSpace||_!==A.toneMapping){g=A.outputColorSpace,_=A.toneMapping,h.defines={},ge.getTransfer(g)===ve&&(h.defines.SRGB_TRANSFER="");let B=Jx[_];B&&(h.defines[B]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,A.setRenderTarget(x),A.render(d,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Mp=new bn,vp=new Fi(1,1),Sp=new Pa(1),bp=new _a,Ep=new xl,Tp=new Ca,Qf=[],tp=[],ep=new Float32Array(16),np=new Float32Array(9),ip=new Float32Array(4);function Hr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Qf[s];if(r===void 0&&(r=new Float32Array(s),Qf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Lc(i,t){let e=tp[t];e===void 0&&(e=new Int32Array(t),tp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $x(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function ey(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;ip.set(n),i.uniformMatrix2fv(this.addr,!1,ip),Qe(e,n)}}function ny(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;np.set(n),i.uniformMatrix3fv(this.addr,!1,np),Qe(e,n)}}function iy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;ep.set(n),i.uniformMatrix4fv(this.addr,!1,ep),Qe(e,n)}}function sy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function ly(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function Dc(i){return i.version===0&&(i.compareFunction=du,i.needsUpdate=!0),i}function dy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Dc(vp):r=Mp,e.setTexture2D(t||r,s)}function fy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ep,s)}function py(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Dc(Sp):r=Tp,e.setTextureCube(t||r,s)}function my(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bp,s)}function gy(i){switch(i){case 5126:return $x;case 35664:return jx;case 35665:return Qx;case 35666:return ty;case 35674:return ey;case 35675:return ny;case 35676:return iy;case 5124:case 35670:return sy;case 35667:case 35671:return ry;case 35668:case 35672:return ay;case 35669:case 35673:return oy;case 5125:return ly;case 36294:return cy;case 36295:return hy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}function _y(i,t){i.uniform1fv(this.addr,t)}function xy(i,t){let e=Hr(t,this.size,2);i.uniform2fv(this.addr,e)}function yy(i,t){let e=Hr(t,this.size,3);i.uniform3fv(this.addr,e)}function My(i,t){let e=Hr(t,this.size,4);i.uniform4fv(this.addr,e)}function vy(i,t){let e=Hr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Sy(i,t){let e=Hr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function by(i,t){let e=Hr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ey(i,t){i.uniform1iv(this.addr,t)}function Ty(i,t){i.uniform2iv(this.addr,t)}function wy(i,t){i.uniform3iv(this.addr,t)}function Ay(i,t){i.uniform4iv(this.addr,t)}function Ry(i,t){i.uniform1uiv(this.addr,t)}function Cy(i,t){i.uniform2uiv(this.addr,t)}function Py(i,t){i.uniform3uiv(this.addr,t)}function Iy(i,t){i.uniform4uiv(this.addr,t)}function Ly(i,t,e){let n=this.cache,s=t.length,r=Lc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Dc(vp):a=Mp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Dy(i,t,e){let n=this.cache,s=t.length,r=Lc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ep,r[a])}function Ny(i,t,e){let n=this.cache,s=t.length,r=Lc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Dc(Sp):a=Tp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Uy(i,t,e){let n=this.cache,s=t.length,r=Lc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||bp,r[a])}function Fy(i){switch(i){case 5126:return _y;case 35664:return xy;case 35665:return yy;case 35666:return My;case 35674:return vy;case 35675:return Sy;case 35676:return by;case 5124:case 35670:return Ey;case 35667:case 35671:return Ty;case 35668:case 35672:return wy;case 35669:case 35673:return Ay;case 5125:return Ry;case 36294:return Cy;case 36295:return Py;case 36296:return Iy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ly;case 35679:case 36299:case 36307:return Dy;case 35680:case 36300:case 36308:case 36293:return Ny;case 36289:case 36303:case 36311:case 36292:return Uy}}var Su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gy(e.type)}},bu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fy(e.type)}},Eu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function sp(i,t){i.seq.push(t),i.map[t.id]=t}function Oy(i,t,e){let n=i.name,s=n.length;for(Mu.lastIndex=0;;){let r=Mu.exec(n),a=Mu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){sp(e,c===void 0?new Su(o,i,t):new bu(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Eu(o),sp(e,h)),e=h}}}var kr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Oy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function rp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var By=37297,zy=0;function ky(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ap=new jt;function Hy(i){ge._getMatrix(ap,ge.workingColorSpace,i);let t=`mat3( ${ap.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case fa:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function op(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ky(i.getShaderSource(t),o)}else return r}function Gy(i,t){let e=Hy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vy={[$h]:"Linear",[jh]:"Reinhard",[Qh]:"Cineon",[ja]:"ACESFilmic",[eu]:"AgX",[nu]:"Neutral",[tu]:"Custom"};function Wy(i,t){let e=Vy[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Cc=new D;function Xy(){ge.getLuminanceCoefficients(Cc);let i=Cc.x.toFixed(4),t=Cc.y.toFixed(4),e=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function Yy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function oo(i){return i!==""}function lp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(i){return i.replace(Jy,Ky)}function Ky(i,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tu(e)}var $y=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hp(i){return i.replace($y,jy)}function jy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function up(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Qy={[ks]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};function t1(i){return Qy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var e1={[Br]:"ENVMAP_MODE_REFRACTION"};function n1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":e1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var i1={[Kh]:"ENVMAP_BLENDING_MULTIPLY",[Sf]:"ENVMAP_BLENDING_MIX",[bf]:"ENVMAP_BLENDING_ADD"};function s1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":i1[i.combine]||"ENVMAP_BLENDING_NONE"}function r1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=t1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=n1(e),h=s1(e),d=qy(e),f=Yy(r),g=s.createProgram(),_,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(oo).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(oo).join(`
`),p.length>0&&(p+=`
`)):(_=[up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),p=[up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?ie.tonemapping_pars_fragment:"",e.toneMapping!==mi?Wy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Gy("linearToOutputTexel",e.outputColorSpace),Xy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oo).join(`
`)),a=Tu(a),a=lp(a,e),a=cp(a,e),o=Tu(o),o=lp(o,e),o=cp(o,e),a=hp(a),o=hp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=m+_+a,v=m+p+o,M=rp(s,s.VERTEX_SHADER,x),A=rp(s,s.FRAGMENT_SHADER,v);s.attachShader(g,M),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(I){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(M)||"",q=s.getShaderInfoLog(A)||"",L=F.trim(),G=z.trim(),J=q.trim(),X=!0,ot=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,A);else{let Z=op(s,M,"vertex"),et=op(s,A,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+Z+`
`+et)}else L!==""?Jt("WebGLProgram: Program Info Log:",L):(G===""||J==="")&&(ot=!1);ot&&(I.diagnostics={runnable:X,programLog:L,vertexShader:{log:G,prefix:_},fragmentShader:{log:J,prefix:p}})}s.deleteShader(M),s.deleteShader(A),y=new kr(s,g),E=Zy(s,g)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(g,By)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var a1=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Au(t),e.set(t,n)),n}},Au=class{constructor(t){this.id=a1++,this.code=t,this.usedTimes=0}};function o1(i){return i===hs||i===so||i===ro}function l1(i,t,e,n,s,r){let a=new xa,o=new wu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,E,B,I,F,z){let q=I.fog,L=F.geometry,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,J=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,X=t.get(y.envMap||G,J),ot=d[y.type],Z=n.precision;y.precision!==null&&(Z=n.getMaxPrecision(y.precision),Z!==y.precision&&Jt("WebGLProgram.getParameters:",y.precision,"not supported, using",Z,"instead."));let et=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,nt=et!==void 0?et.length:0,Pt=0;L.morphAttributes.position!==void 0&&(Pt=1),L.morphAttributes.normal!==void 0&&(Pt=2),L.morphAttributes.color!==void 0&&(Pt=3);let Yt,$,St,It;if(ot){let Et=_i[ot];Yt=Et.vertexShader,$=Et.fragmentShader}else{Yt=y.vertexShader,$=y.fragmentShader;let Et=o.getVertexShaderStage(y),Ee=o.getFragmentShaderStage(y);o.update(y,Et,Ee),St=Et.id,It=Ee.id}let Wt=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Xt=F.isInstancedMesh===!0,Ne=F.isBatchedMesh===!0,Zt=!!y.map,se=!!y.matcap,he=!!X,st=he&&X.isPMREMTexture===!0,pt=!!y.aoMap,ut=!!y.lightMap,Rt=!!y.bumpMap&&y.wireframe===!1,vt=!!y.normalMap,te=!!y.displacementMap,Ht=!!y.emissiveMap,ue=!!y.metalnessMap,fe=!!y.roughnessMap,ye=y.anisotropy>0,O=y.clearcoat>0,Xe=y.diffuseRoughness>0,le=y.dispersion>0,Re=y.retroreflectivity>0,xt=y.iridescence>0,Ve=y.sheen>0,qt=y.transmission>0,$t=ye&&!!y.anisotropyMap,R=O&&!!y.clearcoatMap,S=O&&!!y.clearcoatNormalMap,H=O&&!!y.clearcoatRoughnessMap,lt=Xe&&!!y.diffuseRoughnessMap,it=xt&&!!y.iridescenceMap,dt=xt&&!!y.iridescenceThicknessMap,yt=Ve&&!!y.sheenColorMap,j=Ve&&!!y.sheenRoughnessMap,Q=!!y.specularMap,mt=!!y.specularColorMap,P=!!y.specularIntensityMap,tt=qt&&!!y.transmissionMap,K=qt&&!!y.thicknessMap,gt=!!y.gradientMap,ht=!!y.alphaMap,ft=y.alphaTest>0,Gt=!!y.alphaHash,ne=!!y.extensions,ct=mi;y.toneMapped&&(Wt===null||Wt.isXRRenderTarget===!0)&&(ct=i.toneMapping);let Vt=st?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,ee={shaderID:ot,shaderType:y.type,shaderName:y.name,vertexShader:Yt,fragmentShader:$,defines:y.defines,customVertexShaderID:St,customFragmentShaderID:It,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Z,batching:Ne,batchingColor:Ne&&F._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&F.instanceColor!==null,instancingMorph:Xt&&F.morphTexture!==null,outputColorSpace:Wt===null?i.outputColorSpace:Wt.isXRRenderTarget===!0?Wt.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Zt,matcap:se,envMap:he,envMapMode:he&&X.mapping,envMapPMREM:st,envMapMaxLod:st?Vt.length-1:null,envMapSize:st?Vt[0].width:null,aoMap:pt,lightMap:ut,bumpMap:Rt,normalMap:vt,displacementMap:te,emissiveMap:Ht,normalMapObjectSpace:vt&&y.normalMapType===wf,normalMapTangentSpace:vt&&y.normalMapType===wc,packedNormalMap:vt&&y.normalMapType===wc&&o1(y.normalMap.format),metalnessMap:ue,roughnessMap:fe,anisotropy:ye,anisotropyMap:$t,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:H,diffuseRoughness:Xe,diffuseRoughnessMap:lt,dispersion:le,retroreflection:Re,iridescence:xt,iridescenceMap:it,iridescenceThicknessMap:dt,sheen:Ve,sheenColorMap:yt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:mt,specularIntensityMap:P,transmission:qt,transmissionMap:tt,thicknessMap:K,gradientMap:gt,opaque:y.transparent===!1&&y.blending===Or&&y.alphaToCoverage===!1,alphaMap:ht,alphaTest:ft,alphaHash:Gt,combine:y.combine,mapUv:Zt&&f(y.map.channel),aoMapUv:pt&&f(y.aoMap.channel),lightMapUv:ut&&f(y.lightMap.channel),bumpMapUv:Rt&&f(y.bumpMap.channel),normalMapUv:vt&&f(y.normalMap.channel),displacementMapUv:te&&f(y.displacementMap.channel),emissiveMapUv:Ht&&f(y.emissiveMap.channel),metalnessMapUv:ue&&f(y.metalnessMap.channel),roughnessMapUv:fe&&f(y.roughnessMap.channel),anisotropyMapUv:$t&&f(y.anisotropyMap.channel),clearcoatMapUv:R&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(y.sheenRoughnessMap.channel),specularMapUv:Q&&f(y.specularMap.channel),specularColorMapUv:mt&&f(y.specularColorMap.channel),specularIntensityMapUv:P&&f(y.specularIntensityMap.channel),transmissionMapUv:tt&&f(y.transmissionMap.channel),thicknessMapUv:K&&f(y.thicknessMap.channel),alphaMapUv:ht&&f(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(vt||ye),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!L.attributes.uv&&(Zt||ht),fog:!!q,useFog:y.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&vt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:bt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:Pt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:z.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Zt&&y.map.isVideoTexture===!0&&ge.getTransfer(y.map.colorSpace)===ve,decodeVideoTextureEmissive:Ht&&y.emissiveMap.isVideoTexture===!0&&ge.getTransfer(y.emissiveMap.colorSpace)===ve,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===wn,flipSided:y.side===Tn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ne&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&y.extensions.multiDraw===!0||Ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function _(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let B in y.defines)E.push(B),E.push(y.defines[B]);return y.isRawShaderMaterial===!1&&(p(E,y),m(E,y),E.push(i.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function p(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapPMREM),y.push(E.envMapMaxLod),y.push(E.envMapSize),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.diffuseRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.numSunLights),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numSunLightShadows),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.numLightProbeGrids),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function m(y,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function x(y){let E=d[y.type],B;if(E){let I=_i[E];B=qf.clone(I.uniforms)}else B=y.uniforms;return B}function v(y,E){let B=u.get(E);return B!==void 0?++B.usedTimes:(B=new r1(i,E,y,s),c.push(B),u.set(E,B)),B}function M(y){if(--y.usedTimes===0){let E=c.indexOf(y);c[E]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function A(y){o.remove(y)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:x,acquireProgram:v,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:w}}function c1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function h1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function dp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function fp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,_,p,m){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:m},i[t]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=g,x.materialVariant=a(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=p,x.group=m),t++,x}function l(d,f,g,_,p,m,x){x.reversedDepth===!0&&(p=-p);let v=o(d,f,g,_,p,m);g.transmission>0?n.push(v):g.transparent===!0?s.push(v):e.push(v)}function c(d,f,g,_,p,m){let x=o(d,f,g,_,p,m);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function u(d,f){e.length>1&&e.sort(d||h1),n.length>1&&n.sort(f||dp),s.length>1&&s.sort(f||dp)}function h(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function u1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new fp,i.set(n,[a])):s>=r.length?(a=new fp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function d1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new zt};break;case"SpotLight":e={position:new D,direction:new D,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function f1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var p1=0;function m1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function g1(i){let t=new d1,e=f1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Se,a=new Se;function o(c){let u=0,h=0,d=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,x=0,v=0,M=0,A=0,w=0,y=0,E=0,B=0,I=0;c.sort(m1);for(let z=0,q=c.length;z<q;z++){let L=c[z],G=L.color,J=L.intensity,X=L.distance,ot=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===hs?ot=L.shadow.map.texture:ot=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=G.r*J,h+=G.g*J,d+=G.b*J;else if(L.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(L.sh.coefficients[Z],J);I++}else if(L.isSunLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let et=L.shadow,nt=e.get(L);nt.shadowIntensity=et.intensity,nt.shadowBias=et.bias,nt.shadowNormalBias=et.normalBias,nt.shadowRadius=et.radius,nt.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[g]=nt,n.sunShadowMap[g]=ot;let Pt=et.getViewportCount();for(let Yt=0;Yt<Pt;Yt++)n.sunShadowMatrix[_+Yt]=et.getMatrix(Yt),n.sunShadowCascade[_+Yt]=et._cascadeData[Yt];_+=Pt,g++}n.sun[f]=Z,f++}else if(L.isDirectionalLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let et=L.shadow,nt=e.get(L);nt.shadowIntensity=et.intensity,nt.shadowBias=et.bias,nt.shadowNormalBias=et.normalBias,nt.shadowRadius=et.radius,nt.shadowMapSize=et.mapSize,n.directionalShadow[p]=nt,n.directionalShadowMap[p]=ot,n.directionalShadowMatrix[p]=L.shadow.matrix,A++}n.directional[p]=Z,p++}else if(L.isSpotLight){let Z=t.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(G).multiplyScalar(J),Z.distance=X,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,n.spot[x]=Z;let et=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,et.updateMatrices(L),L.castShadow&&B++),n.spotLightMatrix[x]=et.matrix,L.castShadow){let nt=e.get(L);nt.shadowIntensity=et.intensity,nt.shadowBias=et.bias,nt.shadowNormalBias=et.normalBias,nt.shadowRadius=et.radius,nt.shadowMapSize=et.mapSize,n.spotShadow[x]=nt,n.spotShadowMap[x]=ot,y++}x++}else if(L.isRectAreaLight){let Z=t.get(L);Z.color.copy(G).multiplyScalar(J),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),n.rectArea[v]=Z,v++}else if(L.isPointLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let et=L.shadow,nt=e.get(L);nt.shadowIntensity=et.intensity,nt.shadowBias=et.bias,nt.shadowNormalBias=et.normalBias,nt.shadowRadius=et.radius,nt.shadowMapSize=et.mapSize,nt.shadowCameraNear=et.camera.near,nt.shadowCameraFar=et.camera.far,n.pointShadow[m]=nt,n.pointShadowMap[m]=ot,n.pointShadowMatrix[m]=L.shadow.matrix,w++}n.point[m]=Z,m++}else if(L.isHemisphereLight){let Z=t.get(L);Z.skyColor.copy(L.color).multiplyScalar(J),Z.groundColor.copy(L.groundColor).multiplyScalar(J),n.hemi[M]=Z,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let F=n.hash;(F.sunLength!==f||F.directionalLength!==p||F.pointLength!==m||F.spotLength!==x||F.rectAreaLength!==v||F.hemiLength!==M||F.numSunShadows!==g||F.numDirectionalShadows!==A||F.numPointShadows!==w||F.numSpotShadows!==y||F.numSpotMaps!==E||F.numLightProbes!==I)&&(n.sun.length=f,n.directional.length=p,n.spot.length=x,n.rectArea.length=v,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+E-B,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=B,n.numLightProbes=I,F.sunLength=f,F.directionalLength=p,F.pointLength=m,F.spotLength=x,F.rectAreaLength=v,F.hemiLength=M,F.numSunShadows=g,F.numDirectionalShadows=A,F.numPointShadows=w,F.numSpotShadows=y,F.numSpotMaps=E,F.numLightProbes=I,n.version=p1++)}function l(c,u){let h=0,d=0,f=0,g=0,_=0,p=0,m=u.matrixWorldInverse;for(let x=0,v=c.length;x<v;x++){let M=c[x];if(M.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),h++}else if(M.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(M.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function pp(i){let t=new g1(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function _1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new pp(i),t.set(s,[o])):r>=a.length?(o=new pp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var x1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y1=`uniform sampler2D shadow_pass;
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
}`,M1=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],v1=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],mp=new Se,ao=new D,vu=new D;function S1(i,t,e){let n=new ss,s=new rt,r=new rt,a=new ze,o=new Al,l=new Rl,c={},u=e.maxTextureSize,h={[cs]:Tn,[Tn]:cs,[wn]:wn},d=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:x1,fragmentShader:y1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ze;g.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ct(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let m=this.type;this.render=function(w,y,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===nf&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ks);let B=i.getRenderTarget(),I=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Hs),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let q=m!==this.type;q&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(G=>G.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,G=w.length;L<G;L++){let J=w[L],X=J.shadow;if(X===void 0){Jt("WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ot=X.getFrameExtents();s.multiply(ot),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ot.x),s.x=r.x*ot.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ot.y),s.y=r.y*ot.y,X.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Z,X.map===null||q===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Fr){if(J.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Nn(s.x,s.y,{format:hs,type:si,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),X.map.texture.name=J.name+".shadowMap",X.map.depthTexture=new Fi(s.x,s.y,qn),X.map.depthTexture.name=J.name+".shadowMapDepth",X.map.depthTexture.format=Di,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=an,X.map.depthTexture.magFilter=an}else J.isPointLight?(X.map=new lo(s.x),X.map.depthTexture=new Pa(s.x,ii)):(X.map=new Nn(s.x,s.y),X.map.depthTexture=new Fi(s.x,s.y,ii)),X.map.depthTexture.name=J.name+".shadowMap",X.map.depthTexture.format=Di,this.type===ks?(X.map.depthTexture.compareFunction=Z?uu:hu,X.map.depthTexture.minFilter=Sn,X.map.depthTexture.magFilter=Sn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=an,X.map.depthTexture.magFilter=an);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let et=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();J.isPointLight!==!0&&X.updateMatrices(J,E);let nt=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:E.layers;for(let Pt=0;Pt<et;Pt++){let Yt=X.getCamera(Pt);if(J.isPointLight){let $=X.camera,St=X.matrix,It=J.distance||$.far;It!==$.far&&($.far=It,$.updateProjectionMatrix()),ao.setFromMatrixPosition(J.matrixWorld),$.position.copy(ao),vu.copy($.position),vu.add(M1[Pt]),$.up.copy(v1[Pt]),$.lookAt(vu),$.updateMatrixWorld(),St.makeTranslation(-ao.x,-ao.y,-ao.z),mp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),X._frustum.setFromProjectionMatrix(mp,$.coordinateSystem,$.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget(X.map),i.clear());let $=X.getViewport(Pt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),z.viewport(a)}n=X.getFrustum(Pt),M(y,E,Yt,J,nt,this.type)}X.isPointLightShadow!==!0&&this.type===Fr&&x(X,E),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(B,I,F)};function x(w,y){let E=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Nn(s.x,s.y,{format:hs,type:si}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(y,null,E,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(y,null,E,f,_,null)}function v(w,y,E,B){let I=null,F=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)I=F;else if(I=E.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let z=I.uuid,q=y.uuid,L=c[z];L===void 0&&(L={},c[z]=L);let G=L[q];G===void 0&&(G=I.clone(),L[q]=G,y.addEventListener("dispose",A)),I=G}if(I.visible=y.visible,I.wireframe=y.wireframe,B===Fr?I.side=y.shadowSide!==null?y.shadowSide:y.side:I.side=y.shadowSide!==null?y.shadowSide:h[y.side],I.alphaMap=y.alphaMap,I.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,I.map=y.map,I.clipShadows=y.clipShadows,I.clippingPlanes=y.clippingPlanes,I.clipIntersection=y.clipIntersection,I.displacementMap=y.displacementMap,I.displacementScale=y.displacementScale,I.displacementBias=y.displacementBias,I.wireframeLinewidth=y.wireframeLinewidth,I.linewidth=y.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let z=i.properties.get(I);z.light=E}return I}function M(w,y,E,B,I,F){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===Fr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let L=t.update(w),G=w.material;if(Array.isArray(G)){let J=L.groups;for(let X=0,ot=J.length;X<ot;X++){let Z=J[X],et=G[Z.materialIndex];if(et&&et.visible){let nt=v(w,et,B,F);w.onBeforeShadow(i,w,y,E,L,nt,Z),i.renderBufferDirect(E,null,L,nt,w,Z),w.onAfterShadow(i,w,y,E,L,nt,Z)}}}else if(G.visible){let J=v(w,G,B,F);w.onBeforeShadow(i,w,y,E,L,J,null),i.renderBufferDirect(E,null,L,J,w,null),w.onAfterShadow(i,w,y,E,L,J,null)}}let q=w.children;for(let L=0,G=q.length;L<G;L++)M(q[L],y,E,B,I,F)}function A(w){w.target.removeEventListener("dispose",A);for(let E in c){let B=c[E],I=w.target.uuid;I in B&&(B[I].dispose(),delete B[I])}}}function b1(i,t){function e(){let P=!1,tt=new ze,K=null,gt=new ze(0,0,0,0);return{setMask:function(ht){K!==ht&&!P&&(i.colorMask(ht,ht,ht,ht),K=ht)},setLocked:function(ht){P=ht},setClear:function(ht,ft,Gt,ne,ct){ct===!0&&(ht*=ne,ft*=ne,Gt*=ne),tt.set(ht,ft,Gt,ne),gt.equals(tt)===!1&&(i.clearColor(ht,ft,Gt,ne),gt.copy(tt))},reset:function(){P=!1,K=null,gt.set(-1,0,0,0)}}}function n(){let P=!1,tt=!1,K=null,gt=null,ht=null;return{setReversed:function(ft){if(tt!==ft){let Gt=t.get("EXT_clip_control");ft?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),tt=ft;let ne=ht;ht=null,this.setClear(ne)}},getReversed:function(){return tt},setTest:function(ft){ft?bt(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(ft){K!==ft&&!P&&(i.depthMask(ft),K=ft)},setFunc:function(ft){if(tt&&(ft=Ff[ft]),gt!==ft){switch(ft){case ol:i.depthFunc(i.NEVER);break;case ll:i.depthFunc(i.ALWAYS);break;case cl:i.depthFunc(i.LESS);break;case Sr:i.depthFunc(i.LEQUAL);break;case hl:i.depthFunc(i.EQUAL);break;case ul:i.depthFunc(i.GEQUAL);break;case dl:i.depthFunc(i.GREATER);break;case fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=ft}},setLocked:function(ft){P=ft},setClear:function(ft){ht!==ft&&(ht=ft,tt&&(ft=1-ft),i.clearDepth(ft))},reset:function(){P=!1,K=null,gt=null,ht=null,tt=!1}}}function s(){let P=!1,tt=null,K=null,gt=null,ht=null,ft=null,Gt=null,ne=null,ct=null;return{setTest:function(Vt){P||(Vt?bt(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(Vt){tt!==Vt&&!P&&(i.stencilMask(Vt),tt=Vt)},setFunc:function(Vt,ee,Et){(K!==Vt||gt!==ee||ht!==Et)&&(i.stencilFunc(Vt,ee,Et),K=Vt,gt=ee,ht=Et)},setOp:function(Vt,ee,Et){(ft!==Vt||Gt!==ee||ne!==Et)&&(i.stencilOp(Vt,ee,Et),ft=Vt,Gt=ee,ne=Et)},setLocked:function(Vt){P=Vt},setClear:function(Vt){ct!==Vt&&(i.clearStencil(Vt),ct=Vt)},reset:function(){P=!1,tt=null,K=null,gt=null,ht=null,ft=null,Gt=null,ne=null,ct=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,g=[],_=null,p=!1,m=null,x=null,v=null,M=null,A=null,w=null,y=null,E=new zt(0,0,0),B=0,I=!1,F=null,z=null,q=null,L=null,G=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ot=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Z)[1]),X=ot>=1):Z.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),X=ot>=2);let et=null,nt={},Pt=i.getParameter(i.SCISSOR_BOX),Yt=i.getParameter(i.VIEWPORT),$=new ze().fromArray(Pt),St=new ze().fromArray(Yt);function It(P,tt,K,gt){let ht=new Uint8Array(4),ft=i.createTexture();i.bindTexture(P,ft),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<K;Gt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(tt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return ft}let Wt={};Wt[i.TEXTURE_2D]=It(i.TEXTURE_2D,i.TEXTURE_2D,1),Wt[i.TEXTURE_CUBE_MAP]=It(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Wt[i.TEXTURE_2D_ARRAY]=It(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Wt[i.TEXTURE_3D]=It(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(Sr),Rt(!1),vt(Wh),bt(i.CULL_FACE),pt(Hs);function bt(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function Xt(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function Ne(P,tt){return d[P]!==tt?(i.bindFramebuffer(P,tt),d[P]=tt,P===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=tt),P===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function Zt(P,tt){let K=g,gt=!1;if(P){K=f.get(tt),K===void 0&&(K=[],f.set(tt,K));let ht=P.textures;if(K.length!==ht.length||K[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Gt=ht.length;ft<Gt;ft++)K[ft]=i.COLOR_ATTACHMENT0+ft;K.length=ht.length,gt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,gt=!0);gt&&i.drawBuffers(K)}function se(P){return _!==P?(i.useProgram(P),_=P,!0):!1}let he={[Gs]:i.FUNC_ADD,[rf]:i.FUNC_SUBTRACT,[af]:i.FUNC_REVERSE_SUBTRACT};he[of]=i.MIN,he[lf]=i.MAX;let st={[cf]:i.ZERO,[hf]:i.ONE,[uf]:i.SRC_COLOR,[Zh]:i.SRC_ALPHA,[_f]:i.SRC_ALPHA_SATURATE,[mf]:i.DST_COLOR,[ff]:i.DST_ALPHA,[df]:i.ONE_MINUS_SRC_COLOR,[Jh]:i.ONE_MINUS_SRC_ALPHA,[gf]:i.ONE_MINUS_DST_COLOR,[pf]:i.ONE_MINUS_DST_ALPHA,[xf]:i.CONSTANT_COLOR,[yf]:i.ONE_MINUS_CONSTANT_COLOR,[Mf]:i.CONSTANT_ALPHA,[vf]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(P,tt,K,gt,ht,ft,Gt,ne,ct,Vt){if(P===Hs){p===!0&&(Xt(i.BLEND),p=!1);return}if(p===!1&&(bt(i.BLEND),p=!0),P!==sf){if(P!==m||Vt!==I){if((x!==Gs||A!==Gs)&&(i.blendEquation(i.FUNC_ADD),x=Gs,A=Gs),Vt)switch(P){case Or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xh:i.blendFunc(i.ONE,i.ONE);break;case qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",P);break}else switch(P){case Or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qh:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yh:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",P);break}v=null,M=null,w=null,y=null,E.set(0,0,0),B=0,m=P,I=Vt}return}ht=ht||tt,ft=ft||K,Gt=Gt||gt,(tt!==x||ht!==A)&&(i.blendEquationSeparate(he[tt],he[ht]),x=tt,A=ht),(K!==v||gt!==M||ft!==w||Gt!==y)&&(i.blendFuncSeparate(st[K],st[gt],st[ft],st[Gt]),v=K,M=gt,w=ft,y=Gt),(ne.equals(E)===!1||ct!==B)&&(i.blendColor(ne.r,ne.g,ne.b,ct),E.copy(ne),B=ct),m=P,I=!1}function ut(P,tt){P.side===wn?Xt(i.CULL_FACE):bt(i.CULL_FACE);let K=P.side===Tn;tt&&(K=!K),Rt(K),P.blending===Or&&P.transparent===!1?pt(Hs):pt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let gt=P.stencilWrite;o.setTest(gt),gt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ht(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(P){F!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),F=P)}function vt(P){P!==tf?(bt(i.CULL_FACE),P!==z&&(P===Wh?i.cullFace(i.BACK):P===ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),z=P}function te(P){P!==q&&(X&&i.lineWidth(P),q=P)}function Ht(P,tt,K){P?(bt(i.POLYGON_OFFSET_FILL),(L!==tt||G!==K)&&(L=tt,G=K,a.getReversed()&&(tt=-tt,K=-K),i.polygonOffset(tt,K))):Xt(i.POLYGON_OFFSET_FILL)}function ue(P){P?bt(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function fe(P){P===void 0&&(P=i.TEXTURE0+J-1),et!==P&&(i.activeTexture(P),et=P)}function ye(P,tt,K){K===void 0&&(et===null?K=i.TEXTURE0+J-1:K=et);let gt=nt[K];gt===void 0&&(gt={type:void 0,texture:void 0},nt[K]=gt),(gt.type!==P||gt.texture!==tt)&&(et!==K&&(i.activeTexture(K),et=K),i.bindTexture(P,tt||Wt[P]),gt.type=P,gt.texture=tt)}function O(){let P=nt[et];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Xe(){try{i.compressedTexImage2D(...arguments)}catch(P){Kt("WebGLState:",P)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(P){Kt("WebGLState:",P)}}function Re(){try{i.texSubImage2D(...arguments)}catch(P){Kt("WebGLState:",P)}}function xt(){try{i.texSubImage3D(...arguments)}catch(P){Kt("WebGLState:",P)}}function Ve(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Kt("WebGLState:",P)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Kt("WebGLState:",P)}}function $t(){try{i.texStorage2D(...arguments)}catch(P){Kt("WebGLState:",P)}}function R(){try{i.texStorage3D(...arguments)}catch(P){Kt("WebGLState:",P)}}function S(){try{i.texImage2D(...arguments)}catch(P){Kt("WebGLState:",P)}}function H(){try{i.texImage3D(...arguments)}catch(P){Kt("WebGLState:",P)}}function lt(P){return h[P]!==void 0?h[P]:i.getParameter(P)}function it(P,tt){h[P]!==tt&&(i.pixelStorei(P,tt),h[P]=tt)}function dt(P){$.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),$.copy(P))}function yt(P){St.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),St.copy(P))}function j(P,tt){let K=c.get(tt);K===void 0&&(K=new WeakMap,c.set(tt,K));let gt=K.get(P);gt===void 0&&(gt=i.getUniformBlockIndex(tt,P.name),i.uniformBlockBinding(tt,gt,gt),K.set(P,gt))}function Q(P,tt,K){let ht=c.get(tt).get(P);l[ht]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,K),l[ht]=K)}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},et=null,nt={},d={},l={},f=new WeakMap,g=[],_=null,p=!1,m=null,x=null,v=null,M=null,A=null,w=null,y=null,E=new zt(0,0,0),B=0,I=!1,F=null,z=null,q=null,L=null,G=null,$.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Xt,bindFramebuffer:Ne,drawBuffers:Zt,useProgram:se,setBlending:pt,setMaterial:ut,setFlipSided:Rt,setCullFace:vt,setLineWidth:te,setPolygonOffset:Ht,setScissorTest:ue,activeTexture:fe,bindTexture:ye,unbindTexture:O,compressedTexImage2D:Xe,compressedTexImage3D:le,texImage2D:S,texImage3D:H,pixelStorei:it,getParameter:lt,updateUBOMapping:j,uniformBlockBinding:Q,texStorage2D:$t,texStorage3D:R,texSubImage2D:Re,texSubImage3D:xt,compressedTexSubImage2D:Ve,compressedTexSubImage3D:qt,scissor:dt,viewport:yt,reset:mt}}function E1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,u=new WeakMap,h=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return p?new OffscreenCanvas(R,S):pa("canvas")}function x(R,S,H){let lt=1,it=$t(R);if((it.width>H||it.height>H)&&(lt=H/Math.max(it.width,it.height)),lt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let dt=Math.floor(lt*it.width),yt=Math.floor(lt*it.height);d===void 0&&(d=m(dt,yt));let j=S?m(dt,yt):d;return j.width=dt,j.height=yt,j.getContext("2d").drawImage(R,0,0,dt,yt),Jt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+dt+"x"+yt+")."),j}else return"data"in R&&Jt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function v(R){return R.generateMipmaps}function M(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,S,H,lt,it,dt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let yt;lt&&(yt=t.get("EXT_texture_norm16"),yt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=S;if(S===i.RED&&(H===i.FLOAT&&(j=i.R32F),H===i.HALF_FLOAT&&(j=i.R16F),H===i.UNSIGNED_BYTE&&(j=i.R8),H===i.UNSIGNED_SHORT&&yt&&(j=yt.R16_EXT),H===i.SHORT&&yt&&(j=yt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.R8UI),H===i.UNSIGNED_SHORT&&(j=i.R16UI),H===i.UNSIGNED_INT&&(j=i.R32UI),H===i.BYTE&&(j=i.R8I),H===i.SHORT&&(j=i.R16I),H===i.INT&&(j=i.R32I)),S===i.RG&&(H===i.FLOAT&&(j=i.RG32F),H===i.HALF_FLOAT&&(j=i.RG16F),H===i.UNSIGNED_BYTE&&(j=i.RG8),H===i.UNSIGNED_SHORT&&yt&&(j=yt.RG16_EXT),H===i.SHORT&&yt&&(j=yt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RG8UI),H===i.UNSIGNED_SHORT&&(j=i.RG16UI),H===i.UNSIGNED_INT&&(j=i.RG32UI),H===i.BYTE&&(j=i.RG8I),H===i.SHORT&&(j=i.RG16I),H===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGB8UI),H===i.UNSIGNED_SHORT&&(j=i.RGB16UI),H===i.UNSIGNED_INT&&(j=i.RGB32UI),H===i.BYTE&&(j=i.RGB8I),H===i.SHORT&&(j=i.RGB16I),H===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),H===i.UNSIGNED_INT&&(j=i.RGBA32UI),H===i.BYTE&&(j=i.RGBA8I),H===i.SHORT&&(j=i.RGBA16I),H===i.INT&&(j=i.RGBA32I)),S===i.RGB&&(H===i.UNSIGNED_SHORT&&yt&&(j=yt.RGB16_EXT),H===i.SHORT&&yt&&(j=yt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),S===i.RGBA){let Q=dt?fa:ge.getTransfer(it);H===i.FLOAT&&(j=i.RGBA32F),H===i.HALF_FLOAT&&(j=i.RGBA16F),H===i.UNSIGNED_BYTE&&(j=Q===ve?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&yt&&(j=yt.RGBA16_EXT),H===i.SHORT&&yt&&(j=yt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function y(R,S){let H;return R?S===null||S===ii||S===Ws?H=i.DEPTH24_STENCIL8:S===qn?H=i.DEPTH32F_STENCIL8:S===zr&&(H=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ii||S===Ws?H=i.DEPTH_COMPONENT24:S===qn?H=i.DEPTH_COMPONENT32F:S===zr&&(H=i.DEPTH_COMPONENT16),H}function E(R,S){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==an&&R.minFilter!==Sn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function B(R){let S=new WeakRef(R);n.get(R).__ref=S,g.add(S),_.register(R,S,S)}function I(R){let S=n.get(R).__ref;S!==void 0&&(g.delete(S),_.unregister(S))}function F(R){q(R.target)}function z(R){L(R.target)}function q(R){R.removeEventListener("dispose",F),I(R),J(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function L(R){R.removeEventListener("dispose",z),I(R),ot(R)}function G(){for(let R of g){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?L(S):q(S))}g.clear(),h.clear()}function J(R){let S=n.get(R);if(S.__webglInit===void 0)return;let H=R.source,lt=f.get(H);if(lt){let it=lt[S.__cacheKey];it.usedTimes--,it.usedTimes===0&&X(R),Object.keys(lt).length===0&&f.delete(H)}n.remove(R)}function X(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let H=R.source,lt=f.get(H);delete lt[S.__cacheKey],a.memory.textures--}function ot(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&q(H),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(S.__webglFramebuffer[it]))for(let dt=0;dt<S.__webglFramebuffer[it].length;dt++)i.deleteFramebuffer(S.__webglFramebuffer[it][dt]);else i.deleteFramebuffer(S.__webglFramebuffer[it]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[it])}else{if(Array.isArray(S.__webglFramebuffer))for(let it=0;it<S.__webglFramebuffer.length;it++)i.deleteFramebuffer(S.__webglFramebuffer[it]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let it=0;it<S.__webglColorRenderbuffer.length;it++)S.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[it]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let lt=R.textures;for(let it=0,dt=lt.length;it<dt;it++){let yt=n.get(lt[it]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(lt[it])}n.remove(R)}let Z=0;function et(){Z=0}function nt(){return Z}function Pt(R){Z=R}function Yt(){let R=Z;return R>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,R}function $(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function St(R,S){let H=n.get(R);if(R.isVideoTexture&&Ve(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let lt=R.image;if(lt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(H,R,S);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function It(R,S){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){ut(H,R,S);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function Wt(R,S){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){ut(H,R,S);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function bt(R,S){let H=n.get(R);if(R.version>0&&H.__version!==R.version){Rt(H,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}let Xt={[Us]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[pl]:i.MIRRORED_REPEAT},Ne={[an]:i.NEAREST,[Ef]:i.NEAREST_MIPMAP_NEAREST,[Qa]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[Gl]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},Zt={[Rf]:i.NEVER,[du]:i.ALWAYS,[Cf]:i.LESS,[hu]:i.LEQUAL,[Pf]:i.EQUAL,[uu]:i.GEQUAL,[If]:i.GREATER,[Lf]:i.NOTEQUAL};function se(R,S){if(S.type===qn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Sn||S.magFilter===Gl||S.magFilter===Qa||S.magFilter===Oi||S.minFilter===Sn||S.minFilter===Gl||S.minFilter===Qa||S.minFilter===Oi)&&Jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Xt[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Xt[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Xt[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ne[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ne[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Zt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===an||S.minFilter!==Qa&&S.minFilter!==Oi||S.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function he(R,S){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",F),B(S));let lt=S.source,it=f.get(lt);it===void 0&&(it={},f.set(lt,it));let dt=$(S);if(dt!==R.__cacheKey){it[dt]===void 0&&(it[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),it[dt].usedTimes++;let yt=it[R.__cacheKey];yt!==void 0&&(it[R.__cacheKey].usedTimes--,yt.usedTimes===0&&X(S)),R.__cacheKey=dt,R.__webglTexture=it[dt].texture}return H}function st(R,S,H){return Math.floor(Math.floor(R/H)/S)}function pt(R,S,H,lt){let dt=R.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,H,lt,S.data);else{dt.sort((P,tt)=>P.start-tt.start);let yt=0;for(let P=1;P<dt.length;P++){let tt=dt[yt],K=dt[P],gt=tt.start+tt.count,ht=st(K.start,S.width,4),ft=st(tt.start,S.width,4);K.start<=gt+1&&ht===ft&&st(K.start+K.count-1,S.width,4)===ht?tt.count=Math.max(tt.count,K.start+K.count-tt.start):(++yt,dt[yt]=K)}dt.length=yt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let P=0,tt=dt.length;P<tt;P++){let K=dt[P],gt=Math.floor(K.start/4),ht=Math.ceil(K.count/4),ft=gt%S.width,Gt=Math.floor(gt/S.width),ne=ht,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,ft,Gt,ne,ct,H,lt,S.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function ut(R,S,H){let lt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(lt=i.TEXTURE_3D);let it=he(R,S),dt=S.source;e.bindTexture(lt,R.__webglTexture,i.TEXTURE0+H);let yt=n.get(dt);if(dt.version!==yt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ct=ge.getPrimaries(ge.workingColorSpace),Vt=S.colorSpace===zi?null:ge.getPrimaries(S.colorSpace),ee=S.colorSpace===zi||ct===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Q=x(S.image,!1,s.maxTextureSize);Q=qt(S,Q);let mt=r.convert(S.format,S.colorSpace),P=r.convert(S.type),tt=w(S.internalFormat,mt,P,S.normalized,S.colorSpace,S.isVideoTexture);se(lt,S);let K,gt=S.mipmaps,ht=S.isVideoTexture!==!0,ft=yt.__version===void 0||it===!0,Gt=dt.dataReady,ne=E(S,Q);if(S.isDepthTexture)tt=y(S.format===Bi,S.type),ft&&(ht?e.texStorage2D(i.TEXTURE_2D,1,tt,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,tt,Q.width,Q.height,0,mt,P,null));else if(S.isDataTexture)if(gt.length>0){ht&&ft&&e.texStorage2D(i.TEXTURE_2D,ne,tt,gt[0].width,gt[0].height);for(let ct=0,Vt=gt.length;ct<Vt;ct++)K=gt[ct],ht?Gt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,mt,P,K.data):e.texImage2D(i.TEXTURE_2D,ct,tt,K.width,K.height,0,mt,P,K.data);S.generateMipmaps=!1}else ht?(ft&&e.texStorage2D(i.TEXTURE_2D,ne,tt,Q.width,Q.height),Gt&&pt(S,Q,mt,P)):e.texImage2D(i.TEXTURE_2D,0,tt,Q.width,Q.height,0,mt,P,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ht&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,tt,gt[0].width,gt[0].height,Q.depth);for(let ct=0,Vt=gt.length;ct<Vt;ct++)if(K=gt[ct],S.format!==ri)if(mt!==null)if(ht){if(Gt)if(S.layerUpdates.size>0){let ee=yu(K.width,K.height,S.format,S.type);for(let Et of S.layerUpdates){let Ee=K.data.subarray(Et*ee/K.data.BYTES_PER_ELEMENT,(Et+1)*ee/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Et,K.width,K.height,1,mt,Ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,Q.depth,mt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,tt,K.width,K.height,Q.depth,0,K.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,Q.depth,mt,P,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,tt,K.width,K.height,Q.depth,0,mt,P,K.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ht&&ft&&e.texStorage2D(i.TEXTURE_2D,ne,tt,gt[0].width,gt[0].height);for(let ct=0,Vt=gt.length;ct<Vt;ct++)K=gt[ct],S.format!==ri?mt!==null?ht?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,mt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,tt,K.width,K.height,0,K.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Gt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,mt,P,K.data):e.texImage2D(i.TEXTURE_2D,ct,tt,K.width,K.height,0,mt,P,K.data)}else if(S.isDataArrayTexture)if(ht){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,tt,Q.width,Q.height,Q.depth),Gt)if(S.layerUpdates.size>0){let ct=yu(Q.width,Q.height,S.format,S.type);for(let Vt of S.layerUpdates){let ee=Q.data.subarray(Vt*ct/Q.data.BYTES_PER_ELEMENT,(Vt+1)*ct/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,Q.width,Q.height,1,mt,P,ee)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,mt,P,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,Q.width,Q.height,Q.depth,0,mt,P,Q.data);else if(S.isData3DTexture)ht?(ft&&e.texStorage3D(i.TEXTURE_3D,ne,tt,Q.width,Q.height,Q.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,mt,P,Q.data)):e.texImage3D(i.TEXTURE_3D,0,tt,Q.width,Q.height,Q.depth,0,mt,P,Q.data);else if(S.isFramebufferTexture){if(ft)if(ht)e.texStorage2D(i.TEXTURE_2D,ne,tt,Q.width,Q.height);else{let ct=Q.width,Vt=Q.height;for(let ee=0;ee<ne;ee++)e.texImage2D(i.TEXTURE_2D,ee,tt,ct,Vt,0,mt,P,null),ct>>=1,Vt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let ct=i.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),Q.parentNode!==ct){ct.appendChild(Q),h.add(S),ct.onpaint=Vt=>{let ee=Vt.changedElements;for(let Et of h)ee.includes(Et.image)&&(Et.needsUpdate=!0)},ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let ee=i.RGBA,Et=i.RGBA,Ee=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ee,Et,Ee,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(ht&&ft){let ct=$t(gt[0]);e.texStorage2D(i.TEXTURE_2D,ne,tt,ct.width,ct.height)}for(let ct=0,Vt=gt.length;ct<Vt;ct++)K=gt[ct],ht?Gt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,mt,P,K):e.texImage2D(i.TEXTURE_2D,ct,tt,mt,P,K);S.generateMipmaps=!1}else if(ht){if(ft){let ct=$t(Q);e.texStorage2D(i.TEXTURE_2D,ne,tt,ct.width,ct.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,P,Q)}else e.texImage2D(i.TEXTURE_2D,0,tt,mt,P,Q);v(S)&&S.mipmapsAutoUpdate===!0&&M(lt),yt.__version=dt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Rt(R,S,H){if(S.image.length!==6)return;let lt=he(R,S),it=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);let dt=n.get(it);if(it.version!==dt.__version||lt===!0){e.activeTexture(i.TEXTURE0+H);let yt=ge.getPrimaries(ge.workingColorSpace),j=S.colorSpace===zi?null:ge.getPrimaries(S.colorSpace),Q=S.colorSpace===zi||yt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let mt=S.isCompressedTexture||S.image[0].isCompressedTexture,P=S.image[0]&&S.image[0].isDataTexture,tt=[];for(let Et=0;Et<6;Et++)!mt&&!P?tt[Et]=x(S.image[Et],!0,s.maxCubemapSize):tt[Et]=P?S.image[Et].image:S.image[Et],tt[Et]=qt(S,tt[Et]);let K=tt[0],gt=r.convert(S.format,S.colorSpace),ht=r.convert(S.type),ft=w(S.internalFormat,gt,ht,S.normalized,S.colorSpace),Gt=S.isVideoTexture!==!0,ne=dt.__version===void 0||lt===!0,ct=it.dataReady,Vt=E(S,K);se(i.TEXTURE_CUBE_MAP,S);let ee;if(S.isDepthTexture){if(ft=y(S.format===Bi,S.type),ne)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,K.width,K.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ft,K.width,K.height,0,gt,ht,null)}else if(mt){Gt&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ft,K.width,K.height);for(let Et=0;Et<6;Et++){ee=tt[Et].mipmaps;for(let Ee=0;Ee<ee.length;Ee++){let nn=ee[Ee];S.format!==ri?gt!==null?Gt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ee,0,0,nn.width,nn.height,gt,nn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ee,ft,nn.width,nn.height,0,nn.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ee,0,0,nn.width,nn.height,gt,ht,nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ee,ft,nn.width,nn.height,0,gt,ht,nn.data)}}}else{if(ee=S.mipmaps,Gt&&ne){ee.length>0&&Vt++;let Et=$t(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ft,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(P){Gt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,tt[Et].width,tt[Et].height,gt,ht,tt[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ft,tt[Et].width,tt[Et].height,0,gt,ht,tt[Et].data);for(let Ee=0;Ee<ee.length;Ee++){let $i=ee[Ee].image[Et].image;Gt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ee+1,0,0,$i.width,$i.height,gt,ht,$i.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ee+1,ft,$i.width,$i.height,0,gt,ht,$i.data)}}else{Gt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,gt,ht,tt[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ft,gt,ht,tt[Et]);for(let Ee=0;Ee<ee.length;Ee++){let nn=ee[Ee];Gt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ee+1,0,0,gt,ht,nn.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ee+1,ft,gt,ht,nn.image[Et])}}}v(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),dt.__version=it.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function vt(R,S,H,lt,it,dt){let yt=r.convert(H.format,H.colorSpace),j=r.convert(H.type),Q=w(H.internalFormat,yt,j,H.normalized,H.colorSpace),mt=n.get(S),P=n.get(H);if(P.__renderTarget=S,!mt.__hasExternalTextures){let tt=Math.max(1,S.width>>dt),K=Math.max(1,S.height>>dt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,dt,Q,tt,K,S.depth,0,yt,j,null):e.texImage2D(it,dt,Q,tt,K,0,yt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),xt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,it,P.__webglTexture,0,Re(S)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,it,P.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(R,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let lt=S.depthTexture,it=lt&&lt.isDepthTexture?lt.type:null,dt=y(S.stencilBuffer,it),yt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(S),dt,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(S),dt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,dt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,R)}else{let lt=S.textures;for(let it=0;it<lt.length;it++){let dt=lt[it],yt=r.convert(dt.format,dt.colorSpace),j=r.convert(dt.type),Q=w(dt.internalFormat,yt,j,dt.normalized,dt.colorSpace);xt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(S),Q,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(S),Q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Q,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(R,S,H){let lt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(S.depthTexture);it.__renderTarget=S;let dt=lt?S.depthTexture.image[0]:S.depthTexture.image;(!it.__webglTexture||dt.width!==S.width||dt.height!==S.height)&&(dt.width=S.width,dt.height=S.height,S.depthTexture.needsUpdate=!0),lt?bt(S.depthTexture,0):St(S.depthTexture,0);let yt=it.__webglTexture,j=Re(S),Q=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,mt=S.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Di)xt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,Q,yt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,mt,Q,yt,0);else if(S.depthTexture.format===Bi)xt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,Q,yt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,mt,Q,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(R){let S=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let lt=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),lt){let it=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,lt.removeEventListener("dispose",it)};lt.addEventListener("dispose",it),S.__depthDisposeCallback=it}S.__boundDepthTexture=lt}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let lt=0;lt<6;lt++)Ht(S.__webglFramebuffer[lt],R,lt);else R.texture.mipmaps.length>0?Ht(S.__webglFramebuffer[0],R,0):Ht(S.__webglFramebuffer,R,0);else if(H){S.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[lt]),S.__webglDepthbuffer[lt]===void 0)S.__webglDepthbuffer[lt]=i.createRenderbuffer(),te(S.__webglDepthbuffer[lt],R,!1);else{let it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,dt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),te(S.__webglDepthbuffer,R,!1);else{let it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(R,S,H){let lt=n.get(R);S!==void 0&&vt(lt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&ue(R)}function ye(R){let S=R.texture,H=n.get(R),lt=n.get(S);R.addEventListener("dispose",z),B(R);let it=R.textures,dt=R.isWebGLCubeRenderTarget===!0,yt=it.length>1;if(yt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=S.version,a.memory.textures++),dt){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(S.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let Q=0;Q<S.mipmaps.length;Q++)H.__webglFramebuffer[j][Q]=i.createFramebuffer()}else H.__webglFramebuffer[j]=i.createFramebuffer()}else{if(S.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<S.mipmaps.length;j++)H.__webglFramebuffer[j]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(yt)for(let j=0,Q=it.length;j<Q;j++){let mt=n.get(it[j]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&xt(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<it.length;j++){let Q=it[j];H.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let mt=r.convert(Q.format,Q.colorSpace),P=r.convert(Q.type),tt=w(Q.internalFormat,mt,P,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),K=Re(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,tt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,H.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),te(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),se(i.TEXTURE_CUBE_MAP,S);for(let j=0;j<6;j++)if(S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)vt(H.__webglFramebuffer[j][Q],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else vt(H.__webglFramebuffer[j],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);v(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let j=0,Q=it.length;j<Q;j++){let mt=it[j],P=n.get(mt),tt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,P.__webglTexture),se(tt,mt),vt(H.__webglFramebuffer,R,mt,i.COLOR_ATTACHMENT0+j,tt,0),v(mt)&&M(tt)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,lt.__webglTexture),se(j,S),S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)vt(H.__webglFramebuffer[Q],R,S,i.COLOR_ATTACHMENT0,j,Q);else vt(H.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,j,0);v(S)?M(j):S.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ue(R)}function O(R){let S=R.textures;for(let H=0,lt=S.length;H<lt;H++){let it=S[H];if(v(it)&&it.mipmapsAutoUpdate===!0){let dt=A(R),yt=n.get(it).__webglTexture;e.bindTexture(dt,yt),M(dt),e.unbindTexture()}}}let Xe=[];function le(R){if(R.samples>0){if(xt(R)===!1){let S=R.textures,H=R.width,lt=R.height,it=i.COLOR_BUFFER_BIT,dt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(R),j=S.length>1;if(j)for(let mt=0;mt<S.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let mt=0;mt<S.length;mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[mt]);let P=n.get(S[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,H,lt,0,0,H,lt,it,i.NEAREST),l===!0&&(Xe.length=0,Xe.push(i.COLOR_ATTACHMENT0+mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Xe.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let mt=0;mt<S.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[mt]);let P=n.get(S[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,P,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Re(R){return Math.min(s.maxSamples,R.samples)}function xt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ve(R){let S=a.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function qt(R,S){let H=R.colorSpace,lt=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==da&&H!==zi&&(ge.getTransfer(H)===ve?(lt!==ri||it!==Pn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",H)),S}function $t(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Yt,this.resetTextureUnits=et,this.getTextureUnits=nt,this.setTextureUnits=Pt,this.setTexture2D=St,this.setTexture2DArray=It,this.setTexture3D=Wt,this.setTextureCube=bt,this.rebindTextures=fe,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=xt,this.dispose=G}function T1(i,t){function e(n,s=zi){let r,a=ge.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===Wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===au)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===su)return i.BYTE;if(n===ru)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===Vl)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===si)return i.HALF_FLOAT;if(n===lu)return i.ALPHA;if(n===cu)return i.RGB;if(n===ri)return i.RGBA;if(n===Di)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===ql)return i.RED;if(n===Yl)return i.RED_INTEGER;if(n===hs)return i.RG;if(n===Zl)return i.RG_INTEGER;if(n===Jl)return i.RGBA_INTEGER;if(n===to||n===eo||n===no||n===io)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===to)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===to)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===$l||n===jl||n===Ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tc||n===ec||n===nc||n===ic||n===sc||n===so||n===rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tc||n===ec)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ic)return r.COMPRESSED_R11_EAC;if(n===sc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===so)return r.COMPRESSED_RG11_EAC;if(n===rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c||n===xc||n===yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ac)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_c)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===vc||n===Sc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Mc)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bc||n===Ec||n===ro||n===Tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var w1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A1=`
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

}`,Ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ia(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pi({vertexShader:w1,fragmentShader:A1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ct(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cu=class extends ui{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new Ru,m={},x=e.getContextAttributes(),v=null,M=null,A=[],w=[],y=new rt,E=null,B=null,I=new hn;I.viewport=new ze;let F=new hn;F.viewport=new ze;let z=[I,F],q=new zl,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let St=A[$];return St===void 0&&(St=new wr,A[$]=St),St.getTargetRaySpace()},this.getControllerGrip=function($){let St=A[$];return St===void 0&&(St=new wr,A[$]=St),St.getGripSpace()},this.getHand=function($){let St=A[$];return St===void 0&&(St=new wr,A[$]=St),St.getHandSpace()};function J($){let St=w.indexOf($.inputSource);if(St===-1)return;let It=A[St];It!==void 0&&(It.update($.inputSource,$.frame,c||a),It.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ot);for(let $=0;$<A.length;$++){let St=w[$];St!==null&&(w[$]=null,A[$].disconnect(St))}L=null,G=null,p.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(v),f=null,d=null,h=null,s=null,M=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(y.width,y.height,!1),B!==null){let $=B.camera;$.fov=B.fov,$.zoom=B.zoom,$.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ot),x.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Wt=null,bt=null;x.depth&&(bt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=x.stencil?Bi:Di,Wt=x.stencil?Ws:ii);let Xt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Xt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Nn(d.textureWidth,d.textureHeight,{format:ri,type:Pn,depthTexture:new Fi(d.textureWidth,d.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let It={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Nn(f.framebufferWidth,f.framebufferHeight,{format:ri,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ot($){for(let St=0;St<$.removed.length;St++){let It=$.removed[St],Wt=w.indexOf(It);Wt>=0&&(w[Wt]=null,A[Wt].disconnect(It))}for(let St=0;St<$.added.length;St++){let It=$.added[St],Wt=w.indexOf(It);if(Wt===-1){for(let Xt=0;Xt<A.length;Xt++)if(Xt>=w.length){w.push(It),Wt=Xt;break}else if(w[Xt]===null){w[Xt]=It,Wt=Xt;break}if(Wt===-1)break}let bt=A[Wt];bt&&bt.connect(It)}}function Z($,St){St===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(St.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let St=$.near,It=$.far;p.texture!==null&&(p.depthNear>0&&(St=p.depthNear),p.depthFar>0&&(It=p.depthFar)),q.near=F.near=I.near=St,q.far=F.far=I.far=It,(L!==q.near||G!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),L=q.near,G=q.far),q.layers.mask=$.layers.mask|6,I.layers.mask=q.layers.mask&-5,F.layers.mask=q.layers.mask&-3;let Wt=$.parent,bt=q.cameras;Z(q,Wt);for(let Xt=0;Xt<bt.length;Xt++)Z(bt[Xt],Wt);q.projectionMatrix.copy(I.projectionMatrix),q.projectionMatrixInverse.copy(I.projectionMatrixInverse),B===null&&$.isPerspectiveCamera&&(B={camera:$,fov:$.fov,zoom:$.zoom}),et($,q,Wt)};function et($,St,It){It===null?$.matrix.copy(St.matrixWorld):($.matrix.copy(It.matrixWorld),$.matrix.invert(),$.matrix.multiply(St.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(St.projectionMatrix),$.projectionMatrixInverse.copy(St.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ga*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(q)},this.getCameraTexture=function($){return m[$]};let nt=null;function Pt($,St){if(u=St.getViewerPose(c||a),g=St,u!==null){let It=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Wt=!1;It.length!==q.cameras.length&&(q.cameras.length=0,Wt=!0);for(let Zt=0;Zt<It.length;Zt++){let se=It[Zt],he=null;if(f!==null)he=f.getViewport(se);else{let pt=h.getViewSubImage(d,se);he=pt.viewport,Zt===0&&(t.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(M))}let st=z[Zt];st===void 0&&(st=new hn,st.layers.enable(Zt),st.viewport=new ze,z[Zt]=st),st.matrix.fromArray(se.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(se.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(he.x,he.y,he.width,he.height),Zt===0&&(q.matrix.copy(st.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Wt===!0&&q.cameras.push(st)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Zt=h.getDepthInformation(It[0]);Zt&&Zt.isValid&&Zt.texture&&p.init(Zt,s.renderState)}if(bt&&bt.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let Zt=0;Zt<It.length;Zt++){let se=It[Zt].camera;if(se){let he=m[se];he||(he=new Ia,m[se]=he);let st=h.getCameraImage(se);he.sourceTexture=st}}}}for(let It=0;It<A.length;It++){let Wt=w[It],bt=A[It];Wt!==null&&bt!==void 0&&bt.update(Wt,St,c||a)}nt&&nt($,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),g=null}let Yt=new gp;Yt.setAnimationLoop(Pt),this.setAnimationLoop=function($){nt=$},this.dispose=function(){}}},R1=new Se,wp=new jt;wp.set(-1,0,0,0,1,0,0,0,1);function C1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,gu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,v,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,x,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Tn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Tn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=t.get(m),v=x.envMap,M=x.envMapRotation;v&&(p.envMap.value=v,p.envMapRotation.value.setFromMatrix4(R1.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(wp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Tn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function P1(i,t,e,n){let s={},r={};function a(x,v){let M=v.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,v){let M=s[x.id];M===void 0&&(g(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",p));let A=v.program;n.updateUBOMapping(x,A);let w=t.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){let v=i.createBuffer(),M=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(x){let v=s[x.id],M=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,y=M.length;w<y;w++){let E=M[w];if(Array.isArray(E))for(let B=0,I=E.length;B<I;B++)u(E[B],w,B,A);else u(E,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,v,M,A){if(d(x,v,M,A)===!0){let w=x.__offset,y=x.value;if(Array.isArray(y)){let E=0;for(let B=0;B<y.length;B++){let I=y[B],F=_(I,!0);h(I,x.__data,E),E+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,x.__data)}}function h(x,v,M){typeof x=="number"||typeof x=="boolean"?v[M]=x:x.isMatrix3?(v[M]=x.elements[0],v[M+1]=x.elements[1],v[M+2]=x.elements[2],v[M+3]=0,v[M+4]=x.elements[3],v[M+5]=x.elements[4],v[M+6]=x.elements[5],v[M+7]=0,v[M+8]=x.elements[6],v[M+9]=x.elements[7],v[M+10]=x.elements[8],v[M+11]=0):ArrayBuffer.isView(x)?v.set(x.subarray(0,v.length-M),M):x.toArray(v,M)}function d(x,v,M,A){let w=x.value,y=v+"_"+M;if(Array.isArray(w)){A[y]===void 0&&(A[y]=[]);let E=A[y],B=!1;for(let I=0;I<w.length;I++)f(w[I],E,I)===!0&&(B=!0);return B}return f(w,A,y)}function f(x,v,M){if(v[M]===void 0)return typeof x=="number"||typeof x=="boolean"?v[M]=x:ArrayBuffer.isView(x)?v[M]=x.slice():v[M]=x.clone(),!0;{let A=v[M];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return v[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function g(x){let v=x.uniforms,M=0,A=16;for(let y=0,E=v.length;y<E;y++){let B=Array.isArray(v[y])?v[y]:[v[y]];for(let I=0,F=B.length;I<F;I++){let z=B[I],q=Array.isArray(z.value)?z.value:[z.value],L=Array.isArray(v[y])||Array.isArray(z.value),G=M;for(let X=0,ot=q.length;X<ot;X++){let Z=q[X],et=_(Z,L),nt=M%A,Pt=nt%et.boundary,Yt=nt+Pt;M+=Pt,Yt!==0&&A-Yt<et.storage&&(M+=A-Yt),X===0&&(G=M),M+=et.storage}let J=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new J((M-G)/Float32Array.BYTES_PER_ELEMENT),z.__offset=G}}let w=M%A;return w>0&&(M+=A-w),x.__size=M,x.__cache={},this}function _(x,v){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",x),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(x){let v=x.target;v.removeEventListener("dispose",p),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var I1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function L1(){return gi===null&&(gi=new Ta(I1,16,16,hs,si),gi.name="DFG_LUT",gi.minFilter=Sn,gi.magFilter=Sn,gi.wrapS=hi,gi.wrapT=hi,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var Ic=class{constructor(t={}){let{canvas:e=Df(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Pn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=f,p=new Set([Jl,Zl,Yl]),m=new Set([Pn,ii,zr,Ws,Wl,Xl]),x=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,w=null,y=[],E=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1,z=null,q=null,L=null,G=null;this._outputColorSpace=Be;let J=0,X=0,ot=null,Z=-1,et=null,nt=new ze,Pt=new ze,Yt=null,$=new zt(0),St=0,It=e.width,Wt=e.height,bt=1,Xt=null,Ne=null,Zt=new ze(0,0,It,Wt),se=new ze(0,0,It,Wt),he=!1,st=new ss,pt=new Ml,ut=!1,Rt=!1,vt=new Se,te=new D,Ht=new ze,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function ye(){return ot===null?bt:1}let O=n;function Xe(b,U){return e.getContext(b,U)}let le,Re,xt,Ve,qt,$t,R,S,H,lt,it,dt,yt,j,Q,mt,P,tt,K,gt,ht,ft,Gt;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",ee,!1),e.addEventListener("webglcontextcreationerror",Et,!1),O===null){let U="webgl2";if(O=Xe(U,b),O===null)throw Xe(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(b){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Kt("WebGLRenderer: "+b.message),b}function ne(){le=new Vx(O),le.init(),ht=new T1(O,le),Re=new Lx(O,le,t,ht),xt=new b1(O,le),Re.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),q=O.createFramebuffer(),L=O.createFramebuffer(),G=O.createFramebuffer(),Ve=new qx(O),qt=new c1,$t=new E1(O,le,xt,qt,Re,ht,Ve),R=new Gx(I),S=new Zm(O),ft=new Px(O,S),H=new Wx(O,S,Ve,ft),lt=new Zx(O,H,S,ft,Ve),tt=new Yx(O,Re,$t),Q=new Dx(qt),it=new l1(I,R,le,Re,ft,Q),dt=new C1(I,qt),yt=new u1,j=new _1(le),P=new Cx(I,R,xt,lt,g,l),mt=new S1(I,lt,Re),Gt=new P1(O,Ve,Re,xt),K=new Ix(O,le,Ve),gt=new Xx(O,le,Ve),Ve.programs=it.programs,I.capabilities=Re,I.extensions=le,I.properties=qt,I.renderLists=yt,I.shadowMap=mt,I.state=xt,I.info=Ve}_!==Pn&&(B=new Kx(_,e.width,e.height,o,s,r));let ct=new Cu(I,O);this.xr=ct,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let b=le.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=le.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(b){b!==void 0&&(bt=b,this.setSize(It,Wt,!1))},this.getSize=function(b){return b.set(It,Wt)},this.setSize=function(b,U,Y=!0){if(ct.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}It=b,Wt=U,e.width=Math.floor(b*bt),e.height=Math.floor(U*bt),Y===!0&&(e.style.width=b+"px",e.style.height=U+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(It*bt,Wt*bt).floor()},this.setDrawingBufferSize=function(b,U,Y){It=b,Wt=U,bt=Y,e.width=Math.floor(b*Y),e.height=Math.floor(U*Y),this.setViewport(0,0,b,U)},this.setEffects=function(b){if(_===Pn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let U=0;U<b.length;U++)if(b[U].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(nt)},this.getViewport=function(b){return b.copy(Zt)},this.setViewport=function(b,U,Y,k){b.isVector4?Zt.set(b.x,b.y,b.z,b.w):Zt.set(b,U,Y,k),xt.viewport(nt.copy(Zt).multiplyScalar(ye()).round())},this.getScissor=function(b){return b.copy(se)},this.setScissor=function(b,U,Y,k){b.isVector4?se.set(b.x,b.y,b.z,b.w):se.set(b,U,Y,k),xt.scissor(Pt.copy(se).multiplyScalar(ye()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(b){xt.setScissorTest(he=b)},this.setOpaqueSort=function(b){Xt=b},this.setTransparentSort=function(b){Ne=b},this.getClearColor=function(b){return b.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,Y=!0){let k=0;if(b){let V=!1;if(ot!==null){let Mt=ot.texture.format;V=p.has(Mt)}if(V){let Mt=ot.texture.type,Dt=m.has(Mt),_t=P.getClearColor(),wt=P.getClearAlpha(),Bt=_t.r,Qt=_t.g,pe=_t.b;Dt?(x[0]=Bt,x[1]=Qt,x[2]=pe,x[3]=wt,O.clearBufferuiv(O.COLOR,0,x)):(v[0]=Bt,v[1]=Qt,v[2]=pe,v[3]=wt,O.clearBufferiv(O.COLOR,0,v))}else k|=O.COLOR_BUFFER_BIT}U&&(k|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(k|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&O.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),z=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),P.dispose(),yt.dispose(),j.dispose(),$t.dispose(),qt.dispose(),R.dispose(),lt.dispose(),H.dispose(),ft.dispose(),Gt.dispose(),it.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",ld),ct.removeEventListener("sessionend",cd),ws.stop()};function Vt(b){b.preventDefault(),ma("WebGLRenderer: Context Lost."),F=!0}function ee(){ma("WebGLRenderer: Context Restored."),F=!1;let b=Ve.autoReset,U=mt.enabled,Y=mt.autoUpdate,k=mt.needsUpdate,V=mt.type;ne(),Ve.autoReset=b,mt.enabled=U,mt.autoUpdate=Y,mt.needsUpdate=k,mt.type=V}function Et(b){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ee(b){let U=b.target;U.removeEventListener("dispose",Ee),nn(U)}function nn(b){$i(b),qt.remove(b)}function $i(b){let U=qt.get(b).programs;U!==void 0&&(U.forEach(function(Y){it.releaseProgram(Y)}),b.isShaderMaterial&&it.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,Y,k,V,Mt){U===null&&(U=ue);let Dt=V.isMesh&&V.matrixWorld.determinantAffine()<0,_t=F0(b,U,Y,k,V);xt.setMaterial(k,Dt);let wt=Y.index,Bt=1;if(k.wireframe===!0){if(wt=H.getWireframeAttribute(Y),wt===void 0)return;Bt=2}let Qt=Y.drawRange,pe=Y.attributes.position,Nt=Qt.start*Bt,me=(Qt.start+Qt.count)*Bt;Mt!==null&&(Nt=Math.max(Nt,Mt.start*Bt),me=Math.min(me,(Mt.start+Mt.count)*Bt)),wt!==null?(Nt=Math.max(Nt,0),me=Math.min(me,wt.count)):pe!=null&&(Nt=Math.max(Nt,0),me=Math.min(me,pe.count));let qe=me-Nt;if(qe<0||qe===1/0)return;ft.setup(V,k,_t,Y,wt);let Le,Ce=K;if(wt!==null&&(Le=S.get(wt),Ce=gt,Ce.setIndex(Le)),V.isMesh)k.wireframe===!0?(xt.setLineWidth(k.wireframeLinewidth*ye()),Ce.setMode(O.LINES)):Ce.setMode(O.TRIANGLES);else if(V.isLine){let fn=k.linewidth;fn===void 0&&(fn=1),xt.setLineWidth(fn*ye()),V.isLineSegments?Ce.setMode(O.LINES):V.isLineLoop?Ce.setMode(O.LINE_LOOP):Ce.setMode(O.LINE_STRIP)}else V.isPoints?Ce.setMode(O.POINTS):V.isSprite&&Ce.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Ce.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let fn=V._multiDrawStarts,Ut=V._multiDrawCounts,Mn=V._multiDrawCount,Me=wt?S.get(wt).bytesPerElement:1,As=qt.get(k).currentProgram.getUniforms();for(let pn=0;pn<Mn;pn++)As.setValue(O,"_gl_DrawID",pn),Ce.render(fn[pn]/Me,Ut[pn])}else if(V.isInstancedMesh)Ce.renderInstances(Nt,qe,V.count);else if(Y.isInstancedBufferGeometry){let fn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ut=Math.min(Y.instanceCount,fn);Ce.renderInstances(Nt,qe,Ut)}else Ce.render(Nt,qe)};function od(b,U,Y,k){z!==null&&b.isNodeMaterial&&z.setObject(k,b),ut===!0&&Q.setState(b,Y,!1),b.transparent===!0&&b.side===wn&&b.forceSinglePass===!1?(b.side=Tn,b.needsUpdate=!0,jr(b,U,k),b.side=cs,b.needsUpdate=!0,jr(b,U,k),b.side=wn):jr(b,U,k)}this.compile=function(b,U,Y=null){Y===null&&(Y=b),z!==null&&z.renderStart(b,U,Y),w=j.get(Y),w.init(U),E.push(w),Y.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),b!==Y&&b.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),z!==null&&z.updateLights(w.state.lightsArray),Rt=this.localClippingEnabled,ut=Q.init(this.clippingPlanes,Rt),ut===!0&&Q.setGlobalState(this.clippingPlanes,U),z!==null&&mt.render(w.state.shadowsArray,Y,U);let k=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let Mt=V.material;if(Mt)if(Array.isArray(Mt))for(let Dt=0;Dt<Mt.length;Dt++){let _t=Mt[Dt];od(_t,Y,U,V),k.add(_t)}else od(Mt,Y,U,V),k.add(Mt)}),w=E.pop(),z!==null&&z.renderEnd(),k},this.compileAsync=function(b,U,Y=null){let k=this.compile(b,U,Y);return new Promise(V=>{function Mt(){if(k.forEach(function(Dt){let wt=qt.get(Dt).currentProgram;(wt===void 0||wt.isReady())&&k.delete(Dt)}),k.size===0){V(b);return}setTimeout(Mt,10)}le.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let ih=null;function N0(b){ih&&ih(b)}function ld(){ws.stop()}function cd(){ws.start()}let ws=new gp;ws.setAnimationLoop(N0),typeof self<"u"&&ws.setContext(self),this.setAnimationLoop=function(b){ih=b,ct.setAnimationLoop(b),b===null?ws.stop():ws.start()},ct.addEventListener("sessionstart",ld),ct.addEventListener("sessionend",cd),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;z!==null&&z.renderStart(b,U);let Y=ct.enabled===!0&&ct.isPresenting===!0,k=B!==null&&(ot===null||Y)&&B.begin(I,ot);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(U),U=ct.getCamera()),b.isScene===!0&&b.onBeforeRender(I,b,U,ot),w=j.get(b,E.length),w.init(U),w.state.textureUnits=$t.getTextureUnits(),E.push(w),vt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?pt.setFromArrayCamera(U):st.setFromProjectionMatrix(vt,Vn,U.reversedDepth),Rt=this.localClippingEnabled,ut=Q.init(this.clippingPlanes,Rt),A=yt.get(b,y.length),A.init(),y.push(A),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Dt=I.xr.getDepthSensingMesh();Dt!==null&&sh(Dt,U,-1/0,I.sortObjects)}sh(b,U,0,I.sortObjects),A.finish(),z!==null&&z.updateLights(w.state.lightsArray),I.sortObjects===!0&&A.sort(Xt,Ne),fe=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,fe&&P.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),ut===!0&&Q.beginShadows();let V=w.state.shadowsArray;if(mt.render(V,b,U),ut===!0&&Q.endShadows(),(k&&B.hasRenderPass())===!1){let Dt=A.opaque,_t=A.transmissive;if(w.setupLights(),U.isArrayCamera){let wt=U.cameras;if(_t.length>0)for(let Bt=0,Qt=wt.length;Bt<Qt;Bt++){let pe=wt[Bt];ud(Dt,_t,b,pe)}fe&&P.render(b);for(let Bt=0,Qt=wt.length;Bt<Qt;Bt++){let pe=wt[Bt];hd(A,b,pe,pe.viewport)}}else _t.length>0&&ud(Dt,_t,b,U),fe&&P.render(b),hd(A,b,U)}ot!==null&&X===0&&($t.updateMultisampleRenderTarget(ot),$t.updateRenderTargetMipmap(ot)),k&&B.end(I),b.isScene===!0&&b.onAfterRender(I,b,U),ft.resetDefaultState(),Z=-1,et=null,E.pop(),E.length>0?(w=E[E.length-1],$t.setTextureUnits(w.state.textureUnits),ut===!0&&Q.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?A=y[y.length-1]:A=null,z!==null&&z.renderEnd()};function sh(b,U,Y,k){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){let Dt=U.isArrayCamera?pt:st;if(!b.frustumCulled||b.intersectsFrustum(Dt)){k&&Ht.setFromMatrixPosition(b.matrixWorld).applyMatrix4(vt);let _t=lt.update(b),wt=b.material;wt.visible&&A.push(b,_t,wt,Y,Ht.z,null,U)}}else if(b.isMesh||b.isLine||b.isPoints){let Dt=U.isArrayCamera?pt:st;if(!b.frustumCulled||b.intersectsFrustum(Dt)){let _t=lt.update(b),wt=b.material;if(k&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ht.copy(b.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ht.copy(_t.boundingSphere.center)),Ht.applyMatrix4(b.matrixWorld).applyMatrix4(vt)),Array.isArray(wt)){let Bt=_t.groups;for(let Qt=0,pe=Bt.length;Qt<pe;Qt++){let Nt=Bt[Qt],me=wt[Nt.materialIndex];me&&me.visible&&A.push(b,_t,me,Y,Ht.z,Nt,U)}}else wt.visible&&A.push(b,_t,wt,Y,Ht.z,null,U)}}}let Mt=b.children;for(let Dt=0,_t=Mt.length;Dt<_t;Dt++)sh(Mt[Dt],U,Y,k)}function hd(b,U,Y,k){let{opaque:V,transmissive:Mt,transparent:Dt}=b;w.setupLightsView(Y),ut===!0&&Q.setGlobalState(I.clippingPlanes,Y),k&&xt.viewport(nt.copy(k)),V.length>0&&Co(V,U,Y),Mt.length>0&&Co(Mt,U,Y),Dt.length>0&&Co(Dt,U,Y),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function ud(b,U,Y,k){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[k.id]===void 0){let Nt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[k.id]=new Nn(1,1,{generateMipmaps:!0,type:Nt?si:Pn,minFilter:Oi,samples:Math.max(4,Re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Mt=w.state.transmissionRenderTarget[k.id],Dt=k.viewport||nt;Mt.setSize(Dt.z*I.transmissionResolutionScale,Dt.w*I.transmissionResolutionScale);let _t=I.getRenderTarget(),wt=I.getActiveCubeFace(),Bt=I.getActiveMipmapLevel();I.setRenderTarget(Mt),I.getClearColor($),St=I.getClearAlpha(),St<1&&I.setClearColor(16777215,.5),I.clear(),fe&&P.render(Y);let Qt=I.toneMapping;I.toneMapping=mi;let pe=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),w.setupLightsView(k),ut===!0&&Q.setGlobalState(I.clippingPlanes,k),Co(b,Y,k),$t.updateMultisampleRenderTarget(Mt),$t.updateRenderTargetMipmap(Mt),le.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let me=0,qe=U.length;me<qe;me++){let Le=U[me],{object:Ce,geometry:fn,material:Ut,group:Mn}=Le;if(Ut.side===wn&&Ce.layers.test(k.layers)){let Me=Ut.side;Ut.side=Tn,Ut.needsUpdate=!0,dd(Ce,Y,k,fn,Ut,Mn),Ut.side=Me,Ut.needsUpdate=!0,Nt=!0}}Nt===!0&&($t.updateMultisampleRenderTarget(Mt),$t.updateRenderTargetMipmap(Mt))}I.setRenderTarget(_t,wt,Bt),I.setClearColor($,St),pe!==void 0&&(k.viewport=pe),I.toneMapping=Qt}function Co(b,U,Y){let k=U.isScene===!0?U.overrideMaterial:null;for(let V=0,Mt=b.length;V<Mt;V++){let Dt=b[V],{object:_t,geometry:wt,group:Bt}=Dt,Qt=Dt.material;Qt.allowOverride===!0&&k!==null&&(Qt=k),_t.layers.test(Y.layers)&&dd(_t,U,Y,wt,Qt,Bt)}}function dd(b,U,Y,k,V,Mt){z!==null&&V.isNodeMaterial&&z.setObject(b,V),b.onBeforeRender(I,U,Y,k,V,Mt),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(I,U,Y,k,b,Mt),V.transparent===!0&&V.side===wn&&V.forceSinglePass===!1?(V.side=Tn,V.needsUpdate=!0,I.renderBufferDirect(Y,U,k,V,b,Mt),V.side=cs,V.needsUpdate=!0,I.renderBufferDirect(Y,U,k,V,b,Mt),V.side=wn):I.renderBufferDirect(Y,U,k,V,b,Mt),b.onAfterRender(I,U,Y,k,V,Mt)}function fd(b){let U=0;for(let Y of b)Y.texture!==null&&U++;return U}function jr(b,U,Y){U.isScene!==!0&&(U=ue);let k=qt.get(b),V=w.state.lights,Mt=w.state.shadowsArray,Dt=V.state.version,_t=it.getParameters(b,V.state,Mt,U,Y,w.state.lightProbeGridArray),wt=it.getProgramCacheKey(_t),Bt=k.programs;k.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?U.environment:null,k.fog=U.fog;let Qt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;k.envMap=R.get(b.envMap||k.environment,Qt),k.envMapRotation=k.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Bt===void 0&&(b.addEventListener("dispose",Ee),Bt=new Map,k.programs=Bt,k.programVariants=new Map);let pe=Bt.get(wt);if(pe!==void 0){if(k.currentProgram===pe&&k.lightsStateVersion===Dt)return md(b,_t),pe}else _t.uniforms=it.getUniforms(b),z!==null&&b.isNodeMaterial&&z.build(b,Y,_t),b.onBeforeCompile(_t,I),pe=it.acquireProgram(_t,wt),Bt.set(wt,pe),k.uniforms=_t.uniforms;let Nt=k.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Nt.clippingPlanes=Q.uniform),md(b,_t),k.needsLights=B0(b),k.lightsStateVersion=Dt,k.needsLights&&(Nt.ambientLightColor.value=V.state.ambient,Nt.lightProbe.value=V.state.probe,Nt.sunLights.value=V.state.sun,Nt.sunLightShadows.value=V.state.sunShadow,Nt.directionalLights.value=V.state.directional,Nt.directionalLightShadows.value=V.state.directionalShadow,Nt.spotLights.value=V.state.spot,Nt.spotLightShadows.value=V.state.spotShadow,Nt.rectAreaLights.value=V.state.rectArea,Nt.ltc_1.value=V.state.rectAreaLTC1,Nt.ltc_2.value=V.state.rectAreaLTC2,Nt.pointLights.value=V.state.point,Nt.pointLightShadows.value=V.state.pointShadow,Nt.hemisphereLights.value=V.state.hemi,Nt.sunShadowMatrix.value=V.state.sunShadowMatrix,Nt.sunShadowCascade.value=V.state.sunShadowCascade,Nt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Nt.spotLightMatrix.value=V.state.spotLightMatrix,Nt.spotLightMap.value=V.state.spotLightMap,Nt.pointShadowMatrix.value=V.state.pointShadowMatrix),k.numLightProbeGrids=fd(w.state.lightProbeGridArray),k.currentProgram=pe,k.uniformsList=null,pe}function U0(b,U,Y,k,V){let Mt=qt.get(b),Dt=Mt.currentProgram.id+","+k+","+V,_t=Mt.programVariants.get(Dt);return _t===void 0?(_t=jr(b,U,Y),Mt.programVariants.set(Dt,_t)):(Mt.currentProgram=_t,Mt.uniformsList=null,Mt.outputColorSpace=k,Mt.toneMapping=V),_t}function pd(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=kr.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function md(b,U){let Y=qt.get(b);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function F0(b,U,Y,k,V){U.isScene!==!0&&(U=ue),$t.resetTextureUnits();let Mt=U.fog,Dt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?U.environment:null,_t=ot===null?I.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:ge.workingColorSpace,wt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Bt=R.get(k.envMap||Dt,wt),Qt=k.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pe=!!Y.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Nt=!!Y.morphAttributes.position,me=!!Y.morphAttributes.normal,qe=!!Y.morphAttributes.color,Le=mi;k.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Le=I.toneMapping);let Ce=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,fn=Ce!==void 0?Ce.length:0,Ut=qt.get(k),Mn=w.state.lights;if(ut===!0&&(Rt===!0||b!==et)){let He=b===et&&k.id===Z;Q.setState(k,b,He)}let Me=!1,As=!1;k.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==Mn.state.version||V.isBatchedMesh&&Ut.batching===!1||!V.isBatchedMesh&&Ut.batching===!0||V.isBatchedMesh&&Ut.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ut.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ut.instancing===!1||!V.isInstancedMesh&&Ut.instancing===!0||V.isSkinnedMesh&&Ut.skinning===!1||!V.isSkinnedMesh&&Ut.skinning===!0||V.isInstancedMesh&&Ut.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ut.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ut.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ut.instancingMorph===!1&&V.morphTexture!==null||Ut.envMap!==Bt||k.fog===!0&&Ut.fog!==Mt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==Q.numPlanes||Ut.numIntersection!==Q.numIntersection)||Ut.vertexAlphas!==Qt||Ut.vertexTangents!==pe||Ut.morphTargets!==Nt||Ut.morphNormals!==me||Ut.morphColors!==qe||Ut.morphTargetsCount!==fn||Ut.numLightProbeGrids!==fd(w.state.lightProbeGridArray)?Me=!0:(Ut.outputColorSpace!==_t||Ut.toneMapping!==Le)&&(As=!0):(Me=!0,Ut.__version=k.version);let pn=Ut.currentProgram;(Me===!0||As===!0)&&(pn=As===!0?U0(k,U,V,_t,Le):jr(k,U,V),z&&k.isNodeMaterial&&z.onUpdateProgram(k,pn,Ut));let Po=!1,ji=!1,Rs=!1,_e=pn.getUniforms(),cn=Ut.uniforms;if(xt.useProgram(pn.program)&&(Po=!0,ji=!0,Rs=!0),k.id!==Z&&(Z=k.id,ji=!0),Po||et!==b){xt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),_e.setValue(O,"projectionMatrix",b.projectionMatrix),_e.setValue(O,"viewMatrix",b.matrixWorldInverse);let sn=_e.map.cameraPosition;sn!==void 0&&sn.setValue(O,te.setFromMatrixPosition(b.matrixWorld)),Re.logarithmicDepthBuffer&&_e.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&_e.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),et!==b&&(et=b,ji=!0,Rs=!0)}if(Ut.needsLights&&(Mn.state.sunShadowMap.length>0&&_e.setValue(O,"sunShadowMap",Mn.state.sunShadowMap,$t),Mn.state.directionalShadowMap.length>0&&_e.setValue(O,"directionalShadowMap",Mn.state.directionalShadowMap,$t),Mn.state.spotShadowMap.length>0&&_e.setValue(O,"spotShadowMap",Mn.state.spotShadowMap,$t),Mn.state.pointShadowMap.length>0&&_e.setValue(O,"pointShadowMap",Mn.state.pointShadowMap,$t)),V.isSkinnedMesh){_e.setOptional(O,V,"bindMatrix"),_e.setOptional(O,V,"bindMatrixInverse");let He=V.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),_e.setValue(O,"boneTexture",He.boneTexture,$t))}V.isBatchedMesh&&(_e.setOptional(O,V,"batchingTexture"),_e.setValue(O,"batchingTexture",V._matricesTexture,$t),_e.setOptional(O,V,"batchingIdTexture"),_e.setValue(O,"batchingIdTexture",V._indirectTexture,$t),_e.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&_e.setValue(O,"batchingColorTexture",V._colorsTexture,$t));let jn=Y.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&tt.update(V,Y,pn),(ji||Ut.receiveShadow!==V.receiveShadow)&&(Ut.receiveShadow=V.receiveShadow,_e.setValue(O,"receiveShadow",V.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&U.environment!==null&&(cn.envMapIntensity.value=U.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=L1()),ji){if(_e.setValue(O,"toneMappingExposure",I.toneMappingExposure),Ut.needsLights&&O0(cn,Rs),Mt&&k.fog===!0&&dt.refreshFogUniforms(cn,Mt),dt.refreshMaterialUniforms(cn,k,bt,Wt,w.state.transmissionRenderTarget[b.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let He=M,sn=0;for(let Ti of w.state.lightProbeGridArray)Ti.texture!==null&&(He.textures[sn]=Ti.texture,He.min[sn]=Ti.boundingBox.min,He.max[sn]=Ti.boundingBox.max,He.resolution[sn]=Ti.resolution,sn++);for(let Ti in He)He[Ti].length=sn;cn.probesSH.value=He.textures,cn.probesMin.value=He.min,cn.probesMax.value=He.max,cn.probesResolution.value=He.resolution}kr.upload(O,pd(Ut),cn,$t)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(kr.upload(O,pd(Ut),cn,$t),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&_e.setValue(O,"center",V.center),_e.setValue(O,"modelViewMatrix",V.modelViewMatrix),_e.setValue(O,"normalMatrix",V.normalMatrix),_e.setValue(O,"modelMatrix",V.matrixWorld),k.uniformsGroups!==void 0){let He=k.uniformsGroups;for(let sn=0,Ti=He.length;sn<Ti;sn++){let _d=He[sn];Gt.update(_d,pn),Gt.bind(_d,pn)}}return pn}function O0(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.sunLights.needsUpdate=U,b.sunLightShadows.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function B0(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(b,U,Y){let k=qt.get(b);k.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),qt.get(b.texture).__webglTexture=U,qt.get(b.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:Y,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let Y=qt.get(b);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,Y=0){ot=b,J=U,X=Y;let k=null,V=!1,Mt=!1;if(b){let _t=qt.get(b);if(_t.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(O.FRAMEBUFFER,_t.__webglFramebuffer),nt.copy(b.viewport),Pt.copy(b.scissor),Yt=b.scissorTest,xt.viewport(nt),xt.scissor(Pt),xt.setScissorTest(Yt),Z=-1;return}else if(_t.__webglFramebuffer===void 0)$t.setupRenderTarget(b);else if(_t.__hasExternalTextures)$t.rebindTextures(b,qt.get(b.texture).__webglTexture,qt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Qt=b.depthTexture;if(_t.__boundDepthTexture!==Qt){if(Qt!==null&&qt.has(Qt)&&(b.width!==Qt.image.width||b.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(b)}}let wt=b.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(Mt=!0);let Bt=qt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Bt[U])?k=Bt[U][Y]:k=Bt[U],V=!0):b.samples>0&&$t.useMultisampledRTT(b)===!1?k=qt.get(b).__webglMultisampledFramebuffer:Array.isArray(Bt)?k=Bt[Y]:k=Bt,nt.copy(b.viewport),Pt.copy(b.scissor),Yt=b.scissorTest}else nt.copy(Zt).multiplyScalar(bt).floor(),Pt.copy(se).multiplyScalar(bt).floor(),Yt=he;if(Y!==0&&(k=q),xt.bindFramebuffer(O.FRAMEBUFFER,k)&&xt.drawBuffers(b,k),xt.viewport(nt),xt.scissor(Pt),xt.setScissorTest(Yt),V){let _t=qt.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,_t.__webglTexture,Y)}else if(Mt){let _t=U;for(let wt=0;wt<b.textures.length;wt++){let Bt=qt.get(b.textures[wt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+wt,Bt.__webglTexture,Y,_t)}}else if(b!==null&&Y!==0){let _t=qt.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_t.__webglTexture,Y)}Z=-1};function gd(b){let U=qt.get(b);return(U.__readFormat!==b.format||U.__readType!==b.type)&&(U.__readFormat=b.format,U.__readType=b.type,U.__formatReadable=Re.textureFormatReadable(b.format),U.__typeReadable=Re.textureTypeReadable(b.type)),U}this.readRenderTargetPixels=function(b,U,Y,k,V,Mt,Dt,_t=0){if(!(b&&b.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=qt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Dt!==void 0&&(wt=wt[Dt],Array.isArray(wt)&&(wt=wt[0])),wt){xt.bindFramebuffer(O.FRAMEBUFFER,wt);try{let Bt=b.textures[_t],Qt=Bt.format,pe=Bt.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_t);let Nt=gd(Bt);if(Nt.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-k&&Y>=0&&Y<=b.height-V&&O.readPixels(U,Y,k,V,ht.convert(Qt),ht.convert(pe),Mt)}finally{let Bt=ot!==null?qt.get(ot).__webglFramebuffer:null;xt.bindFramebuffer(O.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(b,U,Y,k,V,Mt,Dt,_t=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=qt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Dt!==void 0&&(wt=wt[Dt],Array.isArray(wt)&&(wt=wt[0])),wt)if(U>=0&&U<=b.width-k&&Y>=0&&Y<=b.height-V){xt.bindFramebuffer(O.FRAMEBUFFER,wt);let Bt=b.textures[_t],Qt=Bt.format,pe=Bt.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_t);let Nt=gd(Bt);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,me),O.bufferData(O.PIXEL_PACK_BUFFER,Mt.byteLength,O.STREAM_READ),O.readPixels(U,Y,k,V,ht.convert(Qt),ht.convert(pe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let qe=ot!==null?qt.get(ot).__webglFramebuffer:null;xt.bindFramebuffer(O.FRAMEBUFFER,qe);let Le=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Uf(O,Le,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,me),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Mt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(me),O.deleteSync(Le),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,Y=0){let k=Math.pow(2,-Y),V=Math.floor(b.image.width*k),Mt=Math.floor(b.image.height*k),Dt=U!==null?U.x:0,_t=U!==null?U.y:0;$t.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Dt,_t,V,Mt),xt.unbindTexture()},this.copyTextureToTexture=function(b,U,Y=null,k=null,V=0,Mt=0){let Dt,_t,wt,Bt,Qt,pe,Nt,me,qe,Le=b.isCompressedTexture?b.mipmaps[Mt]:b.image;if(Y!==null)Dt=Y.max.x-Y.min.x,_t=Y.max.y-Y.min.y,wt=Y.isBox3?Y.max.z-Y.min.z:1,Bt=Y.min.x,Qt=Y.min.y,pe=Y.isBox3?Y.min.z:0;else{let _e=Math.pow(2,-V);Dt=Math.floor(Le.width*_e),_t=Math.floor(Le.height*_e),b.isDataArrayTexture?wt=Le.depth:b.isData3DTexture?wt=Math.floor(Le.depth*_e):wt=1,Bt=0,Qt=0,pe=0}k!==null?(Nt=k.x,me=k.y,qe=k.z):(Nt=0,me=0,qe=0);let Ce=ht.convert(U.format),fn=ht.convert(U.type),Ut;U.isData3DTexture?($t.setTexture3D(U,0),Ut=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?($t.setTexture2DArray(U,0),Ut=O.TEXTURE_2D_ARRAY):($t.setTexture2D(U,0),Ut=O.TEXTURE_2D),xt.activeTexture(O.TEXTURE0),xt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),xt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),xt.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let Mn=xt.getParameter(O.UNPACK_ROW_LENGTH),Me=xt.getParameter(O.UNPACK_IMAGE_HEIGHT),As=xt.getParameter(O.UNPACK_SKIP_PIXELS),pn=xt.getParameter(O.UNPACK_SKIP_ROWS),Po=xt.getParameter(O.UNPACK_SKIP_IMAGES);xt.pixelStorei(O.UNPACK_ROW_LENGTH,Le.width),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Le.height),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,Bt),xt.pixelStorei(O.UNPACK_SKIP_ROWS,Qt),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,pe);let ji=b.isDataArrayTexture||b.isData3DTexture,Rs=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let _e=qt.get(b),cn=qt.get(U),jn=qt.get(_e.__renderTarget),He=qt.get(cn.__renderTarget);xt.bindFramebuffer(O.READ_FRAMEBUFFER,jn.__webglFramebuffer),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let sn=0;sn<wt;sn++)ji&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qt.get(b).__webglTexture,V,pe+sn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qt.get(U).__webglTexture,Mt,qe+sn)),O.blitFramebuffer(Bt,Qt,Bt+Dt,Qt+_t,Nt,me,Nt+Dt,me+_t,O.DEPTH_BUFFER_BIT,O.NEAREST);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||qt.has(b)){let _e=qt.get(b),cn=qt.get(U);xt.bindFramebuffer(O.READ_FRAMEBUFFER,L),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,G);for(let jn=0;jn<wt;jn++)ji?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_e.__webglTexture,V,pe+jn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_e.__webglTexture,V),Rs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,cn.__webglTexture,Mt,qe+jn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,cn.__webglTexture,Mt),V!==0?O.blitFramebuffer(Bt,Qt,Bt+Dt,Qt+_t,Nt,me,Nt+Dt,me+_t,O.COLOR_BUFFER_BIT,O.NEAREST):Rs?O.copyTexSubImage3D(Ut,Mt,Nt,me,qe+jn,Bt,Qt,Dt,_t):O.copyTexSubImage2D(Ut,Mt,Nt,me,Bt,Qt,Dt,_t);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Rs?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(Ut,Mt,Nt,me,qe,Dt,_t,wt,Ce,fn,Le.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Ut,Mt,Nt,me,qe,Dt,_t,wt,Ce,Le.data):O.texSubImage3D(Ut,Mt,Nt,me,qe,Dt,_t,wt,Ce,fn,Le):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Mt,Nt,me,Dt,_t,Ce,fn,Le.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Mt,Nt,me,Le.width,Le.height,Ce,Le.data):O.texSubImage2D(O.TEXTURE_2D,Mt,Nt,me,Dt,_t,Ce,fn,Le);xt.pixelStorei(O.UNPACK_ROW_LENGTH,Mn),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Me),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,As),xt.pixelStorei(O.UNPACK_SKIP_ROWS,pn),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,Po),Mt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Ut),xt.unbindTexture()},this.initRenderTarget=function(b){qt.get(b).__webglFramebuffer===void 0&&$t.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?$t.setTextureCube(b,0):b.isData3DTexture?$t.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?$t.setTexture2DArray(b,0):$t.setTexture2D(b,0),xt.unbindTexture()},this.resetState=function(){J=0,X=0,ot=null,xt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var ho=new D;function Yn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ho.copy(t),ho[n]=0,ho.normalize();let c=.5*a/(a+o),u=1-ho.angleTo(i)/l;return Math.sign(ho[e])===1?u*c:o/(a+o)+c+c*(1-u)}var Nc=class i extends _n{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,c=new D,u=new D(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,_=new D,p=.5/a;for(let m=0,x=0;m<h.length;m+=3,x+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/g)){case 0:_.set(1,0,0),f[x+0]=Yn(_,c,"z","y",r,n),f[x+1]=1-Yn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[x+0]=1-Yn(_,c,"z","y",r,n),f[x+1]=1-Yn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[x+0]=1-Yn(_,c,"x","z",r,t),f[x+1]=Yn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[x+0]=1-Yn(_,c,"x","z",r,t),f[x+1]=1-Yn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[x+0]=1-Yn(_,c,"x","y",r,t),f[x+1]=1-Yn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[x+0]=Yn(_,c,"x","y",r,t),f[x+1]=1-Yn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function D1(i,t){let e=new Ir,n=i.length,s=r=>i[(r+n)%n];for(let r=0;r<n;r++){let a=s(r),o=s(r-1),l=s(r+1),c=Math.hypot(o[0]-a[0],o[1]-a[1]),u=Math.hypot(l[0]-a[0],l[1]-a[1]),h=Math.min(.5,t/c),d=Math.min(.5,t/u),f=[a[0]+(o[0]-a[0])*h,a[1]+(o[1]-a[1])*h],g=[a[0]+(l[0]-a[0])*d,a[1]+(l[1]-a[1])*d];r===0?e.moveTo(f[0],f[1]):e.lineTo(f[0],f[1]),e.quadraticCurveTo(a[0],a[1],g[0],g[1])}return e.closePath(),e}function ki(i,t,e=.12,n=.07){let s=new Ga(D1(i,e),{depth:t-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n*.8,bevelOffset:-n*.8,bevelSegments:2,curveSegments:5});return s.translate(0,0,-(t-2*n)/2),s.rotateY(-Math.PI/2),s}var W=(i,t,e,n=.08)=>new Nc(i,t,e,2,Math.min(n,i/2-.001,t/2-.001,e/2-.001)),at=(i,t,e)=>new _n(i,t,e);function T(i,t,e,n=0,s=0,r=0,a={}){let o=new Ct(t,e);return o.position.set(n,s,r),a.rx&&(o.rotation.x=a.rx),a.ry&&(o.rotation.y=a.ry),a.rz&&(o.rotation.z=a.rz),o.castShadow=!a.noShadow,i.add(o),o}var C={dark:new Ft({color:"#2a2d33",roughness:.6,metalness:.2}),trim:new Ft({color:"#15171a",roughness:.5,metalness:.1}),rubber:new Ft({color:"#2b2c30",roughness:.92}),chrome:new Ft({color:"#dfe4ea",roughness:.22,metalness:1}),white:new Ft({color:"#f6f5f1",roughness:.45,metalness:.05}),grey:new Ft({color:"#a4abb5",roughness:.55,metalness:.35}),red:new Ft({color:"#e07a74",roughness:.5,metalness:.1}),seat:new Ft({color:"#7c8591",roughness:.9}),dash:new Ft({color:"#3a3e46",roughness:.8}),skin:new Ft({color:"#e9b88f",roughness:.8}),shirt:new Ft({color:"#6f95c9",roughness:.9}),head:new Ft({color:"#fffaf0",emissive:"#fff2b0",emissiveIntensity:.4,roughness:.15,metalness:.2}),lens:new Ft({color:"#d9e4ee",roughness:.05,metalness:.9}),tail:new Ft({color:"#7a0d0d",emissive:"#ff1a1a",emissiveIntensity:.5,roughness:.3}),amber:new Ft({color:"#ffb300",emissive:"#ff9100",emissiveIntensity:.6,roughness:.3})},Iu={};function Pp(i,t,e,n=512,s=128,r=!1){let a=i+t+e+r;if(Iu[a])return Iu[a];let o=document.createElement("canvas");o.width=n,o.height=s;let l=o.getContext("2d");if(t&&(l.fillStyle=t,l.fillRect(0,0,n,s)),l.fillStyle=e,l.textAlign="center",l.textBaseline="middle",l.font="700 "+Math.floor(s*.62)+"px Nunito, Arial, sans-serif",r){l.fillText(i,n/2+s*.3,s/2+4),l.fillStyle="#d32f2f";let u=s*.62,h=n/2-l.measureText(i).width/2-s*.1,d=s/2;l.fillRect(h-u*.12,d-u/2,u*.24,u),l.fillRect(h-u/2,d-u*.12,u,u*.24)}else l.fillText(i,n/2,s/2+4);let c=new Cn(o);return c.colorSpace=Be,c.anisotropy=4,Iu[a]=c,c}function ds(i,t,e,n,s,r,a,o={}){let l=new Xn({map:Pp(t,o.bg||null,o.fg||"#222",512,128,o.cross),transparent:!o.bg,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(let c of[1,-1]){let u=new Ct(new Fn(e,n),l);u.position.set(c*s,r,a),u.rotation.y=c*Math.PI/2,i.add(u)}}var Uc={std:{name:"Standar",icon:"\u{1F6DE}",scale:1,tireW:.24,rimR:.62,spokes:5,knobs:0},offroad:{name:"Offroad",icon:"\u26F0\uFE0F",scale:1.28,tireW:.3,rimR:.5,spokes:6,knobs:18},sport:{name:"Sport",icon:"\u{1F3CE}\uFE0F",scale:.96,tireW:.28,rimR:.74,spokes:10,knobs:0},monster:{name:"Raksasa",icon:"\u{1F69C}",scale:1.9,tireW:.42,rimR:.46,spokes:8,knobs:22}},N1={chrome:{name:"Krom",color:"#e3e8ef",metal:1,rough:.15},hitam:{name:"Hitam",color:"#232427",metal:.5,rough:.4},emas:{name:"Emas",color:"#e0b030",metal:1,rough:.25},merah:{name:"Merah",color:"#d32f2f",metal:.6,rough:.3},putih:{name:"Putih",color:"#f4f6f8",metal:.2,rough:.4},biru:{name:"Biru",color:"#1e88e5",metal:.7,rough:.25}},Lu={};function U1(i,t,e){let n=[i.toFixed(2),t.toFixed(2),e.toFixed(2)].join("_");if(Lu[n])return Lu[n];let s=t/2,r=Math.min(i*.14,t*.45),a=[];a.push(new rt(e*.98,-s*.78)),a.push(new rt(i-r*1.6,-s*.98));for(let l=0;l<=5;l++){let c=-Math.PI/2+l/5*(Math.PI/2);a.push(new rt(i-r+Math.cos(c)*r,-s+r*.3+(Math.sin(c)+1)*r*.7-r*0))}a.push(new rt(i,-s*.5)),a.push(new rt(i,s*.5));for(let l=0;l<=5;l++){let c=l/5*(Math.PI/2);a.push(new rt(i-r+Math.cos(c)*r,s-r*.3-(1-Math.sin(c))*r*.7))}a.push(new rt(i-r*1.6,s*.98)),a.push(new rt(e*.98,s*.78));let o=new Dr(a,28);return o.rotateZ(Math.PI/2),Lu[n]=o,o.userData={shared:!0},o}function Ip(i,t,e,n=!1){let s=Uc[t],r=N1[e],a=new kt,o=s.tireW*Math.min(1.6,.8+i*.5),l=i*s.rimR,c=new Ct(U1(i,o,l*.92),C.rubber);if(c.castShadow=!0,c.geometry.userData.shared=!0,a.add(c),s.knobs)for(let f=0;f<s.knobs;f++){let g=f/s.knobs*Math.PI*2,_=new Ct(W(o*.98,i*.11,i*.2,.03),C.rubber);_.position.set(0,Math.sin(g)*i*.985,Math.cos(g)*i*.985),_.rotation.x=-g,a.add(_)}if(n)return a;let u=new Ft({color:r.color,metalness:r.metal*.85,roughness:Math.max(.25,r.rough)}),h=new Ft({color:"#e07a74",roughness:.5}),d=new Ft({color:r.color,metalness:r.metal*.85,roughness:Math.max(.3,r.rough)});for(let f of[1,-1]){let g=f*(o/2-.012),_=new Ct(new At(l*.97,l*.8,.05,24).rotateZ(Math.PI/2*f),C.dark);_.position.x=g-f*.01,a.add(_);let p=new Ct(new We(l*.97,i*.035,8,28).rotateY(Math.PI/2),u);p.position.x=g+f*.012,a.add(p);let m=new Ct(new At(l*.66,l*.66,.025,20).rotateZ(Math.PI/2),C.grey);m.position.x=g-f*.025,a.add(m);let x=new Ct(W(.07,l*.28,l*.4,.02),h);x.position.set(g-f*.04,l*.18,l*.48),a.add(x);for(let A=0;A<s.spokes;A++){let w=A/s.spokes*Math.PI*2,y=l*(s.spokes>8?.09:.15),E=new Ct(W(.04,l*.78,y,.015),d);E.position.set(g+f*.018,Math.sin(w)*l*.47,Math.cos(w)*l*.47),E.rotation.x=Math.PI/2-w,a.add(E)}let v=new Ct(new At(l*.2,l*.24,.07,14).rotateZ(Math.PI/2),u);v.position.x=g+f*.035,a.add(v);let M=new Ct(new At(l*.09,l*.09,.08,8).rotateZ(Math.PI/2),C.dark);M.position.x=g+f*.05,a.add(M)}return a}var Du={};function F1(i){if(Du[i])return Du[i];let t=document.createElement("canvas");t.width=256,t.height=64;let e=t.getContext("2d");e.fillStyle="#f7f5ee",e.fillRect(0,0,256,64),e.strokeStyle="#222",e.lineWidth=5,e.strokeRect(3,3,250,58),e.fillStyle="#222",e.font="700 40px Nunito, Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,128,34);let n=new Cn(t);return n.colorSpace=Be,Du[i]=new Ft({map:n,roughness:.45})}function tn(i,t,e,n,s,r="AD 1 CUN"){let a=new Ct(new Fn(.46,.115),F1(r));a.position.set(t,e,n),s&&(a.rotation.y=Math.PI),i.add(a)}function Ap(i,t,e,n,s,r){let a=e[0]-t[0],o=e[1]-t[1],l=Math.hypot(a,o),c=T(i,at(s,s,l+s*.6),r,n,(t[1]+e[1])/2,(t[0]+e[0])/2);return c.rotation.x=-Math.atan2(o,a),c}function qs(i,t,e,n,s){for(let r of[-1,1])T(i,at(.014,s-n,.016),C.trim,r*(t/2+.004),(n+s)/2,e,{noShadow:!0})}function Ys(i,t,e,n){for(let s of[-1,1])T(i,W(.04,.035,.16,.012),C.chrome,s*(t/2+.012),e,n,{noShadow:!0})}function ai(i,t,e,n,s=.4,r=.17,a=!1){let o=r*.5;T(i,a?new At(o*1.25,o*1.25,.06,18).rotateX(Math.PI/2):W(s+.05,r+.05,.06,.03),C.trim,t,e,n-.01,{noShadow:!0}),T(i,a?new At(o,o,.07,18).rotateX(Math.PI/2):W(s,r,.07,.04),C.head,t,e,n+.01,{noShadow:!0}),T(i,new At(o*.42,o*.42,.04,10).rotateX(Math.PI/2),C.chrome,t+(a?0:s*.18),e,n+.05,{noShadow:!0}),a||T(i,at(s*.9,.022,.03),C.amber,t,e-r*.38,n+.04,{noShadow:!0})}function xi(i,t,e,n,s=.34,r=.14,a=!0){let o=a?-1:1;T(i,W(s+.04,r+.04,.05,.03),C.trim,t,e,n,{noShadow:!0}),T(i,W(s,r,.06,.03),C.tail,t,e,n+o*.012,{noShadow:!0}),T(i,at(s*.22,r*.55,.04),C.head,t-Math.sign(t||1)*s*.28,e,n+o*.03,{noShadow:!0})}function fs(i,t,e,n,s){for(let r of[-1,1])T(i,W(.17,.15,.09,.05),s,r*(t/2+.14),e,n),T(i,at(.1,.035,.035),C.trim,r*(t/2+.05),e-.04,n),T(i,at(.012,.12,.075),C.lens,r*(t/2+.14),e,n-.012*4*0,{noShadow:!0})}function Bn(i,t,e,n,s=C.seat,r=.42,a=1){let o=new kt;o.position.set(t,e,n),o.scale.setScalar(a),i.add(o),t=0,e=0,n=0,T(o,W(r,.12,.46,.05),s,t,e,n,{noShadow:!0}),T(o,W(r,.52,.1,.05),s,t,e+.3,n-.21,{noShadow:!0,rx:-.12}),T(o,W(r*.55,.16,.07,.03),s,t,e+.66,n-.25,{noShadow:!0,rx:-.12})}function Hi(i,t,e,n,s,r=1){let a=new kt;a.position.set(t,e,n),a.scale.setScalar(r),i.add(a),t=0,e=0,n=0,T(a,W(.34,.42,.2,.08),C.shirt,t,e+.4,n-.12,{noShadow:!0}),T(a,new En(.115,14,10),C.skin,t,e+.77,n-.1,{noShadow:!0});for(let o of[-1,1])T(a,W(.07,.07,.38,.03),C.shirt,t+o*.2,e+.5,n+.1,{noShadow:!0,rx:.5});if(s){let o=new Ft({color:"#41507a",roughness:.8});T(a,new At(.125,.135,.07,14),o,t,e+.9,n-.1,{noShadow:!0}),T(a,W(.2,.02,.1,.01),o,t,e+.87,n+0,{noShadow:!0})}}function Rp(i,t){let e=t.W*.22,n=t.sc||1;Bn(i,e,t.y+.07,t.fz,C.seat,.42,n),Bn(i,-e,t.y+.07,t.fz,C.seat,.42,n),t.rz!==void 0&&(T(i,W(t.W*.72,.12,.46,.05),C.seat,0,t.y+.07,t.rz,{noShadow:!0}),T(i,W(t.W*.72,.55*n,.1,.05),C.seat,0,t.y+.07+.3*n,t.rz-.2,{noShadow:!0,rx:-.12})),T(i,W(t.W-.28,.16,.42,.05),C.dash,0,t.dy,t.dz,{noShadow:!0}),T(i,W(t.W-.45,.06,.26,.03),C.dash,0,t.dy+.1,t.dz+.05,{noShadow:!0}),T(i,new We(.15,.02,6,18),C.trim,-e,t.dy+.12,t.dz-.22,{noShadow:!0,rx:-1.1}),Hi(i,-e,t.y+.07,t.fz,t.hat,n)}var Cp=new Ft({color:"#6b8fd6",roughness:.5}),O1={sedan(i,t){let e=i.body,n=t.W,s=t.L/4.4,r=a=>a*s;T(e,ki([[r(-2.2),.3],[r(2.2),.3],[r(2.2),.76],[r(1.6),.95],[r(.98),1],[r(-1.7),1],[r(-2.2),.9]],n,.14),i.paint);for(let a of[-1,1])T(e,W(.04,.03,1.25*s,.01),i.paint,a*n*.26,.985,r(1.45),{rx:.1});T(e,ki([[r(-1.3),1],[r(-.85),1.5],[r(.35),1.5],[r(.98),1]],n-.14,.07,.04),i.glass),T(e,W(n-.28,.08,1.3*s,.03),i.paint,0,1.5,r(-.25));for(let a of[-1,1]){let o=a*(n/2-.09);Ap(e,[r(.35),1.5],[r(.98),1],o,.07,i.paint),Ap(e,[r(-.85),1.5],[r(-1.3),1],o,.09,i.paint),T(e,at(.05,.5,.07),C.trim,o,1.25,r(-.28))}Rp(e,{W:n-.12,y:.58,sc:.8,fz:r(.12),dz:r(.7),dy:1.12,rz:r(-.9),hat:t.cop});for(let a of[.66,-.3,-1.14])qs(e,n,r(a),.4,.98);Ys(e,n,.9,r(0)),Ys(e,n,.9,r(-.85));for(let a of[-1,1])T(e,at(.016,.03,2.9*s),C.trim,a*(n/2+.004),.99,r(-.3),{noShadow:!0}),T(e,W(.05,.09,2.9*s,.02),C.trim,a*(n/2-.01),.34,0,{noShadow:!0});T(e,W(n+.03,.27,.26,.09),i.paint,0,.46,r(2.15)),T(e,W(n+.03,.27,.26,.09),i.paint,0,.5,r(-2.15)),T(e,W(n*.62,.1,.06,.03),C.trim,0,.4,r(2.15)+.12,{noShadow:!0}),T(e,W(n*.5,.17,.06,.03),C.trim,0,.7,r(2.2)+.005,{noShadow:!0}),T(e,at(n*.5,.028,.04),C.chrome,0,.7,r(2.2)+.03,{noShadow:!0});for(let a of[-1,1])ai(e,a*n*.34,.76,r(2.19),.36,.15),xi(e,a*n*.35,.86,r(-2.2),.4,.13),T(e,new At(.035,.035,.12,10).rotateX(Math.PI/2),C.chrome,a*n*.3,.34,r(-2.24));if(tn(e,0,.47,r(2.15)+.131,!1),tn(e,0,.55,r(-2.15)-.131,!0),fs(e,n,1.08,r(.78),i.paint),t.cop){let a=n/2+.006;for(let o of[-1,1])T(e,at(.02,.36,2.4*s),C.trim,o*a,.66,r(-.4),{noShadow:!0}),T(e,at(.02,.05,2.4*s),Cp,o*a,.9,r(-.4),{noShadow:!0});ds(e,"POLISI",1.45,.3,n/2+.018,.66,r(-.3),{fg:"#ffffff"}),T(e,new At(.01,.01,.55,5),C.trim,n*.3,1.78,r(-1))}i.anchor={roof:{y:1.54,z:r(-.25),w:n-.4,len:1.1*s},front:{z:r(2.3),y:.55,w:n-.2},rear:{z:r(-2),y:1.02,w:n-.3},hood:{y:1,z:r(1.4)}}},jeep(i,t){let e=i.body,n=t.W;T(e,W(n,.6,3.7,.12),i.paint,0,.8,-.1),T(e,W(n-.08,.4,1.25,.12),i.paint,0,1.17,1.35),T(e,W(n-.1,.5,1.3,.06),i.paint,0,1.2,-1);for(let r of[-1,1])T(e,W(.06,.05,.16,.02),C.trim,r*.52,1.4,1.95,{noShadow:!0});T(e,W(.5,.06,.5,.03),C.trim,0,1.4,1.1,{noShadow:!0});for(let r of[-1,1])T(e,at(.07,.56,.08),C.trim,r*(n/2-.2),1.65,.62,{rx:-.35});T(e,at(n-.3,.46,.03),i.glass,0,1.64,.66,{rx:-.35}),T(e,at(n-.16,.06,.07),C.trim,0,1.9,.52),T(e,at(n-.16,.06,.07),C.trim,0,1.4,.78);for(let r of[-1,1])T(e,new At(.035,.035,.95,8),C.dark,r*(n/2-.2),1.62,-.7),T(e,new At(.035,.035,1.3,8).rotateX(Math.PI/2),C.dark,r*(n/2-.2),2.08,-.05),T(e,new At(.03,.03,.9,8),C.dark,r*(n/2-.2),1.62,.5);T(e,new At(.035,.035,n-.4,8).rotateZ(Math.PI/2),C.dark,0,2.08,-.7),Bn(e,n*.22,1.17,.35),Bn(e,-n*.22,1.17,.35),T(e,W(n-.2,.46,.4,.05),C.seat,0,1.4,-.75,{noShadow:!0}),T(e,W(n-.3,.16,.34,.05),C.dash,0,1.48,.95,{noShadow:!0}),T(e,new We(.15,.02,6,18),C.trim,-n*.22,1.62,.7,{noShadow:!0,rx:-1}),Hi(e,-n*.22,1.17,.35,!1);for(let r of[-1,1])for(let a of[1.1,-1.15])T(e,W(.42,.1,1,.05),C.trim,r*(n/2-0),.92,a);T(e,W(n+.04,.17,.2,.06),C.trim,0,.55,2),T(e,W(n+.04,.17,.2,.06),C.trim,0,.55,-1.98);for(let r of[-1,1])ai(e,r*(n/2-.35),1.2,2,.34,.34,!0),xi(e,r*(n/2-.14),1.05,-1.96,.12,.3),T(e,new At(.04,.04,.1,8).rotateX(Math.PI/2),C.amber,r*(n/2-.12),1.33,2,{noShadow:!0});T(e,W(n*.6,.38,.06,.03),C.trim,0,1.15,2);for(let r=-3;r<=3;r++)T(e,W(.04,.3,.04,.015),C.chrome,r*.115,1.15,2.03,{noShadow:!0});T(e,new At(.03,.03,.05,8).rotateX(Math.PI/2),C.chrome,0,.62,2.12),tn(e,0,.6,2.101,!1),tn(e,.3,.75,-1.98,!0),fs(e,n,1.45,.7,C.trim);let s=Ip(.4,"offroad","hitam",!0);s.rotation.y=Math.PI/2,s.position.set(0,1.25,-2.12),s.traverse(r=>r.castShadow=!0),e.add(s),T(e,new At(.2,.2,.05,14).rotateX(Math.PI/2),C.dark,0,1.25,-2.28),i.anchor={roof:{y:2.1,z:-.2,w:n-.5,len:1.1},front:{z:2.05,y:.55,w:n},rear:{z:-2,y:1.5,w:n-.3},hood:{y:1.4,z:1.35}}},bus(i,t){let e=i.body,n=t.W,s=t.L;T(e,W(n,1.5,s,.16),i.paint,0,1.2,0),T(e,W(n-.02,1.12,s-.14,.12),i.glass,0,2.38,0),T(e,W(n-.08,.22,s-.04,.1),i.paint,0,3.08,0);let r=9;for(let h=0;h<=r;h++){let d=-s/2+.55+(s-1.1)*(h/r);for(let f of[-1,1])T(e,at(.05,1.12,.12),i.paint,f*(n/2-.02),2.38,d)}for(let h of[-1,0,1])T(e,at(.06,1,.06),C.trim,h*(n/2-.15)*(h===0?0:1),2.38,s/2+0);T(e,at(n-.2,.05,.06),C.trim,0,1.86,s/2+0);for(let h of[-1,1])T(e,at(.016,.06,s-.3),C.trim,h*(n/2+.006),1.78,0,{noShadow:!0}),T(e,at(.02,.22,s-.3),C.trim,h*(n/2+.006),.56,0,{noShadow:!0});for(let h=0;h<6;h++)for(let d of[-1,1]){if(d===1&&h===5)continue;let f=-s/2+1.1+h*1.12;T(e,W(.5,.1,.48,.04),C.seat,d*(n/2-.45),1.6,f,{noShadow:!0}),T(e,W(.5,.48,.09,.04),C.seat,d*(n/2-.45),1.9,f-.22,{noShadow:!0})}for(let h=0;h<5;h++)T(e,new At(.02,.02,1.5,6),C.amber,0,2.3,-s/2+1.7+h*1.7,{noShadow:!0});T(e,W(.46,.12,.5,.04),C.seat,-.6,1.6,s/2-1.1,{noShadow:!0}),T(e,W(.46,.5,.1,.04),C.seat,-.6,1.92,s/2-1.32,{noShadow:!0}),T(e,W(n-.4,.5,.5,.06),C.dash,0,1.78,s/2-.35,{noShadow:!0}),T(e,new We(.2,.025,6,18),C.trim,-.6,2.05,s/2-.8,{noShadow:!0,rx:-1}),Hi(e,-.6,1.6,s/2-1.1,!1),T(e,W(n+.04,.26,.3,.08),C.trim,0,.62,s/2+0),T(e,W(n+.04,.26,.3,.08),C.trim,0,.62,-s/2-0);for(let h of[-1,1])ai(e,h*(n/2-.35),.98,s/2+.02,.4,.2),xi(e,h*(n/2-.3),1,-s/2-.02,.36,.3),T(e,W(.1,.26,.04,.02),C.amber,h*(n/2-.08),1.18,s/2+.02,{noShadow:!0});tn(e,0,.95,s/2+.035,!1,"AD 7 KOTA"),tn(e,0,.95,-s/2-.035,!0,"AD 7 KOTA");let a=new Xn({map:Pp("KOTA 01","#101418","#ffb300",512,128),toneMapped:!1}),o=new Ct(new Fn(n*.5,.26),a);o.position.set(0,3,s/2-.02),e.add(o);for(let h=0;h<6;h++)T(e,at(n*.5,.03,.03),C.trim,0,1.5+h*.1,-s/2-.01,{noShadow:!0});let l=3.19,c=3.34;if(t.deck){T(e,W(n-.02,1.12,s-.14,.12),i.glass,0,3.78,0);for(let h=0;h<=r;h++){let d=-s/2+.55+(s-1.1)*(h/r);for(let f of[-1,1])T(e,at(.05,1.12,.12),i.paint,f*(n/2-.02),3.78,d)}T(e,W(n-.08,.22,s-.04,.1),i.paint,0,4.48,0);for(let h=0;h<7;h++)for(let d of[-1,1])T(e,W(.5,.1,.48,.04),C.seat,d*(n/2-.45),3.3,-s/2+1+h*1.3,{noShadow:!0}),T(e,W(.5,.48,.09,.04),C.seat,d*(n/2-.45),3.6,-s/2+.78+h*1.3,{noShadow:!0});for(let h=0;h<4;h++)T(e,new At(.02,.02,1,6),C.amber,0,3.8,-s/2+1.9+h*2.2,{noShadow:!0});T(e,at(n-.2,.05,.06),C.trim,0,3.3,s/2-0),l=4.59,c=4.74}T(e,W(1.4,.3,2.4,.1),C.white,0,c,-s*.2);for(let h=0;h<3;h++)T(e,new At(.2,.2,.03,14),C.trim,0,c+.16,-s*.2-.7+h*.7,{noShadow:!0});let u=s/2-1.15;T(e,at(.03,1.92,1.3),C.trim,n/2+.01,1.6,u),T(e,at(.05,.05,1.3),i.paint,n/2+.02,2.58,u,{noShadow:!0}),i.parts.doors=[];for(let h of[-1,1]){let d=new kt;d.position.set(n/2+.03,0,u+h*.63),e.add(d),T(d,at(.03,1.7,.56),i.glass,0,1.68,-h*.3,{noShadow:!0}),T(d,at(.045,1.76,.04),i.paint,0,1.68,-h*.03),T(d,at(.045,1.76,.04),i.paint,0,1.68,-h*.59),T(d,at(.045,.05,.6),i.paint,0,2.55,-h*.3),T(d,at(.045,.05,.6),i.paint,0,.82,-h*.3),d.userData.s=h,i.parts.doors.push(d)}ds(e,"BUS KOTA",3,.58,n/2+.014,.98,-1.2,{fg:"#ffffff"}),fs(e,n,2.05,s/2-.2,C.trim),i.anchor={roof:{y:l,z:s*.1,w:n-.6,len:3},front:{z:s/2+.15,y:.6,w:n},rear:{z:-s/2,y:t.deck?4.3:2.9,w:n-.3},hood:{y:2.2,z:s/2},wellFront:u-.7}},truck(i,t){let e=i.body,n=t.W,s=t.kind||(t.fire?"fire":"dump"),r=s==="fire",a=r?3:2.8;T(e,W(n-.5,.28,t.L-.3,.05),C.trim,0,.62,-.1),T(e,W(n,1.75,2.3,.2),i.paint,0,1.7,a),T(e,at(n-.18,.74,.05),i.glass,0,2.17,a+1.15,{rx:.08});for(let o of[-1,1])T(e,at(.05,.62,1.1),i.glass,o*(n/2+.004),2.15,a+.2);T(e,W(n*.8,.12,1.5,.05),i.paint,0,2.62,a+.3),T(e,W(n+.04,.32,.3,.09),i.paint,0,.62,a+1.18),T(e,W(n-.5,.5,.06,.04),C.trim,0,1.12,a+1.17);for(let o=0;o<4;o++)T(e,at(n-.6,.03,.04),C.chrome,0,.95+o*.12,a+1.21,{noShadow:!0});for(let o of[-1,1])ai(e,o*(n/2-.25),1.2,a+1.17,.34,.22),xi(e,o*(n/2-.3),1,-t.L/2+.05,.3,.24),T(e,W(.3,.06,.7,.03),C.grey,o*(n/2+.05),.95,a+.3),T(e,new At(.26,.26,1.1,14).rotateX(Math.PI/2),C.grey,o*(n/2-.3),.78,a-2.2);for(let o of[-1,1])qs(e,n,a-.4,1,2.5);if(Ys(e,n,1.7,a-.1),tn(e,0,.62,a+1.335,!1,"AD 9 CUN"),tn(e,0,.7,-t.L/2-.16,!0,"AD 9 CUN"),fs(e,n+.1,2.05,a+1,C.trim),T(e,new At(.07,.07,1.9,10),C.chrome,n/2-.2,2.2,a-1.4),r){T(e,W(n-.06,1.95,4.5,.12),i.paint,0,1.78,-1.55),T(e,W(n+.03,.18,6.6,.04),C.white,0,1.25,-.2,{noShadow:!0});for(let m of[-1,1])for(let x=0;x<3;x++){T(e,W(.03,1,1.1,.02),C.grey,m*(n/2-.01),1.95,-.3-x*1.35,{noShadow:!0});for(let v=0;v<6;v++)T(e,at(.025,.02,1.1),C.trim,m*(n/2-.005),1.55+v*.16,-.3-x*1.35,{noShadow:!0});T(e,W(.04,.06,.2,.02),C.chrome,m*(n/2+.01),1.45,-0-x*1.35,{noShadow:!0})}let o=new kt;o.position.set(0,2.76,-3),e.add(o),T(o,new At(.58,.64,.24,20),C.dark,0,.12,0),T(o,W(1.1,.2,.46,.04),C.chrome,0,.34,0);let l=new kt;l.position.set(0,.5,0),o.add(l);for(let m of[-1,1])T(o,new At(.05,.05,.12,8).rotateZ(Math.PI/2),C.chrome,m*.5,.5,0);let c=(m,x,v)=>{let M=new kt;M.position.y=v,l.add(M);for(let A of[-1,1])T(M,at(.07,.09,m),C.chrome,A*x,0,m/2);for(let A=.16;A<m-.05;A+=.34)T(M,at(x*2,.035,.04),C.grey,0,0,A,{noShadow:!0});return M},u=c(4.2,.42,0),h=c(4,.31,.1),d=c(3.8,.2,.2),f=new kt;f.position.set(0,.1,3.8),f.rotation.x=.42,d.add(f),T(f,W(.34,.1,.2,.03),C.chrome,0,-.02,.02),T(f,new At(.05,.065,.42,10).rotateX(Math.PI/2),C.chrome,0,.04,.2,{noShadow:!0});let g=new De;g.position.set(0,.04,.43),f.add(g),i.parts.tt=o,i.parts.lad=l,i.parts.s2=h,i.parts.s3=d,i.parts.tipMuz=g,T(e,new At(.11,.13,.22,12),C.chrome,0,.9,a+1.4);let _=new kt;_.position.set(0,1.03,a+1.4),_.rotation.x=-.32,e.add(_),T(_,new At(.05,.07,.4,10).rotateX(Math.PI/2),C.chrome,0,0,.18,{noShadow:!0});let p=new De;p.position.set(0,0,.4),_.add(p),i.parts.bMuz=p,T(e,new At(.4,.4,.6,14).rotateZ(Math.PI/2),C.dark,0,2.95,-4),ds(e,"DAMKAR",2.6,.55,n/2+.014,2.35,a-5,{fg:"#ffffff"});for(let m of[-1,1])T(e,new At(.12,.12,1.3,10).rotateX(Math.PI/2),C.chrome,m*(n/2-.1),.95,-3.6);T(e,W(n-.3,.12,.35,.04),C.chrome,0,.75,a+1.4)}else if(s==="dump"){for(let m of[-1,1])T(e,at(.12,.34,4.9),C.dark,m*.72,.96,-1.6);let o=new kt;o.position.set(0,1.13,-4.05),e.add(o);let l=n-.1,c=5.2,u=1.15;T(o,W(l,.14,c,.04),i.cargo,0,.07,c/2);for(let m of[-1,1])T(o,W(.1,u,c,.03),i.cargo,m*(l/2-.05),.07+u/2,c/2);T(o,W(l,u+.5,.1,.03),i.cargo,0,.07+(u+.5)/2,c-.05);for(let m=0;m<6;m++)for(let x of[-1,1])T(o,W(.06,u+.02,.1,.02),C.grey,x*(l/2+.01),.07+u/2,.45+m*.86,{noShadow:!0});for(let m of[-1,1])T(o,at(.12,.06,c),C.grey,m*(l/2-.05),.07+u+.02,c/2,{noShadow:!0});let h=new kt;h.position.set(0,.07+u,.05),o.add(h),T(h,W(l-.14,u-.02,.08,.03),i.cargo,0,-u/2,0);for(let m=0;m<3;m++)T(h,W(.06,u-.1,.1,.02),C.grey,-.8+m*.8,-u/2,0,{noShadow:!0});T(h,new At(.035,.035,l-.1,8).rotateZ(Math.PI/2),C.chrome,0,0,0,{noShadow:!0});let d=new Ft({color:"#b39266",roughness:1}),f=T(o,new En(1,18,10),d,0,.12,c/2-.1,{noShadow:!1});f.scale.set(l/2-.12,.85,c/2-.28),f.userData.base=f.scale.clone();let g=new kt;e.add(g);let _=T(g,new At(.085,.085,1,10).rotateX(Math.PI/2),C.dark,0,0,.5,{noShadow:!0}),p=T(g,new At(.05,.05,1,10).rotateX(Math.PI/2),C.chrome,0,0,.5,{noShadow:!0});i.parts.bed=o,i.parts.gate=h,i.parts.load=f,i.parts.hyd=g,i.parts.hOut=_,i.parts.hIn=p,i.parts.hydA=new D(0,0,2),i.parts.hydB=new D(0,.75,-.9),i.parts.hinge=o.position.clone()}else if(s==="mixer"){for(let x of[-1,1])T(e,at(.12,.3,4.6),C.dark,x*.7,.95,-1.55);T(e,W(n-.7,.16,4.5,.05),C.trim,0,1.12,-1.6);let o=0,l=2.4,c=-1.5,u=new kt;u.position.set(o,l,c),u.rotation.x=-.2,e.add(u);let h=new kt;u.add(h);let d=[[.52,-2.4],[.78,-2.1],[1,-1.4],[1.12,-.2],[1.1,.7],[.92,1.6],[.5,2.2],[.22,2.42],[0,2.45]],f=new Dr(d.map(x=>new rt(x[0],x[1])),36);f.rotateX(Math.PI/2);let g=new Bs({color:"#f1efe6",roughness:.45,metalness:.15,clearcoat:.4});T(h,f,g,0,0,0);let _=x=>{for(let v=0;v<d.length-1;v++){let M=d[v],A=d[v+1];if(x>=M[1]&&x<=A[1])return M[0]+(A[0]-M[0])*(x-M[1])/(A[1]-M[1])}return .5};for(let x=0;x<2;x++){let v=[];for(let A=0;A<=80;A++){let w=A/80,y=-2+w*4,E=w*Math.PI*5+x*Math.PI,B=_(y)+.025;v.push(new D(Math.cos(E)*B,y,Math.sin(E)*B))}let M=new Wa(new Pr(v),160,.06,6);M.rotateX(Math.PI/2),T(h,M,i.paint,0,0,0,{noShadow:!0})}T(h,new We(1.1,.07,6,30),C.grey,0,0,-.2+0,{noShadow:!0}),T(h,new We(.62,.045,6,22),C.grey,0,0,-2.3,{noShadow:!0}),T(u,new At(.12,.12,.3,10).rotateX(Math.PI/2),C.dark,0,0,2.55),T(e,W(n-1,1.1,.4,.06),C.dark,0,1.75,.45),T(e,W(1.5,.7,.5,.06),C.dark,0,1.55,-3.35),T(e,W(1,.5,.5,.06),C.grey,0,2.15,-3.95);let p=new kt;p.position.set(0,1.9,-4.1),e.add(p),T(p,at(.7,.06,2.4),C.chrome,0,0,-1.2);for(let x of[-1,1])T(p,at(.06,.26,2.4),C.chrome,x*.37,.12,-1.2);let m=new De;m.position.set(0,0,-2.4),p.add(m),T(e,new At(.05,.05,.8,8),C.dark,.9,1.5,-4.1,{noShadow:!0}),i.parts.spin=h,i.parts.chute=p,i.parts.chuteTip=m}else if(s==="garbage"){for(let h of[-1,1])T(e,at(.12,.3,4.6),C.dark,h*.72,.95,-1.5);T(e,W(n-.1,2.1,4.7,.18),i.cargo,0,2.2,-1.45);for(let h=0;h<5;h++)T(e,at(n-.06,.03,.03),C.grey,0,1.4+h*.4,-3.8,{noShadow:!0});T(e,W(n-.3,.9,1.15,.12),i.paint,0,1.55,-4.1),T(e,W(n-.5,.1,.9,.03),C.dark,0,1.97,-4.1);let o=new kt;o.position.set(0,2,-3.55),e.add(o),T(o,W(n-.5,.06,.8,.02),C.grey,0,.03,-.4);let l=new kt;l.position.set(0,1.35,-4.75),e.add(l);for(let h of[-1,1])T(l,at(.1,.1,1.2),C.chrome,h*.55,0,-.6);T(l,at(1.2,.1,.1),C.chrome,0,0,-1.2);let c=new kt;c.position.set(0,0,-1.25),l.add(c);let u=new Ft({color:"#58a86e",roughness:.6});T(c,W(.7,.95,.6,.06),u,0,-.5,-.32),T(c,W(.76,.08,.66,.03),u,0,-.02,-.32);for(let h of[-1,1])T(c,new At(.1,.1,.06,10).rotateZ(Math.PI/2),C.dark,h*.38,-.9,-.1);T(e,W(n-.2,.1,.1,.03),C.amber,0,3.35,0,{noShadow:!0}),ds(e,"KEBERSIHAN",2,.4,n/2-.045,2.35,-1.5,{fg:"#2e7d4f"}),i.parts.glift=l,i.parts.gbin=c,i.parts.hlid=o}else if(s==="tow"){for(let h of[-1,1])T(e,at(.12,.3,4.4),C.dark,h*.72,.92,-1.4);T(e,W(n-.1,.16,4.4,.04),i.cargo,0,1.1,-1.4);for(let h of[-1,1])T(e,W(.06,.22,4.4,.02),C.grey,h*(n/2-.08),1.28,-1.4,{noShadow:!0});T(e,W(n-.1,.6,.08,.03),i.paint,0,1.45,.78);for(let h=0;h<6;h++)T(e,at(n-.5,.012,.16),C.rubber,0,1.19,-3.4+h*.7,{noShadow:!0});T(e,W(1.1,.7,.9,.08),C.dark,0,1.55,-.2);let o=new kt;o.position.set(0,1.9,-.2),e.add(o),T(o,at(.34,.34,3.6),C.chrome,0,0,-1.8),T(o,at(.26,.26,2.6),C.amber,0,0,-1.4,{noShadow:!0}),T(o,new At(.22,.22,.4,14).rotateZ(Math.PI/2),C.dark,0,0,-3.6),T(o,new At(.17,.17,.5,14).rotateZ(Math.PI/2),C.dark,0,0,0);let l=new kt;l.position.set(0,0,-3.62),o.add(l);let c=T(l,new At(.03,.03,1,6),C.dark,0,-.5,0,{noShadow:!0}),u=new kt;l.add(u),T(u,W(.2,.22,.2,.05),C.amber,0,0,0),T(u,new We(.11,.035,6,14,Math.PI*1.4).rotateZ(Math.PI*.8),C.chrome,0,-.2,0),i.parts.boom=o,i.parts.cab=l,i.parts.cable=c,i.parts.hook=u}for(let o of[-1,1])T(e,W(.04,.36,.42,.02),C.trim,o*(n/2-.2),.55,-t.L/2+1.4);T(e,W(n,.2,.3,.06),C.trim,0,.5,-t.L/2),i.anchor=r?{roof:{y:2.68,z:a+.3,w:n-.7,len:1.2},front:{z:a+1.4,y:.7,w:n},rear:{z:-t.L/2+.5,y:2.8,w:n-.3},hood:{y:2,z:a}}:{roof:{y:2.68,z:a+.3,w:n-.7,len:1.2},front:{z:a+1.4,y:.7,w:n},rear:{z:-t.L/2+.3,y:2.55,w:n-.3},hood:{y:2,z:a}}},tractor(i,t){let e=i.body,n=t.W;T(e,W(.95,.85,2.1,.14),i.paint,0,1.38,1.25),T(e,W(.85,.12,1.9,.05),C.dark,0,1.86,1.25),T(e,W(.8,.8,2.6,.1),C.dark,0,1,0),T(e,W(1.3,.7,1.2,.1),C.grey,0,1.18,-.7),T(e,W(.9,.5,.5,.1),C.dark,0,.95,2.35);for(let l=0;l<5;l++)T(e,at(.7,.035,.04),C.chrome,0,1.15+l*.13,2.31,{noShadow:!0});for(let l of[-1,1])ai(e,l*.34,1.62,2.31,.26,.2,!0);T(e,new At(.06,.06,1.4,8),C.chrome,.32,2.55,1.9),T(e,new At(.1,.07,.1,8),C.dark,.32,3.28,1.9);let s=-.65;for(let l of[-.55,.55])for(let c of[-.55,.55])T(e,at(.07,1.6,.07),C.dark,l,2.3,s+c);T(e,W(1.35,.1,1.6,.04),i.paint,0,3.12,s);for(let l of[-1,1])T(e,at(.03,1.2,1),i.glass,l*.56,2.35,s,{noShadow:!0});T(e,at(1.05,1.2,.03),i.glass,0,2.35,s+.58,{noShadow:!0}),T(e,at(1.05,1.2,.03),i.glass,0,2.35,s-.58,{noShadow:!0}),Bn(e,0,1.65,s-.1,C.seat,.5),T(e,new We(.17,.022,6,16),C.trim,0,2.1,s+.32,{noShadow:!0,rx:-1}),Hi(e,0,1.65,s-.1,!0,.95);for(let l of[-1,1])T(e,W(.18,.1,.1,.03),C.amber,l*.6,3.1,s-.82,{noShadow:!0});T(e,W(.2,.14,.04,.02),C.tail,.45,2.05,s-.85,{noShadow:!0}),T(e,W(.2,.14,.04,.02),C.tail,-.45,2.05,s-.85,{noShadow:!0}),T(e,at(.1,.1,.7),C.dark,0,.9,-1.55),tn(e,0,1,-1.62,!0,"AD 45 TR"),i.parts.arms=new kt;let r=i.parts.arms;r.position.set(0,1.55,.35),e.add(r);for(let l of[-1,1])T(r,at(.09,.16,2.9),C.chrome,l*.53,0,1.45),T(e,W(.1,.5,.26,.03),C.chrome,l*.53,1.35,.35);T(r,at(1.1,.1,.1),C.chrome,0,-.02,1.3);let a=new kt;a.position.set(0,0,2.9),r.add(a);let o=1.8;T(a,W(o,.07,.95,.03),C.grey,0,-.28,.45),T(a,W(o,.62,.07,.03),C.grey,0,.03,-0),T(a,W(o,.18,.07,.02),C.grey,0,-.1,.9,{rx:.5});for(let l of[-1,1])T(a,W(.06,.5,.95,.02),C.grey,l*(o/2-.03),-.04,.45);for(let l=0;l<6;l++)T(a,at(.13,.05,.16),C.chrome,-.75+l*.3,-.31,.99,{noShadow:!0});i.parts.bk=a,i.anchor={roof:{y:3.17,z:s,w:1,len:1.2},front:{z:2.55,y:1,w:1},rear:{z:-1.7,y:2.2,w:1},hood:{y:1.9,z:1.25}}},excavator(i,t){let e=i.body,n=t.W;T(e,W(n-.5,.5,5.4,.1),C.dark,0,1,0),T(e,W(n-.1,.5,.2,.05),i.paint,0,.62,3.1),T(e,W(n+.1,.42,.18,.05),C.chrome,0,.5,3.2);for(let h of[-1,1])T(e,at(.1,.1,.5),C.dark,h*.9,.6,3),ai(e,h*.9,1.05,3,.3,.2),xi(e,h*.95,1,-2.78,.3,.2);tn(e,0,.85,-2.82,!0,"AD 77 EX");let s=new kt;s.position.set(0,1.25,-.1),e.add(s),T(s,new At(1,1.1,.22,24),C.grey,0,.11,0),T(s,W(2.35,.26,3.3,.08),i.paint,0,.35,-.4),T(s,W(2,1,1,.12),C.dark,0,.98,-1.55),T(s,W(1.5,.75,1.5,.1),i.paint,-.2,.85,-.45);for(let h=0;h<5;h++)T(s,at(1.2,.03,.05),C.trim,-.2,1+h*0,-1+h*0-0,{noShadow:!0});let r=.7,a=.7;for(let h of[-.5,.5])for(let d of[-.55,.55])T(s,at(.06,1.35,.06),C.dark,r+h*.9,1.25,a+d);T(s,W(1.15,.09,1.35,.04),i.paint,r,1.95,a),T(s,at(1,1.1,.03),i.glass,r,1.4,a+.57,{noShadow:!0,rx:.1}),T(s,at(.03,1,.95),i.glass,r+.5,1.4,a,{noShadow:!0}),T(s,at(.03,1,.95),i.glass,r-.5,1.4,a,{noShadow:!0}),T(s,at(1,1,.03),i.glass,r,1.4,a-.57,{noShadow:!0}),Bn(s,r,.78,a-.15,C.seat,.5),Hi(s,r,.78,a-.15,!0,.95),T(s,new We(.16,.02,6,16),C.trim,r,1.25,a+.3,{noShadow:!0,rx:-1}),T(s,W(.25,.1,.1,.03),C.amber,r,2.05,a-.4,{noShadow:!0}),T(s,new At(.05,.05,.9,8),C.chrome,-.8,1.55,-.25);let o=new kt;o.position.set(-.55,.75,1.15),s.add(o),T(o,W(.42,.5,3.3,.08),i.paint,0,0,1.65),T(o,new At(.2,.2,.55,14).rotateZ(Math.PI/2),C.dark,0,0,0);let l=new kt;l.position.set(0,0,3.3),o.add(l),T(l,new At(.17,.17,.5,14).rotateZ(Math.PI/2),C.dark,0,0,0),T(l,W(.3,.38,2.1,.07),i.paint,0,0,1.05);let c=new kt;c.position.set(0,0,2.1),l.add(c),T(c,new At(.14,.14,.4,12).rotateZ(Math.PI/2),C.dark,0,0,0);let u=1.25;T(c,new At(.7,.7,u,20,1,!0,Math.PI*.5,Math.PI*1.1).rotateZ(Math.PI/2),C.grey,0,-.15,.35);for(let h of[-1,1])T(c,new rs(.7,14,Math.PI*.5,Math.PI*1.1).rotateY(Math.PI/2),C.grey,h*u/2,-.15,.35);for(let h=0;h<6;h++)T(c,at(.12,.14,.22),C.chrome,-.52+h*.21,-.82,.74,{noShadow:!0});i.parts.exTT=s,i.parts.boomE=o,i.parts.stickE=l,i.parts.bucketE=c,i.anchor={roof:{y:2,z:.7,w:.9,len:1},front:{z:3.3,y:.7,w:n},rear:{z:-2.85,y:2,w:n-.3},hood:{y:1.4,z:.5}}},angkot(i,t){let e=i.body,n=t.W;T(e,ki([[-2.1,.36],[2.1,.36],[2.1,.98],[1.75,1.12],[1.2,1.95],[1,2.2],[-2.08,2.2],[-2.1,2]],n,.16),i.paint),T(e,W(n-.12,.08,.1,.03),C.trim,0,2.18,1),T(e,at(n-.2,.62,.04),i.glass,0,1.62,1.55,{rx:.62});for(let r of[-1,1])T(e,at(.05,.55,.62),i.glass,r*(n/2+.004),1.7,1),T(e,at(.05,.5,1.05),i.glass,r*(n/2+.004),1.7,-1.3);T(e,at(.05,.5,.9),i.glass,-(n/2+.004),1.7,.1);for(let r of[-1,1]);T(e,at(n-.3,.45,.04),i.glass,0,1.75,-2.1,{noShadow:!0});for(let r of[-1,1])T(e,at(.016,.18,4),C.amber,r*(n/2+.004),1.18,0,{noShadow:!0}),T(e,at(.016,.05,4),C.white,r*(n/2+.005),.95,0,{noShadow:!0});for(let r of[-1,1])T(e,W(.4,.12,2.2,.04),C.seat,r*(n/2-.35),.98,-1,{noShadow:!0});for(let r of[-1,1])T(e,W(.1,.5,2.2,.04),C.seat,r*(n/2-.12),1.3,-1,{noShadow:!0});Bn(e,n*.2,1,1),Bn(e,-n*.2,1,1),Hi(e,-n*.2,1,1,!1),T(e,new We(.15,.02,6,18),C.trim,-n*.2,1.4,1.42,{noShadow:!0,rx:-1}),T(e,at(.03,1.4,1),C.trim,n/2+.004,1.3,.1,{noShadow:!0});let s=new kt;s.position.set(n/2+.032,0,.1),e.add(s),T(s,W(.04,1.4,1,.03),i.paint,0,1.3,0),T(s,at(.03,.45,.8),i.glass,.018,1.65,0,{noShadow:!0}),T(s,W(.04,.04,.2,.01),C.chrome,.03,1.2,.35,{noShadow:!0}),i.parts.sdoor=s;for(let r of[1.35,.6])qs(e,n,r,.45,2.1);T(e,W(n+.03,.26,.26,.09),C.chrome,0,.5,2.08),T(e,W(n+.03,.26,.26,.09),C.chrome,0,.5,-2.08);for(let r of[-1,1])ai(e,r*n*.34,.9,2.09,.3,.16),xi(e,r*(n/2-.12),1.15,-2.09,.16,.5);T(e,W(n*.5,.18,.06,.03),C.trim,0,.78,2.1,{noShadow:!0}),tn(e,0,.55,-2.2,!0,"AD 1234 KT"),tn(e,0,.5,2.22,!1,"AD 1234 KT"),fs(e,n,1.55,1.3,C.trim),ds(e,"ANGKOT 05",1.9,.42,n/2+.014,1.2,-1.15,{fg:"#ffffff"}),T(e,W(.7,.16,.22,.05),C.white,0,2.3,.7),i.anchor={roof:{y:2.2,z:-.3,w:n-.5,len:2.2},front:{z:2.1,y:.6,w:n-.2},rear:{z:-2.1,y:2,w:n-.3},hood:{y:1.1,z:1.7}}},pickup(i,t){let e=i.body,n=t.W;T(e,W(n,.62,1.9,.14),i.paint,0,.95,1.7),T(e,ki([[-.95,.65],[1.1,.65],[1.1,1.2],[.75,1.3],[.4,1.95],[-.7,1.95],[-.95,1.8]],n-.02,.12),i.paint),T(e,ki([[.4,1.25],[.2,1.88],[-.6,1.88],[-.85,1.25]],n-.08,.05,.03),i.glass),T(e,at(n-.2,.55,.04),i.glass,0,1.62,.92,{rx:.58}),Rp(e,{W:n-.1,y:1,sc:.8,fz:.4,dz:.8,dy:1.3,rz:-.35,hat:!1});for(let a of[.05,.78])qs(e,n,a,.7,1.22);qs(e,n,-.45,.7,1.22),Ys(e,n,1.18,.55),Ys(e,n,1.18,-.2);let s=1;T(e,W(n-.1,.1,2,.03),C.dark,0,s,-1.75);for(let a of[-1,1])T(e,W(.08,.5,2,.03),i.paint,a*(n/2-.05),s+.28,-1.75);T(e,W(n-.1,.5,.08,.03),i.paint,0,s+.28,-.8);for(let a=0;a<4;a++)T(e,at(n-.3,.012,.05),C.trim,0,s+.06,-2.5+a*.5,{noShadow:!0});let r=new kt;r.position.set(0,s+.03,-2.76),e.add(r),T(r,W(n-.16,.5,.07,.03),i.paint,0,.27,-0),T(r,W(.3,.08,.04,.02),C.chrome,0,.42,-.05,{noShadow:!0}),i.parts.tgate=r,T(e,W(n+.03,.22,.24,.08),C.chrome,0,.62,2.72),T(e,W(n+.03,.22,.24,.08),C.chrome,0,.66,-2.78),T(e,W(n*.6,.38,.06,.03),C.trim,0,1,2.66);for(let a=-3;a<=3;a++)T(e,W(.04,.3,.04,.015),C.chrome,a*.12,1,2.69,{noShadow:!0});for(let a of[-1,1])ai(e,a*(n/2-.3),1,2.66,.34,.2),xi(e,a*(n/2-.12),1.2,-2.79,.12,.3);tn(e,0,.62,2.84,!1,"AD 88 PK"),tn(e,0,.7,-2.91,!0,"AD 88 PK"),fs(e,n,1.4,.78,C.trim),i.anchor={roof:{y:1.99,z:0,w:n-.5,len:1.1},front:{z:2.7,y:.65,w:n-.1},rear:{z:-2.7,y:1.5,w:n-.3},hood:{y:1.3,z:1.9}}},icecream(i,t){let e=i.body,n=t.W;T(e,ki([[-2.2,.42],[2.2,.42],[2.2,1.02],[1.7,1.15],[1.3,1.9],[1.15,2.5],[-2.18,2.5],[-2.2,2.3]],n,.18),i.paint),T(e,at(n-.2,.7,.04),i.glass,0,1.72,1.55,{rx:.5});for(let o of[-1,1])T(e,at(.05,.6,.75),i.glass,o*(n/2+.004),1.8,.95);Bn(e,n*.2,1.05,1),Bn(e,-n*.2,1.05,1),Hi(e,-n*.2,1.05,1,!1),T(e,new We(.15,.02,6,18),C.trim,-n*.2,1.45,1.4,{noShadow:!0,rx:-1}),T(e,at(.03,.85,1.7),C.trim,n/2+.004,1.6,-.55,{noShadow:!0}),T(e,W(.4,.07,1.9,.03),C.chrome,n/2+.12,1.14,-.55);let s=new kt;s.position.set(n/2+.03,2.05,-.55),e.add(s);let r=new Ft({roughness:.8,map:(()=>{let o=document.createElement("canvas");o.width=64,o.height=64;let l=o.getContext("2d");for(let u=0;u<8;u++)l.fillStyle=u%2?"#ffffff":"#f27e9c",l.fillRect(u*8,0,8,64);let c=new Cn(o);return c.colorSpace=Be,c})()});T(s,W(.9,.04,1.85,.015),r,.45,0,0),T(s,W(.04,.12,1.85,.015),r,.9,-.05,0),i.parts.shutter=s;let a=new Ft({color:"#e4b36c",roughness:.8});T(e,new At(.42,.04,.9,14),a,0,2.95,-1.3),T(e,new En(.46,16,12),new Ft({color:"#f9b9cc",roughness:.6}),0,3.5,-1.3),T(e,new En(.38,16,12),new Ft({color:"#fff3dc",roughness:.6}),0,4,-1.3),T(e,new En(.09,10,8),new Ft({color:"#d63a4c",roughness:.4}),0,4.4,-1.3),T(e,new At(.1,.1,.22,10),C.dark,.7,2.63,.6,{noShadow:!0}),ds(e,"ES KRIM",2,.55,n/2+.014,1.12,-1.2,{fg:"#e0527a"}),T(e,at(.016,.07,4.2),C.white,-(n/2+.004),.78,0,{noShadow:!0}),T(e,at(.016,.07,4.2),C.white,n/2+.004,.78,0,{noShadow:!0}),qs(e,n,1.3,.5,2),T(e,W(n+.03,.26,.26,.09),C.chrome,0,.52,2.2),T(e,W(n+.03,.26,.26,.09),C.chrome,0,.54,-2.2);for(let o of[-1,1])ai(e,o*n*.34,.92,2.21,.3,.16,!0),xi(e,o*(n/2-.12),1.2,-2.21,.16,.45);T(e,W(n*.5,.2,.06,.03),C.trim,0,.8,2.22,{noShadow:!0}),tn(e,0,.58,-2.3,!0,"AD 9 ESKRIM"),tn(e,0,.52,2.35,!1,"AD 9 ESKRIM"),fs(e,n,1.55,1.3,C.trim),i.anchor={roof:{y:2.5,z:.45,w:n-.6,len:.9},front:{z:2.25,y:.6,w:n-.2},rear:{z:-2.2,y:2.2,w:n-.3},hood:{y:1.1,z:1.8}}},racer(i,t){let e=i.body,n=t.W;T(e,ki([[-2.3,.3],[2.3,.3],[2.3,.52],[1.7,.62],[.7,.88],[-.5,.95],[-1.5,.82],[-2.3,.8]],n,.14),i.paint),T(e,ki([[-1,.9],[-.6,1.25],[.2,1.25],[.62,.9]],n-.7,.08,.04),i.glass),T(e,at(.42,.015,3.2),C.white,0,.9,.6,{noShadow:!0,rx:-.08});for(let r of[-1,1])T(e,at(.016,.1,1.5),C.white,r*(n/2+.004),.5,.3,{noShadow:!0}),T(e,W(.3,.03,.4,.01),C.trim,r*.45,.89,1,{noShadow:!0});ds(e,"7",.5,.45,n/2+.016,.68,-.5,{fg:"#ffffff",bg:"#e0527a"}),T(e,W(n+.2,.05,.5,.02),C.dark,0,.3,2.32),T(e,W(n+.05,.1,.1,.03),C.dark,0,.42,2.34),Bn(e,0,.5,-.15,C.seat,.5),Hi(e,0,.5,-.15,!0,.85),T(e,new We(.13,.02,6,16),C.trim,0,.88,.3,{noShadow:!0,rx:-1.1});for(let r of[-1,1])ai(e,r*n*.33,.58,2.2,.32,.1),xi(e,r*n*.34,.66,-2.3,.34,.1),T(e,new At(.06,.06,.2,10).rotateX(Math.PI/2),C.chrome,r*.3,.42,-2.36);for(let r of[-1,1])T(e,at(.06,.45,.2),C.dark,r*.55,1,-2),T(e,W(.04,.36,.75,.02),i.paint,r*(n/2-.02),1.16,-2.1);T(e,W(n-.1,.05,.5,.02),i.paint,0,1.2,-2,{rx:-.1});let s=new kt;s.position.set(0,1.28,-2.2),e.add(s),T(s,W(n-.14,.04,.3,.015),i.paint,0,0,.14),i.parts.flap=s,tn(e,0,.45,-2.31,!0,"AD 7 RACE"),i.anchor={roof:{y:1.27,z:-.2,w:.7,len:.8},front:{z:2.3,y:.4,w:n-.2},rear:{z:-2.2,y:1.3,w:n-.4},hood:{y:.8,z:1.6}}},van(i,t){let e=i.body,n=t.W;T(e,ki([[-2.8,.34],[2.8,.34],[2.8,.98],[2.35,1.16],[1.45,2.1],[1.1,2.4],[-2.78,2.4],[-2.8,2.2]],n,.18),i.paint),T(e,at(n-.2,.7,.04),i.glass,0,1.68,1.8,{rx:.64});for(let s of[-1,1])T(e,at(.05,.6,.85),i.glass,s*(n/2+.004),1.8,1.2),T(e,at(.05,.18,.4),i.glass,s*(n/2+.004),1.95,-2.55,{noShadow:!0}),T(e,at(.03,.04,.95),C.trim,s*(n/2+.006),2.13,1.2);Bn(e,n*.2,1.1,1.1),Bn(e,-n*.2,1.1,1.1),Hi(e,-n*.2,1.1,1.1,!1),T(e,new We(.15,.02,6,18),C.trim,-n*.2,1.52,1.55,{noShadow:!0,rx:-1});for(let s of[-1,1])T(e,at(.016,.2,4),C.red,s*(n/2+.004),1.2,-.8,{noShadow:!0}),T(e,at(.016,.05,4),Cp,s*(n/2+.005),1.02,-.8,{noShadow:!0});for(let s of[1.85,.62,-.9])qs(e,n,s,.45,2.3);Ys(e,n,1.4,.3),Ys(e,n,1.4,1.5),ds(e,"AMBULANS",2.1,.5,n/2+.014,1.85,-1.1,{fg:"#d96b66",cross:!0}),T(e,W(n+.03,.26,.26,.09),i.paint,0,.48,2.78),T(e,W(n+.03,.26,.26,.09),i.paint,0,.5,-2.78),T(e,W(n*.6,.1,.06,.03),C.trim,0,.42,2.92,{noShadow:!0}),T(e,W(n*.5,.2,.06,.03),C.trim,0,.82,2.81,{noShadow:!0}),T(e,at(n*.5,.03,.04),C.chrome,0,.82,2.84,{noShadow:!0});for(let s of[-1,1])ai(e,s*n*.37,.9,2.79,.34,.17),xi(e,s*(n/2-.1),1.2,-2.79,.16,.7);T(e,at(n-.36,1.46,.02),C.trim,0,1.46,-2.806,{noShadow:!0}),T(e,W(n-.5,.06,.5,.02),C.grey,0,.8,-2.55,{noShadow:!0}),T(e,W(.55,.12,1.5,.04),C.seat,0,.92,-2,{noShadow:!0}),i.parts.rdoors=[];for(let s of[-1,1]){let r=new kt;r.position.set(s*(n/2-.2),1.46,-2.84),e.add(r);let a=n/2-.22;T(r,W(a,1.44,.05,.02),i.paint,-s*a/2,0,0),T(r,at(a*.55,.34,.012),i.glass,-s*a/2,.36,-.03,{noShadow:!0}),T(r,at(.03,.22,.03),C.chrome,-s*(a-.08),-.1,-.04,{noShadow:!0}),r.userData.s=s,i.parts.rdoors.push(r)}tn(e,0,.55,-2.93,!0,"AD 118 CUN"),tn(e,0,.5,2.935,!1,"AD 118 CUN"),fs(e,n,1.55,1.7,C.trim),i.anchor={roof:{y:2.4,z:-.4,w:n-.4,len:2.2},front:{z:2.85,y:.6,w:n-.2},rear:{z:-2.8,y:2.4,w:n-.3},hood:{y:1.1,z:2.3}}}},An=[{id:"mobil",name:"Mobil",icon:"\u{1F697}",build:"sedan",o:{L:4.4,W:1.8},R:.34,axles:[{z:1.35,steer:1},{z:-1.35}],paint:"#ee8b86",top:32,accel:15,defaults:{}},{id:"polisi",name:"Mobil Polisi",icon:"\u{1F693}",build:"sedan",o:{L:4.8,W:1.9,cop:!0},R:.35,axles:[{z:1.48,steer:1},{z:-1.48}],paint:"#f6f3ec",top:36,accel:17,defaults:{siren:"polisi"}},{id:"jeep",name:"Jip Offroad",icon:"\u{1F699}",build:"jeep",o:{W:1.85},R:.4,axles:[{z:1.2,steer:1},{z:-1.2}],paint:"#9fcb7c",top:27,accel:14,defaults:{wheel:"offroad",rack:!0,lamps:!0,bull:!0}},{id:"bus",name:"Bus",icon:"\u{1F68C}",build:"bus",o:{L:10.5,W:2.5},R:.52,axles:[{z:2.5,steer:1},{z:-3.1}],paint:"#f4cf7b",top:22,accel:8,defaults:{},feats:[{id:"door",icon:"\u{1F6AA}",name:"Buka / tutup pintu"}]},{id:"truk",name:"Truk",icon:"\u{1F69A}",build:"truck",arch:!1,o:{L:8.6,W:2.5},R:.52,axles:[{z:2.9,steer:1},{z:-1.3},{z:-2.65}],paint:"#86b6ec",top:21,accel:8.5,defaults:{},feats:[{id:"dump",icon:"\u23EB",name:"Bak naik / bongkar muatan"}]},{id:"pemadam",name:"Pemadam",icon:"\u{1F692}",build:"truck",arch:!1,aim:!0,o:{L:9,W:2.5,fire:!0},R:.52,axles:[{z:3,steer:1},{z:-1.9},{z:-3.2}],paint:"#ec7f78",top:23,accel:9,defaults:{siren:"pemadam"},feats:[{id:"ladder",icon:"\u{1FA9C}",name:"Tangga naik / turun"},{id:"ext",icon:"\u2194\uFE0F",name:"Tangga panjang / pendek"},{id:"spray",icon:"\u{1F4A6}",name:"Semprot air"}]},{id:"ambulans",name:"Ambulans",icon:"\u{1F691}",build:"van",o:{W:2},R:.4,axles:[{z:1.85,steer:1},{z:-1.75}],paint:"#f6f3ec",top:30,accel:13,defaults:{siren:"ambulans"},feats:[{id:"door",icon:"\u{1F6AA}",name:"Buka / tutup pintu belakang"}]},{id:"traktor",name:"Traktor",icon:"\u{1F69C}",build:"tractor",arch:!1,o:{W:1.7,L:4.4},R:.95,axles:[{z:1.55,steer:1,k:.55},{z:-.6}],paint:"#8fcf9e",top:17,accel:11,defaults:{},feats:[{id:"arm",icon:"\u2B06\uFE0F",name:"Lengan bucket naik / turun"},{id:"curl",icon:"\u{1FAA3}",name:"Bucket menuang / menggaruk"}]},{id:"ekskavator",name:"Ekskavator",icon:"\u{1F3D7}\uFE0F",build:"excavator",arch:!1,aim:!0,o:{W:2.5,L:6},R:.7,axles:[{z:2,steer:1},{z:-2}],paint:"#f6d46a",top:14,accel:8,defaults:{},feats:[{id:"xboom",icon:"\u{1F4AA}",name:"Boom naik / turun"},{id:"xstick",icon:"\u{1F9BE}",name:"Lengan tekuk / lurus"},{id:"xbucket",icon:"\u26CF\uFE0F",name:"Bucket menggali / menuang"}]},{id:"molen",name:"Truk Molen",icon:"\u{1F69B}",build:"truck",arch:!1,o:{L:8.6,W:2.5,kind:"mixer"},R:.52,axles:[{z:2.9,steer:1},{z:-1.3},{z:-2.65}],paint:"#f0b97a",top:20,accel:8,defaults:{},feats:[{id:"drum",icon:"\u{1F300}",name:"Drum berputar / berhenti"},{id:"chute",icon:"\u{1F9F1}",name:"Corong tuang beton"}]},{id:"derek",name:"Mobil Derek",icon:"\u{1F6FB}",build:"truck",arch:!1,o:{L:8.2,W:2.5,kind:"tow"},R:.52,axles:[{z:2.9,steer:1},{z:-1.7}],paint:"#f6f3ec",top:24,accel:10,defaults:{siren:"kuning"},feats:[{id:"tboom",icon:"\u{1F3D7}\uFE0F",name:"Boom naik / turun"},{id:"hook",icon:"\u{1FA9D}",name:"Kait turun / naik"}]},{id:"angkot",name:"Angkot",icon:"\u{1F690}",build:"angkot",o:{W:1.8,L:4.2},R:.36,axles:[{z:1.3,steer:1},{z:-1.3}],paint:"#79c28a",top:29,accel:13,defaults:{},feats:[{id:"door",icon:"\u{1F6AA}",name:"Buka / tutup pintu geser"}]},{id:"bustingkat",name:"Bus Tingkat",icon:"\u{1F68D}",build:"bus",o:{L:10.5,W:2.5,deck:!0},R:.52,axles:[{z:2.5,steer:1},{z:-3.1}],paint:"#ee8b86",top:20,accel:7.5,defaults:{},feats:[{id:"door",icon:"\u{1F6AA}",name:"Buka / tutup pintu"}]},{id:"pickup",name:"Pickup",icon:"\u{1F6FB}",build:"pickup",o:{W:1.95,L:5.5},R:.42,axles:[{z:1.7,steer:1},{z:-1.6}],paint:"#86b6ec",top:31,accel:14,defaults:{wheel:"offroad",bull:!0},feats:[{id:"door",icon:"\u{1F6FB}",name:"Buka / tutup bak belakang"}]},{id:"sampah",name:"Truk Sampah",icon:"\u{1F5D1}\uFE0F",build:"truck",arch:!1,o:{L:8.6,W:2.5,kind:"garbage"},R:.52,axles:[{z:2.9,steer:1},{z:-1.6}],paint:"#9ad0a6",top:21,accel:9,defaults:{},feats:[{id:"lift",icon:"\u267B\uFE0F",name:"Angkat tong sampah / turunkan"}]},{id:"eskrim",name:"Mobil Es Krim",icon:"\u{1F366}",build:"icecream",o:{W:2,L:4.4},R:.38,axles:[{z:1.55,steer:1},{z:-1.5}],paint:"#f9c6d4",top:24,accel:11,defaults:{},feats:[{id:"door",icon:"\u{1F366}",name:"Buka / tutup jendela jualan"},{id:"music",icon:"\u{1F3B5}",name:"Musik es krim"}]},{id:"balap",name:"Mobil Balap",icon:"\u{1F3CE}\uFE0F",build:"racer",o:{W:2,L:4.6},R:.34,axles:[{z:1.5,steer:1},{z:-1.45}],paint:"#ee8b86",top:46,accel:22,defaults:{wheel:"sport",spoiler:!1},feats:[{id:"drs",icon:"\u26A1",name:"Sayap DRS terbuka / tertutup"}]}],B1={none:{name:"Tanpa",icon:"\u{1F6AB}"},polisi:{name:"Polisi",icon:"\u{1F6A8}",a:"#ff1f1f",b:"#1f5bff"},kuning:{name:"Kuning",icon:"\u{1F7E1}",a:"#ffb000",b:"#ffb000"},ambulans:{name:"Ambulans",icon:"\u{1F691}",a:"#ff2a2a",b:"#ffffff"},pemadam:{name:"Pemadam",icon:"\u{1F692}",a:"#ff2a2a",b:"#ff2a2a"}},z1={terang:{name:"Terang",color:"#9dbdd3",op:.42},gelap:{name:"Gelap",color:"#1a2630",op:.86},biru:{name:"Biru",color:"#5b86bf",op:.62}},Fc=class{constructor(){this.group=new kt,this.body=new kt,this.group.add(this.body),this.paint=new Bs({color:"#ee8b86",metalness:.12,roughness:.4,clearcoat:.7,clearcoatRoughness:.15}),this.cargo=new Ft({color:"#e3e8ef",roughness:.6,metalness:.05}),this.glass=new Bs({color:"#8fb0c8",metalness:.15,roughness:.05,transparent:!0,opacity:.45,depthWrite:!1}),this.opt={paint:"#ee8b86",wheel:"std",rim:"chrome",siren:"none",rack:!1,bull:!1,spoiler:!1,lamps:!1,flag:!1,tint:"terang"},this.def=An[0],this.wheels=[],this.lampMats=[],this.sirenA=null,this.sirenB=null,this.sirenLight=null,this.flagMesh=null,this.night=!1,this.braking=!1,this.parts={},this._resetState(),this.dumping=!1,this.rebuild()}setType(t){let e=An.find(s=>s.id===t)||An[0];this.def=e;let n={paint:e.paint,wheel:"std",rim:this.opt.rim,siren:"none",rack:!1,bull:!1,spoiler:!1,lamps:!1,flag:this.opt.flag,tint:this.opt.tint};this.opt=Object.assign(n,e.defaults),this._resetState(),this.rebuild()}set(t,e){this.opt[t]=e,this.rebuild()}clear(){for(let t of[this.body,...this.wheels.map(e=>e.pivot)])t.traverse(e=>{e.geometry&&!e.geometry.userData.shared&&e.geometry.dispose()});for(;this.body.children.length;)this.body.remove(this.body.children[0]);for(let t of this.wheels)this.group.remove(t.pivot);this.wheels=[];for(let t of this.fenders||[])this.group.remove(t),t.geometry.dispose();this.fenders=[];for(let t of this.discs||[])this.group.remove(t);this.discs=[]}get wheelR(){return this._r||this.def.R*Uc[this.opt.wheel].scale}get lift(){return this._lift||0}get axleZ(){return this._zs||this.def.axles.map(t=>t.z)}_layout(){let t=this.def,e=this.anchor,n=Uc[this.opt.wheel].scale,s=t.R*n,r;for(let a=0;a<40;a++){r=t.axles.map(u=>u.z);let o=u=>s*(t.axles[u].k||1);for(let u=1;u<r.length;u++){let h=1.15*(o(u-1)+o(u))+.12;r[u-1]-r[u]<h&&(r[u]=r[u-1]-h)}let l=r[0]+1.13*o(0)<=(e.wellFront!==void 0?e.wellFront:e.front.z+.3),c=r[r.length-1]-1.13*o(r.length-1)>=e.rear.z-.3;if(l&&c||s<=t.R*1.001)break;s=Math.max(t.R,s*.95)}this._r=s,this._zs=r,this._lift=2*(s-t.R)}_resetState(){let t={arm:.5,curl:.5,xboom:.35,xstick:.55,xbucket:.5,tboom:.12,hook:0,lift:0,drs:0};this.st=Object.assign({ladder:0,ext:0,spray:!1,dump:0,door:0,yaw:0,drum:1,chute:0,music:!1},t),this.cur=Object.assign({ladder:0,ext:0,dump:0,door:0,yaw:0,dumped:0,chute:0},t),this._dt=0,this._pose=Object.keys(t)}featOn(t){let e=this.def.feats&&this.def.feats[t];if(!e)return!1;let n=this.st;return this._pose.includes(e.id)?n[e.id]>.7:e.id==="music"?!!n.music:e.id==="ladder"?!!n.ladder:e.id==="ext"?!!n.ext:e.id==="spray"?n.spray:e.id==="dump"?!!n.dump:e.id==="drum"?!!n.drum:e.id==="chute"?!!n.chute:!!n.door}toggle(t){let e=this.def.feats&&this.def.feats[t];if(!e)return null;let n=this.st;if(this._pose.includes(e.id))return n[e.id]=n[e.id]>.7?0:1,e.name.split(" / ")[n[e.id]>.5?0:1];switch(e.id){case"music":return n.music=!n.music,n.music?"Musik es krim \u{1F3B5}":"Musik berhenti";case"drum":return n.drum=n.drum?0:1,n.drum?"Drum berputar":"Drum berhenti";case"chute":return n.chute=n.chute?0:1,n.chute?"Corong turun, beton keluar":"Corong naik";case"ladder":return n.ladder=n.ladder?0:1,n.ladder||(n.ext=0,n.yaw=0),n.ladder?"Tangga naik":"Tangga turun";case"ext":return n.ladder?(n.ext=n.ext?0:1,n.ext?"Tangga memanjang":"Tangga memendek"):(n.ladder=1,n.ext=1,"Tangga naik lalu memanjang");case"spray":return n.spray=!n.spray,n.spray?"Air menyembur \u{1F4A6}":"Air berhenti";case"dump":return n.dump=n.dump?0:1,n.dump?"Bak naik, muatan dibongkar":"Bak turun";default:return n.door=n.door?0:1,n.door?"Pintu terbuka":"Pintu tertutup"}}aim(t,e){(this.st.ladder||this.parts.exTT)&&(this.st.yaw=Math.max(-1.25,Math.min(1.25,this.st.yaw+t*e*.8)))}sprayAim(t,e){let n=this.parts;if(!this.st.spray||!(n.tipMuz||n.bMuz))return!1;let s=this.cur.ladder>.5&&n.tipMuz?n.tipMuz:n.bMuz;return this.group.updateMatrixWorld(!0),s.getWorldPosition(t),e.set(0,0,1).transformDirection(s.matrixWorld),!0}_anim(t){let e=this.parts,n=this.st,s=this.cur,r=(l,c,u)=>{let h=c-s[l];s[l]+=Math.max(-u*t,Math.min(u*t,h))},a=l=>l*l*(3-2*l),o=l=>Math.max(0,Math.min(1,l));if(this.dumping=!1,e.lad){r("ext",n.ext&&s.ladder>.97?1:0,.3),r("yaw",s.ladder>.6?n.yaw:0,1),r("ladder",n.ladder||s.ext>.02||Math.abs(s.yaw)>.03?1:0,.45),e.lad.rotation.x=-a(s.ladder)*.95,e.tt.rotation.y=s.yaw;let l=a(s.ext);e.s2.position.z=l*3.7,e.s3.position.z=l*7.2}if(e.bed){r("dump",n.dump?1:0,.28),s.dump>.95?this._dt=1:s.dump<.05&&(this._dt=0);let l=s.dumped;r("dumped",this._dt,.55),this.dumping=this._dt===1&&s.dump>.9&&s.dumped<.97;let c=a(s.dump)*.85;e.bed.rotation.x=-c,e.gate.rotation.x=a(o((s.dump-.2)/.3))*1.2;let u=e.load.userData.base,h=s.dumped;e.load.scale.set(u.x,u.y*(1-.85*h),u.z*(1-.35*h)),e.load.position.z=2.5-h*1.3;let d=e.hinge,f=e.hydA,g=e.hydB,_=d.y+f.z*Math.sin(c),p=d.z+f.z*Math.cos(c),m=0,x=_-g.y,v=p-g.z,M=Math.hypot(x,v);e.hyd.position.copy(g),e.hyd.quaternion.setFromUnitVectors(new D(0,0,1),new D(m,x/M,v/M));let A=Math.min(.95,M-.1),w=Math.min(M-.05,Math.max(.4,M-.6));e.hOut.scale.z=A,e.hOut.position.z=A/2,e.hIn.scale.z=w,e.hIn.position.z=M-w/2}for(let l of this._pose)r(l,n[l],l==="hook"?.6:.55);if(e.arms&&(e.arms.rotation.x=.3-1.05*a(s.arm),e.bk.rotation.x=-e.arms.rotation.x+(-.35+1.3*a(s.curl))),e.exTT&&(r("yaw",n.yaw,1.3),e.exTT.rotation.y=s.yaw,e.boomE.rotation.x=-(.15+.85*a(s.xboom)),e.stickE.rotation.x=.2+1.9*a(s.xstick),e.bucketE.rotation.x=-1.5+2.1*a(s.xbucket)),e.spin&&(r("chute",n.chute?1:0,.8),e.spin.rotation.z+=t*(n.drum?n.chute?2.4:1.5:0),e.chute.rotation.x=1.35-1.65*a(s.chute)),e.boom){e.boom.rotation.x=.08+.9*a(s.tboom),e.cab.rotation.x=-e.boom.rotation.x;let l=e.boom.position.y+3.62*Math.sin(e.boom.rotation.x),c=.35+(Math.max(.45,Math.min(2.7,l-.4))-.35)*a(s.hook);e.cable.scale.y=c,e.cable.position.y=-c/2,e.hook.position.y=-c-.1}if(e.tgate&&(r("door",n.door?1:0,1.2),e.tgate.rotation.x=-a(s.door)*1.55),e.shutter&&(r("door",n.door?1:0,1.1),e.shutter.rotation.z=-Math.PI/2+a(s.door)*1.85),e.flap&&(e.flap.rotation.x=-a(s.drs)*.65),e.glift&&(e.glift.rotation.x=-.5+2.75*a(s.lift),e.gbin.rotation.x=2.3*a(o((s.lift-.55)/.4)),e.hlid.rotation.x=-1.25*a(o((s.lift-.45)/.3))),e.sdoor&&(r("door",n.door?1:0,1),e.sdoor.position.z=.1-a(s.door)*1.05),e.doors){r("door",n.door?1:0,1.1);for(let l of e.doors)l.rotation.y=-l.userData.s*a(s.door)*1.75}if(e.rdoors){r("door",n.door?1:0,.9);for(let l of e.rdoors)l.rotation.y=-l.userData.s*a(s.door)*1.9}}pourPoint(t){return!this.parts.chuteTip||!this.st.chute||this.cur.chute<.95?!1:(this.group.updateMatrixWorld(!0),this.parts.chuteTip.getWorldPosition(t),!0)}dumpPoint(t){return this.dumping?(t.set(0,1.5,-4.5),this.body.localToWorld(t),!0):!1}rebuild(){this.clear();let t=this.def,e=this.opt;this.paint.color.set(e.paint),this.cargo.color.set(e.paint).lerp(new zt("#ffffff"),.7);let n=z1[e.tint];this.glass.color.set(n.color),this.glass.opacity=n.op,this.parts={},O1[t.build](this,t.o);let s=this.anchor;this._layout(),this.body.position.y=this.lift;let r=s.roof.y,a=r,o=s.roof.w;if(e.rack){let u=Math.max(1.2,s.roof.len*1.3),h=o*.92;for(let d of[-1,1])T(this.body,at(.05,.05,u),C.dark,d*h/2,r+.12,s.roof.z);for(let d=0;d<=4;d++)T(this.body,at(h,.05,.05),C.dark,0,r+.12,s.roof.z-u/2+u*d/4);for(let d of[-1,1])for(let f of[-1,1])T(this.body,at(.05,.12,.05),C.dark,d*h/2,r+.06,s.roof.z+f*u/2);T(this.body,W(h*.55,.28,u*.4,.05),C.dark,0,r+.28,s.roof.z-u*.2),a=r+.14}if(e.siren!=="none"){let u=B1[e.siren],h=Math.min(o,1.2);T(this.body,W(h,.07,.3,.03),C.dark,0,a+.04,s.roof.z+.1);let d=new Ft({color:u.a,emissive:u.a,emissiveIntensity:.2,roughness:.2,transparent:!0,opacity:.95}),f=new Ft({color:u.b,emissive:u.b,emissiveIntensity:.2,roughness:.2,transparent:!0,opacity:.95});T(this.body,W(h*.47,.13,.26,.05),d,-h*.25,a+.12,s.roof.z+.1,{noShadow:!0}),T(this.body,W(h*.47,.13,.26,.05),f,h*.25,a+.12,s.roof.z+.1,{noShadow:!0}),this.sirenA=d,this.sirenB=f,this.sirenCol=[new zt(u.a),new zt(u.b)],this.sirenPos=[-h*.25,h*.25],a+=.19}else this.sirenA=this.sirenB=null;if(e.lamps){let u=o*.9,h=s.roof.z+s.roof.len*.5;T(this.body,W(u,.1,.12,.03),C.dark,0,(e.rack?r+.18:r)+.07,h);for(let d=0;d<5;d++)T(this.body,new At(.06,.06,.05,10).rotateX(Math.PI/2),C.head,-u/2*.8+d*u*.8/4,(e.rack?r+.18:r)+.07,h+.08,{noShadow:!0})}if(e.bull){let u=s.front,h=u.w*.86,d=u.z+.14;for(let f of[-1,1])T(this.body,new At(.04,.04,.62,8),C.chrome,f*h/2,u.y+.15,d);T(this.body,new At(.04,.04,h,8).rotateZ(Math.PI/2),C.chrome,0,u.y+.46,d),T(this.body,new At(.04,.04,h,8).rotateZ(Math.PI/2),C.chrome,0,u.y-.14,d),T(this.body,new At(.035,.035,.6,8),C.chrome,0,u.y+.15,d);for(let f of[-1,1])T(this.body,at(.05,.05,.16),C.chrome,f*h/2,u.y+.46,d-.08)}if(e.spoiler){let u=s.rear,h=u.w*.95;for(let d of[-1,1])T(this.body,at(.06,.2,.08),C.dark,d*h*.36,u.y+.1,u.z);T(this.body,W(h,.05,.34,.02),this.paint,0,u.y+.22,u.z-.02,{rx:-.1});for(let d of[-1,1])T(this.body,at(.03,.14,.38),this.paint,d*h/2,u.y+.22,u.z-.02)}if(this.flagMesh=null,e.flag){let u=s.roof.w*.46,h=s.roof.z-s.roof.len*.4,d=a;T(this.body,new At(.012,.012,.95,6),C.chrome,u,d+.47,h,{noShadow:!0});let f=new Fn(.42,.28).translate(.21,0,0),g=document.createElement("canvas");g.width=60,g.height=40;let _=g.getContext("2d");_.fillStyle="#e8112d",_.fillRect(0,0,60,20),_.fillStyle="#fff",_.fillRect(0,20,60,20);let p=new Cn(g);p.colorSpace=Be;let m=new Ct(f,new Xn({map:p,side:wn,toneMapped:!1}));m.position.set(u,d+.82,h),this.body.add(m),this.flagMesh=m}let l=this.wheelR,c=Uc[e.wheel];for(let u=0;u<t.axles.length;u++)for(let h of[-1,1]){let d={z:this._zs[u],steer:t.axles[u].steer},f=l*(t.axles[u].k||1),g=c.tireW*Math.min(1.6,.8+f*.5),_=t.o.W/2+.03-g/2,p=new kt;p.position.set(h*_,f,d.z);let m=Ip(f,e.wheel,e.rim);h<0&&(m.rotation.y=Math.PI*0),p.add(m),this.group.add(p),this.wheels.push({pivot:p,spin:m,steer:!!d.steer,r:f});let x=g+.1,v=new Ct(new At(f*1.13,f*1.13,x,24,1,!0,0,Math.PI).rotateZ(Math.PI/2),this.paint.clone?this.paint:this.paint);if(v.material=this.paint,v.material.side=wn,v.position.set(h*_,f,d.z),v.castShadow=!0,this.group.add(v),this.fenders=this.fenders||[],this.fenders.push(v),t.arch!==!1){let M=new Ct(new rs(f*1.2,22,0,Math.PI),C.trim);M.rotation.y=h*Math.PI/2,M.position.set(h*(t.o.W/2+.006),f,d.z),this.group.add(M),this.discs.push(M)}}this.lampsReady=!0,this.applyNight(),this._anim(0)}applyNight(){C.head.emissiveIntensity=this.night?3.2:.35,C.tail.emissiveIntensity=this.braking?3.2:this.night?1.2:.35}update(t,e,n,s,r,a,o){this._anim(t),(a!==this.night||o!==this.braking)&&(this.night=a,this.braking=o,this.applyNight());for(let l of this.wheels)l.spin.rotation.x+=e/l.r*t,l.steer&&(l.pivot.rotation.y=n*.5);if(this.sirenA){let l=r?Math.sin(s*14)>0:null;this.sirenA.emissiveIntensity=l===null?.2:l?4:.15,this.sirenB.emissiveIntensity=l===null?.2:l?.15:4}this.flagMesh&&(this.flagMesh.rotation.y=Math.sin(s*9)*.35-.2-Math.min(.8,Math.abs(e)*.03))}sirenPhase(t){return Math.sin(t*14)>0?0:1}};function Lp(i=4.2){let t=new kt,e=new kt;t.add(e);let n=i+1.1;e.position.y=n;let s=new Ft({color:"#f4f7fb",roughness:.45,metalness:.35}),r=new Ft({color:"#4a5568",roughness:.5,metalness:.4}),a=[],o=[],l=["#ff5d73","#ffb347","#ffe066","#6ee7a8","#5ec8ff","#a78bfa","#ff8fd0"];for(let x of[-.45,.45]){let v=new Ct(new We(i,.09,8,72),s);v.position.z=x,v.castShadow=!0,e.add(v);let M=new Ct(new We(i*.55,.06,8,48),s);M.position.z=x,e.add(M)}let c=16,u=new At(.045,.045,i,6);for(let x=0;x<c;x++){let v=x/c*Math.PI*2;for(let A of[-.45,.45]){let w=new Ct(u,s);w.position.set(Math.cos(v)*i/2,Math.sin(v)*i/2,A),w.rotation.z=v-Math.PI/2,e.add(w)}let M=new Ct(new At(.03,.03,.9,5).rotateX(Math.PI/2),s);M.position.set(Math.cos(v)*i,Math.sin(v)*i,0),e.add(M)}let h=new En(.1,8,6);for(let x=0;x<48;x++){let v=x/48*Math.PI*2,M=new Ft({color:"#222",emissive:new zt(l[x%l.length]),emissiveIntensity:1.6});a.push(M);for(let A of[-.6,.6]){let w=new Ct(h,M);w.position.set(Math.cos(v)*(i+.14),Math.sin(v)*(i+.14),A),e.add(w)}}let d=[];for(let x=0;x<c;x++){let v=x/c*Math.PI*2,M=new kt;M.position.set(Math.cos(v)*i,Math.sin(v)*i,0),e.add(M);let A=new Ft({color:l[x%l.length],roughness:.4,metalness:.1});o.push(A);let w=new Ct(new At(.02,.02,.5,4),r);w.position.y=-.2,M.add(w);let y=new Ct(new _n(.78,.5,.8),A);y.position.y=-.62,y.castShadow=!0,M.add(y);let E=new Ct(new At(.3,.46,.18,10),s);E.position.y=-.3,M.add(E);let B=new Ct(new _n(.62,.26,.84),new Ft({color:"#bfe6ff",roughness:.1,transparent:!0,opacity:.7}));B.position.y=-.58,M.add(B),d.push(M)}let f=new Ct(new At(.4,.4,1.3,16).rotateX(Math.PI/2),r);e.add(f);for(let x of[-1,1])for(let v of[-.75,.75]){let M=Math.hypot(n,2.6),A=new Ct(new At(.12,.16,M,8),s);A.position.set(x*1.3,n/2,v),A.rotation.z=-x*Math.atan2(2.6,n),A.castShadow=!0,t.add(A)}let g=new Ct(new At(i*.95,i*1.05,.35,32),new Ft({color:"#d9d2c5",roughness:.8}));g.position.y=.17,g.receiveShadow=!0,t.add(g);let _=new Ct(new We(i*.95,.07,8,48).rotateX(Math.PI/2),new Ft({color:"#222",emissive:new zt("#ffe066"),emissiveIntensity:2}));_.position.y=.36,t.add(_);let p=.25,m=0;return t.userData.update=(x,v,M)=>{p+=((M?1.2:.22)-p)*Math.min(1,2*x),e.rotation.z-=p*x;for(let w of d)w.rotation.z=-e.rotation.z;m+=x*(M?7:2.4),a.forEach((w,y)=>{w.emissiveIntensity=.5+1.8*(.5+.5*Math.sin(m+y*.55))}),_.material.emissiveIntensity=1.3+Math.sin(v*3)*.8},t.userData.height=n+i+.6,t}var Lt=null,In=null,Nu=null,Gi=null,Uu=null,Zs=null,Gr=null,Oc=null,Fu=!1,Dp=.7;function k1(){let i=Lt.sampleRate*2,t=Lt.createBuffer(1,i,Lt.sampleRate),e=t.getChannelData(0);for(let n=0;n<i;n++)e[n]=Math.random()*2-1;return t}var xe={get ready(){return!!Lt},init(){if(Lt){Lt.state==="suspended"&&Lt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Lt=new i,In=Lt.createGain(),In.gain.value=Fu?0:Dp*.6,In.connect(Lt.destination),Oc=k1();let t=Lt.createOscillator(),e=Lt.createOscillator(),n=Lt.createOscillator();t.type="sawtooth",e.type="square",n.type="triangle";let s=Lt.createBiquadFilter();s.type="lowpass",s.frequency.value=500,s.Q.value=2;let r=Lt.createGain();r.gain.value=0;let a=Lt.createGain(),o=Lt.createGain(),l=Lt.createGain();a.gain.value=.5,o.gain.value=.3,l.gain.value=.35;let c=Lt.createWaveShaper(),u=new Float32Array(256);for(let J=0;J<256;J++){let X=J/128-1;u[J]=Math.tanh(X*3.2)}c.curve=u;let h=Lt.createBiquadFilter();h.type="lowpass",h.frequency.value=900,h.Q.value=.7;let d=Lt.createGain();d.gain.value=.7;let f=Lt.createOscillator();f.type="sine",f.frequency.value=8;let g=Lt.createGain();g.gain.value=.3,f.connect(g),g.connect(d.gain),t.connect(a),e.connect(o),n.connect(l),a.connect(s),o.connect(s),l.connect(s),s.connect(c),c.connect(h),h.connect(d),d.connect(r),r.connect(In),t.start(),e.start(),n.start(),f.start(),Gi={o1:t,o2:e,o3:n,lp:s,lp2:h,g:r,lfo:f,lg2:g};let _=Lt.createBufferSource();_.buffer=Oc,_.loop=!0;let p=Lt.createBiquadFilter();p.type="bandpass",p.frequency.value=700,p.Q.value=.6;let m=Lt.createGain();m.gain.value=0,_.connect(p),p.connect(m),m.connect(In),_.start(),Uu={bp:p,g:m};let x=Lt.createBufferSource();x.buffer=Oc,x.loop=!0;let v=Lt.createBiquadFilter();v.type="bandpass",v.frequency.value=2200,v.Q.value=.5;let M=Lt.createGain();M.gain.value=0,x.connect(v),v.connect(M),M.connect(In),x.start(),Nu={g:M};let A=Lt.createOscillator();A.type="triangle",A.frequency.value=900;let w=Lt.createOscillator();w.type="sine",w.frequency.value=1;let y=Lt.createGain();y.gain.value=300,w.connect(y),y.connect(A.frequency);let E=Lt.createGain();E.gain.value=0;let B=Lt.createBiquadFilter();B.type="lowpass",B.frequency.value=3200,A.connect(B),B.connect(E),E.connect(In),A.start(),w.start(),Zs={so:A,lfo:w,lg:y,g:E};let I=Lt.createOscillator(),F=Lt.createOscillator(),z=Lt.createOscillator();I.type=F.type="square",z.type="sawtooth";let q=Lt.createBiquadFilter();q.type="lowpass",q.frequency.value=1800,q.Q.value=1.2;let L=Lt.createGain();L.gain.value=0;let G=Lt.createGain();G.gain.value=.5,I.connect(q),F.connect(q),z.connect(G),G.connect(q),q.connect(L),L.connect(In),I.start(),F.start(),z.start(),Gr={h1:I,h2:F,h3:z,hf:q,g:L}},setMuted(i){Fu=i,In&&In.gain.setTargetAtTime(i?0:Dp*.6,Lt.currentTime,.05)},get muted(){return Fu},engine(i,t,e,n){if(!Lt)return;let s=Lt.currentTime,r=5,a=Math.min(.999,i)*r,o=Math.floor(a),l=a-o,c=.18+.82*(.25+.75*l)*(o===0?.8+.2*l:1)*(.55+.45*Math.min(1,i*2.5))*(t>.05?1:.8),u=n==="bus"||n==="truk"||n==="pemadam",f=(u?34:44)+c*(u?90:150);Gi.o1.frequency.setTargetAtTime(f,s,.05),Gi.o2.frequency.setTargetAtTime(f*.5,s,.05),Gi.o3.frequency.setTargetAtTime(f*1.5,s,.05),Gi.lp.frequency.setTargetAtTime(280+c*900+t*400,s,.08),Gi.lp2.frequency.setTargetAtTime(500+c*900+t*500,s,.08),Gi.lfo.frequency.setTargetAtTime((u?5:7)+c*(u?14:20),s,.08),Gi.lg2.gain.setTargetAtTime(.22+.16*t,s,.08),Gi.g.gain.setTargetAtTime(.1+.2*t+.06*c,s,.06),Uu.bp.frequency.setTargetAtTime(e?400:500+i*1400,s,.1),Uu.g.gain.setTargetAtTime(Math.min(.28,i*.2+(e?Math.min(.12,i*.3):0)),s,.1)},siren(i,t){if(!Lt)return;let e=Lt.currentTime;if(!i){Zs.g.gain.setTargetAtTime(0,e,.08);return}let n={polisi:["sine",3.4,380,1050],ambulans:["square",1.25,160,820],pemadam:["sine",.5,520,950],kuning:["square",2.2,260,1250]}[t]||["sine",1,300,900];Zs.lfo.type=n[0],Zs.lfo.frequency.setTargetAtTime(n[1],e,.05),Zs.lg.gain.setTargetAtTime(n[2],e,.05),Zs.so.frequency.setTargetAtTime(n[3],e,.05),Zs.g.gain.setTargetAtTime(.09,e,.05)},horn(i,t){if(!Lt)return;let e=Lt.currentTime,n={mobil:[420,530,840,2200,.12],polisi:[400,500,800,2400,.13],jeep:[330,415,660,1800,.14],bus:[196,247,392,1500,.17],truk:[140,175,280,1200,.2],pemadam:[165,208,330,1300,.2],ambulans:[520,650,1040,2800,.12]}[t]||[420,530,840,2200,.12];Gr.h1.frequency.setTargetAtTime(n[0],e,.01),Gr.h2.frequency.setTargetAtTime(n[1],e,.01),Gr.h3.frequency.setTargetAtTime(n[2],e,.01),Gr.hf.frequency.setTargetAtTime(n[3],e,.01),Gr.g.gain.setTargetAtTime(i?n[4]:0,e,i?.015:.05)},jingle(i){if(!Lt||(this._jt&&(clearInterval(this._jt),this._jt=null),!i))return;let t=[523,659,784,659,587,698,880,698,659,784,1047,784,698,587,523,0],e=0,n=()=>{let s=t[e++%t.length];if(!s)return;let r=Lt.currentTime,a=Lt.createOscillator(),o=Lt.createGain();a.type="triangle",a.frequency.value=s,o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(.16,r+.02),o.gain.exponentialRampToValueAtTime(.001,r+.32),a.connect(o),o.connect(In),a.start(r),a.stop(r+.35)};n(),this._jt=setInterval(n,260)},beep(i=880,t=.18,e="sine",n=.25){if(!Lt)return;let s=Lt.currentTime,r=Lt.createOscillator(),a=Lt.createGain();r.type=e,r.frequency.setValueAtTime(i,s),r.frequency.exponentialRampToValueAtTime(i*1.5,s+t),a.gain.setValueAtTime(n,s),a.gain.exponentialRampToValueAtTime(.001,s+t+.05),r.connect(a),a.connect(In),r.start(s),r.stop(s+t+.08)},spray(i){Nu&&Nu.g.gain.setTargetAtTime(i?.22:0,Lt.currentTime,.12)},splash(i=1){if(!Lt)return;let t=Lt.currentTime,e=Lt.createBufferSource();e.buffer=Oc;let n=Lt.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(3500,t),n.frequency.exponentialRampToValueAtTime(400,t+.6);let s=Lt.createGain();s.gain.setValueAtTime(.35*Math.min(1,i),t),s.gain.exponentialRampToValueAtTime(.001,t+.7),e.connect(n),n.connect(s),s.connect(In),e.start(t,Math.random(),.8)},thud(i=1){if(!Lt)return;let t=Lt.currentTime,e=Lt.createOscillator();e.type="sine",e.frequency.setValueAtTime(120,t),e.frequency.exponentialRampToValueAtTime(40,t+.25);let n=Lt.createGain();n.gain.setValueAtTime(.4*Math.min(1,i),t),n.gain.exponentialRampToValueAtTime(.001,t+.3),e.connect(n),n.connect(In),e.start(t),e.stop(t+.35)}};var ke=Math.PI*2,Wr="#d62828",Ks="#1f5fbf",Np="#ffcc1a",Je="#111";function be(i,t){if(i.save(),i.translate(128,128),i.lineJoin="round",t==="ringW"||t==="ringB")i.fillStyle=t==="ringB"?Ks:"#fff",i.beginPath(),i.arc(0,0,122,0,ke),i.fill(),i.strokeStyle=Wr,i.lineWidth=26,i.beginPath(),i.arc(0,0,108,0,ke),i.stroke(),i.strokeStyle="#fff",i.lineWidth=5,i.beginPath(),i.arc(0,0,124,0,ke),i.stroke();else if(t==="blue")i.fillStyle=Ks,i.beginPath(),i.arc(0,0,122,0,ke),i.fill(),i.strokeStyle="#fff",i.lineWidth=8,i.beginPath(),i.arc(0,0,112,0,ke),i.stroke();else if(t==="diamond")i.rotate(Math.PI/4),i.fillStyle="#111",Zn(i,-88,-88,176,176,14),i.fill(),i.fillStyle=Np,Zn(i,-80,-80,160,160,10),i.fill(),i.rotate(-Math.PI/4);else if(t==="rect")i.fillStyle="#fff",Zn(i,-118,-118,236,236,26),i.fill(),i.fillStyle=Ks,Zn(i,-108,-108,216,216,18),i.fill();else if(t==="octa"){i.beginPath();for(let e=0;e<8;e++){let n=(e+.5)/8*ke;i.lineTo(Math.cos(n)*124,Math.sin(n)*124)}i.closePath(),i.fillStyle="#fff",i.fill(),i.beginPath();for(let e=0;e<8;e++){let n=(e+.5)/8*ke;i.lineTo(Math.cos(n)*110,Math.sin(n)*110)}i.closePath(),i.fillStyle=Wr,i.fill()}i.restore()}function Zn(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}var Fe=(i,t,e,n=1)=>{i.save(),i.translate(128,128),i.scale(n,n),i.fillStyle=t,i.strokeStyle=t,i.lineCap="round",i.lineJoin="round",e(i),i.restore()},ps=(i,t=0,e=0,n=1)=>{i.save(),i.translate(t,e),i.scale(n,n),i.lineWidth=11,i.beginPath(),i.arc(0,-46,10,0,ke),i.fill(),i.beginPath(),i.moveTo(0,-30),i.lineTo(0,10),i.moveTo(0,-22),i.lineTo(-18,0),i.moveTo(0,-22),i.lineTo(20,-6),i.moveTo(0,10),i.lineTo(-14,42),i.moveTo(0,10),i.lineTo(16,42),i.stroke(),i.restore()},Bc=(i,t=0,e=0,n=1)=>{i.save(),i.translate(t,e),i.scale(n,n),Zn(i,-42,-8,84,30,8),i.fill(),Zn(i,-26,-30,52,28,9),i.fill(),i.fillStyle="rgba(255,255,255,.0)",i.restore(),i.save(),i.translate(t,e),i.scale(n,n);let s=i.fillStyle;i.beginPath(),i.arc(-24,24,11,0,ke),i.arc(24,24,11,0,ke),i.fill(),i.restore()},H1=(i,t=0,e=0,n=1)=>{i.save(),i.translate(t,e),i.scale(n,n),i.lineWidth=9,i.beginPath(),i.arc(-34,22,17,0,ke),i.stroke(),i.beginPath(),i.arc(34,22,17,0,ke),i.stroke(),i.beginPath(),i.moveTo(-34,22),i.lineTo(-8,-6),i.lineTo(26,-6),i.lineTo(34,22),i.moveTo(26,-6),i.lineTo(20,-28),i.lineTo(36,-30),i.moveTo(-8,-6),i.lineTo(-4,-20),i.lineTo(-22,-20),i.stroke(),i.beginPath(),i.arc(-6,-34,9,0,ke),i.fill(),i.fillRect(-16,-8,38,24),Zn(i,-34,-22,40,12,5),i.fill(),i.lineWidth=12,i.beginPath(),i.moveTo(-6,-22),i.lineTo(-2,-42),i.stroke(),i.restore()},G1=(i,t,e,n=18,s=34)=>{i.lineWidth=n,i.beginPath(),i.moveTo(t,0),i.lineTo(e-s*.5,0),i.stroke(),i.beginPath(),i.moveTo(e,0),i.lineTo(e-s,-s*.8),i.lineTo(e-s,s*.8),i.closePath(),i.fill()},V1=(i,t,e,n,s=20)=>{i.save(),i.translate(128,128),i.strokeStyle=t,i.lineWidth=s,i.lineCap="butt",i.beginPath(),i.moveTo(e[0],e[1]),i.lineTo(n[0],n[1]),i.stroke(),i.restore()},uo=(i,t,e,n,s=0)=>{i.save(),i.translate(128,128),i.fillStyle=e,i.font=`900 ${n}px Nunito, Arial, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillText(t,0,s),i.restore()},Js=i=>V1(i,Wr,[-72,-72],[72,72],20);var oi=[{id:"stop",cat:"larangan",name:"Berhenti (STOP)",mean:"Berhenti dulu sebentar. Lihat kanan dan kiri, kalau aman baru jalan lagi.",draw:i=>{be(i,"octa"),uo(i,"STOP","#fff",62)}},{id:"masuk",cat:"larangan",name:"Dilarang Masuk",mean:"Kendaraan tidak boleh masuk lewat jalan ini.",draw:i=>{be(i,"ringW"),i.fillStyle=Wr,i.fillRect(38,108,180,40),i.clearRect(0,0,0,0)}},{id:"berhenti",cat:"larangan",name:"Dilarang Berhenti",mean:"Kendaraan tidak boleh berhenti di sini, walau sebentar.",draw:i=>{be(i,"ringW"),uo(i,"S",Je,128,6),Js(i)}},{id:"parkir",cat:"larangan",name:"Dilarang Parkir",mean:"Kendaraan boleh lewat, tetapi tidak boleh diparkir di sini.",draw:i=>{be(i,"ringW"),uo(i,"P",Je,128,6),Js(i)}},{id:"kiri",cat:"larangan",name:"Dilarang Belok Kiri",mean:"Kendaraan tidak boleh belok ke kiri di sini.",draw:i=>{be(i,"ringW"),Fe(i,Je,t=>{t.save(),t.rotate(-Math.PI/2),t.translate(0,8),t.lineWidth=20,t.beginPath(),t.moveTo(0,50),t.lineTo(0,-6),t.stroke(),t.restore(),t.beginPath(),t.moveTo(-6,-2),t.lineTo(-56,-2),t.stroke(),t.beginPath(),t.moveTo(-72,-2),t.lineTo(-40,-30),t.lineTo(-40,26),t.fill(),t.lineWidth=20,t.beginPath(),t.moveTo(-6,-2),t.lineTo(-6,56),t.stroke()}),Js(i)}},{id:"putar",cat:"larangan",name:"Dilarang Putar Balik",mean:"Kendaraan tidak boleh berbalik arah di sini.",draw:i=>{be(i,"ringW"),Fe(i,Je,t=>{t.lineWidth=20,t.beginPath(),t.moveTo(-34,56),t.lineTo(-34,-14),t.arc(0,-14,34,Math.PI,0),t.lineTo(34,8),t.stroke(),t.beginPath(),t.moveTo(34,46),t.lineTo(8,4),t.lineTo(60,4),t.fill()},.95),Js(i)}},...[30,40,50,60,70].map(i=>({id:"kec"+i,cat:"larangan",name:"Batas Kecepatan "+i,mean:"Kendaraan tidak boleh lebih cepat dari "+i+" kilometer per jam.",draw:t=>{be(t,"ringW"),uo(t,String(i),Je,92)}})),{id:"motor",cat:"larangan",name:"Dilarang Masuk Sepeda Motor",mean:"Sepeda motor tidak boleh masuk lewat jalan ini.",draw:i=>{be(i,"ringW"),Fe(i,Je,t=>H1(t,0,4,.95)),Js(i)}},{id:"pejalan",cat:"larangan",name:"Dilarang Pejalan Kaki",mean:"Orang yang berjalan kaki tidak boleh lewat di sini.",walk:!0,draw:i=>{be(i,"ringW"),Fe(i,Je,t=>ps(t,0,4,1)),Js(i)}},{id:"klakson",cat:"larangan",name:"Dilarang Membunyikan Klakson",mean:"Jangan membunyikan klakson di sini, supaya tenang. Misalnya dekat rumah sakit.",draw:i=>{be(i,"ringW"),Fe(i,Je,t=>{t.beginPath(),t.moveTo(-50,-14),t.lineTo(-20,-14),t.lineTo(26,-48),t.lineTo(26,48),t.lineTo(-20,14),t.lineTo(-50,14),t.closePath(),t.fill(),t.lineWidth=9,t.beginPath(),t.arc(30,0,24,-.9,.9),t.stroke(),t.beginPath(),t.arc(30,0,44,-.9,.9),t.stroke()},.9),Js(i)}},{id:"tikkanan",cat:"peringatan",name:"Tikungan ke Kanan",mean:"Hati-hati, di depan ada tikungan ke kanan. Pelankan kendaraan.",draw:i=>{be(i,"diamond"),Fe(i,Je,t=>{t.lineWidth=18,t.beginPath(),t.moveTo(-22,56),t.lineTo(-22,0),t.quadraticCurveTo(-22,-30,10,-30),t.lineTo(26,-30),t.stroke(),t.beginPath(),t.moveTo(52,-30),t.lineTo(22,-56),t.lineTo(22,-4),t.fill()},.82)}},{id:"tikkiri",cat:"peringatan",name:"Tikungan ke Kiri",mean:"Hati-hati, di depan ada tikungan ke kiri. Pelankan kendaraan.",draw:i=>{be(i,"diamond"),Fe(i,Je,t=>{t.scale(-1,1),t.lineWidth=18,t.beginPath(),t.moveTo(-22,56),t.lineTo(-22,0),t.quadraticCurveTo(-22,-30,10,-30),t.lineTo(26,-30),t.stroke(),t.beginPath(),t.moveTo(52,-30),t.lineTo(22,-56),t.lineTo(22,-4),t.fill()},.82)}},{id:"perempatan",cat:"peringatan",name:"Persimpangan Empat",mean:"Di depan ada perempatan jalan. Hati-hati dan pelan-pelan.",draw:i=>{be(i,"diamond"),Fe(i,Je,t=>{t.lineWidth=18,t.beginPath(),t.moveTo(0,-62),t.lineTo(0,62),t.moveTo(-62,0),t.lineTo(62,0),t.stroke()},.8)}},{id:"tanjakan",cat:"peringatan",name:"Tanjakan Curam",mean:"Di depan jalan menanjak curam. Gunakan tenaga mesin yang cukup.",draw:i=>{be(i,"diamond"),Fe(i,Je,t=>{t.beginPath(),t.moveTo(-56,46),t.lineTo(56,46),t.lineTo(56,-30),t.closePath(),t.fill(),t.save(),t.rotate(-.5),t.translate(10,-40),Bc(t,0,0,.55),t.restore()},.82)}},{id:"turunan",cat:"peringatan",name:"Turunan Curam",mean:"Di depan jalan menurun curam. Pelan-pelan dan jangan ngebut.",draw:i=>{be(i,"diamond"),Fe(i,Je,t=>{t.scale(-1,1),t.beginPath(),t.moveTo(-56,46),t.lineTo(56,46),t.lineTo(56,-30),t.closePath(),t.fill(),t.save(),t.rotate(-.5),t.translate(10,-40),Bc(t,0,0,.55),t.restore()},.82)}},{id:"anak",cat:"peringatan",name:"Hati-hati Anak-anak",mean:"Banyak anak-anak menyeberang, misalnya dekat sekolah. Kendaraan harus pelan-pelan.",walk:!0,draw:i=>{be(i,"diamond"),Fe(i,Je,t=>{ps(t,-20,2,.62),ps(t,22,14,.42)},.95)}},{id:"kereta",cat:"peringatan",name:"Perlintasan Kereta Api",mean:"Di depan ada rel kereta api. Berhenti, lihat, dengar, baru lewat kalau aman.",draw:i=>{be(i,"diamond"),Fe(i,Je,t=>{Zn(t,-36,-50,72,70,10),t.fill(),t.fillStyle=Np,t.fillRect(-26,-40,20,22),t.fillRect(6,-40,20,22),t.fillStyle=Je,t.lineWidth=8,t.beginPath(),t.moveTo(-44,56),t.lineTo(-16,22),t.moveTo(44,56),t.lineTo(16,22),t.moveTo(-34,44),t.lineTo(34,44),t.stroke(),t.beginPath(),t.arc(-18,26,6,0,ke),t.arc(18,26,6,0,ke),t.fill()},.82)}},{id:"lampu",cat:"peringatan",name:"Ada Lampu Lalu Lintas",mean:"Di depan ada lampu lalu lintas. Merah berhenti, kuning hati-hati, hijau jalan.",walk:!0,draw:i=>{be(i,"diamond"),Fe(i,Je,t=>{Zn(t,-22,-56,44,112,10),t.fill(),[["#e63946",-34],["#ffcc1a",0],["#2fbf71",34]].forEach(([e,n])=>{t.fillStyle=e,t.beginPath(),t.arc(0,n,13,0,ke),t.fill()})},.8)}},{id:"awasorang",cat:"peringatan",name:"Awas Penyeberangan Orang",mean:"Di depan banyak orang menyeberang. Kendaraan harus pelan dan berhenti kalau ada yang menyeberang.",walk:!0,draw:i=>{be(i,"diamond"),Fe(i,Je,t=>{ps(t,0,-14,.78);for(let e=0;e<4;e++)t.fillRect(-60+e*32,46,20,16)},.85)}},{id:"licin",cat:"peringatan",name:"Jalan Licin",mean:"Jalan di depan licin. Jangan ngebut dan jangan mengerem mendadak.",draw:i=>{be(i,"diamond"),Fe(i,Je,t=>{Bc(t,0,-10,.7),t.lineWidth=8,t.beginPath(),t.moveTo(-34,40),t.quadraticCurveTo(-20,28,-6,40),t.quadraticCurveTo(8,52,22,40),t.quadraticCurveTo(34,32,40,38),t.stroke()},.85)}},{id:"polisitidur",cat:"peringatan",name:"Polisi Tidur",mean:"Di depan ada gundukan di jalan. Pelankan kendaraan supaya tidak terguncang.",draw:i=>{be(i,"diamond"),Fe(i,Je,t=>{t.beginPath(),t.moveTo(-60,40),t.lineTo(-24,40),t.quadraticCurveTo(0,-14,24,40),t.lineTo(60,40),t.lineTo(60,52),t.lineTo(-60,52),t.closePath(),t.fill(),Bc(t,-2,-16,.45)},.8)}},{id:"sepeda",cat:"perintah",name:"Jalur Sepeda",mean:"Jalur khusus untuk pengendara sepeda.",draw:i=>{be(i,"blue"),Fe(i,"#fff",t=>{t.lineWidth=8,t.beginPath(),t.arc(-38,26,24,0,ke),t.arc(38,26,24,0,ke),t.stroke(),t.beginPath(),t.moveTo(-38,26),t.lineTo(-6,-16),t.lineTo(26,-16),t.lineTo(38,26),t.moveTo(-6,-16),t.lineTo(8,26),t.lineTo(-38,26),t.moveTo(26,-16),t.lineTo(20,-36),t.lineTo(36,-36),t.moveTo(-6,-16),t.lineTo(-10,-30),t.lineTo(-24,-30),t.stroke()},.8)}},{id:"jalurpejalan",cat:"perintah",name:"Jalur Pejalan Kaki",mean:"Jalur khusus untuk orang yang berjalan kaki. Pejalan kaki jalan di sini.",walk:!0,draw:i=>{be(i,"blue"),Fe(i,"#fff",t=>ps(t,-22,2,.78)),Fe(i,"#fff",t=>ps(t,34,14,.5))}},{id:"wajibkiri",cat:"perintah",name:"Wajib Belok Kiri",mean:"Kendaraan harus belok ke kiri di sini.",draw:i=>{be(i,"blue"),Fe(i,"#fff",t=>{t.lineWidth=22,t.beginPath(),t.moveTo(26,56),t.lineTo(26,0),t.quadraticCurveTo(26,-24,0,-24),t.lineTo(-20,-24),t.stroke(),t.beginPath(),t.moveTo(-58,-24),t.lineTo(-20,-58),t.lineTo(-20,10),t.fill()},.85)}},{id:"wajiblurus",cat:"perintah",name:"Wajib Lurus",mean:"Kendaraan harus terus lurus ke depan.",draw:i=>{be(i,"blue"),Fe(i,"#fff",t=>{t.rotate(-Math.PI/2),G1(t,-52,60,24,56)})}},{id:"parkirok",cat:"petunjuk",name:"Tempat Parkir",mean:"Kendaraan boleh parkir di sini.",draw:i=>{be(i,"rect"),uo(i,"P","#fff",150,6)}},{id:"rs",cat:"petunjuk",name:"Rumah Sakit",mean:"Di dekat sini ada rumah sakit, tempat orang sakit dirawat.",walk:!0,draw:i=>{be(i,"rect"),i.save(),i.translate(128,128),i.fillStyle="#fff",i.fillRect(-26,-64,52,128),i.fillRect(-64,-26,128,52),i.fillStyle=Wr,i.fillRect(-12,-50,24,100),i.fillRect(-50,-12,100,24),i.restore()}},{id:"halte",cat:"petunjuk",name:"Halte Bus",mean:"Tempat menunggu bus dan naik bus.",walk:!0,draw:i=>{be(i,"rect"),Fe(i,"#fff",t=>{Zn(t,-62,-50,124,86,14),t.fill(),t.fillStyle=Ks,t.fillRect(-50,-38,36,30),t.fillRect(-8,-38,36,30),t.fillRect(34,-38,18,30),t.fillStyle="#fff",t.beginPath(),t.arc(-34,44,12,0,ke),t.arc(34,44,12,0,ke),t.fill()},.85)}},{id:"sebrang",cat:"petunjuk",name:"Tempat Penyeberangan",mean:"Menyeberang di sini, di zebra cross, dan tunggu lampu hijau untuk pejalan kaki.",walk:!0,draw:i=>{be(i,"rect"),Fe(i,"#fff",t=>{t.beginPath(),t.moveTo(0,-66),t.lineTo(-62,52),t.lineTo(62,52),t.closePath(),t.fill(),t.fillStyle=Ks,ps(t,0,8,.6)},.82),Fe(i,Ks,t=>ps(t,0,10,.6),.82)}},{id:"masjid",cat:"petunjuk",name:"Masjid",mean:"Tempat ibadah umat Islam. Jaga ketenangan di dekat masjid.",walk:!0,draw:i=>{be(i,"rect"),Fe(i,"#fff",t=>{t.beginPath(),t.arc(0,-4,40,Math.PI,0),t.fillRect(-40,-4,80,56),t.fill(),t.fillRect(-4,-62,8,20),t.fillRect(-60,-16,14,68),t.fillRect(46,-16,14,68),t.beginPath(),t.arc(-53,-20,9,0,ke),t.arc(53,-20,9,0,ke),t.fill(),t.fillStyle=Ks,Zn(t,-12,20,24,32,12),t.fill()},.82)}}];oi.forEach((i,t)=>{i.i=t});oi[1].draw=i=>{i.save(),i.translate(128,128),i.fillStyle="#fff",i.beginPath(),i.arc(0,0,124,0,ke),i.fill(),i.fillStyle=Wr,i.beginPath(),i.arc(0,0,114,0,ke),i.fill(),i.fillStyle="#fff",Zn(i,-84,-17,168,34,6),i.fill(),i.restore()};var Xr={larangan:{n:"Rambu Larangan",col:"#d62828",d:"Melarang"},peringatan:{n:"Rambu Peringatan",col:"#e0a800",d:"Mengingatkan"},perintah:{n:"Rambu Perintah",col:"#1f5fbf",d:"Memerintah"},petunjuk:{n:"Rambu Petunjuk",col:"#2a8fd6",d:"Menunjukkan"}},Vr={};function Ou(i,t=256){let e=i.id+t;if(Vr[e])return Vr[e];let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d");if(i.draw(s),t!==256){let r=document.createElement("canvas");return r.width=r.height=t,r.getContext("2d").drawImage(n,0,0,t,t),Vr[e]=r}return Vr[e]=n}function fo(i,t=96){let e="u"+i.id+t;return Vr[e]||(Vr[e]=Ou(i,t).toDataURL("image/png"))}var Ot=i=>document.getElementById(i),kn=(i,t,e)=>Math.max(t,Math.min(e,i)),ms=(i,t,e)=>i+(t-i)*e,W1=i=>{for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i},$s=Ot("c"),li=new Ic({canvas:$s,antialias:!0,powerPreference:"high-performance"}),Xu=Math.min(window.devicePixelRatio||1,1.75),Vi=Xu;li.setPixelRatio(Vi);li.shadowMap.enabled=!0;li.shadowMap.type=ks;li.toneMapping=ja;var ln=new Ma;ln.background=new zt("#bfe3ff");ln.fog=new ya("#bfe3ff",140,330);var un=new hn(58,1,.5,1400);function Xc(){li.setSize(innerWidth,innerHeight,!1),un.aspect=innerWidth/innerHeight,un.updateProjectionMatrix()}addEventListener("resize",Xc);Xc();var Gc=new qa("#dff0ff","#6f9a5a",.95);ln.add(Gc);var Kn=new $a("#fff3d6",2.1);Kn.castShadow=!0;Kn.shadow.mapSize.set(2048,2048);Object.assign(Kn.shadow.camera,{left:-60,right:60,top:60,bottom:-60,near:1,far:220});Kn.shadow.bias=-6e-4;Kn.shadow.normalBias=.04;ln.add(Kn,Kn.target);var jp=new Ze,Qp=[];for(let i=0;i<420;i++){let t=Math.random()*Math.PI*2,e=Math.random()*1.2+.15,n=420;Qp.push(Math.cos(t)*Math.cos(e)*n,Math.sin(e)*n,Math.sin(t)*Math.cos(e)*n)}jp.setAttribute("position",new de(Qp,3));var td=new Ra(jp,new Rr({color:"#ffffff",size:2.2,transparent:!0,opacity:0,fog:!1,depthWrite:!1}));ln.add(td);var ed={pagi:{sky:"#ffd6b0",fog:"#ffe2c6",hs:"#ffe9d6",hg:"#7da36a",hi:.9,sc:"#ffc08a",si:1.7,sp:[-34,34,22],exp:1,night:0},siang:{sky:"#bfe3ff",fog:"#bfe3ff",hs:"#dff0ff",hg:"#6f9a5a",hi:.95,sc:"#fff3d6",si:2.1,sp:[22,60,14],exp:1.05,night:0},sore:{sky:"#ff9a68",fog:"#ffb184",hs:"#ffd0a8",hg:"#80684a",hi:.8,sc:"#ff9450",si:1.6,sp:[38,26,-18],exp:1,night:0},malam:{sky:"#0a1330",fog:"#0a1330",hs:"#5a70b8",hg:"#26324a",hi:.75,sc:"#9fb4ff",si:.9,sp:[-22,52,10],exp:1.1,night:1}},ae={sky:new zt,fog:new zt,hs:new zt,hg:new zt,sc:new zt,hi:1,si:1,exp:1,night:0,sp:new D},t0="siang",po=new zt;function jc(i,t){t0=i;let e=ed[i];[...document.querySelectorAll("[data-tod]")].forEach(n=>n.classList.toggle("on",n.dataset.tod===i));try{localStorage.setItem("rambu.tod",i)}catch{}t&&(ae.sky.set(e.sky),ae.fog.set(e.fog),ae.hs.set(e.hs),ae.hg.set(e.hg),ae.sc.set(e.sc),ae.hi=e.hi,ae.si=e.si,ae.exp=e.exp,ae.night=e.night,ae.sp.set(...e.sp),e0(1))}function e0(i){let t=ed[t0];ae.sky.lerp(po.set(t.sky),i),ae.fog.lerp(po.set(t.fog),i),ae.hs.lerp(po.set(t.hs),i),ae.hg.lerp(po.set(t.hg),i),ae.sc.lerp(po.set(t.sc),i),ae.hi=ms(ae.hi,t.hi,i),ae.si=ms(ae.si,t.si,i),ae.exp=ms(ae.exp,t.exp,i),ae.night=ms(ae.night,t.night,i),ae.sp.lerp(X1.set(...t.sp),i),ln.background.copy(ae.sky),ln.fog.color.copy(ae.fog),Gc.color.copy(ae.hs),Gc.groundColor.copy(ae.hg),Gc.intensity=ae.hi,Kn.color.copy(ae.sc),Kn.intensity=ae.si,li.toneMappingExposure=ae.exp,td.material.opacity=kn((ae.night-.3)/.6,0,1);let e=ae.night;nr&&(nr.intensity=e>.5?220*e:0),Zr&&(Zr.intensity=ms(30,120,e))}var X1=new D,we=8,on=1.9,Oe=224,$e=[],bs=[],qu=[],qc=[],xo=[],n0=[],Si=null,Mi=0,yo=2,Mo=214,Qs=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function i0(i,t){let e=i/on,n=t/on,s=Math.hypot(e,n),r=Qs(12,60,s)*(1-Qs(92,116,s)),[a,o,l,c,u]=xo,h=Math.cos(u)*e+Math.sin(u)*n,d=0;for(let f of n0){let g=(e-f.x)**2+(n-f.z)**2;d+=f.A*Math.exp(-g/(2*f.s*f.s))}return 1.3*r*(3.6*Math.sin(e*.046+a)*Math.sin(n*.05+o)+1.8*Math.sin(h*.07+l)+1*Math.sin((e-n)*.04+c)+d)}function q1(i,t){let e=Math.hypot(i,t)/on;return Qs(12,60,e)*(1-Qs(92,116,e))*(1.5*Math.sin(i*.23+xo[5])*Math.sin(t*.19+xo[6])+.9*Math.sin(i*.11-t*.17+xo[7]))}var vo=null,Yc=8;function Y1(){vo=new Map;for(let i of bs){let t=Math.floor((i[0]+Oe)/Yc)*1e3+Math.floor((i[1]+Oe)/Yc),e=vo.get(t);e||(e=[],vo.set(t,e)),e.push(i)}}function Es(i,t){if(!vo)return 99;let e=Math.floor((i+Oe)/Yc),n=Math.floor((t+Oe)/Yc),s=1e9;for(let r=-2;r<=2;r++)for(let a=-2;a<=2;a++){let o=vo.get((e+r)*1e3+n+a);if(o)for(let l of o){let c=l[0]-i,u=l[1]-t,h=c*c+u*u;h<s&&(s=h)}}return s<1e8?Math.sqrt(s):20}function Z1(i,t){let e=1e9,n=-1;for(let s=0;s<bs.length;s++){let r=bs[s],a=r[0]-i,o=r[1]-t,l=a*a+o*o;l<e&&(e=l,n=qu[s])}return{id:n,d:Math.sqrt(e)}}function Pe(i,t){if(!Si)return 0;let e=(i+Oe)/yo,n=(t+Oe)/yo,s=Math.floor(e),r=Math.floor(n);if(s<0||r<0||s>=Mi||r>=Mi)return 0;let a=e-s,o=n-r,l=Mi+1,c=Si[r*l+s],u=Si[r*l+s+1],h=Si[(r+1)*l+s],d=Si[(r+1)*l+s+1];return(c*(1-a)+u*a)*(1-o)+(h*(1-a)+d*a)*o}function J1(i,t){let e=i.length;for(let n=0;n<e;n++){let s,r,a;if(t)s=i[(n-3+e)%e],r=i[n],a=i[(n+3)%e];else{if(n<3||n>=e-3)continue;s=i[n-3],r=i[n],a=i[n+3]}let o=r[0]-s[0],l=r[1]-s[1],c=a[0]-r[0],u=a[1]-r[1];if(Math.abs(Math.atan2(o*u-l*c,o*c+l*u))>.62)return!1}return!0}function K1(i,t){for(let n of i)if(!J1(n.pts,n.closed))return t&&t.push("turn"),!1;let e=[];i.forEach((n,s)=>n.pts.forEach((r,a)=>e.push({p:r,ri:s,k:a,n:n.pts.length,spoke:!n.closed})));for(let n=0;n<e.length;n++)for(let s=n+1;s<e.length;s++){let r=e[n],a=e[s];if(Math.abs(r.p[0]-a.p[0])>15||Math.abs(r.p[1]-a.p[1])>15||Math.hypot(r.p[0]-a.p[0],r.p[1]-a.p[1])>=15)continue;if(r.ri===a.ri){let c=Math.abs(r.k-a.k);if(r.n-c<c&&(c=r.n-c),c<22)continue;return t&&t.push("self"+r.ri),!1}let o=r.spoke&&(r.k<14||r.k>r.n-15),l=a.spoke&&(a.k<14||a.k>a.n-15);if(!(o||l))return t&&t.push("near"+r.ri+"-"+a.ri),!1}return!0}function Up(i,t,e){let n=i.length,s=[],r=(l,c)=>{let u=c[0]-l[0],h=c[1]-l[1],d=Math.hypot(u,h)||1;return[u/d,h/d,d]},a=(l,c)=>{let u=r(l,c),h=Math.max(1,Math.round(u[2]/2));for(let d=0;d<h;d++)s.push([l[0]+(c[0]-l[0])*d/h,l[1]+(c[1]-l[1])*d/h])},o=[];for(let l=0;l<n;l++){if(!t&&(l===0||l===n-1)){o.push(null);continue}let c=i[l],u=i[(l-1+n)%n],h=i[(l+1)%n],d=r(u,c),f=r(c,h),g=d[0]*f[1]-d[1]*f[0],_=d[0]*f[0]+d[1]*f[1],p=Math.abs(Math.atan2(g,_));if(p<.02){o.push({A:c,B:c,arc:[],phi:p});continue}let m=e*Math.tan(p/2),x=.48*Math.min(d[2],f[2]);m>x&&(m=x);let v=m/Math.tan(p/2),M=[c[0]-d[0]*m,c[1]-d[1]*m],A=[c[0]+f[0]*m,c[1]+f[1]*m],w=g>0?1:-1,y=[M[0]+-d[1]*w*v,M[1]+d[0]*w*v],E=Math.atan2(M[1]-y[1],M[0]-y[0]),B=[],I=Math.max(3,Math.ceil(p*v/1.5));for(let F=1;F<I;F++){let z=E+w*p*F/I;B.push([y[0]+Math.cos(z)*v,y[1]+Math.sin(z)*v])}o.push({A:M,B:A,arc:B,phi:p,r:v})}if(t)for(let l=0;l<n;l++){let c=o[l],u=o[(l-1+n)%n];a(u.B,c.A),s.push(c.A.slice());for(let h of c.arc)s.push(h)}else{let l=i[0];for(let c=1;c<n;c++)if(c===n-1)a(l,i[c]),s.push(i[c].slice());else{let u=o[c];a(l,u.A),s.push(u.A.slice());for(let h of u.arc)s.push(h);l=u.B}}return s}var Te=null;function $1(i){let t=i()<.5?-1:1,e=i()<.5?-1:1,n=d=>[d[0]*t,d[1]*e],s=(77+i()*5)*on,r=(64+i()*3)*on,a=[];a.push({pts:Up([[-s,-r],[s,-r],[s,r],[-s,r]].map(n),!0,26*on),closed:!0});let o=[],l=66;for(let d=0;d<l;d++){let f=d/l*Math.PI*2;o.push([Math.cos(f)*21,Math.sin(f)*21])}a.push({pts:o,closed:!0});let c=(d,f=16*on)=>a.push({pts:Up(d.map(n),!1,f),closed:!1});c([[0,-21],[0,-r]]),c([[21,0],[s,0]]),c([[-21,0],[-s,0]]);{let d=-(.55+i()*.2),f=-(32+i()*5)*on,g=[21*Math.cos(d),21*Math.sin(d)],_=(f-g[1])/Math.sin(d),p=[g[0]+_*Math.cos(d),f];c([[s,f],p,g])}{let d=-(Math.PI-.95-i()*.15),f=-(36+i()*4)*on,g=[21*Math.cos(d),21*Math.sin(d)],_=(f-g[1])/Math.sin(d),p=[g[0]+_*Math.cos(d),f];c([[-s,f],p,g])}let u=(47+i()*1.5)*on,h=22*on;return c([[-s,h],[-48*on,h],[-30*on,u],[30*on,u],[48*on,h],[s,h]],20*on),Te={x:0,z:31*on*e,r:8*on},a}function j1(i){xo=[i()*6.28,i()*6.28,i()*6.28,i()*6.28,i()*6.28,i()*6.28,i()*6.28,i()*6.28],$e=$1(i);{let n=[];console.log("layout",K1($e,n),n.join("|"))}bs=[],qu=[],$e.forEach((n,s)=>n.pts.forEach(r=>{bs.push(r),qu.push(s)})),Y1();let t=i()<.5?-1:1,e=i()<.5?-1:1;n0=[{x:54*t,z:6,A:10+i()*2.5,s:19},{x:-50*t,z:-42*e,A:8+i()*2,s:17},{x:-58*t,z:40*e,A:7+i()*2,s:16}];{let n=$e[3],s=Math.min(n.pts.length-8,Math.round(78/2)),r=n.pts[s],a=n.pts[s+2];Ki=[r[0],r[1]],Vc=Math.atan2(a[0]-r[0],a[1]-r[1])}}function Q1(){Mi=Math.round(Oe*2/yo),Si=new Float32Array((Mi+1)*(Mi+1));let i=Mi+1;for(let t=0;t<=Mi;t++)for(let e=0;e<=Mi;e++){let n=-Oe+e*yo,s=-Oe+t*yo,r=i0(n,s),a=Es(n,s),o=r+q1(n,s)*Qs(6,16,a);if(Te){let l=Math.hypot(n-Te.x,s-Te.z),c=1-Qs(Te.r-2,Te.r+7,l);o=o*(1-c)+-2.6*c}for(let l of qc){let c=Math.hypot(n-l.x,s-l.z);c<l.r+9&&(o=o+(l.h-o)*(1-Qs(l.r,l.r+9,c)))}Si[t*i+e]=o}}var s0=Math.random()*1e9|0,tM=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Fp={toko:{icon:"\u{1F3EA}",name:"Toko",col:"#f6b27e",roof:"#e0674f"},rumah:{icon:"\u{1F3E0}",name:"Rumah",col:"#f7e3a1",roof:"#d9714e"},sekolah:{icon:"\u{1F3EB}",name:"Sekolah",col:"#9fd0f0",roof:"#4f86c6"},rs:{icon:"\u{1F3E5}",name:"Rumah Sakit",col:"#f6f3ec",roof:"#e5484d"},pasar:{icon:"\u{1F6D2}",name:"Pasar",col:"#b5e0a0",roof:"#58a55c"},pabrik:{icon:"\u{1F3ED}",name:"Pabrik",col:"#c9ced6",roof:"#6b7480"},proyek:{icon:"\u{1F3D7}\uFE0F",name:"Proyek",col:"#f2d36b",roof:"#c79a1e"},bengkel:{icon:"\u{1F527}",name:"Bengkel",col:"#d6b8ef",roof:"#8a5fc0"}},Jr=[],Ji=[],wo=[],Ki=[0,15.5],Vc=Math.PI/2,r0=new kt;ln.add(r0);var dn=r0,mo=new De,js=null,Zr=null;function eM(){for(let i of[...dn.children])dn.remove(i),i.traverse(t=>{t.geometry&&!t.geometry.userData.keep&&t.geometry.dispose()});js=null,Zr=null}var Bu={};function nM(i){if(Bu[i])return Bu[i];let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.font='92px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,64,70);let n=new Cn(t);return n.colorSpace=Be,Bu[i]=n}function iM(i,t){let e=new Ar(new Fs({map:nM(i),transparent:!0,depthWrite:!1}));return e.scale.set(t,t,1),e.renderOrder=5,e}function sM(){let t=3072/(Oe*2),e=document.createElement("canvas");e.width=e.height=3072;let n=e.getContext("2d"),s=o=>(o+Oe)*t;n.fillStyle="#8fcf6e",n.fillRect(0,0,3072,3072);for(let o=0;o<6e3;o++){n.fillStyle=Math.random()<.5?"rgba(70,140,60,.22)":"rgba(190,235,130,.25)";let l=3+Math.random()*10;n.fillRect(Math.random()*3072,Math.random()*3072,l,l)}n.fillStyle="#9ed48a",n.beginPath(),n.arc(s(0),s(0),15*t,0,7),n.fill(),n.strokeStyle="#eef0f2",n.lineWidth=.4*t,n.stroke(),Te&&(n.fillStyle="#f0dc96",n.beginPath(),n.arc(s(Te.x),s(Te.z),(Te.r+7)*t,0,7),n.fill());for(let o of qc)n.fillStyle="#d5d9dd",n.fillRect(s(o.x)-o.hx*t-6,s(o.z)-o.hz*t-6,o.hx*2*t+12,o.hz*2*t+12);let r=(o,l)=>{n.beginPath(),o.forEach((c,u)=>u?n.lineTo(s(c[0]),s(c[1])):n.moveTo(s(c[0]),s(c[1]))),l&&n.closePath()};n.lineJoin="round",n.lineCap="round",n.strokeStyle="#d5d9dd",n.lineWidth=(we+3)*t;for(let o of $e)r(o.pts,o.closed),n.stroke();n.strokeStyle="#62707e",n.lineWidth=we*t;for(let o of $e)r(o.pts,o.closed),n.stroke();n.strokeStyle="#ffe27a",n.lineWidth=.34*t,n.setLineDash([3.2*t,3.2*t]),n.lineCap="butt";for(let o of $e)r(o.closed?o.pts:o.pts.slice(7,o.pts.length-7),o.closed),n.stroke();n.setLineDash([]);let a=new Cn(e);return a.colorSpace=Be,a.anisotropy=8,a}function a0(i){let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d");e.fillStyle=i?"#000":"#ffffff",e.fillRect(0,0,128,128);for(let s=0;s<4;s++)for(let r=0;r<4;r++)e.fillStyle=i?(s*7+r*3)%5<3?"#ffe9a8":"#2a2210":"#8fb4d6",e.fillRect(s*32+6,r*32+8,20,16);let n=new Cn(t);return n.wrapS=n.wrapT=Us,n.colorSpace=Be,n}var zc=null,rM=a0(!1),aM=a0(!0),oM=(()=>{let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d");t.fillStyle="#8fcf6e",t.fillRect(0,0,128,128);for(let n=0;n<260;n++)t.fillStyle=Math.random()<.5?"rgba(70,140,60,.25)":"rgba(190,235,130,.25)",t.fillRect(Math.random()*128,Math.random()*128,3,3);let e=new Cn(i);return e.wrapS=e.wrapT=Us,e.colorSpace=Be,e.repeat.set(60,60),e})(),en={box:new _n(1,1,1),cone:new La(1,1,8),cyl:new At(1,1,1,10),sph:new En(1,10,8)};for(let i in en)en[i].userData.keep=!0;var Yu=[];function Op(i,t,e=1){let n=new kt;n.position.set(i,Pe(i,t),t);let s=new Ct(en.cyl,new Ft({color:"#7a5636"}));s.scale.set(.45*e,2*e,.45*e),s.position.y=e,s.castShadow=!0,n.add(s);let r=new Ct(en.cone,new Ft({color:"#2f8a4f",roughness:.9}));r.scale.set(2*e,5*e,2*e),r.position.y=4.2*e,r.castShadow=!0,n.add(r),dn.add(n),Ji.push({x:i,z:t,r:.95*e})}function o0(){eM(),Jr=[],Ji=[],wo=[],Yu.length=0,qc=[],Si=null;let i=tM(s0);j1(i);let t=Object.keys(Fp),e=h=>{let d=h.slice();for(let f=d.length-1;f>0;f--){let g=i()*(f+1)|0;[d[f],d[g]]=[d[g],d[f]]}return d},n=[...e(t),...e(t),...e(t),...e(t),...e(t)].slice(0,70),s=[];for(let h=0;h<14e3&&s.length<n.length;h++){let d=bs[i()*bs.length|0],f=6.2+i()*2.4,g=6.2+i()*2.4,_=i()*6.28,p=we/2+3+Math.max(f,g)*1.45+i()*4,m=d[0]+Math.cos(_)*p,x=d[1]+Math.sin(_)*p,v=Math.hypot(m,x);v<34||Math.abs(m)>198||Math.abs(x)>198||v>206||Math.hypot(m-Te.x,x-Te.z)<Te.r+10||Es(m,x)<we/2+3+Math.hypot(f,g)+.5||s.some(M=>Math.hypot(M.x-m,M.z-x)<26)||s.push({x:m,z:x,hx:f,hz:g,h:i0(m,x),r:Math.hypot(f,g)+2,cx:d[0],cz:d[1]})}qc=s,Q1(),zc&&zc.dispose(),zc=sM();let r=Mi,a=new Fn(Oe*2,Oe*2,r,r),o=a.attributes.position;for(let h=0;h<o.count;h++)o.setZ(h,Si[h]);let l=new Float32Array(o.count*3);for(let h=0;h<o.count;h++){let d=Math.max(0,Math.min(1,(Si[h]+7)/15)),f=.78+.3*d;l[h*3]=f,l[h*3+1]=f,l[h*3+2]=f*(.97+.03*d)}a.setAttribute("color",new Rn(l,3)),a.computeVertexNormals();let c=new Ft({map:oM,roughness:1});for(let[h,d,f,g]of[[0,-(Oe+500),1e3+Oe*2,1e3],[0,Oe+500,1e3+Oe*2,1e3],[-(Oe+500),0,1e3,Oe*2],[Oe+500,0,1e3,Oe*2]]){let _=new Ct(new Fn(f,g),c);_.rotation.x=-Math.PI/2,_.position.set(h,-.03,d),_.receiveShadow=!0,dn.add(_)}let u=new Ct(a,new Ft({map:zc,roughness:.95,vertexColors:!0}));u.rotation.x=-Math.PI/2,u.receiveShadow=!0,dn.add(u);{let h=new Ct(new rs(Te.r+1.6,40),new Ft({color:"#3fb8ee",roughness:.15,metalness:.1,transparent:!0,opacity:.88}));h.rotation.x=-Math.PI/2,h.position.set(Te.x,-.9,Te.z),dn.add(h),Ji.push({x:Te.x,z:Te.z,r:Te.r+.6})}s.forEach((h,d)=>{let f=n[d],g=Fp[f],_=h.x,p=h.z,m=h.h,x=h.hx*2,v=h.hz*2,M=5+i()*3.5+(i()<.25?3:0),A=new Ft({color:g.col,roughness:.85,map:rM,emissive:"#ffd98a",emissiveMap:aM,emissiveIntensity:0});A.map.repeat.set(3,2),Yu.push(A);let w=new Ct(en.box,A);w.scale.set(x,M+2,v),w.position.set(_,m+M/2-1,p),w.castShadow=w.receiveShadow=!0,dn.add(w);let y=new Ct(en.box,new Ft({color:g.roof,roughness:.8}));y.scale.set(x+1.2,.9,v+1.2),y.position.set(_,m+M+.45,p),y.castShadow=!0,dn.add(y);let E=new Ct(en.box,new Ft({color:g.roof,roughness:.8}));E.scale.set(x*.35,1.6,v*.35),E.position.set(_+(i()-.5)*x*.4,m+M+1.7,p+(i()-.5)*v*.4),E.castShadow=!0,dn.add(E);let B=iM(g.icon,8);B.position.set(_,m+M+5.2,p),dn.add(B),Jr.push({x:_,z:p,hx:h.hx,hz:h.hz}),wo.push({type:f,icon:g.icon,name:g.name,x:h.cx,z:h.cz,bx:_,bz:p})}),js=Lp(5),js.position.set(0,0,0),js.rotation.x=.5,dn.add(js),Ji.push({x:0,z:0,r:5.8}),Zr=new Ja("#ffd98a",40,34,1.6),Zr.position.set(0,7,4),dn.add(Zr);for(let h=0;h<8;h++){let d=h/8*Math.PI*2+.4;Op(Math.cos(d)*9.5,Math.sin(d)*9.5,.85+i()*.3)}for(let[h,d]of[[-9,-9],[9,-9],[-9,9],[9,9]]){let f=new Ct(en.cyl,new Ft({color:"#f2a3c0"}));f.scale.set(1.8,.4,1.8),f.position.set(h*.62,.2,d*.62),dn.add(f)}for(let h=0,d=0;h<6e3&&d<460;h++){let f=(i()*2-1)*206,g=(i()*2-1)*206,_=Math.hypot(f,g);_<28||_>208||Es(f,g)<we/2+5||s.some(p=>Math.hypot(p.x-p.x*0-f,p.z-g)<p.r+4)||(Op(f,g,.8+i()*.7),d++)}for(let h=0;h<110;h++){let d=i()*Math.PI*2,f=232+i()*90,g=Math.cos(d)*f,_=Math.sin(d)*f,p=new kt,m=new Ct(en.cone,new Ft({color:"#2f8a4f"}));m.scale.set(2.4,6,2.4),m.position.y=3.5,m.castShadow=!0,p.add(m),p.position.set(g,0,_),dn.add(p)}mM(i),BM()}var bi=(()=>{try{return new Set(JSON.parse(localStorage.getItem("rambu.found")||"[]"))}catch{return new Set}})(),l0=()=>{try{localStorage.setItem("rambu.found",JSON.stringify([...bi]))}catch{}},oe=!1,yn={x:0,z:0,h:0,y:0,pt:0,rl:0},Kr=[],Jn=[];var zu={};function lM(i){if(!zu[i.id]){let t=new Cn(Ou(i,256));t.colorSpace=Be,t.anisotropy=4,zu[i.id]=t}return zu[i.id]}var nd=i=>(i.userData.keep=!0,i),c0=nd(new At(.1,.12,1,8)),Bp=nd(new En(1,12,10)),xs=nd(new _n(1,1,1)),h0=new Ft({color:"#8d96a3",roughness:.6,metalness:.4}),zp=new Ft({color:"#23272e",roughness:.7}),Zc=new Ft({color:"#f4f4f0",roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),gs=(i,t)=>{let e=i.pts[Math.max(0,t-1)],n=i.pts[Math.min(i.pts.length-1,t+1)],s=n[0]-e[0],r=n[1]-e[1],a=Math.hypot(s,r)||1;return[s/a,r/a]},cM=(i,t)=>{let e=i.slice();for(let n=e.length-1;n>0;n--){let s=t()*(n+1)|0;[e[n],e[s]]=[e[s],e[n]]}return e},ku={r:16724016,y:16764970,g:3073658},_s={r:4857117,y:4866592,g:1919539},u0=21;function Qc(i){let t=(Ae+i.off)%u0;return{car:t<9?"g":t<11.5?"y":"r",ped:t>=13&&t<19.5?"g":"r"}}function kp(i,t,e){let n=new kt,s=new Ct(c0,h0);s.scale.set(1,3,1),s.position.y=1.5,n.add(s);let r=new Ar(new Fs({map:lM(i),transparent:!0,depthWrite:!1}));r.scale.set(2.3,2.3,1),r.position.y=3.65,r.renderOrder=4,n.add(r),n.position.set(t,Pe(t,e),e),dn.add(n),Ji.push({x:t,z:e,r:.5});let a={s:i,x:t,z:e,g:n,sp:r,cool:0};return Kr.push(a),a}function Hp(i,t,e){if(Math.hypot(i,t)>Mo-8||Math.hypot(i-Te.x,t-Te.z)<Te.r+3.5||Es(i,t)<we/2+.9||Math.hypot(i-Ki[0],t-Ki[1])<9||Jr.some(n=>Math.abs(n.x-i)<n.hx+1.4&&Math.abs(n.z-t)<n.hz+1.4)||Ji.some(n=>Math.hypot(n.x-i,n.z-t)<n.r+1.3)||Kr.some(n=>Math.hypot(n.x-i,n.z-t)<e))return!1;for(let n of Jn)if(Math.hypot(i-n.x,t-n.z)<7)return!1;return!0}var Ke=we/2+1.7;function d0(i,t=12,e=22){let n=[];return $e.forEach((s,r)=>{let a=s.pts;for(let o=9;o<a.length-9;o+=2){let l=a[o],c=Math.hypot(l[0],l[1]);if(c<34||c>Mo-14||Math.hypot(l[0]-Ki[0],l[1]-Ki[1])<40)continue;let u=gs(s,o-8),h=gs(s,o+8);if(u[0]*h[0]+u[1]*h[1]<.994)continue;let d=gs(s,o);if(Math.abs(Pe(l[0]+d[0]*4,l[1]+d[1]*4)-Pe(l[0]-d[0]*4,l[1]-d[1]*4))/8>.12||Math.hypot(l[0]-Te.x,l[1]-Te.z)<Te.r+8)continue;let g=!0;for(let _=0;_<$e.length&&g;_++)if(_!==r){for(let p of $e[_].pts)if(Math.hypot(p[0]-l[0],p[1]-l[1])<we/2+e){g=!1;break}}!g||Jr.some(_=>Math.abs(_.x-l[0])<_.hx+t&&Math.abs(_.z-l[1])<_.hz+t)||n.push({x:l[0],z:l[1],tx:d[0],tz:d[1],ri:r})}}),cM(n,i)}function hM(i){let t=[];for(let e of d0(i)){if(t.length>=6)break;t.every(n=>Math.hypot(n.x-e.x,n.z-e.z)>75)&&t.push(e)}return t}function Zu(i,t,e,n,s=.09){let r=new kt,a=Pe(i,t),o=Math.atan2(e,n),l=Math.sin(o),c=Math.cos(o),u=Math.cos(o),h=-Math.sin(o);r.position.set(i,a+s,t),r.rotation.order="YXZ";let d=Math.atan2(Pe(i+l*1.8,t+c*1.8)-Pe(i-l*1.8,t-c*1.8),3.6),f=Math.atan2(Pe(i+u*1.2,t+h*1.2)-Pe(i-u*1.2,t-h*1.2),2.4);return r.rotation.set(-d,o,f),dn.add(r),r}var uM=new Ft({color:"#d93a2f",roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),dM=new Ft({color:"#7cc4ff",roughness:.9,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),Gp=["#ff6b6b","#4da3ff","#ffd166","#7bd88f","#c792ea","#ff9f43","#f78fb3"],Vp=["#3b5ba9","#2f3a4a","#6b4f3a","#555b66","#7a3d3d"],Ju=[];function fM(i){i.nx=-i.tz,i.nz=i.tx,i.was=!1,i.last="",i.nextWalk=5+Math.random()*6,i.peds=[];let t=Zu(i.x,i.z,i.tx,i.tz);for(let e=0;e<7;e++){let n=new Ct(xs,Zc);n.scale.set(.62,.06,3.6),n.position.x=(e-3)*1.08,t.add(n)}for(let e of[-1,1]){let n=new Ct(xs,Zc);n.scale.set(we-.6,.06,.5),n.position.z=e*3.2,t.add(n)}if(i.light){let e=n=>new Xn({color:n});i.mats={r:e(_s.r),y:e(_s.y),g:e(_s.g),pr:e(_s.r),pg:e(_s.g)},[[-5.2,-1,-1],[5.2,1,1]].forEach(([n,s,r])=>{let a=s*(we/2+1.5),o=i.x+i.tx*n+i.nx*a,l=i.z+i.tz*n+i.nz*a,c=new kt,u=Math.atan2(r*i.tx,r*i.tz);c.position.set(o,Pe(o,l),l),c.rotation.y=u;let h=new Ct(c0,h0);h.scale.set(1.5,6,1.5),h.position.y=3,c.add(h);let d=new kt;d.position.y=6.3,d.scale.setScalar(1.25),c.add(d);let f=new Ct(xs,zp);f.scale.set(1.3,3.7,.7),d.add(f),[["r",1.2],["y",0],["g",-1.2]].forEach(([p,m])=>{let x=new Ct(Bp,i.mats[p]);x.scale.setScalar(.5),x.position.set(0,m,.42),d.add(x)});let g=new kt;g.position.y=2.7,g.rotation.y=Math.atan2(-s*i.nx,-s*i.nz)-u,c.add(g);let _=new Ct(xs,zp);_.scale.set(1.1,2.3,.6),g.add(_),[["pr",.6],["pg",-.6]].forEach(([p,m])=>{let x=new Ct(Bp,i.mats[p]);x.scale.setScalar(.38),x.position.set(0,m,.36),g.add(x)}),dn.add(c),Ji.push({x:o,z:l,r:.5})})}[-2.6,.1,2.5].forEach((e,n)=>{let s=y0({npc:!0,shirt:Gp[Math.random()*Gp.length|0],pants:Vp[Math.random()*Vp.length|0],scale:.5+Math.random()*.08});ln.add(s.group),Ju.push(s);let r=n%2?1:-1;i.peds.push({k:s,u:e,dir:r,v:-r*Ke,phase:"wait",d0:Math.random()*.8,hold:0,wx:i.x,wz:i.z,up:0})})}function pM(i){if(!i.light)return;let t=Qc(i),e=t.car+t.ped;if(e!==i.last){i.last=e;for(let n of["r","y","g"])i.mats[n].color.setHex(t.car===n?ku[n]:_s[n]);i.mats.pr.color.setHex(t.ped==="r"?ku.r:_s.r),i.mats.pg.color.setHex(t.ped==="g"?ku.g:_s.g)}}function mM(i){for(let u of Ju)ln.remove(u.group);Ju.length=0,Kr=[],So=[],Yr=[],Jn=hM(i),Jn.forEach((u,h)=>{u.light=h<3,u.off=h*7.3,fM(u)});let t=u=>oi.find(h=>h.id===u),e=(u,h,d)=>[u.x+u.tx*h+u.nx*d,u.z+u.tz*h+u.nz*d],n=(u,h,d,f=9)=>Hp(h,d,f)?kp(t(u),h,d):null,s=new Set,r=(u,h)=>(h&&s.add(u),h);Jn.forEach(u=>{for(let[h,d]of[[-20,-1],[20,1]]){let f=e(u,h,d*Ke);r("awasorang",n("awasorang",f[0],f[1]))}for(let[h,d]of[[-9,-1],[9,1]]){let f=e(u,h,d*Ke);r(u.light?"lampu":"sebrang",n(u.light?"lampu":"sebrang",f[0],f[1],5))}if(u.light)for(let[h,d]of[[-46,-1],[46,1]]){let f=e(u,h,d*Ke);r("lampu",n("lampu",f[0],f[1]))}}),$e.forEach((u,h)=>{if(u.closed)return;let d=u.pts,f=d.length;for(let g of[0,1]){let _=g?f-1:0,p=d[_],m=1e9;for(let Z=0;Z<$e.length;Z++)if(Z!==h)for(let et of $e[Z].pts)m=Math.min(m,Math.hypot(et[0]-p[0],et[1]-p[1]));if(m>5)continue;let x=g?-1:1,v=Z=>{let et=0,nt=_;for(;et<Z&&nt+x>=0&&nt+x<f;)et+=Math.hypot(d[nt+x][0]-d[nt][0],d[nt+x][1]-d[nt][1]),nt+=x;return d[nt]},M=v(13),A=Math.hypot(p[0]-M[0],p[1]-M[1])||1,w=(p[0]-M[0])/A,y=(p[1]-M[1])/A,E=y,B=-w;if(Math.hypot(M[0]-Ki[0],M[1]-Ki[1])<12)continue;let I=M[0]+E*Ke,F=M[1]+B*Ke,z=n("stop",I,F,4),q=Zu(M[0],M[1],w,y),L=new Ct(xs,Zc);L.scale.set(we/2-.3,.06,.5),L.position.x=we/4,q.add(L),So.push({x:M[0],z:M[1],dx:w,dz:y,lx:E,lz:B,min:99,armed:!1,so:z});let G=v(44),J=Math.hypot(p[0]-G[0],p[1]-G[1])||1,X=(p[0]-G[0])/J,ot=(p[1]-G[1])/J;n("perempatan",G[0]+ot*Ke,G[1]-X*Ke)}}),$e.forEach((u,h)=>{let d=u.pts,f="kec"+m0[h],g=0,_=22;for(let p=1;p<d.length;p++)if(g+=Math.hypot(d[p][0]-d[p-1][0],d[p][1]-d[p-1][1]),g>=_){_+=150;let[m,x]=gs(u,p),v=d[p];for(let M of[1,-1])n(f,v[0]-x*M*Ke,v[1]+m*M*Ke,7)}});let a=d0(i,6,18).filter(u=>Jn.every(h=>Math.hypot(h.x-u.x,h.z-u.z)>45)&&So.every(h=>Math.hypot(h.x-u.x,h.z-u.z)>40)),o=["parkir","bay","berhenti","bay","parkir","berhenti","bay","parkir"];for(let u of o){let h=a.find(p=>Yr.every(m=>Math.hypot(m.x-p.x,m.z-p.z)>60));if(!h)break;a.splice(a.indexOf(h),1);let d=h.tz,f=-h.tx,g=Zu(h.x,h.z,h.tx,h.tz),_=u==="bay"?7:16;if(u==="bay"){let p=new Ct(xs,dM);p.scale.set(2.4,.05,_*2),p.position.x=we/2-.8,g.add(p);for(let x of[-1,1]){let v=new Ct(xs,Zc);v.scale.set(2.4,.06,.25),v.position.set(we/2-.8,.01,x*_),g.add(v)}let m=[h.x+d*Ke,h.z+f*Ke];r("parkirok",n("parkirok",m[0],m[1]+0,4)),Yr.push({kind:"bay",x:h.x,z:h.z,tx:h.tx,tz:h.tz,lx:d,lz:f,hl:_,v0:we/2-.8,t:0})}else{let p=new Ct(xs,uM);p.scale.set(.35,.05,_*2),p.position.x=we/2-.2,g.add(p);for(let m of[-1,1]){let x=[h.x+h.tx*m*(_-2)+d*Ke,h.z+h.tz*m*(_-2)+f*Ke];r(u,n(u,x[0],x[1],4))}Yr.push({kind:u,x:h.x,z:h.z,tx:h.tx,tz:h.tz,lx:d,lz:f,hl:_,t:0})}}let l=[];$e.forEach((u,h)=>{let d=u.pts,f=d.length,g=8;for(let _=g*2;_<f-g*2;_+=3){let p=gs(u,_-g),m=gs(u,_+g),x=p[0]*m[1]-p[1]*m[0],v=p[0]*m[0]+p[1]*m[1];Math.abs(x)>.45&&v>0&&!l.some(A=>Math.hypot(A.x-d[_][0],A.z-d[_][1])<70)&&l.push({x:d[_][0],z:d[_][1],i:_,rd:u,cr:x,k:"curve"});let M=(Pe(d[_+g][0],d[_+g][1])-Pe(d[_-g][0],d[_-g][1]))/(2*g*2);Math.abs(M)>.1&&!l.some(A=>Math.hypot(A.x-d[_][0],A.z-d[_][1])<70)&&l.push({x:d[_][0],z:d[_][1],i:_,rd:u,sl:M,k:"slope"})}});for(let u of l.slice(0,14)){let h=u.rd.pts;for(let d of[1,-1]){let f=kn(u.i-d*14,1,h.length-2),[g,_]=gs(u.rd,f),p=g*d,m=_*d,x=h[f],v=m,M=-p,A=u.k==="curve"?u.cr*d>0?"tikkiri":"tikkanan":u.sl*d>0?"tanjakan":"turunan";r(A,n(A,x[0]+v*Ke,x[1]+M*Ke,12))}}let c=oi.filter(u=>!s.has(u.id)&&!/^kec/.test(u.id)&&!["stop","parkir","berhenti"].includes(u.id));for(let u of[60,40,26,16]){for(let h=0;h<2500&&c.length;h++){let d=i()*$e.length|0,f=$e[d],g=2+(i()*(f.pts.length-4)|0),[_,p]=gs(f,g),m=i()<.5?-1:1,x=f.pts[g],v=x[0]-p*m*Ke,M=x[1]+_*m*Ke;Hp(v,M,u)&&kp(c.splice(i()*c.length|0,1)[0],v,M)}if(!c.length)break}}var Ku=null;function Wp(){try{let i=speechSynthesis.getVoices();Ku=i.find(t=>/^id[-_]/i.test(t.lang))||i.find(t=>/^in[-_]ID/i.test(t.lang))||null}catch{}}"speechSynthesis"in window&&(Wp(),speechSynthesis.onvoiceschanged=Wp);function id(i){if(!(!Ku||xe.muted))try{speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(i);t.lang="id-ID",t.voice=Ku,t.rate=.88,t.pitch=1.15,speechSynthesis.speak(t)}catch{}}var Xp=0,f0=-9;function p0(i,t){f0=Ae;let e=Ot("scard"),n=Xr[i.cat];Ot("scImg").src=fo(i,128),Ot("scCat").textContent=n.n,Ot("scCat").style.background=n.col,Ot("scName").textContent=i.name,Ot("scMean").textContent=i.mean,e.classList.add("show"),clearTimeout(Xp),Xp=setTimeout(()=>e.classList.remove("show"),t?9e3:6500),e._s=i,id(`${i.name}. ${i.mean}`),bi.has(i.id)||(bi.add(i.id),l0(),Ts(`\u{1F4D6} Rambu baru! ${bi.size}/${oi.length}`))}function gM(){if(Ei!=="play"||Ae-f0<5)return;let i=oe?9:26,t=Math.sin(N.h),e=Math.cos(N.h);for(let n of Kr){if(n.cool>Ae||bi.has(n.s.id))continue;let s=n.x-N.x,r=n.z-N.z,a=Math.hypot(s,r);if(a<i&&(a<8||(s*t+r*e)/a>.6)){n.cool=Ae+60,p0(n.s,!1);break}}}var m0=[70,30,40,40,40,50,50,40],er=100,th=0,g0=0,$u=0,Ao=!0,So=[],Yr=[],Zi=40,go=0,bo=!1,Eo={},Hu={},ju=i=>Math.abs(i)*3.6;function _0(){er=100,th=0,g0=0,Ao=!0;for(let i in Eo)delete Eo[i];_M()}function _M(){clearTimeout($u),Ot("police").classList.remove("on"),Ot("vio").classList.remove("on")}function Wi(i,t,e,n){if(Ei!=="play"||Ae-(Eo[i]===void 0?-99:Eo[i])<7)return!1;Eo[i]=Ae,er=Math.max(0,er-e),th++,Ao=!0;let s=n?oi.find(a=>a.id===n):null;Ot("vioT").textContent=t;let r=Ot("vioImg");return s?(r.src=fo(s,96),r.style.display="",bi.has(s.id)||(bi.add(s.id),l0())):r.style.display="none",Ot("police").classList.add("on"),Ot("vio").classList.remove("on"),Ot("vio").offsetWidth,Ot("vio").classList.add("on"),xe.init(),xe.siren(!0,"polisi"),clearTimeout($u),$u=setTimeout(()=>{Ot("police").classList.remove("on"),Ot("vio").classList.remove("on"),xe.siren(ys,Ie.opt.siren)},4300),id("Kamu melanggar lalu lintas. "+t),!0}function kc(i,t,e){Ei!=="play"||Ae-(Hu[i]===void 0?-99:Hu[i])<8||(Hu[i]=Ae,er=Math.min(100,er+e),g0++,Ao=!0,Ts(`\u2705 ${t}${e?" +"+e:""}`),xe.beep(740,.1,"triangle",.2),setTimeout(()=>xe.beep(990,.14,"triangle",.2),100))}var xM=null,yM=[];function MM(){}function x0(){return[]}function vM(){}function SM(){Ts("\u{1F6A6} Patuhi lampu, STOP, zebra cross, batas kecepatan & dilarang parkir!")}function bM(i){for(let t of Jn){if(Math.abs(t.x-N.x)>140||Math.abs(t.z-N.z)>140)continue;let e=(Ae+t.off)%u0,n=!1;t.light||Ae>t.nextWalk&&t.peds.every(s=>s.phase==="wait")&&(n=!0,t.nextWalk=Ae+11+Math.random()*9);for(let s of t.peds){s.phase==="wait"?(n?(s.phase="walk",s.delay=s.d0):t.light&&e>=13+s.d0&&e<14.2&&(s.phase="walk"),n&&s.phase==="walk"&&(s.hold=s.d0)):s.phase==="walk"?s.hold>0?s.hold-=i:(s.v+=s.dir*1.9*i,s.k.ph+=i*6.5,s.dir*s.v>=Ke&&(s.v=s.dir*Ke,s.phase="wait",s.dir=-s.dir)):s.phase==="down"&&Ae>s.up&&(s.phase="wait",s.k.group.rotation.x=0);let r=t.x+t.tx*s.u+t.nx*s.v,a=t.z+t.tz*s.u+t.nz*s.v,o=s.phase==="walk"&&!(s.hold>0),l=o?Math.sin(s.k.ph)*.8:0;s.k.legL.rotation.x=l,s.k.legR.rotation.x=-l,s.k.armL.rotation.x=-l*.9,s.k.armR.rotation.x=l*.9,s.wx=r,s.wz=a,s.k.group.position.set(r,Pe(r,a)+(o?Math.abs(Math.sin(s.k.ph))*.05:0),a),s.k.group.rotation.y=Math.atan2(t.nx*s.dir,t.nz*s.dir),s.k.group.rotation.x=s.phase==="down"?-1.45:0}}}function EM(i){if(Ei!=="play")return;let t=oe?0:eh/2,e=N.x+Math.sin(N.h)*t,n=N.z+Math.cos(N.h)*t,s=Math.abs(N.sp);for(let r of Jn){if(Math.abs(r.x-N.x)>60||Math.abs(r.z-N.z)>60){r.was=!1;continue}let a=e-r.x,o=n-r.z,l=a*r.tx+o*r.tz,c=a*r.nx+o*r.nz,u=Math.abs(c)<we/2+.4&&Math.abs(l)<3.3;if(u&&!r.was){r.was=!0;let h=r.light?Qc(r):{car:"g",ped:"g"};oe?r.light&&h.ped!=="g"?Wi("red"+r.x,"Menyeberang saat lampu pejalan kaki merah",8,"lampu"):r.light&&kc("gr","Menyeberang saat lampu hijau",2):r.light&&h.car==="r"&&s>.3?Wi("red"+r.x,"Menerobos lampu merah",12,"lampu"):r.peds.some(d=>d.phase==="walk"&&Math.abs(d.v)<we/2+1.2)&&s>1.5?Wi("yield"+r.x,"Tidak mengalah pada pejalan kaki di zebra cross",10,"sebrang"):r.light&&h.car==="g"&&s>2&&kc("green","Lewat saat lampu hijau",1)}else u||(r.was=!1);if(!oe)for(let h of r.peds){if(h.phase!=="walk"||h.hold>0)continue;Math.hypot(h.wx-N.x,h.wz-N.z)<1.5+M0*.5&&s>1&&(h.phase="down",h.up=Ae+3,N.sp*=.3,Wi("hit","Menabrak pejalan kaki!",25,"awasorang"))}}if(oe)Ae-qp>16&&Es(N.x,N.z)<we/2-1&&!Jn.some(r=>Math.hypot(N.x-r.x,N.z-r.z)<10)&&(qp=Ae,Wi("jay","Menyeberang bukan di zebra cross",6,"sebrang"));else{for(let l of So){let c=e-l.x,u=n-l.z,h=c*l.dx+u*l.dz,d=c*l.lx+u*l.lz;Math.abs(d)<we/2+1&&h>-14&&h<0?(l.armed=!0,l.min=Math.min(l.min,s)):l.armed&&Math.abs(d)<we/2+1&&h>=0&&h<8?(l.armed=!1,l.min>1.3?Wi("stop"+l.x,"Tidak berhenti di rambu STOP",10,"stop"):kc("stop","Berhenti di rambu STOP dengan benar",3),l.min=99):l.armed&&(h<-14.5||h>8||Math.abs(d)>we/2+2)&&(l.armed=!1,l.min=99)}let r=Z1(N.x,N.z);bo=r.d<we/2+6,bo&&(Zi=m0[r.id]||40),bo&&ju(N.sp)>Zi*1.1+3?(go+=i,go>1.5&&(Wi("speed",`Melebihi batas kecepatan ${Zi} km/jam`,6,"kec"+Zi),go=.7)):go=Math.max(0,go-i*2);let a=s<.3,o=Es(N.x,N.z);for(let l of Yr){if(Math.abs(l.x-N.x)>40||Math.abs(l.z-N.z)>40){l.t=0;continue}let c=N.x-l.x,u=N.z-l.z,h=c*l.tx+u*l.tz,d=c*l.lx+u*l.lz;if(l.kind==="bay"){let f=Math.abs(h)<l.hl-.8&&Math.abs(d-l.v0)<1.6;f&&a?(l.t+=i,l.t>2&&(kc("bay","Parkir rapi di tempat parkir",5),l.t=-6)):!f&&l.t>-5&&(l.t=0)}else{let f=Math.abs(h)<l.hl&&o<we/2+3.5;f&&a?(l.t+=i,l.t>(l.kind==="parkir"?4:1.6)&&(Wi("z"+l.x,l.kind==="parkir"?"Parkir di area dilarang parkir":"Berhenti di area dilarang berhenti",8,l.kind),l.t=-4)):!f&&l.t>-3&&(l.t=0)}}}}var qp=-99;function TM(){Ao&&(Ao=!1,Ot("lvl").textContent=`\u2B50 ${er} poin`,Ot("stars").textContent=`\u{1F6A8} ${th}`,Ot("obj").textContent="");let i=Ot("spd"),t=Math.round(ju(N.sp)),e=!oe&&bo&&t>Zi*1.1+3;i.firstElementChild.textContent=oe?Math.round(ju(N.sp)):t,i.classList.toggle("over",e);let n=Ot("lim");oe||!bo?n.style.display="none":(n.style.display="",n._n!==Zi&&(n._n=Zi,n.src=fo(oi.find(s=>s.id==="kec"+Zi),96)))}function wM(){let i=Ot("tlight"),t=null,e=1e9;for(let a of Jn){if(!a.light)continue;let o=Math.hypot(N.x-a.x,N.z-a.z);o<e&&(e=o,t=a)}if(!t||e>60||Ei==="win"){i.classList.remove("show");return}let n=Qc(t),s=oe?n.ped:n.car,r=oe?s==="g"?["\u{1F7E2}","Boleh seberang"]:["\u{1F534}","Tunggu"]:s==="g"?["\u{1F7E2}","Jalan"]:s==="y"?["\u{1F7E1}","Hati-hati"]:["\u{1F534}","Berhenti"];i.className="show "+s,i.textContent=`${r[0]} ${r[1]}`}function y0(i={}){let t=new kt,e=g=>new Ft({color:g,roughness:.8}),n=e("#f1c9a0"),s=e(i.shirt||"#ff6b6b"),r=e(i.pants||"#3b5ba9"),a=e("#2b1d16"),o=e("#ffd166"),l=e("#f4f4f4"),c=(g,_,p,m,x,v,M,A,w)=>{let y=new Ct(_,p);return y.position.set(m,x,v),y.scale.set(M,A,w),y.castShadow=!0,g.add(y),y};c(t,en.box,s,0,1.55,0,.9,1,.55),c(t,en.sph,n,0,2.55,0,.5,.52,.5),c(t,en.sph,a,0,2.72,-.06,.54,.4,.54),c(t,en.box,o,0,1.6,-.45,.7,.8,.3),c(t,en.sph,e("#222"),-.17,2.6,.42,.06,.06,.06),c(t,en.sph,e("#222"),.17,2.6,.42,.06,.06,.06);let u=g=>{let _=new kt;return _.position.set(g,1.05,0),c(_,en.box,r,0,-.45,0,.34,.9,.34),c(_,en.box,l,0,-.95,.08,.38,.2,.55),t.add(_),_},h=g=>{let _=new kt;return _.position.set(g,1.95,0),c(_,en.box,s,0,-.2,0,.24,.5,.24),c(_,en.box,n,0,-.62,0,.2,.36,.2),t.add(_),_},d={group:t,legL:u(-.22),legR:u(.22),armL:h(-.58),armR:h(.58),ph:0},f=new Ct(new Va(1.5,1.9,32),new Xn({color:"#38bdf8",transparent:!0,opacity:.85,side:wn,depthWrite:!1}));return f.rotation.x=-Math.PI/2,f.position.y=.12,i.npc||t.add(f),t.scale.setScalar(i.scale||.56),d}var zn=y0();ln.add(zn.group);zn.group.visible=!1;var Ie=new Fc;ln.add(Ie.group);var nr=new Za("#fff0c8",0,46,.62,.55,1.2);nr.position.set(0,1.4,1.5);nr.target.position.set(0,0,14);Ie.group.add(nr,nr.target);var eh=4.6,M0=1.9,Ss=0,Xi=1,v0=[{o:0,r:1.3}],ys=!1;function S0(){Ie.group.scale.setScalar(1),Ie.group.rotation.set(0,0,0),Ie.group.position.set(0,0,0),Ie.group.updateMatrixWorld(!0);let i=new Wn().setFromObject(Ie.body),t=i.max.z-i.min.z,e=i.max.x-i.min.x;Xi=Math.min(1,5.2/t,2.7/e),Ie.group.scale.setScalar(Xi),eh=t*Xi,M0=e*Xi;let n=t*Xi,s=e*Xi,r=Math.max(.9,s/2*.95),a=(i.max.z+i.min.z)/2*Xi,o=Math.max(0,n/2-r);v0=o<.3?[{o:a,r}]:[{o:a-o,r},{o:a,r},{o:a+o,r}],nr.position.set(0,1.4/Xi,i.max.z-.3)}function sd(i,t){Ss=i,Ie.setType(An[i].id),S0(),ys=!1,xe.siren(!1),Ot("btnSiren").classList.remove("on");try{localStorage.setItem("rambu.veh",An[i].id)}catch{}HM(),RM(),wo.length&&(oe||nh(),void 0)}var AM=["#ee8b86","#f6b27e","#f7da7a","#8fcf9e","#7cc9d4","#86b6ec","#b69be0","#f2a3c0","#f6f3ec","#a9b9ba","#555b66","#b2d57a"];function b0(){xe.init(),Ie.opt.siren==="none"&&(Ie.set("siren","kuning"),S0(),Ts("Sirine dipasang \u{1F6A8}")),ys=!ys,xe.siren(ys,Ie.opt.siren),Ot("btnSiren").classList.toggle("on",ys)}function RM(){let i=Ot("feats");i.innerHTML="";let t=(Ie.def.feats||[]).map((e,n)=>({f:e,i:n})).filter(e=>e.f.id!=="spray");Ot("featsSec").style.display=t.length?"":"none",t.forEach(({f:e,i:n})=>{let s=document.createElement("button");s.className="pb",s.innerHTML=`<span class="e">${e.icon}</span><span class="t">${e.name.split(" / ")[0].replace(/ \/.*/,"")}</span>`,s.addEventListener("click",()=>{xe.init();let r=Ie.toggle(n);e.id==="music"&&xe.jingle(!!Ie.st.music),s.classList.toggle("on",Ie.featOn(n)),r&&Ts(r)}),i.appendChild(s)})}var N={x:0,z:0,y:0,h:0,sp:0,steer:0,pt:0,rl:0},yi=0,_o=0,tr=0,Ei="play",CM=0,Yp=!1,Ae=0,Ms=!1,vs=1,Jc=0,Kc=0,Zp=0,To=0,Hn={},qi={x:0,y:0};function nh(){N.h=Vc;let i=Math.cos(Vc),t=-Math.sin(Vc);N.x=Ki[0]+i*we/4,N.z=Ki[1]+t*we/4,N.y=Pe(N.x,N.z),yi=N.y+3,N.pt=0,N.rl=0,N.sp=0,N.steer=0,N.gas=0,_o=N.h,Jc=N.x,Kc=N.z}function rd(i=!0){i&&(s0=Math.random()*1e9|0),oe&&(oe=!1,document.body.classList.remove("walk","mdWalk"),zn.group.visible=!1,Ot("mdDrive").classList.add("on"),Ot("mdWalk").classList.remove("on"),Ot("btnMode").querySelector(".e").textContent="\u{1F697}"),o0(),nh(),Yi.length=0,vi.count=0,_0()}function PM(){let i=(Hn.KeyD||Hn.ArrowRight?1:0)-(Hn.KeyA||Hn.ArrowLeft?1:0),t=(Hn.KeyS||Hn.ArrowDown?1:0)-(Hn.KeyW||Hn.ArrowUp?1:0);return!i&&!t&&(i=qi.x,t=qi.y,Math.abs(i)<.12&&(i=0),Math.abs(t)<.12&&(t=0)),[i,t]}var IM=[{o:0,r:.5}],E0={balap:38,mobil:27,polisi:33,jeep:24,bus:19,truk:18,pemadam:20,ambulans:27,traktor:9,ekskavator:7,molen:16,derek:20,angkot:21,bustingkat:18,pickup:25,sampah:15,eskrim:20},LM={balap:11,mobil:7.5,polisi:9,bus:3.6,truk:3.2,pemadam:3.8,ambulans:6,traktor:3,ekskavator:2.5,molen:3,derek:4,angkot:5,bustingkat:3.4,pickup:6,sampah:3.2,eskrim:5,jeep:6.5};function DM(i){let t=0,e=0;Ei==="play"&&([t,e]=PM());let n=kn(-e,-1,1),s=kn(t,-1,1),r=An[Ss].id;if(N.gas=n,oe){let c=n>0?3.4*n:n*1.5;N.sp+=(c-N.sp)*Math.min(1,7*i),N.h-=s*2.7*i,N.steer=0}else{let c=E0[r]||24,u=LM[r]||6,h=Es(N.x,N.z)>we/2+2.4,d=c*(h?.5:1),f=Math.sin(N.h),g=Math.cos(N.h),_=kn((Pe(N.x+f*2.5,N.z+g*2.5)-Pe(N.x-f*2.5,N.z-g*2.5))/5,-.4,.4),p;n>.05?p=u*n*kn(1-N.sp/d,-.5,1):n<-.05?p=N.sp>.4?17*n:-u*.5*-n*kn(1+N.sp/(d*.28),0,1):p=-Math.sign(N.sp)*(1.5+.011*N.sp*N.sp),p-=9.8*.55*_,N.sp>d&&(p-=8),h&&n<=.05&&(p-=Math.sign(N.sp)*2.5);let m=N.sp;N.sp+=p*i,n>-.05&&n<.05&&(Math.abs(N.sp)<.3||m*N.sp<0)&&(N.sp=0),N.sp<-d*.28&&(N.sp=-d*.28);let x=ms(.62,.09,kn(Math.abs(N.sp)/30,0,1));N.steer+=(s-N.steer)*Math.min(1,8*i),N.h-=N.sp/Math.max(2.4,eh*.62)*Math.tan(N.steer*x)*i}Math.abs(N.sp)>.3&&(Yp=!0);let a=Math.max(1,Math.ceil(Math.abs(N.sp)*i/.35)),o=i/a,l=0;for(let c=0;c<a;c++){N.x+=Math.sin(N.h)*N.sp*o,N.z+=Math.cos(N.h)*N.sp*o;for(let u=0;u<2;u++)for(let h of oe?IM:v0){let d=N.x+Math.sin(N.h)*h.o,f=N.z+Math.cos(N.h)*h.o;for(let g of Jr){if(Math.abs(g.x-d)>g.hx+4||Math.abs(g.z-f)>g.hz+4)continue;let _=kn(d,g.x-g.hx,g.x+g.hx),p=kn(f,g.z-g.hz,g.z+g.hz),m=d-_,x=f-p,v=Math.hypot(m,x);if(v<h.r){v<1e-4&&(m=N.x-g.x,x=N.z-g.z,v=Math.hypot(m,x)||1);let M=h.r-v+.001;N.x+=m/v*M,N.z+=x/v*M,l=Math.max(l,M)}}if(oe)for(let g of[-1.3,1.3]){let _=yn.x+Math.sin(yn.h)*g,p=yn.z+Math.cos(yn.h)*g,m=d-_,x=f-p,v=Math.hypot(m,x),M=h.r+1.2;if(v<M&&v>1e-4){let A=M-v+.001;N.x+=m/v*A,N.z+=x/v*A}}for(let g of Ji){if(Math.abs(g.x-d)>5||Math.abs(g.z-f)>5)continue;let _=d-g.x,p=f-g.z,m=Math.hypot(_,p),x=h.r+g.r;if(m<x&&m>1e-4){let v=x-m+.001;N.x+=_/m*v,N.z+=p/m*v,l=Math.max(l,v)}}}}{let c=Math.hypot(N.x,N.z);c>Mo&&(N.x*=Mo/c,N.z*=Mo/c,l=Math.max(l,.05),N.sp*=.9)}l>.02&&(N.sp>5&&Ae-Zp>.35&&(xe.thud(N.sp/25),Zp=Ae),N.sp*=Math.exp(-5*i)),Yp&&Ei==="play"&&(CM+=i)}var T0=360,Yi=[],vi=new Aa(new En(.22,6,5),new Xn({color:"#ffffff"}),T0);vi.count=0;vi.frustumCulled=!1;ln.add(vi);var NM=new zt;function UM(i,t,e,n,s,r,a,o,l=1,c=12){Yi.length<T0&&Yi.push({x:i,y:t+Pe(i,e),z:e,vx:n,vy:s,vz:r,life:a,max:a,c:new zt(o),s:l,g:c})}function FM(i,t,e){let n=Math.random();for(let s=0;s<36;s++){let r=Math.random()*Math.PI*2,a=Math.acos(2*Math.random()-1),o=6+Math.random()*7,l=NM.setHSL((n+Math.random()*.12)%1,.9,.62).getStyle();UM(i,t,e,Math.sin(a)*Math.cos(r)*o,Math.cos(a)*o*.8+4,Math.sin(a)*Math.sin(r)*o,1.3+Math.random()*.8,l,1.1)}}function OM(i){for(let t=Yi.length-1;t>=0;t--){let e=Yi[t];e.life-=i,e.life<=0?Yi.splice(t,1):(e.vy-=e.g*i,e.x+=e.vx*i,e.y=Math.max(.05,e.y+e.vy*i),e.z+=e.vz*i)}vi.count=Yi.length,Yi.forEach((t,e)=>{mo.position.set(t.x,t.y,t.z),mo.rotation.set(0,0,0),mo.scale.setScalar(t.s*Math.max(.15,Math.min(1,t.life/t.max*1.5))),mo.updateMatrix(),vi.setMatrixAt(e,mo.matrix),vi.setColorAt(e,t.c)}),Yi.length&&(vi.instanceMatrix.needsUpdate=!0,vi.instanceColor&&(vi.instanceColor.needsUpdate=!0))}var Gu=0;var $c=Ot("mini"),ce=$c.getContext("2d"),Wc=document.createElement("canvas");function BM(){Wc.width=Wc.height=360;let t=Wc.getContext("2d"),e=360/(Oe*2),n=360/2,s=t.createImageData(360,360);for(let a=0;a<360;a++)for(let o=0;o<360;o++){let l=(o-n)/e,c=(a-n)/e,u=Pe(l,c),h=Math.max(0,Math.min(1,(u+10)/22)),d=(a*360+o)*4;s.data[d]=120+h*90,s.data[d+1]=190+h*26-(1-h)*30,s.data[d+2]=96+h*70,s.data[d+3]=255}t.putImageData(s,0,0),t.lineJoin="round",t.lineCap="round";let r=(a,o)=>{t.beginPath(),a.forEach((l,c)=>c?t.lineTo(n+l[0]*e,n+l[1]*e):t.moveTo(n+l[0]*e,n+l[1]*e)),o&&t.closePath()};t.strokeStyle="#eef0f2",t.lineWidth=we*e*1.9+2;for(let a of $e)r(a.pts,a.closed),t.stroke();t.strokeStyle="#5e6f7d",t.lineWidth=we*e*1.9;for(let a of $e)r(a.pts,a.closed),t.stroke();Te&&(t.fillStyle="#4cc0f0",t.beginPath(),t.arc(n+Te.x*e,n+Te.z*e,(Te.r+1.5)*e,0,7),t.fill()),t.font="24px sans-serif",t.textAlign="center",t.textBaseline="middle";for(let a of wo)t.fillText(a.icon,n+a.bx*e,n+a.bz*e);t.fillText("\u{1F3A1}",n,n),$c.width=$c.height=360}function zM(){let i=$c.width,t=i/(Oe*2),e=i/2;ce.clearRect(0,0,i,i),ce.drawImage(Wc,0,0),ce.font="20px sans-serif",ce.textAlign="center",ce.textBaseline="middle";for(let s of Jn)ce.fillText("\u{1F993}",e+s.x*t,e+s.z*t);for(let s of Kr)ce.fillStyle=Xr[s.s.cat].col,ce.beginPath(),ce.arc(e+s.x*t,e+s.z*t,2.6,0,7),ce.fill(),ce.strokeStyle="#fff",ce.lineWidth=1.2,ce.stroke();let n=x0();for(let s of n)ce.fillStyle=To>0&&Math.sin(Ae*10)>0?"#ffffff":"#ffd166",ce.beginPath(),ce.arc(e+s.x*t,e+s.z*t,7,0,7),ce.fill(),ce.strokeStyle="#1b2a44",ce.lineWidth=1.5,ce.stroke();if(To>0&&n.length){let s=n[0],r=1e9;for(let a of n){let o=Math.hypot(a.x-N.x,a.z-N.z);o<r&&(r=o,s=a)}ce.strokeStyle="#4de1ff",ce.lineWidth=2,ce.setLineDash([4,3]),ce.beginPath(),ce.moveTo(e+N.x*t,e+N.z*t),ce.lineTo(e+s.x*t,e+s.z*t),ce.stroke(),ce.setLineDash([])}ce.fillStyle="#ff6b6b",ce.beginPath(),ce.arc(e+N.x*t,e+N.z*t,7,0,7),ce.fill(),ce.strokeStyle="#fff",ce.lineWidth=2,ce.beginPath(),ce.moveTo(e+N.x*t,e+N.z*t),ce.lineTo(e+N.x*t+Math.sin(N.h)*16,e+N.z*t+Math.cos(N.h)*16),ce.stroke()}var Jp=0;function Ts(i){let t=Ot("toast");t.textContent=i,t.classList.add("show"),clearTimeout(Jp),Jp=setTimeout(()=>t.classList.remove("show"),1700)}function kM(){An.forEach((i,t)=>{let e=document.createElement("button");e.className="vt",e.innerHTML=`<span class="e">${i.icon}</span>${i.name}`,e.addEventListener("click",()=>{sd(t),oe||nh()}),Ot("vlist").appendChild(e)}),AM.forEach(i=>{let t=document.createElement("button");t.className="sw",t.style.background=i,t.addEventListener("click",()=>{Ie.set("paint",i)}),Ot("vpaint").appendChild(t)})}function Ro(i){if(i!==oe){if(oe=i,document.body.classList.toggle("walk",i),document.body.classList.toggle("mdWalk",i),i){yn={x:N.x,z:N.z,h:N.h,y:N.y,pt:N.pt,rl:N.rl};let t=Math.cos(N.h),e=-Math.sin(N.h);N.x+=t*3.4,N.z+=e*3.4,N.sp=0,xe.horn(!1),xe.siren(!1),ys=!1,Ot("btnSiren").classList.remove("on")}else N.x=yn.x,N.z=yn.z,N.h=yn.h,N.sp=0,N.pt=yn.pt,N.rl=yn.rl,Jc=N.x,Kc=N.z;Ot("mdDrive").classList.toggle("on",!i),Ot("mdWalk").classList.toggle("on",i),Ot("btnMode").querySelector(".e").textContent=i?"\u{1F6B6}":"\u{1F697}",Ts(i?"\u{1F6B6} Sekarang berjalan kaki":"\u{1F697} Kembali ke kendaraan")}}function ad(){let i=Ot("bookGrid");i.innerHTML="",Ot("bookCnt").textContent=`${bi.size} dari ${oi.length} rambu dikenal`;for(let t of Object.keys(Xr)){let e=document.createElement("h3");e.textContent=Xr[t].n,e.style.borderColor=Xr[t].col,i.appendChild(e);let n=document.createElement("div");n.className="brow",i.appendChild(n),oi.filter(s=>s.cat===t).forEach(s=>{let r=document.createElement("button"),a=bi.has(s.id);r.className="btile"+(a?"":" lock"),r.innerHTML=a?`<img src="${fo(s,96)}" alt=""><span>${s.name}</span>`:"<i>\u2754</i><span>Belum ketemu</span>",r.addEventListener("click",()=>{xe.init(),a&&(Ot("book").classList.remove("show"),p0(s,!0))}),n.appendChild(r)})}Ot("book").classList.add("show")}function HM(){[...Ot("vlist").children].forEach((i,t)=>i.classList.toggle("sel",t===Ss))}function GM(i){$r(!0)}function w0(){tr=(tr+1)%3,Ts("\u{1F3A5} "+["Kamera belakang (jauh)","Kamera belakang (dekat)","Dari dalam "+(oe?"pandangan":"kendaraan")][tr])}function A0(){Ms=!Ms,Ot("btnOv").classList.toggle("on",Ms)}function R0(){xe.setMuted(!xe.muted),Ot("btnMute").querySelector(".e").textContent=xe.muted?"\u{1F507}":"\u{1F50A}"}function $r(i){let t=Ot("side"),e=i===void 0?t.classList.contains("closed"):i;t.classList.toggle("closed",!e),document.body.classList.toggle("pclosed",!e),Ot("btnPanel").classList.toggle("hide",e)}Ot("closePanel").addEventListener("click",()=>$r(!1));var $n=(i,t)=>{Ot(""+i).addEventListener("click",e=>{e.preventDefault(),xe.init(),t()})},C0=i=>{let t=n=>{n.preventDefault(),n.stopPropagation(),xe.init(),xe.horn(!0,An[Ss].id),i.classList.add("down");try{i.setPointerCapture(n.pointerId)}catch{}},e=()=>{xe.horn(!1),i.classList.remove("down")};i.addEventListener("pointerdown",t),i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),i.addEventListener("lostpointercapture",e)};C0(Ot("btnHorn"));C0(Ot("tHorn"));$n("btnSiren",b0);$n("btnHint",w0);$n("btnOv",A0);$n("btnNew",()=>rd());$n("btnRetry",()=>_0());$n("btnMute",R0);$n("mdDrive",()=>Ro(!1));$n("mdWalk",()=>Ro(!0));$n("btnMode",()=>Ro(!oe));$n("btnBook",ad);$n("btnBook2",ad);$n("bookX",()=>Ot("book").classList.remove("show"));Ot("scard").addEventListener("click",i=>{if(i.target.id==="scSpeak"&&Ot("scard")._s){xe.init();let t=Ot("scard")._s;id(`${t.name}. ${t.mean}`)}else Ot("scard").classList.remove("show")});Ot("btnPanel").addEventListener("click",()=>$r());[...document.querySelectorAll("[data-tod]")].forEach(i=>i.addEventListener("click",()=>{xe.init(),jc(i.dataset.tod)}));addEventListener("keydown",i=>{i.repeat&&i.code!=="KeyH"||(xe.init(),Hn[i.code]=!0,["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i.code)&&i.preventDefault(),i.code==="KeyH"?xe.horn(!0,An[Ss].id):i.code==="KeyV"?GM():i.code==="KeyO"?A0():i.code==="KeyT"||i.code==="KeyC"?w0():i.code==="KeyK"?Ro(!oe):i.code==="KeyB"?ad():i.code==="KeyN"?rd():i.code==="KeyM"?R0():i.code==="KeyL"?b0():i.code==="KeyG"?$r():["Digit1","Digit2","Digit3","Digit4"].includes(i.code)&&jc(["pagi","siang","sore","malam"][+i.code.slice(5)-1]))});addEventListener("keyup",i=>{Hn[i.code]=!1,i.code==="KeyH"&&xe.horn(!1)});addEventListener("blur",()=>{for(let i in Hn)Hn[i]=!1;xe.horn(!1)});{let i=Ot("joy"),t=Ot("joyBase"),e=Ot("joyKnob"),n=null,s=a=>{let o=t.getBoundingClientRect(),l=o.width/2,c=a.clientX-(o.left+l),u=a.clientY-(o.top+l),h=Math.hypot(c,u),d=l*.9;h>d&&(c*=d/h,u*=d/h),e.style.transform=`translate(${c}px,${u}px)`;let f=c/d,g=u/d,_=Math.hypot(f,g);if(_<.16)qi.x=qi.y=0;else{let p=Math.min(1,(_-.16)/.6)/_;qi.x=f*p,qi.y=g*p}},r=a=>{a.pointerId===n&&(n=null,qi.x=qi.y=0,e.style.transform="",i.classList.remove("on"))};i.addEventListener("pointerdown",a=>{if(n===null){a.preventDefault(),a.stopPropagation(),xe.init(),n=a.pointerId;try{i.setPointerCapture(n)}catch{}i.classList.add("on"),s(a)}}),i.addEventListener("pointermove",a=>{a.pointerId===n&&(a.preventDefault(),s(a))}),i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r),i.addEventListener("lostpointercapture",r)}{let i=new Map,t=0,e=()=>{let s=[...i.values()];return Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y)};$s.addEventListener("pointerdown",s=>{xe.init(),i.set(s.pointerId,{x:s.clientX,y:s.clientY});try{$s.setPointerCapture(s.pointerId)}catch{}i.size===2&&(t=e())}),$s.addEventListener("pointermove",s=>{let r=i.get(s.pointerId);if(r&&(r.x=s.clientX,r.y=s.clientY,i.size>=2)){let a=e();t>0&&a>0&&(vs=kn(vs*(t/a),.45,2.4)),t=a}});let n=s=>i.delete(s.pointerId);$s.addEventListener("pointerup",n),$s.addEventListener("pointercancel",n),$s.addEventListener("wheel",s=>{vs=kn(vs*(1+s.deltaY*.001),.45,2.4)},{passive:!0})}(matchMedia("(pointer:coarse)").matches||matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0||"ontouchstart"in window)&&document.body.classList.add("touch");var Kp=new D,qr=new D,nE=new D;var $p=performance.now(),Hc=0,Vu=0,Wu=0,P0=!0;function I0(i){if(!P0)return;requestAnimationFrame(I0);let t=Math.min(.05,(i-$p)/1e3);if($p=i,Ae+=t,L0(t),li.render(ln,un),Hc+=t,Vu++,Hc>1.2){let e=Vu/Hc;Hc=0,Vu=0,e<40&&Vi>.6?(Vi=Math.max(.6,Vi-.15),li.setPixelRatio(Vi),Xc()):e>57&&Vi<Xu&&(Vi=Math.min(Xu,Vi+.1),li.setPixelRatio(Vi),Xc())}}function L0(i){DM(i),gM(),EM(i),bM(i),e0(Math.min(1,2.2*i));for(let n of Jn)pM(n);{let n=Pe(N.x,N.z);N.y=N.y+(n-N.y)*Math.min(1,14*i);let s=Math.sin(N.h),r=Math.cos(N.h),a=Math.cos(N.h),o=-Math.sin(N.h),l=Math.atan2(Pe(N.x+s*1.8,N.z+r*1.8)-Pe(N.x-s*1.8,N.z-r*1.8),3.6),c=Math.atan2(Pe(N.x+a*1.2,N.z+o*1.2)-Pe(N.x-a*1.2,N.z-o*1.2),2.4);if(oe||(N.pt+=(l-N.pt)*Math.min(1,9*i),N.rl+=(c-N.rl)*Math.min(1,9*i)),oe){Ie.group.position.set(yn.x,yn.y,yn.z),Ie.group.rotation.order="YXZ",Ie.group.rotation.set(-yn.pt,yn.h,yn.rl),zn.ph+=N.sp*i*2.6;let u=Math.sin(zn.ph)*.8*Math.min(1,N.sp/2.5);zn.legL.rotation.x=u,zn.legR.rotation.x=-u,zn.armL.rotation.x=-u*.9,zn.armR.rotation.x=u*.9,zn.group.position.set(N.x,N.y+Math.abs(Math.sin(zn.ph))*.1*Math.min(1,N.sp/2.5),N.z),zn.group.rotation.y=N.h}else Ie.group.position.set(N.x,N.y,N.z),Ie.group.rotation.order="YXZ",Ie.group.rotation.set(-N.pt,N.h,N.rl)}Ie.update(i,oe?0:N.sp,oe?0:-N.steer,Ae,ys,ae.night>.5,!1),xe.ready&&xe.engine(oe?0:Math.abs(N.sp)/((E0[An[Ss].id]||24)*.63),oe?0:N.gas>.05?1:.25,!1,An[Ss].id);for(let n of Yu)n.emissiveIntensity=ae.night*.9;for(let n of yM){let s=n.userData;s.sp&&(s.sp.position.y=5.4+Math.sin(Ae*3+n.position.x)*.5);let r=1+.05*Math.sin(Ae*4)+(To>0?.12*Math.sin(Ae*12):0);s.ring.scale.setScalar(r),s.beam.material.opacity=.16+.06*Math.sin(Ae*4)}js&&js.userData.update(i,Ae,Ei==="win"),Ei==="win"&&(Gu-=i,Gu<=0&&(Gu=.35,FM((Math.random()-.5)*30,10+Math.random()*8,(Math.random()-.5)*30))),OM(i),To>0&&(To-=i),Jc=ms(Jc,N.x,Math.min(1,6*i)),Kc=ms(Kc,N.z,Math.min(1,6*i)),_o+=W1(N.h-_o)*Math.min(1,5*i);let t=tr===2;Ie.group.visible=oe||!t,zn.group.visible=oe&&!t,document.body.classList.toggle("fpv",t&&!oe&&!Ms);let e=58+kn(Math.abs(N.sp)/32,0,1)*13;if(Ms){let n=innerWidth/innerHeight<.85,s=Oe*2*(n?1.55:1.15)*vs;e=42,yi+=(0-yi)*Math.min(1,3*i),Kp.set(0,s,s*.12),un.position.lerp(Kp,Math.min(1,7*i)),qr.set(0,0,0),un.lookAt(qr)}else if(t){let n=oe?1.45:["bus","bustingkat","truk","molen","sampah","pemadam","derek","ekskavator"].includes(An[Ss].id)?2.4:1.35,s=Math.sin(N.h),r=Math.cos(N.h);yi+=(N.y+n-yi)*Math.min(1,14*i),un.position.set(N.x+s*(oe?.3:.5),yi,N.z+r*(oe?.3:.5)),qr.set(N.x+s*30,Pe(N.x+s*30,N.z+r*30)+1.3+(yi-N.y-n),N.z+r*30),un.lookAt(qr)}else{let n=[Math.sin(_o),Math.cos(_o)],s=Math.max(1,eh/4.6),r=tr===1,a=(oe?4.6:(r?6.8:10.5)*s)*vs,o=(oe?2.4:(r?3:4.6)*Math.sqrt(s))*vs,l=N.x-n[0]*a,c=N.z-n[1]*a,u=Math.max(N.y+o,Pe(l,c)+1.2);yi+=(u-yi)*Math.min(1,9*i),un.position.set(l,yi,c);let h=oe?5:12;qr.set(N.x+n[0]*h,Math.max(N.y+(oe?1.1:1.3),Pe(N.x+n[0]*h,N.z+n[1]*h)+.8),N.z+n[1]*h),un.lookAt(qr)}Math.abs(un.fov-e)>.05&&(un.fov+=(e-un.fov)*Math.min(1,4*i),un.updateProjectionMatrix()),ln.fog.near=Ms?700:220,ln.fog.far=Ms?1400:640,Kn.position.set(N.x+ae.sp.x,N.y+ae.sp.y,N.z+ae.sp.z),Kn.target.position.set(N.x,N.y,N.z),Kn.target.updateMatrixWorld(),td.position.copy(un.position),wM(),TM(),Wu-=i,Wu<=0&&(Wu=.08,zM())}kM();var D0=null,Qu=null;try{D0=localStorage.getItem("rambu.veh"),Qu=localStorage.getItem("rambu.tod")}catch{}o0();sd(Math.max(0,An.findIndex(i=>i.id===D0)));jc(ed[Qu]?Qu:"siang",!0);innerWidth<760&&$r(!1);nh();un.position.set(N.x-Math.sin(N.h)*10,N.y+5,N.z-Math.cos(N.h)*10);Ot("loading").classList.add("hide");Ts("\u{1F6A6} Free play! Patuhi rambu & lampu lalu lintas");requestAnimationFrame(I0);window.__game={get stops(){return So},get zones(){return Yr},get score(){return er},get vioN(){return th},get camMode(){return tr},set camMode(i){tr=i},violate:Wi,get curLim(){return Zi},get RSAMP(){return bs},get ROADS(){return $e},get WORLD(){return Oe},hAt:Pe,roadDist:Es,P:N,scene:ln,camera:un,renderer:li,step:L0,veh:Ie,keys:Hn,joy:qi,get M(){return xM},get boxes(){return Jr},get solids(){return Ji},get places(){return wo},get state(){return Ei},setVehicle:sd,newCity:rd,startMission:MM,get simT(){return Ae},set simT(i){Ae=i},setMode:Ro,openQuiz:vM,get crossings(){return Jn},get signObjs(){return Kr},SIGNS:oi,FOUND:bi,lightState:Qc,get walking(){return oe},applyTod:jc,showHint:SM,stop(){P0=!1},render(){li.render(ln,un)},VEHICLES:An,get vScale(){return Xi},set overview(i){Ms=i},set zoom(i){vs=i},togglePanel:$r,activeTargets:x0};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
