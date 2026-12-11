(()=>{var nf=0,qh=1,sf=2;var Ws=1,rf=2,Gr=3,us=0,En=1,Tn=2,Xs=0,Vr=1,Yh=2,Zh=3,Jh=4,af=5;var qs=100,of=101,lf=102,cf=103,hf=104,uf=200,df=201,ff=202,pf=203,Kh=204,$h=205,mf=206,gf=207,xf=208,_f=209,yf=210,Mf=211,vf=212,Sf=213,bf=214,hl=0,ul=1,dl=2,Rr=3,fl=4,pl=5,ml=6,gl=7,jh=0,Ef=1,Tf=2,mi=0,Qh=1,tu=2,eu=3,to=4,nu=5,iu=6,su=7;var ru=300,Ys=301,Wr=302,Vl=303,Wl=304,ks=1e3,ui=1001,xl=1002,an=1003,wf=1004;var eo=1005;var vn=1006,Xl=1007;var Hi=1008;var Ln=1009,au=1010,ou=1011,Xr=1012,ql=1013,ri=1014,Jn=1015,ai=1016,Yl=1017,Zl=1018,Zs=1020,lu=35902,cu=35899,hu=1021,uu=1022,oi=1023,Fi=1026,Gi=1027,Jl=1028,Kl=1029,ds=1030,$l=1031;var jl=1033,no=33776,io=33777,so=33778,ro=33779,Ql=35840,tc=35841,ec=35842,nc=35843,ic=36196,sc=37492,rc=37496,ac=37488,oc=37489,ao=37490,lc=37491,cc=37808,hc=37809,uc=37810,dc=37811,fc=37812,pc=37813,mc=37814,gc=37815,xc=37816,_c=37817,yc=37818,Mc=37819,vc=37820,Sc=37821,bc=36492,Ec=36494,Tc=36495,wc=36283,Ac=36284,oo=36285,Rc=36286;var pa=2300,_l=2301,ll=2302,Dh=2303,Nh=2400,Uh=2401,Fh=2402;var Af=3200;var Cc=0,Rf=1,Vi="",ke="srgb",ma="srgb-linear",ga="linear",Te="srgb";var cl=7680;var Cf=519,Pf=512,If=513,Lf=514,du=515,Df=516,Nf=517,fu=518,pu=519,mu=35044;var gu="300 es",qn=2e3,Cr=2001;function G0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function V0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uf(){let i=xa("canvas");return i.style.display="block",i}var Md={},Pr=null;function _a(...i){let t="THREE."+i.shift();Pr?Pr("log",t,...i):console.log(t,...i)}function Ff(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=Ff(i);let t="THREE."+i.shift();if(Pr)Pr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=Ff(i);let t="THREE."+i.shift();if(Pr)Pr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Bs(...i){let t=i.join(" ");t in Md||(Md[t]=!0,Jt(...i))}function Of(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Bf={[hl]:hl,[dl]:ml,[fl]:fl,[Rr]:pl,[ul]:ul,[ml]:dl,[gl]:gl,[pl]:Rr},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oh=Math.PI/180,ya=180/Math.PI;function fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function W0(i,t){return(i%t+t)%t}function lh(i,t,e){return(1-e)*i+e*t}function kf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zf(i,t){if(t.constructor===Float32Array)return i;let e=Pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Hf(i,t){if(t.constructor===Float32Array)return i;let e=Pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(h!==_||l!==d||c!==f||u!==m){let p=l*d+c*f+u*m+h*_;p<0&&(d=-d,f=-f,m=-m,_=-_,p=-p);let g=1-o;if(p<.9995){let x=Math.acos(p),v=Math.sin(x);g=Math.sin(g*x)/v,o=Math.sin(o*x)/v,l=l*g+d*o,c=c*g+f*o,u=u*g+m*o,h=h*g+_*o}else{l=l*g+d*o,c=c*g+f*o,u=u*g+m*o,h=h*g+_*o;let x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+u*h+l*f-c*d,t[e+1]=l*m+u*d+c*h-o*f,t[e+2]=c*m+u*f+o*d-l*h,t[e+3]=u*m-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ch.copy(this).projectOnVector(t),this.sub(ch)}reflect(t){return this.sub(ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ch=new F,vd=new Fn,jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],_=s[0],p=s[3],g=s[6],x=s[1],v=s[4],M=s[7],T=s[2],E=s[5],y=s[8];return r[0]=a*_+o*x+l*T,r[3]=a*p+o*v+l*E,r[6]=a*g+o*M+l*y,r[1]=c*_+u*x+h*T,r[4]=c*p+u*v+h*E,r[7]=c*g+u*M+h*y,r[2]=d*_+f*x+m*T,r[5]=d*p+f*v+m*E,r[8]=d*g+f*M+m*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,m=e*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=h*_,t[1]=(s*c-u*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hh.makeScale(t,e)),this}rotate(t){return Bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hh.makeRotation(-t)),this}translate(t,e){return Bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hh=new jt,Sd=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bd=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function X0(){let i={enabled:!0,workingColorSpace:ma,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Te&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Te&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ma]:{primaries:t,whitePoint:n,transfer:ga,toXYZ:Sd,fromXYZ:bd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:Sd,fromXYZ:bd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),i}var ge=X0();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cr,yl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{cr===void 0&&(cr=xa("canvas")),cr.width=t.width,cr.height=t.height;let s=cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=cr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ui(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ui(e[n]/255)*255):e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},q0=0,Ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uh(s[a].image)):r.push(uh(s[a]))}else r=uh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function uh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var Y0=0,dh=new F,Sn=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ui,s=ui,r=vn,a=Hi,o=oi,l=Ln,c=i.DEFAULT_ANISOTROPY,u=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=fs(),this.name="",this.source=new Ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dh).x}get height(){return this.source.getSize(dh).y}get depth(){return this.source.getSize(dh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ru)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ks:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case xl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ks:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case xl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=ru;Sn.DEFAULT_ANISOTROPY=1;var ze=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(f+1)/2,T=(g+1)/2,E=(u+d)/4,y=(h+_)/4,S=(m+p)/4;return v>M&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=y/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=y/r,s=S/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-m)*(p-m)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(h-_)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ml=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Ml{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ma=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vl=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Me=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,h,d,f,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,d,f,m,_,p)}set(t,e,n,s,r,a,o,l,c,u,h,d,f,m,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/hr.setFromMatrixColumn(t,0).length(),r=1/hr.setFromMatrixColumn(t,1).length(),a=1/hr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*u,f=a*h,m=o*u,_=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+m*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,m=c*u,_=c*h;e[0]=d+_*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-m,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,m=c*u,_=c*h;e[0]=d-_*o,e[4]=-a*h,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*u,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,f=a*h,m=o*u,_=o*h;e[0]=l*u,e[4]=m*c-f,e[8]=d*c+_,e[1]=l*h,e[5]=_*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*u,e[4]=_-d*h,e[8]=m*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*h+m,e[10]=d-_*h}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+_,e[5]=a*u,e[9]=f*h-m,e[2]=m*h-f,e[6]=o*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Z0,t,J0)}lookAt(t,e,n){let s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),es.crossVectors(n,Nn),es.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),es.crossVectors(n,Nn)),es.normalize(),No.crossVectors(Nn,es),s[0]=es.x,s[4]=No.x,s[8]=Nn.x,s[1]=es.y,s[5]=No.y,s[9]=Nn.y,s[2]=es.z,s[6]=No.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],_=n[6],p=n[10],g=n[14],x=n[3],v=n[7],M=n[11],T=n[15],E=s[0],y=s[4],S=s[8],I=s[12],C=s[1],N=s[5],k=s[9],X=s[13],D=s[2],q=s[6],Z=s[10],W=s[14],ot=s[3],J=s[7],nt=s[11],it=s[15];return r[0]=a*E+o*C+l*D+c*ot,r[4]=a*y+o*N+l*q+c*J,r[8]=a*S+o*k+l*Z+c*nt,r[12]=a*I+o*X+l*W+c*it,r[1]=u*E+h*C+d*D+f*ot,r[5]=u*y+h*N+d*q+f*J,r[9]=u*S+h*k+d*Z+f*nt,r[13]=u*I+h*X+d*W+f*it,r[2]=m*E+_*C+p*D+g*ot,r[6]=m*y+_*N+p*q+g*J,r[10]=m*S+_*k+p*Z+g*nt,r[14]=m*I+_*X+p*W+g*it,r[3]=x*E+v*C+M*D+T*ot,r[7]=x*y+v*N+M*q+T*J,r[11]=x*S+v*k+M*Z+T*nt,r[15]=x*I+v*X+M*W+T*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],m=t[3],_=t[7],p=t[11],g=t[15],x=l*f-c*d,v=o*f-c*h,M=o*d-l*h,T=a*f-c*u,E=a*d-l*u,y=a*h-o*u;return e*(_*x-p*v+g*M)-n*(m*x-p*T+g*E)+s*(m*v-_*T+g*y)-r*(m*M-_*E+p*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],m=t[12],_=t[13],p=t[14],g=t[15],x=e*o-n*a,v=e*l-s*a,M=e*c-r*a,T=n*l-s*o,E=n*c-r*o,y=s*c-r*l,S=u*_-h*m,I=u*p-d*m,C=u*g-f*m,N=h*p-d*_,k=h*g-f*_,X=d*g-f*p,D=x*X-v*k+M*N+T*C-E*I+y*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/D;return t[0]=(o*X-l*k+c*N)*q,t[1]=(s*k-n*X-r*N)*q,t[2]=(_*y-p*E+g*T)*q,t[3]=(d*E-h*y-f*T)*q,t[4]=(l*C-a*X-c*I)*q,t[5]=(e*X-s*C+r*I)*q,t[6]=(p*M-m*y-g*v)*q,t[7]=(u*y-d*M+f*v)*q,t[8]=(a*k-o*C+c*S)*q,t[9]=(n*C-e*k-r*S)*q,t[10]=(m*E-_*M+g*x)*q,t[11]=(h*M-u*E-f*x)*q,t[12]=(o*I-a*N-l*S)*q,t[13]=(e*N-n*I+s*S)*q,t[14]=(_*v-m*T-p*x)*q,t[15]=(u*T-h*v+d*x)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,m=r*h,_=a*u,p=a*h,g=o*h,x=l*c,v=l*u,M=l*h,T=n.x,E=n.y,y=n.z;return s[0]=(1-(_+g))*T,s[1]=(f+M)*T,s[2]=(m-v)*T,s[3]=0,s[4]=(f-M)*E,s[5]=(1-(d+g))*E,s[6]=(p+x)*E,s[7]=0,s[8]=(m+v)*y,s[9]=(p-x)*y,s[10]=(1-(d+_))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=hr.set(s[0],s[1],s[2]).length(),o=hr.set(s[4],s[5],s[6]).length(),l=hr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ei.copy(this);let c=1/a,u=1/o,h=1/l;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,e.setFromRotationMatrix(ei),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=qn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===qn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Cr)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===qn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===Cr)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},hr=new F,ei=new Me,Z0=new F(0,0,0),J0=new F(1,1,1),es=new F,No=new F,Nn=new F,Ed=new Me,Td=new Fn,Oi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ed.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ed,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Td.setFromEuler(this),this.setFromQuaternion(Td,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var va=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},K0=0,wd=new F,ur=new Fn,Ci=new Me,Uo=new F,na=new F,$0=new F,j0=new Fn,Ad=new F(1,0,0),Rd=new F(0,1,0),Cd=new F(0,0,1),Pd={type:"added"},Q0={type:"removed"},dr={type:"childadded",child:null},fh={type:"childremoved",child:null},Fe=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Oi,n=new Fn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new jt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.multiply(ur),this}rotateOnWorldAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.premultiply(ur),this}rotateX(t){return this.rotateOnAxis(Ad,t)}rotateY(t){return this.rotateOnAxis(Rd,t)}rotateZ(t){return this.rotateOnAxis(Cd,t)}translateOnAxis(t,e){return wd.copy(t).applyQuaternion(this.quaternion),this.position.add(wd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ad,t)}translateY(t){return this.translateOnAxis(Rd,t)}translateZ(t){return this.translateOnAxis(Cd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Uo.copy(t):Uo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(na,Uo,this.up):Ci.lookAt(Uo,na,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(Ci),this.quaternion.premultiply(ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pd),dr.child=t,this.dispatchEvent(dr),dr.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Q0),fh.child=t,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pd),dr.child=t,this.dispatchEvent(dr),dr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,t,$0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,j0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Fe.DEFAULT_UP=new F(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vt=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},tm={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function ph(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=W0(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ph(a,r,t+1/3),this.g=ph(a,r,t),this.b=ph(a,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=Gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return ge.workingToColorSpace(mn.copy(this),t),Math.round(ae(mn.r*255,0,255))*65536+Math.round(ae(mn.g*255,0,255))*256+Math.round(ae(mn.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(mn.copy(this),e);let n=mn.r,s=mn.g,r=mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=ke){ge.workingToColorSpace(mn.copy(this),t);let e=mn.r,n=mn.g,s=mn.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(Fo);let n=lh(ns.h,Fo.h,e),s=lh(ns.s,Fo.s,e),r=lh(ns.l,Fo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Ft;Ft.NAMES=Gf;var Sa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ba=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ni=new F,Pi=new F,mh=new F,Ii=new F,fr=new F,pr=new F,Id=new F,gh=new F,xh=new F,_h=new F,yh=new ze,Mh=new ze,vh=new ze,Ni=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ni.subVectors(s,e),Pi.subVectors(n,e),mh.subVectors(t,e);let a=ni.dot(ni),o=ni.dot(Pi),l=ni.dot(mh),c=Pi.dot(Pi),u=Pi.dot(mh),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,m=(a*u-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return yh.setScalar(0),Mh.setScalar(0),vh.setScalar(0),yh.fromBufferAttribute(t,e),Mh.fromBufferAttribute(t,n),vh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(yh,r.x),a.addScaledVector(Mh,r.y),a.addScaledVector(vh,r.z),a}static isFrontFacing(t,e,n,s){return ni.subVectors(n,e),Pi.subVectors(t,e),ni.cross(Pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ni.cross(Pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;fr.subVectors(s,n),pr.subVectors(r,n),gh.subVectors(t,n);let l=fr.dot(gh),c=pr.dot(gh);if(l<=0&&c<=0)return e.copy(n);xh.subVectors(t,s);let u=fr.dot(xh),h=pr.dot(xh);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(fr,a);_h.subVectors(t,r);let f=fr.dot(_h),m=pr.dot(_h);if(m>=0&&f<=m)return e.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(pr,o);let p=u*m-f*h;if(p<=0&&h-u>=0&&f-m>=0)return Id.subVectors(r,s),o=(h-u)/(h-u+(f-m)),e.copy(s).addScaledVector(Id,o);let g=1/(p+_+d);return a=_*g,o=d*g,e.copy(n).addScaledVector(fr,a).addScaledVector(pr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(t.matrixWorld),this.union(Oo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ia),Bo.subVectors(this.max,ia),mr.subVectors(t.a,ia),gr.subVectors(t.b,ia),xr.subVectors(t.c,ia),is.subVectors(gr,mr),ss.subVectors(xr,gr),Ds.subVectors(mr,xr);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Ds.z,Ds.y,is.z,0,-is.x,ss.z,0,-ss.x,Ds.z,0,-Ds.x,-is.y,is.x,0,-ss.y,ss.x,0,-Ds.y,Ds.x,0];return!Sh(e,mr,gr,xr,Bo)||(e=[1,0,0,0,1,0,0,0,1],!Sh(e,mr,gr,xr,Bo))?!1:(ko.crossVectors(is,ss),e=[ko.x,ko.y,ko.z],Sh(e,mr,gr,xr,Bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new F,new F,new F,new F,new F,new F,new F,new F],ii=new F,Oo=new Yn,mr=new F,gr=new F,xr=new F,is=new F,ss=new F,Ds=new F,ia=new F,Bo=new F,ko=new F,Ns=new F;function Sh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ns.fromArray(i,r);let o=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=t.dot(Ns),c=e.dot(Ns),u=n.dot(Ns);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ke=new F,zo=new rt,em=0,Pn=class extends di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:em++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mu,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=t!==void 0?Pc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zo.fromBufferAttribute(this,e),zo.applyMatrix3(t),this.setXY(e,zo.x,zo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hf(t,this.array)}};var Ea=class extends Pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ta=class extends Pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends Pn{constructor(t,e,n){super(new Float32Array(t),e,n)}},nm=new Yn,sa=new F,bh=new F,Bi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sa.subVectors(t,this.center);let e=sa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(sa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sa.copy(t.center).add(bh)),this.expandByPoint(sa.copy(t.center).sub(bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},im=0,Xn=new Me,Eh=new Fe,_r=new F,Un=new Yn,ra=new Yn,rn=new F,Xe=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(G0(t)?Ta:Ea)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return Eh.lookAt(t),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ra.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(Un.min,ra.min),Un.expandByPoint(rn),rn.addVectors(Un.max,ra.max),Un.expandByPoint(rn)):(Un.expandByPoint(ra.min),Un.expandByPoint(ra.max))}Un.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(rn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)rn.fromBufferAttribute(o,c),l&&(_r.fromBufferAttribute(t,c),rn.add(_r)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new F,l[I]=new F;let u=new F,h=new F,d=new F,f=new rt,m=new rt,_=new rt,p=new F,g=new F;function x(I,C,N){c[I]=c[C]=c[N]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,N),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,C),_.fromBufferAttribute(r,N),h.sub(u),d.sub(u),m.sub(f),_.sub(f);let k=1/(m.x*_.y-_.x*m.y);isFinite(k)&&(p.copy(h).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(k),g.copy(d).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(k),o[I].add(p),o[C].add(p),o[N].add(p),l[I].add(g),l[C].add(g),l[N].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,C=v.length;I<C;++I){let N=v[I],k=N.start,X=N.count;for(let D=k,q=k+X;D<q;D+=3)x(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new F,T=new F,E=new F,y=new F;function S(I){E.fromBufferAttribute(s,I),y.copy(E);let C=o[I];M.copy(C),M.sub(E.multiplyScalar(E.dot(C))).normalize(),T.crossVectors(y,C);let k=T.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,k)}for(let I=0,C=n.count;I<C;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,h=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let g=0;g<u;g++)d[m++]=c[f++]}return new Pn(d,u,h)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mu,this.updateRanges=[],this.version=0,this.uuid=fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ld(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Mn=new F,wa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Pc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){_a("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Pn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){_a("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hf(t,this.data.array)}},Th=new F,sm=new F,rm=new jt,si=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Th.subVectors(n,e).cross(sm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rm.getNormalMatrix(t),s=this.coplanarPoint(Th).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},am=0,fi=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=Vr,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kh,this.blendDst=$h,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cl,this.stencilZFail=cl,this.stencilZPass=cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},zs=class extends fi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yr,aa=new F,Mr=new F,vr=new F,Sr=new rt,oa=new rt,Vf=new Me,Ho=new F,la=new F,Go=new F,Dd=new rt,wh=new rt,Nd=new rt,Dr=class extends Fe{constructor(t=new zs){if(super(),this.isSprite=!0,this.type="Sprite",yr===void 0){yr=new Xe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Sl(e,5);yr.setIndex([0,1,2,0,2,3]),yr.setAttribute("position",new wa(n,3,0,!1)),yr.setAttribute("uv",new wa(n,2,3,!1))}this.geometry=yr,this.material=t,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mr.setFromMatrixScale(this.matrixWorld),Vf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mr.multiplyScalar(-vr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Vo(Ho.set(-.5,-.5,0),vr,a,Mr,s,r),Vo(la.set(.5,-.5,0),vr,a,Mr,s,r),Vo(Go.set(.5,.5,0),vr,a,Mr,s,r),Dd.set(0,0),wh.set(1,0),Nd.set(1,1);let o=t.ray.intersectTriangle(Ho,la,Go,!1,aa);if(o===null&&(Vo(la.set(-.5,.5,0),vr,a,Mr,s,r),wh.set(0,1),o=t.ray.intersectTriangle(Ho,Go,la,!1,aa),o===null))return;let l=t.ray.origin.distanceTo(aa);l<t.near||l>t.far||e.push({distance:l,point:aa.clone(),uv:Ni.getInterpolation(aa,Ho,la,Go,Dd,wh,Nd,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Vo(i,t,e,n,s,r){Sr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(oa.x=r*Sr.x-s*Sr.y,oa.y=s*Sr.x+r*Sr.y):oa.copy(Sr),i.copy(t),i.x+=oa.x,i.y+=oa.y,i.applyMatrix4(Vf)}var Di=new F,Ah=new F,Wo=new F,Xo=new F,Aa=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ah.copy(t).add(e).multiplyScalar(.5),Wo.copy(e).sub(t).normalize(),Xo.copy(this.origin).sub(Ah);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wo),o=Xo.dot(this.direction),l=-Xo.dot(Wo),c=Xo.lengthSq(),u=Math.abs(1-a*a),h,d,f,m;if(u>0)if(h=a*l-o,d=a*o-l,m=r*u,h>=0)if(d>=-m)if(d<=m){let _=1/u;h*=_,d*=_,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ah).addScaledVector(Wo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Di.subVectors(t.center,this.origin);let n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,d=t.y-a.y,f=t.z-a.z,m=e.x-a.x,_=e.y-a.y,p=e.z-a.z,g=n.x-a.x,x=n.y-a.y,v=n.z-a.z,M=Math.abs(l),T=Math.abs(c),E=Math.abs(u),y,S,I,C,N,k,X,D,q,Z,W,ot;if(M>=T&&M>=E?(I=l,k=h,q=m,ot=g,l>=0?(y=c,S=u,C=d,N=f,X=_,D=p,Z=x,W=v):(y=u,S=c,C=f,N=d,X=p,D=_,Z=v,W=x)):T>=E?(I=c,k=d,q=_,ot=x,c>=0?(y=u,S=l,C=f,N=h,X=p,D=m,Z=v,W=g):(y=l,S=u,C=h,N=f,X=m,D=p,Z=g,W=v)):(I=u,k=f,q=p,ot=v,u>=0?(y=l,S=c,C=h,N=d,X=m,D=_,Z=g,W=x):(y=c,S=l,C=d,N=h,X=_,D=m,Z=x,W=g)),I===0)return null;let J=y/I,nt=S/I,it=1/I,Rt=C-J*k,Ut=N-nt*k,$=X-J*q,St=D-nt*q,Pt=Z-J*ot,Xt=W-nt*ot,bt=Pt*St-Xt*$,qt=Rt*Xt-Ut*Pt,Oe=$*Ut-St*Rt;if(s){if(bt<0||qt<0||Oe<0)return null}else if((bt<0||qt<0||Oe<0)&&(bt>0||qt>0||Oe>0))return null;let Zt=bt+qt+Oe;if(Zt===0)return null;let re=it*(bt*k+qt*q+Oe*ot);return(Zt>0?re<0:re>0)?null:this.at(re/Zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zn=class extends fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ud=new Me,Us=new Aa,qo=new Bi,Fd=new F,Yo=new F,Zo=new F,Jo=new F,Rh=new F,Ko=new F,Od=new F,$o=new F,Gt=class extends Fe{constructor(t=new Xe,e=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Rh.fromBufferAttribute(h,t),a?Ko.addScaledVector(Rh,u):Ko.addScaledVector(Rh.sub(e),u))}e.add(Ko)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(r),Us.copy(t.ray).recast(t.near),!(qo.containsPoint(Us.origin)===!1&&(Us.intersectSphere(qo,Fd)===null||Us.origin.distanceToSquared(Fd)>(t.far-t.near)**2))&&(Ud.copy(r).invert(),Us.copy(t.ray).applyMatrix4(Ud),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let p=d[m],g=a[p.materialIndex],x=Math.max(p.start,f.start),v=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=x,T=v;M<T;M+=3){let E=o.getX(M),y=o.getX(M+1),S=o.getX(M+2);s=jo(this,g,t,n,c,u,h,E,y,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let x=o.getX(p),v=o.getX(p+1),M=o.getX(p+2);s=jo(this,a,t,n,c,u,h,x,v,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let p=d[m],g=a[p.materialIndex],x=Math.max(p.start,f.start),v=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=x,T=v;M<T;M+=3){let E=M,y=M+1,S=M+2;s=jo(this,g,t,n,c,u,h,E,y,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let x=p,v=p+1,M=p+2;s=jo(this,a,t,n,c,u,h,x,v,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function om(i,t,e,n,s,r,a,o){let l;if(t.side===En?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===us,o),l===null)return null;$o.copy(o),$o.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($o);return c<e.near||c>e.far?null:{distance:c,point:$o.clone(),object:i}}function jo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Yo),i.getVertexPosition(l,Zo),i.getVertexPosition(c,Jo);let u=om(i,t,e,n,Yo,Zo,Jo,Od);if(u){let h=new F;Ni.getBarycoord(Od,Yo,Zo,Jo,h),s&&(u.uv=Ni.getInterpolatedAttribute(s,o,l,c,h,new rt)),r&&(u.uv1=Ni.getInterpolatedAttribute(r,o,l,c,h,new rt)),a&&(u.normal=Ni.getInterpolatedAttribute(a,o,l,c,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Ni.getNormal(Yo,Zo,Jo,d.normal),u.face=d,u.barycoord=h}return u}var Ra=class extends Sn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=an,u=an,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ca=class extends Pn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},br=new Me,Bd=new Me,Qo=[],kd=new Yn,lm=new Me,ca=new Gt,ha=new Bi,ki=class extends Gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ca(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),kd.copy(t.boundingBox).applyMatrix4(br),this.boundingBox.union(kd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),ha.copy(t.boundingSphere).applyMatrix4(br),this.boundingSphere.union(ha)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(n),t.ray.intersectsSphere(ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),Bd.multiplyMatrices(n,br),ca.matrixWorld=Bd,ca.raycast(t,Qo);for(let a=0,o=Qo.length;a<o;a++){let l=Qo[a];l.instanceId=r,l.object=this,e.push(l)}Qo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ca(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ra(new Float32Array(s*this.count),s,this.count,Jl,Jn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fs=new Bi,cm=new rt(.5,.5),tl=new F,as=class{constructor(t=new si,e=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],_=r[9],p=r[10],g=r[11],x=r[12],v=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,f-u,g-m,T-x).normalize(),s[1].setComponents(c+a,f+u,g+m,T+x).normalize(),s[2].setComponents(c+o,f+h,g+_,T+v).normalize(),s[3].setComponents(c-o,f-h,g-_,T-v).normalize(),n)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,f-d,g-p,T-M).normalize();else if(s[4].setComponents(c-l,f-d,g-p,T-M).normalize(),e===qn)s[5].setComponents(c+l,f+d,g+p,T+M).normalize();else if(e===Cr)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){Fs.center.set(0,0,0);let e=cm.distanceTo(t.center);return Fs.radius=.7071067811865476+e,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(tl.x=s.normal.x>0?t.max.x:t.min.x,tl.y=s.normal.y>0?t.max.y:t.min.y,tl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zd=new Me,bl=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];zd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new as),n[s].setFromProjectionMatrix(zd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new as),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Nr=class extends fi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hd=new Me,Oh=new Aa,el=new Bi,nl=new F,Pa=class extends Fe{constructor(t=new Xe,e=new Nr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(s),el.radius+=r,t.ray.intersectsSphere(el)===!1)return;Hd.copy(s).invert(),Oh.copy(t.ray).applyMatrix4(Hd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,_=f;m<_;m++){let p=c.getX(m);nl.fromBufferAttribute(h,p),Gd(nl,p,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let m=d,_=f;m<_;m++)nl.fromBufferAttribute(h,m),Gd(nl,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Gd(i,t,e,n,s,r,a){let o=Oh.distanceSqToPoint(i);if(o<e){let l=new F;Oh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ia=class extends Sn{constructor(t=[],e=Ys,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},In=class extends Sn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends Sn{constructor(t,e,n=ri,s,r,a,o=an,l=an,c,u=Fi,h=1){if(u!==Fi&&u!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},La=class extends zi{constructor(t,e=ri,n=Ys,s,r,a=an,o=an,l,c=Fi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Da=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},gn=class i extends Xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(h,2));function m(_,p,g,x,v,M,T,E,y,S,I){let C=M/y,N=T/S,k=M/2,X=T/2,D=E/2,q=y+1,Z=S+1,W=0,ot=0,J=new F;for(let nt=0;nt<Z;nt++){let it=nt*N-X;for(let Rt=0;Rt<q;Rt++){let Ut=Rt*C-k;J[_]=Ut*x,J[p]=it*v,J[g]=D,c.push(J.x,J.y,J.z),J[_]=0,J[p]=0,J[g]=E>0?1:-1,u.push(J.x,J.y,J.z),h.push(Rt/y),h.push(1-nt/S),W+=1}}for(let nt=0;nt<S;nt++)for(let it=0;it<y;it++){let Rt=d+it+q*nt,Ut=d+it+q*(nt+1),$=d+(it+1)+q*(nt+1),St=d+(it+1)+q*nt;l.push(Rt,Ut,St),l.push(Ut,$,St),ot+=6}o.addGroup(f,ot,I),f+=ot,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var os=class i extends Xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,u=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},At=class i extends Xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,_=[],p=n/2,g=0;x(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new he(h,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function x(){let M=new F,T=new F,E=0,y=(e-t)/n;for(let S=0;S<=r;S++){let I=[],C=S/r,N=C*(e-t)+t;for(let k=0;k<=s;k++){let X=k/s,D=X*l+o,q=Math.sin(D),Z=Math.cos(D);T.x=N*q,T.y=-C*n+p,T.z=N*Z,h.push(T.x,T.y,T.z),M.set(q,y,Z).normalize(),d.push(M.x,M.y,M.z),f.push(X,1-C),I.push(m++)}_.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let C=_[I][S],N=_[I+1][S],k=_[I+1][S+1],X=_[I][S+1];(t>0||I!==0)&&(u.push(C,N,X),E+=3),(e>0||I!==r-1)&&(u.push(N,k,X),E+=3)}c.addGroup(g,E,0),g+=E}function v(M){let T=m,E=new rt,y=new F,S=0,I=M===!0?t:e,C=M===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,p*C,0),d.push(0,C,0),f.push(.5,.5),m++;let N=m;for(let k=0;k<=s;k++){let D=k/s*l+o,q=Math.cos(D),Z=Math.sin(D);y.x=I*Z,y.y=p*C,y.z=I*q,h.push(y.x,y.y,y.z),d.push(0,C,0),E.x=q*.5+.5,E.y=Z*.5*C+.5,f.push(E.x,E.y),m++}for(let k=0;k<s;k++){let X=T+k,D=N+k;M===!0?u.push(D,D+1,X):u.push(D+1,D,X),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Na=class i extends At{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new rt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new Me;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ae(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ae(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ur=class extends Bn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},El=class extends Ur{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Vd=new F,Wd=new F,Ch=new xu,Ph=new xu,Ih=new xu,Fr=class extends Bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Wd.subVectors(s[0],s[1]).add(s[0]),c=Wd);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Vd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Vd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),Ch.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,_,p),Ph.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,_,p),Ih.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,_,p)}else this.curveType==="catmullrom"&&(Ch.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Ph.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Ih.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Ch.calc(l),Ph.calc(l),Ih.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function hm(i,t){let e=1-i;return e*e*t}function um(i,t){return 2*(1-i)*i*t}function dm(i,t){return i*i*t}function da(i,t,e,n){return hm(i,t)+um(i,e)+dm(i,n)}function fm(i,t){let e=1-i;return e*e*e*t}function pm(i,t){let e=1-i;return 3*e*e*i*t}function mm(i,t){return 3*(1-i)*i*i*t}function gm(i,t){return i*i*i*t}function fa(i,t,e,n,s){return fm(i,t)+pm(i,e)+mm(i,n)+gm(i,s)}var Ua=class extends Bn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fa(t,s.x,r.x,a.x,o.x),fa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tl=class extends Bn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fa(t,s.x,r.x,a.x,o.x),fa(t,s.y,r.y,a.y,o.y),fa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fa=class extends Bn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wl=class extends Bn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends Bn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(da(t,s.x,r.x,a.x),da(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ba=class extends Bn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(da(t,s.x,r.x,a.x),da(t,s.y,r.y,a.y),da(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Xd(o,l.x,c.x,u.x,h.x),Xd(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},Al=Object.freeze({__proto__:null,ArcCurve:El,CatmullRomCurve3:Fr,CubicBezierCurve:Ua,CubicBezierCurve3:Tl,EllipseCurve:Ur,LineCurve:Fa,LineCurve3:wl,QuadraticBezierCurve:Oa,QuadraticBezierCurve3:Ba,SplineCurve:ka}),Rl=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Al[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Al[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},za=class extends Rl{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Fa(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Oa(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ua(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ka(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ur(t,e,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Or=class extends za{constructor(t){super(t),this.uuid=fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new za().fromJSON(s))}return this}};function xm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Wf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Sm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,h=l;for(let d=e;d<s;d+=e){let f=i[d],m=i[d+1];f<o&&(o=f),m<l&&(l=m),f>u&&(u=f),m>h&&(h=m)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Ha(r,a,e,o,l,c,0),a}function Wf(i,t,e,n,s){let r;if(s===Dm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=qd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=qd(a/n|0,i[a],i[a+1],r);return r&&Br(r,r.next)&&(Va(r),r=r.next),r}function Hs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Br(e,e.next)||Ge(e.prev,e,e.next)===0)){if(Va(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ha(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Am(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ym(i,n,s,r):_m(i)){t.push(l.i,i.i,c.i),Va(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Mm(Hs(i),t),Ha(i,t,e,n,s,r,2)):a===2&&vm(i,t,e,n,s,r):Ha(Hs(i),t,e,n,s,r,1);break}}}function _m(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&ua(s,o,r,l,a,c,m.x,m.y)&&Ge(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ym(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ge(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(u,h,d),_=Math.max(o,l,c),p=Math.max(u,h,d),g=Bh(f,m,t,e,n),x=Bh(_,p,t,e,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=g&&M&&M.z<=x;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=p&&v!==s&&v!==a&&ua(o,u,l,h,c,d,v.x,v.y)&&Ge(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=f&&M.x<=_&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&ua(o,u,l,h,c,d,M.x,M.y)&&Ge(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=p&&v!==s&&v!==a&&ua(o,u,l,h,c,d,v.x,v.y)&&Ge(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=x;){if(M.x>=f&&M.x<=_&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&ua(o,u,l,h,c,d,M.x,M.y)&&Ge(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Mm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Br(n,s)&&qf(n,e,e.next,s)&&Ga(n,s)&&Ga(s,n)&&(t.push(n.i,e.i,s.i),Va(e),Va(e.next),e=i=s),e=e.next}while(e!==i);return Hs(e)}function vm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Pm(a,o)){let l=Yf(a,o);a=Hs(a,a.next),l=Hs(l,l.next),Ha(a,t,e,n,s,r,0),Ha(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Sm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Wf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Cm(c))}s.sort(bm);for(let r=0;r<s.length;r++)e=Em(s[r],e);return e}function bm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Em(i,t){let e=Tm(i,t);if(!e)return t;let n=Yf(e,i);return Hs(n,n.next),Hs(e,e.next)}function Tm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Br(i,e))return e;do{if(Br(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Xf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Ga(e,i)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&wm(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function wm(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function Am(i,t,e,n){let s=i;do s.z===0&&(s.z=Bh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Rm(s)}function Rm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Bh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Cm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ua(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Xf(i,t,e,n,s,r,a,o)}function Pm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Im(i,t)&&(Ga(i,t)&&Ga(t,i)&&Lm(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||Br(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Br(i,t){return i.x===t.x&&i.y===t.y}function qf(i,t,e,n){let s=sl(Ge(i,t,e)),r=sl(Ge(i,t,n)),a=sl(Ge(e,n,i)),o=sl(Ge(e,n,t));return!!(s!==r&&a!==o||s===0&&il(i,e,t)||r===0&&il(i,n,t)||a===0&&il(e,i,n)||o===0&&il(e,t,n))}function il(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function sl(i){return i>0?1:i<0?-1:0}function Im(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&qf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ga(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function Lm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Yf(i,t){let e=kh(i.i,i.x,i.y),n=kh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function qd(i,t,e,n){let s=kh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Va(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function kh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var zh=class{static triangulate(t,e,n=2){return xm(t,e,n)}},Os=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Yd(t),Zd(n,t);let a=t.length;e.forEach(Yd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Zd(n,e[l]);let o=zh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Yd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Zd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Wa=class i extends Xe{constructor(t=new Or([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Nm,v,M=!1,T,E,y,S;if(g){v=g.getSpacedPoints(u),M=!0,d=!1;let st=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(u,st),E=new F,y=new F,S=new F}d||(p=0,f=0,m=0,_=0);let I=o.extractPoints(c),C=I.shape,N=I.holes;if(!Os.isClockWise(C)){C=C.reverse();for(let st=0,pt=N.length;st<pt;st++){let ut=N[st];Os.isClockWise(ut)&&(N[st]=ut.reverse())}}function X(st){let ut=10000000000000001e-36,Ct=st[0];for(let vt=1;vt<=st.length;vt++){let te=vt%st.length,zt=st[te],de=zt.x-Ct.x,fe=zt.y-Ct.y,Se=de*de+fe*fe,B=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(Ct.x),Math.abs(Ct.y)),Ze=ut*B*B;if(Se<=Ze){st.splice(te,1),vt--;continue}Ct=zt}}X(C),N.forEach(X);let D=N.length,q=C;for(let st=0;st<D;st++){let pt=N[st];C=C.concat(pt)}function Z(st,pt,ut){return pt||Kt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(pt,ut)}let W=C.length;function ot(st,pt,ut){let Ct,vt,te,zt=st.x-pt.x,de=st.y-pt.y,fe=ut.x-st.x,Se=ut.y-st.y,B=zt*zt+de*de,Ze=zt*Se-de*fe;if(Math.abs(Ze)>Number.EPSILON){let ce=Math.sqrt(B),Ie=Math.sqrt(fe*fe+Se*Se),_t=pt.x-de/ce,We=pt.y+zt/ce,Yt=ut.x-Se/Ie,$t=ut.y+fe/Ie,R=((Yt-_t)*Se-($t-We)*fe)/(zt*Se-de*fe);Ct=_t+zt*R-st.x,vt=We+de*R-st.y;let b=Ct*Ct+vt*vt;if(b<=2)return new rt(Ct,vt);te=Math.sqrt(b/2)}else{let ce=!1;zt>Number.EPSILON?fe>Number.EPSILON&&(ce=!0):zt<-Number.EPSILON?fe<-Number.EPSILON&&(ce=!0):Math.sign(de)===Math.sign(Se)&&(ce=!0),ce?(Ct=-de,vt=zt,te=Math.sqrt(B)):(Ct=zt,vt=de,te=Math.sqrt(B/2))}return new rt(Ct/te,vt/te)}let J=[];for(let st=0,pt=q.length,ut=pt-1,Ct=st+1;st<pt;st++,ut++,Ct++)ut===pt&&(ut=0),Ct===pt&&(Ct=0),J[st]=ot(q[st],q[ut],q[Ct]);let nt=[],it,Rt=J.concat();for(let st=0,pt=D;st<pt;st++){let ut=N[st];it=[];for(let Ct=0,vt=ut.length,te=vt-1,zt=Ct+1;Ct<vt;Ct++,te++,zt++)te===vt&&(te=0),zt===vt&&(zt=0),it[Ct]=ot(ut[Ct],ut[te],ut[zt]);nt.push(it),Rt=Rt.concat(it)}let Ut;if(p===0)Ut=Os.triangulateShape(q,N);else{let st=[],pt=[];for(let ut=0;ut<p;ut++){let Ct=ut/p,vt=f*Math.cos(Ct*Math.PI/2),te=m*Math.sin(Ct*Math.PI/2)+_;for(let zt=0,de=q.length;zt<de;zt++){let fe=Z(q[zt],J[zt],te);qt(fe.x,fe.y,-vt),Ct===0&&st.push(fe)}for(let zt=0,de=D;zt<de;zt++){let fe=N[zt];it=nt[zt];let Se=[];for(let B=0,Ze=fe.length;B<Ze;B++){let ce=Z(fe[B],it[B],te);qt(ce.x,ce.y,-vt),Ct===0&&Se.push(ce)}Ct===0&&pt.push(Se)}}Ut=Os.triangulateShape(st,pt)}let $=Ut.length,St=m+_;for(let st=0;st<W;st++){let pt=d?Z(C[st],Rt[st],St):C[st];M?(y.copy(T.normals[0]).multiplyScalar(pt.x),E.copy(T.binormals[0]).multiplyScalar(pt.y),S.copy(v[0]).add(y).add(E),qt(S.x,S.y,S.z)):qt(pt.x,pt.y,0)}for(let st=1;st<=u;st++)for(let pt=0;pt<W;pt++){let ut=d?Z(C[pt],Rt[pt],St):C[pt];M?(y.copy(T.normals[st]).multiplyScalar(ut.x),E.copy(T.binormals[st]).multiplyScalar(ut.y),S.copy(v[st]).add(y).add(E),qt(S.x,S.y,S.z)):qt(ut.x,ut.y,h/u*st)}for(let st=p-1;st>=0;st--){let pt=st/p,ut=f*Math.cos(pt*Math.PI/2),Ct=m*Math.sin(pt*Math.PI/2)+_;for(let vt=0,te=q.length;vt<te;vt++){let zt=Z(q[vt],J[vt],Ct);qt(zt.x,zt.y,h+ut)}for(let vt=0,te=N.length;vt<te;vt++){let zt=N[vt];it=nt[vt];for(let de=0,fe=zt.length;de<fe;de++){let Se=Z(zt[de],it[de],Ct);M?qt(Se.x,Se.y+v[u-1].y,v[u-1].x+ut):qt(Se.x,Se.y,h+ut)}}}Pt(),Xt();function Pt(){let st=s.length/3;if(d){let pt=0,ut=W*pt;for(let Ct=0;Ct<$;Ct++){let vt=Ut[Ct];Oe(vt[2]+ut,vt[1]+ut,vt[0]+ut)}pt=u+p*2,ut=W*pt;for(let Ct=0;Ct<$;Ct++){let vt=Ut[Ct];Oe(vt[0]+ut,vt[1]+ut,vt[2]+ut)}}else{for(let pt=0;pt<$;pt++){let ut=Ut[pt];Oe(ut[2],ut[1],ut[0])}for(let pt=0;pt<$;pt++){let ut=Ut[pt];Oe(ut[0]+W*u,ut[1]+W*u,ut[2]+W*u)}}n.addGroup(st,s.length/3-st,0)}function Xt(){let st=s.length/3,pt=0;bt(q,pt),pt+=q.length;for(let ut=0,Ct=N.length;ut<Ct;ut++){let vt=N[ut];bt(vt,pt),pt+=vt.length}n.addGroup(st,s.length/3-st,1)}function bt(st,pt){let ut=st.length;for(;--ut>=0;){let Ct=ut,vt=ut-1;vt<0&&(vt=st.length-1);for(let te=0,zt=u+p*2;te<zt;te++){let de=W*te,fe=W*(te+1),Se=pt+Ct+de,B=pt+vt+de,Ze=pt+vt+fe,ce=pt+Ct+fe;Zt(Se,B,Ze,ce)}}}function qt(st,pt,ut){l.push(st),l.push(pt),l.push(ut)}function Oe(st,pt,ut){re(st),re(pt),re(ut);let Ct=s.length/3,vt=x.generateTopUV(n,s,Ct-3,Ct-2,Ct-1);ue(vt[0]),ue(vt[1]),ue(vt[2])}function Zt(st,pt,ut,Ct){re(st),re(pt),re(Ct),re(pt),re(ut),re(Ct);let vt=s.length/3,te=x.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);ue(te[0]),ue(te[1]),ue(te[3]),ue(te[1]),ue(te[2]),ue(te[3])}function re(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function ue(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Um(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Al[s.type]().fromJSON(s)),new i(n,t.options)}},Nm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new rt(r,a),new rt(o,l),new rt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],_=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-h),new rt(d,1-m),new rt(_,1-g)]:[new rt(o,1-l),new rt(u,1-h),new rt(f,1-m),new rt(p,1-g)]}};function Um(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var kr=class i extends Xe{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,h=new F,d=new rt,f=new F,m=new F,_=new F,p=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-p,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let x=0;x<=e;x++){let v=n+x*u*s,M=Math.sin(v),T=Math.cos(v);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*M,h.y=t[E].y,h.z=t[E].x*T,a.push(h.x,h.y,h.z),d.x=x/e,d.y=E/(t.length-1),o.push(d.x,d.y);let y=l[3*E+0]*M,S=l[3*E+1],I=l[3*E+0]*T;c.push(y,S,I)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){let M=v+x*t.length,T=M,E=M+t.length,y=M+t.length+1,S=M+1;r.push(T,E,S),r.push(y,S,E)}this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("uv",new he(o,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var kn=class i extends Xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=e/l,f=[],m=[],_=[],p=[];for(let g=0;g<u;g++){let x=g*d-a;for(let v=0;v<c;v++){let M=v*h-r;m.push(M,-x,0),_.push(0,0,1),p.push(v/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let v=x+c*g,M=x+c*(g+1),T=x+1+c*(g+1),E=x+1+c*g;f.push(v,M,E),f.push(M,T,E)}this.setIndex(f),this.setAttribute("position",new he(m,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Xa=class i extends Xe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=t,d=(e-t)/s,f=new F,m=new rt;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let g=r+p/n*a;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,u.push(m.x,m.y)}h+=d}for(let _=0;_<s;_++){let p=_*(n+1);for(let g=0;g<n;g++){let x=g+p,v=x,M=x+n+1,T=x+n+2,E=x+1;o.push(v,M,E),o.push(M,T,E)}}this.setIndex(o),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var bn=class i extends Xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new F,d=new F,f=[],m=[],_=[],p=[];for(let g=0;g<=n;g++){let x=[],v=g/n,M=a+v*o,T=t*Math.cos(M),E=Math.sqrt(t*t-T*T),y=0;g===0&&a===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let I=S/e,C=s+I*r;h.x=-E*Math.cos(C),h.y=T,h.z=E*Math.sin(C),m.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),p.push(I+y,1-v),x.push(c++)}u.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let v=u[g][x+1],M=u[g][x],T=u[g+1][x],E=u[g+1][x+1];(g!==0||a>0)&&f.push(v,M,E),(g!==n-1||l<Math.PI)&&f.push(M,T,E)}this.setIndex(f),this.setAttribute("position",new he(m,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qe=class i extends Xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new F,f=new F,m=new F;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let g=0;g<=s;g++){let x=g/s*r;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),m.subVectors(f,d).normalize(),u.push(m.x,m.y,m.z),h.push(g/s),h.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let g=(s+1)*_+p-1,x=(s+1)*(_-1)+p-1,v=(s+1)*(_-1)+p,M=(s+1)*_+p;l.push(g,x,M),l.push(x,v,M)}this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var qa=class i extends Xe{constructor(t=new Ba(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new rt,u=new F,h=[],d=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new he(h,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function _(){for(let v=0;v<e;v++)p(v);p(r===!1?e:0),x(),g()}function p(v){u=t.getPointAt(v/e,u);let M=a.normals[v],T=a.binormals[v];for(let E=0;E<=s;E++){let y=E/s*Math.PI*2,S=Math.sin(y),I=-Math.cos(y);l.x=I*M.x+S*T.x,l.y=I*M.y+S*T.y,l.z=I*M.z+S*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function g(){for(let v=1;v<=e;v++)for(let M=1;M<=s;M++){let T=(s+1)*(v-1)+(M-1),E=(s+1)*v+(M-1),y=(s+1)*v+M,S=(s+1)*(v-1)+M;m.push(T,E,S),m.push(E,y,S)}}function x(){for(let v=0;v<=e;v++)for(let M=0;M<=s;M++)c.x=v/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Al[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Jd(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Jd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=Js(i[e]);for(let s in n)t[s]=n[s]}return t}function Jd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Fm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _u(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Zf={clone:Js,merge:xn},Om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pi=class extends fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Om,this.fragmentShader=Bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=Fm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Cl=class extends pi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kt=class extends fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Gs=class extends kt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Pl=class extends fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Il=class extends fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Er(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function rl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ll=class extends ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nh,endingEnd:Nh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uh:r=t,o=2*e-n;break;case Fh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uh:a=t,l=2*n-e;break;case Fh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),_=m*m,p=_*m,g=-d*p+2*d*_-d*m,x=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*m+1,v=(-1-f)*p+(1.5+f)*_+.5*m,M=f*p-f*_;for(let T=0;T!==o;++T)r[T]=g*a[u+T]+x*a[c+T]+v*a[l+T]+M*a[h+T];return r}},Dl=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},Nl=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ul=class extends ls{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-e)/(s-e),_=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*m;return r}let d=o*2,f=t-1;for(let m=0;m!==o;++m){let _=a[c+m],p=a[l+m],g=f*d+m*2,x=h[g],v=h[g+1],M=t*d+m*2,T=u[M],E=u[M+1],y=zm(n,e,x,T,s);r[m]=Jf(y,_,v,E,p)}return r}};function Jf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function km(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function zm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Jf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=km(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),rl(t.settings)&&(n.settings={inTangents:Er(t.settings.inTangents,Array),outTangents:Er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ul(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pa:e=this.InterpolantFactoryMethodDiscrete;break;case _l:e=this.InterpolantFactoryMethodLinear;break;case ll:e=this.InterpolantFactoryMethodSmooth;break;case Dh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pa;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return ll;case this.InterpolantFactoryMethodBezier:return Dh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;rl(this.settings)&&(Kd(this.settings.inTangents,t),Kd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;rl(this.settings)&&($d(this.settings.inTangents,t),$d(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&V0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ll,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let _=e[h+m];if(_!==e[d+m]||_!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,rl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function $d(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=_l;var cs=class extends zn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=pa;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Fl.prototype.ValueTypeName="color";var Ol=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Ol.prototype.ValueTypeName="number";var Bl=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Fn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ya=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}};Ya.prototype.ValueTypeName="quaternion";Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends zn{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=pa;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};kl.prototype.ValueTypeName="vector";var zl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kf=new zl,Hl=class{constructor(t){this.manager=t!==void 0?t:Kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs=class extends Fe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Za=class extends Vs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Lh=new Me,jd=new F,Qd=new F,zr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;jd.setFromMatrixPosition(t.matrixWorld),e.position.copy(jd),Qd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Lh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Cr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Lh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},al=new F,ol=new Fn,hi=new F,Ja=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(al,ol,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ol,hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(al,ol,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ol,hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rs=new F,tf=new rt,ef=new rt,cn=class extends Ja{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ya*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ya*2*Math.atan(Math.tan(oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,tf,ef),e.subVectors(ef,tf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hh=class extends zr{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=ya*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ka=class extends Vs{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Hh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Gh=class extends zr{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},$a=class extends Vs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ja=class extends Ja{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vh=class extends zr{constructor(){super(new ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qa=class extends Vs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new Vh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Tr=-90,wr=1,Hr=class extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Tr,wr,t,e);s.layers=this.layers,this.add(s);let r=new cn(Tr,wr,t,e);r.layers=this.layers,this.add(r);let a=new cn(Tr,wr,t,e);a.layers=this.layers,this.add(a);let o=new cn(Tr,wr,t,e);o.layers=this.layers,this.add(o);let l=new cn(Tr,wr,t,e);l.layers=this.layers,this.add(l);let c=new cn(Tr,wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Gl=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var yu="\\[\\]\\.:\\/",Hm=new RegExp("["+yu+"]","g"),Mu="[^"+yu+"]",Gm="[^"+yu.replace("\\.","")+"]",Vm=/((?:WC+[\/:])*)/.source.replace("WC",Mu),Wm=/(WCOD+)?/.source.replace("WCOD",Gm),Xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mu),qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mu),Ym=new RegExp("^"+Vm+Wm+Xm+qm+"$"),Zm=["material","materials","bones","map"],Wh=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hm,"")}static parseTrackName(t){let e=Ym.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Wh;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ZM=new Float32Array(1);var Xh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function vu(i,t,e,n){let s=Jm(n);switch(e){case hu:return i*t;case Jl:return i*t/s.components*s.byteLength;case Kl:return i*t/s.components*s.byteLength;case ds:return i*t*2/s.components*s.byteLength;case $l:return i*t*2/s.components*s.byteLength;case uu:return i*t*3/s.components*s.byteLength;case oi:return i*t*4/s.components*s.byteLength;case jl:return i*t*4/s.components*s.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tc:case nc:return Math.max(i,16)*Math.max(t,8)/4;case Ql:case ec:return Math.max(i,8)*Math.max(t,8)/2;case ic:case sc:case ac:case oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rc:case ao:case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case bc:case Ec:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wc:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oo:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jm(i){switch(i){case Ln:case au:return{byteLength:1,components:1};case Xr:case ou:case ai:return{byteLength:2,components:1};case Yl:case Zl:return{byteLength:2,components:4};case ri:case ql:case Jn:return{byteLength:4,components:1};case lu:case cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function _p(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $m(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],_=h[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let _=h[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qm=`#ifdef USE_ALPHAHASH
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
#endif`,tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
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
#endif`,rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ag=`#ifdef USE_BATCHING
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
#endif`,og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ug=`#ifdef USE_IRIDESCENCE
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
#endif`,dg=`#ifdef USE_BUMPMAP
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vg=`#define PI 3.141592653589793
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
} // validated`,Sg=`vec3 transformedNormal = objectNormal;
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
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bg=`#ifdef USE_GRADIENTMAP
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
}`,kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zg=`PhysicalMaterial material;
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
#endif`,Jg=`uniform sampler2D dfgLUT;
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
}`,Kg=`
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ox=`#if defined( USE_POINTS_UV )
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
#endif`,lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ux=`#if defined( USE_MORPHCOLORS )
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
#endif`,dx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`#ifdef USE_MORPHTARGETS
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
#endif`,px=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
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
#endif`,vx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ax=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Px=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fx=`float getShadowMask() {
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
}`,Ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,kx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jx=`uniform sampler2D t2D;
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t_=`uniform float backgroundBlurriness;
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
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i_=`#include <common>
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
}`,s_=`#if DEPTH_PACKING == 3200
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
}`,r_=`#define DISTANCE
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
}`,a_=`#define DISTANCE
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`uniform float scale;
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
}`,h_=`uniform vec3 diffuse;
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
}`,u_=`#include <common>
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
}`,d_=`uniform vec3 diffuse;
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
}`,f_=`#define LAMBERT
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
}`,p_=`#define LAMBERT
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
}`,m_=`#define MATCAP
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
}`,g_=`#define MATCAP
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
}`,x_=`#define NORMAL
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
}`,__=`#define NORMAL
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
}`,y_=`#define PHONG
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
}`,M_=`#define PHONG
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
}`,v_=`#define STANDARD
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
}`,S_=`#define STANDARD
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
}`,b_=`#define TOON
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
}`,E_=`#define TOON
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
}`,T_=`uniform float size;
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
}`,w_=`uniform vec3 diffuse;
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
}`,A_=`#include <common>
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
}`,R_=`uniform vec3 color;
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
}`,C_=`uniform float rotation;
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
}`,P_=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:jm,alphahash_pars_fragment:Qm,alphamap_fragment:tg,alphamap_pars_fragment:eg,alphatest_fragment:ng,alphatest_pars_fragment:ig,aomap_fragment:sg,aomap_pars_fragment:rg,batching_pars_vertex:ag,batching_vertex:og,begin_vertex:lg,beginnormal_vertex:cg,bsdfs:hg,iridescence_fragment:ug,bumpmap_pars_fragment:dg,clipping_planes_fragment:fg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:xg,color_pars_fragment:_g,color_pars_vertex:yg,color_vertex:Mg,common:vg,defaultnormal_vertex:Sg,displacementmap_pars_vertex:bg,displacementmap_vertex:Eg,emissivemap_fragment:Tg,emissivemap_pars_fragment:wg,colorspace_fragment:Ag,colorspace_pars_fragment:Rg,envmap_fragment:Cg,envmap_common_pars_fragment:Pg,envmap_pars_fragment:Ig,envmap_pars_vertex:Lg,envmap_physical_pars_fragment:Vg,envmap_vertex:Dg,fog_vertex:Ng,fog_pars_vertex:Ug,fog_fragment:Fg,fog_pars_fragment:Og,gradientmap_pars_fragment:Bg,lightmap_pars_fragment:kg,lights_lambert_fragment:zg,lights_lambert_pars_fragment:Hg,lights_pars_begin:Gg,lights_toon_fragment:Wg,lights_toon_pars_fragment:Xg,lights_phong_fragment:qg,lights_phong_pars_fragment:Yg,lights_physical_fragment:Zg,lights_physical_pars_fragment:Jg,lights_fragment_begin:Kg,lights_fragment_maps:$g,lights_fragment_end:jg,lightprobes_pars_fragment:Qg,logdepthbuf_fragment:tx,logdepthbuf_pars_fragment:ex,logdepthbuf_pars_vertex:nx,logdepthbuf_vertex:ix,map_fragment:sx,map_pars_fragment:rx,map_particle_fragment:ax,map_particle_pars_fragment:ox,metalnessmap_fragment:lx,metalnessmap_pars_fragment:cx,morphinstance_vertex:hx,morphcolor_vertex:ux,morphnormal_vertex:dx,morphtarget_pars_vertex:fx,morphtarget_vertex:px,normal_fragment_begin:mx,normal_fragment_maps:gx,normal_pars_fragment:xx,normal_pars_vertex:_x,normal_vertex:yx,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:vx,clearcoat_normal_fragment_maps:Sx,clearcoat_pars_fragment:bx,iridescence_pars_fragment:Ex,opaque_fragment:Tx,packing:wx,premultiplied_alpha_fragment:Ax,project_vertex:Rx,dithering_fragment:Cx,dithering_pars_fragment:Px,roughnessmap_fragment:Ix,roughnessmap_pars_fragment:Lx,shadowmap_pars_fragment:Dx,shadowmap_pars_vertex:Nx,shadowmap_vertex:Ux,shadowmask_pars_fragment:Fx,skinbase_vertex:Ox,skinning_pars_vertex:Bx,skinning_vertex:kx,skinnormal_vertex:zx,specularmap_fragment:Hx,specularmap_pars_fragment:Gx,tonemapping_fragment:Vx,tonemapping_pars_fragment:Wx,transmission_fragment:Xx,transmission_pars_fragment:qx,uv_pars_fragment:Yx,uv_pars_vertex:Zx,uv_vertex:Jx,worldpos_vertex:Kx,background_vert:$x,background_frag:jx,backgroundCube_vert:Qx,backgroundCube_frag:t_,cube_vert:e_,cube_frag:n_,depth_vert:i_,depth_frag:s_,distance_vert:r_,distance_frag:a_,equirect_vert:o_,equirect_frag:l_,linedashed_vert:c_,linedashed_frag:h_,meshbasic_vert:u_,meshbasic_frag:d_,meshlambert_vert:f_,meshlambert_frag:p_,meshmatcap_vert:m_,meshmatcap_frag:g_,meshnormal_vert:x_,meshnormal_frag:__,meshphong_vert:y_,meshphong_frag:M_,meshphysical_vert:v_,meshphysical_frag:S_,meshtoon_vert:b_,meshtoon_frag:E_,points_vert:T_,points_frag:w_,shadow_vert:A_,shadow_frag:R_,sprite_vert:C_,sprite_frag:P_},Tt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},xi={basic:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:xn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:xn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:xn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:xn([Tt.points,Tt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:xn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:xn([Tt.common,Tt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:xn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:xn([Tt.sprite,Tt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:xn([Tt.common,Tt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:xn([Tt.lights,Tt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};xi.physical={uniforms:xn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Ic={r:0,b:0,g:0},I_=new Me,yp=new jt;yp.set(-1,0,0,0,1,0,0,0,1);function L_(i,t,e,n,s,r){let a=new Ft(0),o=s===!0?0:1,l,c,u=null,h=0,d=null;function f(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let M=x.backgroundBlurriness>0;v=t.get(v,M)}return v}function m(x){let v=!1,M=f(x);M===null?p(a,o):M&&M.isColor&&(p(M,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,v){let M=f(v);M&&M.isCubeTexture?(c===void 0&&(c=new Gt(new gn(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:Js(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(I_.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yp),c.material.toneMapped=ge.getTransfer(M.colorSpace)!==Te,(u!==M||h!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Gt(new kn(2,2),new pi({name:"BackgroundMaterial",uniforms:Js(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ge.getTransfer(M.colorSpace)!==Te,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,v){x.getRGB(Ic,_u(i)),e.buffers.color.setClear(Ic.r,Ic.g,Ic.b,v,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),o=v,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,p(a,o)},render:m,addToRenderList:_,dispose:g}}function D_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(N,k,X,D,q){let Z=!1,W=h(N,D,X,k);r!==W&&(r=W,c(r.object)),Z=f(N,D,X,q),Z&&m(N,D,X,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,M(N,k,X,D),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function h(N,k,X,D){let q=D.wireframe===!0,Z=n[k.id];Z===void 0&&(Z={},n[k.id]=Z);let W=N.isInstancedMesh===!0?N.id:0,ot=Z[W];ot===void 0&&(ot={},Z[W]=ot);let J=ot[X.id];J===void 0&&(J={},ot[X.id]=J);let nt=J[q];return nt===void 0&&(nt=d(l()),J[q]=nt),nt}function d(N){let k=[],X=[],D=[];for(let q=0;q<e;q++)k[q]=0,X[q]=0,D[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:X,attributeDivisors:D,object:N,attributes:{},index:null}}function f(N,k,X,D){let q=r.attributes,Z=k.attributes,W=0,ot=X.getAttributes();for(let J in ot)if(ot[J].location>=0){let it=q[J],Rt=Z[J];if(Rt===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(Rt=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(Rt=N.instanceColor)),it===void 0||it.attribute!==Rt||Rt&&it.data!==Rt.data)return!0;W++}return r.attributesNum!==W||r.index!==D}function m(N,k,X,D){let q={},Z=k.attributes,W=0,ot=X.getAttributes();for(let J in ot)if(ot[J].location>=0){let it=Z[J];it===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(it=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(it=N.instanceColor));let Rt={};Rt.attribute=it,it&&it.data&&(Rt.data=it.data),q[J]=Rt,W++}r.attributes=q,r.attributesNum=W,r.index=D}function _(){let N=r.newAttributes;for(let k=0,X=N.length;k<X;k++)N[k]=0}function p(N){g(N,0)}function g(N,k){let X=r.newAttributes,D=r.enabledAttributes,q=r.attributeDivisors;X[N]=1,D[N]===0&&(i.enableVertexAttribArray(N),D[N]=1),q[N]!==k&&(i.vertexAttribDivisor(N,k),q[N]=k)}function x(){let N=r.newAttributes,k=r.enabledAttributes;for(let X=0,D=k.length;X<D;X++)k[X]!==N[X]&&(i.disableVertexAttribArray(X),k[X]=0)}function v(N,k,X,D,q,Z,W){W===!0?i.vertexAttribIPointer(N,k,X,q,Z):i.vertexAttribPointer(N,k,X,D,q,Z)}function M(N,k,X,D){_();let q=D.attributes,Z=X.getAttributes(),W=k.defaultAttributeValues;for(let ot in Z){let J=Z[ot];if(J.location>=0){let nt=q[ot];if(nt===void 0&&(ot==="instanceMatrix"&&N.instanceMatrix&&(nt=N.instanceMatrix),ot==="instanceColor"&&N.instanceColor&&(nt=N.instanceColor)),nt!==void 0){let it=nt.normalized,Rt=nt.itemSize,Ut=t.get(nt);if(Ut===void 0)continue;let $=Ut.buffer,St=Ut.type,Pt=Ut.bytesPerElement,Xt=St===i.INT||St===i.UNSIGNED_INT||nt.gpuType===ql;if(nt.isInterleavedBufferAttribute){let bt=nt.data,qt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Oe=nt.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Zt=0;Zt<J.locationSize;Zt++)g(J.location+Zt,bt.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Zt=0;Zt<J.locationSize;Zt++)p(J.location+Zt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Zt=0;Zt<J.locationSize;Zt++)v(J.location+Zt,Rt/J.locationSize,St,it,qt*Pt,(Oe+Rt/J.locationSize*Zt)*Pt,Xt)}else{if(nt.isInstancedBufferAttribute){for(let bt=0;bt<J.locationSize;bt++)g(J.location+bt,nt.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let bt=0;bt<J.locationSize;bt++)p(J.location+bt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let bt=0;bt<J.locationSize;bt++)v(J.location+bt,Rt/J.locationSize,St,it,Rt*Pt,Rt/J.locationSize*bt*Pt,Xt)}}else if(W!==void 0){let it=W[ot];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(J.location,it);break;case 3:i.vertexAttrib3fv(J.location,it);break;case 4:i.vertexAttrib4fv(J.location,it);break;default:i.vertexAttrib1fv(J.location,it)}}}}x()}function T(){I();for(let N in n){let k=n[N];for(let X in k){let D=k[X];for(let q in D){let Z=D[q];for(let W in Z)u(Z[W].object),delete Z[W];delete D[q]}}delete n[N]}}function E(N){if(n[N.id]===void 0)return;let k=n[N.id];for(let X in k){let D=k[X];for(let q in D){let Z=D[q];for(let W in Z)u(Z[W].object),delete Z[W];delete D[q]}}delete n[N.id]}function y(N){for(let k in n){let X=n[k];for(let D in X){let q=X[D];if(q[N.id]===void 0)continue;let Z=q[N.id];for(let W in Z)u(Z[W].object),delete Z[W];delete q[N.id]}}}function S(N){for(let k in n){let X=n[k],D=N.isInstancedMesh===!0?N.id:0,q=X[D];if(q!==void 0){for(let Z in q){let W=q[Z];for(let ot in W)u(W[ot].object),delete W[ot];delete q[Z]}delete X[D],Object.keys(X).length===0&&delete n[k]}}}function I(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function N_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function U_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==oi&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Ln&&y!==Jn&&!S&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Jt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:M,maxSamples:T,samples:E}}function F_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new si,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,g=i.get(h);if(!s||m===null||m.length===0||r&&!p)r?u(null):c();else{let x=r?0:n,v=x*4,M=g.clippingState||null;l.value=M,M=u(m,d,v,f);for(let T=0;T!==v;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,m){let _=h!==null?h.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=f+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let v=0,M=f;v!==_;++v,M+=4)a.copy(h[v]).applyMatrix4(x,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var ho=class extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ia(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gn(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:Xs});r.uniforms.tEquirect.value=e;let a=new Gt(s,r),o=e.minFilter;return e.minFilter===Hi&&(e.minFilter=vn),new Hr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},$f=256,O_=3,B_=20,Mp=256,vp=16,k_=3,z_=new F,H_=new Ft,Dc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Hr(1,10,null),this._boxMesh=new Gt(new gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=z_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(H_));let p=new Hr(n,s,u);return p.position.copy(o),p.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max($f,kf(t))}_fromTexture(t,e){t.mapping===Ys||t.mapping===Wr?this._setSize(t.image.length===0?$f:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=jf(t,!1,!1),n=Math.log2(t)-O_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ys||t.mapping===Wr?(this._cubemapMaterial===null&&(this._cubemapMaterial=tp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=G_(),this._integrationMaterial=V_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/vp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-k_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Mp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=W_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function jf(i,t,e){return new ho(i,{minFilter:Hi,generateMipmaps:t,type:ai,colorSpace:ma,depthBuffer:e})}function uo(i,t,e){return new pi({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:En,blending:Xs,depthTest:!1,depthWrite:!1})}function G_(){return uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mp}u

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
	`)}function V_(){return uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vp}},`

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
	`)}function W_(){return uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${B_}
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
	`)}function Qf(){return uo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tp(){return uo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function X_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Vl||f===Wl)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new ho(m.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Vl||f===Wl,_=f===Ys||f===Wr;if(m||_){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Dc(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let x=d.image;return m&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Dc(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,f){return f===Vl?d.mapping=Ys:f===Wl&&(d.mapping=Wr),d}function l(d){let f=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function q_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Bs("WebGLRenderer: "+n+" extension not supported."),s}}}function Y_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function u(m){let _=m.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function h(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let x=_!==null?_.array.length:p.array.length/3-1,v=p.count>=65535?Ta:Ea,M=new v(Math.ceil(x/3)*6,1),T=M.array;if(_!==null){let y=_.array;g=_.version;for(let S=0,I=0;S<x;S+=3){let C=y[S+0],N=y[S+1],k=y[S+2];T[I++]=C,T[I++]=N,T[I++]=N,T[I++]=k,T[I++]=k,T[I++]=C}}else{g=p.version;for(let y=0,S=0;y<x;y+=3){let I=y+0,C=y+1,N=y+2;T[S++]=I,T[S++]=C,T[S++]=C,T[S++]=N,T[S++]=N,T[S++]=I}}M.version=g;let E=r.get(m);E&&t.remove(E),r.set(m,M)}function d(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&h(m)}else h(m);return r.get(m)}function f(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Z_(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),e.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),e.update(d,n,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function J_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function K_(i,t,e){let n=new WeakMap,s=new ze;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let I=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),_===!0&&(v=3);let M=o.attributes.position.count*v,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*T*4*h),y=new Ma(E,M,T,h);y.type=Jn,y.needsUpdate=!0;let S=v*4;for(let C=0;C<h;C++){let N=p[C],k=g[C],X=x[C],D=M*T*4*C;for(let q=0;q<N.count;q++){let Z=q*S;f===!0&&(s.fromBufferAttribute(N,q),E[D+Z+0]=s.x,E[D+Z+1]=s.y,E[D+Z+2]=s.z,E[D+Z+3]=0),m===!0&&(s.fromBufferAttribute(k,q),E[D+Z+4]=s.x,E[D+Z+5]=s.y,E[D+Z+6]=s.z,E[D+Z+7]=0),_===!0&&(s.fromBufferAttribute(X,q),E[D+Z+8]=s.x,E[D+Z+9]=s.y,E[D+Z+10]=s.z,E[D+Z+11]=X.itemSize===4?s.w:1)}}d={count:h,texture:y,size:new rt(M,T)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function $_(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var j_={[Qh]:"LINEAR_TONE_MAPPING",[tu]:"REINHARD_TONE_MAPPING",[eu]:"CINEON_TONE_MAPPING",[to]:"ACES_FILMIC_TONE_MAPPING",[iu]:"AGX_TONE_MAPPING",[su]:"NEUTRAL_TONE_MAPPING",[nu]:"CUSTOM_TONE_MAPPING"};function Q_(i,t,e,n,s,r){let a=new On(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Xe;u.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new he([0,2,0,0,2,0],2));let h=new Cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Gt(u,h),f=new ja(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,x=null,v=[],M=!1;this.setSize=function(T,E){a.setSize(T,E),o!==null&&o.setSize(T,E),l!==null&&l.setSize(T,E);for(let y=0;y<v.length;y++){let S=v[y];S.setSize&&S.setSize(T,E)}},this.setEffects=function(T){v=T,M=v.length>0&&v[0].isRenderPass===!0;let E=a.width,y=a.height;v.length>0&&o===null&&(o=new On(E,y,{type:ai,depthBuffer:!1,stencilBuffer:!1}),l=new On(E,y,{type:ai,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&v.some(I=>I.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new zi(E,y),r===!0&&(c.format=Gi,c.type=Zs)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let I=0;I<v.length;I++){let C=v[I];C.setSize&&C.setSize(E,y),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,E){if(p||T.toneMapping===mi&&v.length===0)return!1;if(x=E,E!==null){let y=E.width,S=E.height;(a.width!==y||a.height!==S)&&this.setSize(y,S)}return M===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=mi,!0},this.hasRenderPass=function(){return M},this.end=function(T,E){T.toneMapping=g,p=!0;let y=a,S=o;for(let I=0;I<v.length;I++){let C=v[I];C.enabled!==!1&&(C.render(T,S,y,E),C.needsSwap!==!1&&(y=S,S=S===o?l:o))}if(m!==T.outputColorSpace||_!==T.toneMapping){m=T.outputColorSpace,_=T.toneMapping,h.defines={},ge.getTransfer(m)===Te&&(h.defines.SRGB_TRANSFER="");let I=j_[_];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(x),T.render(d,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Sp=new Sn,bp=new zi(1,1),Ep=new La(1),Tp=new Ma,wp=new vl,Ap=new Ia,ep=[],np=[],ip=new Float32Array(16),sp=new Float32Array(9),rp=new Float32Array(4);function Yr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ep[s];if(r===void 0&&(r=new Float32Array(s),ep[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Uc(i,t){let e=np[t];e===void 0&&(e=new Int32Array(t),np[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ty(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function sy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;rp.set(n),i.uniformMatrix2fv(this.addr,!1,rp),Qe(e,n)}}function ry(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;sp.set(n),i.uniformMatrix3fv(this.addr,!1,sp),Qe(e,n)}}function ay(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;ip.set(n),i.uniformMatrix4fv(this.addr,!1,ip),Qe(e,n)}}function oy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function uy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function Fc(i){return i.version===0&&(i.compareFunction=pu,i.needsUpdate=!0),i}function my(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fc(bp):r=Sp,e.setTexture2D(t||r,s)}function gy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wp,s)}function xy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fc(Ep):r=Ap,e.setTextureCube(t||r,s)}function _y(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Tp,s)}function yy(i){switch(i){case 5126:return ty;case 35664:return ey;case 35665:return ny;case 35666:return iy;case 35674:return sy;case 35675:return ry;case 35676:return ay;case 5124:case 35670:return oy;case 35667:case 35671:return ly;case 35668:case 35672:return cy;case 35669:case 35673:return hy;case 5125:return uy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return xy;case 36289:case 36303:case 36311:case 36292:return _y}}function My(i,t){i.uniform1fv(this.addr,t)}function vy(i,t){let e=Yr(t,this.size,2);i.uniform2fv(this.addr,e)}function Sy(i,t){let e=Yr(t,this.size,3);i.uniform3fv(this.addr,e)}function by(i,t){let e=Yr(t,this.size,4);i.uniform4fv(this.addr,e)}function Ey(i,t){let e=Yr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ty(i,t){let e=Yr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function wy(i,t){let e=Yr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ay(i,t){i.uniform1iv(this.addr,t)}function Ry(i,t){i.uniform2iv(this.addr,t)}function Cy(i,t){i.uniform3iv(this.addr,t)}function Py(i,t){i.uniform4iv(this.addr,t)}function Iy(i,t){i.uniform1uiv(this.addr,t)}function Ly(i,t){i.uniform2uiv(this.addr,t)}function Dy(i,t){i.uniform3uiv(this.addr,t)}function Ny(i,t){i.uniform4uiv(this.addr,t)}function Uy(i,t,e){let n=this.cache,s=t.length,r=Uc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Fc(bp):a=Sp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Fy(i,t,e){let n=this.cache,s=t.length,r=Uc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||wp,r[a])}function Oy(i,t,e){let n=this.cache,s=t.length,r=Uc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Fc(Ep):a=Ap;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function By(i,t,e){let n=this.cache,s=t.length,r=Uc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Tp,r[a])}function ky(i){switch(i){case 5126:return My;case 35664:return vy;case 35665:return Sy;case 35666:return by;case 35674:return Ey;case 35675:return Ty;case 35676:return wy;case 5124:case 35670:return Ay;case 35667:case 35671:return Ry;case 35668:case 35672:return Cy;case 35669:case 35673:return Py;case 5125:return Iy;case 36294:return Ly;case 36295:return Dy;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return Uy;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return By}}var Eu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yy(e.type)}},Tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ky(e.type)}},wu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Su=/(\w+)(\])?(\[|\.)?/g;function ap(i,t){i.seq.push(t),i.map[t.id]=t}function zy(i,t,e){let n=i.name,s=n.length;for(Su.lastIndex=0;;){let r=Su.exec(n),a=Su.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ap(e,c===void 0?new Eu(o,i,t):new Tu(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new wu(o),ap(e,h)),e=h}}}var qr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);zy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function op(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Hy=37297,Gy=0;function Vy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var lp=new jt;function Wy(i){ge._getMatrix(lp,ge.workingColorSpace,i);let t=`mat3( ${lp.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case ga:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Vy(i.getShaderSource(t),o)}else return r}function Xy(i,t){let e=Wy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qy={[Qh]:"Linear",[tu]:"Reinhard",[eu]:"Cineon",[to]:"ACESFilmic",[iu]:"AgX",[su]:"Neutral",[nu]:"Custom"};function Yy(i,t){let e=qy[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lc=new F;function Zy(){ge.getLuminanceCoefficients(Lc);let i=Lc.x.toFixed(4),t=Lc.y.toFixed(4),e=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function Ky(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $y(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function co(i){return i!==""}function hp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function up(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(i){return i.replace(jy,Qy)}function Qy(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Au(e)}var t1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dp(i){return i.replace(t1,e1)}function e1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var n1={[Ws]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function i1(i){return n1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var s1={[Wr]:"ENVMAP_MODE_REFRACTION"};function r1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":s1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var a1={[jh]:"ENVMAP_BLENDING_MULTIPLY",[Ef]:"ENVMAP_BLENDING_MIX",[Tf]:"ENVMAP_BLENDING_ADD"};function o1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":a1[i.combine]||"ENVMAP_BLENDING_NONE"}function l1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=i1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=r1(e),h=o1(e),d=Jy(e),f=Ky(r),m=s.createProgram(),_,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(co).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(co).join(`
`),p.length>0&&(p+=`
`)):(_=[fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),p=[fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?se.tonemapping_pars_fragment:"",e.toneMapping!==mi?Yy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Xy("linearToOutputTexel",e.outputColorSpace),Zy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(co).join(`
`)),a=Au(a),a=hp(a,e),a=up(a,e),o=Au(o),o=hp(o,e),o=up(o,e),a=dp(a),o=dp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=g+_+a,v=g+p+o,M=op(s,s.VERTEX_SHADER,x),T=op(s,s.FRAGMENT_SHADER,v);s.attachShader(m,M),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",k=s.getShaderInfoLog(M)||"",X=s.getShaderInfoLog(T)||"",D=N.trim(),q=k.trim(),Z=X.trim(),W=!0,ot=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,T);else{let J=cp(s,M,"vertex"),nt=cp(s,T,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+J+`
`+nt)}else D!==""?Jt("WebGLProgram: Program Info Log:",D):(q===""||Z==="")&&(ot=!1);ot&&(C.diagnostics={runnable:W,programLog:D,vertexShader:{log:q,prefix:_},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(M),s.deleteShader(T),y=new qr(s,m),S=$y(s,m)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,Hy)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}var c1=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cu(t),e.set(t,n)),n}},Cu=class{constructor(t){this.id=c1++,this.code=t,this.usedTimes=0}};function h1(i){return i===ds||i===ao||i===oo}function u1(i,t,e,n,s,r){let a=new va,o=new Ru,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,S,I,C,N,k){let X=C.fog,D=N.geometry,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,Z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,W=t.get(y.envMap||q,Z),ot=d[y.type],J=n.precision;y.precision!==null&&(J=n.getMaxPrecision(y.precision),J!==y.precision&&Jt("WebGLProgram.getParameters:",y.precision,"not supported, using",J,"instead."));let nt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,it=nt!==void 0?nt.length:0,Rt=0;D.morphAttributes.position!==void 0&&(Rt=1),D.morphAttributes.normal!==void 0&&(Rt=2),D.morphAttributes.color!==void 0&&(Rt=3);let Ut,$,St,Pt;if(ot){let Et=xi[ot];Ut=Et.vertexShader,$=Et.fragmentShader}else{Ut=y.vertexShader,$=y.fragmentShader;let Et=o.getVertexShaderStage(y),we=o.getFragmentShaderStage(y);o.update(y,Et,we),St=Et.id,Pt=we.id}let Xt=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),qt=N.isInstancedMesh===!0,Oe=N.isBatchedMesh===!0,Zt=!!y.map,re=!!y.matcap,ue=!!W,st=ue&&W.isPMREMTexture===!0,pt=!!y.aoMap,ut=!!y.lightMap,Ct=!!y.bumpMap&&y.wireframe===!1,vt=!!y.normalMap,te=!!y.displacementMap,zt=!!y.emissiveMap,de=!!y.metalnessMap,fe=!!y.roughnessMap,Se=y.anisotropy>0,B=y.clearcoat>0,Ze=y.diffuseRoughness>0,ce=y.dispersion>0,Ie=y.retroreflectivity>0,_t=y.iridescence>0,We=y.sheen>0,Yt=y.transmission>0,$t=Se&&!!y.anisotropyMap,R=B&&!!y.clearcoatMap,b=B&&!!y.clearcoatNormalMap,H=B&&!!y.clearcoatRoughnessMap,lt=Ze&&!!y.diffuseRoughnessMap,et=_t&&!!y.iridescenceMap,dt=_t&&!!y.iridescenceThicknessMap,yt=We&&!!y.sheenColorMap,j=We&&!!y.sheenRoughnessMap,Q=!!y.specularMap,mt=!!y.specularColorMap,L=!!y.specularIntensityMap,tt=Yt&&!!y.transmissionMap,K=Yt&&!!y.thicknessMap,gt=!!y.gradientMap,ht=!!y.alphaMap,ft=y.alphaTest>0,Ht=!!y.alphaHash,ie=!!y.extensions,ct=mi;y.toneMapped&&(Xt===null||Xt.isXRRenderTarget===!0)&&(ct=i.toneMapping);let Wt=st?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,ne={shaderID:ot,shaderType:y.type,shaderName:y.name,vertexShader:Ut,fragmentShader:$,defines:y.defines,customVertexShaderID:St,customFragmentShaderID:Pt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:J,batching:Oe,batchingColor:Oe&&N._colorsTexture!==null,instancing:qt,instancingColor:qt&&N.instanceColor!==null,instancingMorph:qt&&N.morphTexture!==null,outputColorSpace:Xt===null?i.outputColorSpace:Xt.isXRRenderTarget===!0?Xt.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Zt,matcap:re,envMap:ue,envMapMode:ue&&W.mapping,envMapPMREM:st,envMapMaxLod:st?Wt.length-1:null,envMapSize:st?Wt[0].width:null,aoMap:pt,lightMap:ut,bumpMap:Ct,normalMap:vt,displacementMap:te,emissiveMap:zt,normalMapObjectSpace:vt&&y.normalMapType===Rf,normalMapTangentSpace:vt&&y.normalMapType===Cc,packedNormalMap:vt&&y.normalMapType===Cc&&h1(y.normalMap.format),metalnessMap:de,roughnessMap:fe,anisotropy:Se,anisotropyMap:$t,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:H,diffuseRoughness:Ze,diffuseRoughnessMap:lt,dispersion:ce,retroreflection:Ie,iridescence:_t,iridescenceMap:et,iridescenceThicknessMap:dt,sheen:We,sheenColorMap:yt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:mt,specularIntensityMap:L,transmission:Yt,transmissionMap:tt,thicknessMap:K,gradientMap:gt,opaque:y.transparent===!1&&y.blending===Vr&&y.alphaToCoverage===!1,alphaMap:ht,alphaTest:ft,alphaHash:Ht,combine:y.combine,mapUv:Zt&&f(y.map.channel),aoMapUv:pt&&f(y.aoMap.channel),lightMapUv:ut&&f(y.lightMap.channel),bumpMapUv:Ct&&f(y.bumpMap.channel),normalMapUv:vt&&f(y.normalMap.channel),displacementMapUv:te&&f(y.displacementMap.channel),emissiveMapUv:zt&&f(y.emissiveMap.channel),metalnessMapUv:de&&f(y.metalnessMap.channel),roughnessMapUv:fe&&f(y.roughnessMap.channel),anisotropyMapUv:$t&&f(y.anisotropyMap.channel),clearcoatMapUv:R&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(y.sheenRoughnessMap.channel),specularMapUv:Q&&f(y.specularMap.channel),specularColorMapUv:mt&&f(y.specularColorMap.channel),specularIntensityMapUv:L&&f(y.specularIntensityMap.channel),transmissionMapUv:tt&&f(y.transmissionMap.channel),thicknessMapUv:K&&f(y.thicknessMap.channel),alphaMapUv:ht&&f(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(vt||Se),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(Zt||ht),fog:!!X,useFog:y.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&vt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:bt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Rt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:k.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Zt&&y.map.isVideoTexture===!0&&ge.getTransfer(y.map.colorSpace)===Te,decodeVideoTextureEmissive:zt&&y.emissiveMap.isVideoTexture===!0&&ge.getTransfer(y.emissiveMap.colorSpace)===Te,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Tn,flipSided:y.side===En,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ie&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&y.extensions.multiDraw===!0||Oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function _(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)S.push(I),S.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(p(S,y),g(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function p(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function x(y){let S=d[y.type],I;if(S){let C=xi[S];I=Zf.clone(C.uniforms)}else I=y.uniforms;return I}function v(y,S){let I=u.get(S);return I!==void 0?++I.usedTimes:(I=new l1(i,S,y,s),c.push(I),u.set(S,I)),I}function M(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function T(y){o.remove(y)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:v,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:E}}function d1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function f1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function pp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,_,p,g){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},i[t]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=m,x.materialVariant=a(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=p,x.group=g),t++,x}function l(d,f,m,_,p,g,x){x.reversedDepth===!0&&(p=-p);let v=o(d,f,m,_,p,g);m.transmission>0?n.push(v):m.transparent===!0?s.push(v):e.push(v)}function c(d,f,m,_,p,g){let x=o(d,f,m,_,p,g);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function u(d,f){e.length>1&&e.sort(d||f1),n.length>1&&n.sort(f||pp),s.length>1&&s.sort(f||pp)}function h(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function p1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new mp,i.set(n,[a])):s>=r.length?(a=new mp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function m1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Ft};break;case"SpotLight":e={position:new F,direction:new F,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function g1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var x1=0;function _1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function y1(i){let t=new m1,e=g1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Me,a=new Me;function o(c){let u=0,h=0,d=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let f=0,m=0,_=0,p=0,g=0,x=0,v=0,M=0,T=0,E=0,y=0,S=0,I=0,C=0;c.sort(_1);for(let k=0,X=c.length;k<X;k++){let D=c[k],q=D.color,Z=D.intensity,W=D.distance,ot=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ds?ot=D.shadow.map.texture:ot=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=q.r*Z,h+=q.g*Z,d+=q.b*Z;else if(D.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(D.sh.coefficients[J],Z);C++}else if(D.isSunLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let nt=D.shadow,it=e.get(D);it.shadowIntensity=nt.intensity,it.shadowBias=nt.bias,it.shadowNormalBias=nt.normalBias,it.shadowRadius=nt.radius,it.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),n.sunShadow[m]=it,n.sunShadowMap[m]=ot;let Rt=nt.getViewportCount();for(let Ut=0;Ut<Rt;Ut++)n.sunShadowMatrix[_+Ut]=nt.getMatrix(Ut),n.sunShadowCascade[_+Ut]=nt._cascadeData[Ut];_+=Rt,m++}n.sun[f]=J,f++}else if(D.isDirectionalLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let nt=D.shadow,it=e.get(D);it.shadowIntensity=nt.intensity,it.shadowBias=nt.bias,it.shadowNormalBias=nt.normalBias,it.shadowRadius=nt.radius,it.shadowMapSize=nt.mapSize,n.directionalShadow[p]=it,n.directionalShadowMap[p]=ot,n.directionalShadowMatrix[p]=D.shadow.matrix,T++}n.directional[p]=J,p++}else if(D.isSpotLight){let J=t.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(q).multiplyScalar(Z),J.distance=W,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,n.spot[x]=J;let nt=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,nt.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[x]=nt.matrix,D.castShadow){let it=e.get(D);it.shadowIntensity=nt.intensity,it.shadowBias=nt.bias,it.shadowNormalBias=nt.normalBias,it.shadowRadius=nt.radius,it.shadowMapSize=nt.mapSize,n.spotShadow[x]=it,n.spotShadowMap[x]=ot,y++}x++}else if(D.isRectAreaLight){let J=t.get(D);J.color.copy(q).multiplyScalar(Z),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),n.rectArea[v]=J,v++}else if(D.isPointLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){let nt=D.shadow,it=e.get(D);it.shadowIntensity=nt.intensity,it.shadowBias=nt.bias,it.shadowNormalBias=nt.normalBias,it.shadowRadius=nt.radius,it.shadowMapSize=nt.mapSize,it.shadowCameraNear=nt.camera.near,it.shadowCameraFar=nt.camera.far,n.pointShadow[g]=it,n.pointShadowMap[g]=ot,n.pointShadowMatrix[g]=D.shadow.matrix,E++}n.point[g]=J,g++}else if(D.isHemisphereLight){let J=t.get(D);J.skyColor.copy(D.color).multiplyScalar(Z),J.groundColor.copy(D.groundColor).multiplyScalar(Z),n.hemi[M]=J,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let N=n.hash;(N.sunLength!==f||N.directionalLength!==p||N.pointLength!==g||N.spotLength!==x||N.rectAreaLength!==v||N.hemiLength!==M||N.numSunShadows!==m||N.numDirectionalShadows!==T||N.numPointShadows!==E||N.numSpotShadows!==y||N.numSpotMaps!==S||N.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=p,n.spot.length=x,n.rectArea.length=v,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=C,N.sunLength=f,N.directionalLength=p,N.pointLength=g,N.spotLength=x,N.rectAreaLength=v,N.hemiLength=M,N.numSunShadows=m,N.numDirectionalShadows=T,N.numPointShadows=E,N.numSpotShadows=y,N.numSpotMaps=S,N.numLightProbes=C,n.version=x1++)}function l(c,u){let h=0,d=0,f=0,m=0,_=0,p=0,g=u.matrixWorldInverse;for(let x=0,v=c.length;x<v;x++){let M=c[x];if(M.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),h++}else if(M.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(M.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function gp(i){let t=new y1(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function M1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new gp(i),t.set(s,[o])):r>=a.length?(o=new gp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var v1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S1=`uniform sampler2D shadow_pass;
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
}`,b1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],E1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],xp=new Me,lo=new F,bu=new F;function T1(i,t,e){let n=new as,s=new rt,r=new rt,a=new ze,o=new Pl,l=new Il,c={},u=e.maxTextureSize,h={[us]:En,[En]:us,[Tn]:Tn},d=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:v1,fragmentShader:S1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Xe;m.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Gt(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let g=this.type;this.render=function(E,y,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===rf&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Xs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let X=g!==this.type;X&&y.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(q=>q.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,q=E.length;D<q;D++){let Z=E[D],W=Z.shadow;if(W===void 0){Jt("WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ot=W.getFrameExtents();s.multiply(ot),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ot.x),s.x=r.x*ot.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ot.y),s.y=r.y*ot.y,W.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=J,W.map===null||X===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Gr){if(Z.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new On(s.x,s.y,{format:ds,type:ai,minFilter:vn,magFilter:vn,generateMipmaps:!1}),W.map.texture.name=Z.name+".shadowMap",W.map.depthTexture=new zi(s.x,s.y,Jn),W.map.depthTexture.name=Z.name+".shadowMapDepth",W.map.depthTexture.format=Fi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=an,W.map.depthTexture.magFilter=an}else Z.isPointLight?(W.map=new ho(s.x),W.map.depthTexture=new La(s.x,ri)):(W.map=new On(s.x,s.y),W.map.depthTexture=new zi(s.x,s.y,ri)),W.map.depthTexture.name=Z.name+".shadowMap",W.map.depthTexture.format=Fi,this.type===Ws?(W.map.depthTexture.compareFunction=J?fu:du,W.map.depthTexture.minFilter=vn,W.map.depthTexture.magFilter=vn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=an,W.map.depthTexture.magFilter=an);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let nt=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Z.isPointLight!==!0&&W.updateMatrices(Z,S);let it=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let Rt=0;Rt<nt;Rt++){let Ut=W.getCamera(Rt);if(Z.isPointLight){let $=W.camera,St=W.matrix,Pt=Z.distance||$.far;Pt!==$.far&&($.far=Pt,$.updateProjectionMatrix()),lo.setFromMatrixPosition(Z.matrixWorld),$.position.copy(lo),bu.copy($.position),bu.add(b1[Rt]),$.up.copy(E1[Rt]),$.lookAt(bu),$.updateMatrixWorld(),St.makeTranslation(-lo.x,-lo.y,-lo.z),xp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),W._frustum.setFromProjectionMatrix(xp,$.coordinateSystem,$.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Rt),i.clear();else{Rt===0&&(i.setRenderTarget(W.map),i.clear());let $=W.getViewport(Rt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),k.viewport(a)}n=W.getFrustum(Rt),M(y,S,Ut,Z,it,this.type)}W.isPointLightShadow!==!0&&this.type===Gr&&x(W,S),W.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(I,C,N)};function x(E,y){let S=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new On(s.x,s.y,{format:ds,type:ai}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(y,null,S,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(y,null,S,f,_,null)}function v(E,y,S,I){let C=null,N=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)C=N;else if(C=S.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let k=C.uuid,X=y.uuid,D=c[k];D===void 0&&(D={},c[k]=D);let q=D[X];q===void 0&&(q=C.clone(),D[X]=q,y.addEventListener("dispose",T)),C=q}if(C.visible=y.visible,C.wireframe=y.wireframe,I===Gr?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:h[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=i.properties.get(C);k.light=S}return C}function M(E,y,S,I,C,N){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===Gr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let D=t.update(E),q=E.material;if(Array.isArray(q)){let Z=D.groups;for(let W=0,ot=Z.length;W<ot;W++){let J=Z[W],nt=q[J.materialIndex];if(nt&&nt.visible){let it=v(E,nt,I,N);E.onBeforeShadow(i,E,y,S,D,it,J),i.renderBufferDirect(S,null,D,it,E,J),E.onAfterShadow(i,E,y,S,D,it,J)}}}else if(q.visible){let Z=v(E,q,I,N);E.onBeforeShadow(i,E,y,S,D,Z,null),i.renderBufferDirect(S,null,D,Z,E,null),E.onAfterShadow(i,E,y,S,D,Z,null)}}let X=E.children;for(let D=0,q=X.length;D<q;D++)M(X[D],y,S,I,C,N)}function T(E){E.target.removeEventListener("dispose",T);for(let S in c){let I=c[S],C=E.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function w1(i,t){function e(){let L=!1,tt=new ze,K=null,gt=new ze(0,0,0,0);return{setMask:function(ht){K!==ht&&!L&&(i.colorMask(ht,ht,ht,ht),K=ht)},setLocked:function(ht){L=ht},setClear:function(ht,ft,Ht,ie,ct){ct===!0&&(ht*=ie,ft*=ie,Ht*=ie),tt.set(ht,ft,Ht,ie),gt.equals(tt)===!1&&(i.clearColor(ht,ft,Ht,ie),gt.copy(tt))},reset:function(){L=!1,K=null,gt.set(-1,0,0,0)}}}function n(){let L=!1,tt=!1,K=null,gt=null,ht=null;return{setReversed:function(ft){if(tt!==ft){let Ht=t.get("EXT_clip_control");ft?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),tt=ft;let ie=ht;ht=null,this.setClear(ie)}},getReversed:function(){return tt},setTest:function(ft){ft?bt(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(ft){K!==ft&&!L&&(i.depthMask(ft),K=ft)},setFunc:function(ft){if(tt&&(ft=Bf[ft]),gt!==ft){switch(ft){case hl:i.depthFunc(i.NEVER);break;case ul:i.depthFunc(i.ALWAYS);break;case dl:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case fl:i.depthFunc(i.EQUAL);break;case pl:i.depthFunc(i.GEQUAL);break;case ml:i.depthFunc(i.GREATER);break;case gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=ft}},setLocked:function(ft){L=ft},setClear:function(ft){ht!==ft&&(ht=ft,tt&&(ft=1-ft),i.clearDepth(ft))},reset:function(){L=!1,K=null,gt=null,ht=null,tt=!1}}}function s(){let L=!1,tt=null,K=null,gt=null,ht=null,ft=null,Ht=null,ie=null,ct=null;return{setTest:function(Wt){L||(Wt?bt(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function(Wt){tt!==Wt&&!L&&(i.stencilMask(Wt),tt=Wt)},setFunc:function(Wt,ne,Et){(K!==Wt||gt!==ne||ht!==Et)&&(i.stencilFunc(Wt,ne,Et),K=Wt,gt=ne,ht=Et)},setOp:function(Wt,ne,Et){(ft!==Wt||Ht!==ne||ie!==Et)&&(i.stencilOp(Wt,ne,Et),ft=Wt,Ht=ne,ie=Et)},setLocked:function(Wt){L=Wt},setClear:function(Wt){ct!==Wt&&(i.clearStencil(Wt),ct=Wt)},reset:function(){L=!1,tt=null,K=null,gt=null,ht=null,ft=null,Ht=null,ie=null,ct=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,m=[],_=null,p=!1,g=null,x=null,v=null,M=null,T=null,E=null,y=null,S=new Ft(0,0,0),I=0,C=!1,N=null,k=null,X=null,D=null,q=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ot=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(J)[1]),W=ot>=1):J.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),W=ot>=2);let nt=null,it={},Rt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),$=new ze().fromArray(Rt),St=new ze().fromArray(Ut);function Pt(L,tt,K,gt){let ht=new Uint8Array(4),ft=i.createTexture();i.bindTexture(L,ft),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<K;Ht++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(tt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return ft}let Xt={};Xt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Xt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Xt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(Rr),Ct(!1),vt(qh),bt(i.CULL_FACE),pt(Xs);function bt(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function qt(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Oe(L,tt){return d[L]!==tt?(i.bindFramebuffer(L,tt),d[L]=tt,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=tt),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function Zt(L,tt){let K=m,gt=!1;if(L){K=f.get(tt),K===void 0&&(K=[],f.set(tt,K));let ht=L.textures;if(K.length!==ht.length||K[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Ht=ht.length;ft<Ht;ft++)K[ft]=i.COLOR_ATTACHMENT0+ft;K.length=ht.length,gt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,gt=!0);gt&&i.drawBuffers(K)}function re(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let ue={[qs]:i.FUNC_ADD,[of]:i.FUNC_SUBTRACT,[lf]:i.FUNC_REVERSE_SUBTRACT};ue[cf]=i.MIN,ue[hf]=i.MAX;let st={[uf]:i.ZERO,[df]:i.ONE,[ff]:i.SRC_COLOR,[Kh]:i.SRC_ALPHA,[yf]:i.SRC_ALPHA_SATURATE,[xf]:i.DST_COLOR,[mf]:i.DST_ALPHA,[pf]:i.ONE_MINUS_SRC_COLOR,[$h]:i.ONE_MINUS_SRC_ALPHA,[_f]:i.ONE_MINUS_DST_COLOR,[gf]:i.ONE_MINUS_DST_ALPHA,[Mf]:i.CONSTANT_COLOR,[vf]:i.ONE_MINUS_CONSTANT_COLOR,[Sf]:i.CONSTANT_ALPHA,[bf]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(L,tt,K,gt,ht,ft,Ht,ie,ct,Wt){if(L===Xs){p===!0&&(qt(i.BLEND),p=!1);return}if(p===!1&&(bt(i.BLEND),p=!0),L!==af){if(L!==g||Wt!==C){if((x!==qs||T!==qs)&&(i.blendEquation(i.FUNC_ADD),x=qs,T=qs),Wt)switch(L){case Vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yh:i.blendFunc(i.ONE,i.ONE);break;case Zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",L);break}else switch(L){case Vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zh:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jh:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",L);break}v=null,M=null,E=null,y=null,S.set(0,0,0),I=0,g=L,C=Wt}return}ht=ht||tt,ft=ft||K,Ht=Ht||gt,(tt!==x||ht!==T)&&(i.blendEquationSeparate(ue[tt],ue[ht]),x=tt,T=ht),(K!==v||gt!==M||ft!==E||Ht!==y)&&(i.blendFuncSeparate(st[K],st[gt],st[ft],st[Ht]),v=K,M=gt,E=ft,y=Ht),(ie.equals(S)===!1||ct!==I)&&(i.blendColor(ie.r,ie.g,ie.b,ct),S.copy(ie),I=ct),g=L,C=!1}function ut(L,tt){L.side===Tn?qt(i.CULL_FACE):bt(i.CULL_FACE);let K=L.side===En;tt&&(K=!K),Ct(K),L.blending===Vr&&L.transparent===!1?pt(Xs):pt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let gt=L.stencilWrite;o.setTest(gt),gt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),zt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(L){N!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),N=L)}function vt(L){L!==nf?(bt(i.CULL_FACE),L!==k&&(L===qh?i.cullFace(i.BACK):L===sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),k=L}function te(L){L!==X&&(W&&i.lineWidth(L),X=L)}function zt(L,tt,K){L?(bt(i.POLYGON_OFFSET_FILL),(D!==tt||q!==K)&&(D=tt,q=K,a.getReversed()&&(tt=-tt,K=-K),i.polygonOffset(tt,K))):qt(i.POLYGON_OFFSET_FILL)}function de(L){L?bt(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function fe(L){L===void 0&&(L=i.TEXTURE0+Z-1),nt!==L&&(i.activeTexture(L),nt=L)}function Se(L,tt,K){K===void 0&&(nt===null?K=i.TEXTURE0+Z-1:K=nt);let gt=it[K];gt===void 0&&(gt={type:void 0,texture:void 0},it[K]=gt),(gt.type!==L||gt.texture!==tt)&&(nt!==K&&(i.activeTexture(K),nt=K),i.bindTexture(L,tt||Xt[L]),gt.type=L,gt.texture=tt)}function B(){let L=it[nt];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ze(){try{i.compressedTexImage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function ce(){try{i.compressedTexImage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function Ie(){try{i.texSubImage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function _t(){try{i.texSubImage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function $t(){try{i.texStorage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function R(){try{i.texStorage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function b(){try{i.texImage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function H(){try{i.texImage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function lt(L){return h[L]!==void 0?h[L]:i.getParameter(L)}function et(L,tt){h[L]!==tt&&(i.pixelStorei(L,tt),h[L]=tt)}function dt(L){$.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function yt(L){St.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),St.copy(L))}function j(L,tt){let K=c.get(tt);K===void 0&&(K=new WeakMap,c.set(tt,K));let gt=K.get(L);gt===void 0&&(gt=i.getUniformBlockIndex(tt,L.name),i.uniformBlockBinding(tt,gt,gt),K.set(L,gt))}function Q(L,tt,K){let ht=c.get(tt).get(L);l[ht]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,K),l[ht]=K)}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},nt=null,it={},d={},l={},f=new WeakMap,m=[],_=null,p=!1,g=null,x=null,v=null,M=null,T=null,E=null,y=null,S=new Ft(0,0,0),I=0,C=!1,N=null,k=null,X=null,D=null,q=null,$.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:qt,bindFramebuffer:Oe,drawBuffers:Zt,useProgram:re,setBlending:pt,setMaterial:ut,setFlipSided:Ct,setCullFace:vt,setLineWidth:te,setPolygonOffset:zt,setScissorTest:de,activeTexture:fe,bindTexture:Se,unbindTexture:B,compressedTexImage2D:Ze,compressedTexImage3D:ce,texImage2D:b,texImage3D:H,pixelStorei:et,getParameter:lt,updateUBOMapping:j,uniformBlockBinding:Q,texStorage2D:$t,texStorage3D:R,texSubImage2D:Ie,texSubImage3D:_t,compressedTexSubImage2D:We,compressedTexSubImage3D:Yt,scissor:dt,viewport:yt,reset:mt}}function A1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,u=new WeakMap,h=new Set,d,f=new WeakMap,m=new Set,_=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return p?new OffscreenCanvas(R,b):xa("canvas")}function x(R,b,H){let lt=1,et=$t(R);if((et.width>H||et.height>H)&&(lt=H/Math.max(et.width,et.height)),lt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let dt=Math.floor(lt*et.width),yt=Math.floor(lt*et.height);d===void 0&&(d=g(dt,yt));let j=b?g(dt,yt):d;return j.width=dt,j.height=yt,j.getContext("2d").drawImage(R,0,0,dt,yt),Jt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+dt+"x"+yt+")."),j}else return"data"in R&&Jt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function v(R){return R.generateMipmaps}function M(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(R,b,H,lt,et,dt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let yt;lt&&(yt=t.get("EXT_texture_norm16"),yt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===i.RED&&(H===i.FLOAT&&(j=i.R32F),H===i.HALF_FLOAT&&(j=i.R16F),H===i.UNSIGNED_BYTE&&(j=i.R8),H===i.UNSIGNED_SHORT&&yt&&(j=yt.R16_EXT),H===i.SHORT&&yt&&(j=yt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.R8UI),H===i.UNSIGNED_SHORT&&(j=i.R16UI),H===i.UNSIGNED_INT&&(j=i.R32UI),H===i.BYTE&&(j=i.R8I),H===i.SHORT&&(j=i.R16I),H===i.INT&&(j=i.R32I)),b===i.RG&&(H===i.FLOAT&&(j=i.RG32F),H===i.HALF_FLOAT&&(j=i.RG16F),H===i.UNSIGNED_BYTE&&(j=i.RG8),H===i.UNSIGNED_SHORT&&yt&&(j=yt.RG16_EXT),H===i.SHORT&&yt&&(j=yt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RG8UI),H===i.UNSIGNED_SHORT&&(j=i.RG16UI),H===i.UNSIGNED_INT&&(j=i.RG32UI),H===i.BYTE&&(j=i.RG8I),H===i.SHORT&&(j=i.RG16I),H===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGB8UI),H===i.UNSIGNED_SHORT&&(j=i.RGB16UI),H===i.UNSIGNED_INT&&(j=i.RGB32UI),H===i.BYTE&&(j=i.RGB8I),H===i.SHORT&&(j=i.RGB16I),H===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),H===i.UNSIGNED_INT&&(j=i.RGBA32UI),H===i.BYTE&&(j=i.RGBA8I),H===i.SHORT&&(j=i.RGBA16I),H===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(H===i.UNSIGNED_SHORT&&yt&&(j=yt.RGB16_EXT),H===i.SHORT&&yt&&(j=yt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let Q=dt?ga:ge.getTransfer(et);H===i.FLOAT&&(j=i.RGBA32F),H===i.HALF_FLOAT&&(j=i.RGBA16F),H===i.UNSIGNED_BYTE&&(j=Q===Te?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&yt&&(j=yt.RGBA16_EXT),H===i.SHORT&&yt&&(j=yt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function y(R,b){let H;return R?b===null||b===ri||b===Zs?H=i.DEPTH24_STENCIL8:b===Jn?H=i.DEPTH32F_STENCIL8:b===Xr&&(H=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ri||b===Zs?H=i.DEPTH_COMPONENT24:b===Jn?H=i.DEPTH_COMPONENT32F:b===Xr&&(H=i.DEPTH_COMPONENT16),H}function S(R,b){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==an&&R.minFilter!==vn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function I(R){let b=new WeakRef(R);n.get(R).__ref=b,m.add(b),_.register(R,b,b)}function C(R){let b=n.get(R).__ref;b!==void 0&&(m.delete(b),_.unregister(b))}function N(R){X(R.target)}function k(R){D(R.target)}function X(R){R.removeEventListener("dispose",N),C(R),Z(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function D(R){R.removeEventListener("dispose",k),C(R),ot(R)}function q(){for(let R of m){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):X(b))}m.clear(),h.clear()}function Z(R){let b=n.get(R);if(b.__webglInit===void 0)return;let H=R.source,lt=f.get(H);if(lt){let et=lt[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&W(R),Object.keys(lt).length===0&&f.delete(H)}n.remove(R)}function W(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let H=R.source,lt=f.get(H);delete lt[b.__cacheKey],a.memory.textures--}function ot(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&X(H),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let dt=0;dt<b.__webglFramebuffer[et].length;dt++)i.deleteFramebuffer(b.__webglFramebuffer[et][dt]);else i.deleteFramebuffer(b.__webglFramebuffer[et]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)i.deleteFramebuffer(b.__webglFramebuffer[et]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let et=0;et<b.__webglColorRenderbuffer.length;et++)b.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let lt=R.textures;for(let et=0,dt=lt.length;et<dt;et++){let yt=n.get(lt[et]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(lt[et])}n.remove(R)}let J=0;function nt(){J=0}function it(){return J}function Rt(R){J=R}function Ut(){let R=J;return R>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,R}function $(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function St(R,b){let H=n.get(R);if(R.isVideoTexture&&We(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let lt=R.image;if(lt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(H,R,b);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function Pt(R,b){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){ut(H,R,b);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function Xt(R,b){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){ut(H,R,b);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function bt(R,b){let H=n.get(R);if(R.version>0&&H.__version!==R.version){Ct(H,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}let qt={[ks]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[xl]:i.MIRRORED_REPEAT},Oe={[an]:i.NEAREST,[wf]:i.NEAREST_MIPMAP_NEAREST,[eo]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[Xl]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},Zt={[Pf]:i.NEVER,[pu]:i.ALWAYS,[If]:i.LESS,[du]:i.LEQUAL,[Lf]:i.EQUAL,[fu]:i.GEQUAL,[Df]:i.GREATER,[Nf]:i.NOTEQUAL};function re(R,b){if(b.type===Jn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===vn||b.magFilter===Xl||b.magFilter===eo||b.magFilter===Hi||b.minFilter===vn||b.minFilter===Xl||b.minFilter===eo||b.minFilter===Hi)&&Jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,qt[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,qt[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,qt[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Oe[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Oe[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Zt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===an||b.minFilter!==eo&&b.minFilter!==Hi||b.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ue(R,b){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",N),I(b));let lt=b.source,et=f.get(lt);et===void 0&&(et={},f.set(lt,et));let dt=$(b);if(dt!==R.__cacheKey){et[dt]===void 0&&(et[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),et[dt].usedTimes++;let yt=et[R.__cacheKey];yt!==void 0&&(et[R.__cacheKey].usedTimes--,yt.usedTimes===0&&W(b)),R.__cacheKey=dt,R.__webglTexture=et[dt].texture}return H}function st(R,b,H){return Math.floor(Math.floor(R/H)/b)}function pt(R,b,H,lt){let dt=R.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,H,lt,b.data);else{dt.sort((L,tt)=>L.start-tt.start);let yt=0;for(let L=1;L<dt.length;L++){let tt=dt[yt],K=dt[L],gt=tt.start+tt.count,ht=st(K.start,b.width,4),ft=st(tt.start,b.width,4);K.start<=gt+1&&ht===ft&&st(K.start+K.count-1,b.width,4)===ht?tt.count=Math.max(tt.count,K.start+K.count-tt.start):(++yt,dt[yt]=K)}dt.length=yt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let L=0,tt=dt.length;L<tt;L++){let K=dt[L],gt=Math.floor(K.start/4),ht=Math.ceil(K.count/4),ft=gt%b.width,Ht=Math.floor(gt/b.width),ie=ht,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(i.TEXTURE_2D,0,ft,Ht,ie,ct,H,lt,b.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function ut(R,b,H){let lt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(lt=i.TEXTURE_3D);let et=ue(R,b),dt=b.source;e.bindTexture(lt,R.__webglTexture,i.TEXTURE0+H);let yt=n.get(dt);if(dt.version!==yt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ct=ge.getPrimaries(ge.workingColorSpace),Wt=b.colorSpace===Vi?null:ge.getPrimaries(b.colorSpace),ne=b.colorSpace===Vi||ct===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=x(b.image,!1,s.maxTextureSize);Q=Yt(b,Q);let mt=r.convert(b.format,b.colorSpace),L=r.convert(b.type),tt=E(b.internalFormat,mt,L,b.normalized,b.colorSpace,b.isVideoTexture);re(lt,b);let K,gt=b.mipmaps,ht=b.isVideoTexture!==!0,ft=yt.__version===void 0||et===!0,Ht=dt.dataReady,ie=S(b,Q);if(b.isDepthTexture)tt=y(b.format===Gi,b.type),ft&&(ht?e.texStorage2D(i.TEXTURE_2D,1,tt,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,tt,Q.width,Q.height,0,mt,L,null));else if(b.isDataTexture)if(gt.length>0){ht&&ft&&e.texStorage2D(i.TEXTURE_2D,ie,tt,gt[0].width,gt[0].height);for(let ct=0,Wt=gt.length;ct<Wt;ct++)K=gt[ct],ht?Ht&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,mt,L,K.data):e.texImage2D(i.TEXTURE_2D,ct,tt,K.width,K.height,0,mt,L,K.data);b.generateMipmaps=!1}else ht?(ft&&e.texStorage2D(i.TEXTURE_2D,ie,tt,Q.width,Q.height),Ht&&pt(b,Q,mt,L)):e.texImage2D(i.TEXTURE_2D,0,tt,Q.width,Q.height,0,mt,L,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ht&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,tt,gt[0].width,gt[0].height,Q.depth);for(let ct=0,Wt=gt.length;ct<Wt;ct++)if(K=gt[ct],b.format!==oi)if(mt!==null)if(ht){if(Ht)if(b.layerUpdates.size>0){let ne=vu(K.width,K.height,b.format,b.type);for(let Et of b.layerUpdates){let we=K.data.subarray(Et*ne/K.data.BYTES_PER_ELEMENT,(Et+1)*ne/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Et,K.width,K.height,1,mt,we)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,Q.depth,mt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,tt,K.width,K.height,Q.depth,0,K.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,Q.depth,mt,L,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,tt,K.width,K.height,Q.depth,0,mt,L,K.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ht&&ft&&e.texStorage2D(i.TEXTURE_2D,ie,tt,gt[0].width,gt[0].height);for(let ct=0,Wt=gt.length;ct<Wt;ct++)K=gt[ct],b.format!==oi?mt!==null?ht?Ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,mt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,tt,K.width,K.height,0,K.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Ht&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,mt,L,K.data):e.texImage2D(i.TEXTURE_2D,ct,tt,K.width,K.height,0,mt,L,K.data)}else if(b.isDataArrayTexture)if(ht){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,tt,Q.width,Q.height,Q.depth),Ht)if(b.layerUpdates.size>0){let ct=vu(Q.width,Q.height,b.format,b.type);for(let Wt of b.layerUpdates){let ne=Q.data.subarray(Wt*ct/Q.data.BYTES_PER_ELEMENT,(Wt+1)*ct/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,Q.width,Q.height,1,mt,L,ne)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,mt,L,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,Q.width,Q.height,Q.depth,0,mt,L,Q.data);else if(b.isData3DTexture)ht?(ft&&e.texStorage3D(i.TEXTURE_3D,ie,tt,Q.width,Q.height,Q.depth),Ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,mt,L,Q.data)):e.texImage3D(i.TEXTURE_3D,0,tt,Q.width,Q.height,Q.depth,0,mt,L,Q.data);else if(b.isFramebufferTexture){if(ft)if(ht)e.texStorage2D(i.TEXTURE_2D,ie,tt,Q.width,Q.height);else{let ct=Q.width,Wt=Q.height;for(let ne=0;ne<ie;ne++)e.texImage2D(i.TEXTURE_2D,ne,tt,ct,Wt,0,mt,L,null),ct>>=1,Wt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let ct=i.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),Q.parentNode!==ct){ct.appendChild(Q),h.add(b),ct.onpaint=Wt=>{let ne=Wt.changedElements;for(let Et of h)ne.includes(Et.image)&&(Et.needsUpdate=!0)},ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let ne=i.RGBA,Et=i.RGBA,we=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ne,Et,we,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(ht&&ft){let ct=$t(gt[0]);e.texStorage2D(i.TEXTURE_2D,ie,tt,ct.width,ct.height)}for(let ct=0,Wt=gt.length;ct<Wt;ct++)K=gt[ct],ht?Ht&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,mt,L,K):e.texImage2D(i.TEXTURE_2D,ct,tt,mt,L,K);b.generateMipmaps=!1}else if(ht){if(ft){let ct=$t(Q);e.texStorage2D(i.TEXTURE_2D,ie,tt,ct.width,ct.height)}Ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,L,Q)}else e.texImage2D(i.TEXTURE_2D,0,tt,mt,L,Q);v(b)&&b.mipmapsAutoUpdate===!0&&M(lt),yt.__version=dt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Ct(R,b,H){if(b.image.length!==6)return;let lt=ue(R,b),et=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);let dt=n.get(et);if(et.version!==dt.__version||lt===!0){e.activeTexture(i.TEXTURE0+H);let yt=ge.getPrimaries(ge.workingColorSpace),j=b.colorSpace===Vi?null:ge.getPrimaries(b.colorSpace),Q=b.colorSpace===Vi||yt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let mt=b.isCompressedTexture||b.image[0].isCompressedTexture,L=b.image[0]&&b.image[0].isDataTexture,tt=[];for(let Et=0;Et<6;Et++)!mt&&!L?tt[Et]=x(b.image[Et],!0,s.maxCubemapSize):tt[Et]=L?b.image[Et].image:b.image[Et],tt[Et]=Yt(b,tt[Et]);let K=tt[0],gt=r.convert(b.format,b.colorSpace),ht=r.convert(b.type),ft=E(b.internalFormat,gt,ht,b.normalized,b.colorSpace),Ht=b.isVideoTexture!==!0,ie=dt.__version===void 0||lt===!0,ct=et.dataReady,Wt=S(b,K);re(i.TEXTURE_CUBE_MAP,b);let ne;if(b.isDepthTexture){if(ft=y(b.format===Gi,b.type),ie)if(Ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,K.width,K.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ft,K.width,K.height,0,gt,ht,null)}else if(mt){Ht&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,ft,K.width,K.height);for(let Et=0;Et<6;Et++){ne=tt[Et].mipmaps;for(let we=0;we<ne.length;we++){let nn=ne[we];b.format!==oi?gt!==null?Ht?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we,0,0,nn.width,nn.height,gt,nn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we,ft,nn.width,nn.height,0,nn.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we,0,0,nn.width,nn.height,gt,ht,nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we,ft,nn.width,nn.height,0,gt,ht,nn.data)}}}else{if(ne=b.mipmaps,Ht&&ie){ne.length>0&&Wt++;let Et=$t(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,ft,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(L){Ht?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,tt[Et].width,tt[Et].height,gt,ht,tt[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ft,tt[Et].width,tt[Et].height,0,gt,ht,tt[Et].data);for(let we=0;we<ne.length;we++){let Qi=ne[we].image[Et].image;Ht?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we+1,0,0,Qi.width,Qi.height,gt,ht,Qi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we+1,ft,Qi.width,Qi.height,0,gt,ht,Qi.data)}}else{Ht?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,gt,ht,tt[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ft,gt,ht,tt[Et]);for(let we=0;we<ne.length;we++){let nn=ne[we];Ht?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we+1,0,0,gt,ht,nn.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we+1,ft,gt,ht,nn.image[Et])}}}v(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),dt.__version=et.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function vt(R,b,H,lt,et,dt){let yt=r.convert(H.format,H.colorSpace),j=r.convert(H.type),Q=E(H.internalFormat,yt,j,H.normalized,H.colorSpace),mt=n.get(b),L=n.get(H);if(L.__renderTarget=b,!mt.__hasExternalTextures){let tt=Math.max(1,b.width>>dt),K=Math.max(1,b.height>>dt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,dt,Q,tt,K,b.depth,0,yt,j,null):e.texImage2D(et,dt,Q,tt,K,0,yt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),_t(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,et,L.__webglTexture,0,Ie(b)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,et,L.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(R,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let lt=b.depthTexture,et=lt&&lt.isDepthTexture?lt.type:null,dt=y(b.stencilBuffer,et),yt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(b),dt,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(b),dt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,dt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,R)}else{let lt=b.textures;for(let et=0;et<lt.length;et++){let dt=lt[et],yt=r.convert(dt.format,dt.colorSpace),j=r.convert(dt.type),Q=E(dt.internalFormat,yt,j,dt.normalized,dt.colorSpace);_t(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(b),Q,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(b),Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(R,b,H){let lt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(b.depthTexture);et.__renderTarget=b;let dt=lt?b.depthTexture.image[0]:b.depthTexture.image;(!et.__webglTexture||dt.width!==b.width||dt.height!==b.height)&&(dt.width=b.width,dt.height=b.height,b.depthTexture.needsUpdate=!0),lt?bt(b.depthTexture,0):St(b.depthTexture,0);let yt=et.__webglTexture,j=Ie(b),Q=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,mt=b.depthTexture.format===Gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Fi)_t(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,Q,yt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,mt,Q,yt,0);else if(b.depthTexture.format===Gi)_t(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,Q,yt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,mt,Q,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(R){let b=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let lt=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),lt){let et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,lt.removeEventListener("dispose",et)};lt.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=lt}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let lt=0;lt<6;lt++)zt(b.__webglFramebuffer[lt],R,lt);else R.texture.mipmaps.length>0?zt(b.__webglFramebuffer[0],R,0):zt(b.__webglFramebuffer,R,0);else if(H){b.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[lt]),b.__webglDepthbuffer[lt]===void 0)b.__webglDepthbuffer[lt]=i.createRenderbuffer(),te(b.__webglDepthbuffer[lt],R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,dt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),te(b.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(R,b,H){let lt=n.get(R);b!==void 0&&vt(lt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&de(R)}function Se(R){let b=R.texture,H=n.get(R),lt=n.get(b);R.addEventListener("dispose",k),I(R);let et=R.textures,dt=R.isWebGLCubeRenderTarget===!0,yt=et.length>1;if(yt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=b.version,a.memory.textures++),dt){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let Q=0;Q<b.mipmaps.length;Q++)H.__webglFramebuffer[j][Q]=i.createFramebuffer()}else H.__webglFramebuffer[j]=i.createFramebuffer()}else{if(b.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)H.__webglFramebuffer[j]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(yt)for(let j=0,Q=et.length;j<Q;j++){let mt=n.get(et[j]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&_t(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let Q=et[j];H.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let mt=r.convert(Q.format,Q.colorSpace),L=r.convert(Q.type),tt=E(Q.internalFormat,mt,L,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),K=Ie(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,tt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,H.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),te(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),re(i.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)vt(H.__webglFramebuffer[j][Q],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else vt(H.__webglFramebuffer[j],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);v(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let j=0,Q=et.length;j<Q;j++){let mt=et[j],L=n.get(mt),tt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,L.__webglTexture),re(tt,mt),vt(H.__webglFramebuffer,R,mt,i.COLOR_ATTACHMENT0+j,tt,0),v(mt)&&M(tt)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,lt.__webglTexture),re(j,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)vt(H.__webglFramebuffer[Q],R,b,i.COLOR_ATTACHMENT0,j,Q);else vt(H.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,j,0);v(b)?M(j):b.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&de(R)}function B(R){let b=R.textures;for(let H=0,lt=b.length;H<lt;H++){let et=b[H];if(v(et)&&et.mipmapsAutoUpdate===!0){let dt=T(R),yt=n.get(et).__webglTexture;e.bindTexture(dt,yt),M(dt),e.unbindTexture()}}}let Ze=[];function ce(R){if(R.samples>0){if(_t(R)===!1){let b=R.textures,H=R.width,lt=R.height,et=i.COLOR_BUFFER_BIT,dt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(R),j=b.length>1;if(j)for(let mt=0;mt<b.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let mt=0;mt<b.length;mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[mt]);let L=n.get(b[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,H,lt,0,0,H,lt,et,i.NEAREST),l===!0&&(Ze.length=0,Ze.push(i.COLOR_ATTACHMENT0+mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ze.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let mt=0;mt<b.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[mt]);let L=n.get(b[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ie(R){return Math.min(s.maxSamples,R.samples)}function _t(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function We(R){let b=a.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function Yt(R,b){let H=R.colorSpace,lt=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==ma&&H!==Vi&&(ge.getTransfer(H)===Te?(lt!==oi||et!==Ln)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",H)),b}function $t(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ut,this.resetTextureUnits=nt,this.getTextureUnits=it,this.setTextureUnits=Rt,this.setTexture2D=St,this.setTexture2DArray=Pt,this.setTexture3D=Xt,this.setTextureCube=bt,this.rebindTextures=fe,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=_t,this.dispose=q}function R1(i,t){function e(n,s=Vi){let r,a=ge.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===au)return i.BYTE;if(n===ou)return i.SHORT;if(n===Xr)return i.UNSIGNED_SHORT;if(n===ql)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===ai)return i.HALF_FLOAT;if(n===hu)return i.ALPHA;if(n===uu)return i.RGB;if(n===oi)return i.RGBA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===Jl)return i.RED;if(n===Kl)return i.RED_INTEGER;if(n===ds)return i.RG;if(n===$l)return i.RG_INTEGER;if(n===jl)return i.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ql||n===tc||n===ec||n===nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ic||n===sc||n===rc||n===ac||n===oc||n===ao||n===lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ic||n===sc)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ac)return r.COMPRESSED_R11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ao)return r.COMPRESSED_RG11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===_c||n===yc||n===Mc||n===vc||n===Sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bc||n===Ec||n===Tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===bc)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===Ac||n===oo||n===Rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var C1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P1=`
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

}`,Pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Da(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pi({vertexShader:C1,fragmentShader:P1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Iu=class extends di{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",p=new Pu,g={},x=e.getContextAttributes(),v=null,M=null,T=[],E=[],y=new rt,S=null,I=null,C=new cn;C.viewport=new ze;let N=new cn;N.viewport=new ze;let k=[C,N],X=new Gl,D=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let St=T[$];return St===void 0&&(St=new Lr,T[$]=St),St.getTargetRaySpace()},this.getControllerGrip=function($){let St=T[$];return St===void 0&&(St=new Lr,T[$]=St),St.getGripSpace()},this.getHand=function($){let St=T[$];return St===void 0&&(St=new Lr,T[$]=St),St.getHandSpace()};function Z($){let St=E.indexOf($.inputSource);if(St===-1)return;let Pt=T[St];Pt!==void 0&&(Pt.update($.inputSource,$.frame,c||a),Pt.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ot);for(let $=0;$<T.length;$++){let St=E[$];St!==null&&(E[$]=null,T[$].disconnect(St))}D=null,q=null,p.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(v),f=null,d=null,h=null,s=null,M=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(y.width,y.height,!1),I!==null){let $=I.camera;$.fov=I.fov,$.zoom=I.zoom,$.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ot),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Xt=null,bt=null;x.depth&&(bt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=x.stencil?Gi:Fi,Xt=x.stencil?Zs:ri);let qt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(qt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new On(d.textureWidth,d.textureHeight,{format:oi,type:Ln,depthTexture:new zi(d.textureWidth,d.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Pt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new On(f.framebufferWidth,f.framebufferHeight,{format:oi,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ut.setContext(s),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ot($){for(let St=0;St<$.removed.length;St++){let Pt=$.removed[St],Xt=E.indexOf(Pt);Xt>=0&&(E[Xt]=null,T[Xt].disconnect(Pt))}for(let St=0;St<$.added.length;St++){let Pt=$.added[St],Xt=E.indexOf(Pt);if(Xt===-1){for(let qt=0;qt<T.length;qt++)if(qt>=E.length){E.push(Pt),Xt=qt;break}else if(E[qt]===null){E[qt]=Pt,Xt=qt;break}if(Xt===-1)break}let bt=T[Xt];bt&&bt.connect(Pt)}}function J($,St){St===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(St.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let St=$.near,Pt=$.far;p.texture!==null&&(p.depthNear>0&&(St=p.depthNear),p.depthFar>0&&(Pt=p.depthFar)),X.near=N.near=C.near=St,X.far=N.far=C.far=Pt,(D!==X.near||q!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),D=X.near,q=X.far),X.layers.mask=$.layers.mask|6,C.layers.mask=X.layers.mask&-5,N.layers.mask=X.layers.mask&-3;let Xt=$.parent,bt=X.cameras;J(X,Xt);for(let qt=0;qt<bt.length;qt++)J(bt[qt],Xt);X.projectionMatrix.copy(C.projectionMatrix),X.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&$.isPerspectiveCamera&&(I={camera:$,fov:$.fov,zoom:$.zoom}),nt($,X,Xt)};function nt($,St,Pt){Pt===null?$.matrix.copy(St.matrixWorld):($.matrix.copy(Pt.matrixWorld),$.matrix.invert(),$.matrix.multiply(St.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(St.projectionMatrix),$.projectionMatrixInverse.copy(St.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ya*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(X)},this.getCameraTexture=function($){return g[$]};let it=null;function Rt($,St){if(u=St.getViewerPose(c||a),m=St,u!==null){let Pt=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Xt=!1;Pt.length!==X.cameras.length&&(X.cameras.length=0,Xt=!0);for(let Zt=0;Zt<Pt.length;Zt++){let re=Pt[Zt],ue=null;if(f!==null)ue=f.getViewport(re);else{let pt=h.getViewSubImage(d,re);ue=pt.viewport,Zt===0&&(t.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(M))}let st=k[Zt];st===void 0&&(st=new cn,st.layers.enable(Zt),st.viewport=new ze,k[Zt]=st),st.matrix.fromArray(re.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(re.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ue.x,ue.y,ue.width,ue.height),Zt===0&&(X.matrix.copy(st.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Xt===!0&&X.cameras.push(st)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Zt=h.getDepthInformation(Pt[0]);Zt&&Zt.isValid&&Zt.texture&&p.init(Zt,s.renderState)}if(bt&&bt.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let Zt=0;Zt<Pt.length;Zt++){let re=Pt[Zt].camera;if(re){let ue=g[re];ue||(ue=new Da,g[re]=ue);let st=h.getCameraImage(re);ue.sourceTexture=st}}}}for(let Pt=0;Pt<T.length;Pt++){let Xt=E[Pt],bt=T[Pt];Xt!==null&&bt!==void 0&&bt.update(Xt,St,c||a)}it&&it($,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),m=null}let Ut=new _p;Ut.setAnimationLoop(Rt),this.setAnimationLoop=function($){it=$},this.dispose=function(){}}},I1=new Me,Rp=new jt;Rp.set(-1,0,0,0,1,0,0,0,1);function L1(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,_u(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,v,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,x,v):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===En&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===En&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=t.get(g),v=x.envMap,M=x.envMapRotation;v&&(p.envMap.value=v,p.envMapRotation.value.setFromMatrix4(I1.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Rp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,v){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=v*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===En&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let x=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D1(i,t,e,n){let s={},r={};function a(x,v){let M=v.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,v){let M=s[x.id];M===void 0&&(m(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",p));let T=v.program;n.updateUBOMapping(x,T);let E=t.render.frame;r[x.id]!==E&&(c(x),r[x.id]=E)}function l(x){let v=i.createBuffer(),M=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(x){let v=s[x.id],M=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,y=M.length;E<y;E++){let S=M[E];if(Array.isArray(S))for(let I=0,C=S.length;I<C;I++)u(S[I],E,I,T);else u(S,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,v,M,T){if(d(x,v,M,T)===!0){let E=x.__offset,y=x.value;if(Array.isArray(y)){let S=0;for(let I=0;I<y.length;I++){let C=y[I],N=_(C,!0);h(C,x.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,x.__data)}}function h(x,v,M){typeof x=="number"||typeof x=="boolean"?v[M]=x:x.isMatrix3?(v[M]=x.elements[0],v[M+1]=x.elements[1],v[M+2]=x.elements[2],v[M+3]=0,v[M+4]=x.elements[3],v[M+5]=x.elements[4],v[M+6]=x.elements[5],v[M+7]=0,v[M+8]=x.elements[6],v[M+9]=x.elements[7],v[M+10]=x.elements[8],v[M+11]=0):ArrayBuffer.isView(x)?v.set(x.subarray(0,v.length-M),M):x.toArray(v,M)}function d(x,v,M,T){let E=x.value,y=v+"_"+M;if(Array.isArray(E)){T[y]===void 0&&(T[y]=[]);let S=T[y],I=!1;for(let C=0;C<E.length;C++)f(E[C],S,C)===!0&&(I=!0);return I}return f(E,T,y)}function f(x,v,M){if(v[M]===void 0)return typeof x=="number"||typeof x=="boolean"?v[M]=x:ArrayBuffer.isView(x)?v[M]=x.slice():v[M]=x.clone(),!0;{let T=v[M];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return v[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function m(x){let v=x.uniforms,M=0,T=16;for(let y=0,S=v.length;y<S;y++){let I=Array.isArray(v[y])?v[y]:[v[y]];for(let C=0,N=I.length;C<N;C++){let k=I[C],X=Array.isArray(k.value)?k.value:[k.value],D=Array.isArray(v[y])||Array.isArray(k.value),q=M;for(let W=0,ot=X.length;W<ot;W++){let J=X[W],nt=_(J,D),it=M%T,Rt=it%nt.boundary,Ut=it+Rt;M+=Rt,Ut!==0&&T-Ut<nt.storage&&(M+=T-Ut),W===0&&(q=M),M+=nt.storage}let Z=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Z((M-q)/Float32Array.BYTES_PER_ELEMENT),k.__offset=q}}let E=M%T;return E>0&&(M+=T-E),x.__size=M,x.__cache={},this}function _(x,v){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",x),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(x){let v=x.target;v.removeEventListener("dispose",p),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}var N1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function U1(){return gi===null&&(gi=new Ra(N1,16,16,ds,ai),gi.name="DFG_LUT",gi.minFilter=vn,gi.magFilter=vn,gi.wrapS=ui,gi.wrapT=ui,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var Nc=class{constructor(t={}){let{canvas:e=Uf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ln}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=f,p=new Set([jl,$l,Kl]),g=new Set([Ln,ri,Xr,Zs,Yl,Zl]),x=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,E=null,y=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,k=null,X=null,D=null,q=null;this._outputColorSpace=ke;let Z=0,W=0,ot=null,J=-1,nt=null,it=new ze,Rt=new ze,Ut=null,$=new Ft(0),St=0,Pt=e.width,Xt=e.height,bt=1,qt=null,Oe=null,Zt=new ze(0,0,Pt,Xt),re=new ze(0,0,Pt,Xt),ue=!1,st=new as,pt=new bl,ut=!1,Ct=!1,vt=new Me,te=new F,zt=new ze,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function Se(){return ot===null?bt:1}let B=n;function Ze(w,O){return e.getContext(w,O)}let ce,Ie,_t,We,Yt,$t,R,b,H,lt,et,dt,yt,j,Q,mt,L,tt,K,gt,ht,ft,Ht;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",Et,!1),B===null){let O="webgl2";if(B=Ze(O,w),B===null)throw Ze(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(w){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Kt("WebGLRenderer: "+w.message),w}function ie(){ce=new q_(B),ce.init(),ht=new R1(B,ce),Ie=new U_(B,ce,t,ht),_t=new w1(B,ce),Ie.reversedDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),X=B.createFramebuffer(),D=B.createFramebuffer(),q=B.createFramebuffer(),We=new J_(B),Yt=new d1,$t=new A1(B,ce,_t,Yt,Ie,ht,We),R=new X_(C),b=new $m(B),ft=new D_(B,b),H=new Y_(B,b,We,ft),lt=new $_(B,H,b,ft,We),tt=new K_(B,Ie,$t),Q=new F_(Yt),et=new u1(C,R,ce,Ie,ft,Q),dt=new L1(C,Yt),yt=new p1,j=new M1(ce),L=new L_(C,R,_t,lt,m,l),mt=new T1(C,lt,Ie),Ht=new D1(B,We,Ie,_t),K=new N_(B,ce,We),gt=new Z_(B,ce,We),We.programs=et.programs,C.capabilities=Ie,C.extensions=ce,C.properties=Yt,C.renderLists=yt,C.shadowMap=mt,C.state=_t,C.info=We}_!==Ln&&(I=new Q_(_,e.width,e.height,o,s,r));let ct=new Iu(C,B);this.xr=ct,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=ce.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ce.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(w){w!==void 0&&(bt=w,this.setSize(Pt,Xt,!1))},this.getSize=function(w){return w.set(Pt,Xt)},this.setSize=function(w,O,Y=!0){if(ct.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=w,Xt=O,e.width=Math.floor(w*bt),e.height=Math.floor(O*bt),Y===!0&&(e.style.width=w+"px",e.style.height=O+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(Pt*bt,Xt*bt).floor()},this.setDrawingBufferSize=function(w,O,Y){Pt=w,Xt=O,bt=Y,e.width=Math.floor(w*Y),e.height=Math.floor(O*Y),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(_===Ln){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(it)},this.getViewport=function(w){return w.copy(Zt)},this.setViewport=function(w,O,Y,z){w.isVector4?Zt.set(w.x,w.y,w.z,w.w):Zt.set(w,O,Y,z),_t.viewport(it.copy(Zt).multiplyScalar(Se()).round())},this.getScissor=function(w){return w.copy(re)},this.setScissor=function(w,O,Y,z){w.isVector4?re.set(w.x,w.y,w.z,w.w):re.set(w,O,Y,z),_t.scissor(Rt.copy(re).multiplyScalar(Se()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(w){_t.setScissorTest(ue=w)},this.setOpaqueSort=function(w){qt=w},this.setTransparentSort=function(w){Oe=w},this.getClearColor=function(w){return w.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,Y=!0){let z=0;if(w){let G=!1;if(ot!==null){let Mt=ot.texture.format;G=p.has(Mt)}if(G){let Mt=ot.texture.type,Lt=g.has(Mt),xt=L.getClearColor(),wt=L.getClearAlpha(),Bt=xt.r,Qt=xt.g,pe=xt.b;Lt?(x[0]=Bt,x[1]=Qt,x[2]=pe,x[3]=wt,B.clearBufferuiv(B.COLOR,0,x)):(v[0]=Bt,v[1]=Qt,v[2]=pe,v[3]=wt,B.clearBufferiv(B.COLOR,0,v))}else z|=B.COLOR_BUFFER_BIT}O&&(z|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&B.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),k=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),L.dispose(),yt.dispose(),j.dispose(),$t.dispose(),Yt.dispose(),R.dispose(),lt.dispose(),H.dispose(),ft.dispose(),Ht.dispose(),et.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",hd),ct.removeEventListener("sessionend",ud),Ps.stop()};function Wt(w){w.preventDefault(),_a("WebGLRenderer: Context Lost."),N=!0}function ne(){_a("WebGLRenderer: Context Restored."),N=!1;let w=We.autoReset,O=mt.enabled,Y=mt.autoUpdate,z=mt.needsUpdate,G=mt.type;ie(),We.autoReset=w,mt.enabled=O,mt.autoUpdate=Y,mt.needsUpdate=z,mt.type=G}function Et(w){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function we(w){let O=w.target;O.removeEventListener("dispose",we),nn(O)}function nn(w){Qi(w),Yt.remove(w)}function Qi(w){let O=Yt.get(w).programs;O!==void 0&&(O.forEach(function(Y){et.releaseProgram(Y)}),w.isShaderMaterial&&et.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,Y,z,G,Mt){O===null&&(O=de);let Lt=G.isMesh&&G.matrixWorld.determinantAffine()<0,xt=k0(w,O,Y,z,G);_t.setMaterial(z,Lt);let wt=Y.index,Bt=1;if(z.wireframe===!0){if(wt=H.getWireframeAttribute(Y),wt===void 0)return;Bt=2}let Qt=Y.drawRange,pe=Y.attributes.position,Dt=Qt.start*Bt,me=(Qt.start+Qt.count)*Bt;Mt!==null&&(Dt=Math.max(Dt,Mt.start*Bt),me=Math.min(me,(Mt.start+Mt.count)*Bt)),wt!==null?(Dt=Math.max(Dt,0),me=Math.min(me,wt.count)):pe!=null&&(Dt=Math.max(Dt,0),me=Math.min(me,pe.count));let Je=me-Dt;if(Je<0||Je===1/0)return;ft.setup(G,z,xt,Y,wt);let Ue,Le=K;if(wt!==null&&(Ue=b.get(wt),Le=gt,Le.setIndex(Ue)),G.isMesh)z.wireframe===!0?(_t.setLineWidth(z.wireframeLinewidth*Se()),Le.setMode(B.LINES)):Le.setMode(B.TRIANGLES);else if(G.isLine){let dn=z.linewidth;dn===void 0&&(dn=1),_t.setLineWidth(dn*Se()),G.isLineSegments?Le.setMode(B.LINES):G.isLineLoop?Le.setMode(B.LINE_LOOP):Le.setMode(B.LINE_STRIP)}else G.isPoints?Le.setMode(B.POINTS):G.isSprite&&Le.setMode(B.TRIANGLES);if(G.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Le.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let dn=G._multiDrawStarts,Nt=G._multiDrawCounts,yn=G._multiDrawCount,Ee=wt?b.get(wt).bytesPerElement:1,Is=Yt.get(z).currentProgram.getUniforms();for(let fn=0;fn<yn;fn++)Is.setValue(B,"_gl_DrawID",fn),Le.render(dn[fn]/Ee,Nt[fn])}else if(G.isInstancedMesh)Le.renderInstances(Dt,Je,G.count);else if(Y.isInstancedBufferGeometry){let dn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Nt=Math.min(Y.instanceCount,dn);Le.renderInstances(Dt,Je,Nt)}else Le.render(Dt,Je)};function cd(w,O,Y,z){k!==null&&w.isNodeMaterial&&k.setObject(z,w),ut===!0&&Q.setState(w,Y,!1),w.transparent===!0&&w.side===Tn&&w.forceSinglePass===!1?(w.side=En,w.needsUpdate=!0,ea(w,O,z),w.side=us,w.needsUpdate=!0,ea(w,O,z),w.side=Tn):ea(w,O,z)}this.compile=function(w,O,Y=null){Y===null&&(Y=w),k!==null&&k.renderStart(w,O,Y),E=j.get(Y),E.init(O),S.push(E),Y.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),w!==Y&&w.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),k!==null&&k.updateLights(E.state.lightsArray),Ct=this.localClippingEnabled,ut=Q.init(this.clippingPlanes,Ct),ut===!0&&Q.setGlobalState(this.clippingPlanes,O),k!==null&&mt.render(E.state.shadowsArray,Y,O);let z=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Mt=G.material;if(Mt)if(Array.isArray(Mt))for(let Lt=0;Lt<Mt.length;Lt++){let xt=Mt[Lt];cd(xt,Y,O,G),z.add(xt)}else cd(Mt,Y,O,G),z.add(Mt)}),E=S.pop(),k!==null&&k.renderEnd(),z},this.compileAsync=function(w,O,Y=null){let z=this.compile(w,O,Y);return new Promise(G=>{function Mt(){if(z.forEach(function(Lt){let wt=Yt.get(Lt).currentProgram;(wt===void 0||wt.isReady())&&z.delete(Lt)}),z.size===0){G(w);return}setTimeout(Mt,10)}ce.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let rh=null;function O0(w){rh&&rh(w)}function hd(){Ps.stop()}function ud(){Ps.start()}let Ps=new _p;Ps.setAnimationLoop(O0),typeof self<"u"&&Ps.setContext(self),this.setAnimationLoop=function(w){rh=w,ct.setAnimationLoop(w),w===null?Ps.stop():Ps.start()},ct.addEventListener("sessionstart",hd),ct.addEventListener("sessionend",ud),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(w,O);let Y=ct.enabled===!0&&ct.isPresenting===!0,z=I!==null&&(ot===null||Y)&&I.begin(C,ot);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(O),O=ct.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,O,ot),E=j.get(w,S.length),E.init(O),E.state.textureUnits=$t.getTextureUnits(),S.push(E),vt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?pt.setFromArrayCamera(O):st.setFromProjectionMatrix(vt,qn,O.reversedDepth),Ct=this.localClippingEnabled,ut=Q.init(this.clippingPlanes,Ct),T=yt.get(w,y.length),T.init(),y.push(T),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Lt=C.xr.getDepthSensingMesh();Lt!==null&&ah(Lt,O,-1/0,C.sortObjects)}ah(w,O,0,C.sortObjects),T.finish(),k!==null&&k.updateLights(E.state.lightsArray),C.sortObjects===!0&&T.sort(qt,Oe),fe=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,fe&&L.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),ut===!0&&Q.beginShadows();let G=E.state.shadowsArray;if(mt.render(G,w,O),ut===!0&&Q.endShadows(),(z&&I.hasRenderPass())===!1){let Lt=T.opaque,xt=T.transmissive;if(E.setupLights(),O.isArrayCamera){let wt=O.cameras;if(xt.length>0)for(let Bt=0,Qt=wt.length;Bt<Qt;Bt++){let pe=wt[Bt];fd(Lt,xt,w,pe)}fe&&L.render(w);for(let Bt=0,Qt=wt.length;Bt<Qt;Bt++){let pe=wt[Bt];dd(T,w,pe,pe.viewport)}}else xt.length>0&&fd(Lt,xt,w,O),fe&&L.render(w),dd(T,w,O)}ot!==null&&W===0&&($t.updateMultisampleRenderTarget(ot),$t.updateRenderTargetMipmap(ot)),z&&I.end(C),w.isScene===!0&&w.onAfterRender(C,w,O),ft.resetDefaultState(),J=-1,nt=null,S.pop(),S.length>0?(E=S[S.length-1],$t.setTextureUnits(E.state.textureUnits),ut===!0&&Q.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,k!==null&&k.renderEnd()};function ah(w,O,Y,z){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Lt=O.isArrayCamera?pt:st;if(!w.frustumCulled||w.intersectsFrustum(Lt)){z&&zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(vt);let xt=lt.update(w),wt=w.material;wt.visible&&T.push(w,xt,wt,Y,zt.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Lt=O.isArrayCamera?pt:st;if(!w.frustumCulled||w.intersectsFrustum(Lt)){let xt=lt.update(w),wt=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),zt.copy(w.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),zt.copy(xt.boundingSphere.center)),zt.applyMatrix4(w.matrixWorld).applyMatrix4(vt)),Array.isArray(wt)){let Bt=xt.groups;for(let Qt=0,pe=Bt.length;Qt<pe;Qt++){let Dt=Bt[Qt],me=wt[Dt.materialIndex];me&&me.visible&&T.push(w,xt,me,Y,zt.z,Dt,O)}}else wt.visible&&T.push(w,xt,wt,Y,zt.z,null,O)}}}let Mt=w.children;for(let Lt=0,xt=Mt.length;Lt<xt;Lt++)ah(Mt[Lt],O,Y,z)}function dd(w,O,Y,z){let{opaque:G,transmissive:Mt,transparent:Lt}=w;E.setupLightsView(Y),ut===!0&&Q.setGlobalState(C.clippingPlanes,Y),z&&_t.viewport(it.copy(z)),G.length>0&&Lo(G,O,Y),Mt.length>0&&Lo(Mt,O,Y),Lt.length>0&&Lo(Lt,O,Y),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function fd(w,O,Y,z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let Dt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new On(1,1,{generateMipmaps:!0,type:Dt?ai:Ln,minFilter:Hi,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Mt=E.state.transmissionRenderTarget[z.id],Lt=z.viewport||it;Mt.setSize(Lt.z*C.transmissionResolutionScale,Lt.w*C.transmissionResolutionScale);let xt=C.getRenderTarget(),wt=C.getActiveCubeFace(),Bt=C.getActiveMipmapLevel();C.setRenderTarget(Mt),C.getClearColor($),St=C.getClearAlpha(),St<1&&C.setClearColor(16777215,.5),C.clear(),fe&&L.render(Y);let Qt=C.toneMapping;C.toneMapping=mi;let pe=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),ut===!0&&Q.setGlobalState(C.clippingPlanes,z),Lo(w,Y,z),$t.updateMultisampleRenderTarget(Mt),$t.updateRenderTargetMipmap(Mt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let me=0,Je=O.length;me<Je;me++){let Ue=O[me],{object:Le,geometry:dn,material:Nt,group:yn}=Ue;if(Nt.side===Tn&&Le.layers.test(z.layers)){let Ee=Nt.side;Nt.side=En,Nt.needsUpdate=!0,pd(Le,Y,z,dn,Nt,yn),Nt.side=Ee,Nt.needsUpdate=!0,Dt=!0}}Dt===!0&&($t.updateMultisampleRenderTarget(Mt),$t.updateRenderTargetMipmap(Mt))}C.setRenderTarget(xt,wt,Bt),C.setClearColor($,St),pe!==void 0&&(z.viewport=pe),C.toneMapping=Qt}function Lo(w,O,Y){let z=O.isScene===!0?O.overrideMaterial:null;for(let G=0,Mt=w.length;G<Mt;G++){let Lt=w[G],{object:xt,geometry:wt,group:Bt}=Lt,Qt=Lt.material;Qt.allowOverride===!0&&z!==null&&(Qt=z),xt.layers.test(Y.layers)&&pd(xt,O,Y,wt,Qt,Bt)}}function pd(w,O,Y,z,G,Mt){k!==null&&G.isNodeMaterial&&k.setObject(w,G),w.onBeforeRender(C,O,Y,z,G,Mt),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(C,O,Y,z,w,Mt),G.transparent===!0&&G.side===Tn&&G.forceSinglePass===!1?(G.side=En,G.needsUpdate=!0,C.renderBufferDirect(Y,O,z,G,w,Mt),G.side=us,G.needsUpdate=!0,C.renderBufferDirect(Y,O,z,G,w,Mt),G.side=Tn):C.renderBufferDirect(Y,O,z,G,w,Mt),w.onAfterRender(C,O,Y,z,G,Mt)}function md(w){let O=0;for(let Y of w)Y.texture!==null&&O++;return O}function ea(w,O,Y){O.isScene!==!0&&(O=de);let z=Yt.get(w),G=E.state.lights,Mt=E.state.shadowsArray,Lt=G.state.version,xt=et.getParameters(w,G.state,Mt,O,Y,E.state.lightProbeGridArray),wt=et.getProgramCacheKey(xt),Bt=z.programs;z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,z.fog=O.fog;let Qt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;z.envMap=R.get(w.envMap||z.environment,Qt),z.envMapRotation=z.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Bt===void 0&&(w.addEventListener("dispose",we),Bt=new Map,z.programs=Bt,z.programVariants=new Map);let pe=Bt.get(wt);if(pe!==void 0){if(z.currentProgram===pe&&z.lightsStateVersion===Lt)return xd(w,xt),pe}else xt.uniforms=et.getUniforms(w),k!==null&&w.isNodeMaterial&&k.build(w,Y,xt),w.onBeforeCompile(xt,C),pe=et.acquireProgram(xt,wt),Bt.set(wt,pe),z.uniforms=xt.uniforms;let Dt=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Dt.clippingPlanes=Q.uniform),xd(w,xt),z.needsLights=H0(w),z.lightsStateVersion=Lt,z.needsLights&&(Dt.ambientLightColor.value=G.state.ambient,Dt.lightProbe.value=G.state.probe,Dt.sunLights.value=G.state.sun,Dt.sunLightShadows.value=G.state.sunShadow,Dt.directionalLights.value=G.state.directional,Dt.directionalLightShadows.value=G.state.directionalShadow,Dt.spotLights.value=G.state.spot,Dt.spotLightShadows.value=G.state.spotShadow,Dt.rectAreaLights.value=G.state.rectArea,Dt.ltc_1.value=G.state.rectAreaLTC1,Dt.ltc_2.value=G.state.rectAreaLTC2,Dt.pointLights.value=G.state.point,Dt.pointLightShadows.value=G.state.pointShadow,Dt.hemisphereLights.value=G.state.hemi,Dt.sunShadowMatrix.value=G.state.sunShadowMatrix,Dt.sunShadowCascade.value=G.state.sunShadowCascade,Dt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Dt.spotLightMatrix.value=G.state.spotLightMatrix,Dt.spotLightMap.value=G.state.spotLightMap,Dt.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=md(E.state.lightProbeGridArray),z.currentProgram=pe,z.uniformsList=null,pe}function B0(w,O,Y,z,G){let Mt=Yt.get(w),Lt=Mt.currentProgram.id+","+z+","+G,xt=Mt.programVariants.get(Lt);return xt===void 0?(xt=ea(w,O,Y),Mt.programVariants.set(Lt,xt)):(Mt.currentProgram=xt,Mt.uniformsList=null,Mt.outputColorSpace=z,Mt.toneMapping=G),xt}function gd(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=qr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function xd(w,O){let Y=Yt.get(w);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function k0(w,O,Y,z,G){O.isScene!==!0&&(O=de),$t.resetTextureUnits();let Mt=O.fog,Lt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?O.environment:null,xt=ot===null?C.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:ge.workingColorSpace,wt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Bt=R.get(z.envMap||Lt,wt),Qt=z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pe=!!Y.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Dt=!!Y.morphAttributes.position,me=!!Y.morphAttributes.normal,Je=!!Y.morphAttributes.color,Ue=mi;z.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Ue=C.toneMapping);let Le=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,dn=Le!==void 0?Le.length:0,Nt=Yt.get(z),yn=E.state.lights;if(ut===!0&&(Ct===!0||w!==nt)){let He=w===nt&&z.id===J;Q.setState(z,w,He)}let Ee=!1,Is=!1;z.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==yn.state.version||G.isBatchedMesh&&Nt.batching===!1||!G.isBatchedMesh&&Nt.batching===!0||G.isBatchedMesh&&Nt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Nt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Nt.instancing===!1||!G.isInstancedMesh&&Nt.instancing===!0||G.isSkinnedMesh&&Nt.skinning===!1||!G.isSkinnedMesh&&Nt.skinning===!0||G.isInstancedMesh&&Nt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Nt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Nt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Nt.instancingMorph===!1&&G.morphTexture!==null||Nt.envMap!==Bt||z.fog===!0&&Nt.fog!==Mt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==Q.numPlanes||Nt.numIntersection!==Q.numIntersection)||Nt.vertexAlphas!==Qt||Nt.vertexTangents!==pe||Nt.morphTargets!==Dt||Nt.morphNormals!==me||Nt.morphColors!==Je||Nt.morphTargetsCount!==dn||Nt.numLightProbeGrids!==md(E.state.lightProbeGridArray)?Ee=!0:(Nt.outputColorSpace!==xt||Nt.toneMapping!==Ue)&&(Is=!0):(Ee=!0,Nt.__version=z.version);let fn=Nt.currentProgram;(Ee===!0||Is===!0)&&(fn=Is===!0?B0(z,O,G,xt,Ue):ea(z,O,G),k&&z.isNodeMaterial&&k.onUpdateProgram(z,fn,Nt));let Do=!1,ts=!1,Ls=!1,ye=fn.getUniforms(),ln=Nt.uniforms;if(_t.useProgram(fn.program)&&(Do=!0,ts=!0,Ls=!0),z.id!==J&&(J=z.id,ts=!0),Do||nt!==w){_t.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ye.setValue(B,"projectionMatrix",w.projectionMatrix),ye.setValue(B,"viewMatrix",w.matrixWorldInverse);let sn=ye.map.cameraPosition;sn!==void 0&&sn.setValue(B,te.setFromMatrixPosition(w.matrixWorld)),Ie.logarithmicDepthBuffer&&ye.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ye.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),nt!==w&&(nt=w,ts=!0,Ls=!0)}if(Nt.needsLights&&(yn.state.sunShadowMap.length>0&&ye.setValue(B,"sunShadowMap",yn.state.sunShadowMap,$t),yn.state.directionalShadowMap.length>0&&ye.setValue(B,"directionalShadowMap",yn.state.directionalShadowMap,$t),yn.state.spotShadowMap.length>0&&ye.setValue(B,"spotShadowMap",yn.state.spotShadowMap,$t),yn.state.pointShadowMap.length>0&&ye.setValue(B,"pointShadowMap",yn.state.pointShadowMap,$t)),G.isSkinnedMesh){ye.setOptional(B,G,"bindMatrix"),ye.setOptional(B,G,"bindMatrixInverse");let He=G.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),ye.setValue(B,"boneTexture",He.boneTexture,$t))}G.isBatchedMesh&&(ye.setOptional(B,G,"batchingTexture"),ye.setValue(B,"batchingTexture",G._matricesTexture,$t),ye.setOptional(B,G,"batchingIdTexture"),ye.setValue(B,"batchingIdTexture",G._indirectTexture,$t),ye.setOptional(B,G,"batchingColorTexture"),G._colorsTexture!==null&&ye.setValue(B,"batchingColorTexture",G._colorsTexture,$t));let ti=Y.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&tt.update(G,Y,fn),(ts||Nt.receiveShadow!==G.receiveShadow)&&(Nt.receiveShadow=G.receiveShadow,ye.setValue(B,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&O.environment!==null&&(ln.envMapIntensity.value=O.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=U1()),ts){if(ye.setValue(B,"toneMappingExposure",C.toneMappingExposure),Nt.needsLights&&z0(ln,Ls),Mt&&z.fog===!0&&dt.refreshFogUniforms(ln,Mt),dt.refreshMaterialUniforms(ln,z,bt,Xt,E.state.transmissionRenderTarget[w.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let He=M,sn=0;for(let Ri of E.state.lightProbeGridArray)Ri.texture!==null&&(He.textures[sn]=Ri.texture,He.min[sn]=Ri.boundingBox.min,He.max[sn]=Ri.boundingBox.max,He.resolution[sn]=Ri.resolution,sn++);for(let Ri in He)He[Ri].length=sn;ln.probesSH.value=He.textures,ln.probesMin.value=He.min,ln.probesMax.value=He.max,ln.probesResolution.value=He.resolution}qr.upload(B,gd(Nt),ln,$t)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(qr.upload(B,gd(Nt),ln,$t),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ye.setValue(B,"center",G.center),ye.setValue(B,"modelViewMatrix",G.modelViewMatrix),ye.setValue(B,"normalMatrix",G.normalMatrix),ye.setValue(B,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let He=z.uniformsGroups;for(let sn=0,Ri=He.length;sn<Ri;sn++){let yd=He[sn];Ht.update(yd,fn),Ht.bind(yd,fn)}}return fn}function z0(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function H0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(w,O,Y){let z=Yt.get(w);z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Yt.get(w.texture).__webglTexture=O,Yt.get(w.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:Y,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let Y=Yt.get(w);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,Y=0){ot=w,Z=O,W=Y;let z=null,G=!1,Mt=!1;if(w){let xt=Yt.get(w);if(xt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(B.FRAMEBUFFER,xt.__webglFramebuffer),it.copy(w.viewport),Rt.copy(w.scissor),Ut=w.scissorTest,_t.viewport(it),_t.scissor(Rt),_t.setScissorTest(Ut),J=-1;return}else if(xt.__webglFramebuffer===void 0)$t.setupRenderTarget(w);else if(xt.__hasExternalTextures)$t.rebindTextures(w,Yt.get(w.texture).__webglTexture,Yt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Qt=w.depthTexture;if(xt.__boundDepthTexture!==Qt){if(Qt!==null&&Yt.has(Qt)&&(w.width!==Qt.image.width||w.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(w)}}let wt=w.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(Mt=!0);let Bt=Yt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Bt[O])?z=Bt[O][Y]:z=Bt[O],G=!0):w.samples>0&&$t.useMultisampledRTT(w)===!1?z=Yt.get(w).__webglMultisampledFramebuffer:Array.isArray(Bt)?z=Bt[Y]:z=Bt,it.copy(w.viewport),Rt.copy(w.scissor),Ut=w.scissorTest}else it.copy(Zt).multiplyScalar(bt).floor(),Rt.copy(re).multiplyScalar(bt).floor(),Ut=ue;if(Y!==0&&(z=X),_t.bindFramebuffer(B.FRAMEBUFFER,z)&&_t.drawBuffers(w,z),_t.viewport(it),_t.scissor(Rt),_t.setScissorTest(Ut),G){let xt=Yt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,xt.__webglTexture,Y)}else if(Mt){let xt=O;for(let wt=0;wt<w.textures.length;wt++){let Bt=Yt.get(w.textures[wt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+wt,Bt.__webglTexture,Y,xt)}}else if(w!==null&&Y!==0){let xt=Yt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xt.__webglTexture,Y)}J=-1};function _d(w){let O=Yt.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=Ie.textureFormatReadable(w.format),O.__typeReadable=Ie.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,Y,z,G,Mt,Lt,xt=0){if(!(w&&w.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Lt!==void 0&&(wt=wt[Lt],Array.isArray(wt)&&(wt=wt[0])),wt){_t.bindFramebuffer(B.FRAMEBUFFER,wt);try{let Bt=w.textures[xt],Qt=Bt.format,pe=Bt.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+xt);let Dt=_d(Bt);if(Dt.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-z&&Y>=0&&Y<=w.height-G&&B.readPixels(O,Y,z,G,ht.convert(Qt),ht.convert(pe),Mt)}finally{let Bt=ot!==null?Yt.get(ot).__webglFramebuffer:null;_t.bindFramebuffer(B.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(w,O,Y,z,G,Mt,Lt,xt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Lt!==void 0&&(wt=wt[Lt],Array.isArray(wt)&&(wt=wt[0])),wt)if(O>=0&&O<=w.width-z&&Y>=0&&Y<=w.height-G){_t.bindFramebuffer(B.FRAMEBUFFER,wt);let Bt=w.textures[xt],Qt=Bt.format,pe=Bt.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+xt);let Dt=_d(Bt);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,me),B.bufferData(B.PIXEL_PACK_BUFFER,Mt.byteLength,B.STREAM_READ),B.readPixels(O,Y,z,G,ht.convert(Qt),ht.convert(pe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Je=ot!==null?Yt.get(ot).__webglFramebuffer:null;_t.bindFramebuffer(B.FRAMEBUFFER,Je);let Ue=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Of(B,Ue,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,me),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Mt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(me),B.deleteSync(Ue),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,Y=0){let z=Math.pow(2,-Y),G=Math.floor(w.image.width*z),Mt=Math.floor(w.image.height*z),Lt=O!==null?O.x:0,xt=O!==null?O.y:0;$t.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,Lt,xt,G,Mt),_t.unbindTexture()},this.copyTextureToTexture=function(w,O,Y=null,z=null,G=0,Mt=0){let Lt,xt,wt,Bt,Qt,pe,Dt,me,Je,Ue=w.isCompressedTexture?w.mipmaps[Mt]:w.image;if(Y!==null)Lt=Y.max.x-Y.min.x,xt=Y.max.y-Y.min.y,wt=Y.isBox3?Y.max.z-Y.min.z:1,Bt=Y.min.x,Qt=Y.min.y,pe=Y.isBox3?Y.min.z:0;else{let ye=Math.pow(2,-G);Lt=Math.floor(Ue.width*ye),xt=Math.floor(Ue.height*ye),w.isDataArrayTexture?wt=Ue.depth:w.isData3DTexture?wt=Math.floor(Ue.depth*ye):wt=1,Bt=0,Qt=0,pe=0}z!==null?(Dt=z.x,me=z.y,Je=z.z):(Dt=0,me=0,Je=0);let Le=ht.convert(O.format),dn=ht.convert(O.type),Nt;O.isData3DTexture?($t.setTexture3D(O,0),Nt=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?($t.setTexture2DArray(O,0),Nt=B.TEXTURE_2D_ARRAY):($t.setTexture2D(O,0),Nt=B.TEXTURE_2D),_t.activeTexture(B.TEXTURE0),_t.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),_t.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),_t.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let yn=_t.getParameter(B.UNPACK_ROW_LENGTH),Ee=_t.getParameter(B.UNPACK_IMAGE_HEIGHT),Is=_t.getParameter(B.UNPACK_SKIP_PIXELS),fn=_t.getParameter(B.UNPACK_SKIP_ROWS),Do=_t.getParameter(B.UNPACK_SKIP_IMAGES);_t.pixelStorei(B.UNPACK_ROW_LENGTH,Ue.width),_t.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ue.height),_t.pixelStorei(B.UNPACK_SKIP_PIXELS,Bt),_t.pixelStorei(B.UNPACK_SKIP_ROWS,Qt),_t.pixelStorei(B.UNPACK_SKIP_IMAGES,pe);let ts=w.isDataArrayTexture||w.isData3DTexture,Ls=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let ye=Yt.get(w),ln=Yt.get(O),ti=Yt.get(ye.__renderTarget),He=Yt.get(ln.__renderTarget);_t.bindFramebuffer(B.READ_FRAMEBUFFER,ti.__webglFramebuffer),_t.bindFramebuffer(B.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let sn=0;sn<wt;sn++)ts&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Yt.get(w).__webglTexture,G,pe+sn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Yt.get(O).__webglTexture,Mt,Je+sn)),B.blitFramebuffer(Bt,Qt,Bt+Lt,Qt+xt,Dt,me,Dt+Lt,me+xt,B.DEPTH_BUFFER_BIT,B.NEAREST);_t.bindFramebuffer(B.READ_FRAMEBUFFER,null),_t.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||Yt.has(w)){let ye=Yt.get(w),ln=Yt.get(O);_t.bindFramebuffer(B.READ_FRAMEBUFFER,D),_t.bindFramebuffer(B.DRAW_FRAMEBUFFER,q);for(let ti=0;ti<wt;ti++)ts?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ye.__webglTexture,G,pe+ti):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ye.__webglTexture,G),Ls?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ln.__webglTexture,Mt,Je+ti):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ln.__webglTexture,Mt),G!==0?B.blitFramebuffer(Bt,Qt,Bt+Lt,Qt+xt,Dt,me,Dt+Lt,me+xt,B.COLOR_BUFFER_BIT,B.NEAREST):Ls?B.copyTexSubImage3D(Nt,Mt,Dt,me,Je+ti,Bt,Qt,Lt,xt):B.copyTexSubImage2D(Nt,Mt,Dt,me,Bt,Qt,Lt,xt);_t.bindFramebuffer(B.READ_FRAMEBUFFER,null),_t.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ls?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Nt,Mt,Dt,me,Je,Lt,xt,wt,Le,dn,Ue.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Nt,Mt,Dt,me,Je,Lt,xt,wt,Le,Ue.data):B.texSubImage3D(Nt,Mt,Dt,me,Je,Lt,xt,wt,Le,dn,Ue):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Mt,Dt,me,Lt,xt,Le,dn,Ue.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Mt,Dt,me,Ue.width,Ue.height,Le,Ue.data):B.texSubImage2D(B.TEXTURE_2D,Mt,Dt,me,Lt,xt,Le,dn,Ue);_t.pixelStorei(B.UNPACK_ROW_LENGTH,yn),_t.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ee),_t.pixelStorei(B.UNPACK_SKIP_PIXELS,Is),_t.pixelStorei(B.UNPACK_SKIP_ROWS,fn),_t.pixelStorei(B.UNPACK_SKIP_IMAGES,Do),Mt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Nt),_t.unbindTexture()},this.initRenderTarget=function(w){Yt.get(w).__webglFramebuffer===void 0&&$t.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?$t.setTextureCube(w,0):w.isData3DTexture?$t.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?$t.setTexture2DArray(w,0):$t.setTexture2D(w,0),_t.unbindTexture()},this.resetState=function(){Z=0,W=0,ot=null,_t.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var fo=new F;function Kn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;fo.copy(t),fo[n]=0,fo.normalize();let c=.5*a/(a+o),u=1-fo.angleTo(i)/l;return Math.sign(fo[e])===1?u*c:o/(a+o)+c+c*(1-u)}var Oc=class i extends gn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,u=new F(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,_=new F,p=.5/a;for(let g=0,x=0;g<h.length;g+=3,x+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[g+0]=u.x*Math.sign(l.x)+c.x*r,h[g+1]=u.y*Math.sign(l.y)+c.y*r,h[g+2]=u.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/m)){case 0:_.set(1,0,0),f[x+0]=Kn(_,c,"z","y",r,n),f[x+1]=1-Kn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[x+0]=1-Kn(_,c,"z","y",r,n),f[x+1]=1-Kn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[x+0]=1-Kn(_,c,"x","z",r,t),f[x+1]=Kn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[x+0]=1-Kn(_,c,"x","z",r,t),f[x+1]=1-Kn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[x+0]=1-Kn(_,c,"x","y",r,t),f[x+1]=1-Kn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[x+0]=Kn(_,c,"x","y",r,t),f[x+1]=1-Kn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function F1(i,t){let e=new Or,n=i.length,s=r=>i[(r+n)%n];for(let r=0;r<n;r++){let a=s(r),o=s(r-1),l=s(r+1),c=Math.hypot(o[0]-a[0],o[1]-a[1]),u=Math.hypot(l[0]-a[0],l[1]-a[1]),h=Math.min(.5,t/c),d=Math.min(.5,t/u),f=[a[0]+(o[0]-a[0])*h,a[1]+(o[1]-a[1])*h],m=[a[0]+(l[0]-a[0])*d,a[1]+(l[1]-a[1])*d];r===0?e.moveTo(f[0],f[1]):e.lineTo(f[0],f[1]),e.quadraticCurveTo(a[0],a[1],m[0],m[1])}return e.closePath(),e}function Wi(i,t,e=.12,n=.07){let s=new Wa(F1(i,e),{depth:t-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n*.8,bevelOffset:-n*.8,bevelSegments:2,curveSegments:5});return s.translate(0,0,-(t-2*n)/2),s.rotateY(-Math.PI/2),s}var V=(i,t,e,n=.08)=>new Oc(i,t,e,2,Math.min(n,i/2-.001,t/2-.001,e/2-.001)),at=(i,t,e)=>new gn(i,t,e);function A(i,t,e,n=0,s=0,r=0,a={}){let o=new Gt(t,e);return o.position.set(n,s,r),a.rx&&(o.rotation.x=a.rx),a.ry&&(o.rotation.y=a.ry),a.rz&&(o.rotation.z=a.rz),o.castShadow=!a.noShadow,i.add(o),o}var P={dark:new kt({color:"#2a2d33",roughness:.6,metalness:.2}),trim:new kt({color:"#15171a",roughness:.5,metalness:.1}),rubber:new kt({color:"#2b2c30",roughness:.92}),chrome:new kt({color:"#dfe4ea",roughness:.22,metalness:1}),white:new kt({color:"#f6f5f1",roughness:.45,metalness:.05}),grey:new kt({color:"#a4abb5",roughness:.55,metalness:.35}),red:new kt({color:"#e07a74",roughness:.5,metalness:.1}),seat:new kt({color:"#7c8591",roughness:.9}),dash:new kt({color:"#3a3e46",roughness:.8}),skin:new kt({color:"#e9b88f",roughness:.8}),shirt:new kt({color:"#6f95c9",roughness:.9}),head:new kt({color:"#fffaf0",emissive:"#fff2b0",emissiveIntensity:.4,roughness:.15,metalness:.2}),lens:new kt({color:"#d9e4ee",roughness:.05,metalness:.9}),tail:new kt({color:"#7a0d0d",emissive:"#ff1a1a",emissiveIntensity:.5,roughness:.3}),amber:new kt({color:"#ffb300",emissive:"#ff9100",emissiveIntensity:.6,roughness:.3})},Du={};function Lp(i,t,e,n=512,s=128,r=!1){let a=i+t+e+r;if(Du[a])return Du[a];let o=document.createElement("canvas");o.width=n,o.height=s;let l=o.getContext("2d");if(t&&(l.fillStyle=t,l.fillRect(0,0,n,s)),l.fillStyle=e,l.textAlign="center",l.textBaseline="middle",l.font="700 "+Math.floor(s*.62)+"px Nunito, Arial, sans-serif",r){l.fillText(i,n/2+s*.3,s/2+4),l.fillStyle="#d32f2f";let u=s*.62,h=n/2-l.measureText(i).width/2-s*.1,d=s/2;l.fillRect(h-u*.12,d-u/2,u*.24,u),l.fillRect(h-u/2,d-u*.12,u,u*.24)}else l.fillText(i,n/2,s/2+4);let c=new In(o);return c.colorSpace=ke,c.anisotropy=4,Du[a]=c,c}function ps(i,t,e,n,s,r,a,o={}){let l=new Zn({map:Lp(t,o.bg||null,o.fg||"#222",512,128,o.cross),transparent:!o.bg,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(let c of[1,-1]){let u=new Gt(new kn(e,n),l);u.position.set(c*s,r,a),u.rotation.y=c*Math.PI/2,i.add(u)}}var Bc={std:{name:"Standar",icon:"\u{1F6DE}",scale:1,tireW:.24,rimR:.62,spokes:5,knobs:0},offroad:{name:"Offroad",icon:"\u26F0\uFE0F",scale:1.28,tireW:.3,rimR:.5,spokes:6,knobs:18},sport:{name:"Sport",icon:"\u{1F3CE}\uFE0F",scale:.96,tireW:.28,rimR:.74,spokes:10,knobs:0},monster:{name:"Raksasa",icon:"\u{1F69C}",scale:1.9,tireW:.42,rimR:.46,spokes:8,knobs:22}},O1={chrome:{name:"Krom",color:"#e3e8ef",metal:1,rough:.15},hitam:{name:"Hitam",color:"#232427",metal:.5,rough:.4},emas:{name:"Emas",color:"#e0b030",metal:1,rough:.25},merah:{name:"Merah",color:"#d32f2f",metal:.6,rough:.3},putih:{name:"Putih",color:"#f4f6f8",metal:.2,rough:.4},biru:{name:"Biru",color:"#1e88e5",metal:.7,rough:.25}},Nu={};function B1(i,t,e){let n=[i.toFixed(2),t.toFixed(2),e.toFixed(2)].join("_");if(Nu[n])return Nu[n];let s=t/2,r=Math.min(i*.14,t*.45),a=[];a.push(new rt(e*.98,-s*.78)),a.push(new rt(i-r*1.6,-s*.98));for(let l=0;l<=5;l++){let c=-Math.PI/2+l/5*(Math.PI/2);a.push(new rt(i-r+Math.cos(c)*r,-s+r*.3+(Math.sin(c)+1)*r*.7-r*0))}a.push(new rt(i,-s*.5)),a.push(new rt(i,s*.5));for(let l=0;l<=5;l++){let c=l/5*(Math.PI/2);a.push(new rt(i-r+Math.cos(c)*r,s-r*.3-(1-Math.sin(c))*r*.7))}a.push(new rt(i-r*1.6,s*.98)),a.push(new rt(e*.98,s*.78));let o=new kr(a,28);return o.rotateZ(Math.PI/2),Nu[n]=o,o.userData={shared:!0},o}function Dp(i,t,e,n=!1){let s=Bc[t],r=O1[e],a=new Vt,o=s.tireW*Math.min(1.6,.8+i*.5),l=i*s.rimR,c=new Gt(B1(i,o,l*.92),P.rubber);if(c.castShadow=!0,c.geometry.userData.shared=!0,a.add(c),s.knobs)for(let f=0;f<s.knobs;f++){let m=f/s.knobs*Math.PI*2,_=new Gt(V(o*.98,i*.11,i*.2,.03),P.rubber);_.position.set(0,Math.sin(m)*i*.985,Math.cos(m)*i*.985),_.rotation.x=-m,a.add(_)}if(n)return a;let u=new kt({color:r.color,metalness:r.metal*.85,roughness:Math.max(.25,r.rough)}),h=new kt({color:"#e07a74",roughness:.5}),d=new kt({color:r.color,metalness:r.metal*.85,roughness:Math.max(.3,r.rough)});for(let f of[1,-1]){let m=f*(o/2-.012),_=new Gt(new At(l*.97,l*.8,.05,24).rotateZ(Math.PI/2*f),P.dark);_.position.x=m-f*.01,a.add(_);let p=new Gt(new qe(l*.97,i*.035,8,28).rotateY(Math.PI/2),u);p.position.x=m+f*.012,a.add(p);let g=new Gt(new At(l*.66,l*.66,.025,20).rotateZ(Math.PI/2),P.grey);g.position.x=m-f*.025,a.add(g);let x=new Gt(V(.07,l*.28,l*.4,.02),h);x.position.set(m-f*.04,l*.18,l*.48),a.add(x);for(let T=0;T<s.spokes;T++){let E=T/s.spokes*Math.PI*2,y=l*(s.spokes>8?.09:.15),S=new Gt(V(.04,l*.78,y,.015),d);S.position.set(m+f*.018,Math.sin(E)*l*.47,Math.cos(E)*l*.47),S.rotation.x=Math.PI/2-E,a.add(S)}let v=new Gt(new At(l*.2,l*.24,.07,14).rotateZ(Math.PI/2),u);v.position.x=m+f*.035,a.add(v);let M=new Gt(new At(l*.09,l*.09,.08,8).rotateZ(Math.PI/2),P.dark);M.position.x=m+f*.05,a.add(M)}return a}var Uu={};function k1(i){if(Uu[i])return Uu[i];let t=document.createElement("canvas");t.width=256,t.height=64;let e=t.getContext("2d");e.fillStyle="#f7f5ee",e.fillRect(0,0,256,64),e.strokeStyle="#222",e.lineWidth=5,e.strokeRect(3,3,250,58),e.fillStyle="#222",e.font="700 40px Nunito, Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,128,34);let n=new In(t);return n.colorSpace=ke,Uu[i]=new kt({map:n,roughness:.45})}function tn(i,t,e,n,s,r="AD 1 CUN"){let a=new Gt(new kn(.46,.115),k1(r));a.position.set(t,e,n),s&&(a.rotation.y=Math.PI),i.add(a)}function Cp(i,t,e,n,s,r){let a=e[0]-t[0],o=e[1]-t[1],l=Math.hypot(a,o),c=A(i,at(s,s,l+s*.6),r,n,(t[1]+e[1])/2,(t[0]+e[0])/2);return c.rotation.x=-Math.atan2(o,a),c}function Ks(i,t,e,n,s){for(let r of[-1,1])A(i,at(.014,s-n,.016),P.trim,r*(t/2+.004),(n+s)/2,e,{noShadow:!0})}function $s(i,t,e,n){for(let s of[-1,1])A(i,V(.04,.035,.16,.012),P.chrome,s*(t/2+.012),e,n,{noShadow:!0})}function li(i,t,e,n,s=.4,r=.17,a=!1){let o=r*.5;A(i,a?new At(o*1.25,o*1.25,.06,18).rotateX(Math.PI/2):V(s+.05,r+.05,.06,.03),P.trim,t,e,n-.01,{noShadow:!0}),A(i,a?new At(o,o,.07,18).rotateX(Math.PI/2):V(s,r,.07,.04),P.head,t,e,n+.01,{noShadow:!0}),A(i,new At(o*.42,o*.42,.04,10).rotateX(Math.PI/2),P.chrome,t+(a?0:s*.18),e,n+.05,{noShadow:!0}),a||A(i,at(s*.9,.022,.03),P.amber,t,e-r*.38,n+.04,{noShadow:!0})}function _i(i,t,e,n,s=.34,r=.14,a=!0){let o=a?-1:1;A(i,V(s+.04,r+.04,.05,.03),P.trim,t,e,n,{noShadow:!0}),A(i,V(s,r,.06,.03),P.tail,t,e,n+o*.012,{noShadow:!0}),A(i,at(s*.22,r*.55,.04),P.head,t-Math.sign(t||1)*s*.28,e,n+o*.03,{noShadow:!0})}function ms(i,t,e,n,s){for(let r of[-1,1])A(i,V(.17,.15,.09,.05),s,r*(t/2+.14),e,n),A(i,at(.1,.035,.035),P.trim,r*(t/2+.05),e-.04,n),A(i,at(.012,.12,.075),P.lens,r*(t/2+.14),e,n-.012*4*0,{noShadow:!0})}function Hn(i,t,e,n,s=P.seat,r=.42,a=1){let o=new Vt;o.position.set(t,e,n),o.scale.setScalar(a),i.add(o),t=0,e=0,n=0,A(o,V(r,.12,.46,.05),s,t,e,n,{noShadow:!0}),A(o,V(r,.52,.1,.05),s,t,e+.3,n-.21,{noShadow:!0,rx:-.12}),A(o,V(r*.55,.16,.07,.03),s,t,e+.66,n-.25,{noShadow:!0,rx:-.12})}function Xi(i,t,e,n,s,r=1){let a=new Vt;a.position.set(t,e,n),a.scale.setScalar(r),i.add(a),t=0,e=0,n=0,A(a,V(.34,.42,.2,.08),P.shirt,t,e+.4,n-.12,{noShadow:!0}),A(a,new bn(.115,14,10),P.skin,t,e+.77,n-.1,{noShadow:!0});for(let o of[-1,1])A(a,V(.07,.07,.38,.03),P.shirt,t+o*.2,e+.5,n+.1,{noShadow:!0,rx:.5});if(s){let o=new kt({color:"#41507a",roughness:.8});A(a,new At(.125,.135,.07,14),o,t,e+.9,n-.1,{noShadow:!0}),A(a,V(.2,.02,.1,.01),o,t,e+.87,n+0,{noShadow:!0})}}function Pp(i,t){let e=t.W*.22,n=t.sc||1;Hn(i,e,t.y+.07,t.fz,P.seat,.42,n),Hn(i,-e,t.y+.07,t.fz,P.seat,.42,n),t.rz!==void 0&&(A(i,V(t.W*.72,.12,.46,.05),P.seat,0,t.y+.07,t.rz,{noShadow:!0}),A(i,V(t.W*.72,.55*n,.1,.05),P.seat,0,t.y+.07+.3*n,t.rz-.2,{noShadow:!0,rx:-.12})),A(i,V(t.W-.28,.16,.42,.05),P.dash,0,t.dy,t.dz,{noShadow:!0}),A(i,V(t.W-.45,.06,.26,.03),P.dash,0,t.dy+.1,t.dz+.05,{noShadow:!0}),A(i,new qe(.15,.02,6,18),P.trim,-e,t.dy+.12,t.dz-.22,{noShadow:!0,rx:-1.1}),Xi(i,-e,t.y+.07,t.fz,t.hat,n)}var Ip=new kt({color:"#6b8fd6",roughness:.5}),z1={sedan(i,t){let e=i.body,n=t.W,s=t.L/4.4,r=a=>a*s;A(e,Wi([[r(-2.2),.3],[r(2.2),.3],[r(2.2),.76],[r(1.6),.95],[r(.98),1],[r(-1.7),1],[r(-2.2),.9]],n,.14),i.paint);for(let a of[-1,1])A(e,V(.04,.03,1.25*s,.01),i.paint,a*n*.26,.985,r(1.45),{rx:.1});A(e,Wi([[r(-1.3),1],[r(-.85),1.5],[r(.35),1.5],[r(.98),1]],n-.14,.07,.04),i.glass),A(e,V(n-.28,.08,1.3*s,.03),i.paint,0,1.5,r(-.25));for(let a of[-1,1]){let o=a*(n/2-.09);Cp(e,[r(.35),1.5],[r(.98),1],o,.07,i.paint),Cp(e,[r(-.85),1.5],[r(-1.3),1],o,.09,i.paint),A(e,at(.05,.5,.07),P.trim,o,1.25,r(-.28))}Pp(e,{W:n-.12,y:.58,sc:.8,fz:r(.12),dz:r(.7),dy:1.12,rz:r(-.9),hat:t.cop});for(let a of[.66,-.3,-1.14])Ks(e,n,r(a),.4,.98);$s(e,n,.9,r(0)),$s(e,n,.9,r(-.85));for(let a of[-1,1])A(e,at(.016,.03,2.9*s),P.trim,a*(n/2+.004),.99,r(-.3),{noShadow:!0}),A(e,V(.05,.09,2.9*s,.02),P.trim,a*(n/2-.01),.34,0,{noShadow:!0});A(e,V(n+.03,.27,.26,.09),i.paint,0,.46,r(2.15)),A(e,V(n+.03,.27,.26,.09),i.paint,0,.5,r(-2.15)),A(e,V(n*.62,.1,.06,.03),P.trim,0,.4,r(2.15)+.12,{noShadow:!0}),A(e,V(n*.5,.17,.06,.03),P.trim,0,.7,r(2.2)+.005,{noShadow:!0}),A(e,at(n*.5,.028,.04),P.chrome,0,.7,r(2.2)+.03,{noShadow:!0});for(let a of[-1,1])li(e,a*n*.34,.76,r(2.19),.36,.15),_i(e,a*n*.35,.86,r(-2.2),.4,.13),A(e,new At(.035,.035,.12,10).rotateX(Math.PI/2),P.chrome,a*n*.3,.34,r(-2.24));if(tn(e,0,.47,r(2.15)+.131,!1),tn(e,0,.55,r(-2.15)-.131,!0),ms(e,n,1.08,r(.78),i.paint),t.cop){let a=n/2+.006;for(let o of[-1,1])A(e,at(.02,.36,2.4*s),P.trim,o*a,.66,r(-.4),{noShadow:!0}),A(e,at(.02,.05,2.4*s),Ip,o*a,.9,r(-.4),{noShadow:!0});ps(e,"POLISI",1.45,.3,n/2+.018,.66,r(-.3),{fg:"#ffffff"}),A(e,new At(.01,.01,.55,5),P.trim,n*.3,1.78,r(-1))}i.anchor={roof:{y:1.54,z:r(-.25),w:n-.4,len:1.1*s},front:{z:r(2.3),y:.55,w:n-.2},rear:{z:r(-2),y:1.02,w:n-.3},hood:{y:1,z:r(1.4)}}},jeep(i,t){let e=i.body,n=t.W;A(e,V(n,.6,3.7,.12),i.paint,0,.8,-.1),A(e,V(n-.08,.4,1.25,.12),i.paint,0,1.17,1.35),A(e,V(n-.1,.5,1.3,.06),i.paint,0,1.2,-1);for(let r of[-1,1])A(e,V(.06,.05,.16,.02),P.trim,r*.52,1.4,1.95,{noShadow:!0});A(e,V(.5,.06,.5,.03),P.trim,0,1.4,1.1,{noShadow:!0});for(let r of[-1,1])A(e,at(.07,.56,.08),P.trim,r*(n/2-.2),1.65,.62,{rx:-.35});A(e,at(n-.3,.46,.03),i.glass,0,1.64,.66,{rx:-.35}),A(e,at(n-.16,.06,.07),P.trim,0,1.9,.52),A(e,at(n-.16,.06,.07),P.trim,0,1.4,.78);for(let r of[-1,1])A(e,new At(.035,.035,.95,8),P.dark,r*(n/2-.2),1.62,-.7),A(e,new At(.035,.035,1.3,8).rotateX(Math.PI/2),P.dark,r*(n/2-.2),2.08,-.05),A(e,new At(.03,.03,.9,8),P.dark,r*(n/2-.2),1.62,.5);A(e,new At(.035,.035,n-.4,8).rotateZ(Math.PI/2),P.dark,0,2.08,-.7),Hn(e,n*.22,1.17,.35),Hn(e,-n*.22,1.17,.35),A(e,V(n-.2,.46,.4,.05),P.seat,0,1.4,-.75,{noShadow:!0}),A(e,V(n-.3,.16,.34,.05),P.dash,0,1.48,.95,{noShadow:!0}),A(e,new qe(.15,.02,6,18),P.trim,-n*.22,1.62,.7,{noShadow:!0,rx:-1}),Xi(e,-n*.22,1.17,.35,!1);for(let r of[-1,1])for(let a of[1.1,-1.15])A(e,V(.42,.1,1,.05),P.trim,r*(n/2-0),.92,a);A(e,V(n+.04,.17,.2,.06),P.trim,0,.55,2),A(e,V(n+.04,.17,.2,.06),P.trim,0,.55,-1.98);for(let r of[-1,1])li(e,r*(n/2-.35),1.2,2,.34,.34,!0),_i(e,r*(n/2-.14),1.05,-1.96,.12,.3),A(e,new At(.04,.04,.1,8).rotateX(Math.PI/2),P.amber,r*(n/2-.12),1.33,2,{noShadow:!0});A(e,V(n*.6,.38,.06,.03),P.trim,0,1.15,2);for(let r=-3;r<=3;r++)A(e,V(.04,.3,.04,.015),P.chrome,r*.115,1.15,2.03,{noShadow:!0});A(e,new At(.03,.03,.05,8).rotateX(Math.PI/2),P.chrome,0,.62,2.12),tn(e,0,.6,2.101,!1),tn(e,.3,.75,-1.98,!0),ms(e,n,1.45,.7,P.trim);let s=Dp(.4,"offroad","hitam",!0);s.rotation.y=Math.PI/2,s.position.set(0,1.25,-2.12),s.traverse(r=>r.castShadow=!0),e.add(s),A(e,new At(.2,.2,.05,14).rotateX(Math.PI/2),P.dark,0,1.25,-2.28),i.anchor={roof:{y:2.1,z:-.2,w:n-.5,len:1.1},front:{z:2.05,y:.55,w:n},rear:{z:-2,y:1.5,w:n-.3},hood:{y:1.4,z:1.35}}},bus(i,t){let e=i.body,n=t.W,s=t.L;A(e,V(n,1.5,s,.16),i.paint,0,1.2,0),A(e,V(n-.02,1.12,s-.14,.12),i.glass,0,2.38,0),A(e,V(n-.08,.22,s-.04,.1),i.paint,0,3.08,0);let r=9;for(let h=0;h<=r;h++){let d=-s/2+.55+(s-1.1)*(h/r);for(let f of[-1,1])A(e,at(.05,1.12,.12),i.paint,f*(n/2-.02),2.38,d)}for(let h of[-1,0,1])A(e,at(.06,1,.06),P.trim,h*(n/2-.15)*(h===0?0:1),2.38,s/2+0);A(e,at(n-.2,.05,.06),P.trim,0,1.86,s/2+0);for(let h of[-1,1])A(e,at(.016,.06,s-.3),P.trim,h*(n/2+.006),1.78,0,{noShadow:!0}),A(e,at(.02,.22,s-.3),P.trim,h*(n/2+.006),.56,0,{noShadow:!0});for(let h=0;h<6;h++)for(let d of[-1,1]){if(d===1&&h===5)continue;let f=-s/2+1.1+h*1.12;A(e,V(.5,.1,.48,.04),P.seat,d*(n/2-.45),1.6,f,{noShadow:!0}),A(e,V(.5,.48,.09,.04),P.seat,d*(n/2-.45),1.9,f-.22,{noShadow:!0})}for(let h=0;h<5;h++)A(e,new At(.02,.02,1.5,6),P.amber,0,2.3,-s/2+1.7+h*1.7,{noShadow:!0});A(e,V(.46,.12,.5,.04),P.seat,-.6,1.6,s/2-1.1,{noShadow:!0}),A(e,V(.46,.5,.1,.04),P.seat,-.6,1.92,s/2-1.32,{noShadow:!0}),A(e,V(n-.4,.5,.5,.06),P.dash,0,1.78,s/2-.35,{noShadow:!0}),A(e,new qe(.2,.025,6,18),P.trim,-.6,2.05,s/2-.8,{noShadow:!0,rx:-1}),Xi(e,-.6,1.6,s/2-1.1,!1),A(e,V(n+.04,.26,.3,.08),P.trim,0,.62,s/2+0),A(e,V(n+.04,.26,.3,.08),P.trim,0,.62,-s/2-0);for(let h of[-1,1])li(e,h*(n/2-.35),.98,s/2+.02,.4,.2),_i(e,h*(n/2-.3),1,-s/2-.02,.36,.3),A(e,V(.1,.26,.04,.02),P.amber,h*(n/2-.08),1.18,s/2+.02,{noShadow:!0});tn(e,0,.95,s/2+.035,!1,"AD 7 KOTA"),tn(e,0,.95,-s/2-.035,!0,"AD 7 KOTA");let a=new Zn({map:Lp("KOTA 01","#101418","#ffb300",512,128),toneMapped:!1}),o=new Gt(new kn(n*.5,.26),a);o.position.set(0,3,s/2-.02),e.add(o);for(let h=0;h<6;h++)A(e,at(n*.5,.03,.03),P.trim,0,1.5+h*.1,-s/2-.01,{noShadow:!0});let l=3.19,c=3.34;if(t.deck){A(e,V(n-.02,1.12,s-.14,.12),i.glass,0,3.78,0);for(let h=0;h<=r;h++){let d=-s/2+.55+(s-1.1)*(h/r);for(let f of[-1,1])A(e,at(.05,1.12,.12),i.paint,f*(n/2-.02),3.78,d)}A(e,V(n-.08,.22,s-.04,.1),i.paint,0,4.48,0);for(let h=0;h<7;h++)for(let d of[-1,1])A(e,V(.5,.1,.48,.04),P.seat,d*(n/2-.45),3.3,-s/2+1+h*1.3,{noShadow:!0}),A(e,V(.5,.48,.09,.04),P.seat,d*(n/2-.45),3.6,-s/2+.78+h*1.3,{noShadow:!0});for(let h=0;h<4;h++)A(e,new At(.02,.02,1,6),P.amber,0,3.8,-s/2+1.9+h*2.2,{noShadow:!0});A(e,at(n-.2,.05,.06),P.trim,0,3.3,s/2-0),l=4.59,c=4.74}A(e,V(1.4,.3,2.4,.1),P.white,0,c,-s*.2);for(let h=0;h<3;h++)A(e,new At(.2,.2,.03,14),P.trim,0,c+.16,-s*.2-.7+h*.7,{noShadow:!0});let u=s/2-1.15;A(e,at(.03,1.92,1.3),P.trim,n/2+.01,1.6,u),A(e,at(.05,.05,1.3),i.paint,n/2+.02,2.58,u,{noShadow:!0}),i.parts.doors=[];for(let h of[-1,1]){let d=new Vt;d.position.set(n/2+.03,0,u+h*.63),e.add(d),A(d,at(.03,1.7,.56),i.glass,0,1.68,-h*.3,{noShadow:!0}),A(d,at(.045,1.76,.04),i.paint,0,1.68,-h*.03),A(d,at(.045,1.76,.04),i.paint,0,1.68,-h*.59),A(d,at(.045,.05,.6),i.paint,0,2.55,-h*.3),A(d,at(.045,.05,.6),i.paint,0,.82,-h*.3),d.userData.s=h,i.parts.doors.push(d)}ps(e,"BUS KOTA",3,.58,n/2+.014,.98,-1.2,{fg:"#ffffff"}),ms(e,n,2.05,s/2-.2,P.trim),i.anchor={roof:{y:l,z:s*.1,w:n-.6,len:3},front:{z:s/2+.15,y:.6,w:n},rear:{z:-s/2,y:t.deck?4.3:2.9,w:n-.3},hood:{y:2.2,z:s/2},wellFront:u-.7}},truck(i,t){let e=i.body,n=t.W,s=t.kind||(t.fire?"fire":"dump"),r=s==="fire",a=r?3:2.8;A(e,V(n-.5,.28,t.L-.3,.05),P.trim,0,.62,-.1),A(e,V(n,1.75,2.3,.2),i.paint,0,1.7,a),A(e,at(n-.18,.74,.05),i.glass,0,2.17,a+1.15,{rx:.08});for(let o of[-1,1])A(e,at(.05,.62,1.1),i.glass,o*(n/2+.004),2.15,a+.2);A(e,V(n*.8,.12,1.5,.05),i.paint,0,2.62,a+.3),A(e,V(n+.04,.32,.3,.09),i.paint,0,.62,a+1.18),A(e,V(n-.5,.5,.06,.04),P.trim,0,1.12,a+1.17);for(let o=0;o<4;o++)A(e,at(n-.6,.03,.04),P.chrome,0,.95+o*.12,a+1.21,{noShadow:!0});for(let o of[-1,1])li(e,o*(n/2-.25),1.2,a+1.17,.34,.22),_i(e,o*(n/2-.3),1,-t.L/2+.05,.3,.24),A(e,V(.3,.06,.7,.03),P.grey,o*(n/2+.05),.95,a+.3),A(e,new At(.26,.26,1.1,14).rotateX(Math.PI/2),P.grey,o*(n/2-.3),.78,a-2.2);for(let o of[-1,1])Ks(e,n,a-.4,1,2.5);if($s(e,n,1.7,a-.1),tn(e,0,.62,a+1.335,!1,"AD 9 CUN"),tn(e,0,.7,-t.L/2-.16,!0,"AD 9 CUN"),ms(e,n+.1,2.05,a+1,P.trim),A(e,new At(.07,.07,1.9,10),P.chrome,n/2-.2,2.2,a-1.4),r){A(e,V(n-.06,1.95,4.5,.12),i.paint,0,1.78,-1.55),A(e,V(n+.03,.18,6.6,.04),P.white,0,1.25,-.2,{noShadow:!0});for(let g of[-1,1])for(let x=0;x<3;x++){A(e,V(.03,1,1.1,.02),P.grey,g*(n/2-.01),1.95,-.3-x*1.35,{noShadow:!0});for(let v=0;v<6;v++)A(e,at(.025,.02,1.1),P.trim,g*(n/2-.005),1.55+v*.16,-.3-x*1.35,{noShadow:!0});A(e,V(.04,.06,.2,.02),P.chrome,g*(n/2+.01),1.45,-0-x*1.35,{noShadow:!0})}let o=new Vt;o.position.set(0,2.76,-3),e.add(o),A(o,new At(.58,.64,.24,20),P.dark,0,.12,0),A(o,V(1.1,.2,.46,.04),P.chrome,0,.34,0);let l=new Vt;l.position.set(0,.5,0),o.add(l);for(let g of[-1,1])A(o,new At(.05,.05,.12,8).rotateZ(Math.PI/2),P.chrome,g*.5,.5,0);let c=(g,x,v)=>{let M=new Vt;M.position.y=v,l.add(M);for(let T of[-1,1])A(M,at(.07,.09,g),P.chrome,T*x,0,g/2);for(let T=.16;T<g-.05;T+=.34)A(M,at(x*2,.035,.04),P.grey,0,0,T,{noShadow:!0});return M},u=c(4.2,.42,0),h=c(4,.31,.1),d=c(3.8,.2,.2),f=new Vt;f.position.set(0,.1,3.8),f.rotation.x=.42,d.add(f),A(f,V(.34,.1,.2,.03),P.chrome,0,-.02,.02),A(f,new At(.05,.065,.42,10).rotateX(Math.PI/2),P.chrome,0,.04,.2,{noShadow:!0});let m=new Fe;m.position.set(0,.04,.43),f.add(m),i.parts.tt=o,i.parts.lad=l,i.parts.s2=h,i.parts.s3=d,i.parts.tipMuz=m,A(e,new At(.11,.13,.22,12),P.chrome,0,.9,a+1.4);let _=new Vt;_.position.set(0,1.03,a+1.4),_.rotation.x=-.32,e.add(_),A(_,new At(.05,.07,.4,10).rotateX(Math.PI/2),P.chrome,0,0,.18,{noShadow:!0});let p=new Fe;p.position.set(0,0,.4),_.add(p),i.parts.bMuz=p,A(e,new At(.4,.4,.6,14).rotateZ(Math.PI/2),P.dark,0,2.95,-4),ps(e,"DAMKAR",2.6,.55,n/2+.014,2.35,a-5,{fg:"#ffffff"});for(let g of[-1,1])A(e,new At(.12,.12,1.3,10).rotateX(Math.PI/2),P.chrome,g*(n/2-.1),.95,-3.6);A(e,V(n-.3,.12,.35,.04),P.chrome,0,.75,a+1.4)}else if(s==="dump"){for(let g of[-1,1])A(e,at(.12,.34,4.9),P.dark,g*.72,.96,-1.6);let o=new Vt;o.position.set(0,1.13,-4.05),e.add(o);let l=n-.1,c=5.2,u=1.15;A(o,V(l,.14,c,.04),i.cargo,0,.07,c/2);for(let g of[-1,1])A(o,V(.1,u,c,.03),i.cargo,g*(l/2-.05),.07+u/2,c/2);A(o,V(l,u+.5,.1,.03),i.cargo,0,.07+(u+.5)/2,c-.05);for(let g=0;g<6;g++)for(let x of[-1,1])A(o,V(.06,u+.02,.1,.02),P.grey,x*(l/2+.01),.07+u/2,.45+g*.86,{noShadow:!0});for(let g of[-1,1])A(o,at(.12,.06,c),P.grey,g*(l/2-.05),.07+u+.02,c/2,{noShadow:!0});let h=new Vt;h.position.set(0,.07+u,.05),o.add(h),A(h,V(l-.14,u-.02,.08,.03),i.cargo,0,-u/2,0);for(let g=0;g<3;g++)A(h,V(.06,u-.1,.1,.02),P.grey,-.8+g*.8,-u/2,0,{noShadow:!0});A(h,new At(.035,.035,l-.1,8).rotateZ(Math.PI/2),P.chrome,0,0,0,{noShadow:!0});let d=new kt({color:"#b39266",roughness:1}),f=A(o,new bn(1,18,10),d,0,.12,c/2-.1,{noShadow:!1});f.scale.set(l/2-.12,.85,c/2-.28),f.userData.base=f.scale.clone();let m=new Vt;e.add(m);let _=A(m,new At(.085,.085,1,10).rotateX(Math.PI/2),P.dark,0,0,.5,{noShadow:!0}),p=A(m,new At(.05,.05,1,10).rotateX(Math.PI/2),P.chrome,0,0,.5,{noShadow:!0});i.parts.bed=o,i.parts.gate=h,i.parts.load=f,i.parts.hyd=m,i.parts.hOut=_,i.parts.hIn=p,i.parts.hydA=new F(0,0,2),i.parts.hydB=new F(0,.75,-.9),i.parts.hinge=o.position.clone()}else if(s==="mixer"){for(let x of[-1,1])A(e,at(.12,.3,4.6),P.dark,x*.7,.95,-1.55);A(e,V(n-.7,.16,4.5,.05),P.trim,0,1.12,-1.6);let o=0,l=2.4,c=-1.5,u=new Vt;u.position.set(o,l,c),u.rotation.x=-.2,e.add(u);let h=new Vt;u.add(h);let d=[[.52,-2.4],[.78,-2.1],[1,-1.4],[1.12,-.2],[1.1,.7],[.92,1.6],[.5,2.2],[.22,2.42],[0,2.45]],f=new kr(d.map(x=>new rt(x[0],x[1])),36);f.rotateX(Math.PI/2);let m=new Gs({color:"#f1efe6",roughness:.45,metalness:.15,clearcoat:.4});A(h,f,m,0,0,0);let _=x=>{for(let v=0;v<d.length-1;v++){let M=d[v],T=d[v+1];if(x>=M[1]&&x<=T[1])return M[0]+(T[0]-M[0])*(x-M[1])/(T[1]-M[1])}return .5};for(let x=0;x<2;x++){let v=[];for(let T=0;T<=80;T++){let E=T/80,y=-2+E*4,S=E*Math.PI*5+x*Math.PI,I=_(y)+.025;v.push(new F(Math.cos(S)*I,y,Math.sin(S)*I))}let M=new qa(new Fr(v),160,.06,6);M.rotateX(Math.PI/2),A(h,M,i.paint,0,0,0,{noShadow:!0})}A(h,new qe(1.1,.07,6,30),P.grey,0,0,-.2+0,{noShadow:!0}),A(h,new qe(.62,.045,6,22),P.grey,0,0,-2.3,{noShadow:!0}),A(u,new At(.12,.12,.3,10).rotateX(Math.PI/2),P.dark,0,0,2.55),A(e,V(n-1,1.1,.4,.06),P.dark,0,1.75,.45),A(e,V(1.5,.7,.5,.06),P.dark,0,1.55,-3.35),A(e,V(1,.5,.5,.06),P.grey,0,2.15,-3.95);let p=new Vt;p.position.set(0,1.9,-4.1),e.add(p),A(p,at(.7,.06,2.4),P.chrome,0,0,-1.2);for(let x of[-1,1])A(p,at(.06,.26,2.4),P.chrome,x*.37,.12,-1.2);let g=new Fe;g.position.set(0,0,-2.4),p.add(g),A(e,new At(.05,.05,.8,8),P.dark,.9,1.5,-4.1,{noShadow:!0}),i.parts.spin=h,i.parts.chute=p,i.parts.chuteTip=g}else if(s==="garbage"){for(let h of[-1,1])A(e,at(.12,.3,4.6),P.dark,h*.72,.95,-1.5);A(e,V(n-.1,2.1,4.7,.18),i.cargo,0,2.2,-1.45);for(let h=0;h<5;h++)A(e,at(n-.06,.03,.03),P.grey,0,1.4+h*.4,-3.8,{noShadow:!0});A(e,V(n-.3,.9,1.15,.12),i.paint,0,1.55,-4.1),A(e,V(n-.5,.1,.9,.03),P.dark,0,1.97,-4.1);let o=new Vt;o.position.set(0,2,-3.55),e.add(o),A(o,V(n-.5,.06,.8,.02),P.grey,0,.03,-.4);let l=new Vt;l.position.set(0,1.35,-4.75),e.add(l);for(let h of[-1,1])A(l,at(.1,.1,1.2),P.chrome,h*.55,0,-.6);A(l,at(1.2,.1,.1),P.chrome,0,0,-1.2);let c=new Vt;c.position.set(0,0,-1.25),l.add(c);let u=new kt({color:"#58a86e",roughness:.6});A(c,V(.7,.95,.6,.06),u,0,-.5,-.32),A(c,V(.76,.08,.66,.03),u,0,-.02,-.32);for(let h of[-1,1])A(c,new At(.1,.1,.06,10).rotateZ(Math.PI/2),P.dark,h*.38,-.9,-.1);A(e,V(n-.2,.1,.1,.03),P.amber,0,3.35,0,{noShadow:!0}),ps(e,"KEBERSIHAN",2,.4,n/2-.045,2.35,-1.5,{fg:"#2e7d4f"}),i.parts.glift=l,i.parts.gbin=c,i.parts.hlid=o}else if(s==="tow"){for(let h of[-1,1])A(e,at(.12,.3,4.4),P.dark,h*.72,.92,-1.4);A(e,V(n-.1,.16,4.4,.04),i.cargo,0,1.1,-1.4);for(let h of[-1,1])A(e,V(.06,.22,4.4,.02),P.grey,h*(n/2-.08),1.28,-1.4,{noShadow:!0});A(e,V(n-.1,.6,.08,.03),i.paint,0,1.45,.78);for(let h=0;h<6;h++)A(e,at(n-.5,.012,.16),P.rubber,0,1.19,-3.4+h*.7,{noShadow:!0});A(e,V(1.1,.7,.9,.08),P.dark,0,1.55,-.2);let o=new Vt;o.position.set(0,1.9,-.2),e.add(o),A(o,at(.34,.34,3.6),P.chrome,0,0,-1.8),A(o,at(.26,.26,2.6),P.amber,0,0,-1.4,{noShadow:!0}),A(o,new At(.22,.22,.4,14).rotateZ(Math.PI/2),P.dark,0,0,-3.6),A(o,new At(.17,.17,.5,14).rotateZ(Math.PI/2),P.dark,0,0,0);let l=new Vt;l.position.set(0,0,-3.62),o.add(l);let c=A(l,new At(.03,.03,1,6),P.dark,0,-.5,0,{noShadow:!0}),u=new Vt;l.add(u),A(u,V(.2,.22,.2,.05),P.amber,0,0,0),A(u,new qe(.11,.035,6,14,Math.PI*1.4).rotateZ(Math.PI*.8),P.chrome,0,-.2,0),i.parts.boom=o,i.parts.cab=l,i.parts.cable=c,i.parts.hook=u}for(let o of[-1,1])A(e,V(.04,.36,.42,.02),P.trim,o*(n/2-.2),.55,-t.L/2+1.4);A(e,V(n,.2,.3,.06),P.trim,0,.5,-t.L/2),i.anchor=r?{roof:{y:2.68,z:a+.3,w:n-.7,len:1.2},front:{z:a+1.4,y:.7,w:n},rear:{z:-t.L/2+.5,y:2.8,w:n-.3},hood:{y:2,z:a}}:{roof:{y:2.68,z:a+.3,w:n-.7,len:1.2},front:{z:a+1.4,y:.7,w:n},rear:{z:-t.L/2+.3,y:2.55,w:n-.3},hood:{y:2,z:a}}},tractor(i,t){let e=i.body,n=t.W;A(e,V(.95,.85,2.1,.14),i.paint,0,1.38,1.25),A(e,V(.85,.12,1.9,.05),P.dark,0,1.86,1.25),A(e,V(.8,.8,2.6,.1),P.dark,0,1,0),A(e,V(1.3,.7,1.2,.1),P.grey,0,1.18,-.7),A(e,V(.9,.5,.5,.1),P.dark,0,.95,2.35);for(let l=0;l<5;l++)A(e,at(.7,.035,.04),P.chrome,0,1.15+l*.13,2.31,{noShadow:!0});for(let l of[-1,1])li(e,l*.34,1.62,2.31,.26,.2,!0);A(e,new At(.06,.06,1.4,8),P.chrome,.32,2.55,1.9),A(e,new At(.1,.07,.1,8),P.dark,.32,3.28,1.9);let s=-.65;for(let l of[-.55,.55])for(let c of[-.55,.55])A(e,at(.07,1.6,.07),P.dark,l,2.3,s+c);A(e,V(1.35,.1,1.6,.04),i.paint,0,3.12,s);for(let l of[-1,1])A(e,at(.03,1.2,1),i.glass,l*.56,2.35,s,{noShadow:!0});A(e,at(1.05,1.2,.03),i.glass,0,2.35,s+.58,{noShadow:!0}),A(e,at(1.05,1.2,.03),i.glass,0,2.35,s-.58,{noShadow:!0}),Hn(e,0,1.65,s-.1,P.seat,.5),A(e,new qe(.17,.022,6,16),P.trim,0,2.1,s+.32,{noShadow:!0,rx:-1}),Xi(e,0,1.65,s-.1,!0,.95);for(let l of[-1,1])A(e,V(.18,.1,.1,.03),P.amber,l*.6,3.1,s-.82,{noShadow:!0});A(e,V(.2,.14,.04,.02),P.tail,.45,2.05,s-.85,{noShadow:!0}),A(e,V(.2,.14,.04,.02),P.tail,-.45,2.05,s-.85,{noShadow:!0}),A(e,at(.1,.1,.7),P.dark,0,.9,-1.55),tn(e,0,1,-1.62,!0,"AD 45 TR"),i.parts.arms=new Vt;let r=i.parts.arms;r.position.set(0,1.55,.35),e.add(r);for(let l of[-1,1])A(r,at(.09,.16,2.9),P.chrome,l*.53,0,1.45),A(e,V(.1,.5,.26,.03),P.chrome,l*.53,1.35,.35);A(r,at(1.1,.1,.1),P.chrome,0,-.02,1.3);let a=new Vt;a.position.set(0,0,2.9),r.add(a);let o=1.8;A(a,V(o,.07,.95,.03),P.grey,0,-.28,.45),A(a,V(o,.62,.07,.03),P.grey,0,.03,-0),A(a,V(o,.18,.07,.02),P.grey,0,-.1,.9,{rx:.5});for(let l of[-1,1])A(a,V(.06,.5,.95,.02),P.grey,l*(o/2-.03),-.04,.45);for(let l=0;l<6;l++)A(a,at(.13,.05,.16),P.chrome,-.75+l*.3,-.31,.99,{noShadow:!0});i.parts.bk=a,i.anchor={roof:{y:3.17,z:s,w:1,len:1.2},front:{z:2.55,y:1,w:1},rear:{z:-1.7,y:2.2,w:1},hood:{y:1.9,z:1.25}}},excavator(i,t){let e=i.body,n=t.W;A(e,V(n-.5,.5,5.4,.1),P.dark,0,1,0),A(e,V(n-.1,.5,.2,.05),i.paint,0,.62,3.1),A(e,V(n+.1,.42,.18,.05),P.chrome,0,.5,3.2);for(let h of[-1,1])A(e,at(.1,.1,.5),P.dark,h*.9,.6,3),li(e,h*.9,1.05,3,.3,.2),_i(e,h*.95,1,-2.78,.3,.2);tn(e,0,.85,-2.82,!0,"AD 77 EX");let s=new Vt;s.position.set(0,1.25,-.1),e.add(s),A(s,new At(1,1.1,.22,24),P.grey,0,.11,0),A(s,V(2.35,.26,3.3,.08),i.paint,0,.35,-.4),A(s,V(2,1,1,.12),P.dark,0,.98,-1.55),A(s,V(1.5,.75,1.5,.1),i.paint,-.2,.85,-.45);for(let h=0;h<5;h++)A(s,at(1.2,.03,.05),P.trim,-.2,1+h*0,-1+h*0-0,{noShadow:!0});let r=.7,a=.7;for(let h of[-.5,.5])for(let d of[-.55,.55])A(s,at(.06,1.35,.06),P.dark,r+h*.9,1.25,a+d);A(s,V(1.15,.09,1.35,.04),i.paint,r,1.95,a),A(s,at(1,1.1,.03),i.glass,r,1.4,a+.57,{noShadow:!0,rx:.1}),A(s,at(.03,1,.95),i.glass,r+.5,1.4,a,{noShadow:!0}),A(s,at(.03,1,.95),i.glass,r-.5,1.4,a,{noShadow:!0}),A(s,at(1,1,.03),i.glass,r,1.4,a-.57,{noShadow:!0}),Hn(s,r,.78,a-.15,P.seat,.5),Xi(s,r,.78,a-.15,!0,.95),A(s,new qe(.16,.02,6,16),P.trim,r,1.25,a+.3,{noShadow:!0,rx:-1}),A(s,V(.25,.1,.1,.03),P.amber,r,2.05,a-.4,{noShadow:!0}),A(s,new At(.05,.05,.9,8),P.chrome,-.8,1.55,-.25);let o=new Vt;o.position.set(-.55,.75,1.15),s.add(o),A(o,V(.42,.5,3.3,.08),i.paint,0,0,1.65),A(o,new At(.2,.2,.55,14).rotateZ(Math.PI/2),P.dark,0,0,0);let l=new Vt;l.position.set(0,0,3.3),o.add(l),A(l,new At(.17,.17,.5,14).rotateZ(Math.PI/2),P.dark,0,0,0),A(l,V(.3,.38,2.1,.07),i.paint,0,0,1.05);let c=new Vt;c.position.set(0,0,2.1),l.add(c),A(c,new At(.14,.14,.4,12).rotateZ(Math.PI/2),P.dark,0,0,0);let u=1.25;A(c,new At(.7,.7,u,20,1,!0,Math.PI*.5,Math.PI*1.1).rotateZ(Math.PI/2),P.grey,0,-.15,.35);for(let h of[-1,1])A(c,new os(.7,14,Math.PI*.5,Math.PI*1.1).rotateY(Math.PI/2),P.grey,h*u/2,-.15,.35);for(let h=0;h<6;h++)A(c,at(.12,.14,.22),P.chrome,-.52+h*.21,-.82,.74,{noShadow:!0});i.parts.exTT=s,i.parts.boomE=o,i.parts.stickE=l,i.parts.bucketE=c,i.anchor={roof:{y:2,z:.7,w:.9,len:1},front:{z:3.3,y:.7,w:n},rear:{z:-2.85,y:2,w:n-.3},hood:{y:1.4,z:.5}}},angkot(i,t){let e=i.body,n=t.W;A(e,Wi([[-2.1,.36],[2.1,.36],[2.1,.98],[1.75,1.12],[1.2,1.95],[1,2.2],[-2.08,2.2],[-2.1,2]],n,.16),i.paint),A(e,V(n-.12,.08,.1,.03),P.trim,0,2.18,1),A(e,at(n-.2,.62,.04),i.glass,0,1.62,1.55,{rx:.62});for(let r of[-1,1])A(e,at(.05,.55,.62),i.glass,r*(n/2+.004),1.7,1),A(e,at(.05,.5,1.05),i.glass,r*(n/2+.004),1.7,-1.3);A(e,at(.05,.5,.9),i.glass,-(n/2+.004),1.7,.1);for(let r of[-1,1]);A(e,at(n-.3,.45,.04),i.glass,0,1.75,-2.1,{noShadow:!0});for(let r of[-1,1])A(e,at(.016,.18,4),P.amber,r*(n/2+.004),1.18,0,{noShadow:!0}),A(e,at(.016,.05,4),P.white,r*(n/2+.005),.95,0,{noShadow:!0});for(let r of[-1,1])A(e,V(.4,.12,2.2,.04),P.seat,r*(n/2-.35),.98,-1,{noShadow:!0});for(let r of[-1,1])A(e,V(.1,.5,2.2,.04),P.seat,r*(n/2-.12),1.3,-1,{noShadow:!0});Hn(e,n*.2,1,1),Hn(e,-n*.2,1,1),Xi(e,-n*.2,1,1,!1),A(e,new qe(.15,.02,6,18),P.trim,-n*.2,1.4,1.42,{noShadow:!0,rx:-1}),A(e,at(.03,1.4,1),P.trim,n/2+.004,1.3,.1,{noShadow:!0});let s=new Vt;s.position.set(n/2+.032,0,.1),e.add(s),A(s,V(.04,1.4,1,.03),i.paint,0,1.3,0),A(s,at(.03,.45,.8),i.glass,.018,1.65,0,{noShadow:!0}),A(s,V(.04,.04,.2,.01),P.chrome,.03,1.2,.35,{noShadow:!0}),i.parts.sdoor=s;for(let r of[1.35,.6])Ks(e,n,r,.45,2.1);A(e,V(n+.03,.26,.26,.09),P.chrome,0,.5,2.08),A(e,V(n+.03,.26,.26,.09),P.chrome,0,.5,-2.08);for(let r of[-1,1])li(e,r*n*.34,.9,2.09,.3,.16),_i(e,r*(n/2-.12),1.15,-2.09,.16,.5);A(e,V(n*.5,.18,.06,.03),P.trim,0,.78,2.1,{noShadow:!0}),tn(e,0,.55,-2.2,!0,"AD 1234 KT"),tn(e,0,.5,2.22,!1,"AD 1234 KT"),ms(e,n,1.55,1.3,P.trim),ps(e,"ANGKOT 05",1.9,.42,n/2+.014,1.2,-1.15,{fg:"#ffffff"}),A(e,V(.7,.16,.22,.05),P.white,0,2.3,.7),i.anchor={roof:{y:2.2,z:-.3,w:n-.5,len:2.2},front:{z:2.1,y:.6,w:n-.2},rear:{z:-2.1,y:2,w:n-.3},hood:{y:1.1,z:1.7}}},pickup(i,t){let e=i.body,n=t.W;A(e,V(n,.62,1.9,.14),i.paint,0,.95,1.7),A(e,Wi([[-.95,.65],[1.1,.65],[1.1,1.2],[.75,1.3],[.4,1.95],[-.7,1.95],[-.95,1.8]],n-.02,.12),i.paint),A(e,Wi([[.4,1.25],[.2,1.88],[-.6,1.88],[-.85,1.25]],n-.08,.05,.03),i.glass),A(e,at(n-.2,.55,.04),i.glass,0,1.62,.92,{rx:.58}),Pp(e,{W:n-.1,y:1,sc:.8,fz:.4,dz:.8,dy:1.3,rz:-.35,hat:!1});for(let a of[.05,.78])Ks(e,n,a,.7,1.22);Ks(e,n,-.45,.7,1.22),$s(e,n,1.18,.55),$s(e,n,1.18,-.2);let s=1;A(e,V(n-.1,.1,2,.03),P.dark,0,s,-1.75);for(let a of[-1,1])A(e,V(.08,.5,2,.03),i.paint,a*(n/2-.05),s+.28,-1.75);A(e,V(n-.1,.5,.08,.03),i.paint,0,s+.28,-.8);for(let a=0;a<4;a++)A(e,at(n-.3,.012,.05),P.trim,0,s+.06,-2.5+a*.5,{noShadow:!0});let r=new Vt;r.position.set(0,s+.03,-2.76),e.add(r),A(r,V(n-.16,.5,.07,.03),i.paint,0,.27,-0),A(r,V(.3,.08,.04,.02),P.chrome,0,.42,-.05,{noShadow:!0}),i.parts.tgate=r,A(e,V(n+.03,.22,.24,.08),P.chrome,0,.62,2.72),A(e,V(n+.03,.22,.24,.08),P.chrome,0,.66,-2.78),A(e,V(n*.6,.38,.06,.03),P.trim,0,1,2.66);for(let a=-3;a<=3;a++)A(e,V(.04,.3,.04,.015),P.chrome,a*.12,1,2.69,{noShadow:!0});for(let a of[-1,1])li(e,a*(n/2-.3),1,2.66,.34,.2),_i(e,a*(n/2-.12),1.2,-2.79,.12,.3);tn(e,0,.62,2.84,!1,"AD 88 PK"),tn(e,0,.7,-2.91,!0,"AD 88 PK"),ms(e,n,1.4,.78,P.trim),i.anchor={roof:{y:1.99,z:0,w:n-.5,len:1.1},front:{z:2.7,y:.65,w:n-.1},rear:{z:-2.7,y:1.5,w:n-.3},hood:{y:1.3,z:1.9}}},icecream(i,t){let e=i.body,n=t.W;A(e,Wi([[-2.2,.42],[2.2,.42],[2.2,1.02],[1.7,1.15],[1.3,1.9],[1.15,2.5],[-2.18,2.5],[-2.2,2.3]],n,.18),i.paint),A(e,at(n-.2,.7,.04),i.glass,0,1.72,1.55,{rx:.5});for(let o of[-1,1])A(e,at(.05,.6,.75),i.glass,o*(n/2+.004),1.8,.95);Hn(e,n*.2,1.05,1),Hn(e,-n*.2,1.05,1),Xi(e,-n*.2,1.05,1,!1),A(e,new qe(.15,.02,6,18),P.trim,-n*.2,1.45,1.4,{noShadow:!0,rx:-1}),A(e,at(.03,.85,1.7),P.trim,n/2+.004,1.6,-.55,{noShadow:!0}),A(e,V(.4,.07,1.9,.03),P.chrome,n/2+.12,1.14,-.55);let s=new Vt;s.position.set(n/2+.03,2.05,-.55),e.add(s);let r=new kt({roughness:.8,map:(()=>{let o=document.createElement("canvas");o.width=64,o.height=64;let l=o.getContext("2d");for(let u=0;u<8;u++)l.fillStyle=u%2?"#ffffff":"#f27e9c",l.fillRect(u*8,0,8,64);let c=new In(o);return c.colorSpace=ke,c})()});A(s,V(.9,.04,1.85,.015),r,.45,0,0),A(s,V(.04,.12,1.85,.015),r,.9,-.05,0),i.parts.shutter=s;let a=new kt({color:"#e4b36c",roughness:.8});A(e,new At(.42,.04,.9,14),a,0,2.95,-1.3),A(e,new bn(.46,16,12),new kt({color:"#f9b9cc",roughness:.6}),0,3.5,-1.3),A(e,new bn(.38,16,12),new kt({color:"#fff3dc",roughness:.6}),0,4,-1.3),A(e,new bn(.09,10,8),new kt({color:"#d63a4c",roughness:.4}),0,4.4,-1.3),A(e,new At(.1,.1,.22,10),P.dark,.7,2.63,.6,{noShadow:!0}),ps(e,"ES KRIM",2,.55,n/2+.014,1.12,-1.2,{fg:"#e0527a"}),A(e,at(.016,.07,4.2),P.white,-(n/2+.004),.78,0,{noShadow:!0}),A(e,at(.016,.07,4.2),P.white,n/2+.004,.78,0,{noShadow:!0}),Ks(e,n,1.3,.5,2),A(e,V(n+.03,.26,.26,.09),P.chrome,0,.52,2.2),A(e,V(n+.03,.26,.26,.09),P.chrome,0,.54,-2.2);for(let o of[-1,1])li(e,o*n*.34,.92,2.21,.3,.16,!0),_i(e,o*(n/2-.12),1.2,-2.21,.16,.45);A(e,V(n*.5,.2,.06,.03),P.trim,0,.8,2.22,{noShadow:!0}),tn(e,0,.58,-2.3,!0,"AD 9 ESKRIM"),tn(e,0,.52,2.35,!1,"AD 9 ESKRIM"),ms(e,n,1.55,1.3,P.trim),i.anchor={roof:{y:2.5,z:.45,w:n-.6,len:.9},front:{z:2.25,y:.6,w:n-.2},rear:{z:-2.2,y:2.2,w:n-.3},hood:{y:1.1,z:1.8}}},racer(i,t){let e=i.body,n=t.W;A(e,Wi([[-2.3,.3],[2.3,.3],[2.3,.52],[1.7,.62],[.7,.88],[-.5,.95],[-1.5,.82],[-2.3,.8]],n,.14),i.paint),A(e,Wi([[-1,.9],[-.6,1.25],[.2,1.25],[.62,.9]],n-.7,.08,.04),i.glass),A(e,at(.42,.015,3.2),P.white,0,.9,.6,{noShadow:!0,rx:-.08});for(let r of[-1,1])A(e,at(.016,.1,1.5),P.white,r*(n/2+.004),.5,.3,{noShadow:!0}),A(e,V(.3,.03,.4,.01),P.trim,r*.45,.89,1,{noShadow:!0});ps(e,"7",.5,.45,n/2+.016,.68,-.5,{fg:"#ffffff",bg:"#e0527a"}),A(e,V(n+.2,.05,.5,.02),P.dark,0,.3,2.32),A(e,V(n+.05,.1,.1,.03),P.dark,0,.42,2.34),Hn(e,0,.5,-.15,P.seat,.5),Xi(e,0,.5,-.15,!0,.85),A(e,new qe(.13,.02,6,16),P.trim,0,.88,.3,{noShadow:!0,rx:-1.1});for(let r of[-1,1])li(e,r*n*.33,.58,2.2,.32,.1),_i(e,r*n*.34,.66,-2.3,.34,.1),A(e,new At(.06,.06,.2,10).rotateX(Math.PI/2),P.chrome,r*.3,.42,-2.36);for(let r of[-1,1])A(e,at(.06,.45,.2),P.dark,r*.55,1,-2),A(e,V(.04,.36,.75,.02),i.paint,r*(n/2-.02),1.16,-2.1);A(e,V(n-.1,.05,.5,.02),i.paint,0,1.2,-2,{rx:-.1});let s=new Vt;s.position.set(0,1.28,-2.2),e.add(s),A(s,V(n-.14,.04,.3,.015),i.paint,0,0,.14),i.parts.flap=s,tn(e,0,.45,-2.31,!0,"AD 7 RACE"),i.anchor={roof:{y:1.27,z:-.2,w:.7,len:.8},front:{z:2.3,y:.4,w:n-.2},rear:{z:-2.2,y:1.3,w:n-.4},hood:{y:.8,z:1.6}}},van(i,t){let e=i.body,n=t.W;A(e,Wi([[-2.8,.34],[2.8,.34],[2.8,.98],[2.35,1.16],[1.45,2.1],[1.1,2.4],[-2.78,2.4],[-2.8,2.2]],n,.18),i.paint),A(e,at(n-.2,.7,.04),i.glass,0,1.68,1.8,{rx:.64});for(let s of[-1,1])A(e,at(.05,.6,.85),i.glass,s*(n/2+.004),1.8,1.2),A(e,at(.05,.18,.4),i.glass,s*(n/2+.004),1.95,-2.55,{noShadow:!0}),A(e,at(.03,.04,.95),P.trim,s*(n/2+.006),2.13,1.2);Hn(e,n*.2,1.1,1.1),Hn(e,-n*.2,1.1,1.1),Xi(e,-n*.2,1.1,1.1,!1),A(e,new qe(.15,.02,6,18),P.trim,-n*.2,1.52,1.55,{noShadow:!0,rx:-1});for(let s of[-1,1])A(e,at(.016,.2,4),P.red,s*(n/2+.004),1.2,-.8,{noShadow:!0}),A(e,at(.016,.05,4),Ip,s*(n/2+.005),1.02,-.8,{noShadow:!0});for(let s of[1.85,.62,-.9])Ks(e,n,s,.45,2.3);$s(e,n,1.4,.3),$s(e,n,1.4,1.5),ps(e,"AMBULANS",2.1,.5,n/2+.014,1.85,-1.1,{fg:"#d96b66",cross:!0}),A(e,V(n+.03,.26,.26,.09),i.paint,0,.48,2.78),A(e,V(n+.03,.26,.26,.09),i.paint,0,.5,-2.78),A(e,V(n*.6,.1,.06,.03),P.trim,0,.42,2.92,{noShadow:!0}),A(e,V(n*.5,.2,.06,.03),P.trim,0,.82,2.81,{noShadow:!0}),A(e,at(n*.5,.03,.04),P.chrome,0,.82,2.84,{noShadow:!0});for(let s of[-1,1])li(e,s*n*.37,.9,2.79,.34,.17),_i(e,s*(n/2-.1),1.2,-2.79,.16,.7);A(e,at(n-.36,1.46,.02),P.trim,0,1.46,-2.806,{noShadow:!0}),A(e,V(n-.5,.06,.5,.02),P.grey,0,.8,-2.55,{noShadow:!0}),A(e,V(.55,.12,1.5,.04),P.seat,0,.92,-2,{noShadow:!0}),i.parts.rdoors=[];for(let s of[-1,1]){let r=new Vt;r.position.set(s*(n/2-.2),1.46,-2.84),e.add(r);let a=n/2-.22;A(r,V(a,1.44,.05,.02),i.paint,-s*a/2,0,0),A(r,at(a*.55,.34,.012),i.glass,-s*a/2,.36,-.03,{noShadow:!0}),A(r,at(.03,.22,.03),P.chrome,-s*(a-.08),-.1,-.04,{noShadow:!0}),r.userData.s=s,i.parts.rdoors.push(r)}tn(e,0,.55,-2.93,!0,"AD 118 CUN"),tn(e,0,.5,2.935,!1,"AD 118 CUN"),ms(e,n,1.55,1.7,P.trim),i.anchor={roof:{y:2.4,z:-.4,w:n-.4,len:2.2},front:{z:2.85,y:.6,w:n-.2},rear:{z:-2.8,y:2.4,w:n-.3},hood:{y:1.1,z:2.3}}}},wn=[{id:"mobil",name:"Mobil",icon:"\u{1F697}",build:"sedan",o:{L:4.4,W:1.8},R:.34,axles:[{z:1.35,steer:1},{z:-1.35}],paint:"#ee8b86",top:32,accel:15,defaults:{}},{id:"polisi",name:"Mobil Polisi",icon:"\u{1F693}",build:"sedan",o:{L:4.8,W:1.9,cop:!0},R:.35,axles:[{z:1.48,steer:1},{z:-1.48}],paint:"#f6f3ec",top:36,accel:17,defaults:{siren:"polisi"}},{id:"jeep",name:"Jip Offroad",icon:"\u{1F699}",build:"jeep",o:{W:1.85},R:.4,axles:[{z:1.2,steer:1},{z:-1.2}],paint:"#9fcb7c",top:27,accel:14,defaults:{wheel:"offroad",rack:!0,lamps:!0,bull:!0}},{id:"bus",name:"Bus",icon:"\u{1F68C}",build:"bus",o:{L:10.5,W:2.5},R:.52,axles:[{z:2.5,steer:1},{z:-3.1}],paint:"#f4cf7b",top:22,accel:8,defaults:{},feats:[{id:"door",icon:"\u{1F6AA}",name:"Buka / tutup pintu"}]},{id:"truk",name:"Truk",icon:"\u{1F69A}",build:"truck",arch:!1,o:{L:8.6,W:2.5},R:.52,axles:[{z:2.9,steer:1},{z:-1.3},{z:-2.65}],paint:"#86b6ec",top:21,accel:8.5,defaults:{},feats:[{id:"dump",icon:"\u23EB",name:"Bak naik / bongkar muatan"}]},{id:"pemadam",name:"Pemadam",icon:"\u{1F692}",build:"truck",arch:!1,aim:!0,o:{L:9,W:2.5,fire:!0},R:.52,axles:[{z:3,steer:1},{z:-1.9},{z:-3.2}],paint:"#ec7f78",top:23,accel:9,defaults:{siren:"pemadam"},feats:[{id:"ladder",icon:"\u{1FA9C}",name:"Tangga naik / turun"},{id:"ext",icon:"\u2194\uFE0F",name:"Tangga panjang / pendek"},{id:"spray",icon:"\u{1F4A6}",name:"Semprot air"}]},{id:"ambulans",name:"Ambulans",icon:"\u{1F691}",build:"van",o:{W:2},R:.4,axles:[{z:1.85,steer:1},{z:-1.75}],paint:"#f6f3ec",top:30,accel:13,defaults:{siren:"ambulans"},feats:[{id:"door",icon:"\u{1F6AA}",name:"Buka / tutup pintu belakang"}]},{id:"traktor",name:"Traktor",icon:"\u{1F69C}",build:"tractor",arch:!1,o:{W:1.7,L:4.4},R:.95,axles:[{z:1.55,steer:1,k:.55},{z:-.6}],paint:"#8fcf9e",top:17,accel:11,defaults:{},feats:[{id:"arm",icon:"\u2B06\uFE0F",name:"Lengan bucket naik / turun"},{id:"curl",icon:"\u{1FAA3}",name:"Bucket menuang / menggaruk"}]},{id:"ekskavator",name:"Ekskavator",icon:"\u{1F3D7}\uFE0F",build:"excavator",arch:!1,aim:!0,o:{W:2.5,L:6},R:.7,axles:[{z:2,steer:1},{z:-2}],paint:"#f6d46a",top:14,accel:8,defaults:{},feats:[{id:"xboom",icon:"\u{1F4AA}",name:"Boom naik / turun"},{id:"xstick",icon:"\u{1F9BE}",name:"Lengan tekuk / lurus"},{id:"xbucket",icon:"\u26CF\uFE0F",name:"Bucket menggali / menuang"}]},{id:"molen",name:"Truk Molen",icon:"\u{1F69B}",build:"truck",arch:!1,o:{L:8.6,W:2.5,kind:"mixer"},R:.52,axles:[{z:2.9,steer:1},{z:-1.3},{z:-2.65}],paint:"#f0b97a",top:20,accel:8,defaults:{},feats:[{id:"drum",icon:"\u{1F300}",name:"Drum berputar / berhenti"},{id:"chute",icon:"\u{1F9F1}",name:"Corong tuang beton"}]},{id:"derek",name:"Mobil Derek",icon:"\u{1F6FB}",build:"truck",arch:!1,o:{L:8.2,W:2.5,kind:"tow"},R:.52,axles:[{z:2.9,steer:1},{z:-1.7}],paint:"#f6f3ec",top:24,accel:10,defaults:{siren:"kuning"},feats:[{id:"tboom",icon:"\u{1F3D7}\uFE0F",name:"Boom naik / turun"},{id:"hook",icon:"\u{1FA9D}",name:"Kait turun / naik"}]},{id:"angkot",name:"Angkot",icon:"\u{1F690}",build:"angkot",o:{W:1.8,L:4.2},R:.36,axles:[{z:1.3,steer:1},{z:-1.3}],paint:"#79c28a",top:29,accel:13,defaults:{},feats:[{id:"door",icon:"\u{1F6AA}",name:"Buka / tutup pintu geser"}]},{id:"bustingkat",name:"Bus Tingkat",icon:"\u{1F68D}",build:"bus",o:{L:10.5,W:2.5,deck:!0},R:.52,axles:[{z:2.5,steer:1},{z:-3.1}],paint:"#ee8b86",top:20,accel:7.5,defaults:{},feats:[{id:"door",icon:"\u{1F6AA}",name:"Buka / tutup pintu"}]},{id:"pickup",name:"Pickup",icon:"\u{1F6FB}",build:"pickup",o:{W:1.95,L:5.5},R:.42,axles:[{z:1.7,steer:1},{z:-1.6}],paint:"#86b6ec",top:31,accel:14,defaults:{wheel:"offroad",bull:!0},feats:[{id:"door",icon:"\u{1F6FB}",name:"Buka / tutup bak belakang"}]},{id:"sampah",name:"Truk Sampah",icon:"\u{1F5D1}\uFE0F",build:"truck",arch:!1,o:{L:8.6,W:2.5,kind:"garbage"},R:.52,axles:[{z:2.9,steer:1},{z:-1.6}],paint:"#9ad0a6",top:21,accel:9,defaults:{},feats:[{id:"lift",icon:"\u267B\uFE0F",name:"Angkat tong sampah / turunkan"}]},{id:"eskrim",name:"Mobil Es Krim",icon:"\u{1F366}",build:"icecream",o:{W:2,L:4.4},R:.38,axles:[{z:1.55,steer:1},{z:-1.5}],paint:"#f9c6d4",top:24,accel:11,defaults:{},feats:[{id:"door",icon:"\u{1F366}",name:"Buka / tutup jendela jualan"},{id:"music",icon:"\u{1F3B5}",name:"Musik es krim"}]},{id:"balap",name:"Mobil Balap",icon:"\u{1F3CE}\uFE0F",build:"racer",o:{W:2,L:4.6},R:.34,axles:[{z:1.5,steer:1},{z:-1.45}],paint:"#ee8b86",top:46,accel:22,defaults:{wheel:"sport",spoiler:!1},feats:[{id:"drs",icon:"\u26A1",name:"Sayap DRS terbuka / tertutup"}]}],H1={none:{name:"Tanpa",icon:"\u{1F6AB}"},polisi:{name:"Polisi",icon:"\u{1F6A8}",a:"#ff1f1f",b:"#1f5bff"},kuning:{name:"Kuning",icon:"\u{1F7E1}",a:"#ffb000",b:"#ffb000"},ambulans:{name:"Ambulans",icon:"\u{1F691}",a:"#ff2a2a",b:"#ffffff"},pemadam:{name:"Pemadam",icon:"\u{1F692}",a:"#ff2a2a",b:"#ff2a2a"}},G1={terang:{name:"Terang",color:"#9dbdd3",op:.42},gelap:{name:"Gelap",color:"#1a2630",op:.86},biru:{name:"Biru",color:"#5b86bf",op:.62}},kc=class{constructor(){this.group=new Vt,this.body=new Vt,this.group.add(this.body),this.paint=new Gs({color:"#ee8b86",metalness:.12,roughness:.4,clearcoat:.7,clearcoatRoughness:.15}),this.cargo=new kt({color:"#e3e8ef",roughness:.6,metalness:.05}),this.glass=new Gs({color:"#8fb0c8",metalness:.15,roughness:.05,transparent:!0,opacity:.45,depthWrite:!1}),this.opt={paint:"#ee8b86",wheel:"std",rim:"chrome",siren:"none",rack:!1,bull:!1,spoiler:!1,lamps:!1,flag:!1,tint:"terang"},this.def=wn[0],this.wheels=[],this.lampMats=[],this.sirenA=null,this.sirenB=null,this.sirenLight=null,this.flagMesh=null,this.night=!1,this.braking=!1,this.parts={},this._resetState(),this.dumping=!1,this.rebuild()}setType(t){let e=wn.find(s=>s.id===t)||wn[0];this.def=e;let n={paint:e.paint,wheel:"std",rim:this.opt.rim,siren:"none",rack:!1,bull:!1,spoiler:!1,lamps:!1,flag:this.opt.flag,tint:this.opt.tint};this.opt=Object.assign(n,e.defaults),this._resetState(),this.rebuild()}set(t,e){this.opt[t]=e,this.rebuild()}clear(){for(let t of[this.body,...this.wheels.map(e=>e.pivot)])t.traverse(e=>{e.geometry&&!e.geometry.userData.shared&&e.geometry.dispose()});for(;this.body.children.length;)this.body.remove(this.body.children[0]);for(let t of this.wheels)this.group.remove(t.pivot);this.wheels=[];for(let t of this.fenders||[])this.group.remove(t),t.geometry.dispose();this.fenders=[];for(let t of this.discs||[])this.group.remove(t);this.discs=[]}get wheelR(){return this._r||this.def.R*Bc[this.opt.wheel].scale}get lift(){return this._lift||0}get axleZ(){return this._zs||this.def.axles.map(t=>t.z)}_layout(){let t=this.def,e=this.anchor,n=Bc[this.opt.wheel].scale,s=t.R*n,r;for(let a=0;a<40;a++){r=t.axles.map(u=>u.z);let o=u=>s*(t.axles[u].k||1);for(let u=1;u<r.length;u++){let h=1.15*(o(u-1)+o(u))+.12;r[u-1]-r[u]<h&&(r[u]=r[u-1]-h)}let l=r[0]+1.13*o(0)<=(e.wellFront!==void 0?e.wellFront:e.front.z+.3),c=r[r.length-1]-1.13*o(r.length-1)>=e.rear.z-.3;if(l&&c||s<=t.R*1.001)break;s=Math.max(t.R,s*.95)}this._r=s,this._zs=r,this._lift=2*(s-t.R)}_resetState(){let t={arm:.5,curl:.5,xboom:.35,xstick:.55,xbucket:.5,tboom:.12,hook:0,lift:0,drs:0};this.st=Object.assign({ladder:0,ext:0,spray:!1,dump:0,door:0,yaw:0,drum:1,chute:0,music:!1},t),this.cur=Object.assign({ladder:0,ext:0,dump:0,door:0,yaw:0,dumped:0,chute:0},t),this._dt=0,this._pose=Object.keys(t)}featOn(t){let e=this.def.feats&&this.def.feats[t];if(!e)return!1;let n=this.st;return this._pose.includes(e.id)?n[e.id]>.7:e.id==="music"?!!n.music:e.id==="ladder"?!!n.ladder:e.id==="ext"?!!n.ext:e.id==="spray"?n.spray:e.id==="dump"?!!n.dump:e.id==="drum"?!!n.drum:e.id==="chute"?!!n.chute:!!n.door}toggle(t){let e=this.def.feats&&this.def.feats[t];if(!e)return null;let n=this.st;if(this._pose.includes(e.id))return n[e.id]=n[e.id]>.7?0:1,e.name.split(" / ")[n[e.id]>.5?0:1];switch(e.id){case"music":return n.music=!n.music,n.music?"Musik es krim \u{1F3B5}":"Musik berhenti";case"drum":return n.drum=n.drum?0:1,n.drum?"Drum berputar":"Drum berhenti";case"chute":return n.chute=n.chute?0:1,n.chute?"Corong turun, beton keluar":"Corong naik";case"ladder":return n.ladder=n.ladder?0:1,n.ladder||(n.ext=0,n.yaw=0),n.ladder?"Tangga naik":"Tangga turun";case"ext":return n.ladder?(n.ext=n.ext?0:1,n.ext?"Tangga memanjang":"Tangga memendek"):(n.ladder=1,n.ext=1,"Tangga naik lalu memanjang");case"spray":return n.spray=!n.spray,n.spray?"Air menyembur \u{1F4A6}":"Air berhenti";case"dump":return n.dump=n.dump?0:1,n.dump?"Bak naik, muatan dibongkar":"Bak turun";default:return n.door=n.door?0:1,n.door?"Pintu terbuka":"Pintu tertutup"}}aim(t,e){(this.st.ladder||this.parts.exTT)&&(this.st.yaw=Math.max(-1.25,Math.min(1.25,this.st.yaw+t*e*.8)))}sprayAim(t,e){let n=this.parts;if(!this.st.spray||!(n.tipMuz||n.bMuz))return!1;let s=this.cur.ladder>.5&&n.tipMuz?n.tipMuz:n.bMuz;return this.group.updateMatrixWorld(!0),s.getWorldPosition(t),e.set(0,0,1).transformDirection(s.matrixWorld),!0}_anim(t){let e=this.parts,n=this.st,s=this.cur,r=(l,c,u)=>{let h=c-s[l];s[l]+=Math.max(-u*t,Math.min(u*t,h))},a=l=>l*l*(3-2*l),o=l=>Math.max(0,Math.min(1,l));if(this.dumping=!1,e.lad){r("ext",n.ext&&s.ladder>.97?1:0,.3),r("yaw",s.ladder>.6?n.yaw:0,1),r("ladder",n.ladder||s.ext>.02||Math.abs(s.yaw)>.03?1:0,.45),e.lad.rotation.x=-a(s.ladder)*.95,e.tt.rotation.y=s.yaw;let l=a(s.ext);e.s2.position.z=l*3.7,e.s3.position.z=l*7.2}if(e.bed){r("dump",n.dump?1:0,.28),s.dump>.95?this._dt=1:s.dump<.05&&(this._dt=0);let l=s.dumped;r("dumped",this._dt,.55),this.dumping=this._dt===1&&s.dump>.9&&s.dumped<.97;let c=a(s.dump)*.85;e.bed.rotation.x=-c,e.gate.rotation.x=a(o((s.dump-.2)/.3))*1.2;let u=e.load.userData.base,h=s.dumped;e.load.scale.set(u.x,u.y*(1-.85*h),u.z*(1-.35*h)),e.load.position.z=2.5-h*1.3;let d=e.hinge,f=e.hydA,m=e.hydB,_=d.y+f.z*Math.sin(c),p=d.z+f.z*Math.cos(c),g=0,x=_-m.y,v=p-m.z,M=Math.hypot(x,v);e.hyd.position.copy(m),e.hyd.quaternion.setFromUnitVectors(new F(0,0,1),new F(g,x/M,v/M));let T=Math.min(.95,M-.1),E=Math.min(M-.05,Math.max(.4,M-.6));e.hOut.scale.z=T,e.hOut.position.z=T/2,e.hIn.scale.z=E,e.hIn.position.z=M-E/2}for(let l of this._pose)r(l,n[l],l==="hook"?.6:.55);if(e.arms&&(e.arms.rotation.x=.3-1.05*a(s.arm),e.bk.rotation.x=-e.arms.rotation.x+(-.35+1.3*a(s.curl))),e.exTT&&(r("yaw",n.yaw,1.3),e.exTT.rotation.y=s.yaw,e.boomE.rotation.x=-(.15+.85*a(s.xboom)),e.stickE.rotation.x=.2+1.9*a(s.xstick),e.bucketE.rotation.x=-1.5+2.1*a(s.xbucket)),e.spin&&(r("chute",n.chute?1:0,.8),e.spin.rotation.z+=t*(n.drum?n.chute?2.4:1.5:0),e.chute.rotation.x=1.35-1.65*a(s.chute)),e.boom){e.boom.rotation.x=.08+.9*a(s.tboom),e.cab.rotation.x=-e.boom.rotation.x;let l=e.boom.position.y+3.62*Math.sin(e.boom.rotation.x),c=.35+(Math.max(.45,Math.min(2.7,l-.4))-.35)*a(s.hook);e.cable.scale.y=c,e.cable.position.y=-c/2,e.hook.position.y=-c-.1}if(e.tgate&&(r("door",n.door?1:0,1.2),e.tgate.rotation.x=-a(s.door)*1.55),e.shutter&&(r("door",n.door?1:0,1.1),e.shutter.rotation.z=-Math.PI/2+a(s.door)*1.85),e.flap&&(e.flap.rotation.x=-a(s.drs)*.65),e.glift&&(e.glift.rotation.x=-.5+2.75*a(s.lift),e.gbin.rotation.x=2.3*a(o((s.lift-.55)/.4)),e.hlid.rotation.x=-1.25*a(o((s.lift-.45)/.3))),e.sdoor&&(r("door",n.door?1:0,1),e.sdoor.position.z=.1-a(s.door)*1.05),e.doors){r("door",n.door?1:0,1.1);for(let l of e.doors)l.rotation.y=-l.userData.s*a(s.door)*1.75}if(e.rdoors){r("door",n.door?1:0,.9);for(let l of e.rdoors)l.rotation.y=-l.userData.s*a(s.door)*1.9}}pourPoint(t){return!this.parts.chuteTip||!this.st.chute||this.cur.chute<.95?!1:(this.group.updateMatrixWorld(!0),this.parts.chuteTip.getWorldPosition(t),!0)}dumpPoint(t){return this.dumping?(t.set(0,1.5,-4.5),this.body.localToWorld(t),!0):!1}rebuild(){this.clear();let t=this.def,e=this.opt;this.paint.color.set(e.paint),this.cargo.color.set(e.paint).lerp(new Ft("#ffffff"),.7);let n=G1[e.tint];this.glass.color.set(n.color),this.glass.opacity=n.op,this.parts={},z1[t.build](this,t.o);let s=this.anchor;this._layout(),this.body.position.y=this.lift;let r=s.roof.y,a=r,o=s.roof.w;if(e.rack){let u=Math.max(1.2,s.roof.len*1.3),h=o*.92;for(let d of[-1,1])A(this.body,at(.05,.05,u),P.dark,d*h/2,r+.12,s.roof.z);for(let d=0;d<=4;d++)A(this.body,at(h,.05,.05),P.dark,0,r+.12,s.roof.z-u/2+u*d/4);for(let d of[-1,1])for(let f of[-1,1])A(this.body,at(.05,.12,.05),P.dark,d*h/2,r+.06,s.roof.z+f*u/2);A(this.body,V(h*.55,.28,u*.4,.05),P.dark,0,r+.28,s.roof.z-u*.2),a=r+.14}if(e.siren!=="none"){let u=H1[e.siren],h=Math.min(o,1.2);A(this.body,V(h,.07,.3,.03),P.dark,0,a+.04,s.roof.z+.1);let d=new kt({color:u.a,emissive:u.a,emissiveIntensity:.2,roughness:.2,transparent:!0,opacity:.95}),f=new kt({color:u.b,emissive:u.b,emissiveIntensity:.2,roughness:.2,transparent:!0,opacity:.95});A(this.body,V(h*.47,.13,.26,.05),d,-h*.25,a+.12,s.roof.z+.1,{noShadow:!0}),A(this.body,V(h*.47,.13,.26,.05),f,h*.25,a+.12,s.roof.z+.1,{noShadow:!0}),this.sirenA=d,this.sirenB=f,this.sirenCol=[new Ft(u.a),new Ft(u.b)],this.sirenPos=[-h*.25,h*.25],a+=.19}else this.sirenA=this.sirenB=null;if(e.lamps){let u=o*.9,h=s.roof.z+s.roof.len*.5;A(this.body,V(u,.1,.12,.03),P.dark,0,(e.rack?r+.18:r)+.07,h);for(let d=0;d<5;d++)A(this.body,new At(.06,.06,.05,10).rotateX(Math.PI/2),P.head,-u/2*.8+d*u*.8/4,(e.rack?r+.18:r)+.07,h+.08,{noShadow:!0})}if(e.bull){let u=s.front,h=u.w*.86,d=u.z+.14;for(let f of[-1,1])A(this.body,new At(.04,.04,.62,8),P.chrome,f*h/2,u.y+.15,d);A(this.body,new At(.04,.04,h,8).rotateZ(Math.PI/2),P.chrome,0,u.y+.46,d),A(this.body,new At(.04,.04,h,8).rotateZ(Math.PI/2),P.chrome,0,u.y-.14,d),A(this.body,new At(.035,.035,.6,8),P.chrome,0,u.y+.15,d);for(let f of[-1,1])A(this.body,at(.05,.05,.16),P.chrome,f*h/2,u.y+.46,d-.08)}if(e.spoiler){let u=s.rear,h=u.w*.95;for(let d of[-1,1])A(this.body,at(.06,.2,.08),P.dark,d*h*.36,u.y+.1,u.z);A(this.body,V(h,.05,.34,.02),this.paint,0,u.y+.22,u.z-.02,{rx:-.1});for(let d of[-1,1])A(this.body,at(.03,.14,.38),this.paint,d*h/2,u.y+.22,u.z-.02)}if(this.flagMesh=null,e.flag){let u=s.roof.w*.46,h=s.roof.z-s.roof.len*.4,d=a;A(this.body,new At(.012,.012,.95,6),P.chrome,u,d+.47,h,{noShadow:!0});let f=new kn(.42,.28).translate(.21,0,0),m=document.createElement("canvas");m.width=60,m.height=40;let _=m.getContext("2d");_.fillStyle="#e8112d",_.fillRect(0,0,60,20),_.fillStyle="#fff",_.fillRect(0,20,60,20);let p=new In(m);p.colorSpace=ke;let g=new Gt(f,new Zn({map:p,side:Tn,toneMapped:!1}));g.position.set(u,d+.82,h),this.body.add(g),this.flagMesh=g}let l=this.wheelR,c=Bc[e.wheel];for(let u=0;u<t.axles.length;u++)for(let h of[-1,1]){let d={z:this._zs[u],steer:t.axles[u].steer},f=l*(t.axles[u].k||1),m=c.tireW*Math.min(1.6,.8+f*.5),_=t.o.W/2+.03-m/2,p=new Vt;p.position.set(h*_,f,d.z);let g=Dp(f,e.wheel,e.rim);h<0&&(g.rotation.y=Math.PI*0),p.add(g),this.group.add(p),this.wheels.push({pivot:p,spin:g,steer:!!d.steer,r:f});let x=m+.1,v=new Gt(new At(f*1.13,f*1.13,x,24,1,!0,0,Math.PI).rotateZ(Math.PI/2),this.paint.clone?this.paint:this.paint);if(v.material=this.paint,v.material.side=Tn,v.position.set(h*_,f,d.z),v.castShadow=!0,this.group.add(v),this.fenders=this.fenders||[],this.fenders.push(v),t.arch!==!1){let M=new Gt(new os(f*1.2,22,0,Math.PI),P.trim);M.rotation.y=h*Math.PI/2,M.position.set(h*(t.o.W/2+.006),f,d.z),this.group.add(M),this.discs.push(M)}}this.lampsReady=!0,this.applyNight(),this._anim(0)}applyNight(){P.head.emissiveIntensity=this.night?3.2:.35,P.tail.emissiveIntensity=this.braking?3.2:this.night?1.2:.35}update(t,e,n,s,r,a,o){this._anim(t),(a!==this.night||o!==this.braking)&&(this.night=a,this.braking=o,this.applyNight());for(let l of this.wheels)l.spin.rotation.x+=e/l.r*t,l.steer&&(l.pivot.rotation.y=n*.5);if(this.sirenA){let l=r?Math.sin(s*14)>0:null;this.sirenA.emissiveIntensity=l===null?.2:l?4:.15,this.sirenB.emissiveIntensity=l===null?.2:l?.15:4}this.flagMesh&&(this.flagMesh.rotation.y=Math.sin(s*9)*.35-.2-Math.min(.8,Math.abs(e)*.03))}sirenPhase(t){return Math.sin(t*14)>0?0:1}};function Np(i=4.2){let t=new Vt,e=new Vt;t.add(e);let n=i+1.1;e.position.y=n;let s=new kt({color:"#f4f7fb",roughness:.45,metalness:.35}),r=new kt({color:"#4a5568",roughness:.5,metalness:.4}),a=[],o=[],l=["#ff5d73","#ffb347","#ffe066","#6ee7a8","#5ec8ff","#a78bfa","#ff8fd0"];for(let x of[-.45,.45]){let v=new Gt(new qe(i,.09,8,72),s);v.position.z=x,v.castShadow=!0,e.add(v);let M=new Gt(new qe(i*.55,.06,8,48),s);M.position.z=x,e.add(M)}let c=16,u=new At(.045,.045,i,6);for(let x=0;x<c;x++){let v=x/c*Math.PI*2;for(let T of[-.45,.45]){let E=new Gt(u,s);E.position.set(Math.cos(v)*i/2,Math.sin(v)*i/2,T),E.rotation.z=v-Math.PI/2,e.add(E)}let M=new Gt(new At(.03,.03,.9,5).rotateX(Math.PI/2),s);M.position.set(Math.cos(v)*i,Math.sin(v)*i,0),e.add(M)}let h=new bn(.1,8,6);for(let x=0;x<48;x++){let v=x/48*Math.PI*2,M=new kt({color:"#222",emissive:new Ft(l[x%l.length]),emissiveIntensity:1.6});a.push(M);for(let T of[-.6,.6]){let E=new Gt(h,M);E.position.set(Math.cos(v)*(i+.14),Math.sin(v)*(i+.14),T),e.add(E)}}let d=[];for(let x=0;x<c;x++){let v=x/c*Math.PI*2,M=new Vt;M.position.set(Math.cos(v)*i,Math.sin(v)*i,0),e.add(M);let T=new kt({color:l[x%l.length],roughness:.4,metalness:.1});o.push(T);let E=new Gt(new At(.02,.02,.5,4),r);E.position.y=-.2,M.add(E);let y=new Gt(new gn(.78,.5,.8),T);y.position.y=-.62,y.castShadow=!0,M.add(y);let S=new Gt(new At(.3,.46,.18,10),s);S.position.y=-.3,M.add(S);let I=new Gt(new gn(.62,.26,.84),new kt({color:"#bfe6ff",roughness:.1,transparent:!0,opacity:.7}));I.position.y=-.58,M.add(I),d.push(M)}let f=new Gt(new At(.4,.4,1.3,16).rotateX(Math.PI/2),r);e.add(f);for(let x of[-1,1])for(let v of[-.75,.75]){let M=Math.hypot(n,2.6),T=new Gt(new At(.12,.16,M,8),s);T.position.set(x*1.3,n/2,v),T.rotation.z=-x*Math.atan2(2.6,n),T.castShadow=!0,t.add(T)}let m=new Gt(new At(i*.95,i*1.05,.35,32),new kt({color:"#d9d2c5",roughness:.8}));m.position.y=.17,m.receiveShadow=!0,t.add(m);let _=new Gt(new qe(i*.95,.07,8,48).rotateX(Math.PI/2),new kt({color:"#222",emissive:new Ft("#ffe066"),emissiveIntensity:2}));_.position.y=.36,t.add(_);let p=.25,g=0;return t.userData.update=(x,v,M)=>{p+=((M?1.2:.22)-p)*Math.min(1,2*x),e.rotation.z-=p*x;for(let E of d)E.rotation.z=-e.rotation.z;g+=x*(M?7:2.4),a.forEach((E,y)=>{E.emissiveIntensity=.5+1.8*(.5+.5*Math.sin(g+y*.55))}),_.material.emissiveIntensity=1.3+Math.sin(v*3)*.8},t.userData.height=n+i+.6,t}var It=null,Dn=null,Fu=null,qi=null,Ou=null,js=null,Zr=null,zc=null,Bu=!1,Up=.7;function V1(){let i=It.sampleRate*2,t=It.createBuffer(1,i,It.sampleRate),e=t.getChannelData(0);for(let n=0;n<i;n++)e[n]=Math.random()*2-1;return t}var ve={get ready(){return!!It},init(){if(It){It.state==="suspended"&&It.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;It=new i,Dn=It.createGain(),Dn.gain.value=Bu?0:Up*.6,Dn.connect(It.destination),zc=V1();let t=It.createOscillator(),e=It.createOscillator(),n=It.createOscillator();t.type="sawtooth",e.type="square",n.type="triangle";let s=It.createBiquadFilter();s.type="lowpass",s.frequency.value=500,s.Q.value=2;let r=It.createGain();r.gain.value=0;let a=It.createGain(),o=It.createGain(),l=It.createGain();a.gain.value=.5,o.gain.value=.3,l.gain.value=.35;let c=It.createWaveShaper(),u=new Float32Array(256);for(let Z=0;Z<256;Z++){let W=Z/128-1;u[Z]=Math.tanh(W*3.2)}c.curve=u;let h=It.createBiquadFilter();h.type="lowpass",h.frequency.value=900,h.Q.value=.7;let d=It.createGain();d.gain.value=.7;let f=It.createOscillator();f.type="sine",f.frequency.value=8;let m=It.createGain();m.gain.value=.3,f.connect(m),m.connect(d.gain),t.connect(a),e.connect(o),n.connect(l),a.connect(s),o.connect(s),l.connect(s),s.connect(c),c.connect(h),h.connect(d),d.connect(r),r.connect(Dn),t.start(),e.start(),n.start(),f.start(),qi={o1:t,o2:e,o3:n,lp:s,lp2:h,g:r,lfo:f,lg2:m};let _=It.createBufferSource();_.buffer=zc,_.loop=!0;let p=It.createBiquadFilter();p.type="bandpass",p.frequency.value=700,p.Q.value=.6;let g=It.createGain();g.gain.value=0,_.connect(p),p.connect(g),g.connect(Dn),_.start(),Ou={bp:p,g};let x=It.createBufferSource();x.buffer=zc,x.loop=!0;let v=It.createBiquadFilter();v.type="bandpass",v.frequency.value=2200,v.Q.value=.5;let M=It.createGain();M.gain.value=0,x.connect(v),v.connect(M),M.connect(Dn),x.start(),Fu={g:M};let T=It.createOscillator();T.type="triangle",T.frequency.value=900;let E=It.createOscillator();E.type="sine",E.frequency.value=1;let y=It.createGain();y.gain.value=300,E.connect(y),y.connect(T.frequency);let S=It.createGain();S.gain.value=0;let I=It.createBiquadFilter();I.type="lowpass",I.frequency.value=3200,T.connect(I),I.connect(S),S.connect(Dn),T.start(),E.start(),js={so:T,lfo:E,lg:y,g:S};let C=It.createOscillator(),N=It.createOscillator(),k=It.createOscillator();C.type=N.type="square",k.type="sawtooth";let X=It.createBiquadFilter();X.type="lowpass",X.frequency.value=1800,X.Q.value=1.2;let D=It.createGain();D.gain.value=0;let q=It.createGain();q.gain.value=.5,C.connect(X),N.connect(X),k.connect(q),q.connect(X),X.connect(D),D.connect(Dn),C.start(),N.start(),k.start(),Zr={h1:C,h2:N,h3:k,hf:X,g:D}},setMuted(i){Bu=i,Dn&&Dn.gain.setTargetAtTime(i?0:Up*.6,It.currentTime,.05)},get muted(){return Bu},engine(i,t,e,n){if(!It)return;let s=It.currentTime,r=5,a=Math.min(.999,i)*r,o=Math.floor(a),l=a-o,c=.18+.82*(.25+.75*l)*(o===0?.8+.2*l:1)*(.55+.45*Math.min(1,i*2.5))*(t>.05?1:.8),u=n==="bus"||n==="truk"||n==="pemadam",f=(u?34:44)+c*(u?90:150);qi.o1.frequency.setTargetAtTime(f,s,.05),qi.o2.frequency.setTargetAtTime(f*.5,s,.05),qi.o3.frequency.setTargetAtTime(f*1.5,s,.05),qi.lp.frequency.setTargetAtTime(280+c*900+t*400,s,.08),qi.lp2.frequency.setTargetAtTime(500+c*900+t*500,s,.08),qi.lfo.frequency.setTargetAtTime((u?5:7)+c*(u?14:20),s,.08),qi.lg2.gain.setTargetAtTime(.22+.16*t,s,.08),qi.g.gain.setTargetAtTime(.1+.2*t+.06*c,s,.06),Ou.bp.frequency.setTargetAtTime(e?400:500+i*1400,s,.1),Ou.g.gain.setTargetAtTime(Math.min(.28,i*.2+(e?Math.min(.12,i*.3):0)),s,.1)},siren(i,t){if(!It)return;let e=It.currentTime;if(!i){js.g.gain.setTargetAtTime(0,e,.08);return}let n={polisi:["sine",3.4,380,1050],ambulans:["square",1.25,160,820],pemadam:["sine",.5,520,950],kuning:["square",2.2,260,1250]}[t]||["sine",1,300,900];js.lfo.type=n[0],js.lfo.frequency.setTargetAtTime(n[1],e,.05),js.lg.gain.setTargetAtTime(n[2],e,.05),js.so.frequency.setTargetAtTime(n[3],e,.05),js.g.gain.setTargetAtTime(.09,e,.05)},horn(i,t){if(!It)return;let e=It.currentTime,n={mobil:[420,530,840,2200,.12],polisi:[400,500,800,2400,.13],jeep:[330,415,660,1800,.14],bus:[196,247,392,1500,.17],truk:[140,175,280,1200,.2],pemadam:[165,208,330,1300,.2],ambulans:[520,650,1040,2800,.12]}[t]||[420,530,840,2200,.12];Zr.h1.frequency.setTargetAtTime(n[0],e,.01),Zr.h2.frequency.setTargetAtTime(n[1],e,.01),Zr.h3.frequency.setTargetAtTime(n[2],e,.01),Zr.hf.frequency.setTargetAtTime(n[3],e,.01),Zr.g.gain.setTargetAtTime(i?n[4]:0,e,i?.015:.05)},jingle(i){if(!It||(this._jt&&(clearInterval(this._jt),this._jt=null),!i))return;let t=[523,659,784,659,587,698,880,698,659,784,1047,784,698,587,523,0],e=0,n=()=>{let s=t[e++%t.length];if(!s)return;let r=It.currentTime,a=It.createOscillator(),o=It.createGain();a.type="triangle",a.frequency.value=s,o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(.16,r+.02),o.gain.exponentialRampToValueAtTime(.001,r+.32),a.connect(o),o.connect(Dn),a.start(r),a.stop(r+.35)};n(),this._jt=setInterval(n,260)},beep(i=880,t=.18,e="sine",n=.25){if(!It)return;let s=It.currentTime,r=It.createOscillator(),a=It.createGain();r.type=e,r.frequency.setValueAtTime(i,s),r.frequency.exponentialRampToValueAtTime(i*1.5,s+t),a.gain.setValueAtTime(n,s),a.gain.exponentialRampToValueAtTime(.001,s+t+.05),r.connect(a),a.connect(Dn),r.start(s),r.stop(s+t+.08)},spray(i){Fu&&Fu.g.gain.setTargetAtTime(i?.22:0,It.currentTime,.12)},splash(i=1){if(!It)return;let t=It.currentTime,e=It.createBufferSource();e.buffer=zc;let n=It.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(3500,t),n.frequency.exponentialRampToValueAtTime(400,t+.6);let s=It.createGain();s.gain.setValueAtTime(.35*Math.min(1,i),t),s.gain.exponentialRampToValueAtTime(.001,t+.7),e.connect(n),n.connect(s),s.connect(Dn),e.start(t,Math.random(),.8)},thud(i=1){if(!It)return;let t=It.currentTime,e=It.createOscillator();e.type="sine",e.frequency.setValueAtTime(120,t),e.frequency.exponentialRampToValueAtTime(40,t+.25);let n=It.createGain();n.gain.setValueAtTime(.4*Math.min(1,i),t),n.gain.exponentialRampToValueAtTime(.001,t+.3),e.connect(n),n.connect(Dn),e.start(t),e.stop(t+.35)}};var Ce=Math.PI*2,tr="#d62828",xs="#1f5fbf",Fp="#ffcc1a",De="#111";function oe(i,t){if(i.save(),i.translate(128,128),i.lineJoin="round",t==="ringW"||t==="ringB")i.fillStyle=t==="ringB"?xs:"#fff",i.beginPath(),i.arc(0,0,122,0,Ce),i.fill(),i.strokeStyle=tr,i.lineWidth=26,i.beginPath(),i.arc(0,0,108,0,Ce),i.stroke(),i.strokeStyle="#fff",i.lineWidth=5,i.beginPath(),i.arc(0,0,124,0,Ce),i.stroke();else if(t==="blue")i.fillStyle=xs,i.beginPath(),i.arc(0,0,122,0,Ce),i.fill(),i.strokeStyle="#fff",i.lineWidth=8,i.beginPath(),i.arc(0,0,112,0,Ce),i.stroke();else if(t==="diamond")i.rotate(Math.PI/4),i.fillStyle="#111",An(i,-88,-88,176,176,14),i.fill(),i.fillStyle=Fp,An(i,-80,-80,160,160,10),i.fill(),i.rotate(-Math.PI/4);else if(t==="rect")i.fillStyle="#fff",An(i,-118,-118,236,236,26),i.fill(),i.fillStyle=xs,An(i,-108,-108,216,216,18),i.fill();else if(t==="octa"){i.beginPath();for(let e=0;e<8;e++){let n=(e+.5)/8*Ce;i.lineTo(Math.cos(n)*124,Math.sin(n)*124)}i.closePath(),i.fillStyle="#fff",i.fill(),i.beginPath();for(let e=0;e<8;e++){let n=(e+.5)/8*Ce;i.lineTo(Math.cos(n)*110,Math.sin(n)*110)}i.closePath(),i.fillStyle=tr,i.fill()}i.restore()}function An(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}var _e=(i,t,e,n=1)=>{i.save(),i.translate(128,128),i.scale(n,n),i.fillStyle=t,i.strokeStyle=t,i.lineCap="round",i.lineJoin="round",e(i),i.restore()},yi=(i,t=0,e=0,n=1)=>{i.save(),i.translate(t,e),i.scale(n,n),i.lineWidth=11,i.beginPath(),i.arc(0,-46,10,0,Ce),i.fill(),i.beginPath(),i.moveTo(0,-30),i.lineTo(0,10),i.moveTo(0,-22),i.lineTo(-18,0),i.moveTo(0,-22),i.lineTo(20,-6),i.moveTo(0,10),i.lineTo(-14,42),i.moveTo(0,10),i.lineTo(16,42),i.stroke(),i.restore()},Qs=(i,t=0,e=0,n=1)=>{i.save(),i.translate(t,e),i.scale(n,n),An(i,-42,-8,84,30,8),i.fill(),An(i,-26,-30,52,28,9),i.fill(),i.fillStyle="rgba(255,255,255,.0)",i.restore(),i.save(),i.translate(t,e),i.scale(n,n);let s=i.fillStyle;i.beginPath(),i.arc(-24,24,11,0,Ce),i.arc(24,24,11,0,Ce),i.fill(),i.restore()},W1=(i,t=0,e=0,n=1)=>{i.save(),i.translate(t,e),i.scale(n,n),i.lineWidth=9,i.beginPath(),i.arc(-34,22,17,0,Ce),i.stroke(),i.beginPath(),i.arc(34,22,17,0,Ce),i.stroke(),i.beginPath(),i.moveTo(-34,22),i.lineTo(-8,-6),i.lineTo(26,-6),i.lineTo(34,22),i.moveTo(26,-6),i.lineTo(20,-28),i.lineTo(36,-30),i.moveTo(-8,-6),i.lineTo(-4,-20),i.lineTo(-22,-20),i.stroke(),i.beginPath(),i.arc(-6,-34,9,0,Ce),i.fill(),i.fillRect(-16,-8,38,24),An(i,-34,-22,40,12,5),i.fill(),i.lineWidth=12,i.beginPath(),i.moveTo(-6,-22),i.lineTo(-2,-42),i.stroke(),i.restore()},X1=(i,t,e,n=18,s=34)=>{i.lineWidth=n,i.beginPath(),i.moveTo(t,0),i.lineTo(e-s*.5,0),i.stroke(),i.beginPath(),i.moveTo(e,0),i.lineTo(e-s,-s*.8),i.lineTo(e-s,s*.8),i.closePath(),i.fill()},q1=(i,t,e,n,s=20)=>{i.save(),i.translate(128,128),i.strokeStyle=t,i.lineWidth=s,i.lineCap="butt",i.beginPath(),i.moveTo(e[0],e[1]),i.lineTo(n[0],n[1]),i.stroke(),i.restore()},Jr=(i,t,e,n,s=0)=>{i.save(),i.translate(128,128),i.fillStyle=e,i.font=`900 ${n}px Nunito, Arial, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillText(t,0,s),i.restore()},gs=i=>q1(i,tr,[-72,-72],[72,72],20);var Rn=[{id:"stop",cat:"larangan",name:"Berhenti (STOP)",mean:"Berhenti dulu sebentar. Lihat kanan dan kiri, kalau aman baru jalan lagi.",draw:i=>{oe(i,"octa"),Jr(i,"STOP","#fff",62)}},{id:"masuk",cat:"larangan",name:"Dilarang Masuk",mean:"Kendaraan tidak boleh masuk lewat jalan ini.",draw:i=>{oe(i,"ringW"),i.fillStyle=tr,i.fillRect(38,108,180,40),i.clearRect(0,0,0,0)}},{id:"berhenti",cat:"larangan",name:"Dilarang Berhenti",mean:"Kendaraan tidak boleh berhenti di sini, walau sebentar.",draw:i=>{oe(i,"ringW"),Jr(i,"S",De,128,6),gs(i)}},{id:"parkir",cat:"larangan",name:"Dilarang Parkir",mean:"Kendaraan boleh lewat, tetapi tidak boleh diparkir di sini.",draw:i=>{oe(i,"ringW"),Jr(i,"P",De,128,6),gs(i)}},{id:"kiri",cat:"larangan",name:"Dilarang Belok Kiri",mean:"Kendaraan tidak boleh belok ke kiri di sini.",draw:i=>{oe(i,"ringW"),_e(i,De,t=>{t.save(),t.rotate(-Math.PI/2),t.translate(0,8),t.lineWidth=20,t.beginPath(),t.moveTo(0,50),t.lineTo(0,-6),t.stroke(),t.restore(),t.beginPath(),t.moveTo(-6,-2),t.lineTo(-56,-2),t.stroke(),t.beginPath(),t.moveTo(-72,-2),t.lineTo(-40,-30),t.lineTo(-40,26),t.fill(),t.lineWidth=20,t.beginPath(),t.moveTo(-6,-2),t.lineTo(-6,56),t.stroke()}),gs(i)}},{id:"putar",cat:"larangan",name:"Dilarang Putar Balik",mean:"Kendaraan tidak boleh berbalik arah di sini.",draw:i=>{oe(i,"ringW"),_e(i,De,t=>{t.lineWidth=20,t.beginPath(),t.moveTo(-34,56),t.lineTo(-34,-14),t.arc(0,-14,34,Math.PI,0),t.lineTo(34,8),t.stroke(),t.beginPath(),t.moveTo(34,46),t.lineTo(8,4),t.lineTo(60,4),t.fill()},.95),gs(i)}},...[30,40,50,60,70].map(i=>({id:"kec"+i,cat:"larangan",name:"Batas Kecepatan "+i,mean:"Kendaraan tidak boleh lebih cepat dari "+i+" kilometer per jam.",draw:t=>{oe(t,"ringW"),Jr(t,String(i),De,92)}})),{id:"motor",cat:"larangan",name:"Dilarang Masuk Sepeda Motor",mean:"Sepeda motor tidak boleh masuk lewat jalan ini.",draw:i=>{oe(i,"ringW"),_e(i,De,t=>W1(t,0,4,.95)),gs(i)}},{id:"pejalan",cat:"larangan",name:"Dilarang Pejalan Kaki",mean:"Orang yang berjalan kaki tidak boleh lewat di sini.",walk:!0,draw:i=>{oe(i,"ringW"),_e(i,De,t=>yi(t,0,4,1)),gs(i)}},{id:"klakson",cat:"larangan",name:"Dilarang Membunyikan Klakson",mean:"Jangan membunyikan klakson di sini, supaya tenang. Misalnya dekat rumah sakit.",draw:i=>{oe(i,"ringW"),_e(i,De,t=>{t.beginPath(),t.moveTo(-50,-14),t.lineTo(-20,-14),t.lineTo(26,-48),t.lineTo(26,48),t.lineTo(-20,14),t.lineTo(-50,14),t.closePath(),t.fill(),t.lineWidth=9,t.beginPath(),t.arc(30,0,24,-.9,.9),t.stroke(),t.beginPath(),t.arc(30,0,44,-.9,.9),t.stroke()},.9),gs(i)}},{id:"tikkanan",cat:"peringatan",name:"Tikungan ke Kanan",mean:"Hati-hati, di depan ada tikungan ke kanan. Pelankan kendaraan.",draw:i=>{oe(i,"diamond"),_e(i,De,t=>{t.lineWidth=18,t.beginPath(),t.moveTo(-22,56),t.lineTo(-22,0),t.quadraticCurveTo(-22,-30,10,-30),t.lineTo(26,-30),t.stroke(),t.beginPath(),t.moveTo(52,-30),t.lineTo(22,-56),t.lineTo(22,-4),t.fill()},.82)}},{id:"tikkiri",cat:"peringatan",name:"Tikungan ke Kiri",mean:"Hati-hati, di depan ada tikungan ke kiri. Pelankan kendaraan.",draw:i=>{oe(i,"diamond"),_e(i,De,t=>{t.scale(-1,1),t.lineWidth=18,t.beginPath(),t.moveTo(-22,56),t.lineTo(-22,0),t.quadraticCurveTo(-22,-30,10,-30),t.lineTo(26,-30),t.stroke(),t.beginPath(),t.moveTo(52,-30),t.lineTo(22,-56),t.lineTo(22,-4),t.fill()},.82)}},{id:"perempatan",cat:"peringatan",name:"Persimpangan Empat",mean:"Di depan ada perempatan jalan. Hati-hati dan pelan-pelan.",draw:i=>{oe(i,"diamond"),_e(i,De,t=>{t.lineWidth=18,t.beginPath(),t.moveTo(0,-62),t.lineTo(0,62),t.moveTo(-62,0),t.lineTo(62,0),t.stroke()},.8)}},{id:"tanjakan",cat:"peringatan",name:"Tanjakan Curam",mean:"Di depan jalan menanjak curam. Gunakan tenaga mesin yang cukup.",draw:i=>{oe(i,"diamond"),_e(i,De,t=>{t.beginPath(),t.moveTo(-56,46),t.lineTo(56,46),t.lineTo(56,-30),t.closePath(),t.fill(),t.save(),t.rotate(-.5),t.translate(10,-40),Qs(t,0,0,.55),t.restore()},.82)}},{id:"turunan",cat:"peringatan",name:"Turunan Curam",mean:"Di depan jalan menurun curam. Pelan-pelan dan jangan ngebut.",draw:i=>{oe(i,"diamond"),_e(i,De,t=>{t.scale(-1,1),t.beginPath(),t.moveTo(-56,46),t.lineTo(56,46),t.lineTo(56,-30),t.closePath(),t.fill(),t.save(),t.rotate(-.5),t.translate(10,-40),Qs(t,0,0,.55),t.restore()},.82)}},{id:"anak",cat:"peringatan",name:"Hati-hati Anak-anak",mean:"Banyak anak-anak menyeberang, misalnya dekat sekolah. Kendaraan harus pelan-pelan.",walk:!0,draw:i=>{oe(i,"diamond"),_e(i,De,t=>{yi(t,-20,2,.62),yi(t,22,14,.42)},.95)}},{id:"kereta",cat:"peringatan",name:"Perlintasan Kereta Api",mean:"Di depan ada rel kereta api. Berhenti, lihat, dengar, baru lewat kalau aman.",draw:i=>{oe(i,"diamond"),_e(i,De,t=>{An(t,-36,-50,72,70,10),t.fill(),t.fillStyle=Fp,t.fillRect(-26,-40,20,22),t.fillRect(6,-40,20,22),t.fillStyle=De,t.lineWidth=8,t.beginPath(),t.moveTo(-44,56),t.lineTo(-16,22),t.moveTo(44,56),t.lineTo(16,22),t.moveTo(-34,44),t.lineTo(34,44),t.stroke(),t.beginPath(),t.arc(-18,26,6,0,Ce),t.arc(18,26,6,0,Ce),t.fill()},.82)}},{id:"lampu",cat:"peringatan",name:"Ada Lampu Lalu Lintas",mean:"Di depan ada lampu lalu lintas. Merah berhenti, kuning hati-hati, hijau jalan.",walk:!0,draw:i=>{oe(i,"diamond"),_e(i,De,t=>{An(t,-22,-56,44,112,10),t.fill(),[["#e63946",-34],["#ffcc1a",0],["#2fbf71",34]].forEach(([e,n])=>{t.fillStyle=e,t.beginPath(),t.arc(0,n,13,0,Ce),t.fill()})},.8)}},{id:"awasorang",cat:"peringatan",name:"Awas Penyeberangan Orang",mean:"Di depan banyak orang menyeberang. Kendaraan harus pelan dan berhenti kalau ada yang menyeberang.",walk:!0,draw:i=>{oe(i,"diamond"),_e(i,De,t=>{yi(t,0,-14,.78);for(let e=0;e<4;e++)t.fillRect(-60+e*32,46,20,16)},.85)}},{id:"licin",cat:"peringatan",name:"Jalan Licin",mean:"Jalan di depan licin. Jangan ngebut dan jangan mengerem mendadak.",draw:i=>{oe(i,"diamond"),_e(i,De,t=>{Qs(t,0,-10,.7),t.lineWidth=8,t.beginPath(),t.moveTo(-34,40),t.quadraticCurveTo(-20,28,-6,40),t.quadraticCurveTo(8,52,22,40),t.quadraticCurveTo(34,32,40,38),t.stroke()},.85)}},{id:"polisitidur",cat:"peringatan",name:"Polisi Tidur",mean:"Di depan ada gundukan di jalan. Pelankan kendaraan supaya tidak terguncang.",draw:i=>{oe(i,"diamond"),_e(i,De,t=>{t.beginPath(),t.moveTo(-60,40),t.lineTo(-24,40),t.quadraticCurveTo(0,-14,24,40),t.lineTo(60,40),t.lineTo(60,52),t.lineTo(-60,52),t.closePath(),t.fill(),Qs(t,-2,-16,.45)},.8)}},{id:"sepeda",cat:"perintah",name:"Jalur Sepeda",mean:"Jalur khusus untuk pengendara sepeda.",draw:i=>{oe(i,"blue"),_e(i,"#fff",t=>{t.lineWidth=8,t.beginPath(),t.arc(-38,26,24,0,Ce),t.arc(38,26,24,0,Ce),t.stroke(),t.beginPath(),t.moveTo(-38,26),t.lineTo(-6,-16),t.lineTo(26,-16),t.lineTo(38,26),t.moveTo(-6,-16),t.lineTo(8,26),t.lineTo(-38,26),t.moveTo(26,-16),t.lineTo(20,-36),t.lineTo(36,-36),t.moveTo(-6,-16),t.lineTo(-10,-30),t.lineTo(-24,-30),t.stroke()},.8)}},{id:"jalurpejalan",cat:"perintah",name:"Jalur Pejalan Kaki",mean:"Jalur khusus untuk orang yang berjalan kaki. Pejalan kaki jalan di sini.",walk:!0,draw:i=>{oe(i,"blue"),_e(i,"#fff",t=>yi(t,-22,2,.78)),_e(i,"#fff",t=>yi(t,34,14,.5))}},{id:"wajibkiri",cat:"perintah",name:"Wajib Belok Kiri",mean:"Kendaraan harus belok ke kiri di sini.",draw:i=>{oe(i,"blue"),_e(i,"#fff",t=>{t.lineWidth=22,t.beginPath(),t.moveTo(26,56),t.lineTo(26,0),t.quadraticCurveTo(26,-24,0,-24),t.lineTo(-20,-24),t.stroke(),t.beginPath(),t.moveTo(-58,-24),t.lineTo(-20,-58),t.lineTo(-20,10),t.fill()},.85)}},{id:"wajiblurus",cat:"perintah",name:"Wajib Lurus",mean:"Kendaraan harus terus lurus ke depan.",draw:i=>{oe(i,"blue"),_e(i,"#fff",t=>{t.rotate(-Math.PI/2),X1(t,-52,60,24,56)})}},{id:"parkirok",cat:"petunjuk",name:"Tempat Parkir",mean:"Kendaraan boleh parkir di sini.",draw:i=>{oe(i,"rect"),Jr(i,"P","#fff",150,6)}},{id:"rs",cat:"petunjuk",name:"Rumah Sakit",mean:"Di dekat sini ada rumah sakit, tempat orang sakit dirawat.",walk:!0,draw:i=>{oe(i,"rect"),i.save(),i.translate(128,128),i.fillStyle="#fff",i.fillRect(-26,-64,52,128),i.fillRect(-64,-26,128,52),i.fillStyle=tr,i.fillRect(-12,-50,24,100),i.fillRect(-50,-12,100,24),i.restore()}},{id:"halte",cat:"petunjuk",name:"Halte Bus",mean:"Tempat menunggu bus dan naik bus.",walk:!0,draw:i=>{oe(i,"rect"),_e(i,"#fff",t=>{An(t,-62,-50,124,86,14),t.fill(),t.fillStyle=xs,t.fillRect(-50,-38,36,30),t.fillRect(-8,-38,36,30),t.fillRect(34,-38,18,30),t.fillStyle="#fff",t.beginPath(),t.arc(-34,44,12,0,Ce),t.arc(34,44,12,0,Ce),t.fill()},.85)}},{id:"sebrang",cat:"petunjuk",name:"Tempat Penyeberangan",mean:"Menyeberang di sini, di zebra cross, dan tunggu lampu hijau untuk pejalan kaki.",walk:!0,draw:i=>{oe(i,"rect"),_e(i,"#fff",t=>{t.beginPath(),t.moveTo(0,-66),t.lineTo(-62,52),t.lineTo(62,52),t.closePath(),t.fill(),t.fillStyle=xs,yi(t,0,8,.6)},.82),_e(i,xs,t=>yi(t,0,10,.6),.82)}},{id:"masjid",cat:"petunjuk",name:"Masjid",mean:"Tempat ibadah umat Islam. Jaga ketenangan di dekat masjid.",walk:!0,draw:i=>{oe(i,"rect"),_e(i,"#fff",t=>{t.beginPath(),t.arc(0,-4,40,Math.PI,0),t.fillRect(-40,-4,80,56),t.fill(),t.fillRect(-4,-62,8,20),t.fillRect(-60,-16,14,68),t.fillRect(46,-16,14,68),t.beginPath(),t.arc(-53,-20,9,0,Ce),t.arc(53,-20,9,0,Ce),t.fill(),t.fillStyle=xs,An(t,-12,20,24,32,12),t.fill()},.82)}}];Rn.forEach((i,t)=>{i.i=t});Rn[1].draw=i=>{i.save(),i.translate(128,128),i.fillStyle="#fff",i.beginPath(),i.arc(0,0,124,0,Ce),i.fill(),i.fillStyle=tr,i.beginPath(),i.arc(0,0,114,0,Ce),i.fill(),i.fillStyle="#fff",An(i,-84,-17,168,34,6),i.fill(),i.restore()};var Op=(i,t,e,n)=>{let s=Rn.find(r=>r.id===i);Rn.push({id:t,cat:s.cat,name:e,mean:n,draw:r=>{r.save(),r.translate(256,0),r.scale(-1,1),s.draw(r),r.restore()}})};Op("kiri","kanan","Dilarang Belok Kanan","Kendaraan tidak boleh belok ke kanan di sini.");Op("wajibkiri","wajibkanan","Wajib Belok Kanan","Kendaraan harus belok ke kanan di sini.");var Y1=(i,t=0,e=0,n=1)=>{i.save(),i.translate(t,e),i.scale(n,n),An(i,-50,-26,64,46,5),i.fill(),An(i,18,-10,34,30,6),i.fill(),i.beginPath(),i.arc(-28,26,12,0,Ce),i.arc(32,26,12,0,Ce),i.fill(),i.restore()};Rn.push({id:"salip",cat:"larangan",name:"Dilarang Menyalip",mean:"Kendaraan tidak boleh mendahului kendaraan lain di jalan ini.",draw:i=>{oe(i,"ringW"),_e(i,De,t=>Qs(t,-26,0,.5)),_e(i,tr,t=>Qs(t,26,0,.5))}},{id:"truk",cat:"larangan",name:"Dilarang Masuk Truk",mean:"Truk tidak boleh masuk ke jalan ini.",draw:i=>{oe(i,"ringW"),_e(i,De,t=>Y1(t,0,0,.8)),gs(i)}},{id:"menyempit",cat:"peringatan",name:"Jalan Menyempit",mean:"Di depan jalan menjadi lebih sempit. Pelankan kendaraan.",draw:i=>{oe(i,"diamond"),_e(i,De,t=>{t.lineWidth=16,t.beginPath(),t.moveTo(-40,60),t.quadraticCurveTo(-40,10,-22,-10),t.lineTo(-22,-60),t.moveTo(40,60),t.quadraticCurveTo(40,10,22,-10),t.lineTo(22,-60),t.stroke()},.85)}},{id:"jalanrusak",cat:"peringatan",name:"Jalan Rusak",mean:"Jalan di depan bergelombang atau berlubang. Pelan-pelan saja.",draw:i=>{oe(i,"diamond"),_e(i,De,t=>{t.lineWidth=12,t.beginPath(),t.moveTo(-60,36),t.quadraticCurveTo(-40,10,-20,36),t.quadraticCurveTo(0,62,20,36),t.quadraticCurveTo(40,10,60,36),t.stroke(),Qs(t,0,-22,.55)},.85)}},{id:"simpang3",cat:"peringatan",name:"Persimpangan Tiga",mean:"Di depan ada pertigaan jalan. Hati-hati dan pelan-pelan.",draw:i=>{oe(i,"diamond"),_e(i,De,t=>{t.lineWidth=18,t.beginPath(),t.moveTo(0,62),t.lineTo(0,-6),t.moveTo(-62,-6),t.lineTo(62,-6),t.stroke()},.8)}},{id:"sekolah",cat:"peringatan",name:"Zona Sekolah",mean:"Di depan ada sekolah. Banyak anak menyeberang, kecepatan maksimal 20 kilometer per jam.",walk:!0,draw:i=>{oe(i,"diamond"),_e(i,De,t=>{yi(t,-22,-4,.66),yi(t,24,8,.5),t.fillRect(-52,50,104,10)},.95)}},{id:"bundaran",cat:"perintah",name:"Bundaran",mean:"Ikuti arah bundaran. Kendaraan di dalam bundaran didahulukan.",draw:i=>{oe(i,"blue"),_e(i,"#fff",t=>{t.lineWidth=14;for(let e=0;e<3;e++){let n=e*Ce/3;t.beginPath(),t.arc(0,0,44,n+.25,n+1.7),t.stroke();let s=Math.cos(n+1.7)*44,r=Math.sin(n+1.7)*44;t.beginPath(),t.arc(s,r,11,0,Ce),t.fill()}})}},{id:"spbu",cat:"petunjuk",name:"Pompa Bensin (SPBU)",mean:"Tempat mengisi bensin untuk kendaraan.",draw:i=>{oe(i,"rect"),_e(i,"#fff",t=>{An(t,-40,-56,56,96,8),t.fill(),t.fillStyle=xs,t.fillRect(-30,-46,36,30),t.fillStyle="#fff",t.lineWidth=10,t.beginPath(),t.moveTo(18,-30),t.lineTo(44,-14),t.lineTo(44,30),t.stroke(),t.fillRect(-52,40,80,12)})}},{id:"kec20",cat:"larangan",name:"Batas Kecepatan 20",mean:"Kendaraan tidak boleh lebih cepat dari 20 kilometer per jam.",draw:i=>{oe(i,"ringW"),Jr(i,"20",De,92)}});Rn.forEach((i,t)=>{i.i=t});var po={larangan:{n:"Rambu Larangan",col:"#d62828",d:"Melarang"},peringatan:{n:"Rambu Peringatan",col:"#e0a800",d:"Mengingatkan"},perintah:{n:"Rambu Perintah",col:"#1f5fbf",d:"Memerintah"},petunjuk:{n:"Rambu Petunjuk",col:"#2a8fd6",d:"Menunjukkan"}},Kr={};function ku(i,t=256){let e=i.id+t;if(Kr[e])return Kr[e];let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d");if(i.draw(s),t!==256){let r=document.createElement("canvas");return r.width=r.height=t,r.getContext("2d").drawImage(n,0,0,t,t),Kr[e]=r}return Kr[e]=n}function mo(i,t=96){let e="u"+i.id+t;return Kr[e]||(Kr[e]=ku(i,t).toDataURL("image/png"))}var Ot=i=>document.getElementById(i),Vn=(i,t,e)=>Math.max(t,Math.min(e,i)),ys=(i,t,e)=>i+(t-i)*e,Z1=i=>{for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i},er=Ot("c"),ci=new Nc({canvas:er,antialias:!0,powerPreference:"high-performance"}),Zu=Math.min(window.devicePixelRatio||1,1.75),Yi=Zu;ci.setPixelRatio(Yi);ci.shadowMap.enabled=!0;ci.shadowMap.type=Ws;ci.toneMapping=to;var on=new ba;on.background=new Ft("#bfe3ff");on.fog=new Sa("#bfe3ff",140,330);var hn=new cn(58,1,.5,1400);function Zc(){ci.setSize(innerWidth,innerHeight,!1),hn.aspect=innerWidth/innerHeight,hn.updateProjectionMatrix()}addEventListener("resize",Zc);Zc();var Xc=new Za("#dff0ff","#6f9a5a",.95);on.add(Xc);var jn=new Qa("#fff3d6",2.1);jn.castShadow=!0;jn.shadow.mapSize.set(2048,2048);Object.assign(jn.shadow.camera,{left:-60,right:60,top:60,bottom:-60,near:1,far:220});jn.shadow.bias=-6e-4;jn.shadow.normalBias=.04;on.add(jn,jn.target);var e0=new Xe,n0=[];for(let i=0;i<420;i++){let t=Math.random()*Math.PI*2,e=Math.random()*1.2+.15,n=420;n0.push(Math.cos(t)*Math.cos(e)*n,Math.sin(e)*n,Math.sin(t)*Math.cos(e)*n)}e0.setAttribute("position",new he(n0,3));var nd=new Pa(e0,new Nr({color:"#ffffff",size:2.2,transparent:!0,opacity:0,fog:!1,depthWrite:!1}));on.add(nd);var id={pagi:{sky:"#ffd6b0",fog:"#ffe2c6",hs:"#ffe9d6",hg:"#7da36a",hi:.9,sc:"#ffc08a",si:1.7,sp:[-34,34,22],exp:1,night:0},siang:{sky:"#bfe3ff",fog:"#bfe3ff",hs:"#dff0ff",hg:"#6f9a5a",hi:.95,sc:"#fff3d6",si:2.1,sp:[22,60,14],exp:1.05,night:0},sore:{sky:"#ff9a68",fog:"#ffb184",hs:"#ffd0a8",hg:"#80684a",hi:.8,sc:"#ff9450",si:1.6,sp:[38,26,-18],exp:1,night:0},malam:{sky:"#0a1330",fog:"#0a1330",hs:"#5a70b8",hg:"#26324a",hi:.75,sc:"#9fb4ff",si:.9,sp:[-22,52,10],exp:1.1,night:1}},le={sky:new Ft,fog:new Ft,hs:new Ft,hg:new Ft,sc:new Ft,hi:1,si:1,exp:1,night:0,sp:new F},i0="siang",go=new Ft;function th(i,t){i0=i;let e=id[i];[...document.querySelectorAll("[data-tod]")].forEach(n=>n.classList.toggle("on",n.dataset.tod===i));try{localStorage.setItem("rambu.tod",i)}catch{}t&&(le.sky.set(e.sky),le.fog.set(e.fog),le.hs.set(e.hs),le.hg.set(e.hg),le.sc.set(e.sc),le.hi=e.hi,le.si=e.si,le.exp=e.exp,le.night=e.night,le.sp.set(...e.sp),s0(1))}function s0(i){let t=id[i0];le.sky.lerp(go.set(t.sky),i),le.fog.lerp(go.set(t.fog),i),le.hs.lerp(go.set(t.hs),i),le.hg.lerp(go.set(t.hg),i),le.sc.lerp(go.set(t.sc),i),le.hi=ys(le.hi,t.hi,i),le.si=ys(le.si,t.si,i),le.exp=ys(le.exp,t.exp,i),le.night=ys(le.night,t.night,i),le.sp.lerp(J1.set(...t.sp),i),on.background.copy(le.sky),on.fog.color.copy(le.fog),Xc.color.copy(le.hs),Xc.groundColor.copy(le.hg),Xc.intensity=le.hi,jn.color.copy(le.sc),jn.intensity=le.si,ci.toneMappingExposure=le.exp,nd.material.opacity=Vn((le.night-.3)/.6,0,1);let e=le.night;lr&&(lr.intensity=e>.5?220*e:0),jr&&(jr.intensity=ys(30,120,e))}var J1=new F,Re=8,en=3.4,be=Math.round(118*en),$e=[],As=[],Ju=[],Jc=[],Mo=[],r0=[],Ei=null,Si=0,vo=2.2,So=Math.round(118*3.4)-10,sr=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function a0(i,t){let e=i/en,n=t/en,s=Math.hypot(e,n),r=sr(12,60,s)*(1-sr(92,116,s)),[a,o,l,c,u]=Mo,h=Math.cos(u)*e+Math.sin(u)*n,d=0;for(let f of r0){let m=(e-f.x)**2+(n-f.z)**2;d+=f.A*Math.exp(-m/(2*f.s*f.s))}return 1.3*r*(3.6*Math.sin(e*.046+a)*Math.sin(n*.05+o)+1.8*Math.sin(h*.07+l)+1*Math.sin((e-n)*.04+c)+d)}function K1(i,t){let e=Math.hypot(i,t)/en;return sr(12,60,e)*(1-sr(92,116,e))*(1.5*Math.sin(i*.23+Mo[5])*Math.sin(t*.19+Mo[6])+.9*Math.sin(i*.11-t*.17+Mo[7]))}var bo=null,Kc=8;function $1(){bo=new Map;for(let i of As){let t=Math.floor((i[0]+be)/Kc)*1e3+Math.floor((i[1]+be)/Kc),e=bo.get(t);e||(e=[],bo.set(t,e)),e.push(i)}}function Rs(i,t){if(!bo)return 99;let e=Math.floor((i+be)/Kc),n=Math.floor((t+be)/Kc),s=1e9;for(let r=-2;r<=2;r++)for(let a=-2;a<=2;a++){let o=bo.get((e+r)*1e3+n+a);if(o)for(let l of o){let c=l[0]-i,u=l[1]-t,h=c*c+u*u;h<s&&(s=h)}}return s<1e8?Math.sqrt(s):20}function j1(i,t){let e=1e9,n=-1;for(let s=0;s<As.length;s++){let r=As[s],a=r[0]-i,o=r[1]-t,l=a*a+o*o;l<e&&(e=l,n=Ju[s])}return{id:n,d:Math.sqrt(e)}}function Ve(i,t){if(!Ei)return 0;let e=(i+be)/vo,n=(t+be)/vo,s=Math.floor(e),r=Math.floor(n);if(s<0||r<0||s>=Si||r>=Si)return 0;let a=e-s,o=n-r,l=Si+1,c=Ei[r*l+s],u=Ei[r*l+s+1],h=Ei[(r+1)*l+s],d=Ei[(r+1)*l+s+1];return(c*(1-a)+u*a)*(1-o)+(h*(1-a)+d*a)*o}function Q1(i,t){let e=i.length;for(let n=0;n<e;n++){let s,r,a;if(t)s=i[(n-3+e)%e],r=i[n],a=i[(n+3)%e];else{if(n<3||n>=e-3)continue;s=i[n-3],r=i[n],a=i[n+3]}let o=r[0]-s[0],l=r[1]-s[1],c=a[0]-r[0],u=a[1]-r[1];if(Math.abs(Math.atan2(o*u-l*c,o*c+l*u))>.62)return!1}return!0}function tM(i,t){for(let n of i)if(!Q1(n.pts,n.closed))return t&&t.push("turn"),!1;let e=[];i.forEach((n,s)=>n.pts.forEach((r,a)=>e.push({p:r,ri:s,k:a,n:n.pts.length,spoke:!n.closed})));for(let n=0;n<e.length;n++)for(let s=n+1;s<e.length;s++){let r=e[n],a=e[s];if(Math.abs(r.p[0]-a.p[0])>15||Math.abs(r.p[1]-a.p[1])>15||Math.hypot(r.p[0]-a.p[0],r.p[1]-a.p[1])>=15)continue;if(r.ri===a.ri){let c=Math.abs(r.k-a.k);if(r.n-c<c&&(c=r.n-c),c<22)continue;return t&&t.push("self"+r.ri),!1}let o=r.spoke&&(r.k<14||r.k>r.n-15),l=a.spoke&&(a.k<14||a.k>a.n-15);if(!(o||l))return t&&t.push("near"+r.ri+"-"+a.ri),!1}return!0}function Bp(i,t,e){let n=i.length,s=[],r=(l,c)=>{let u=c[0]-l[0],h=c[1]-l[1],d=Math.hypot(u,h)||1;return[u/d,h/d,d]},a=(l,c)=>{let u=r(l,c),h=Math.max(1,Math.round(u[2]/2));for(let d=0;d<h;d++)s.push([l[0]+(c[0]-l[0])*d/h,l[1]+(c[1]-l[1])*d/h])},o=[];for(let l=0;l<n;l++){if(!t&&(l===0||l===n-1)){o.push(null);continue}let c=i[l],u=i[(l-1+n)%n],h=i[(l+1)%n],d=r(u,c),f=r(c,h),m=d[0]*f[1]-d[1]*f[0],_=d[0]*f[0]+d[1]*f[1],p=Math.abs(Math.atan2(m,_));if(p<.02){o.push({A:c,B:c,arc:[],phi:p});continue}let g=e*Math.tan(p/2),x=.48*Math.min(d[2],f[2]);g>x&&(g=x);let v=g/Math.tan(p/2),M=[c[0]-d[0]*g,c[1]-d[1]*g],T=[c[0]+f[0]*g,c[1]+f[1]*g],E=m>0?1:-1,y=[M[0]+-d[1]*E*v,M[1]+d[0]*E*v],S=Math.atan2(M[1]-y[1],M[0]-y[0]),I=[],C=Math.max(3,Math.ceil(p*v/1.5));for(let N=1;N<C;N++){let k=S+E*p*N/C;I.push([y[0]+Math.cos(k)*v,y[1]+Math.sin(k)*v])}o.push({A:M,B:T,arc:I,phi:p,r:v})}if(t)for(let l=0;l<n;l++){let c=o[l],u=o[(l-1+n)%n];a(u.B,c.A),s.push(c.A.slice());for(let h of c.arc)s.push(h)}else{let l=i[0];for(let c=1;c<n;c++)if(c===n-1)a(l,i[c]),s.push(i[c].slice());else{let u=o[c];a(l,u.A),s.push(u.A.slice());for(let h of u.arc)s.push(h);l=u.B}}return s}var Ae=null;function eM(i){let t=i()<.5?-1:1,e=i()<.5?-1:1,n=d=>[d[0]*t,d[1]*e],s=(77+i()*5)*en,r=(64+i()*3)*en,a=[];a.push({pts:Bp([[-s,-r],[s,-r],[s,r],[-s,r]].map(n),!0,26*en),closed:!0});let o=[],l=66;for(let d=0;d<l;d++){let f=d/l*Math.PI*2;o.push([Math.cos(f)*21,Math.sin(f)*21])}a.push({pts:o,closed:!0});let c=(d,f=16*en)=>a.push({pts:Bp(d.map(n),!1,f),closed:!1});c([[0,-21],[0,-r]]),c([[21,0],[s,0]]),c([[-21,0],[-s,0]]);{let d=-(.55+i()*.2),f=-(32+i()*5)*en,m=[21*Math.cos(d),21*Math.sin(d)],_=(f-m[1])/Math.sin(d),p=[m[0]+_*Math.cos(d),f];c([[s,f],p,m])}{let d=-(Math.PI-.95-i()*.15),f=-(36+i()*4)*en,m=[21*Math.cos(d),21*Math.sin(d)],_=(f-m[1])/Math.sin(d),p=[m[0]+_*Math.cos(d),f];c([[-s,f],p,m])}let u=(47+i()*1.5)*en,h=22*en;return c([[-s,h],[-48*en,h],[-30*en,u],[30*en,u],[48*en,h],[s,h]],20*en),Ae={x:0,z:31*en*e,r:8*en},a}function nM(i){Mo=[i()*6.28,i()*6.28,i()*6.28,i()*6.28,i()*6.28,i()*6.28,i()*6.28,i()*6.28],$e=eM(i);{let n=[];console.log("layout",tM($e,n),n.join("|"))}As=[],Ju=[],$e.forEach((n,s)=>n.pts.forEach(r=>{As.push(r),Ju.push(s)})),$1();let t=i()<.5?-1:1,e=i()<.5?-1:1;r0=[{x:54*t,z:6,A:10+i()*2.5,s:19},{x:-50*t,z:-42*e,A:8+i()*2,s:17},{x:-58*t,z:40*e,A:7+i()*2,s:16},{x:30*t,z:-78*e,A:8+i()*2,s:17},{x:-20*t,z:80*e,A:7+i()*2,s:15}];{let n=$e[3],s=Math.min(n.pts.length-8,Math.round(78/2)),r=n.pts[s],a=n.pts[s+2];ji=[r[0],r[1]],qc=Math.atan2(a[0]-r[0],a[1]-r[1])}}function iM(){Si=Math.round(be*2/vo),Ei=new Float32Array((Si+1)*(Si+1));let i=Si+1;for(let t=0;t<=Si;t++)for(let e=0;e<=Si;e++){let n=-be+e*vo,s=-be+t*vo,r=a0(n,s),a=Rs(n,s),o=r+K1(n,s)*sr(6,16,a);if(Ae){let l=Math.hypot(n-Ae.x,s-Ae.z),c=1-sr(Ae.r-2,Ae.r+7,l);o=o*(1-c)+-2.6*c}for(let l of Jc){let c=Math.hypot(n-l.x,s-l.z);c<l.r+9&&(o=o+(l.h-o)*(1-sr(l.r,l.r+9,c)))}Ei[t*i+e]=o}}var o0=Math.random()*1e9|0,sM=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},zu={toko:{icon:"\u{1F3EA}",name:"Toko",col:"#f6b27e",roof:"#e0674f"},rumah:{icon:"\u{1F3E0}",name:"Rumah",col:"#f7e3a1",roof:"#d9714e"},sekolah:{icon:"\u{1F3EB}",name:"Sekolah",col:"#9fd0f0",roof:"#4f86c6"},rs:{icon:"\u{1F3E5}",name:"Rumah Sakit",col:"#f6f3ec",roof:"#e5484d"},pasar:{icon:"\u{1F6D2}",name:"Pasar",col:"#b5e0a0",roof:"#58a55c"},pabrik:{icon:"\u{1F3ED}",name:"Pabrik",col:"#c9ced6",roof:"#6b7480"},proyek:{icon:"\u{1F3D7}\uFE0F",name:"Proyek",col:"#f2d36b",roof:"#c79a1e"},bengkel:{icon:"\u{1F527}",name:"Bengkel",col:"#d6b8ef",roof:"#8a5fc0"}},Qr=[],$i=[],Ro=[],ji=[0,15.5],qc=Math.PI/2,l0=new Vt;on.add(l0);var Cn=l0,xo=new Fe,ir=null,jr=null;function rM(){for(let i of[...Cn.children])Cn.remove(i),i.traverse(t=>{t.geometry&&!t.geometry.userData.keep&&t.geometry.dispose()});ir=null,jr=null}var Hu={};function aM(i){if(Hu[i])return Hu[i];let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.font='92px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,64,70);let n=new In(t);return n.colorSpace=ke,Hu[i]=n}function oM(i,t){let e=new Dr(new zs({map:aM(i),transparent:!0,depthWrite:!1}));return e.scale.set(t,t,1),e.renderOrder=5,e}function lM(){let i=innerWidth<900||navigator.maxTouchPoints>0?3072:4096,t=i/(be*2),e=document.createElement("canvas");e.width=e.height=i;let n=e.getContext("2d"),s=o=>(o+be)*t;n.fillStyle="#8fcf6e",n.fillRect(0,0,i,i);for(let o=0;o<14e3;o++){n.fillStyle=Math.random()<.5?"rgba(70,140,60,.22)":"rgba(190,235,130,.25)";let l=3+Math.random()*10;n.fillRect(Math.random()*i,Math.random()*i,l,l)}n.fillStyle="#9ed48a",n.beginPath(),n.arc(s(0),s(0),15*t,0,7),n.fill(),n.strokeStyle="#eef0f2",n.lineWidth=.4*t,n.stroke(),Ae&&(n.fillStyle="#f0dc96",n.beginPath(),n.arc(s(Ae.x),s(Ae.z),(Ae.r+7)*t,0,7),n.fill());for(let o of Jc)n.fillStyle="#d5d9dd",n.fillRect(s(o.x)-o.hx*t-6,s(o.z)-o.hz*t-6,o.hx*2*t+12,o.hz*2*t+12);let r=(o,l)=>{n.beginPath(),o.forEach((c,u)=>u?n.lineTo(s(c[0]),s(c[1])):n.moveTo(s(c[0]),s(c[1]))),l&&n.closePath()};n.lineJoin="round",n.lineCap="round",n.strokeStyle="#d5d9dd",n.lineWidth=(Re+3)*t;for(let o of $e)r(o.pts,o.closed),n.stroke();n.strokeStyle="#62707e",n.lineWidth=Re*t;for(let o of $e)r(o.pts,o.closed),n.stroke();n.strokeStyle="#ffe27a",n.lineWidth=.34*t,n.setLineDash([3.2*t,3.2*t]),n.lineCap="butt";for(let o of $e)r(o.closed?o.pts:o.pts.slice(7,o.pts.length-7),o.closed),n.stroke();n.setLineDash([]);let a=new In(e);return a.colorSpace=ke,a.anisotropy=8,a}function c0(i){let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d");e.fillStyle=i?"#000":"#ffffff",e.fillRect(0,0,128,128);for(let s=0;s<4;s++)for(let r=0;r<4;r++)e.fillStyle=i?(s*7+r*3)%5<3?"#ffe9a8":"#2a2210":"#8fb4d6",e.fillRect(s*32+6,r*32+8,20,16);let n=new In(t);return n.wrapS=n.wrapT=ks,n.colorSpace=ke,n}var Hc=null,cM=c0(!1),hM=c0(!0),uM=(()=>{let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d");t.fillStyle="#8fcf6e",t.fillRect(0,0,128,128);for(let n=0;n<260;n++)t.fillStyle=Math.random()<.5?"rgba(70,140,60,.25)":"rgba(190,235,130,.25)",t.fillRect(Math.random()*128,Math.random()*128,3,3);let e=new In(i);return e.wrapS=e.wrapT=ks,e.colorSpace=ke,e.repeat.set(60,60),e})(),un={box:new gn(1,1,1),cone:new Na(1,1,8),cyl:new At(1,1,1,10),sph:new bn(1,10,8)};for(let i in un)un[i].userData.keep=!0;var Ku=[],nr=[],Gc=[];function kp(i,t,e=1){nr.push([i,Ve(i,t),t,e]),$i.push({x:i,z:t,r:.95*e})}function h0(){rM(),Qr=[],$i=[],Ro=[],Ku.length=0,Jc=[],Ei=null;let i=sM(o0);nM(i);let t=Object.keys(zu),e=x=>{let v=x.slice();for(let M=v.length-1;M>0;M--){let T=i()*(M+1)|0;[v[M],v[T]]=[v[T],v[M]]}return v},n=[...e(t),...e(t),...e(t),...e(t),...e(t),...e(t),...e(t),...e(t),...e(t)].slice(0,160),s=[];for(let x=0;x<4e4&&s.length<n.length;x++){let v=As[i()*As.length|0],M=6.2+i()*2.4,T=6.2+i()*2.4,E=i()*6.28,y=Re/2+3+Math.max(M,T)*1.45+i()*4,S=v[0]+Math.cos(E)*y,I=v[1]+Math.sin(E)*y,C=Math.hypot(S,I);C<34||Math.abs(S)>be-26||Math.abs(I)>be-26||C>be-18||Math.hypot(S-Ae.x,I-Ae.z)<Ae.r+10||Rs(S,I)<Re/2+3+Math.hypot(M,T)+.5||s.some(N=>Math.hypot(N.x-S,N.z-I)<26)||s.push({x:S,z:I,hx:M,hz:T,h:a0(S,I),r:Math.hypot(M,T)+2,cx:v[0],cz:v[1]})}Jc=s,iM(),Hc&&Hc.dispose(),Hc=lM();let r=Si,a=new kn(be*2,be*2,r,r),o=a.attributes.position;for(let x=0;x<o.count;x++)o.setZ(x,Ei[x]);let l=new Float32Array(o.count*3);for(let x=0;x<o.count;x++){let v=Math.max(0,Math.min(1,(Ei[x]+7)/15)),M=.78+.3*v;l[x*3]=M,l[x*3+1]=M,l[x*3+2]=M*(.97+.03*v)}a.setAttribute("color",new Pn(l,3)),a.computeVertexNormals();let c=new kt({map:uM,roughness:1});for(let[x,v,M,T]of[[0,-(be+500),1e3+be*2,1e3],[0,be+500,1e3+be*2,1e3],[-(be+500),0,1e3,be*2],[be+500,0,1e3,be*2]]){let E=new Gt(new kn(M,T),c);E.rotation.x=-Math.PI/2,E.position.set(x,-.03,v),E.receiveShadow=!0,Cn.add(E)}let u=new Gt(a,new kt({map:Hc,roughness:.95,vertexColors:!0}));u.rotation.x=-Math.PI/2,u.receiveShadow=!0,Cn.add(u);{let x=new Gt(new os(Ae.r+1.6,40),new kt({color:"#3fb8ee",roughness:.15,metalness:.1,transparent:!0,opacity:.88}));x.rotation.x=-Math.PI/2,x.position.set(Ae.x,-.9,Ae.z),Cn.add(x),$i.push({x:Ae.x,z:Ae.z,r:Ae.r+.6})}let h={},d=[];s.forEach((x,v)=>{let M=n[v],T=zu[M],E=x.x,y=x.z,S=x.h,I=x.hx*2,C=x.hz*2,N=5+i()*3.5+(i()<.25?3:0);(h[M]=h[M]||[]).push([E,S+N/2-1,y,I,N+2,C]),d.push([E,S+N+.45,y,I+1.2,.9,C+1.2,T.roof],[E+(i()-.5)*I*.4,S+N+1.7,y+(i()-.5)*C*.4,I*.35,1.6,C*.35,T.roof]);let k=oM(T.icon,8);k.position.set(E,S+N+5.2,y),Cn.add(k),Qr.push({x:E,z:y,hx:x.hx,hz:x.hz}),Ro.push({type:M,icon:T.icon,name:T.name,x:x.cx,z:x.cz,bx:E,bz:y})});let f=new Me,m=new Fn,_=new F,p=new F,g=new Ft;for(let x in h){let v=zu[x],M=new kt({color:v.col,roughness:.85,map:cM,emissive:"#ffd98a",emissiveMap:hM,emissiveIntensity:0});M.map.repeat.set(3,2),Ku.push(M);let T=new ki(un.box,M,h[x].length);h[x].forEach((E,y)=>{f.compose(_.set(E[0],E[1],E[2]),m,p.set(E[3],E[4],E[5])),T.setMatrixAt(y,f)}),T.castShadow=T.receiveShadow=!0,T.frustumCulled=!1,Cn.add(T)}{let x=new ki(un.box,new kt({color:"#ffffff",roughness:.8}),d.length);d.forEach((v,M)=>{f.compose(_.set(v[0],v[1],v[2]),m,p.set(v[3],v[4],v[5])),x.setMatrixAt(M,f),x.setColorAt(M,g.set(v[6]))}),x.castShadow=!0,x.frustumCulled=!1,Cn.add(x)}ir=Np(5),ir.position.set(0,0,0),ir.rotation.x=.5,Cn.add(ir),$i.push({x:0,z:0,r:5.8}),jr=new $a("#ffd98a",40,34,1.6),jr.position.set(0,7,4),Cn.add(jr);for(let x=0;x<8;x++){let v=x/8*Math.PI*2+.4;kp(Math.cos(v)*9.5,Math.sin(v)*9.5,.85+i()*.3)}for(let[x,v]of[[-9,-9],[9,-9],[-9,9],[9,9]]){let M=new Gt(un.cyl,new kt({color:"#f2a3c0"}));M.scale.set(1.8,.4,1.8),M.position.set(x*.62,.2,v*.62),Cn.add(M)}for(let x=0,v=0;x<4e4&&v<1500;x++){let M=(i()*2-1)*(be-18),T=(i()*2-1)*(be-18),E=Math.hypot(M,T);E<28||E>be-16||Rs(M,T)<Re/2+5||s.some(y=>Math.hypot(y.x-y.x*0-M,y.z-T)<y.r+4)||(kp(M,T,.8+i()*.7),v++)}for(let x=0;x<220;x++){let v=i()*Math.PI*2,M=be+8+i()*120;Gc.push([Math.cos(v)*M,3.5,Math.sin(v)*M,1.2+i()*.4])}{let x=new Me,v=new Fn,M=new F,T=new F,E=nr.length+Gc.length,y=new ki(un.cyl,new kt({color:"#7a5636"}),Math.max(1,nr.length)),S=new ki(un.cone,new kt({color:"#2f8a4f",roughness:.9}),Math.max(1,E));nr.forEach(([I,C,N,k],X)=>{x.compose(M.set(I,C+k,N),v,T.set(.45*k,2*k,.45*k)),y.setMatrixAt(X,x),x.compose(M.set(I,C+4.2*k,N),v,T.set(2*k,5*k,2*k)),S.setMatrixAt(X,x)}),Gc.forEach(([I,C,N,k],X)=>{x.compose(M.set(I,C,N),v,T.set(2*k,5*k,2*k)),S.setMatrixAt(nr.length+X,x)}),y.count=nr.length,S.count=E,y.castShadow=S.castShadow=!0,y.frustumCulled=S.frustumCulled=!1,Cn.add(y,S),nr.length=0,Gc.length=0}MM(i),VM()}var wi=(()=>{try{return new Set(JSON.parse(localStorage.getItem("rambu.found")||"[]"))}catch{return new Set}})(),u0=()=>{try{localStorage.setItem("rambu.found",JSON.stringify([...wi]))}catch{}},ee=!1,_n={x:0,z:0,h:0,y:0,pt:0,rl:0},Po=[],$n=[];var Gu={};function dM(i){if(!Gu[i.id]){let t=new In(ku(i,256));t.colorSpace=ke,t.anisotropy=4,Gu[i.id]=t}return Gu[i.id]}var sd=i=>(i.userData.keep=!0,i),d0=sd(new At(.1,.12,1,8)),zp=sd(new bn(1,12,10)),Hp=sd(new gn(1,1,1)),f0=new kt({color:"#8d96a3",roughness:.6,metalness:.4}),Gp=new kt({color:"#23272e",roughness:.7}),Eo=new kt({color:"#f4f4f0",roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Ms=(i,t)=>{let e=i.pts[Math.max(0,t-1)],n=i.pts[Math.min(i.pts.length-1,t+1)],s=n[0]-e[0],r=n[1]-e[1],a=Math.hypot(s,r)||1;return[s/a,r/a]},fM=(i,t)=>{let e=i.slice();for(let n=e.length-1;n>0;n--){let s=t()*(n+1)|0;[e[n],e[s]]=[e[s],e[n]]}return e},Vu={r:16724016,y:16764970,g:3073658},vs={r:4857117,y:4866592,g:1919539},p0=21;function eh(i){let t=(Pe+i.off)%p0;return{car:t<9?"g":t<11.5?"y":"r",ped:t>=13&&t<19.5?"g":"r"}}function Vp(i,t,e){i=[].concat(i);let n=i.length,s=new Vt,r=new Gt(d0,f0),a=3+2.3*(n-1);r.scale.set(1,a,1),r.position.y=a/2,s.add(r);let o=[];i.forEach((l,c)=>{let u=new Dr(new zs({map:dM(l),transparent:!0,depthWrite:!1}));u.scale.set(2.3,2.3,1),u.position.y=3.65+2.3*c,u.renderOrder=4,s.add(u),o.push({s:l,x:t,z:e,g:s,sp:u,cool:0})}),s.position.set(t,Ve(t,e),e),Cn.add(s),$i.push({x:t,z:e,r:.5});for(let l of o)Po.push(l);return o}function Wp(i,t,e){if(Math.hypot(i,t)>So-8||Math.hypot(i-Ae.x,t-Ae.z)<Ae.r+3.5||Rs(i,t)<Re/2+.9||Math.hypot(i-ji[0],t-ji[1])<9||Qr.some(n=>Math.abs(n.x-i)<n.hx+1.4&&Math.abs(n.z-t)<n.hz+1.4)||$i.some(n=>Math.hypot(n.x-i,n.z-t)<n.r+1.3)||Po.some(n=>Math.hypot(n.x-i,n.z-t)<e))return!1;for(let n of $n)if(Math.hypot(i-n.x,t-n.z)<7)return!1;return!0}var Ye=Re/2+1.7;function m0(i,t=12,e=22){let n=[];return $e.forEach((s,r)=>{let a=s.pts;for(let o=9;o<a.length-9;o+=2){let l=a[o],c=Math.hypot(l[0],l[1]);if(c<34||c>So-14||Math.hypot(l[0]-ji[0],l[1]-ji[1])<40)continue;let u=Ms(s,o-8),h=Ms(s,o+8);if(u[0]*h[0]+u[1]*h[1]<.994)continue;let d=Ms(s,o);if(Math.abs(Ve(l[0]+d[0]*4,l[1]+d[1]*4)-Ve(l[0]-d[0]*4,l[1]-d[1]*4))/8>.12||Math.hypot(l[0]-Ae.x,l[1]-Ae.z)<Ae.r+8)continue;let m=!0;for(let _=0;_<$e.length&&m;_++)if(_!==r){for(let p of $e[_].pts)if(Math.hypot(p[0]-l[0],p[1]-l[1])<Re/2+e){m=!1;break}}!m||Qr.some(_=>Math.abs(_.x-l[0])<_.hx+t&&Math.abs(_.z-l[1])<_.hz+t)||n.push({x:l[0],z:l[1],tx:d[0],tz:d[1],ri:r})}}),fM(n,i)}function pM(i){let t=[];for(let e of m0(i)){if(t.length>=10)break;t.every(n=>Math.hypot(n.x-e.x,n.z-e.z)>100)&&t.push(e)}return t}function _s(i,t,e,n,s,r,a,o,l,c=.08){let u=n,h=-e,d=Math.max(1,Math.ceil((r-s)/1.2)),f=Math.max(1,Math.ceil((o-a)/1.2)),m=[],_=[];for(let x=0;x<=d;x++)for(let v=0;v<=f;v++){let M=s+(r-s)*x/d,T=a+(o-a)*v/f,E=i+e*M+u*T,y=t+n*M+h*T;m.push(E,Ve(E,y)+c,y)}for(let x=0;x<d;x++)for(let v=0;v<f;v++){let M=x*(f+1)+v,T=M+1,E=M+f+1,y=E+1;_.push(M,E,T,T,E,y)}let p=new Xe;p.setAttribute("position",new he(m,3)),p.setIndex(_),p.computeVertexNormals();let g=new Gt(p,l);return g.receiveShadow=!0,Cn.add(g),g}var mM=new kt({color:"#d93a2f",roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),gM=new kt({color:"#ffcc1a",roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),xM=new kt({color:"#7cc4ff",roughness:.9,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),Xp=["#ff6b6b","#4da3ff","#ffd166","#7bd88f","#c792ea","#ff9f43","#f78fb3"],qp=["#3b5ba9","#2f3a4a","#6b4f3a","#555b66","#7a3d3d"],$u=[];function _M(i){i.nx=-i.tz,i.nz=i.tx,i.was=!1,i.last="",i.nextWalk=5+Math.random()*6,i.peds=[];for(let t=0;t<7;t++){let e=(t-3)*1.08;_s(i.x,i.z,i.tx,i.tz,-1.8,1.8,e-.31,e+.31,Eo)}for(let t of[-1,1])_s(i.x,i.z,i.tx,i.tz,t*3.2-.25,t*3.2+.25,-Re/2+.3,Re/2-.3,Eo);if(i.light){let t=e=>new Zn({color:e});i.mats={r:t(vs.r),y:t(vs.y),g:t(vs.g),pr:t(vs.r),pg:t(vs.g)},[[-5.2,-1,-1],[5.2,1,1]].forEach(([e,n,s])=>{let r=n*(Re/2+1.5),a=i.x+i.tx*e+i.nx*r,o=i.z+i.tz*e+i.nz*r,l=new Vt,c=Math.atan2(s*i.tx,s*i.tz);l.position.set(a,Ve(a,o),o),l.rotation.y=c;let u=new Gt(d0,f0);u.scale.set(1.5,6,1.5),u.position.y=3,l.add(u);let h=new Vt;h.position.y=6.3,h.scale.setScalar(1.25),l.add(h);let d=new Gt(Hp,Gp);d.scale.set(1.3,3.7,.7),h.add(d),[["r",1.2],["y",0],["g",-1.2]].forEach(([_,p])=>{let g=new Gt(zp,i.mats[_]);g.scale.setScalar(.5),g.position.set(0,p,.42),h.add(g)});let f=new Vt;f.position.y=2.7,f.rotation.y=Math.atan2(-n*i.nx,-n*i.nz)-c,l.add(f);let m=new Gt(Hp,Gp);m.scale.set(1.1,2.3,.6),f.add(m),[["pr",.6],["pg",-.6]].forEach(([_,p])=>{let g=new Gt(zp,i.mats[_]);g.scale.setScalar(.38),g.position.set(0,p,.36),f.add(g)}),Cn.add(l),$i.push({x:a,z:o,r:.5})})}[-2.6,.1,2.5].forEach((t,e)=>{let n=S0({npc:!0,shirt:Xp[Math.random()*Xp.length|0],pants:qp[Math.random()*qp.length|0],scale:.5+Math.random()*.08});on.add(n.group),$u.push(n);let s=e%2?1:-1;i.peds.push({k:n,u:t,dir:s,v:-s*Ye,phase:"wait",d0:Math.random()*.8,hold:0,wx:i.x,wz:i.z,up:0})})}function yM(i){if(!i.light)return;let t=eh(i),e=t.car+t.ped;if(e!==i.last){i.last=e;for(let n of["r","y","g"])i.mats[n].color.setHex(t.car===n?Vu[n]:vs[n]);i.mats.pr.color.setHex(t.ped==="r"?Vu.r:vs.r),i.mats.pg.color.setHex(t.ped==="g"?Vu.g:vs.g)}}function MM(i){for(let m of $u)on.remove(m.group);$u.length=0,Po=[],rr=[],Ss=[],$n=pM(i),$n.forEach((m,_)=>{m.light=_%3!==2,m.off=_*7.3,_M(m)});let t=m=>Rn.find(_=>_.id===m),e=(m,_,p)=>[m.x+m.tx*_+m.nx*p,m.z+m.tz*_+m.nz*p],n=(m,_,p,g=9,x)=>{if(!Wp(_,p,g))return null;let v=Vp(x?[t(m),t(x)]:t(m),_,p);return x&&s.add(x),v},s=new Set,r=(m,_)=>(_&&s.add(m),_);$n.forEach(m=>{for(let[_,p]of[[-22,-1],[22,1]]){let g=e(m,_,p*Ye);r("awasorang",n("awasorang",g[0],g[1],9,m.light?"lampu":"sebrang"))}for(let[_,p]of[[-9,-1],[9,1]]){let g=e(m,_,p*Ye);r("sebrang",n("sebrang",g[0],g[1],5))}}),$e.forEach((m,_)=>{if(m.closed)return;let p=m.pts,g=p.length;for(let x of[0,1]){let v=x?g-1:0,M=p[v],T=1e9;for(let it=0;it<$e.length;it++)if(it!==_)for(let Rt of $e[it].pts)T=Math.min(T,Math.hypot(Rt[0]-M[0],Rt[1]-M[1]));if(T>5)continue;let E=x?-1:1,y=it=>{let Rt=0,Ut=v;for(;Rt<it&&Ut+E>=0&&Ut+E<g;)Rt+=Math.hypot(p[Ut+E][0]-p[Ut][0],p[Ut+E][1]-p[Ut][1]),Ut+=E;return p[Ut]},S=y(13),I=Math.hypot(M[0]-S[0],M[1]-S[1])||1,C=(M[0]-S[0])/I,N=(M[1]-S[1])/I,k=N,X=-C;if(Math.hypot(S[0]-ji[0],S[1]-ji[1])<12)continue;let D=S[0]+k*Ye,q=S[1]+X*Ye,Z=n("stop",D,q,4);_s(S[0],S[1],C,N,-.25,.25,.2,Re/2-.2,Eo),rr.push({x:S[0],z:S[1],dx:C,dz:N,lx:k,lz:X,min:99,hold:0,armed:!1,so:Z});let W=y(44),ot=Math.hypot(M[0]-W[0],M[1]-W[1])||1,J=(M[0]-W[0])/ot,nt=(M[1]-W[1])/ot;n("simpang3",W[0]+nt*Ye,W[1]-J*Ye,9,Math.hypot(M[0],M[1])<30?"bundaran":null)}});let a=["anak","licin","polisitidur","klakson","putar","menyempit","jalanrusak","salip","truk","spbu","halte","motor"];$e.forEach((m,_)=>{let p=m.pts,g="kec"+_0[_],x=0;for(let y=1;y<p.length;y++)x+=Math.hypot(p[y][0]-p[y-1][0],p[y][1]-p[y-1][1]);let v=m.closed?Array.from({length:Math.max(1,Math.round(x/520))},(y,S)=>(S+.5)*x/Math.max(1,Math.round(x/520))):[40,x-40,...x>700?[x/2]:[]],M=0,T=0,E=v.slice().sort((y,S)=>y-S);for(let y=1;y<p.length&&T<E.length;y++)if(M+=Math.hypot(p[y][0]-p[y-1][0],p[y][1]-p[y-1][1]),M>=E[T]){T++;let[S,I]=Ms(m,y),C=p[y],N=T%2?1:-1,k=i()<.5?a[i()*a.length|0]:null;r(k,n(g,C[0]-I*N*Ye,C[1]+S*N*Ye,7,k))}});let o=m0(i,6,18).filter(m=>$n.every(_=>Math.hypot(_.x-m.x,_.z-m.z)>45)&&rr.every(_=>Math.hypot(_.x-m.x,_.z-m.z)>40)),l=["parkir","bay","sekolah","berhenti","bay","parkir","sekolah","berhenti","bay","parkir","bay","berhenti","parkir","sekolah"];for(let m of l){let _=o.find(v=>Ss.every(M=>Math.hypot(M.x-v.x,M.z-v.z)>80));if(!_)break;o.splice(o.indexOf(_),1);let p=_.tz,g=-_.tx,x=m==="bay"?7:m==="sekolah"?30:16;if(m==="bay"){let v=Re/2-.8;_s(_.x,_.z,_.tx,_.tz,-x,x,v-1.2,v+1.2,xM,.07);for(let T of[-1,1])_s(_.x,_.z,_.tx,_.tz,T*x-.12,T*x+.12,v-1.2,v+1.2,Eo,.09);for(let T of[-1,1])_s(_.x,_.z,_.tx,_.tz,-x,x,v+T*1.2-.07,v+T*1.2+.07,Eo,.09);let M=[_.x+p*Ye,_.z+g*Ye];r("parkirok",n("parkirok",M[0],M[1],4)),Ss.push({kind:"bay",x:_.x,z:_.z,tx:_.tx,tz:_.tz,lx:p,lz:g,hl:x,v0:v,t:0})}else if(m==="sekolah"){_s(_.x,_.z,_.tx,_.tz,-x,x,Re/2-.3,Re/2,gM,.07);for(let v of[-1,1]){let M=[_.x+_.tx*v*(x-3)+p*Ye,_.z+_.tz*v*(x-3)+g*Ye];r("sekolah",n("sekolah",M[0],M[1],4,"kec20"))}Ss.push({kind:"sekolah",x:_.x,z:_.z,tx:_.tx,tz:_.tz,lx:p,lz:g,hl:x,t:0})}else{_s(_.x,_.z,_.tx,_.tz,-x,x,Re/2-.35,Re/2,mM,.07);for(let v of[-1,1]){let M=[_.x+_.tx*v*(x-2)+p*Ye,_.z+_.tz*v*(x-2)+g*Ye];r(m,n(m,M[0],M[1],4))}Ss.push({kind:m,x:_.x,z:_.z,tx:_.tx,tz:_.tz,lx:p,lz:g,hl:x,t:0})}}let c=[];$e.forEach((m,_)=>{let p=m.pts,g=p.length,x=8;for(let v=x*2;v<g-x*2;v+=3){let M=Ms(m,v-x),T=Ms(m,v+x),E=M[0]*T[1]-M[1]*T[0],y=M[0]*T[0]+M[1]*T[1];Math.abs(E)>.45&&y>0&&!c.some(I=>Math.hypot(I.x-p[v][0],I.z-p[v][1])<70)&&c.push({x:p[v][0],z:p[v][1],i:v,rd:m,cr:E,k:"curve"});let S=(Ve(p[v+x][0],p[v+x][1])-Ve(p[v-x][0],p[v-x][1]))/(2*x*2);Math.abs(S)>.1&&!c.some(I=>Math.hypot(I.x-p[v][0],I.z-p[v][1])<70)&&c.push({x:p[v][0],z:p[v][1],i:v,rd:m,sl:S,k:"slope"})}});for(let m of c.slice(0,14)){let _=m.rd.pts;for(let p of[1,-1]){let g=Vn(m.i-p*14,1,_.length-2),[x,v]=Ms(m.rd,g),M=x*p,T=v*p,E=_[g],y=T,S=-M,I=m.k==="curve"?m.cr*p>0?"tikkiri":"tikkanan":m.sl*p>0?"tanjakan":"turunan";r(I,n(I,E[0]+y*Ye,E[1]+S*Ye,12))}}let u=Rn.filter(m=>!/^kec/.test(m.id)&&!["stop","parkir","berhenti","parkirok","sekolah","lampu","awasorang","sebrang","simpang3","bundaran"].includes(m.id)),h=u.filter(m=>!s.has(m.id)),d=()=>h.length?h.splice(i()*h.length|0,1)[0]:u[i()*u.length|0],f=0;for(let m of[90,60,40,26])for(let _=0;_<3e3&&f<90;_++){let p=i()*$e.length|0,g=$e[p],x=2+(i()*(g.pts.length-4)|0),[v,M]=Ms(g,x),T=i()<.5?-1:1,E=g.pts[x],y=E[0]-M*T*Ye,S=E[1]+v*T*Ye;if(!Wp(y,S,m))continue;let I=d(),C=null;i()<.3&&(C=d(),(C.id===I.id||C.cat===I.cat&&i()<.5)&&(C=null)),Vp(C?[I,C]:I,y,S),f++}}var ju=null;function Yp(){try{let i=speechSynthesis.getVoices();ju=i.find(t=>/^id[-_]/i.test(t.lang))||i.find(t=>/^in[-_]ID/i.test(t.lang))||null}catch{}}"speechSynthesis"in window&&(Yp(),speechSynthesis.onvoiceschanged=Yp);function rd(i){if(!(!ju||ve.muted))try{speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(i);t.lang="id-ID",t.voice=ju,t.rate=.88,t.pitch=1.15,speechSynthesis.speak(t)}catch{}}var Zp=0,g0=-9;function x0(i,t){g0=Pe;let e=Ot("scard"),n=po[i.cat];Ot("scImg").src=mo(i,128),Ot("scCat").textContent=n.n,Ot("scCat").style.background=n.col,Ot("scName").textContent=i.name,Ot("scMean").textContent=i.mean,e.classList.add("show"),clearTimeout(Zp),Zp=setTimeout(()=>e.classList.remove("show"),t?9e3:6500),e._s=i,rd(`${i.name}. ${i.mean}`),wi.has(i.id)||(wi.add(i.id),u0(),Cs(`\u{1F4D6} Rambu baru! ${wi.size}/${Rn.length}`))}function vM(){if(Ai!=="play"||Pe-g0<5)return;let i=ee?9:26,t=Math.sin(U.h),e=Math.cos(U.h);for(let n of Po){if(n.cool>Pe||wi.has(n.s.id))continue;let s=n.x-U.x,r=n.z-U.z,a=Math.hypot(s,r);if(a<i&&(a<8||(s*t+r*e)/a>.6)){n.cool=Pe+60,x0(n.s,!1);break}}}var _0=[70,30,40,40,40,50,50,40],or=100,nh=0,y0=0,Qu=0,Co=!0,rr=[],Ss=[],Ti=40,_o=0,To=!1,wo={},Wu={},td=i=>Math.abs(i)*3.6;function M0(){or=100,nh=0,y0=0,Co=!0;for(let i in wo)delete wo[i];SM()}function SM(){clearTimeout(Qu),Ot("police").classList.remove("on"),Ot("vio").classList.remove("on")}function Mi(i,t,e,n){if(Ai!=="play"||Pe-(wo[i]===void 0?-99:wo[i])<7)return!1;wo[i]=Pe,or=Math.max(0,or-e),nh++,Co=!0;let s=n?Rn.find(a=>a.id===n):null;Ot("vioT").textContent=t;let r=Ot("vioImg");return s?(r.src=mo(s,96),r.style.display="",wi.has(s.id)||(wi.add(s.id),u0())):r.style.display="none",Ot("police").classList.add("on"),Ot("vio").classList.remove("on"),Ot("vio").offsetWidth,Ot("vio").classList.add("on"),ve.init(),ve.siren(!0,"polisi"),clearTimeout(Qu),Qu=setTimeout(()=>{Ot("police").classList.remove("on"),Ot("vio").classList.remove("on"),ve.siren(bs,Ne.opt.siren)},4300),rd("Kamu melanggar lalu lintas. "+t),!0}function Vc(i,t,e){Ai!=="play"||Pe-(Wu[i]===void 0?-99:Wu[i])<8||(Wu[i]=Pe,or=Math.min(100,or+e),y0++,Co=!0,Cs(`\u2705 ${t}${e?" +"+e:""}`),ve.beep(740,.1,"triangle",.2),setTimeout(()=>ve.beep(990,.14,"triangle",.2),100))}var bM=null,EM=[];function TM(){}function v0(){return[]}function wM(){}function AM(){Cs("\u{1F6A6} Patuhi lampu, STOP, zebra cross, batas kecepatan & dilarang parkir!")}function RM(i){for(let t of $n){if(Math.abs(t.x-U.x)>140||Math.abs(t.z-U.z)>140)continue;let e=(Pe+t.off)%p0,n=!1;t.light||Pe>t.nextWalk&&t.peds.every(s=>s.phase==="wait")&&!(Math.hypot(U.x-t.x,U.z-t.z)<50&&Math.abs(U.sp)>2&&!ee)&&(n=!0,t.nextWalk=Pe+11+Math.random()*9);for(let s of t.peds){if(s.phase==="wait")n?(s.phase="walk",s.delay=s.d0):t.light&&e>=13+s.d0&&e<14.2&&(s.phase="walk"),n&&s.phase==="walk"&&(s.hold=s.d0);else if(s.phase==="walk")if(s.hold>0)s.hold-=i;else{let c=t.light&&(e>=19.2||e<2)?3:1;s.v+=s.dir*2.4*c*i,s.k.ph+=i*7,s.dir*s.v>=Ye&&(s.v=s.dir*Ye,s.phase="wait",s.dir=-s.dir)}else s.phase==="down"&&Pe>s.up&&(s.phase="wait",s.k.group.rotation.x=0);let r=t.x+t.tx*s.u+t.nx*s.v,a=t.z+t.tz*s.u+t.nz*s.v,o=s.phase==="walk"&&!(s.hold>0),l=o?Math.sin(s.k.ph)*.8:0;s.k.legL.rotation.x=l,s.k.legR.rotation.x=-l,s.k.armL.rotation.x=-l*.9,s.k.armR.rotation.x=l*.9,s.wx=r,s.wz=a,s.k.group.position.set(r,Ve(r,a)+(o?Math.abs(Math.sin(s.k.ph))*.05:0),a),s.k.group.rotation.y=Math.atan2(t.nx*s.dir,t.nz*s.dir),s.k.group.rotation.x=s.phase==="down"?-1.45:0}}}function CM(i){if(Ai!=="play")return;let t=ee?0:ih/2,e=U.x+Math.sin(U.h)*t,n=U.z+Math.cos(U.h)*t,s=Math.abs(U.sp);for(let r of $n){if(Math.abs(r.x-U.x)>60||Math.abs(r.z-U.z)>60){r.was=!1;continue}let a=e-r.x,o=n-r.z,l=a*r.tx+o*r.tz,c=a*r.nx+o*r.nz,u=Math.abs(c)<Re/2+.4&&Math.abs(l)<3.3;if(u&&!r.was){r.was=!0;let h=r.light?eh(r):{car:"g",ped:"g"};ee?r.light&&h.ped!=="g"?Mi("red"+r.x,"Menyeberang saat lampu pejalan kaki merah",8,"lampu"):r.light&&Vc("gr","Menyeberang saat lampu hijau",2):r.light&&h.car==="r"&&s>.3?Mi("red"+r.x,"Menerobos lampu merah",12,"lampu"):r.peds.some(d=>d.phase==="walk"&&Math.abs(d.v)<Re/2+1.2)&&s>1.5?Mi("yield"+r.x,"Tidak mengalah pada pejalan kaki di zebra cross",10,"sebrang"):r.light&&h.car==="g"&&s>2&&Vc("green","Lewat saat lampu hijau",1)}else u?!ee&&s>1.5&&r.peds.some(h=>h.phase==="walk"&&h.hold<=0&&Math.hypot(h.wx-U.x,h.wz-U.z)<7+s*.4&&Math.abs(h.v)<Re/2+.8)&&Mi("yield"+r.x,"Tidak mengalah pada pejalan kaki di zebra cross",10,"sebrang"):r.was=!1;if(!ee)for(let h of r.peds){if(h.phase!=="walk"||h.hold>0)continue;Math.hypot(h.wx-U.x,h.wz-U.z)<1.5+b0*.5&&s>1&&(h.phase="down",h.up=Pe+3,U.sp*=.3,Mi("hit","Menabrak pejalan kaki!",25,"awasorang"))}}if(ee)Pe-Jp>16&&Rs(U.x,U.z)<Re/2-1&&!$n.some(r=>Math.hypot(U.x-r.x,U.z-r.z)<10)&&(Jp=Pe,Mi("jay","Menyeberang bukan di zebra cross",6,"sebrang"));else{for(let l of rr){let c=e-l.x,u=n-l.z,h=c*l.dx+u*l.dz,d=c*l.lx+u*l.lz,f=Math.abs(d)<Re/2+1;f&&h>-16&&h<0?(l.armed||(l.armed=!0,l.hold=0),s<.4&&h>-9&&(l.hold+=i),l.show=!0):l.armed&&f&&h>=0&&h<9?(l.armed=!1,l.show=!1,l.hold<3?Mi("stop"+l.x,l.hold<.3?"Tidak berhenti di rambu STOP":"Berhenti di rambu STOP kurang dari 3 detik",10,"stop"):Vc("stop","Berhenti di rambu STOP dengan benar",3),l.hold=0):l.armed&&(h<-16.5||h>9||!f)&&(l.armed=!1,l.show=!1,l.hold=0)}let r=j1(U.x,U.z);if(To=r.d<Re/2+6,To){Ti=_0[r.id]||40;for(let l of Ss)l.kind==="sekolah"&&Math.abs(l.x-U.x)<l.hl+5&&Math.abs(l.z-U.z)<l.hl+5&&Math.abs((U.x-l.x)*l.tx+(U.z-l.z)*l.tz)<l.hl&&(Ti=20)}To&&td(U.sp)>Ti*1.1+3?(_o+=i,_o>.5&&(Mi("speed",`Melebihi batas kecepatan ${Ti} km/jam`,6,"kec"+Ti),_o=.7)):_o=Math.max(0,_o-i*2);let a=s<.3,o=Rs(U.x,U.z);for(let l of Ss){if(Math.abs(l.x-U.x)>40||Math.abs(l.z-U.z)>40){l.t=0;continue}let c=U.x-l.x,u=U.z-l.z,h=c*l.tx+u*l.tz,d=c*l.lx+u*l.lz;if(l.kind!=="sekolah")if(l.kind==="bay"){let f=Math.abs(h)<l.hl-.8&&Math.abs(d-l.v0)<1.6;f&&a?(l.t+=i,l.t>2&&(Vc("bay","Parkir rapi di tempat parkir",5),l.t=-6)):!f&&l.t>-5&&(l.t=0)}else{let f=Math.abs(h)<l.hl&&o<Re/2+3.5;f&&a?(l.t+=i,l.t>(l.kind==="parkir"?2.5:1.2)&&(Mi("z"+l.x,l.kind==="parkir"?"Parkir di area dilarang parkir":"Berhenti di area dilarang berhenti",8,l.kind),l.t=-4)):!f&&l.t>-3&&(l.t=0)}}}}var Jp=-99;function PM(){Co&&(Co=!1,Ot("lvl").textContent=`\u2B50 ${or} poin`,Ot("stars").textContent=`\u{1F6A8} ${nh}`,Ot("obj").textContent="");let i=Ot("spd"),t=Math.round(td(U.sp)),e=!ee&&To&&t>Ti*1.1+3;i.firstElementChild.textContent=ee?Math.round(td(U.sp)):t,i.classList.toggle("over",e);let n=Ot("lim");ee||!To?n.style.display="none":(n.style.display="",n._n!==Ti&&(n._n=Ti,n.src=mo(Rn.find(s=>s.id==="kec"+Ti),96)))}function IM(){let i=Ot("tlight"),t=null,e=1e9;for(let a of rr)if(a.show&&a.armed&&!ee){i.className="show "+(a.hold>=3?"g":"r"),i.textContent=a.hold>=3?"\u2705 Boleh jalan":"\u{1F6D1} STOP \u2014 tahan "+Math.ceil(3-a.hold)+" dtk";return}for(let a of $n){if(!a.light)continue;let o=Math.hypot(U.x-a.x,U.z-a.z);o<e&&(e=o,t=a)}if(!t||e>60||Ai==="win"){i.classList.remove("show");return}let n=eh(t),s=ee?n.ped:n.car,r=ee?s==="g"?["\u{1F7E2}","Boleh seberang"]:["\u{1F534}","Tunggu"]:s==="g"?["\u{1F7E2}","Jalan"]:s==="y"?["\u{1F7E1}","Hati-hati"]:["\u{1F534}","Berhenti"];i.className="show "+s,i.textContent=`${r[0]} ${r[1]}`}function S0(i={}){let t=new Vt,e=m=>new kt({color:m,roughness:.8}),n=e("#f1c9a0"),s=e(i.shirt||"#ff6b6b"),r=e(i.pants||"#3b5ba9"),a=e("#2b1d16"),o=e("#ffd166"),l=e("#f4f4f4"),c=(m,_,p,g,x,v,M,T,E)=>{let y=new Gt(_,p);return y.position.set(g,x,v),y.scale.set(M,T,E),y.castShadow=!0,m.add(y),y};c(t,un.box,s,0,1.55,0,.9,1,.55),c(t,un.sph,n,0,2.55,0,.5,.52,.5),c(t,un.sph,a,0,2.72,-.06,.54,.4,.54),c(t,un.box,o,0,1.6,-.45,.7,.8,.3),c(t,un.sph,e("#222"),-.17,2.6,.42,.06,.06,.06),c(t,un.sph,e("#222"),.17,2.6,.42,.06,.06,.06);let u=m=>{let _=new Vt;return _.position.set(m,1.05,0),c(_,un.box,r,0,-.45,0,.34,.9,.34),c(_,un.box,l,0,-.95,.08,.38,.2,.55),t.add(_),_},h=m=>{let _=new Vt;return _.position.set(m,1.95,0),c(_,un.box,s,0,-.2,0,.24,.5,.24),c(_,un.box,n,0,-.62,0,.2,.36,.2),t.add(_),_},d={group:t,legL:u(-.22),legR:u(.22),armL:h(-.58),armR:h(.58),ph:0},f=new Gt(new Xa(1.5,1.9,32),new Zn({color:"#38bdf8",transparent:!0,opacity:.85,side:Tn,depthWrite:!1}));return f.rotation.x=-Math.PI/2,f.position.y=.12,i.npc||t.add(f),t.scale.setScalar(i.scale||.56),d}var Gn=S0();on.add(Gn.group);Gn.group.visible=!1;var Ne=new kc;on.add(Ne.group);var lr=new Ka("#fff0c8",0,46,.62,.55,1.2);lr.position.set(0,1.4,1.5);lr.target.position.set(0,0,14);Ne.group.add(lr,lr.target);var ih=4.6,b0=1.9,ws=0,Zi=1,E0=[{o:0,r:1.3}],bs=!1;function T0(){Ne.group.scale.setScalar(1),Ne.group.rotation.set(0,0,0),Ne.group.position.set(0,0,0),Ne.group.updateMatrixWorld(!0);let i=new Yn().setFromObject(Ne.body),t=i.max.z-i.min.z,e=i.max.x-i.min.x;Zi=Math.min(1,5.2/t,2.7/e),Ne.group.scale.setScalar(Zi),ih=t*Zi,b0=e*Zi;let n=t*Zi,s=e*Zi,r=Math.max(.9,s/2*.95),a=(i.max.z+i.min.z)/2*Zi,o=Math.max(0,n/2-r);E0=o<.3?[{o:a,r}]:[{o:a-o,r},{o:a,r},{o:a+o,r}],lr.position.set(0,1.4/Zi,i.max.z-.3)}function ad(i,t){ws=i,Ne.setType(wn[i].id),T0(),bs=!1,ve.siren(!1),Ot("btnSiren").classList.remove("on");try{localStorage.setItem("rambu.veh",wn[i].id)}catch{}qM(),DM(),Ro.length&&(ee||sh(),void 0)}var LM=["#ee8b86","#f6b27e","#f7da7a","#8fcf9e","#7cc9d4","#86b6ec","#b69be0","#f2a3c0","#f6f3ec","#a9b9ba","#555b66","#b2d57a"];function w0(){ve.init(),Ne.opt.siren==="none"&&(Ne.set("siren","kuning"),T0(),Cs("Sirine dipasang \u{1F6A8}")),bs=!bs,ve.siren(bs,Ne.opt.siren),Ot("btnSiren").classList.toggle("on",bs)}function DM(){let i=Ot("feats");i.innerHTML="";let t=(Ne.def.feats||[]).map((e,n)=>({f:e,i:n})).filter(e=>e.f.id!=="spray");Ot("featsSec").style.display=t.length?"":"none",t.forEach(({f:e,i:n})=>{let s=document.createElement("button");s.className="pb",s.innerHTML=`<span class="e">${e.icon}</span><span class="t">${e.name.split(" / ")[0].replace(/ \/.*/,"")}</span>`,s.addEventListener("click",()=>{ve.init();let r=Ne.toggle(n);e.id==="music"&&ve.jingle(!!Ne.st.music),s.classList.toggle("on",Ne.featOn(n)),r&&Cs(r)}),i.appendChild(s)})}var U={x:0,z:0,y:0,h:0,sp:0,steer:0,pt:0,rl:0},vi=0,yo=0,ar=0,Ai="play",NM=0,Kp=!1,Pe=0,Es=!1,Ts=1,$c=0,jc=0,$p=0,Ao=0,Wn={},Ji={x:0,y:0};function sh(){U.h=qc;let i=Math.cos(qc),t=-Math.sin(qc);U.x=ji[0]+i*Re/4,U.z=ji[1]+t*Re/4,U.y=Ve(U.x,U.z),vi=U.y+3,U.pt=0,U.rl=0,U.sp=0,U.steer=0,U.gas=0,yo=U.h,$c=U.x,jc=U.z}function od(i=!0){i&&(o0=Math.random()*1e9|0),ee&&(ee=!1,document.body.classList.remove("walk","mdWalk"),Gn.group.visible=!1,Ot("mdDrive").classList.add("on"),Ot("mdWalk").classList.remove("on"),Ot("btnMode").querySelector(".e").textContent="\u{1F697}"),h0(),sh(),Ki.length=0,bi.count=0,M0()}function UM(){let i=(Wn.KeyD||Wn.ArrowRight?1:0)-(Wn.KeyA||Wn.ArrowLeft?1:0),t=(Wn.KeyS||Wn.ArrowDown?1:0)-(Wn.KeyW||Wn.ArrowUp?1:0);return!i&&!t&&(i=Ji.x,t=Ji.y,Math.abs(i)<.12&&(i=0),Math.abs(t)<.12&&(t=0)),[i,t]}var FM=[{o:0,r:.5}],A0={balap:38,mobil:27,polisi:33,jeep:24,bus:19,truk:18,pemadam:20,ambulans:27,traktor:9,ekskavator:7,molen:16,derek:20,angkot:21,bustingkat:18,pickup:25,sampah:15,eskrim:20},OM={balap:11,mobil:7.5,polisi:9,bus:3.6,truk:3.2,pemadam:3.8,ambulans:6,traktor:3,ekskavator:2.5,molen:3,derek:4,angkot:5,bustingkat:3.4,pickup:6,sampah:3.2,eskrim:5,jeep:6.5};function BM(i){let t=0,e=0;Ai==="play"&&([t,e]=UM());let n=Vn(-e,-1,1),s=Vn(t,-1,1),r=wn[ws].id;if(U.gas=n,ee){let c=n>0?3.4*n:n*1.5;U.sp+=(c-U.sp)*Math.min(1,7*i),U.h-=s*2.7*i,U.steer=0}else{let c=A0[r]||24,u=OM[r]||6,h=Rs(U.x,U.z)>Re/2+2.4,d=c*(h?.5:1),f=Math.sin(U.h),m=Math.cos(U.h),_=Vn((Ve(U.x+f*2.5,U.z+m*2.5)-Ve(U.x-f*2.5,U.z-m*2.5))/5,-.4,.4),p;n>.05?p=u*n*Vn(1-U.sp/d,-.5,1):n<-.05?p=U.sp>.4?17*n:-u*.5*-n*Vn(1+U.sp/(d*.28),0,1):p=-Math.sign(U.sp)*(1.5+.011*U.sp*U.sp),p-=9.8*.55*_,U.sp>d&&(p-=8),h&&n<=.05&&(p-=Math.sign(U.sp)*2.5);let g=U.sp;U.sp+=p*i,n>-.05&&n<.05&&(Math.abs(U.sp)<.3||g*U.sp<0)&&(U.sp=0),U.sp<-d*.28&&(U.sp=-d*.28);let x=ys(.62,.09,Vn(Math.abs(U.sp)/30,0,1));U.steer+=(s-U.steer)*Math.min(1,8*i),U.h-=U.sp/Math.max(2.4,ih*.62)*Math.tan(U.steer*x)*i}Math.abs(U.sp)>.3&&(Kp=!0);let a=Math.max(1,Math.ceil(Math.abs(U.sp)*i/.35)),o=i/a,l=0;for(let c=0;c<a;c++){U.x+=Math.sin(U.h)*U.sp*o,U.z+=Math.cos(U.h)*U.sp*o;for(let u=0;u<2;u++)for(let h of ee?FM:E0){let d=U.x+Math.sin(U.h)*h.o,f=U.z+Math.cos(U.h)*h.o;for(let m of Qr){if(Math.abs(m.x-d)>m.hx+4||Math.abs(m.z-f)>m.hz+4)continue;let _=Vn(d,m.x-m.hx,m.x+m.hx),p=Vn(f,m.z-m.hz,m.z+m.hz),g=d-_,x=f-p,v=Math.hypot(g,x);if(v<h.r){v<1e-4&&(g=U.x-m.x,x=U.z-m.z,v=Math.hypot(g,x)||1);let M=h.r-v+.001;U.x+=g/v*M,U.z+=x/v*M,l=Math.max(l,M)}}if(ee)for(let m of[-1.3,1.3]){let _=_n.x+Math.sin(_n.h)*m,p=_n.z+Math.cos(_n.h)*m,g=d-_,x=f-p,v=Math.hypot(g,x),M=h.r+1.2;if(v<M&&v>1e-4){let T=M-v+.001;U.x+=g/v*T,U.z+=x/v*T}}for(let m of $i){if(Math.abs(m.x-d)>5||Math.abs(m.z-f)>5)continue;let _=d-m.x,p=f-m.z,g=Math.hypot(_,p),x=h.r+m.r;if(g<x&&g>1e-4){let v=x-g+.001;U.x+=_/g*v,U.z+=p/g*v,l=Math.max(l,v)}}}}{let c=Math.hypot(U.x,U.z);c>So&&(U.x*=So/c,U.z*=So/c,l=Math.max(l,.05),U.sp*=.9)}l>.02&&(U.sp>5&&Pe-$p>.35&&(ve.thud(U.sp/25),$p=Pe),U.sp*=Math.exp(-5*i)),Kp&&Ai==="play"&&(NM+=i)}var R0=360,Ki=[],bi=new ki(new bn(.22,6,5),new Zn({color:"#ffffff"}),R0);bi.count=0;bi.frustumCulled=!1;on.add(bi);var kM=new Ft;function zM(i,t,e,n,s,r,a,o,l=1,c=12){Ki.length<R0&&Ki.push({x:i,y:t+Ve(i,e),z:e,vx:n,vy:s,vz:r,life:a,max:a,c:new Ft(o),s:l,g:c})}function HM(i,t,e){let n=Math.random();for(let s=0;s<36;s++){let r=Math.random()*Math.PI*2,a=Math.acos(2*Math.random()-1),o=6+Math.random()*7,l=kM.setHSL((n+Math.random()*.12)%1,.9,.62).getStyle();zM(i,t,e,Math.sin(a)*Math.cos(r)*o,Math.cos(a)*o*.8+4,Math.sin(a)*Math.sin(r)*o,1.3+Math.random()*.8,l,1.1)}}function GM(i){for(let t=Ki.length-1;t>=0;t--){let e=Ki[t];e.life-=i,e.life<=0?Ki.splice(t,1):(e.vy-=e.g*i,e.x+=e.vx*i,e.y=Math.max(.05,e.y+e.vy*i),e.z+=e.vz*i)}bi.count=Ki.length,Ki.forEach((t,e)=>{xo.position.set(t.x,t.y,t.z),xo.rotation.set(0,0,0),xo.scale.setScalar(t.s*Math.max(.15,Math.min(1,t.life/t.max*1.5))),xo.updateMatrix(),bi.setMatrixAt(e,xo.matrix),bi.setColorAt(e,t.c)}),Ki.length&&(bi.instanceMatrix.needsUpdate=!0,bi.instanceColor&&(bi.instanceColor.needsUpdate=!0))}var Xu=0;var Qc=Ot("mini"),xe=Qc.getContext("2d"),Yc=document.createElement("canvas");function VM(){Yc.width=Yc.height=512;let t=Yc.getContext("2d"),e=512/(be*2),n=512/2,s=t.createImageData(512,512);for(let a=0;a<512;a++)for(let o=0;o<512;o++){let l=(o-n)/e,c=(a-n)/e,u=Ve(l,c),h=Math.max(0,Math.min(1,(u+10)/22)),d=(a*512+o)*4;s.data[d]=120+h*90,s.data[d+1]=190+h*26-(1-h)*30,s.data[d+2]=96+h*70,s.data[d+3]=255}t.putImageData(s,0,0),t.lineJoin="round",t.lineCap="round";let r=(a,o)=>{t.beginPath(),a.forEach((l,c)=>c?t.lineTo(n+l[0]*e,n+l[1]*e):t.moveTo(n+l[0]*e,n+l[1]*e)),o&&t.closePath()};t.strokeStyle="#eef0f2",t.lineWidth=Re*e*1.9+2;for(let a of $e)r(a.pts,a.closed),t.stroke();t.strokeStyle="#5e6f7d",t.lineWidth=Re*e*1.9;for(let a of $e)r(a.pts,a.closed),t.stroke();Ae&&(t.fillStyle="#4cc0f0",t.beginPath(),t.arc(n+Ae.x*e,n+Ae.z*e,(Ae.r+1.5)*e,0,7),t.fill()),t.font="24px sans-serif",t.textAlign="center",t.textBaseline="middle";for(let a of Ro)t.fillText(a.icon,n+a.bx*e,n+a.bz*e);t.fillText("\u{1F3A1}",n,n),Qc.width=Qc.height=512}function WM(){let i=Qc.width,t=i/(be*2),e=i/2;xe.clearRect(0,0,i,i),xe.drawImage(Yc,0,0),xe.font="16px sans-serif",xe.textAlign="center",xe.textBaseline="middle";for(let s of $n)xe.fillText("\u{1F993}",e+s.x*t,e+s.z*t);for(let s of rr)xe.fillStyle="#d62828",xe.beginPath(),xe.arc(e+s.x*t,e+s.z*t,3,0,7),xe.fill();let n=v0();for(let s of n)xe.fillStyle=Ao>0&&Math.sin(Pe*10)>0?"#ffffff":"#ffd166",xe.beginPath(),xe.arc(e+s.x*t,e+s.z*t,7,0,7),xe.fill(),xe.strokeStyle="#1b2a44",xe.lineWidth=1.5,xe.stroke();if(Ao>0&&n.length){let s=n[0],r=1e9;for(let a of n){let o=Math.hypot(a.x-U.x,a.z-U.z);o<r&&(r=o,s=a)}xe.strokeStyle="#4de1ff",xe.lineWidth=2,xe.setLineDash([4,3]),xe.beginPath(),xe.moveTo(e+U.x*t,e+U.z*t),xe.lineTo(e+s.x*t,e+s.z*t),xe.stroke(),xe.setLineDash([])}xe.fillStyle="#ff6b6b",xe.beginPath(),xe.arc(e+U.x*t,e+U.z*t,7,0,7),xe.fill(),xe.strokeStyle="#fff",xe.lineWidth=2,xe.beginPath(),xe.moveTo(e+U.x*t,e+U.z*t),xe.lineTo(e+U.x*t+Math.sin(U.h)*16,e+U.z*t+Math.cos(U.h)*16),xe.stroke()}var jp=0;function Cs(i){let t=Ot("toast");t.textContent=i,t.classList.add("show"),clearTimeout(jp),jp=setTimeout(()=>t.classList.remove("show"),1700)}function XM(){wn.forEach((i,t)=>{let e=document.createElement("button");e.className="vt",e.innerHTML=`<span class="e">${i.icon}</span>${i.name}`,e.addEventListener("click",()=>{ad(t),ee||sh()}),Ot("vlist").appendChild(e)}),LM.forEach(i=>{let t=document.createElement("button");t.className="sw",t.style.background=i,t.addEventListener("click",()=>{Ne.set("paint",i)}),Ot("vpaint").appendChild(t)})}function Io(i){if(i!==ee){if(ee=i,document.body.classList.toggle("walk",i),document.body.classList.toggle("mdWalk",i),i){_n={x:U.x,z:U.z,h:U.h,y:U.y,pt:U.pt,rl:U.rl};let t=Math.cos(U.h),e=-Math.sin(U.h);U.x+=t*3.4,U.z+=e*3.4,U.sp=0,ve.horn(!1),ve.siren(!1),bs=!1,Ot("btnSiren").classList.remove("on")}else U.x=_n.x,U.z=_n.z,U.h=_n.h,U.sp=0,U.pt=_n.pt,U.rl=_n.rl,$c=U.x,jc=U.z;Ot("mdDrive").classList.toggle("on",!i),Ot("mdWalk").classList.toggle("on",i),Ot("btnMode").querySelector(".e").textContent=i?"\u{1F6B6}":"\u{1F697}",Cs(i?"\u{1F6B6} Sekarang berjalan kaki":"\u{1F697} Kembali ke kendaraan")}}function ld(){let i=Ot("bookGrid");i.innerHTML="",Ot("bookCnt").textContent=`${wi.size} dari ${Rn.length} rambu dikenal`;for(let t of Object.keys(po)){let e=document.createElement("h3");e.textContent=po[t].n,e.style.borderColor=po[t].col,i.appendChild(e);let n=document.createElement("div");n.className="brow",i.appendChild(n),Rn.filter(s=>s.cat===t).forEach(s=>{let r=document.createElement("button"),a=wi.has(s.id);r.className="btile"+(a?"":" lock"),r.innerHTML=a?`<img src="${mo(s,96)}" alt=""><span>${s.name}</span>`:"<i>\u2754</i><span>Belum ketemu</span>",r.addEventListener("click",()=>{ve.init(),a&&(Ot("book").classList.remove("show"),x0(s,!0))}),n.appendChild(r)})}Ot("book").classList.add("show")}function qM(){[...Ot("vlist").children].forEach((i,t)=>i.classList.toggle("sel",t===ws))}function YM(i){ta(!0)}function C0(){ar=(ar+1)%3,Cs("\u{1F3A5} "+["Kamera belakang (jauh)","Kamera belakang (dekat)","Dari dalam "+(ee?"pandangan":"kendaraan")][ar])}function P0(){Es=!Es,Ot("btnOv").classList.toggle("on",Es)}function I0(){ve.setMuted(!ve.muted),Ot("btnMute").querySelector(".e").textContent=ve.muted?"\u{1F507}":"\u{1F50A}"}function ta(i){let t=Ot("side"),e=i===void 0?t.classList.contains("closed"):i;t.classList.toggle("closed",!e),document.body.classList.toggle("pclosed",!e),Ot("btnPanel").classList.toggle("hide",e)}Ot("closePanel").addEventListener("click",()=>ta(!1));var Qn=(i,t)=>{Ot(""+i).addEventListener("click",e=>{e.preventDefault(),ve.init(),t()})},L0=i=>{let t=n=>{n.preventDefault(),n.stopPropagation(),ve.init(),ve.horn(!0,wn[ws].id),i.classList.add("down");try{i.setPointerCapture(n.pointerId)}catch{}},e=()=>{ve.horn(!1),i.classList.remove("down")};i.addEventListener("pointerdown",t),i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),i.addEventListener("lostpointercapture",e)};L0(Ot("btnHorn"));L0(Ot("tHorn"));Qn("btnSiren",w0);Qn("btnHint",C0);Qn("btnOv",P0);Qn("btnNew",()=>od());Qn("btnRetry",()=>M0());Qn("btnMute",I0);Qn("mdDrive",()=>Io(!1));Qn("mdWalk",()=>Io(!0));Qn("btnMode",()=>Io(!ee));Qn("btnBook",ld);Qn("btnBook2",ld);Qn("bookX",()=>Ot("book").classList.remove("show"));Ot("scard").addEventListener("click",i=>{if(i.target.id==="scSpeak"&&Ot("scard")._s){ve.init();let t=Ot("scard")._s;rd(`${t.name}. ${t.mean}`)}else Ot("scard").classList.remove("show")});Ot("btnPanel").addEventListener("click",()=>ta());[...document.querySelectorAll("[data-tod]")].forEach(i=>i.addEventListener("click",()=>{ve.init(),th(i.dataset.tod)}));addEventListener("keydown",i=>{i.repeat&&i.code!=="KeyH"||(ve.init(),Wn[i.code]=!0,["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i.code)&&i.preventDefault(),i.code==="KeyH"?ve.horn(!0,wn[ws].id):i.code==="KeyV"?YM():i.code==="KeyO"?P0():i.code==="KeyT"||i.code==="KeyC"?C0():i.code==="KeyK"?Io(!ee):i.code==="KeyB"?ld():i.code==="KeyN"?od():i.code==="KeyM"?I0():i.code==="KeyL"?w0():i.code==="KeyG"?ta():["Digit1","Digit2","Digit3","Digit4"].includes(i.code)&&th(["pagi","siang","sore","malam"][+i.code.slice(5)-1]))});addEventListener("keyup",i=>{Wn[i.code]=!1,i.code==="KeyH"&&ve.horn(!1)});addEventListener("blur",()=>{for(let i in Wn)Wn[i]=!1;ve.horn(!1)});{let i=Ot("joy"),t=Ot("joyBase"),e=Ot("joyKnob"),n=null,s=a=>{let o=t.getBoundingClientRect(),l=o.width/2,c=a.clientX-(o.left+l),u=a.clientY-(o.top+l),h=Math.hypot(c,u),d=l*.9;h>d&&(c*=d/h,u*=d/h),e.style.transform=`translate(${c}px,${u}px)`;let f=c/d,m=u/d,_=Math.hypot(f,m);if(_<.16)Ji.x=Ji.y=0;else{let p=Math.min(1,(_-.16)/.6)/_;Ji.x=f*p,Ji.y=m*p}},r=a=>{a.pointerId===n&&(n=null,Ji.x=Ji.y=0,e.style.transform="",i.classList.remove("on"))};i.addEventListener("pointerdown",a=>{if(n===null){a.preventDefault(),a.stopPropagation(),ve.init(),n=a.pointerId;try{i.setPointerCapture(n)}catch{}i.classList.add("on"),s(a)}}),i.addEventListener("pointermove",a=>{a.pointerId===n&&(a.preventDefault(),s(a))}),i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r),i.addEventListener("lostpointercapture",r)}{let i=new Map,t=0,e=()=>{let s=[...i.values()];return Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y)};er.addEventListener("pointerdown",s=>{ve.init(),i.set(s.pointerId,{x:s.clientX,y:s.clientY});try{er.setPointerCapture(s.pointerId)}catch{}i.size===2&&(t=e())}),er.addEventListener("pointermove",s=>{let r=i.get(s.pointerId);if(r&&(r.x=s.clientX,r.y=s.clientY,i.size>=2)){let a=e();t>0&&a>0&&(Ts=Vn(Ts*(t/a),.45,2.4)),t=a}});let n=s=>i.delete(s.pointerId);er.addEventListener("pointerup",n),er.addEventListener("pointercancel",n),er.addEventListener("wheel",s=>{Ts=Vn(Ts*(1+s.deltaY*.001),.45,2.4)},{passive:!0})}(matchMedia("(pointer:coarse)").matches||matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0||"ontouchstart"in window)&&document.body.classList.add("touch");var Qp=new F,$r=new F,oE=new F;var t0=performance.now(),Wc=0,qu=0,Yu=0,D0=!0;function N0(i){if(!D0)return;requestAnimationFrame(N0);let t=Math.min(.05,(i-t0)/1e3);if(t0=i,Pe+=t,U0(t),ci.render(on,hn),Wc+=t,qu++,Wc>1.2){let e=qu/Wc;Wc=0,qu=0,e<40&&Yi>.6?(Yi=Math.max(.6,Yi-.15),ci.setPixelRatio(Yi),Zc()):e>57&&Yi<Zu&&(Yi=Math.min(Zu,Yi+.1),ci.setPixelRatio(Yi),Zc())}}function U0(i){BM(i),vM(),CM(i),RM(i),s0(Math.min(1,2.2*i));for(let n of $n)yM(n);{let n=Ve(U.x,U.z);U.y=U.y+(n-U.y)*Math.min(1,14*i);let s=Math.sin(U.h),r=Math.cos(U.h),a=Math.cos(U.h),o=-Math.sin(U.h),l=Math.atan2(Ve(U.x+s*1.8,U.z+r*1.8)-Ve(U.x-s*1.8,U.z-r*1.8),3.6),c=Math.atan2(Ve(U.x+a*1.2,U.z+o*1.2)-Ve(U.x-a*1.2,U.z-o*1.2),2.4);if(ee||(U.pt+=(l-U.pt)*Math.min(1,9*i),U.rl+=(c-U.rl)*Math.min(1,9*i)),ee){Ne.group.position.set(_n.x,_n.y,_n.z),Ne.group.rotation.order="YXZ",Ne.group.rotation.set(-_n.pt,_n.h,_n.rl),Gn.ph+=U.sp*i*2.6;let u=Math.sin(Gn.ph)*.8*Math.min(1,U.sp/2.5);Gn.legL.rotation.x=u,Gn.legR.rotation.x=-u,Gn.armL.rotation.x=-u*.9,Gn.armR.rotation.x=u*.9,Gn.group.position.set(U.x,U.y+Math.abs(Math.sin(Gn.ph))*.1*Math.min(1,U.sp/2.5),U.z),Gn.group.rotation.y=U.h}else Ne.group.position.set(U.x,U.y,U.z),Ne.group.rotation.order="YXZ",Ne.group.rotation.set(-U.pt,U.h,U.rl)}Ne.update(i,ee?0:U.sp,ee?0:-U.steer,Pe,bs,le.night>.5,!1),ve.ready&&ve.engine(ee?0:Math.abs(U.sp)/((A0[wn[ws].id]||24)*.63),ee?0:U.gas>.05?1:.25,!1,wn[ws].id);for(let n of Ku)n.emissiveIntensity=le.night*.9;for(let n of EM){let s=n.userData;s.sp&&(s.sp.position.y=5.4+Math.sin(Pe*3+n.position.x)*.5);let r=1+.05*Math.sin(Pe*4)+(Ao>0?.12*Math.sin(Pe*12):0);s.ring.scale.setScalar(r),s.beam.material.opacity=.16+.06*Math.sin(Pe*4)}ir&&ir.userData.update(i,Pe,Ai==="win"),Ai==="win"&&(Xu-=i,Xu<=0&&(Xu=.35,HM((Math.random()-.5)*30,10+Math.random()*8,(Math.random()-.5)*30))),GM(i),Ao>0&&(Ao-=i),$c=ys($c,U.x,Math.min(1,6*i)),jc=ys(jc,U.z,Math.min(1,6*i)),yo+=Z1(U.h-yo)*Math.min(1,5*i);let t=ar===2;Ne.group.visible=ee||!t,Gn.group.visible=ee&&!t,document.body.classList.toggle("fpv",t&&!ee&&!Es);let e=58+Vn(Math.abs(U.sp)/32,0,1)*13;if(Es){let n=innerWidth/innerHeight<.85,s=be*2*(n?1.55:1.15)*Ts;e=42,vi+=(0-vi)*Math.min(1,3*i),Qp.set(0,s,s*.12),hn.position.lerp(Qp,Math.min(1,7*i)),$r.set(0,0,0),hn.lookAt($r)}else if(t){let n=ee?1.45:["bus","bustingkat","truk","molen","sampah","pemadam","derek","ekskavator"].includes(wn[ws].id)?2.4:1.35,s=Math.sin(U.h),r=Math.cos(U.h);vi+=(U.y+n-vi)*Math.min(1,14*i),hn.position.set(U.x+s*(ee?.3:.5),vi,U.z+r*(ee?.3:.5)),$r.set(U.x+s*30,Ve(U.x+s*30,U.z+r*30)+1.3+(vi-U.y-n),U.z+r*30),hn.lookAt($r)}else{let n=[Math.sin(yo),Math.cos(yo)],s=Math.max(1,ih/4.6),r=ar===1,a=(ee?4.6:(r?6.8:10.5)*s)*Ts,o=(ee?2.4:(r?3:4.6)*Math.sqrt(s))*Ts,l=U.x-n[0]*a,c=U.z-n[1]*a,u=Math.max(U.y+o,Ve(l,c)+1.2);vi+=(u-vi)*Math.min(1,9*i),hn.position.set(l,vi,c);let h=ee?5:12;$r.set(U.x+n[0]*h,Math.max(U.y+(ee?1.1:1.3),Ve(U.x+n[0]*h,U.z+n[1]*h)+.8),U.z+n[1]*h),hn.lookAt($r)}Math.abs(hn.fov-e)>.05&&(hn.fov+=(e-hn.fov)*Math.min(1,4*i),hn.updateProjectionMatrix()),on.fog.near=Es?700:220,on.fog.far=Es?1400:640,jn.position.set(U.x+le.sp.x,U.y+le.sp.y,U.z+le.sp.z),jn.target.position.set(U.x,U.y,U.z),jn.target.updateMatrixWorld(),nd.position.copy(hn.position),IM(),PM(),Yu-=i,Yu<=0&&(Yu=.08,WM())}XM();var F0=null,ed=null;try{F0=localStorage.getItem("rambu.veh"),ed=localStorage.getItem("rambu.tod")}catch{}h0();ad(Math.max(0,wn.findIndex(i=>i.id===F0)));th(id[ed]?ed:"siang",!0);innerWidth<760&&ta(!1);sh();hn.position.set(U.x-Math.sin(U.h)*10,U.y+5,U.z-Math.cos(U.h)*10);Ot("loading").classList.add("hide");Cs("\u{1F6A6} Free play! Patuhi rambu & lampu lalu lintas");requestAnimationFrame(N0);window.__game={get stops(){return rr},get zones(){return Ss},get score(){return or},get vioN(){return nh},get camMode(){return ar},set camMode(i){ar=i},violate:Mi,get curLim(){return Ti},get RSAMP(){return As},get ROADS(){return $e},get WORLD(){return be},hAt:Ve,roadDist:Rs,P:U,scene:on,camera:hn,renderer:ci,step:U0,veh:Ne,keys:Wn,joy:Ji,get M(){return bM},get boxes(){return Qr},get solids(){return $i},get places(){return Ro},get state(){return Ai},setVehicle:ad,newCity:od,startMission:TM,get simT(){return Pe},set simT(i){Pe=i},setMode:Io,openQuiz:wM,get crossings(){return $n},get signObjs(){return Po},SIGNS:Rn,FOUND:wi,lightState:eh,get walking(){return ee},applyTod:th,showHint:AM,stop(){D0=!1},render(){ci.render(on,hn)},VEHICLES:wn,get vScale(){return Zi},set overview(i){Es=i},set zoom(i){Ts=i},togglePanel:ta,activeTargets:v0};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
