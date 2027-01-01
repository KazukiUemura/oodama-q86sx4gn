(()=>{var od=Object.defineProperty;var ld=(e,t)=>{for(var i in t)od(e,i,{get:t[i],enumerable:!0})};var L={};ld(L,{AdditiveBlending:()=>lo,BackSide:()=>Kt,BoxGeometry:()=>ns,BufferAttribute:()=>xi,BufferGeometry:()=>Dt,CanvasTexture:()=>pl,CapsuleGeometry:()=>yp,ClampToEdgeWrapping:()=>Ri,Color:()=>Ze,ConeGeometry:()=>bp,CylinderGeometry:()=>Bh,DirectionalLight:()=>Of,DoubleSide:()=>Ai,EquirectangularReflectionMapping:()=>Vn,Euler:()=>Yi,Float32BufferAttribute:()=>ot,Fog:()=>op,FrontSide:()=>lr,GreaterDepth:()=>qn,Group:()=>Fa,HemisphereLight:()=>If,IcosahedronGeometry:()=>rf,InstancedMesh:()=>vp,LineBasicMaterial:()=>Nh,LineSegments:()=>Sp,LinearMipmapLinearFilter:()=>or,Matrix4:()=>St,Mesh:()=>ti,MeshBasicMaterial:()=>ul,MeshLambertMaterial:()=>gf,MeshPhongMaterial:()=>mf,MeshStandardMaterial:()=>ff,PCFShadowMap:()=>Va,PCFSoftShadowMap:()=>nh,PMREMGenerator:()=>$o,Path:()=>Jo,PerspectiveCamera:()=>ni,PlaneGeometry:()=>gl,PointLight:()=>Uf,Quaternion:()=>cr,RepeatWrapping:()=>ua,RingGeometry:()=>af,SRGBColorSpace:()=>Jt,Scene:()=>lp,Shape:()=>jh,ShapeGeometry:()=>nf,SphereGeometry:()=>of,TorusGeometry:()=>lf,Vector2:()=>Oe,Vector3:()=>Y,WebGLRenderer:()=>X_});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var cd=0,Yl=1,hd=2,Va=1,nh=2,Oa=3,lr=0,Kt=1,Ai=2,Wi=0,ka=1,lo=2,ql=3,Jl=4,ud=5,Qr=100,dd=101,pd=102,fd=103,md=104,gd=200,vd=201,_d=202,Md=203,sh=204,oh=205,Sd=206,xd=207,yd=208,bd=209,Ed=210,Td=211,wd=212,Ad=213,Rd=214,co=0,ho=1,uo=2,Wa=3,po=4,fo=5,qn=6,mo=7,rs=0,Cd=1,Pd=2,Pi=0,lh=1,ch=2,hh=3,uh=4,dh=5,ph=6,fh=7,mh=300,Er=301,ha=302,Vn=303,bs=304,as=306,ua=1e3,Ri=1001,go=1002,Bt=1003,Ld=1004,pn=1005,Ht=1006,Es=1007,or=1008,si=1009,gh=1010,vh=1011,Xa=1012,tl=1013,Li=1014,_i=1015,Ii=1016,il=1017,rl=1018,ja=1020,_h=35902,Mh=35899,Sh=1021,xh=1022,Mi=1023,ji=1026,yr=1027,al=1028,nl=1029,Tr=1030,sl=1031,ol=1033,kn=33776,zn=33777,Hn=33778,Wn=33779,vo=35840,_o=35841,Mo=35842,So=35843,xo=36196,yo=37492,bo=37496,Eo=37488,To=37489,Jn=37490,wo=37491,Ao=37808,Ro=37809,Co=37810,Po=37811,Lo=37812,Io=37813,No=37814,Uo=37815,Do=37816,Oo=37817,Fo=37818,Bo=37819,Go=37820,Vo=37821,ko=36492,zo=36494,Ho=36495,Wo=36283,Xo=36284,Kn=36285,jo=36286,Zn=2300,Yo=2301,Ts=2302,Kl=2303,Zl=2400,$l=2401,Ql=2402,Id=3200,Ya=0,Nd=1,sr="",Jt="srgb",$n="srgb-linear",Qn="linear",dt="srgb",ws=7680,Ud=519,Dd=512,Od=513,Fd=514,ll=515,Bd=516,Gd=517,cl=518,Vd=519,kd=35044,ec="300 es",Ci=2e3,qa=2001;function zd(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Hd(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function es(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Wd(){let e=es("canvas");return e.style.display="block",e}var tc={},da=null;function ic(...e){let t="THREE."+e.shift();da?da("log",t,...e):console.log(t,...e)}function yh(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ye(...e){e=yh(e);let t="THREE."+e.shift();if(da)da("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Ke(...e){e=yh(e);let t="THREE."+e.shift();if(da)da("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function ra(...e){let t=e.join(" ");t in tc||(tc[t]=!0,Ye(...e))}function Xd(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var jd={[co]:ho,[uo]:qn,[po]:mo,[Wa]:fo,[ho]:co,[qn]:uo,[mo]:po,[fo]:Wa},Ar=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],As=Math.PI/180,qo=180/Math.PI;function ma(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(kt[e&255]+kt[e>>8&255]+kt[e>>16&255]+kt[e>>24&255]+"-"+kt[t&255]+kt[t>>8&255]+"-"+kt[t>>16&15|64]+kt[t>>24&255]+"-"+kt[i&63|128]+kt[i>>8&255]+"-"+kt[i>>16&255]+kt[i>>24&255]+kt[r&255]+kt[r>>8&255]+kt[r>>16&255]+kt[r>>24&255]).toLowerCase()}function rt(e,t,i){return Math.max(t,Math.min(i,e))}function Yd(e,t){return(e%t+t)%t}function Rs(e,t,i){return(1-i)*e+i*t}function Ta(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Qt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var na,Oe=(na=class{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=rt(this.x,t.x,i.x),this.y=rt(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=rt(this.x,t,i),this.y=rt(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(rt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(rt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},na.prototype.isVector2=!0,na),cr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],c=i[r+1],l=i[r+2],h=i[r+3],d=a[n+0],u=a[n+1],p=a[n+2],g=a[n+3];if(h!==g||o!==d||c!==u||l!==p){let S=o*d+c*u+l*p+h*g;S<0&&(d=-d,u=-u,p=-p,g=-g,S=-S);let m=1-s;if(S<.9995){let f=Math.acos(S),x=Math.sin(f);m=Math.sin(m*f)/x,s=Math.sin(s*f)/x,o=o*m+d*s,c=c*m+u*s,l=l*m+p*s,h=h*m+g*s}else{o=o*m+d*s,c=c*m+u*s,l=l*m+p*s,h=h*m+g*s;let f=1/Math.sqrt(o*o+c*c+l*l+h*h);o*=f,c*=f,l*=f,h*=f}}e[t]=o,e[t+1]=c,e[t+2]=l,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],c=i[r+2],l=i[r+3],h=a[n],d=a[n+1],u=a[n+2],p=a[n+3];return e[t]=s*p+l*h+o*u-c*d,e[t+1]=o*p+l*d+c*h-s*u,e[t+2]=c*p+l*u+s*d-o*h,e[t+3]=l*p-s*h-o*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,c=s(i/2),l=s(r/2),h=s(a/2),d=o(i/2),u=o(r/2),p=o(a/2);switch(n){case"XYZ":this._x=d*l*h+c*u*p,this._y=c*u*h-d*l*p,this._z=c*l*p+d*u*h,this._w=c*l*h-d*u*p;break;case"YXZ":this._x=d*l*h+c*u*p,this._y=c*u*h-d*l*p,this._z=c*l*p-d*u*h,this._w=c*l*h+d*u*p;break;case"ZXY":this._x=d*l*h-c*u*p,this._y=c*u*h+d*l*p,this._z=c*l*p+d*u*h,this._w=c*l*h-d*u*p;break;case"ZYX":this._x=d*l*h-c*u*p,this._y=c*u*h+d*l*p,this._z=c*l*p-d*u*h,this._w=c*l*h+d*u*p;break;case"YZX":this._x=d*l*h+c*u*p,this._y=c*u*h+d*l*p,this._z=c*l*p-d*u*h,this._w=c*l*h-d*u*p;break;case"XZY":this._x=d*l*h-c*u*p,this._y=c*u*h-d*l*p,this._z=c*l*p+d*u*h,this._w=c*l*h+d*u*p;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],c=t[2],l=t[6],h=t[10],d=i+s+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(l-o)*u,this._y=(a-c)*u,this._z=(n-r)*u}else if(i>s&&i>h){let u=2*Math.sqrt(1+i-s-h);this._w=(l-o)/u,this._x=.25*u,this._y=(r+n)/u,this._z=(a+c)/u}else if(s>h){let u=2*Math.sqrt(1+s-i-h);this._w=(a-c)/u,this._x=(r+n)/u,this._y=.25*u,this._z=(o+l)/u}else{let u=2*Math.sqrt(1+h-i-s);this._w=(n-r)/u,this._x=(a+c)/u,this._y=(o+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,c=t._z,l=t._w;return this._x=i*l+n*s+r*c-a*o,this._y=r*l+n*o+a*s-i*c,this._z=a*l+n*c+i*o-r*s,this._w=n*l-i*s-r*o-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let c=Math.acos(s),l=Math.sin(c);o=Math.sin(o*c)/l,t=Math.sin(t*c)/l,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},sa,Y=(sa=class{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(rc.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(rc.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,c=t.w,l=2*(s*a-o*r),h=2*(o*i-n*a),d=2*(n*r-s*i);return this.x=i+c*l+s*d-o*h,this.y=r+c*h+o*l-n*d,this.z=a+c*d+n*h-s*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=rt(this.x,t.x,i.x),this.y=rt(this.y,t.y,i.y),this.z=rt(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=rt(this.x,t,i),this.y=rt(this.y,t,i),this.z=rt(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(rt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,c=i.z;return this.x=a*c-n*o,this.y=n*s-r*c,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Cs.copy(this).projectOnVector(t),this.sub(Cs)}reflect(t){return this.sub(Cs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(rt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sa.prototype.isVector3=!0,sa),Cs=new Y,rc=new cr,oa,Qe=(oa=class{constructor(t,i,r,a,n,s,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,c,l)}set(t,i,r,a,n,s,o,c,l){let h=this.elements;return h[0]=t,h[1]=a,h[2]=o,h[3]=i,h[4]=n,h[5]=c,h[6]=r,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],c=r[6],l=r[1],h=r[4],d=r[7],u=r[2],p=r[5],g=r[8],S=a[0],m=a[3],f=a[6],x=a[1],R=a[4],v=a[7],T=a[2],C=a[5],P=a[8];return n[0]=s*S+o*x+c*T,n[3]=s*m+o*R+c*C,n[6]=s*f+o*v+c*P,n[1]=l*S+h*x+d*T,n[4]=l*m+h*R+d*C,n[7]=l*f+h*v+d*P,n[2]=u*S+p*x+g*T,n[5]=u*m+p*R+g*C,n[8]=u*f+p*v+g*P,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return i*s*h-i*o*l-r*n*h+r*o*c+a*n*l-a*s*c}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*s-o*l,u=o*c-h*n,p=l*n-s*c,g=i*d+r*u+a*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return t[0]=d*S,t[1]=(a*l-h*r)*S,t[2]=(o*r-a*s)*S,t[3]=u*S,t[4]=(h*i-a*c)*S,t[5]=(a*n-o*i)*S,t[6]=p*S,t[7]=(r*c-l*i)*S,t[8]=(s*i-r*n)*S,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let c=Math.cos(n),l=Math.sin(n);return this.set(r*c,r*l,-r*(c*s+l*o)+s+t,-a*l,a*c,-a*(-l*s+c*o)+o+i,0,0,1),this}scale(t,i){return ra("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ps.makeScale(t,i)),this}rotate(t){return ra("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ps.makeRotation(-t)),this}translate(t,i){return ra("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ps.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oa.prototype.isMatrix3=!0,oa),Ps=new Qe,ac=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nc=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){let e={enabled:!0,workingColorSpace:$n,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===dt&&(a.r=Xi(a.r),a.g=Xi(a.g),a.b=Xi(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===dt&&(a.r=aa(a.r),a.g=aa(a.g),a.b=aa(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===sr?Qn:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,n){return ra("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(a,n)},toWorkingColorSpace:function(a,n){return ra("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(a,n)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[$n]:{primaries:t,whitePoint:r,transfer:Qn,toXYZ:ac,fromXYZ:nc,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:t,whitePoint:r,transfer:dt,toXYZ:ac,fromXYZ:nc,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),e}var st=qd();function Xi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function aa(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Br,Jd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Br===void 0&&(Br=es("canvas")),Br.width=e.width,Br.height=e.height;let r=Br.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Br}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=es("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=Xi(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xi(t[i]/255)*255):t[i]=Xi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kd=0,hl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=ma(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(Ls(r[n].image)):a.push(Ls(r[n]))}else a=Ls(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Ls(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Jd.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Zd=0,Is=new Y,pi=class Xn extends Ar{constructor(t=Xn.DEFAULT_IMAGE,i=Xn.DEFAULT_MAPPING,r=Ri,a=Ri,n=Ht,s=or,o=Mi,c=si,l=Xn.DEFAULT_ANISOTROPY,h=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=ma(),this.name="",this.source=new hl(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Is).x}get height(){return this.source.getSize(Is).y}get depth(){return this.source.getSize(Is).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Ye(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){Ye(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ua:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ua:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=mh;pi.DEFAULT_ANISOTROPY=1;var la,At=(la=class{constructor(t=0,i=0,r=0,a=1){this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],c=s[4],l=s[8],h=s[1],d=s[5],u=s[9],p=s[2],g=s[6],S=s[10];if(Math.abs(c-h)<.01&&Math.abs(l-p)<.01&&Math.abs(u-g)<.01){if(Math.abs(c+h)<.1&&Math.abs(l+p)<.1&&Math.abs(u+g)<.1&&Math.abs(o+d+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let f=(o+1)/2,x=(d+1)/2,R=(S+1)/2,v=(c+h)/4,T=(l+p)/4,C=(u+g)/4;return f>x&&f>R?f<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(f),a=v/r,n=T/r):x>R?x<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(x),r=v/a,n=C/a):R<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(R),r=T/n,a=C/n),this.set(r,a,n,i),this}let m=Math.sqrt((g-u)*(g-u)+(l-p)*(l-p)+(h-c)*(h-c));return Math.abs(m)<.001&&(m=1),this.x=(g-u)/m,this.y=(l-p)/m,this.z=(h-c)/m,this.w=Math.acos((o+d+S-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=rt(this.x,t.x,i.x),this.y=rt(this.y,t.y,i.y),this.z=rt(this.z,t.z,i.z),this.w=rt(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=rt(this.x,t,i),this.y=rt(this.y,t,i),this.z=rt(this.z,t,i),this.w=rt(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(rt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},la.prototype.isVector4=!0,la),$d=class extends Ar{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:i.depth},a=new pi(r),n=i.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new hl(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends $d{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},bh=class extends pi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Qd=class extends pi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},br,St=(br=class{constructor(t,i,r,a,n,s,o,c,l,h,d,u,p,g,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,c,l,h,d,u,p,g,S,m)}set(t,i,r,a,n,s,o,c,l,h,d,u,p,g,S,m){let f=this.elements;return f[0]=t,f[4]=i,f[8]=r,f[12]=a,f[1]=n,f[5]=s,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=S,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new br().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/Gr.setFromMatrixColumn(t,0).length(),n=1/Gr.setFromMatrixColumn(t,1).length(),s=1/Gr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),c=Math.cos(a),l=Math.sin(a),h=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let u=s*h,p=s*d,g=o*h,S=o*d;i[0]=c*h,i[4]=-c*d,i[8]=l,i[1]=p+g*l,i[5]=u-S*l,i[9]=-o*c,i[2]=S-u*l,i[6]=g+p*l,i[10]=s*c}else if(t.order==="YXZ"){let u=c*h,p=c*d,g=l*h,S=l*d;i[0]=u+S*o,i[4]=g*o-p,i[8]=s*l,i[1]=s*d,i[5]=s*h,i[9]=-o,i[2]=p*o-g,i[6]=S+u*o,i[10]=s*c}else if(t.order==="ZXY"){let u=c*h,p=c*d,g=l*h,S=l*d;i[0]=u-S*o,i[4]=-s*d,i[8]=g+p*o,i[1]=p+g*o,i[5]=s*h,i[9]=S-u*o,i[2]=-s*l,i[6]=o,i[10]=s*c}else if(t.order==="ZYX"){let u=s*h,p=s*d,g=o*h,S=o*d;i[0]=c*h,i[4]=g*l-p,i[8]=u*l+S,i[1]=c*d,i[5]=S*l+u,i[9]=p*l-g,i[2]=-l,i[6]=o*c,i[10]=s*c}else if(t.order==="YZX"){let u=s*c,p=s*l,g=o*c,S=o*l;i[0]=c*h,i[4]=S-u*d,i[8]=g*d+p,i[1]=d,i[5]=s*h,i[9]=-o*h,i[2]=-l*h,i[6]=p*d+g,i[10]=u-S*d}else if(t.order==="XZY"){let u=s*c,p=s*l,g=o*c,S=o*l;i[0]=c*h,i[4]=-d,i[8]=l*h,i[1]=u*d+S,i[5]=s*h,i[9]=p*d-g,i[2]=g*d-p,i[6]=o*h,i[10]=S*d+u}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ep,t,tp)}lookAt(t,i,r){let a=this.elements;return ri.subVectors(t,i),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),er.crossVectors(r,ri),er.lengthSq()===0&&(Math.abs(r.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),er.crossVectors(r,ri)),er.normalize(),fn.crossVectors(ri,er),a[0]=er.x,a[4]=fn.x,a[8]=ri.x,a[1]=er.y,a[5]=fn.y,a[9]=ri.y,a[2]=er.z,a[6]=fn.z,a[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],c=r[8],l=r[12],h=r[1],d=r[5],u=r[9],p=r[13],g=r[2],S=r[6],m=r[10],f=r[14],x=r[3],R=r[7],v=r[11],T=r[15],C=a[0],P=a[4],_=a[8],b=a[12],X=a[1],G=a[5],H=a[9],D=a[13],V=a[2],Z=a[6],oe=a[10],O=a[14],J=a[3],q=a[7],K=a[11],Q=a[15];return n[0]=s*C+o*X+c*V+l*J,n[4]=s*P+o*G+c*Z+l*q,n[8]=s*_+o*H+c*oe+l*K,n[12]=s*b+o*D+c*O+l*Q,n[1]=h*C+d*X+u*V+p*J,n[5]=h*P+d*G+u*Z+p*q,n[9]=h*_+d*H+u*oe+p*K,n[13]=h*b+d*D+u*O+p*Q,n[2]=g*C+S*X+m*V+f*J,n[6]=g*P+S*G+m*Z+f*q,n[10]=g*_+S*H+m*oe+f*K,n[14]=g*b+S*D+m*O+f*Q,n[3]=x*C+R*X+v*V+T*J,n[7]=x*P+R*G+v*Z+T*q,n[11]=x*_+R*H+v*oe+T*K,n[15]=x*b+R*D+v*O+T*Q,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],S=t[7],m=t[11],f=t[15],x=c*p-l*u,R=o*p-l*d,v=o*u-c*d,T=s*p-l*h,C=s*u-c*h,P=s*d-o*h;return i*(S*x-m*R+f*v)-r*(g*x-m*T+f*C)+a*(g*R-S*T+f*P)-n*(g*v-S*C+m*P)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return i*(s*h-o*l)-r*(n*h-o*c)+a*(n*l-s*c)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],S=t[13],m=t[14],f=t[15],x=i*o-r*s,R=i*c-a*s,v=i*l-n*s,T=r*c-a*o,C=r*l-n*o,P=a*l-n*c,_=h*S-d*g,b=h*m-u*g,X=h*f-p*g,G=d*m-u*S,H=d*f-p*S,D=u*f-p*m,V=x*D-R*H+v*G+T*X-C*b+P*_;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/V;return t[0]=(o*D-c*H+l*G)*Z,t[1]=(a*H-r*D-n*G)*Z,t[2]=(S*P-m*C+f*T)*Z,t[3]=(u*C-d*P-p*T)*Z,t[4]=(c*X-s*D-l*b)*Z,t[5]=(i*D-a*X+n*b)*Z,t[6]=(m*v-g*P-f*R)*Z,t[7]=(h*P-u*v+p*R)*Z,t[8]=(s*H-o*X+l*_)*Z,t[9]=(r*X-i*H-n*_)*Z,t[10]=(g*C-S*v+f*x)*Z,t[11]=(d*v-h*C-p*x)*Z,t[12]=(o*b-s*G-c*_)*Z,t[13]=(i*G-r*b+a*_)*Z,t[14]=(S*R-g*T-m*x)*Z,t[15]=(h*T-d*R+u*x)*Z,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,c=t.z,l=n*s,h=n*o;return this.set(l*s+r,l*o-a*c,l*c+a*o,0,l*o+a*c,h*o+r,h*c-a*s,0,l*c-a*o,h*c+a*s,n*c*c+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,c=i._w,l=n+n,h=s+s,d=o+o,u=n*l,p=n*h,g=n*d,S=s*h,m=s*d,f=o*d,x=c*l,R=c*h,v=c*d,T=r.x,C=r.y,P=r.z;return a[0]=(1-(S+f))*T,a[1]=(p+v)*T,a[2]=(g-R)*T,a[3]=0,a[4]=(p-v)*C,a[5]=(1-(u+f))*C,a[6]=(m+x)*C,a[7]=0,a[8]=(g+R)*P,a[9]=(m-x)*P,a[10]=(1-(u+S))*P,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=Gr.set(a[0],a[1],a[2]).length(),o=Gr.set(a[4],a[5],a[6]).length(),c=Gr.set(a[8],a[9],a[10]).length();n<0&&(s=-s),mi.copy(this);let l=1/s,h=1/o,d=1/c;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=d,mi.elements[9]*=d,mi.elements[10]*=d,i.setFromRotationMatrix(mi),r.x=s,r.y=o,r.z=c,this}makePerspective(t,i,r,a,n,s,o=Ci,c=!1){let l=this.elements,h=2*n/(i-t),d=2*n/(r-a),u=(i+t)/(i-t),p=(r+a)/(r-a),g,S;if(c)g=n/(s-n),S=s*n/(s-n);else if(o===Ci)g=-(s+n)/(s-n),S=-2*s*n/(s-n);else if(o===qa)g=-s/(s-n),S=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=Ci,c=!1){let l=this.elements,h=2/(i-t),d=2/(r-a),u=-(i+t)/(i-t),p=-(r+a)/(r-a),g,S;if(c)g=1/(s-n),S=s/(s-n);else if(o===Ci)g=-2/(s-n),S=-(s+n)/(s-n);else if(o===qa)g=-1/(s-n),S=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},br.prototype.isMatrix4=!0,br),Gr=new Y,mi=new St,ep=new Y(0,0,0),tp=new Y(1,1,1),er=new Y,fn=new Y,ri=new Y,sc=new St,oc=new cr,Yi=class Eh{constructor(t=0,i=0,r=0,a=Eh.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],c=a[1],l=a[5],h=a[9],d=a[2],u=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,n));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,n)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-rt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return sc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sc,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return oc.setFromEuler(this),this.setFromQuaternion(oc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";var Th=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ip=0,lc=new Y,Vr=new cr,Gi=new St,mn=new Y,wa=new Y,rp=new Y,ap=new cr,cc=new Y(1,0,0),hc=new Y(0,1,0),uc=new Y(0,0,1),dc={type:"added"},np={type:"removed"},kr={type:"childadded",child:null},Ns={type:"childremoved",child:null},ei=class jn extends Ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=ma(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jn.DEFAULT_UP.clone();let t=new Y,i=new Yi,r=new cr,a=new Y(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new St},normalMatrix:{value:new Qe}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=jn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Th,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Vr.setFromAxisAngle(t,i),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(t,i){return Vr.setFromAxisAngle(t,i),this.quaternion.premultiply(Vr),this}rotateX(t){return this.rotateOnAxis(cc,t)}rotateY(t){return this.rotateOnAxis(hc,t)}rotateZ(t){return this.rotateOnAxis(uc,t)}translateOnAxis(t,i){return lc.copy(t).applyQuaternion(this.quaternion),this.position.add(lc.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(cc,t)}translateY(t){return this.translateOnAxis(hc,t)}translateZ(t){return this.translateOnAxis(uc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?mn.copy(t):mn.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(wa,mn,this.up):Gi.lookAt(mn,wa,this.up),this.quaternion.setFromRotationMatrix(Gi),a&&(Gi.extractRotation(a.matrixWorld),Vr.setFromRotationMatrix(Gi),this.quaternion.premultiply(Vr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Ke("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dc),kr.child=t,this.dispatchEvent(kr),kr.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(np),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dc),kr.child=t,this.dispatchEvent(kr),kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,t,rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];n(t.shapes,d)}else n(t.shapes,c)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(n(t.materials,this.material[c]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];a.animations.push(n(t.animations,c))}}if(i){let o=s(t.geometries),c=s(t.materials),l=s(t.textures),h=s(t.images),d=s(t.shapes),u=s(t.skeletons),p=s(t.animations),g=s(t.nodes);o.length>0&&(r.geometries=o),c.length>0&&(r.materials=c),l.length>0&&(r.textures=l),h.length>0&&(r.images=h),d.length>0&&(r.shapes=d),u.length>0&&(r.skeletons=u),p.length>0&&(r.animations=p),g.length>0&&(r.nodes=g)}return r.object=a,r;function s(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ei.DEFAULT_UP=new Y(0,1,0);ei.DEFAULT_MATRIX_AUTO_UPDATE=!0;ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fa=class extends ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},sp={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){n=!0;for(let g of e.hand.values()){let S=t.getJointPose(g,i),m=this._getHandJoint(c,g);S!==null&&(m.matrix.fromArray(S.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=S.radius),m.visible=S!==null}let l=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=l.position.distanceTo(h.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(sp)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),c!==null&&(c.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Fa;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tr={h:0,s:0,l:0},gn={h:0,s:0,l:0};function Ds(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=Yd(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=Ds(n,a,e+1/3),this.g=Ds(n,a,e),this.b=Ds(n,a,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=Jt){function i(a){a!==void 0&&parseFloat(a)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let i=wh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return st.workingToColorSpace(zt.copy(this),e),Math.round(rt(zt.r*255,0,255))*65536+Math.round(rt(zt.g*255,0,255))*256+Math.round(rt(zt.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(zt.copy(this),t);let i=zt.r,r=zt.g,a=zt.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,c,l=(s+n)/2;if(s===n)o=0,c=0;else{let h=n-s;switch(c=l<=.5?h/(n+s):h/(2-n-s),n){case i:o=(r-a)/h+(r<a?6:0);break;case r:o=(a-i)/h+2;break;case a:o=(i-r)/h+4;break}o/=6}return e.h=o,e.s=c,e.l=l,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Jt){st.workingToColorSpace(zt.copy(this),e);let t=zt.r,i=zt.g,r=zt.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(tr),this.setHSL(tr.h+e,tr.s+t,tr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(tr),e.getHSL(gn);let i=Rs(tr.h,gn.h,t),r=Rs(tr.s,gn.s,t),a=Rs(tr.l,gn.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new Ze;Ze.NAMES=wh;var op=class Ah{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new Ze(t),this.near=i,this.far=r}clone(){return new Ah(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},lp=class extends ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new Y,Vi=new Y,Os=new Y,ki=new Y,zr=new Y,Hr=new Y,pc=new Y,Fs=new Y,Bs=new Y,Gs=new Y,Vs=new At,ks=new At,zs=new At,Aa=class ea{constructor(t=new Y,i=new Y,r=new Y){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),gi.subVectors(t,i),a.cross(gi);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){gi.subVectors(a,i),Vi.subVectors(r,i),Os.subVectors(t,i);let s=gi.dot(gi),o=gi.dot(Vi),c=gi.dot(Os),l=Vi.dot(Vi),h=Vi.dot(Os),d=s*l-o*o;if(d===0)return n.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,g=(s*h-o*c)*u;return n.set(1-p-g,g,p)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,i,r,a,n,s,o,c){return this.getBarycoord(t,i,r,a,ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(n,ki.x),c.addScaledVector(s,ki.y),c.addScaledVector(o,ki.z),c)}static getInterpolatedAttribute(t,i,r,a,n,s){return Vs.setScalar(0),ks.setScalar(0),zs.setScalar(0),Vs.fromBufferAttribute(t,i),ks.fromBufferAttribute(t,r),zs.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(Vs,n.x),s.addScaledVector(ks,n.y),s.addScaledVector(zs,n.z),s}static isFrontFacing(t,i,r,a){return gi.subVectors(r,i),Vi.subVectors(t,i),gi.cross(Vi).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),gi.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ea.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return ea.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return ea.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return ea.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ea.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;zr.subVectors(a,r),Hr.subVectors(n,r),Fs.subVectors(t,r);let c=zr.dot(Fs),l=Hr.dot(Fs);if(c<=0&&l<=0)return i.copy(r);Bs.subVectors(t,a);let h=zr.dot(Bs),d=Hr.dot(Bs);if(h>=0&&d<=h)return i.copy(a);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return s=c/(c-h),i.copy(r).addScaledVector(zr,s);Gs.subVectors(t,n);let p=zr.dot(Gs),g=Hr.dot(Gs);if(g>=0&&p<=g)return i.copy(n);let S=p*l-c*g;if(S<=0&&l>=0&&g<=0)return o=l/(l-g),i.copy(r).addScaledVector(Hr,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return pc.subVectors(n,a),o=(d-h)/(d-h+(p-g)),i.copy(a).addScaledVector(pc,o);let f=1/(m+S+u);return s=S*f,o=u*f,i.copy(r).addScaledVector(zr,s).addScaledVector(Hr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rr=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,vi):vi.fromBufferAttribute(a,n),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vn.copy(i.boundingBox)),vn.applyMatrix4(e.matrixWorld),this.union(vn)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ra),_n.subVectors(this.max,Ra),Wr.subVectors(e.a,Ra),Xr.subVectors(e.b,Ra),jr.subVectors(e.c,Ra),ir.subVectors(Xr,Wr),rr.subVectors(jr,Xr),vr.subVectors(Wr,jr);let t=[0,-ir.z,ir.y,0,-rr.z,rr.y,0,-vr.z,vr.y,ir.z,0,-ir.x,rr.z,0,-rr.x,vr.z,0,-vr.x,-ir.y,ir.x,0,-rr.y,rr.x,0,-vr.y,vr.x,0];return!Hs(t,Wr,Xr,jr,_n)||(t=[1,0,0,0,1,0,0,0,1],!Hs(t,Wr,Xr,jr,_n))?!1:(Mn.crossVectors(ir,rr),t=[Mn.x,Mn.y,Mn.z],Hs(t,Wr,Xr,jr,_n))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],vi=new Y,vn=new Rr,Wr=new Y,Xr=new Y,jr=new Y,ir=new Y,rr=new Y,vr=new Y,Ra=new Y,_n=new Y,Mn=new Y,_r=new Y;function Hs(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){_r.fromArray(e,n);let o=a.x*Math.abs(_r.x)+a.y*Math.abs(_r.y)+a.z*Math.abs(_r.z),c=t.dot(_r),l=i.dot(_r),h=r.dot(_r);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Lt=new Y,Sn=new Oe,cp=0,xi=class extends Ar{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=kd,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix3(e),this.setXY(t,Sn.x,Sn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ta(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Qt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ta(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ta(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ta(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ta(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),r=Qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),r=Qt(r,this.array),a=Qt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}},Rh=class extends xi{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Ch=class extends xi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},ot=class extends xi{constructor(e,t,i){super(new Float32Array(e),t,i)}},hp=new Rr,Ca=new Y,Ws=new Y,ga=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):hp.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ca.subVectors(e,this.center);let t=Ca.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ca,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ws.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ca.copy(e.center).add(Ws)),this.expandByPoint(Ca.copy(e.center).sub(Ws))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},up=0,di=new St,Xs=new ei,Yr=new Y,ai=new Rr,Pa=new Rr,Ut=new Y,Dt=class Ph extends Ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=ma(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zd(t)?Ch:Rh)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new Qe().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,i,r){return di.makeTranslation(t,i,r),this.applyMatrix4(di),this}scale(t,i,r){return di.makeScale(t,i,r),this.applyMatrix4(di),this}lookAt(t){return Xs.lookAt(t),Xs.updateMatrix(),this.applyMatrix4(Xs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ot(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];ai.setFromBufferAttribute(n),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ga);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let r=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Pa.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(ai.min,Pa.min),ai.expandByPoint(Ut),Ut.addVectors(ai.max,Pa.max),ai.expandByPoint(Ut)):(ai.expandByPoint(Pa.min),ai.expandByPoint(Pa.max))}ai.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)Ut.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(Ut));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ut.fromBufferAttribute(o,l),c&&(Yr.fromBufferAttribute(t,l),Ut.add(Yr)),a=Math.max(a,r.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new xi(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],c=[];for(let _=0;_<r.count;_++)o[_]=new Y,c[_]=new Y;let l=new Y,h=new Y,d=new Y,u=new Oe,p=new Oe,g=new Oe,S=new Y,m=new Y;function f(_,b,X){l.fromBufferAttribute(r,_),h.fromBufferAttribute(r,b),d.fromBufferAttribute(r,X),u.fromBufferAttribute(n,_),p.fromBufferAttribute(n,b),g.fromBufferAttribute(n,X),h.sub(l),d.sub(l),p.sub(u),g.sub(u);let G=1/(p.x*g.y-g.x*p.y);isFinite(G)&&(S.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(G),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(G),o[_].add(S),o[b].add(S),o[X].add(S),c[_].add(m),c[b].add(m),c[X].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let _=0,b=x.length;_<b;++_){let X=x[_],G=X.start,H=X.count;for(let D=G,V=G+H;D<V;D+=3)f(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let R=new Y,v=new Y,T=new Y,C=new Y;function P(_){T.fromBufferAttribute(a,_),C.copy(T);let b=o[_];R.copy(b),R.sub(T.multiplyScalar(T.dot(b))).normalize(),v.crossVectors(C,b);let X=v.dot(c[_])<0?-1:1;s.setXYZW(_,R.x,R.y,R.z,X)}for(let _=0,b=x.length;_<b;++_){let X=x[_],G=X.start,H=X.count;for(let D=G,V=G+H;D<V;D+=3)P(t.getX(D+0)),P(t.getX(D+1)),P(t.getX(D+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new xi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let u=0,p=r.count;u<p;u++)r.setXYZ(u,0,0,0);let a=new Y,n=new Y,s=new Y,o=new Y,c=new Y,l=new Y,h=new Y,d=new Y;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),S=t.getX(u+1),m=t.getX(u+2);a.fromBufferAttribute(i,g),n.fromBufferAttribute(i,S),s.fromBufferAttribute(i,m),h.subVectors(s,n),d.subVectors(a,n),h.cross(d),o.fromBufferAttribute(r,g),c.fromBufferAttribute(r,S),l.fromBufferAttribute(r,m),o.add(h),c.add(h),l.add(h),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(S,c.x,c.y,c.z),r.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=i.count;u<p;u+=3)a.fromBufferAttribute(i,u+0),n.fromBufferAttribute(i,u+1),s.fromBufferAttribute(i,u+2),h.subVectors(s,n),d.subVectors(a,n),h.cross(d),r.setXYZ(u+0,h.x,h.y,h.z),r.setXYZ(u+1,h.x,h.y,h.z),r.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Ut.fromBufferAttribute(t,i),Ut.normalize(),t.setXYZ(i,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,g=0;for(let S=0,m=c.length;S<m;S++){o.isInterleavedBufferAttribute?p=c[S]*o.data.stride+o.offset:p=c[S]*h;for(let f=0;f<h;f++)u[g++]=l[p++]}return new xi(u,h,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Ph,r=this.index.array,a=this.attributes;for(let o in a){let c=a[o],l=t(c,r);i.setAttribute(o,l)}let n=this.morphAttributes;for(let o in n){let c=[],l=n[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],p=t(u,r);c.push(p)}i.morphAttributes[o]=c}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];i.addGroup(l.start,l.count,l.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let c in r){let l=r[c];t.data.attributes[c]=l.toJSON(t.data)}let a={},n=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(t.data))}h.length>0&&(a[c]=h,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let l in a){let h=a[l];this.setAttribute(l,h.clone(i))}let n=t.morphAttributes;for(let l in n){let h=[],d=n[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(i));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let l=0,h=s.length;l<h;l++){let d=s[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},js=new Y,dp=new Y,pp=new Qe,nr=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=js.subVectors(i,t).cross(dp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(js),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||pp.getNormalMatrix(e),r=this.coplanarPoint(js).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fp=0,hr=class extends Ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=ma(),this.name="",this.type="Material",this.blending=ka,this.side=lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=oh,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new nr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Oe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Hi=new Y,Ys=new Y,xn=new Y,yn=new Y,Lh=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ys.copy(e).add(t).multiplyScalar(.5),xn.copy(t).sub(e).normalize(),yn.copy(this.origin).sub(Ys);let a=e.distanceTo(t)*.5,n=-this.direction.dot(xn),s=yn.dot(this.direction),o=-yn.dot(xn),c=yn.lengthSq(),l=Math.abs(1-n*n),h,d,u,p;if(l>0)if(h=n*o-s,d=n*s-o,p=a*l,h>=0)if(d>=-p)if(d<=p){let g=1/l;h*=g,d*=g,u=h*(h+n*d+2*s)+d*(n*h+d+2*o)+c}else d=a,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+c;else d=-a,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+c;else d<=-p?(h=Math.max(0,-(-n*a+s)),d=h>0?-a:Math.min(Math.max(-a,-o),a),u=-h*h+d*(d+2*o)+c):d<=p?(h=0,d=Math.min(Math.max(-a,-o),a),u=d*(d+2*o)+c):(h=Math.max(0,-(n*a+s)),d=h>0?a:Math.min(Math.max(-a,-o),a),u=-h*h+d*(d+2*o)+c);else d=n>0?-a:a,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ys).addScaledVector(xn,d),u}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);let i=Hi.dot(this.direction),r=Hi.dot(Hi)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(a=(e.min.y-d.y)*l,n=(e.max.y-d.y)*l):(a=(e.max.y-d.y)*l,n=(e.min.y-d.y)*l),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),h>=0?(s=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h):(s=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,s=this.direction,o=s.x,c=s.y,l=s.z,h=e.x-n.x,d=e.y-n.y,u=e.z-n.z,p=t.x-n.x,g=t.y-n.y,S=t.z-n.z,m=i.x-n.x,f=i.y-n.y,x=i.z-n.z,R=Math.abs(o),v=Math.abs(c),T=Math.abs(l),C,P,_,b,X,G,H,D,V,Z,oe,O;if(R>=v&&R>=T?(_=o,G=h,V=p,O=m,o>=0?(C=c,P=l,b=d,X=u,H=g,D=S,Z=f,oe=x):(C=l,P=c,b=u,X=d,H=S,D=g,Z=x,oe=f)):v>=T?(_=c,G=d,V=g,O=f,c>=0?(C=l,P=o,b=u,X=h,H=S,D=p,Z=x,oe=m):(C=o,P=l,b=h,X=u,H=p,D=S,Z=m,oe=x)):(_=l,G=u,V=S,O=x,l>=0?(C=o,P=c,b=h,X=d,H=p,D=g,Z=m,oe=f):(C=c,P=o,b=d,X=h,H=g,D=p,Z=f,oe=m)),_===0)return null;let J=C/_,q=P/_,K=1/_,Q=b-J*G,ye=X-q*G,ue=H-J*V,Ne=D-q*V,Se=Z-J*O,W=oe-q*O,te=Se*Ne-W*ue,re=Q*W-ye*Se,de=ue*ye-Ne*Q;if(r){if(te<0||re<0||de<0)return null}else if((te<0||re<0||de<0)&&(te>0||re>0||de>0))return null;let _e=te+re+de;if(_e===0)return null;let me=K*(te*G+re*V+de*O);return(_e>0?me<0:me>0)?null:this.at(me/_e,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ul=class extends hr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=rs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fc=new St,Mr=new Lh,bn=new ga,mc=new Y,En=new Y,Tn=new Y,wn=new Y,qs=new Y,An=new Y,gc=new Y,Rn=new Y,ti=class extends ei{constructor(e=new Dt,t=new ul){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){An.set(0,0,0);for(let o=0,c=a.length;o<c;o++){let l=s[o],h=a[o];l!==0&&(qs.fromBufferAttribute(h,e),n?An.addScaledVector(qs,l):An.addScaledVector(qs.sub(t),l))}t.add(An)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bn.copy(i.boundingSphere),bn.applyMatrix4(a),Mr.copy(e.ray).recast(e.near),!(bn.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(bn,mc)===null||Mr.origin.distanceToSquared(mc)>(e.far-e.near)**2))&&(fc.copy(a).invert(),Mr.copy(e.ray).applyMatrix4(fc),!(i.boundingBox!==null&&Mr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Mr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,c=a.attributes.uv,l=a.attributes.uv1,h=a.attributes.normal,d=a.groups,u=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,g=d.length;p<g;p++){let S=d[p],m=n[S.materialIndex],f=Math.max(S.start,u.start),x=Math.min(s.count,Math.min(S.start+S.count,u.start+u.count));for(let R=f,v=x;R<v;R+=3){let T=s.getX(R),C=s.getX(R+1),P=s.getX(R+2);r=Cn(this,m,e,i,c,l,h,T,C,P),r&&(r.faceIndex=Math.floor(R/3),r.face.materialIndex=S.materialIndex,t.push(r))}}else{let p=Math.max(0,u.start),g=Math.min(s.count,u.start+u.count);for(let S=p,m=g;S<m;S+=3){let f=s.getX(S),x=s.getX(S+1),R=s.getX(S+2);r=Cn(this,n,e,i,c,l,h,f,x,R),r&&(r.faceIndex=Math.floor(S/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let p=0,g=d.length;p<g;p++){let S=d[p],m=n[S.materialIndex],f=Math.max(S.start,u.start),x=Math.min(o.count,Math.min(S.start+S.count,u.start+u.count));for(let R=f,v=x;R<v;R+=3){let T=R,C=R+1,P=R+2;r=Cn(this,m,e,i,c,l,h,T,C,P),r&&(r.faceIndex=Math.floor(R/3),r.face.materialIndex=S.materialIndex,t.push(r))}}else{let p=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let S=p,m=g;S<m;S+=3){let f=S,x=S+1,R=S+2;r=Cn(this,n,e,i,c,l,h,f,x,R),r&&(r.faceIndex=Math.floor(S/3),t.push(r))}}}};function mp(e,t,i,r,a,n,s,o){let c;if(t.side===Kt?c=r.intersectTriangle(s,n,a,!0,o):c=r.intersectTriangle(a,n,s,t.side===lr,o),c===null)return null;Rn.copy(o),Rn.applyMatrix4(e.matrixWorld);let l=i.ray.origin.distanceTo(Rn);return l<i.near||l>i.far?null:{distance:l,point:Rn.clone(),object:e}}function Cn(e,t,i,r,a,n,s,o,c,l){e.getVertexPosition(o,En),e.getVertexPosition(c,Tn),e.getVertexPosition(l,wn);let h=mp(e,t,i,r,En,Tn,wn,gc);if(h){let d=new Y;Aa.getBarycoord(gc,En,Tn,wn,d),a&&(h.uv=Aa.getInterpolatedAttribute(a,o,c,l,d,new Oe)),n&&(h.uv1=Aa.getInterpolatedAttribute(n,o,c,l,d,new Oe)),s&&(h.normal=Aa.getInterpolatedAttribute(s,o,c,l,d,new Y),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new Y,materialIndex:0};Aa.getNormal(En,Tn,wn,u.normal),h.face=u,h.barycoord=d}return h}var Ih=class extends pi{constructor(e=null,t=1,i=1,r,a,n,s,o,c=Bt,l=Bt,h,d){super(null,n,s,o,c,l,r,a,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vc=class extends xi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qr=new St,_c=new St,Pn=[],Mc=new Rr,gp=new St,La=new ti,Ia=new ga,vp=class extends ti{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,gp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qr),Mc.copy(e.boundingBox).applyMatrix4(qr),this.boundingBox.union(Mc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ga),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qr),Ia.copy(e.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(Ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(i),e.ray.intersectsSphere(Ia)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,qr),_c.multiplyMatrices(i,qr),La.matrixWorld=_c,La.raycast(e,Pn);for(let n=0,s=Pn.length;n<s;n++){let o=Pn[n];o.instanceId=a,o.object=this,t.push(o)}Pn.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ih(new Float32Array(r*this.count),r,this.count,al,_i));let a=this.morphTexture.source.data.data,n=0;for(let c=0;c<i.length;c++)n+=i[c];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;return a[o]=s,a.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sr=new ga,_p=new Oe(.5,.5),Ln=new Y,dl=class{constructor(e=new nr,t=new nr,i=new nr,r=new nr,a=new nr,n=new nr){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ci,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],c=a[3],l=a[4],h=a[5],d=a[6],u=a[7],p=a[8],g=a[9],S=a[10],m=a[11],f=a[12],x=a[13],R=a[14],v=a[15];if(r[0].setComponents(c-n,u-l,m-p,v-f).normalize(),r[1].setComponents(c+n,u+l,m+p,v+f).normalize(),r[2].setComponents(c+s,u+h,m+g,v+x).normalize(),r[3].setComponents(c-s,u-h,m-g,v-x).normalize(),i)r[4].setComponents(o,d,S,R).normalize(),r[5].setComponents(c-o,u-d,m-S,v-R).normalize();else if(r[4].setComponents(c-o,u-d,m-S,v-R).normalize(),t===Ci)r[5].setComponents(c+o,u+d,m+S,v+R).normalize();else if(t===qa)r[5].setComponents(o,d,S,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sr)}intersectsSprite(e){Sr.center.set(0,0,0);let t=_p.distanceTo(e.center);return Sr.radius=.7071067811865476+t,Sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ln.x=r.normal.x>0?e.max.x:e.min.x,Ln.y=r.normal.y>0?e.max.y:e.min.y,Ln.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ln)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nh=class extends hr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ts=new Y,is=new Y,Sc=new St,Na=new Lh,In=new ga,Js=new Y,xc=new Y,Mp=class extends ei{constructor(e=new Dt,t=new Nh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)ts.fromBufferAttribute(t,r-1),is.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ts.distanceTo(is);e.setAttribute("lineDistance",new ot(i,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),In.copy(i.boundingSphere),In.applyMatrix4(r),In.radius+=a,e.ray.intersectsSphere(In)===!1)return;Sc.copy(r).invert(),Na.copy(e.ray).applyMatrix4(Sc);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,c=this.isLineSegments?2:1,l=i.index,h=i.attributes.position;if(l!==null){let d=Math.max(0,n.start),u=Math.min(l.count,n.start+n.count);for(let p=d,g=u-1;p<g;p+=c){let S=l.getX(p),m=l.getX(p+1),f=Nn(this,e,Na,o,S,m,p);f&&t.push(f)}if(this.isLineLoop){let p=l.getX(u-1),g=l.getX(d),S=Nn(this,e,Na,o,p,g,u-1);S&&t.push(S)}}else{let d=Math.max(0,n.start),u=Math.min(h.count,n.start+n.count);for(let p=d,g=u-1;p<g;p+=c){let S=Nn(this,e,Na,o,p,p+1,p);S&&t.push(S)}if(this.isLineLoop){let p=Nn(this,e,Na,o,u-1,d,u-1);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function Nn(e,t,i,r,a,n,s){let o=e.geometry.attributes.position;if(ts.fromBufferAttribute(o,a),is.fromBufferAttribute(o,n),i.distanceSqToSegment(ts,is,Js,xc)>r)return;Js.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Js);if(!(c<t.near||c>t.far))return{distance:c,point:xc.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var yc=new Y,bc=new Y,Sp=class extends Mp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)yc.fromBufferAttribute(t,r),bc.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+yc.distanceTo(bc);e.setAttribute("lineDistance",new ot(i,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Uh=class extends pi{constructor(e=[],t=Er,i,r,a,n,s,o,c,l){super(e,t,i,r,a,n,s,o,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pl=class extends pi{constructor(e,t,i,r,a,n,s,o,c){super(e,t,i,r,a,n,s,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ja=class extends pi{constructor(e,t,i=Li,r,a,n,s=Bt,o=Bt,c,l=ji,h=1){if(l!==ji&&l!==yr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,a,n,s,o,l,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xp=class extends Ja{constructor(e,t=Li,i=Er,r,a,n=Bt,s=Bt,o,c=ji){let l={width:e,height:e,depth:1},h=[l,l,l,l,l,l];super(e,e,t,i,r,a,n,s,o,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Dh=class extends pi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ns=class Oh extends Dt{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,r,i,t,s,n,0),g("z","y","x",1,-1,r,i,-t,s,n,1),g("x","z","y",1,1,t,r,i,a,s,2),g("x","z","y",1,-1,t,r,-i,a,s,3),g("x","y","z",1,-1,t,i,r,a,n,4),g("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(d,2));function g(S,m,f,x,R,v,T,C,P,_,b){let X=v/P,G=T/_,H=v/2,D=T/2,V=C/2,Z=P+1,oe=_+1,O=0,J=0,q=new Y;for(let K=0;K<oe;K++){let Q=K*G-D;for(let ye=0;ye<Z;ye++){let ue=ye*X-H;q[S]=ue*x,q[m]=Q*R,q[f]=V,l.push(q.x,q.y,q.z),q[S]=0,q[m]=0,q[f]=C>0?1:-1,h.push(q.x,q.y,q.z),d.push(ye/P),d.push(1-K/_),O+=1}}for(let K=0;K<_;K++)for(let Q=0;Q<P;Q++){let ye=u+Q+Z*K,ue=u+Q+Z*(K+1),Ne=u+(Q+1)+Z*(K+1),Se=u+(Q+1)+Z*K;c.push(ye,ue,Se),c.push(ue,Ne,Se),J+=6}o.addGroup(p,J,b),p+=J,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oh(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yp=class Fh extends Dt{constructor(t=1,i=1,r=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:i,capSegments:r,radialSegments:a,heightSegments:n},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let s=[],o=[],c=[],l=[],h=i/2,d=Math.PI/2*t,u=i,p=2*d+u,g=r*2+n,S=a+1,m=new Y,f=new Y;for(let x=0;x<=g;x++){let R=0,v=0,T=0,C=0;if(x<=r){let b=x/r,X=b*Math.PI/2;v=-h-t*Math.cos(X),T=t*Math.sin(X),C=-t*Math.cos(X),R=b*d}else if(x<=r+n){let b=(x-r)/n;v=-h+b*i,T=t,C=0,R=d+b*u}else{let b=(x-r-n)/r,X=b*Math.PI/2;v=h+t*Math.sin(X),T=t*Math.cos(X),C=t*Math.sin(X),R=d+u+b*d}let P=Math.max(0,Math.min(1,R/p)),_=0;x===0?_=.5/a:x===g&&(_=-.5/a);for(let b=0;b<=a;b++){let X=b/a,G=X*Math.PI*2,H=Math.sin(G),D=Math.cos(G);f.x=-T*D,f.y=v,f.z=T*H,o.push(f.x,f.y,f.z),m.set(-T*D,C,T*H),m.normalize(),c.push(m.x,m.y,m.z),l.push(X+_,P)}if(x>0){let b=(x-1)*S;for(let X=0;X<a;X++){let G=b+X,H=b+X+1,D=x*S+X,V=x*S+X+1;s.push(G,H,D),s.push(H,V,D)}}}this.setIndex(s),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fh(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Bh=class Gh extends Dt{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:c};let l=this;a=Math.floor(a),n=Math.floor(n);let h=[],d=[],u=[],p=[],g=0,S=[],m=r/2,f=0;x(),s===!1&&(t>0&&R(!0),i>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(p,2));function x(){let v=new Y,T=new Y,C=0,P=(i-t)/r;for(let _=0;_<=n;_++){let b=[],X=_/n,G=X*(i-t)+t;for(let H=0;H<=a;H++){let D=H/a,V=D*c+o,Z=Math.sin(V),oe=Math.cos(V);T.x=G*Z,T.y=-X*r+m,T.z=G*oe,d.push(T.x,T.y,T.z),v.set(Z,P,oe).normalize(),u.push(v.x,v.y,v.z),p.push(D,1-X),b.push(g++)}S.push(b)}for(let _=0;_<a;_++)for(let b=0;b<n;b++){let X=S[b][_],G=S[b+1][_],H=S[b+1][_+1],D=S[b][_+1];(t>0||b!==0)&&(h.push(X,G,D),C+=3),(i>0||b!==n-1)&&(h.push(G,H,D),C+=3)}l.addGroup(f,C,0),f+=C}function R(v){let T=g,C=new Oe,P=new Y,_=0,b=v===!0?t:i,X=v===!0?1:-1;for(let H=1;H<=a;H++)d.push(0,m*X,0),u.push(0,X,0),p.push(.5,.5),g++;let G=g;for(let H=0;H<=a;H++){let D=H/a*c+o,V=Math.cos(D),Z=Math.sin(D);P.x=b*Z,P.y=m*X,P.z=b*V,d.push(P.x,P.y,P.z),u.push(0,X,0),C.x=V*.5+.5,C.y=Z*.5*X+.5,p.push(C.x,C.y),g++}for(let H=0;H<a;H++){let D=T+H,V=G+H;v===!0?h.push(V,V+1,D):h.push(V+1,V,D),_+=3}l.addGroup(f,_,v===!0?1:2),f+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gh(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bp=class Vh extends Bh{constructor(t=1,i=1,r=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,i,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new Vh(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ep=class kh extends Dt{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let n=[],s=[];o(a),l(r),h(),this.setAttribute("position",new ot(n,3)),this.setAttribute("normal",new ot(n.slice(),3)),this.setAttribute("uv",new ot(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let R=new Y,v=new Y,T=new Y;for(let C=0;C<i.length;C+=3)p(i[C+0],R),p(i[C+1],v),p(i[C+2],T),c(R,v,T,x)}function c(x,R,v,T){let C=T+1,P=[];for(let _=0;_<=C;_++){P[_]=[];let b=x.clone().lerp(v,_/C),X=R.clone().lerp(v,_/C),G=C-_;for(let H=0;H<=G;H++)H===0&&_===C?P[_][H]=b:P[_][H]=b.clone().lerp(X,H/G)}for(let _=0;_<C;_++)for(let b=0;b<2*(C-_)-1;b++){let X=Math.floor(b/2);b%2===0?(u(P[_][X+1]),u(P[_+1][X]),u(P[_][X])):(u(P[_][X+1]),u(P[_+1][X+1]),u(P[_+1][X]))}}function l(x){let R=new Y;for(let v=0;v<n.length;v+=3)R.x=n[v+0],R.y=n[v+1],R.z=n[v+2],R.normalize().multiplyScalar(x),n[v+0]=R.x,n[v+1]=R.y,n[v+2]=R.z}function h(){let x=new Y;for(let R=0;R<n.length;R+=3){x.x=n[R+0],x.y=n[R+1],x.z=n[R+2];let v=m(x)/2/Math.PI+.5,T=f(x)/Math.PI+.5;s.push(v,1-T)}g(),d()}function d(){for(let x=0;x<s.length;x+=6){let R=s[x+0],v=s[x+2],T=s[x+4],C=Math.max(R,v,T),P=Math.min(R,v,T);C>.9&&P<.1&&(R<.2&&(s[x+0]+=1),v<.2&&(s[x+2]+=1),T<.2&&(s[x+4]+=1))}}function u(x){n.push(x.x,x.y,x.z)}function p(x,R){let v=x*3;R.x=t[v+0],R.y=t[v+1],R.z=t[v+2]}function g(){let x=new Y,R=new Y,v=new Y,T=new Y,C=new Oe,P=new Oe,_=new Oe;for(let b=0,X=0;b<n.length;b+=9,X+=6){x.set(n[b+0],n[b+1],n[b+2]),R.set(n[b+3],n[b+4],n[b+5]),v.set(n[b+6],n[b+7],n[b+8]),C.set(s[X+0],s[X+1]),P.set(s[X+2],s[X+3]),_.set(s[X+4],s[X+5]),T.copy(x).add(R).add(v).divideScalar(3);let G=m(T);S(C,X+0,x,G),S(P,X+2,R,G),S(_,X+4,v,G)}}function S(x,R,v,T){T<0&&x.x===1&&(s[R]=x.x-1),v.x===0&&v.z===0&&(s[R]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kh(t.vertices,t.indices,t.radius,t.detail)}},Ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,c;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),c=i[r]-n,c<0)s=r+1;else if(c>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let l=i[r],h=i[r+1]-l,d=(n-l)/h;return(r+d)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new Oe:new Y);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new Y,r=[],a=[],n=[],s=new Y,o=new St;for(let u=0;u<=e;u++){let p=u/e;r[u]=this.getTangentAt(p,new Y)}a[0]=new Y,n[0]=new Y;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let u=1;u<=e;u++){if(a[u]=a[u-1].clone(),n[u]=n[u-1].clone(),s.crossVectors(r[u-1],r[u]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(rt(r[u-1].dot(r[u]),-1,1));a[u].applyMatrix4(o.makeRotationAxis(s,p))}n[u].crossVectors(r[u],a[u])}if(t===!0){let u=Math.acos(rt(a[0].dot(a[e]),-1,1));u/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(u=-u);for(let p=1;p<=e;p++)a[p].applyMatrix4(o.makeRotationAxis(r[p],u*p)),n[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},fl=class extends Ui{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new Oe){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),c=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,u=c-this.aY;o=d*l-u*h+this.aX,c=d*h+u*l+this.aY}return i.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Tp=class extends fl{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function ml(){let e=0,t=0,i=0,r=0;function a(n,s,o,c){e=n,t=o,i=-3*n+3*s-2*o-c,r=2*n-2*s+o+c}return{initCatmullRom:function(n,s,o,c,l){a(s,o,l*(o-n),l*(c-s))},initNonuniformCatmullRom:function(n,s,o,c,l,h,d){let u=(s-n)/l-(o-n)/(l+h)+(o-s)/h,p=(o-s)/h-(c-s)/(h+d)+(c-o)/d;u*=h,p*=h,a(s,o,u,p)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}var Ec=new Y,Tc=new Y,Ks=new ml,Zs=new ml,$s=new ml,wp=class extends Ui{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new Y){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let c,l;this.closed||s>0?c=r[(s-1)%a]:(Tc.subVectors(r[0],r[1]).add(r[0]),c=Tc);let h=r[s%a],d=r[(s+1)%a];if(this.closed||s+2<a?l=r[(s+2)%a]:(Ec.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=Ec),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),u),g=Math.pow(h.distanceToSquared(d),u),S=Math.pow(d.distanceToSquared(l),u);g<1e-4&&(g=1),p<1e-4&&(p=g),S<1e-4&&(S=g),Ks.initNonuniformCatmullRom(c.x,h.x,d.x,l.x,p,g,S),Zs.initNonuniformCatmullRom(c.y,h.y,d.y,l.y,p,g,S),$s.initNonuniformCatmullRom(c.z,h.z,d.z,l.z,p,g,S)}else this.curveType==="catmullrom"&&(Ks.initCatmullRom(c.x,h.x,d.x,l.x,this.tension),Zs.initCatmullRom(c.y,h.y,d.y,l.y,this.tension),$s.initCatmullRom(c.z,h.z,d.z,l.z,this.tension));return i.set(Ks.calc(o),Zs.calc(o),$s.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Y().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wc(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,c=e*o;return(2*i-2*r+n+s)*c+(-3*i+3*r-2*n-s)*o+n*e+i}function Ap(e,t){let i=1-e;return i*i*t}function Rp(e,t){return 2*(1-e)*e*t}function Cp(e,t){return e*e*t}function za(e,t,i,r){return Ap(e,t)+Rp(e,i)+Cp(e,r)}function Pp(e,t){let i=1-e;return i*i*i*t}function Lp(e,t){let i=1-e;return 3*i*i*e*t}function Ip(e,t){return 3*(1-e)*e*e*t}function Np(e,t){return e*e*e*t}function Ha(e,t,i,r,a){return Pp(e,t)+Lp(e,i)+Ip(e,r)+Np(e,a)}var zh=class extends Ui{constructor(e=new Oe,t=new Oe,i=new Oe,r=new Oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Oe){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Ha(e,r.x,a.x,n.x,s.x),Ha(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Up=class extends Ui{constructor(e=new Y,t=new Y,i=new Y,r=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Y){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Ha(e,r.x,a.x,n.x,s.x),Ha(e,r.y,a.y,n.y,s.y),Ha(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hh=class extends Ui{constructor(e=new Oe,t=new Oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dp=class extends Ui{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Y){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wh=class extends Ui{constructor(e=new Oe,t=new Oe,i=new Oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Oe){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(za(e,r.x,a.x,n.x),za(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Op=class extends Ui{constructor(e=new Y,t=new Y,i=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Y){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(za(e,r.x,a.x,n.x),za(e,r.y,a.y,n.y),za(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xh=class extends Ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Oe){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],c=r[n],l=r[n>r.length-2?r.length-1:n+1],h=r[n>r.length-3?r.length-1:n+2];return i.set(wc(s,o.x,c.x,l.x,h.x),wc(s,o.y,c.y,l.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Oe().fromArray(r))}return this}},Ac=Object.freeze({__proto__:null,ArcCurve:Tp,CatmullRomCurve3:wp,CubicBezierCurve:zh,CubicBezierCurve3:Up,EllipseCurve:fl,LineCurve:Hh,LineCurve3:Dp,QuadraticBezierCurve:Wh,QuadraticBezierCurve3:Op,SplineCurve:Xh}),Fp=class extends Ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ac[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),c=o===0?0:1-n/o;return s.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let c=0;c<o.length;c++){let l=o[c];i&&i.equals(l)||(t.push(l),i=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Ac[r.type]().fromJSON(r))}return this}},Jo=class extends Fp{constructor(e){super(),this.type="Path",this.currentPoint=new Oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Hh(this.currentPoint.clone(),new Oe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Wh(this.currentPoint.clone(),new Oe(e,t),new Oe(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new zh(this.currentPoint.clone(),new Oe(e,t),new Oe(i,r),new Oe(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Xh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let c=new fl(e,t,i,r,a,n,s,o);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},jh=class extends Jo{constructor(e){super(e),this.uuid=ma(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Jo().fromJSON(r))}return this}};function Bp(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=Yh(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,c,l;if(r&&(n=Hp(e,t,n,i)),e.length>80*i){o=e[0],c=e[1];let h=o,d=c;for(let u=i;u<a;u+=i){let p=e[u],g=e[u+1];p<o&&(o=p),g<c&&(c=g),p>h&&(h=p),g>d&&(d=g)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return Ka(n,s,i,o,c,l,0),s}function Yh(e,t,i,r,a){let n;if(a===ef(e,t,i,r)>0)for(let s=t;s<i;s+=r)n=Rc(s/r|0,e[s],e[s+1],n);else for(let s=i-r;s>=t;s-=r)n=Rc(s/r|0,e[s],e[s+1],n);return n&&pa(n,n.next)&&($a(n),n=n.next),n}function wr(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(pa(i,i.next)||bt(i.prev,i,i.next)===0)){if($a(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function Ka(e,t,i,r,a,n,s){if(!e)return;!s&&n&&qp(e,r,a,n);let o=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(n?Vp(e,r,a,n):Gp(e)){t.push(c.i,e.i,l.i),$a(e),e=l.next,o=l.next;continue}if(e=l,e===o){s?s===1?(e=kp(wr(e),t),Ka(e,t,i,r,a,n,2)):s===2&&zp(e,t,i,r,a,n):Ka(wr(e),t,i,r,a,n,1);break}}}function Gp(e){let t=e.prev,i=e,r=e.next;if(bt(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,o=t.y,c=i.y,l=r.y,h=Math.min(a,n,s),d=Math.min(o,c,l),u=Math.max(a,n,s),p=Math.max(o,c,l),g=r.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&Ba(a,o,n,c,s,l,g.x,g.y)&&bt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vp(e,t,i,r){let a=e.prev,n=e,s=e.next;if(bt(a,n,s)>=0)return!1;let o=a.x,c=n.x,l=s.x,h=a.y,d=n.y,u=s.y,p=Math.min(o,c,l),g=Math.min(h,d,u),S=Math.max(o,c,l),m=Math.max(h,d,u),f=Ko(p,g,t,i,r),x=Ko(S,m,t,i,r),R=e.prevZ,v=e.nextZ;for(;R&&R.z>=f&&v&&v.z<=x;){if(R.x>=p&&R.x<=S&&R.y>=g&&R.y<=m&&R!==a&&R!==s&&Ba(o,h,c,d,l,u,R.x,R.y)&&bt(R.prev,R,R.next)>=0||(R=R.prevZ,v.x>=p&&v.x<=S&&v.y>=g&&v.y<=m&&v!==a&&v!==s&&Ba(o,h,c,d,l,u,v.x,v.y)&&bt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;R&&R.z>=f;){if(R.x>=p&&R.x<=S&&R.y>=g&&R.y<=m&&R!==a&&R!==s&&Ba(o,h,c,d,l,u,R.x,R.y)&&bt(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;v&&v.z<=x;){if(v.x>=p&&v.x<=S&&v.y>=g&&v.y<=m&&v!==a&&v!==s&&Ba(o,h,c,d,l,u,v.x,v.y)&&bt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function kp(e,t){let i=e;do{let r=i.prev,a=i.next.next;!pa(r,a)&&Jh(r,i,i.next,a)&&Za(r,a)&&Za(a,r)&&(t.push(r.i,i.i,a.i),$a(i),$a(i.next),i=e=a),i=i.next}while(i!==e);return wr(i)}function zp(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Zp(s,o)){let c=Kh(s,o);s=wr(s,s.next),c=wr(c,c.next),Ka(s,t,i,r,a,n,0),Ka(c,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function Hp(e,t,i,r){let a=[];for(let n=0,s=t.length;n<s;n++){let o=t[n]*r,c=n<s-1?t[n+1]*r:e.length,l=Yh(e,o,c,r,!1);l===l.next&&(l.steiner=!0),a.push(Kp(l))}a.sort(Wp);for(let n=0;n<a.length;n++)i=Xp(a[n],i);return i}function Wp(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);i=r-a}return i}function Xp(e,t){let i=jp(e,t);if(!i)return t;let r=Kh(i,e);return wr(r,r.next),wr(i,i.next)}function jp(e,t){let i=t,r=e.x,a=e.y,n=-1/0,s;if(pa(e,i))return i;do{if(pa(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let d=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=r&&d>n&&(n=d,s=i.x<i.next.x?i:i.next,d===r))return s}i=i.next}while(i!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0;i=s;do{if(r>=i.x&&i.x>=c&&r!==i.x&&qh(a<l?r:n,a,c,l,a<l?n:r,a,i.x,i.y)){let d=Math.abs(a-i.y)/(r-i.x);Za(i,e)&&(d<h||d===h&&(i.x>s.x||i.x===s.x&&Yp(s,i)))&&(s=i,h=d)}i=i.next}while(i!==o);return s}function Yp(e,t){return bt(e.prev,e,t.prev)<0&&bt(t.next,e,e.next)<0}function qp(e,t,i,r){let a=e;do a.z===0&&(a.z=Ko(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,Jp(a)}function Jp(e){let t,i=1;do{let r=e,a;e=null;let n=null;for(t=0;r;){t++;let s=r,o=0;for(let l=0;l<i&&(o++,s=s.nextZ,!!s);l++);let c=i;for(;o>0||c>0&&s;)o!==0&&(c===0||!s||r.z<=s.z)?(a=r,r=r.nextZ,o--):(a=s,s=s.nextZ,c--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;r=s}n.nextZ=null,i*=2}while(t>1);return e}function Ko(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Kp(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function qh(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function Ba(e,t,i,r,a,n,s,o){return!(e===s&&t===o)&&qh(e,t,i,r,a,n,s,o)}function Zp(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!$p(e,t)&&(Za(e,t)&&Za(t,e)&&Qp(e,t)&&(bt(e.prev,e,t.prev)||bt(e,t.prev,t))||pa(e,t)&&bt(e.prev,e,e.next)>0&&bt(t.prev,t,t.next)>0)}function bt(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function pa(e,t){return e.x===t.x&&e.y===t.y}function Jh(e,t,i,r){let a=Dn(bt(e,t,i)),n=Dn(bt(e,t,r)),s=Dn(bt(i,r,e)),o=Dn(bt(i,r,t));return!!(a!==n&&s!==o||a===0&&Un(e,i,t)||n===0&&Un(e,r,t)||s===0&&Un(i,e,r)||o===0&&Un(i,t,r))}function Un(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function Dn(e){return e>0?1:e<0?-1:0}function $p(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&Jh(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function Za(e,t){return bt(e.prev,e,e.next)<0?bt(e,t,e.next)>=0&&bt(e,e.prev,t)>=0:bt(e,t,e.prev)<0||bt(e,e.next,t)<0}function Qp(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function Kh(e,t){let i=Zo(e.i,e.x,e.y),r=Zo(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function Rc(e,t,i,r){let a=Zo(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function $a(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Zo(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ef(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var tf=class{static triangulate(e,t,i=2){return Bp(e,t,i)}},Qs=class Zh{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return Zh.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];Cc(t),Pc(r,t);let s=t.length;i.forEach(Cc);for(let c=0;c<i.length;c++)a.push(s),s+=i[c].length,Pc(r,i[c]);let o=tf.triangulate(r,a);for(let c=0;c<o.length;c+=3)n.push(o.slice(c,c+3));return n}};function Cc(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Pc(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var rf=class $h extends Ep{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new $h(t.radius,t.detail)}},gl=class Qh extends Dt{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),c=Math.floor(a),l=o+1,h=c+1,d=t/o,u=i/c,p=[],g=[],S=[],m=[];for(let f=0;f<h;f++){let x=f*u-s;for(let R=0;R<l;R++){let v=R*d-n;g.push(v,-x,0),S.push(0,0,1),m.push(R/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let x=0;x<o;x++){let R=x+l*f,v=x+l*(f+1),T=x+1+l*(f+1),C=x+1+l*f;p.push(R,v,C),p.push(v,T,C)}this.setIndex(p),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(S,3)),this.setAttribute("uv",new ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qh(t.width,t.height,t.widthSegments,t.heightSegments)}},af=class eu extends Dt{constructor(t=.5,i=1,r=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:s},r=Math.max(3,r),a=Math.max(1,a);let o=[],c=[],l=[],h=[],d=t,u=(i-t)/a,p=new Y,g=new Oe;for(let S=0;S<=a;S++){for(let m=0;m<=r;m++){let f=n+m/r*s;p.x=d*Math.cos(f),p.y=d*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/i+1)/2,g.y=(p.y/i+1)/2,h.push(g.x,g.y)}d+=u}for(let S=0;S<a;S++){let m=S*(r+1);for(let f=0;f<r;f++){let x=f+m,R=x,v=x+r+1,T=x+r+2,C=x+1;o.push(R,v,C),o.push(v,T,C)}}this.setIndex(o),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new eu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},nf=class tu extends Dt{constructor(t=new jh([new Oe(0,.5),new Oe(-.5,-.5),new Oe(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],n=[],s=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(n,3)),this.setAttribute("uv",new ot(s,2));function l(h){let d=a.length/3,u=h.extractPoints(i),p=u.shape,g=u.holes;Qs.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let x=g[m];Qs.isClockWise(x)===!0&&(g[m]=x.reverse())}let S=Qs.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let x=g[m];p=p.concat(x)}for(let m=0,f=p.length;m<f;m++){let x=p[m];a.push(x.x,x.y,0),n.push(0,0,1),s.push(x.x,x.y)}for(let m=0,f=S.length;m<f;m++){let x=S[m],R=x[0]+d,v=x[1]+d,T=x[2]+d;r.push(R,v,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return sf(i,t)}static fromJSON(t,i){let r=[];for(let a=0,n=t.shapes.length;a<n;a++){let s=i[t.shapes[a]];r.push(s)}return new tu(r,t.curveSegments)}};function sf(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}var of=class iu extends Dt{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let c=Math.min(s+o,Math.PI),l=0,h=[],d=new Y,u=new Y,p=[],g=[],S=[],m=[];for(let f=0;f<=r;f++){let x=[],R=f/r,v=s+R*o,T=t*Math.cos(v),C=Math.sqrt(t*t-T*T),P=0;f===0&&s===0?P=.5/i:f===r&&c===Math.PI&&(P=-.5/i);for(let _=0;_<=i;_++){let b=_/i,X=a+b*n;d.x=-C*Math.cos(X),d.y=T,d.z=C*Math.sin(X),g.push(d.x,d.y,d.z),u.copy(d).normalize(),S.push(u.x,u.y,u.z),m.push(b+P,1-R),x.push(l++)}h.push(x)}for(let f=0;f<r;f++)for(let x=0;x<i;x++){let R=h[f][x+1],v=h[f][x],T=h[f+1][x],C=h[f+1][x+1];(f!==0||s>0)&&p.push(R,v,C),(f!==r-1||c<Math.PI)&&p.push(v,T,C)}this.setIndex(p),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(S,3)),this.setAttribute("uv",new ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new iu(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},lf=class ru extends Dt{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:s,thetaLength:o},r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=new Y,p=new Y,g=new Y;for(let S=0;S<=r;S++){let m=s+S/r*o;for(let f=0;f<=a;f++){let x=f/a*n;p.x=(t+i*Math.cos(m))*Math.cos(x),p.y=(t+i*Math.cos(m))*Math.sin(x),p.z=i*Math.sin(m),l.push(p.x,p.y,p.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),g.subVectors(p,u).normalize(),h.push(g.x,g.y,g.z),d.push(f/a),d.push(S/r)}}for(let S=1;S<=r;S++)for(let m=1;m<=a;m++){let f=(a+1)*S+m-1,x=(a+1)*(S-1)+m-1,R=(a+1)*(S-1)+m,v=(a+1)*S+m;c.push(f,x,v),c.push(x,R,v)}this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ru(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function fa(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(Lc(a))a.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(Lc(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function qt(e){let t={};for(let i=0;i<e.length;i++){let r=fa(e[i]);for(let a in r)t[a]=r[a]}return t}function Lc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function cf(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function au(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:st.workingColorSpace}var hf={clone:fa,merge:qt},uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ni=class extends hr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uf,this.fragmentShader=df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fa(e.uniforms),this.uniformsGroups=cf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(r.value);break;case"v2":this.uniforms[i].value=new Oe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(r.value);break;case"v4":this.uniforms[i].value=new At().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new St().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pf=class extends Ni{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ff=class extends hr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mf=class extends hr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ze(16777215),this.specular=new Ze(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=rs,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gf=class extends hr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=rs,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vf=class extends hr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_f=class extends hr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Jr(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function eo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Qa=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mf=class extends Qa{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zl,endingEnd:Zl}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case $l:a=e,s=2*t-i;break;case Ql:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case $l:n=e,o=2*i-t;break;case Ql:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let c=(i-t)*.5,l=this.valueSize;this._weightPrev=c/(t-s),this._weightNext=c/(o-i),this._offsetPrev=a*l,this._offsetNext=n*l}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,c=o-s,l=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-t)/(r-t),g=p*p,S=g*p,m=-d*S+2*d*g-d*p,f=(1+d)*S+(-1.5-2*d)*g+(-.5+d)*p+1,x=(-1-u)*S+(1.5+u)*g+.5*p,R=u*S-u*g;for(let v=0;v!==s;++v)a[v]=m*n[l+v]+f*n[c+v]+x*n[o+v]+R*n[h+v];return a}},Sf=class extends Qa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,c=o-s,l=(i-t)/(r-t),h=1-l;for(let d=0;d!==s;++d)a[d]=n[c+d]*h+n[o+d]*l;return a}},xf=class extends Qa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yf=class extends Qa{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,c=o-s,l=this.inTangents,h=this.outTangents;if(!l||!h){let p=(i-t)/(r-t),g=1-p;for(let S=0;S!==s;++S)a[S]=n[c+S]*g+n[o+S]*p;return a}let d=s*2,u=e-1;for(let p=0;p!==s;++p){let g=n[c+p],S=n[o+p],m=u*d+p*2,f=h[m],x=h[m+1],R=e*d+p*2,v=l[R],T=l[R+1],C=Ef(i,t,f,v,r);a[p]=nu(C,g,x,T,S)}return a}};function nu(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function bf(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function Ef(e,t,i,r,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let o=nu(n,t,i,r,a)-e;if(Math.abs(o)<1e-10)break;let c=bf(n,t,i,r,a);if(Math.abs(c)<1e-10)break;n=Math.max(0,Math.min(1,n-o/c))}return n}var Di=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jr(t,this.TimeBufferType),this.values=Jr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Jr(e.times,Array),values:Jr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),eo(e.settings)&&(i.settings={inTangents:Jr(e.settings.inTangents,Array),outTangents:Jr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new xf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zn:t=this.InterpolantFactoryMethodDiscrete;break;case Yo:t=this.InterpolantFactoryMethodLinear;break;case Ts:t=this.InterpolantFactoryMethodSmooth;break;case Kl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ye("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zn;case this.InterpolantFactoryMethodLinear:return Yo;case this.InterpolantFactoryMethodSmooth:return Ts;case this.InterpolantFactoryMethodBezier:return Kl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;eo(this.settings)&&(Ic(this.settings.inTangents,e),Ic(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){Ke("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){Ke("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&Hd(r))for(let s=0,o=r.length;s!==o;++s){let c=r[s];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,s,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ts,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,c=e[s],l=e[s+1];if(c!==l&&(s!==1||c!==e[0]))if(r)o=!0;else{let h=s*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let g=t[h+p];if(g!==t[d+p]||g!==t[u+p]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let h=s*i,d=n*i;for(let u=0;u!==i;++u)t[d+u]=t[h+u]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,c=0;c!==i;++c)t[o+c]=t[s+c];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,eo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Ic(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=Yo;var en=class extends Di{constructor(e,t,i){super(e,t,i)}};en.prototype.ValueTypeName="bool";en.prototype.ValueBufferType=Array;en.prototype.DefaultInterpolation=Zn;en.prototype.InterpolantFactoryMethodLinear=void 0;en.prototype.InterpolantFactoryMethodSmooth=void 0;var Tf=class extends Di{constructor(e,t,i,r){super(e,t,i,r)}};Tf.prototype.ValueTypeName="color";var wf=class extends Di{constructor(e,t,i,r){super(e,t,i,r)}};wf.prototype.ValueTypeName="number";var Af=class extends Qa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),c=e*s;for(let l=c+s;c!==l;c+=4)cr.slerpFlat(a,0,n,c-s,n,c,o);return a}},su=class extends Di{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Af(this.times,this.values,this.getValueSize(),e)}};su.prototype.ValueTypeName="quaternion";su.prototype.InterpolantFactoryMethodSmooth=void 0;var tn=class extends Di{constructor(e,t,i){super(e,t,i)}};tn.prototype.ValueTypeName="string";tn.prototype.ValueBufferType=Array;tn.prototype.DefaultInterpolation=Zn;tn.prototype.InterpolantFactoryMethodLinear=void 0;tn.prototype.InterpolantFactoryMethodSmooth=void 0;var Rf=class extends Di{constructor(e,t,i,r){super(e,t,i,r)}};Rf.prototype.ValueTypeName="vector";var Cf=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(l){s++,a===!1&&r.onStart!==void 0&&r.onStart(l,n,s),a=!0},this.itemEnd=function(l){n++,r.onProgress!==void 0&&r.onProgress(l,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(l){r.onError!==void 0&&r.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),o?o(l):l},this.setURLModifier=function(l){return o=l,this},this.addHandler=function(l,h){return c.push(l,h),this},this.removeHandler=function(l){let h=c.indexOf(l);return h!==-1&&c.splice(h,2),this},this.getHandler=function(l){for(let h=0,d=c.length;h<d;h+=2){let u=c[h],p=c[h+1];if(u.global&&(u.lastIndex=0),u.test(l))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pf=new Cf,Lf=class{constructor(e){this.manager=e!==void 0?e:Pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Lf.DEFAULT_MATERIAL_NAME="__DEFAULT";var vl=class extends ei{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},If=class extends vl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},to=new St,Nc=new Y,Uc=new Y,ou=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dl,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Nc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nc),Uc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){to.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(to,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=r?r.z/a.x:1,s=r?r.w/a.y:1,o=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===qa||e.reversedDepth?t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+c,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+c,0,0,.5,.5,0,0,0,1),t.multiply(to)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},On=new Y,Fn=new cr,Ei=new Y,lu=class extends ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(On,Fn,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(On,Fn,Ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(On,Fn,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(On,Fn,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ar=new Y,Dc=new Oe,Oc=new Oe,ni=class extends lu{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(As*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(As*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ar.x,ar.y).multiplyScalar(-e/ar.z),ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ar.x,ar.y).multiplyScalar(-e/ar.z)}getViewSize(e,t){return this.getViewBounds(e,Dc,Oc),t.subVectors(Oc,Dc)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(As*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,c=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/c,r*=n.width/o,i*=n.height/c}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nf=class extends ou{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0}},Uf=class extends vl{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Nf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},_l=class extends lu{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,n=a+c*this.view.width,s-=l*this.view.offsetY,o=s-l*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Df=class extends ou{constructor(){super(new _l(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Of=class extends vl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.target=new ei,this.shadow=new Df}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Kr=-90,Zr=1,Ff=class extends ei{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ni(Kr,Zr,e,t);r.layers=this.layers,this.add(r);let a=new ni(Kr,Zr,e,t);a.layers=this.layers,this.add(a);let n=new ni(Kr,Zr,e,t);n.layers=this.layers,this.add(n);let s=new ni(Kr,Zr,e,t);s.layers=this.layers,this.add(s);let o=new ni(Kr,Zr,e,t);o.layers=this.layers,this.add(o);let c=new ni(Kr,Zr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let c of t)this.remove(c);if(e===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===qa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,c,l]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(h,d,u),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Bf=class extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ml="\\[\\]\\.:\\/",Gf=new RegExp("["+Ml+"]","g"),Sl="[^"+Ml+"]",Vf="[^"+Ml.replace("\\.","")+"]",kf=/((?:WC+[\/:])*)/.source.replace("WC",Sl),zf=/(WCOD+)?/.source.replace("WCOD",Vf),Hf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sl),Wf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sl),Xf=new RegExp("^"+kf+zf+Hf+Wf+"$"),jf=["material","materials","bones","map"],Yf=class{constructor(e,t,i){let r=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class ta{constructor(t,i,r){this.path=i,this.parsedPath=r||ta.parseTrackName(i),this.node=ta.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new ta.Composite(t,i,r):new ta(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gf,"")}static parseTrackName(t){let i=Xf.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);jf.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let c=r(o.children);if(c)return c}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=ta.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let l=i.objectIndex;switch(r){case"materials":if(!t.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(l!==void 0){if(t[l]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let s=t[a];if(s===void 0){let l=i.nodeName;Ke("PropertyBinding: Trying to update property for track: "+l+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Yf;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F1=new Float32Array(1),ca,B1=(ca=class{constructor(t,i,r,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,a){let n=this.elements;return n[0]=t,n[2]=i,n[1]=r,n[3]=a,this}},ca.prototype.isMatrix2=!0,ca);function Fc(e,t,i,r){let a=qf(r);switch(i){case Sh:return e*t;case al:return e*t/a.components*a.byteLength;case nl:return e*t/a.components*a.byteLength;case Tr:return e*t*2/a.components*a.byteLength;case sl:return e*t*2/a.components*a.byteLength;case xh:return e*t*3/a.components*a.byteLength;case Mi:return e*t*4/a.components*a.byteLength;case ol:return e*t*4/a.components*a.byteLength;case kn:case zn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Hn:case Wn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _o:case So:return Math.max(e,16)*Math.max(t,8)/4;case vo:case Mo:return Math.max(e,8)*Math.max(t,8)/2;case xo:case yo:case Eo:case To:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case bo:case Jn:case wo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Co:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Po:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Io:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case No:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Do:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Go:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ko:case zo:case Ho:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Wo:case Xo:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Kn:case jo:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function qf(e){switch(e){case si:case gh:return{byteLength:1,components:1};case Xa:case vh:case Ii:return{byteLength:2,components:1};case il:case rl:return{byteLength:2,components:4};case Li:case tl:case _i:return{byteLength:4,components:1};case _h:case Mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/function cu(){let e=null,t=!1,i=null,r=null;function a(n,s){r=e.requestAnimationFrame(a),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function Jf(e){let t=new WeakMap;function i(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=e.createBuffer();e.bindBuffer(c,u),e.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=e.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=e.SHORT;else if(l instanceof Uint32Array)p=e.UNSIGNED_INT;else if(l instanceof Int32Array)p=e.INT;else if(l instanceof Int8Array)p=e.BYTE;else if(l instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function r(o,c,l){let h=c.array,d=c.updateRanges;if(e.bindBuffer(l,o),d.length===0)e.bufferSubData(l,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],S=d[p];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++u,d[u]=S)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let S=d[p];e.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(e.deleteBuffer(c.buffer),t.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,i(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(l.buffer,o,c),l.version=o.version}}return{get:a,remove:n,update:s}}var Kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zf=`#ifdef USE_ALPHAHASH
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
#endif`,$f=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,im=`#ifdef USE_AOMAP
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
#endif`,rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,am=`#ifdef USE_BATCHING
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
#endif`,nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cm=`#ifdef USE_IRIDESCENCE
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
#endif`,hm=`#ifdef USE_BUMPMAP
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mm=`#define PI 3.141592653589793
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
} // validated`,Sm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xm=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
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
}`,Bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,km=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ym=`PhysicalMaterial material;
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
#endif`,qm=`uniform sampler2D dfgLUT;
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
}`,Jm=`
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$m=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sg=`#if defined( USE_POINTS_UV )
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
#endif`,og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`#ifdef USE_MORPHTARGETS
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
#endif`,pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mg=`#ifdef USE_NORMALMAP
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
#endif`,Sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dg=`float getShadowMask() {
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
}`,Og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`#include <common>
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
}`,r0=`#if DEPTH_PACKING == 3200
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
}`,a0=`#define DISTANCE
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
}`,n0=`#define DISTANCE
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`uniform float scale;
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
}`,c0=`uniform vec3 diffuse;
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
}`,h0=`#include <common>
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
}`,u0=`uniform vec3 diffuse;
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
}`,d0=`#define LAMBERT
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
}`,p0=`#define LAMBERT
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
}`,f0=`#define MATCAP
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
}`,m0=`#define MATCAP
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
}`,g0=`#define NORMAL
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
}`,v0=`#define NORMAL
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
}`,_0=`#define PHONG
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
}`,M0=`#define PHONG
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
}`,S0=`#define STANDARD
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
}`,x0=`#define STANDARD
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
}`,y0=`#define TOON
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
}`,b0=`#define TOON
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
}`,E0=`uniform float size;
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
}`,T0=`uniform vec3 diffuse;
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
}`,w0=`#include <common>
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
}`,A0=`uniform vec3 color;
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
}`,R0=`uniform float rotation;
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
}`,C0=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Kf,alphahash_pars_fragment:Zf,alphamap_fragment:$f,alphamap_pars_fragment:Qf,alphatest_fragment:em,alphatest_pars_fragment:tm,aomap_fragment:im,aomap_pars_fragment:rm,batching_pars_vertex:am,batching_vertex:nm,begin_vertex:sm,beginnormal_vertex:om,bsdfs:lm,iridescence_fragment:cm,bumpmap_pars_fragment:hm,clipping_planes_fragment:um,clipping_planes_pars_fragment:dm,clipping_planes_pars_vertex:pm,clipping_planes_vertex:fm,color_fragment:mm,color_pars_fragment:gm,color_pars_vertex:vm,color_vertex:_m,common:Mm,cube_uv_reflection_fragment:Sm,defaultnormal_vertex:xm,displacementmap_pars_vertex:ym,displacementmap_vertex:bm,emissivemap_fragment:Em,emissivemap_pars_fragment:Tm,colorspace_fragment:wm,colorspace_pars_fragment:Am,envmap_fragment:Rm,envmap_common_pars_fragment:Cm,envmap_pars_fragment:Pm,envmap_pars_vertex:Lm,envmap_physical_pars_fragment:zm,envmap_vertex:Im,fog_vertex:Nm,fog_pars_vertex:Um,fog_fragment:Dm,fog_pars_fragment:Om,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:Bm,lights_lambert_fragment:Gm,lights_lambert_pars_fragment:Vm,lights_pars_begin:km,lights_toon_fragment:Hm,lights_toon_pars_fragment:Wm,lights_phong_fragment:Xm,lights_phong_pars_fragment:jm,lights_physical_fragment:Ym,lights_physical_pars_fragment:qm,lights_fragment_begin:Jm,lights_fragment_maps:Km,lights_fragment_end:Zm,lightprobes_pars_fragment:$m,logdepthbuf_fragment:Qm,logdepthbuf_pars_fragment:eg,logdepthbuf_pars_vertex:tg,logdepthbuf_vertex:ig,map_fragment:rg,map_pars_fragment:ag,map_particle_fragment:ng,map_particle_pars_fragment:sg,metalnessmap_fragment:og,metalnessmap_pars_fragment:lg,morphinstance_vertex:cg,morphcolor_vertex:hg,morphnormal_vertex:ug,morphtarget_pars_vertex:dg,morphtarget_vertex:pg,normal_fragment_begin:fg,normal_fragment_maps:mg,normal_pars_fragment:gg,normal_pars_vertex:vg,normal_vertex:_g,normalmap_pars_fragment:Mg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:xg,clearcoat_pars_fragment:yg,iridescence_pars_fragment:bg,opaque_fragment:Eg,packing:Tg,premultiplied_alpha_fragment:wg,project_vertex:Ag,dithering_fragment:Rg,dithering_pars_fragment:Cg,roughnessmap_fragment:Pg,roughnessmap_pars_fragment:Lg,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Ng,shadowmap_vertex:Ug,shadowmask_pars_fragment:Dg,skinbase_vertex:Og,skinning_pars_vertex:Fg,skinning_vertex:Bg,skinnormal_vertex:Gg,specularmap_fragment:Vg,specularmap_pars_fragment:kg,tonemapping_fragment:zg,tonemapping_pars_fragment:Hg,transmission_fragment:Wg,transmission_pars_fragment:Xg,uv_pars_fragment:jg,uv_pars_vertex:Yg,uv_vertex:qg,worldpos_vertex:Jg,background_vert:Kg,background_frag:Zg,backgroundCube_vert:$g,backgroundCube_frag:Qg,cube_vert:e0,cube_frag:t0,depth_vert:i0,depth_frag:r0,distance_vert:a0,distance_frag:n0,equirect_vert:s0,equirect_frag:o0,linedashed_vert:l0,linedashed_frag:c0,meshbasic_vert:h0,meshbasic_frag:u0,meshlambert_vert:d0,meshlambert_frag:p0,meshmatcap_vert:f0,meshmatcap_frag:m0,meshnormal_vert:g0,meshnormal_frag:v0,meshphong_vert:_0,meshphong_frag:M0,meshphysical_vert:S0,meshphysical_frag:x0,meshtoon_vert:y0,meshtoon_frag:b0,points_vert:E0,points_frag:T0,shadow_vert:w0,shadow_frag:A0,sprite_vert:R0,sprite_frag:C0},Le={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new Y},probesMax:{value:new Y},probesResolution:{value:new Y}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},wi={basic:{uniforms:qt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:qt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:qt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:qt([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:qt([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:qt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:qt([Le.points,Le.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:qt([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:qt([Le.common,Le.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:qt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:qt([Le.sprite,Le.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:qt([Le.common,Le.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:qt([Le.lights,Le.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};wi.physical={uniforms:qt([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Bn={r:0,b:0,g:0},P0=new St,hu=new Qe;hu.set(-1,0,0,0,1,0,0,0,1);function L0(e,t,i,r,a,n){let s=new Ze(0),o=a===!0?0:1,c,l,h=null,d=0,u=null;function p(x){let R=x.isScene===!0?x.background:null;if(R&&R.isTexture){let v=x.backgroundBlurriness>0;R=t.get(R,v)}return R}function g(x){let R=!1,v=p(x);v===null?m(s,o):v&&v.isColor&&(m(v,1),R=!0);let T=e.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,n):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||R)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function S(x,R){let v=p(R);v&&(v.isCubeTexture||v.mapping===as)?(l===void 0&&(l=new ti(new ns(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:fa(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(P0.makeRotationFromEuler(R.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(hu),l.material.toneMapped=st.getTransfer(v.colorSpace)!==dt,(h!==v||d!==v.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=e.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ti(new gl(2,2),new Ni({name:"BackgroundMaterial",uniforms:fa(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=st.getTransfer(v.colorSpace)!==dt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=e.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,R){x.getRGB(Bn,au(e)),i.buffers.color.setClear(Bn.r,Bn.g,Bn.b,R,n)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(x,R=1){s.set(x),o=R,m(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(s,o)},render:g,addToRenderList:S,dispose:f}}function I0(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=u(null),n=a,s=!1;function o(G,H,D,V,Z){let oe=!1,O=d(G,V,D,H);n!==O&&(n=O,l(n.object)),oe=p(G,V,D,Z),oe&&g(G,V,D,Z),Z!==null&&t.update(Z,e.ELEMENT_ARRAY_BUFFER),(oe||s)&&(s=!1,v(G,H,D,V),Z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function c(){return e.createVertexArray()}function l(G){return e.bindVertexArray(G)}function h(G){return e.deleteVertexArray(G)}function d(G,H,D,V){let Z=V.wireframe===!0,oe=r[H.id];oe===void 0&&(oe={},r[H.id]=oe);let O=G.isInstancedMesh===!0?G.id:0,J=oe[O];J===void 0&&(J={},oe[O]=J);let q=J[D.id];q===void 0&&(q={},J[D.id]=q);let K=q[Z];return K===void 0&&(K=u(c()),q[Z]=K),K}function u(G){let H=[],D=[],V=[];for(let Z=0;Z<i;Z++)H[Z]=0,D[Z]=0,V[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:D,attributeDivisors:V,object:G,attributes:{},index:null}}function p(G,H,D,V){let Z=n.attributes,oe=H.attributes,O=0,J=D.getAttributes();for(let q in J)if(J[q].location>=0){let K=Z[q],Q=oe[q];if(Q===void 0&&(q==="instanceMatrix"&&G.instanceMatrix&&(Q=G.instanceMatrix),q==="instanceColor"&&G.instanceColor&&(Q=G.instanceColor)),K===void 0||K.attribute!==Q||Q&&K.data!==Q.data)return!0;O++}return n.attributesNum!==O||n.index!==V}function g(G,H,D,V){let Z={},oe=H.attributes,O=0,J=D.getAttributes();for(let q in J)if(J[q].location>=0){let K=oe[q];K===void 0&&(q==="instanceMatrix"&&G.instanceMatrix&&(K=G.instanceMatrix),q==="instanceColor"&&G.instanceColor&&(K=G.instanceColor));let Q={};Q.attribute=K,K&&K.data&&(Q.data=K.data),Z[q]=Q,O++}n.attributes=Z,n.attributesNum=O,n.index=V}function S(){let G=n.newAttributes;for(let H=0,D=G.length;H<D;H++)G[H]=0}function m(G){f(G,0)}function f(G,H){let D=n.newAttributes,V=n.enabledAttributes,Z=n.attributeDivisors;D[G]=1,V[G]===0&&(e.enableVertexAttribArray(G),V[G]=1),Z[G]!==H&&(e.vertexAttribDivisor(G,H),Z[G]=H)}function x(){let G=n.newAttributes,H=n.enabledAttributes;for(let D=0,V=H.length;D<V;D++)H[D]!==G[D]&&(e.disableVertexAttribArray(D),H[D]=0)}function R(G,H,D,V,Z,oe,O){O===!0?e.vertexAttribIPointer(G,H,D,Z,oe):e.vertexAttribPointer(G,H,D,V,Z,oe)}function v(G,H,D,V){S();let Z=V.attributes,oe=D.getAttributes(),O=H.defaultAttributeValues;for(let J in oe){let q=oe[J];if(q.location>=0){let K=Z[J];if(K===void 0&&(J==="instanceMatrix"&&G.instanceMatrix&&(K=G.instanceMatrix),J==="instanceColor"&&G.instanceColor&&(K=G.instanceColor)),K!==void 0){let Q=K.normalized,ye=K.itemSize,ue=t.get(K);if(ue===void 0)continue;let Ne=ue.buffer,Se=ue.type,W=ue.bytesPerElement,te=Se===e.INT||Se===e.UNSIGNED_INT||K.gpuType===tl;if(K.isInterleavedBufferAttribute){let re=K.data,de=re.stride,_e=K.offset;if(re.isInstancedInterleavedBuffer){for(let me=0;me<q.locationSize;me++)f(q.location+me,re.meshPerAttribute);G.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let me=0;me<q.locationSize;me++)m(q.location+me);e.bindBuffer(e.ARRAY_BUFFER,Ne);for(let me=0;me<q.locationSize;me++)R(q.location+me,ye/q.locationSize,Se,Q,de*W,(_e+ye/q.locationSize*me)*W,te)}else{if(K.isInstancedBufferAttribute){for(let re=0;re<q.locationSize;re++)f(q.location+re,K.meshPerAttribute);G.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let re=0;re<q.locationSize;re++)m(q.location+re);e.bindBuffer(e.ARRAY_BUFFER,Ne);for(let re=0;re<q.locationSize;re++)R(q.location+re,ye/q.locationSize,Se,Q,ye*W,ye/q.locationSize*re*W,te)}}else if(O!==void 0){let Q=O[J];if(Q!==void 0)switch(Q.length){case 2:e.vertexAttrib2fv(q.location,Q);break;case 3:e.vertexAttrib3fv(q.location,Q);break;case 4:e.vertexAttrib4fv(q.location,Q);break;default:e.vertexAttrib1fv(q.location,Q)}}}}x()}function T(){b();for(let G in r){let H=r[G];for(let D in H){let V=H[D];for(let Z in V){let oe=V[Z];for(let O in oe)h(oe[O].object),delete oe[O];delete V[Z]}}delete r[G]}}function C(G){if(r[G.id]===void 0)return;let H=r[G.id];for(let D in H){let V=H[D];for(let Z in V){let oe=V[Z];for(let O in oe)h(oe[O].object),delete oe[O];delete V[Z]}}delete r[G.id]}function P(G){for(let H in r){let D=r[H];for(let V in D){let Z=D[V];if(Z[G.id]===void 0)continue;let oe=Z[G.id];for(let O in oe)h(oe[O].object),delete oe[O];delete Z[G.id]}}}function _(G){for(let H in r){let D=r[H],V=G.isInstancedMesh===!0?G.id:0,Z=D[V];if(Z!==void 0){for(let oe in Z){let O=Z[oe];for(let J in O)h(O[J].object),delete O[J];delete Z[oe]}delete D[V],Object.keys(D).length===0&&delete r[H]}}}function b(){X(),s=!0,n!==a&&(n=a,l(n.object))}function X(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:b,resetDefaultState:X,dispose:T,releaseStatesOfGeometry:C,releaseStatesOfObject:_,releaseStatesOfProgram:P,initAttributes:S,enableAttribute:m,disableUnusedAttributes:x}}function N0(e,t,i){let r;function a(c){r=c}function n(c,l){e.drawArrays(r,c,l),i.update(l,r,1)}function s(c,l,h){h!==0&&(e.drawArraysInstanced(r,c,l,h),i.update(l,r,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,c,0,l,0,h);let d=0;for(let u=0;u<h;u++)d+=l[u];i.update(d,r,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function U0(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(P){return!(P!==Mi&&r.convert(P)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let _=P===Ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==si&&P!==_i&&!_&&r.convert(P)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(P){if(P==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=i.precision!==void 0?i.precision:"highp",h=c(l);h!==l&&(Ye("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=i.logarithmicDepthBuffer===!0,u=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control");i.reversedDepthBuffer===!0&&u===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),R=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),C=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:R,maxFragmentUniforms:v,maxSamples:T,samples:C}}function D0(e){let t=this,i=null,r=0,a=!1,n=!1,s=new nr,o=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||r!==0||a;return a=u,r=d.length,p},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,u){i=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,S=d.clipIntersection,m=d.clipShadows,f=e.get(d);if(!a||g===null||g.length===0||n&&!m)n?h(null):l();else{let x=n?0:r,R=x*4,v=f.clippingState||null;c.value=v,v=h(g,u,R,p);for(let T=0;T!==R;++T)v[T]=i[T];f.clippingState=v,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==i&&(c.value=i,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function h(d,u,p,g){let S=d!==null?d.length:0,m=null;if(S!==0){if(m=c.value,g!==!0||m===null){let f=p+S*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let R=0,v=p;R!==S;++R,v+=4)s.copy(d[R]).applyMatrix4(x,o),s.normal.toArray(m,v),m[v+3]=s.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}var ia=4,O0=6,F0=20,B0=256,Ua=new _l,Bc=new Ze,io=null,ro=0,ao=0,no=!1,G0=new Y,xr=new Y,$o=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,a={}){let{size:n=256,position:s=G0}=a;io=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),no=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(n);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,r,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(io,ro,ao),this._renderer.xr.enabled=no,e.scissorTest=!1,$r(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Er||e.mapping===ha?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),io=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),no=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:Ii,format:Mi,colorSpace:$n,depthBuffer:!1},r=Gc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gc(e,t,i);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=V0(a)),this._blurMaterial=z0(a,e,t),this._ggxMaterial=k0(a,e,t)}return r}_compileMaterial(e){let t=new ti(new Dt,e);this._renderer.compile(t,Ua)}_sceneToCubeUV(e,t,i,r,a){let n=new ni(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,h=c.toneMapping;c.getClearColor(Bc),c.toneMapping=Pi,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ti(new ns,new ul({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,u=d.material,p=!1,g=e.background;g?g.isColor&&(u.color.copy(g),e.background=null,p=!0):(u.color.copy(Bc),p=!0);for(let S=0;S<6;S++){let m=S%3;m===0?(n.up.set(0,s[S],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x+o[S],a.y,a.z)):m===1?(n.up.set(0,0,s[S]),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y+o[S],a.z)):(n.up.set(0,s[S],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y,a.z+o[S]));let f=this._cubeSize;$r(r,m*f,S>2?f:0,f,f),c.setRenderTarget(r),p&&c.render(d,n),c.render(e,n)}c.toneMapping=h,c.autoClear=l,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Er||e.mapping===ha;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vc());let a=r?this._cubemapMaterial:this._equirectMaterial,n=this._lodMeshes[0];n.material=a;let s=a.uniforms;s.envMap.value=e;let o=this._cubeSize;$r(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(n,Ua)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let a=1;a<r;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){let r=this._renderer,a=this._pingPongRenderTarget,n=this._ggxMaterial,s=this._lodMeshes[i];s.material=n;let o=n.uniforms,c=i/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-l*l),d=c*1.25,u=h*d,{_lodMax:p}=this,g=this._sizeLods[i],S=3*g*(i>p-ia?i-p+ia:0),m=4*(this._cubeSize-g);o.envMap.value=e.texture,o.roughness.value=u,o.mipInt.value=p-t,$r(a,S,m,3*g,2*g),r.setRenderTarget(a),r.render(s,Ua),o.envMap.value=a.texture,o.roughness.value=0,o.mipInt.value=p-i,$r(e,S,m,3*g,2*g),r.setRenderTarget(e),r.render(s,Ua)}_blur(e,t,i,r){let a=this._pingPongRenderTarget,n=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,i,n),this._blurPass(a,e,i,i,n)}_blurPass(e,t,i,r,a){let n=this._renderer,s=this._blurMaterial,o=this._lodMeshes[r];o.material=s;let c=s.uniforms;c.envMap.value=e.texture,c.sigma.value=a,c.mipInt.value=this._lodMax-i;let l=this._sizeLods[r],h=3*l*(r>this._lodMax-ia?r-this._lodMax+ia:0),d=4*(this._cubeSize-l);$r(t,h,d,3*l,2*l),n.setRenderTarget(t),n.render(o,Ua)}};function V0(e){let t=[],i=[],r=e,a=e-ia+1+O0;for(let n=0;n<a;n++){let s=Math.pow(2,r);t.push(s);let o=1/(s-2),c=-o,l=1+o,h=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,u=6,p=3,g=new Float32Array(p*u*d),S=new Float32Array(p*u*d);for(let f=0;f<d;f++){let x=f%3*2/3-1,R=f>2?0:-1,v=[x,R,0,x+2/3,R,0,x+2/3,R+1,0,x,R,0,x+2/3,R+1,0,x,R+1,0];g.set(v,p*u*f);for(let T=0;T<u;T++){let C=h[T*2]*2-1,P=h[T*2+1]*2-1;f===0?xr.set(1,P,C):f===1?xr.set(-C,1,-P):f===2?xr.set(-C,P,1):f===3?xr.set(-1,P,-C):f===4?xr.set(-C,-1,P):xr.set(C,P,-1),xr.toArray(S,(f*u+T)*p)}}let m=new Dt;m.setAttribute("position",new xi(g,p)),m.setAttribute("outputDirection",new xi(S,p)),i.push(new ti(m,null)),r>ia&&r--}return{lodMeshes:i,sizeLods:t}}function Gc(e,t,i){let r=new Si(e,t,i);return r.texture.mapping=as,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function $r(e,t,i,r,a){e.viewport.set(t,i,r,a),e.scissor.set(t,i,r,a)}function k0(e,t,i){return new Ni({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:B0,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ss(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function z0(e,t,i){return new Ni({name:"SphericalGaussianBlur",defines:{SAMPLES:F0,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ss(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Vc(){return new Ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ss(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function kc(){return new Ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ss(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function ss(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var uu=class extends Si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Uh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ns(5,5,5),a=new Ni({name:"CubemapFromEquirect",uniforms:fa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:Wi});a.uniforms.tEquirect.value=t;let n=new ti(r,a),s=t.minFilter;return t.minFilter===or&&(t.minFilter=Ht),new Ff(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}};function H0(e){let t=new WeakMap,i=new WeakMap,r=null;function a(u,p=!1){return u==null?null:p?s(u):n(u)}function n(u){if(u&&u.isTexture){let p=u.mapping;if(p===Vn||p===bs)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let S=new uu(g.height);return S.fromEquirectangularTexture(e,u),t.set(u,S),u.addEventListener("dispose",l),o(S.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture){let p=u.mapping,g=p===Vn||p===bs,S=p===Er||p===ha;if(g||S){let m=i.get(u),f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return r===null&&(r=new $o(e)),m=g?r.fromEquirectangular(u,m):r.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,i.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return g&&x&&x.height>0||S&&x&&c(x)?(r===null&&(r=new $o(e)),m=g?r.fromEquirectangular(u):r.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,i.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===Vn?u.mapping=Er:p===bs&&(u.mapping=ha),u}function c(u){let p=0,g=6;for(let S=0;S<g;S++)u[S]!==void 0&&p++;return p===g}function l(u){let p=u.target;p.removeEventListener("dispose",l);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=i.get(p);g!==void 0&&(i.delete(p),g.dispose())}function d(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function W0(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&ra("WebGLRenderer: "+r+" extension not supported."),a}}}function X0(e,t,i,r){let a={},n=new WeakMap;function s(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",s),delete a[u.id];let p=n.get(u);p&&(t.remove(p),n.delete(u)),r.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,i.memory.geometries--}function o(d,u){return a[u.id]===!0||(u.addEventListener("dispose",s),a[u.id]=!0,i.memory.geometries++),u}function c(d){let u=d.attributes;for(let p in u)t.update(u[p],e.ARRAY_BUFFER)}function l(d){let u=[],p=d.index,g=d.attributes.position,S=0;if(g===void 0)return;if(p!==null){let x=p.array;S=p.version;for(let R=0,v=x.length;R<v;R+=3){let T=x[R+0],C=x[R+1],P=x[R+2];u.push(T,C,C,P,P,T)}}else{let x=g.array;S=g.version;for(let R=0,v=x.length/3-1;R<v;R+=3){let T=R+0,C=R+1,P=R+2;u.push(T,C,C,P,P,T)}}let m=new(g.count>=65535?Ch:Rh)(u,1);m.version=S;let f=n.get(d);f&&t.remove(f),n.set(d,m)}function h(d){let u=n.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return n.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function j0(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function c(d,u){e.drawElements(r,u,n,d*s),i.update(u,r,1)}function l(d,u,p){p!==0&&(e.drawElementsInstanced(r,u,n,d*s,p),i.update(u,r,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,u,0,n,d,0,p);let g=0;for(let S=0;S<p;S++)g+=u[S];i.update(g,r,1)}this.setMode=a,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Y0(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:Ke("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function q0(e,t,i){let r=new WeakMap,a=new At;function n(s,o,c){let l=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=r.get(o);if(u===void 0||u.count!==d){let p=function(){_.dispose(),r.delete(o),o.removeEventListener("dispose",p)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],v=0;g===!0&&(v=1),S===!0&&(v=2),m===!0&&(v=3);let T=o.attributes.position.count*v,C=1;T>t.maxTextureSize&&(C=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let P=new Float32Array(T*C*4*d),_=new bh(P,T,C,d);_.type=_i,_.needsUpdate=!0;let b=v*4;for(let X=0;X<d;X++){let G=f[X],H=x[X],D=R[X],V=T*C*4*X;for(let Z=0;Z<G.count;Z++){let oe=Z*b;g===!0&&(a.fromBufferAttribute(G,Z),P[V+oe+0]=a.x,P[V+oe+1]=a.y,P[V+oe+2]=a.z,P[V+oe+3]=0),S===!0&&(a.fromBufferAttribute(H,Z),P[V+oe+4]=a.x,P[V+oe+5]=a.y,P[V+oe+6]=a.z,P[V+oe+7]=0),m===!0&&(a.fromBufferAttribute(D,Z),P[V+oe+8]=a.x,P[V+oe+9]=a.y,P[V+oe+10]=a.z,P[V+oe+11]=D.itemSize===4?a.w:1)}}u={count:d,texture:_,size:new Oe(T,C)},r.set(o,u),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let p=0;for(let S=0;S<l.length;S++)p+=l[S];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(e,"morphTargetBaseInfluence",g),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",u.texture,i),c.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:n}}function J0(e,t,i,r,a){let n=new WeakMap;function s(l){let h=a.render.frame,d=l.geometry,u=t.get(l,d);if(n.get(u)!==h&&(t.update(u),n.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),n.get(l)!==h&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),n.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;n.get(p)!==h&&(p.update(),n.set(p,h))}return u}function o(){n=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),r.releaseStatesOfObject(h),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:s,dispose:o}}var K0={[lh]:"LINEAR_TONE_MAPPING",[ch]:"REINHARD_TONE_MAPPING",[hh]:"CINEON_TONE_MAPPING",[uh]:"ACES_FILMIC_TONE_MAPPING",[ph]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[dh]:"CUSTOM_TONE_MAPPING"};function Z0(e,t,i,r,a,n){let s=new Si(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new Dt;l.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ot([0,2,0,0,2,0],2));let h=new pf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ti(l,h),u=new _l(-1,1,1,-1,0,1),p=null,g=null,S=!1,m,f=null,x=[],R=!1;this.setSize=function(v,T){s.setSize(v,T),o!==null&&o.setSize(v,T),c!==null&&c.setSize(v,T);for(let C=0;C<x.length;C++){let P=x[C];P.setSize&&P.setSize(v,T)}},this.setEffects=function(v){x=v,R=x.length>0&&x[0].isRenderPass===!0;let T=s.width,C=s.height;x.length>0&&o===null&&(o=new Si(T,C,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),c=new Si(T,C,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));for(let P=0;P<x.length;P++){let _=x[P];_.setSize&&_.setSize(T,C)}},this.begin=function(v,T){if(S||v.toneMapping===Pi&&x.length===0)return!1;if(f=T,T!==null){let C=T.width,P=T.height;(s.width!==C||s.height!==P)&&this.setSize(C,P)}return R===!1&&v.setRenderTarget(s),m=v.toneMapping,v.toneMapping=Pi,!0},this.hasRenderPass=function(){return R},this.end=function(v,T){v.toneMapping=m,S=!0;let C=s,P=o;for(let _=0;_<x.length;_++){let b=x[_];b.enabled!==!1&&(b.render(v,P,C,T),b.needsSwap!==!1&&(C=P,P=P===o?c:o))}if(p!==v.outputColorSpace||g!==v.toneMapping){p=v.outputColorSpace,g=v.toneMapping,h.defines={},st.getTransfer(p)===dt&&(h.defines.SRGB_TRANSFER="");let _=K0[g];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,v.setRenderTarget(f),v.render(d,u),f=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}var du=new pi,Qo=new Ja(1,1),pu=new bh,fu=new Qd,mu=new Uh,zc=[],Hc=[],Wc=new Float32Array(16),Xc=new Float32Array(9),jc=new Float32Array(4);function va(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=zc[a];if(n===void 0&&(n=new Float32Array(a),zc[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function It(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Nt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function os(e,t){let i=Hc[t];i===void 0&&(i=new Int32Array(t),Hc[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function $0(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Q0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(It(i,t))return;e.uniform2fv(this.addr,t),Nt(i,t)}}function ev(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(It(i,t))return;e.uniform3fv(this.addr,t),Nt(i,t)}}function tv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(It(i,t))return;e.uniform4fv(this.addr,t),Nt(i,t)}}function iv(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(It(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Nt(i,t)}else{if(It(i,r))return;jc.set(r),e.uniformMatrix2fv(this.addr,!1,jc),Nt(i,r)}}function rv(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(It(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Nt(i,t)}else{if(It(i,r))return;Xc.set(r),e.uniformMatrix3fv(this.addr,!1,Xc),Nt(i,r)}}function av(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(It(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Nt(i,t)}else{if(It(i,r))return;Wc.set(r),e.uniformMatrix4fv(this.addr,!1,Wc),Nt(i,r)}}function nv(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function sv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(It(i,t))return;e.uniform2iv(this.addr,t),Nt(i,t)}}function ov(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(It(i,t))return;e.uniform3iv(this.addr,t),Nt(i,t)}}function lv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(It(i,t))return;e.uniform4iv(this.addr,t),Nt(i,t)}}function cv(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function hv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(It(i,t))return;e.uniform2uiv(this.addr,t),Nt(i,t)}}function uv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(It(i,t))return;e.uniform3uiv(this.addr,t),Nt(i,t)}}function dv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(It(i,t))return;e.uniform4uiv(this.addr,t),Nt(i,t)}}function pv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?(Qo.compareFunction=i.isReversedDepthBuffer()?cl:ll,n=Qo):n=du,i.setTexture2D(t||n,a)}function fv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||fu,a)}function mv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(t||mu,a)}function gv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||pu,a)}function vv(e){switch(e){case 5126:return $0;case 35664:return Q0;case 35665:return ev;case 35666:return tv;case 35674:return iv;case 35675:return rv;case 35676:return av;case 5124:case 35670:return nv;case 35667:case 35671:return sv;case 35668:case 35672:return ov;case 35669:case 35673:return lv;case 5125:return cv;case 36294:return hv;case 36295:return uv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}function _v(e,t){e.uniform1fv(this.addr,t)}function Mv(e,t){let i=va(t,this.size,2);e.uniform2fv(this.addr,i)}function Sv(e,t){let i=va(t,this.size,3);e.uniform3fv(this.addr,i)}function xv(e,t){let i=va(t,this.size,4);e.uniform4fv(this.addr,i)}function yv(e,t){let i=va(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function bv(e,t){let i=va(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function Ev(e,t){let i=va(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function Tv(e,t){e.uniform1iv(this.addr,t)}function wv(e,t){e.uniform2iv(this.addr,t)}function Av(e,t){e.uniform3iv(this.addr,t)}function Rv(e,t){e.uniform4iv(this.addr,t)}function Cv(e,t){e.uniform1uiv(this.addr,t)}function Pv(e,t){e.uniform2uiv(this.addr,t)}function Lv(e,t){e.uniform3uiv(this.addr,t)}function Iv(e,t){e.uniform4uiv(this.addr,t)}function Nv(e,t,i){let r=this.cache,a=t.length,n=os(i,a);It(r,n)||(e.uniform1iv(this.addr,n),Nt(r,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=Qo:s=du;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||s,n[o])}function Uv(e,t,i){let r=this.cache,a=t.length,n=os(i,a);It(r,n)||(e.uniform1iv(this.addr,n),Nt(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||fu,n[s])}function Dv(e,t,i){let r=this.cache,a=t.length,n=os(i,a);It(r,n)||(e.uniform1iv(this.addr,n),Nt(r,n));for(let s=0;s!==a;++s)i.setTextureCube(t[s]||mu,n[s])}function Ov(e,t,i){let r=this.cache,a=t.length,n=os(i,a);It(r,n)||(e.uniform1iv(this.addr,n),Nt(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||pu,n[s])}function Fv(e){switch(e){case 5126:return _v;case 35664:return Mv;case 35665:return Sv;case 35666:return xv;case 35674:return yv;case 35675:return bv;case 35676:return Ev;case 5124:case 35670:return Tv;case 35667:case 35671:return wv;case 35668:case 35672:return Av;case 35669:case 35673:return Rv;case 5125:return Cv;case 36294:return Pv;case 36295:return Lv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Ov}}var Bv=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vv(t.type)}},Gv=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fv(t.type)}},Vv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},so=/(\w+)(\])?(\[|\.)?/g;function Yc(e,t){e.seq.push(t),e.map[t.id]=t}function kv(e,t,i){let r=e.name,a=r.length;for(so.lastIndex=0;;){let n=so.exec(r),s=so.lastIndex,o=n[1],c=n[2]==="]",l=n[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===a){Yc(i,l===void 0?new Bv(o,e,t):new Gv(o,e,t));break}else{let h=i.map[o];h===void 0&&(h=new Vv(o),Yc(i,h)),i=h}}}var Yn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);kv(s,o,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function qc(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var zv=37297,Hv=0;function Wv(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var Jc=new Qe;function Xv(e){st._getMatrix(Jc,st.workingColorSpace,e);let t=`mat3( ${Jc.elements.map(i=>i.toFixed(4))} )`;switch(st.getTransfer(e)){case Qn:return[t,"LinearTransferOETF"];case dt:return[t,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Kc(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+Wv(e.getShaderSource(t),s)}else return a}function jv(e,t){let i=Xv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}var Yv={[lh]:"Linear",[ch]:"Reinhard",[hh]:"Cineon",[uh]:"ACESFilmic",[ph]:"AgX",[fh]:"Neutral",[dh]:"Custom"};function qv(e,t){let i=Yv[t];return i===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var Gn=new Y;function Jv(){st.getLuminanceCoefficients(Gn);let e=Gn.x.toFixed(4),t=Gn.y.toFixed(4),i=Gn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function Zv(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function $v(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function Ga(e){return e!==""}function Zc(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $c(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function el(e){return e.replace(Qv,t_)}var e_=new Map;function t_(e,t){let i=et[t];if(i===void 0){let r=e_.get(t);if(r!==void 0)i=et[r],Ye('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return el(i)}var i_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qc(e){return e.replace(i_,r_)}function r_(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function eh(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var a_={[Va]:"SHADOWMAP_TYPE_PCF",[Oa]:"SHADOWMAP_TYPE_VSM"};function n_(e){return a_[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var s_={[Er]:"ENVMAP_TYPE_CUBE",[ha]:"ENVMAP_TYPE_CUBE",[as]:"ENVMAP_TYPE_CUBE_UV"};function o_(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":s_[e.envMapMode]||"ENVMAP_TYPE_CUBE"}var l_={[ha]:"ENVMAP_MODE_REFRACTION"};function c_(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":l_[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var h_={[rs]:"ENVMAP_BLENDING_MULTIPLY",[Cd]:"ENVMAP_BLENDING_MIX",[Pd]:"ENVMAP_BLENDING_ADD"};function u_(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":h_[e.combine]||"ENVMAP_BLENDING_NONE"}function d_(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function p_(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,c=n_(i),l=o_(i),h=c_(i),d=u_(i),u=d_(i),p=Kv(i),g=Zv(n),S=a.createProgram(),m,f,x=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(Ga).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(Ga).join(`
`),f.length>0&&(f+=`
`)):(m=[eh(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+c:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),f=[eh(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+l:"",i.envMap?"#define "+h:"",i.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+c:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Pi?"#define TONE_MAPPING":"",i.toneMapping!==Pi?et.tonemapping_pars_fragment:"",i.toneMapping!==Pi?qv("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,jv("linearToOutputTexel",i.outputColorSpace),Jv(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ga).join(`
`)),s=el(s),s=Zc(s,i),s=$c(s,i),o=el(o),o=Zc(o,i),o=$c(o,i),s=Qc(s),o=Qc(o),i.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",i.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let R=x+m+s,v=x+f+o,T=qc(a,a.VERTEX_SHADER,R),C=qc(a,a.FRAGMENT_SHADER,v);a.attachShader(S,T),a.attachShader(S,C),i.index0AttributeName!==void 0?a.bindAttribLocation(S,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(S,0,"position"),a.linkProgram(S);function P(G){if(e.debug.checkShaderErrors){let H=a.getProgramInfoLog(S)||"",D=a.getShaderInfoLog(T)||"",V=a.getShaderInfoLog(C)||"",Z=H.trim(),oe=D.trim(),O=V.trim(),J=!0,q=!0;if(a.getProgramParameter(S,a.LINK_STATUS)===!1)if(J=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,S,T,C);else{let K=Kc(a,T,"vertex"),Q=Kc(a,C,"fragment");Ke("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(S,a.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+Z+`
`+K+`
`+Q)}else Z!==""?Ye("WebGLProgram: Program Info Log:",Z):(oe===""||O==="")&&(q=!1);q&&(G.diagnostics={runnable:J,programLog:Z,vertexShader:{log:oe,prefix:m},fragmentShader:{log:O,prefix:f}})}a.deleteShader(T),a.deleteShader(C),_=new Yn(a,S),b=$v(a,S)}let _;this.getUniforms=function(){return _===void 0&&P(this),_};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let X=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=a.getProgramParameter(S,zv)),X},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(S),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Hv++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=T,this.fragmentShader=C,this}var f_=0,m_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new g_(e),t.set(e,i)),i}},g_=class{constructor(e){this.id=f_++,this.code=e,this.usedTimes=0}};function v_(e){return e===Tr||e===Jn||e===Kn}function __(e,t,i,r,a,n){let s=new Th,o=new m_,c=new Set,l=[],h=new Map,d=r.logarithmicDepthBuffer,u=r.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return c.add(_),_===0?"uv":`uv${_}`}function S(_,b,X,G,H,D){let V=G.fog,Z=H.geometry,oe=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?G.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,J=t.get(_.envMap||oe,O),q=J&&J.mapping===as?J.image.height:null,K=p[_.type];_.precision!==null&&(u=r.getMaxPrecision(_.precision),u!==_.precision&&Ye("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let Q=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ye=Q!==void 0?Q.length:0,ue=0;Z.morphAttributes.position!==void 0&&(ue=1),Z.morphAttributes.normal!==void 0&&(ue=2),Z.morphAttributes.color!==void 0&&(ue=3);let Ne,Se,W,te;if(K){let lt=wi[K];Ne=lt.vertexShader,Se=lt.fragmentShader}else{Ne=_.vertexShader,Se=_.fragmentShader;let lt=o.getVertexShaderStage(_),We=o.getFragmentShaderStage(_);o.update(_,lt,We),W=lt.id,te=We.id}let re=e.getRenderTarget(),de=e.state.buffers.depth.getReversed(),_e=H.isInstancedMesh===!0,me=H.isBatchedMesh===!0,je=!!_.map,Ee=!!_.matcap,fe=!!J,Je=!!_.aoMap,nt=!!_.lightMap,xe=!!_.bumpMap&&_.wireframe===!1,Re=!!_.normalMap,Pe=!!_.displacementMap,Ge=!!_.emissiveMap,tt=!!_.metalnessMap,N=!!_.roughnessMap,ut=_.anisotropy>0,De=_.clearcoat>0,Ve=_.dispersion>0,w=_.retroreflectivity>0,M=_.iridescence>0,I=_.sheen>0,$=_.transmission>0,ne=ut&&!!_.anisotropyMap,he=De&&!!_.clearcoatMap,Me=De&&!!_.clearcoatNormalMap,z=De&&!!_.clearcoatRoughnessMap,ge=M&&!!_.iridescenceMap,Te=M&&!!_.iridescenceThicknessMap,Ae=I&&!!_.sheenColorMap,pe=I&&!!_.sheenRoughnessMap,E=!!_.specularMap,U=!!_.specularColorMap,F=!!_.specularIntensityMap,se=$&&!!_.transmissionMap,A=$&&!!_.thicknessMap,k=!!_.gradientMap,B=!!_.alphaMap,ce=_.alphaTest>0,ve=!!_.alphaHash,le=!!_.extensions,be=Pi;_.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(be=e.toneMapping);let Fe={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:Ne,fragmentShader:Se,defines:_.defines,customVertexShaderID:W,customFragmentShaderID:te,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:me,batchingColor:me&&H._colorsTexture!==null,instancing:_e,instancingColor:_e&&H.instanceColor!==null,instancingMorph:_e&&H.morphTexture!==null,outputColorSpace:re===null?e.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:je,matcap:Ee,envMap:fe,envMapMode:fe&&J.mapping,envMapCubeUVHeight:q,aoMap:Je,lightMap:nt,bumpMap:xe,normalMap:Re,displacementMap:Pe,emissiveMap:Ge,normalMapObjectSpace:Re&&_.normalMapType===Nd,normalMapTangentSpace:Re&&_.normalMapType===Ya,packedNormalMap:Re&&_.normalMapType===Ya&&v_(_.normalMap.format),metalnessMap:tt,roughnessMap:N,anisotropy:ut,anisotropyMap:ne,clearcoat:De,clearcoatMap:he,clearcoatNormalMap:Me,clearcoatRoughnessMap:z,dispersion:Ve,retroreflection:w,iridescence:M,iridescenceMap:ge,iridescenceThicknessMap:Te,sheen:I,sheenColorMap:Ae,sheenRoughnessMap:pe,specularMap:E,specularColorMap:U,specularIntensityMap:F,transmission:$,transmissionMap:se,thicknessMap:A,gradientMap:k,opaque:_.transparent===!1&&_.blending===ka&&_.alphaToCoverage===!1,alphaMap:B,alphaTest:ce,alphaHash:ve,combine:_.combine,mapUv:je&&g(_.map.channel),aoMapUv:Je&&g(_.aoMap.channel),lightMapUv:nt&&g(_.lightMap.channel),bumpMapUv:xe&&g(_.bumpMap.channel),normalMapUv:Re&&g(_.normalMap.channel),displacementMapUv:Pe&&g(_.displacementMap.channel),emissiveMapUv:Ge&&g(_.emissiveMap.channel),metalnessMapUv:tt&&g(_.metalnessMap.channel),roughnessMapUv:N&&g(_.roughnessMap.channel),anisotropyMapUv:ne&&g(_.anisotropyMap.channel),clearcoatMapUv:he&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:Me&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:pe&&g(_.sheenRoughnessMap.channel),specularMapUv:E&&g(_.specularMap.channel),specularColorMapUv:U&&g(_.specularColorMap.channel),specularIntensityMapUv:F&&g(_.specularIntensityMap.channel),transmissionMapUv:se&&g(_.transmissionMap.channel),thicknessMapUv:A&&g(_.thicknessMap.channel),alphaMapUv:B&&g(_.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Re||ut),vertexNormals:!!Z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Z.attributes.uv&&(je||B),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||Z.attributes.normal===void 0&&Re===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:de,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:ue,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&X.length>0,shadowMapType:e.shadowMap.type,toneMapping:be,decodeVideoTexture:je&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===dt,decodeVideoTextureEmissive:Ge&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===dt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ai,flipSided:_.side===Kt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:le&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&_.extensions.multiDraw===!0||me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function m(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let X in _.defines)b.push(X),b.push(_.defines[X]);return _.isRawShaderMaterial===!1&&(f(b,_),x(b,_),b.push(e.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function f(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function x(_,b){s.disableAll(),b.instancing&&s.enable(0),b.instancingColor&&s.enable(1),b.instancingMorph&&s.enable(2),b.matcap&&s.enable(3),b.envMap&&s.enable(4),b.normalMapObjectSpace&&s.enable(5),b.normalMapTangentSpace&&s.enable(6),b.clearcoat&&s.enable(7),b.iridescence&&s.enable(8),b.alphaTest&&s.enable(9),b.vertexColors&&s.enable(10),b.vertexAlphas&&s.enable(11),b.vertexUv1s&&s.enable(12),b.vertexUv2s&&s.enable(13),b.vertexUv3s&&s.enable(14),b.vertexTangents&&s.enable(15),b.anisotropy&&s.enable(16),b.alphaHash&&s.enable(17),b.batching&&s.enable(18),b.dispersion&&s.enable(19),b.retroreflection&&s.enable(24),b.batchingColor&&s.enable(20),b.gradientMap&&s.enable(21),b.packedNormalMap&&s.enable(22),b.vertexNormals&&s.enable(23),_.push(s.mask),s.disableAll(),b.fog&&s.enable(0),b.useFog&&s.enable(1),b.flatShading&&s.enable(2),b.logarithmicDepthBuffer&&s.enable(3),b.reversedDepthBuffer&&s.enable(4),b.skinning&&s.enable(5),b.morphTargets&&s.enable(6),b.morphNormals&&s.enable(7),b.morphColors&&s.enable(8),b.premultipliedAlpha&&s.enable(9),b.shadowMapEnabled&&s.enable(10),b.doubleSided&&s.enable(11),b.flipSided&&s.enable(12),b.useDepthPacking&&s.enable(13),b.dithering&&s.enable(14),b.transmission&&s.enable(15),b.sheen&&s.enable(16),b.opaque&&s.enable(17),b.pointsUvs&&s.enable(18),b.decodeVideoTexture&&s.enable(19),b.decodeVideoTextureEmissive&&s.enable(20),b.alphaToCoverage&&s.enable(21),b.numLightProbeGrids>0&&s.enable(22),b.hasPositionAttribute&&s.enable(23),_.push(s.mask)}function R(_){let b=p[_.type],X;if(b){let G=wi[b];X=hf.clone(G.uniforms)}else X=_.uniforms;return X}function v(_,b){let X=h.get(b);return X!==void 0?++X.usedTimes:(X=new p_(e,b,_,a),l.push(X),h.set(b,X)),X}function T(_){if(--_.usedTimes===0){let b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function C(_){o.remove(_)}function P(){o.dispose()}return{getParameters:S,getProgramCacheKey:m,getUniforms:R,acquireProgram:v,releaseProgram:T,releaseShaderCache:C,programs:l,dispose:P}}function M_(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,c){e.get(s)[o]=c}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function S_(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function th(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function ih(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,S,m,f){let x=e[t];return x===void 0?(x={id:u.id,object:u,geometry:p,material:g,materialVariant:s(u),groupOrder:S,renderOrder:u.renderOrder,z:m,group:f},e[t]=x):(x.id=u.id,x.object=u,x.geometry=p,x.material=g,x.materialVariant=s(u),x.groupOrder=S,x.renderOrder=u.renderOrder,x.z=m,x.group=f),t++,x}function c(u,p,g,S,m,f,x){x.reversedDepth===!0&&(m=-m);let R=o(u,p,g,S,m,f);g.transmission>0?r.push(R):g.transparent===!0?a.push(R):i.push(R)}function l(u,p,g,S,m,f){let x=o(u,p,g,S,m,f);g.transmission>0?r.unshift(x):g.transparent===!0?a.unshift(x):i.unshift(x)}function h(u,p){i.length>1&&i.sort(u||S_),r.length>1&&r.sort(p||th),a.length>1&&a.sort(p||th)}function d(){for(let u=t,p=e.length;u<p;u++){let g=e[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:c,unshift:l,finish:d,sort:h}}function x_(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new ih,e.set(r,[s])):a>=n.length?(s=new ih,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function y_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new Y,color:new Ze};break;case"SpotLight":i={position:new Y,direction:new Y,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new Y,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":i={direction:new Y,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":i={color:new Ze,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return e[t.id]=i,i}}}function b_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var E_=0;function T_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function w_(e){let t=new y_,i=b_(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)r.probe.push(new Y);let a=new Y,n=new St,s=new St;function o(l){let h=0,d=0,u=0;for(let H=0;H<9;H++)r.probe[H].set(0,0,0);let p=0,g=0,S=0,m=0,f=0,x=0,R=0,v=0,T=0,C=0,P=0,_=0,b=0,X=0;l.sort(T_);for(let H=0,D=l.length;H<D;H++){let V=l[H],Z=V.color,oe=V.intensity,O=V.distance,J=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===Tr?J=V.shadow.map.texture:J=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)h+=Z.r*oe,d+=Z.g*oe,u+=Z.b*oe;else if(V.isLightProbe){for(let q=0;q<9;q++)r.probe[q].addScaledVector(V.sh.coefficients[q],oe);X++}else if(V.isSunLight){let q=t.get(V);if(q.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let K=V.shadow,Q=i.get(V);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),r.sunShadow[g]=Q,r.sunShadowMap[g]=J;let ye=K.getViewportCount();for(let ue=0;ue<ye;ue++)r.sunShadowMatrix[S+ue]=K.getMatrix(ue),r.sunShadowCascade[S+ue]=K._cascadeData[ue];S+=ye,g++}r.sun[p]=q,p++}else if(V.isDirectionalLight){let q=t.get(V);if(q.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let K=V.shadow,Q=i.get(V);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,r.directionalShadow[m]=Q,r.directionalShadowMap[m]=J,r.directionalShadowMatrix[m]=V.shadow.matrix,T++}r.directional[m]=q,m++}else if(V.isSpotLight){let q=t.get(V);q.position.setFromMatrixPosition(V.matrixWorld),q.color.copy(Z).multiplyScalar(oe),q.distance=O,q.coneCos=Math.cos(V.angle),q.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),q.decay=V.decay,r.spot[x]=q;let K=V.shadow;if(V.map&&(r.spotLightMap[_]=V.map,_++,K.updateMatrices(V),V.castShadow&&b++),r.spotLightMatrix[x]=K.matrix,V.castShadow){let Q=i.get(V);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,r.spotShadow[x]=Q,r.spotShadowMap[x]=J,P++}x++}else if(V.isRectAreaLight){let q=t.get(V);q.color.copy(Z).multiplyScalar(oe),q.halfWidth.set(V.width*.5,0,0),q.halfHeight.set(0,V.height*.5,0),r.rectArea[R]=q,R++}else if(V.isPointLight){let q=t.get(V);if(q.color.copy(V.color).multiplyScalar(V.intensity),q.distance=V.distance,q.decay=V.decay,V.castShadow){let K=V.shadow,Q=i.get(V);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,Q.shadowCameraNear=K.camera.near,Q.shadowCameraFar=K.camera.far,r.pointShadow[f]=Q,r.pointShadowMap[f]=J,r.pointShadowMatrix[f]=V.shadow.matrix,C++}r.point[f]=q,f++}else if(V.isHemisphereLight){let q=t.get(V);q.skyColor.copy(V.color).multiplyScalar(oe),q.groundColor.copy(V.groundColor).multiplyScalar(oe),r.hemi[v]=q,v++}}R>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Le.LTC_FLOAT_1,r.rectAreaLTC2=Le.LTC_FLOAT_2):(r.rectAreaLTC1=Le.LTC_HALF_1,r.rectAreaLTC2=Le.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=d,r.ambient[2]=u;let G=r.hash;(G.sunLength!==p||G.directionalLength!==m||G.pointLength!==f||G.spotLength!==x||G.rectAreaLength!==R||G.hemiLength!==v||G.numSunShadows!==g||G.numDirectionalShadows!==T||G.numPointShadows!==C||G.numSpotShadows!==P||G.numSpotMaps!==_||G.numLightProbes!==X)&&(r.sun.length=p,r.directional.length=m,r.spot.length=x,r.rectArea.length=R,r.point.length=f,r.hemi.length=v,r.sunShadow.length=g,r.sunShadowMap.length=g,r.sunShadowMatrix.length=S,r.sunShadowCascade.length=S,r.directionalShadow.length=T,r.directionalShadowMap.length=T,r.directionalShadowMatrix.length=T,r.pointShadow.length=C,r.pointShadowMap.length=C,r.pointShadowMatrix.length=C,r.spotShadow.length=P,r.spotShadowMap.length=P,r.spotLightMatrix.length=P+_-b,r.spotLightMap.length=_,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=X,G.sunLength=p,G.directionalLength=m,G.pointLength=f,G.spotLength=x,G.rectAreaLength=R,G.hemiLength=v,G.numSunShadows=g,G.numDirectionalShadows=T,G.numPointShadows=C,G.numSpotShadows=P,G.numSpotMaps=_,G.numLightProbes=X,r.version=E_++)}function c(l,h){let d=0,u=0,p=0,g=0,S=0,m=0,f=h.matrixWorldInverse;for(let x=0,R=l.length;x<R;x++){let v=l[x];if(v.isSunLight){let T=r.sun[d];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(f),d++}else if(v.isDirectionalLight){let T=r.directional[u];T.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(f),u++}else if(v.isSpotLight){let T=r.spot[g];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(f),g++}else if(v.isRectAreaLight){let T=r.rectArea[S];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(f),s.identity(),n.copy(v.matrixWorld),n.premultiply(f),s.extractRotation(n),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(s),T.halfHeight.applyMatrix4(s),S++}else if(v.isPointLight){let T=r.point[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(f),p++}else if(v.isHemisphereLight){let T=r.hemi[m];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(f),m++}}}return{setup:o,setupView:c,state:r}}function rh(e){let t=new w_(e),i=[],r=[],a=[];function n(u){d.camera=u,i.length=0,r.length=0,a.length=0}function s(u){i.push(u)}function o(u){r.push(u)}function c(u){a.push(u)}function l(){t.setup(i)}function h(u){t.setupView(i,u)}let d={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:d,setupLights:l,setupLightsView:h,pushLight:s,pushShadow:o,pushLightProbeGrid:c}}function A_(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new rh(e),t.set(a,[o])):n>=s.length?(o=new rh(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var R_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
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
}`,P_=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],L_=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],ah=new St,Da=new Y,oo=new Y;function I_(e,t,i){let r=new dl,a=new Oe,n=new Oe,s=new At,o=new vf,c=new _f,l={},h=i.maxTextureSize,d={[lr]:Kt,[Kt]:lr,[Ai]:Ai},u=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:R_,fragmentShader:C_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Dt;g.setAttribute("position",new xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ti(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Va;let f=this.type;this.render=function(C,P,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===nh&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Va);let b=e.getRenderTarget(),X=e.getActiveCubeFace(),G=e.getActiveMipmapLevel(),H=e.state;H.setBlending(Wi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let D=f!==this.type;D&&P.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(Z=>Z.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,Z=C.length;V<Z;V++){let oe=C[V],O=oe.shadow;if(O===void 0){Ye("WebGLShadowMap:",oe,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;a.copy(O.mapSize);let J=O.getFrameExtents();a.multiply(J),n.copy(O.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(n.x=Math.floor(h/J.x),a.x=n.x*J.x,O.mapSize.x=n.x),a.y>h&&(n.y=Math.floor(h/J.y),a.y=n.y*J.y,O.mapSize.y=n.y));let q=e.state.buffers.depth.getReversed();if(O.camera._reversedDepth=q,O.map===null||D===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Oa){if(oe.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Si(a.x,a.y,{format:Tr,type:Ii,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),O.map.texture.name=oe.name+".shadowMap",O.map.depthTexture=new Ja(a.x,a.y,_i),O.map.depthTexture.name=oe.name+".shadowMapDepth",O.map.depthTexture.format=ji,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Bt,O.map.depthTexture.magFilter=Bt}else oe.isPointLight?(O.map=new uu(a.x),O.map.depthTexture=new xp(a.x,Li)):(O.map=new Si(a.x,a.y),O.map.depthTexture=new Ja(a.x,a.y,Li)),O.map.depthTexture.name=oe.name+".shadowMap",O.map.depthTexture.format=ji,this.type===Va?(O.map.depthTexture.compareFunction=q?cl:ll,O.map.depthTexture.minFilter=Ht,O.map.depthTexture.magFilter=Ht):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Bt,O.map.depthTexture.magFilter=Bt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==a.x||O.map.height!==a.y)&&O.map.setSize(a.x,a.y);let K=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();oe.isPointLight!==!0&&O.updateMatrices(oe,_);for(let Q=0;Q<K;Q++){let ye=O.getCamera(Q);if(oe.isPointLight){let ue=O.camera,Ne=O.matrix,Se=oe.distance||ue.far;Se!==ue.far&&(ue.far=Se,ue.updateProjectionMatrix()),Da.setFromMatrixPosition(oe.matrixWorld),ue.position.copy(Da),oo.copy(ue.position),oo.add(P_[Q]),ue.up.copy(L_[Q]),ue.lookAt(oo),ue.updateMatrixWorld(),Ne.makeTranslation(-Da.x,-Da.y,-Da.z),ah.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),O._frustum.setFromProjectionMatrix(ah,ue.coordinateSystem,ue.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)e.setRenderTarget(O.map,Q),e.clear();else{Q===0&&(e.setRenderTarget(O.map),e.clear());let ue=O.getViewport(Q);s.set(n.x*ue.x,n.y*ue.y,n.x*ue.z,n.y*ue.w),H.viewport(s)}r=O.getFrustum(Q),v(P,_,ye,oe,this.type)}O.isPointLightShadow!==!0&&this.type===Oa&&x(O,_),O.needsUpdate=!1}f=this.type,m.needsUpdate=!1,e.setRenderTarget(b,X,G)};function x(C,P){let _=t.update(S);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null?C.mapPass=new Si(a.x,a.y,{format:Tr,type:Ii}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),u.uniforms.shadow_pass.value=C.map.depthTexture,u.uniforms.resolution.value.set(C.map.width,C.map.height),u.uniforms.radius.value=C.radius,e.setRenderTarget(C.mapPass),e.clear(),e.renderBufferDirect(P,null,_,u,S,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value.set(C.map.width,C.map.height),p.uniforms.radius.value=C.radius,e.setRenderTarget(C.map),e.clear(),e.renderBufferDirect(P,null,_,p,S,null)}function R(C,P,_,b){let X=null,G=_.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(G!==void 0)X=G;else if(X=_.isPointLight===!0?c:o,e.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let H=X.uuid,D=P.uuid,V=l[H];V===void 0&&(V={},l[H]=V);let Z=V[D];Z===void 0&&(Z=X.clone(),V[D]=Z,P.addEventListener("dispose",T)),X=Z}if(X.visible=P.visible,X.wireframe=P.wireframe,b===Oa?X.side=P.shadowSide!==null?P.shadowSide:P.side:X.side=P.shadowSide!==null?P.shadowSide:d[P.side],X.alphaMap=P.alphaMap,X.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,X.map=P.map,X.clipShadows=P.clipShadows,X.clippingPlanes=P.clippingPlanes,X.clipIntersection=P.clipIntersection,X.displacementMap=P.displacementMap,X.displacementScale=P.displacementScale,X.displacementBias=P.displacementBias,X.wireframeLinewidth=P.wireframeLinewidth,X.linewidth=P.linewidth,_.isPointLight===!0&&X.isMeshDistanceMaterial===!0){let H=e.properties.get(X);H.light=_}return X}function v(C,P,_,b,X){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&X===Oa)&&(!C.frustumCulled||C.intersectsFrustum(r))){C.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,C.matrixWorld);let H=t.update(C),D=C.material;if(Array.isArray(D)){let V=H.groups;for(let Z=0,oe=V.length;Z<oe;Z++){let O=V[Z],J=D[O.materialIndex];if(J&&J.visible){let q=R(C,J,b,X);C.onBeforeShadow(e,C,P,_,H,q,O),e.renderBufferDirect(_,null,H,q,C,O),C.onAfterShadow(e,C,P,_,H,q,O)}}}else if(D.visible){let V=R(C,D,b,X);C.onBeforeShadow(e,C,P,_,H,V,null),e.renderBufferDirect(_,null,H,V,C,null),C.onAfterShadow(e,C,P,_,H,V,null)}}let G=C.children;for(let H=0,D=G.length;H<D;H++)v(G[H],P,_,b,X)}function T(C){C.target.removeEventListener("dispose",T);for(let P in l){let _=l[P],b=C.target.uuid;b in _&&(_[b].dispose(),delete _[b])}}}function N_(e,t){function i(){let A=!1,k=new At,B=null,ce=new At(0,0,0,0);return{setMask:function(ve){B!==ve&&!A&&(e.colorMask(ve,ve,ve,ve),B=ve)},setLocked:function(ve){A=ve},setClear:function(ve,le,be,Fe,lt){lt===!0&&(ve*=Fe,le*=Fe,be*=Fe),k.set(ve,le,be,Fe),ce.equals(k)===!1&&(e.clearColor(ve,le,be,Fe),ce.copy(k))},reset:function(){A=!1,B=null,ce.set(-1,0,0,0)}}}function r(){let A=!1,k=!1,B=null,ce=null,ve=null;return{setReversed:function(le){if(k!==le){let be=t.get("EXT_clip_control");le?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),k=le;let Fe=ve;ve=null,this.setClear(Fe)}},getReversed:function(){return k},setTest:function(le){le?re(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(le){B!==le&&!A&&(e.depthMask(le),B=le)},setFunc:function(le){if(k&&(le=jd[le]),ce!==le){switch(le){case co:e.depthFunc(e.NEVER);break;case ho:e.depthFunc(e.ALWAYS);break;case uo:e.depthFunc(e.LESS);break;case Wa:e.depthFunc(e.LEQUAL);break;case po:e.depthFunc(e.EQUAL);break;case fo:e.depthFunc(e.GEQUAL);break;case qn:e.depthFunc(e.GREATER);break;case mo:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ce=le}},setLocked:function(le){A=le},setClear:function(le){ve!==le&&(ve=le,k&&(le=1-le),e.clearDepth(le))},reset:function(){A=!1,B=null,ce=null,ve=null,k=!1}}}function a(){let A=!1,k=null,B=null,ce=null,ve=null,le=null,be=null,Fe=null,lt=null;return{setTest:function(We){A||(We?re(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(We){k!==We&&!A&&(e.stencilMask(We),k=We)},setFunc:function(We,Ft,ii){(B!==We||ce!==Ft||ve!==ii)&&(e.stencilFunc(We,Ft,ii),B=We,ce=Ft,ve=ii)},setOp:function(We,Ft,ii){(le!==We||be!==Ft||Fe!==ii)&&(e.stencilOp(We,Ft,ii),le=We,be=Ft,Fe=ii)},setLocked:function(We){A=We},setClear:function(We){lt!==We&&(e.clearStencil(We),lt=We)},reset:function(){A=!1,k=null,B=null,ce=null,ve=null,le=null,be=null,Fe=null,lt=null}}}let n=new i,s=new r,o=new a,c=new WeakMap,l=new WeakMap,h={},d={},u={},p=new WeakMap,g=[],S=null,m=!1,f=null,x=null,R=null,v=null,T=null,C=null,P=null,_=new Ze(0,0,0),b=0,X=!1,G=null,H=null,D=null,V=null,Z=null,oe=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,J=0,q=e.getParameter(e.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),O=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),O=J>=2);let K=null,Q={},ye=e.getParameter(e.SCISSOR_BOX),ue=e.getParameter(e.VIEWPORT),Ne=new At().fromArray(ye),Se=new At().fromArray(ue);function W(A,k,B,ce){let ve=new Uint8Array(4),le=e.createTexture();e.bindTexture(A,le),e.texParameteri(A,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(A,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let be=0;be<B;be++)A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY?e.texImage3D(k,0,e.RGBA,1,1,ce,0,e.RGBA,e.UNSIGNED_BYTE,ve):e.texImage2D(k+be,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ve);return le}let te={};te[e.TEXTURE_2D]=W(e.TEXTURE_2D,e.TEXTURE_2D,1),te[e.TEXTURE_CUBE_MAP]=W(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[e.TEXTURE_2D_ARRAY]=W(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),te[e.TEXTURE_3D]=W(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),re(e.DEPTH_TEST),s.setFunc(Wa),xe(!1),Re(Yl),re(e.CULL_FACE),Je(Wi);function re(A){h[A]!==!0&&(e.enable(A),h[A]=!0)}function de(A){h[A]!==!1&&(e.disable(A),h[A]=!1)}function _e(A,k){return u[A]!==k?(e.bindFramebuffer(A,k),u[A]=k,A===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=k),A===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=k),!0):!1}function me(A,k){let B=g,ce=!1;if(A){B=p.get(k),B===void 0&&(B=[],p.set(k,B));let ve=A.textures;if(B.length!==ve.length||B[0]!==e.COLOR_ATTACHMENT0){for(let le=0,be=ve.length;le<be;le++)B[le]=e.COLOR_ATTACHMENT0+le;B.length=ve.length,ce=!0}}else B[0]!==e.BACK&&(B[0]=e.BACK,ce=!0);ce&&e.drawBuffers(B)}function je(A){return S!==A?(e.useProgram(A),S=A,!0):!1}let Ee={[Qr]:e.FUNC_ADD,[dd]:e.FUNC_SUBTRACT,[pd]:e.FUNC_REVERSE_SUBTRACT};Ee[fd]=e.MIN,Ee[md]=e.MAX;let fe={[gd]:e.ZERO,[vd]:e.ONE,[_d]:e.SRC_COLOR,[sh]:e.SRC_ALPHA,[Ed]:e.SRC_ALPHA_SATURATE,[yd]:e.DST_COLOR,[Sd]:e.DST_ALPHA,[Md]:e.ONE_MINUS_SRC_COLOR,[oh]:e.ONE_MINUS_SRC_ALPHA,[bd]:e.ONE_MINUS_DST_COLOR,[xd]:e.ONE_MINUS_DST_ALPHA,[Td]:e.CONSTANT_COLOR,[wd]:e.ONE_MINUS_CONSTANT_COLOR,[Ad]:e.CONSTANT_ALPHA,[Rd]:e.ONE_MINUS_CONSTANT_ALPHA};function Je(A,k,B,ce,ve,le,be,Fe,lt,We){if(A===Wi){m===!0&&(de(e.BLEND),m=!1);return}if(m===!1&&(re(e.BLEND),m=!0),A!==ud){if(A!==f||We!==X){if((x!==Qr||T!==Qr)&&(e.blendEquation(e.FUNC_ADD),x=Qr,T=Qr),We)switch(A){case ka:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case lo:e.blendFunc(e.ONE,e.ONE);break;case ql:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Jl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ke("WebGLState: Invalid blending: ",A);break}else switch(A){case ka:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case lo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ql:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jl:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",A);break}R=null,v=null,C=null,P=null,_.set(0,0,0),b=0,f=A,X=We}return}ve=ve||k,le=le||B,be=be||ce,(k!==x||ve!==T)&&(e.blendEquationSeparate(Ee[k],Ee[ve]),x=k,T=ve),(B!==R||ce!==v||le!==C||be!==P)&&(e.blendFuncSeparate(fe[B],fe[ce],fe[le],fe[be]),R=B,v=ce,C=le,P=be),(Fe.equals(_)===!1||lt!==b)&&(e.blendColor(Fe.r,Fe.g,Fe.b,lt),_.copy(Fe),b=lt),f=A,X=!1}function nt(A,k){A.side===Ai?de(e.CULL_FACE):re(e.CULL_FACE);let B=A.side===Kt;k&&(B=!B),xe(B),A.blending===ka&&A.transparent===!1?Je(Wi):Je(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),s.setFunc(A.depthFunc),s.setTest(A.depthTest),s.setMask(A.depthWrite),n.setMask(A.colorWrite);let ce=A.stencilWrite;o.setTest(ce),ce&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),Ge(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function xe(A){G!==A&&(A?e.frontFace(e.CW):e.frontFace(e.CCW),G=A)}function Re(A){A!==cd?(re(e.CULL_FACE),A!==H&&(A===Yl?e.cullFace(e.BACK):A===hd?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):de(e.CULL_FACE),H=A}function Pe(A){A!==D&&(O&&e.lineWidth(A),D=A)}function Ge(A,k,B){A?(re(e.POLYGON_OFFSET_FILL),(V!==k||Z!==B)&&(V=k,Z=B,s.getReversed()&&(k=-k),e.polygonOffset(k,B))):de(e.POLYGON_OFFSET_FILL)}function tt(A){A?re(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function N(A){A===void 0&&(A=e.TEXTURE0+oe-1),K!==A&&(e.activeTexture(A),K=A)}function ut(A,k,B){B===void 0&&(K===null?B=e.TEXTURE0+oe-1:B=K);let ce=Q[B];ce===void 0&&(ce={type:void 0,texture:void 0},Q[B]=ce),(ce.type!==A||ce.texture!==k)&&(K!==B&&(e.activeTexture(B),K=B),e.bindTexture(A,k||te[A]),ce.type=A,ce.texture=k)}function De(){let A=Q[K];A!==void 0&&A.type!==void 0&&(e.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function Ve(){try{e.compressedTexImage2D(...arguments)}catch(A){Ke("WebGLState:",A)}}function w(){try{e.compressedTexImage3D(...arguments)}catch(A){Ke("WebGLState:",A)}}function M(){try{e.texSubImage2D(...arguments)}catch(A){Ke("WebGLState:",A)}}function I(){try{e.texSubImage3D(...arguments)}catch(A){Ke("WebGLState:",A)}}function $(){try{e.compressedTexSubImage2D(...arguments)}catch(A){Ke("WebGLState:",A)}}function ne(){try{e.compressedTexSubImage3D(...arguments)}catch(A){Ke("WebGLState:",A)}}function he(){try{e.texStorage2D(...arguments)}catch(A){Ke("WebGLState:",A)}}function Me(){try{e.texStorage3D(...arguments)}catch(A){Ke("WebGLState:",A)}}function z(){try{e.texImage2D(...arguments)}catch(A){Ke("WebGLState:",A)}}function ge(){try{e.texImage3D(...arguments)}catch(A){Ke("WebGLState:",A)}}function Te(A){return d[A]!==void 0?d[A]:e.getParameter(A)}function Ae(A,k){d[A]!==k&&(e.pixelStorei(A,k),d[A]=k)}function pe(A){Ne.equals(A)===!1&&(e.scissor(A.x,A.y,A.z,A.w),Ne.copy(A))}function E(A){Se.equals(A)===!1&&(e.viewport(A.x,A.y,A.z,A.w),Se.copy(A))}function U(A,k){let B=l.get(k);B===void 0&&(B=new WeakMap,l.set(k,B));let ce=B.get(A);ce===void 0&&(ce=e.getUniformBlockIndex(k,A.name),B.set(A,ce))}function F(A,k){let B=l.get(k).get(A);c.get(k)!==B&&(e.uniformBlockBinding(k,B,A.__bindingPointIndex),c.set(k,B))}function se(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,Q={},u={},p=new WeakMap,g=[],S=null,m=!1,f=null,x=null,R=null,v=null,T=null,C=null,P=null,_=new Ze(0,0,0),b=0,X=!1,G=null,H=null,D=null,V=null,Z=null,Ne.set(0,0,e.canvas.width,e.canvas.height),Se.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:re,disable:de,bindFramebuffer:_e,drawBuffers:me,useProgram:je,setBlending:Je,setMaterial:nt,setFlipSided:xe,setCullFace:Re,setLineWidth:Pe,setPolygonOffset:Ge,setScissorTest:tt,activeTexture:N,bindTexture:ut,unbindTexture:De,compressedTexImage2D:Ve,compressedTexImage3D:w,texImage2D:z,texImage3D:ge,pixelStorei:Ae,getParameter:Te,updateUBOMapping:U,uniformBlockBinding:F,texStorage2D:he,texStorage3D:Me,texSubImage2D:M,texSubImage3D:I,compressedTexSubImage2D:$,compressedTexSubImage3D:ne,scissor:pe,viewport:E,reset:se}}function U_(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Oe,h=new WeakMap,d=new Set,u,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(w,M){return g?new OffscreenCanvas(w,M):es("canvas")}function m(w,M,I){let $=1,ne=Ve(w);if((ne.width>I||ne.height>I)&&($=I/Math.max(ne.width,ne.height)),$<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let he=Math.floor($*ne.width),Me=Math.floor($*ne.height);u===void 0&&(u=S(he,Me));let z=M?S(he,Me):u;return z.width=he,z.height=Me,z.getContext("2d").drawImage(w,0,0,he,Me),Ye("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+he+"x"+Me+")."),z}else return"data"in w&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),w;return w}function f(w){return w.generateMipmaps}function x(w){e.generateMipmap(w)}function R(w){return w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?e.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function v(w,M,I,$,ne,he=!1){if(w!==null){if(e[w]!==void 0)return e[w];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Me;$&&(Me=t.get("EXT_texture_norm16"),Me||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=M;if(M===e.RED&&(I===e.FLOAT&&(z=e.R32F),I===e.HALF_FLOAT&&(z=e.R16F),I===e.UNSIGNED_BYTE&&(z=e.R8),I===e.UNSIGNED_SHORT&&Me&&(z=Me.R16_EXT),I===e.SHORT&&Me&&(z=Me.R16_SNORM_EXT)),M===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(z=e.R8UI),I===e.UNSIGNED_SHORT&&(z=e.R16UI),I===e.UNSIGNED_INT&&(z=e.R32UI),I===e.BYTE&&(z=e.R8I),I===e.SHORT&&(z=e.R16I),I===e.INT&&(z=e.R32I)),M===e.RG&&(I===e.FLOAT&&(z=e.RG32F),I===e.HALF_FLOAT&&(z=e.RG16F),I===e.UNSIGNED_BYTE&&(z=e.RG8),I===e.UNSIGNED_SHORT&&Me&&(z=Me.RG16_EXT),I===e.SHORT&&Me&&(z=Me.RG16_SNORM_EXT)),M===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(z=e.RG8UI),I===e.UNSIGNED_SHORT&&(z=e.RG16UI),I===e.UNSIGNED_INT&&(z=e.RG32UI),I===e.BYTE&&(z=e.RG8I),I===e.SHORT&&(z=e.RG16I),I===e.INT&&(z=e.RG32I)),M===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(z=e.RGB8UI),I===e.UNSIGNED_SHORT&&(z=e.RGB16UI),I===e.UNSIGNED_INT&&(z=e.RGB32UI),I===e.BYTE&&(z=e.RGB8I),I===e.SHORT&&(z=e.RGB16I),I===e.INT&&(z=e.RGB32I)),M===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(z=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(z=e.RGBA16UI),I===e.UNSIGNED_INT&&(z=e.RGBA32UI),I===e.BYTE&&(z=e.RGBA8I),I===e.SHORT&&(z=e.RGBA16I),I===e.INT&&(z=e.RGBA32I)),M===e.RGB&&(I===e.UNSIGNED_SHORT&&Me&&(z=Me.RGB16_EXT),I===e.SHORT&&Me&&(z=Me.RGB16_SNORM_EXT),I===e.UNSIGNED_INT_5_9_9_9_REV&&(z=e.RGB9_E5),I===e.UNSIGNED_INT_10F_11F_11F_REV&&(z=e.R11F_G11F_B10F)),M===e.RGBA){let ge=he?Qn:st.getTransfer(ne);I===e.FLOAT&&(z=e.RGBA32F),I===e.HALF_FLOAT&&(z=e.RGBA16F),I===e.UNSIGNED_BYTE&&(z=ge===dt?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT&&Me&&(z=Me.RGBA16_EXT),I===e.SHORT&&Me&&(z=Me.RGBA16_SNORM_EXT),I===e.UNSIGNED_SHORT_4_4_4_4&&(z=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(z=e.RGB5_A1)}return(z===e.R16F||z===e.R32F||z===e.RG16F||z===e.RG32F||z===e.RGBA16F||z===e.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function T(w,M){let I;return w?M===null||M===Li||M===ja?I=e.DEPTH24_STENCIL8:M===_i?I=e.DEPTH32F_STENCIL8:M===Xa&&(I=e.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Li||M===ja?I=e.DEPTH_COMPONENT24:M===_i?I=e.DEPTH_COMPONENT32F:M===Xa&&(I=e.DEPTH_COMPONENT16),I}function C(w,M){return f(w)===!0||w.isFramebufferTexture&&w.minFilter!==Bt&&w.minFilter!==Ht?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function P(w){let M=w.target;M.removeEventListener("dispose",P),b(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&d.delete(M)}function _(w){let M=w.target;M.removeEventListener("dispose",_),G(M)}function b(w){let M=r.get(w);if(M.__webglInit===void 0)return;let I=w.source,$=p.get(I);if($){let ne=$[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&X(w),Object.keys($).length===0&&p.delete(I)}r.remove(w)}function X(w){let M=r.get(w);e.deleteTexture(M.__webglTexture);let I=w.source,$=p.get(I);delete $[M.__cacheKey],s.memory.textures--}function G(w){let M=r.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),r.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let ne=0;ne<M.__webglFramebuffer[$].length;ne++)e.deleteFramebuffer(M.__webglFramebuffer[$][ne]);else e.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)e.deleteFramebuffer(M.__webglFramebuffer[$]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&e.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&e.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let I=w.textures;for(let $=0,ne=I.length;$<ne;$++){let he=r.get(I[$]);he.__webglTexture&&(e.deleteTexture(he.__webglTexture),s.memory.textures--),r.remove(I[$])}r.remove(w)}let H=0;function D(){H=0}function V(){return H}function Z(w){H=w}function oe(){let w=H;return w>=a.maxTextures&&Ye("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+a.maxTextures),H+=1,w}function O(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function J(w,M){let I=r.get(w);if(w.isVideoTexture&&ut(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&I.__version!==w.version){let $=w.image;if($===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{de(I,w,M);return}}else w.isExternalTexture&&(I.__webglTexture=w.sourceTexture?w.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+M)}function q(w,M){let I=r.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&I.__version!==w.version){de(I,w,M);return}else w.isExternalTexture&&(I.__webglTexture=w.sourceTexture?w.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+M)}function K(w,M){let I=r.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&I.__version!==w.version){de(I,w,M);return}i.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+M)}function Q(w,M){let I=r.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&I.__version!==w.version){_e(I,w,M);return}i.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+M)}let ye={[ua]:e.REPEAT,[Ri]:e.CLAMP_TO_EDGE,[go]:e.MIRRORED_REPEAT},ue={[Bt]:e.NEAREST,[Ld]:e.NEAREST_MIPMAP_NEAREST,[pn]:e.NEAREST_MIPMAP_LINEAR,[Ht]:e.LINEAR,[Es]:e.LINEAR_MIPMAP_NEAREST,[or]:e.LINEAR_MIPMAP_LINEAR},Ne={[Dd]:e.NEVER,[Vd]:e.ALWAYS,[Od]:e.LESS,[ll]:e.LEQUAL,[Fd]:e.EQUAL,[cl]:e.GEQUAL,[Bd]:e.GREATER,[Gd]:e.NOTEQUAL};function Se(w,M){if(M.type===_i&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Ht||M.magFilter===Es||M.magFilter===pn||M.magFilter===or||M.minFilter===Ht||M.minFilter===Es||M.minFilter===pn||M.minFilter===or)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(w,e.TEXTURE_WRAP_S,ye[M.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,ye[M.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,ye[M.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,ue[M.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,ue[M.minFilter]),M.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,Ne[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Bt||M.minFilter!==pn&&M.minFilter!==or||M.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||r.get(M).__currentAnisotropy){let I=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),r.get(M).__currentAnisotropy=M.anisotropy}}}function W(w,M){let I=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",P));let $=M.source,ne=p.get($);ne===void 0&&(ne={},p.set($,ne));let he=O(M);if(he!==w.__cacheKey){ne[he]===void 0&&(ne[he]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,I=!0),ne[he].usedTimes++;let Me=ne[w.__cacheKey];Me!==void 0&&(ne[w.__cacheKey].usedTimes--,Me.usedTimes===0&&X(M)),w.__cacheKey=he,w.__webglTexture=ne[he].texture}return I}function te(w,M,I){return Math.floor(Math.floor(w/I)/M)}function re(w,M,I,$){let ne=w.updateRanges;if(ne.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,I,$,M.data);else{ne.sort((Te,Ae)=>Te.start-Ae.start);let he=0;for(let Te=1;Te<ne.length;Te++){let Ae=ne[he],pe=ne[Te],E=Ae.start+Ae.count,U=te(pe.start,M.width,4),F=te(Ae.start,M.width,4);pe.start<=E+1&&U===F&&te(pe.start+pe.count-1,M.width,4)===U?Ae.count=Math.max(Ae.count,pe.start+pe.count-Ae.start):(++he,ne[he]=pe)}ne.length=he+1;let Me=i.getParameter(e.UNPACK_ROW_LENGTH),z=i.getParameter(e.UNPACK_SKIP_PIXELS),ge=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let Te=0,Ae=ne.length;Te<Ae;Te++){let pe=ne[Te],E=Math.floor(pe.start/4),U=Math.ceil(pe.count/4),F=E%M.width,se=Math.floor(E/M.width),A=U;i.pixelStorei(e.UNPACK_SKIP_PIXELS,F),i.pixelStorei(e.UNPACK_SKIP_ROWS,se),i.texSubImage2D(e.TEXTURE_2D,0,F,se,A,1,I,$,M.data)}w.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,Me),i.pixelStorei(e.UNPACK_SKIP_PIXELS,z),i.pixelStorei(e.UNPACK_SKIP_ROWS,ge)}}function de(w,M,I){let $=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=e.TEXTURE_3D);let ne=W(w,M),he=M.source;i.bindTexture($,w.__webglTexture,e.TEXTURE0+I);let Me=r.get(he);if(he.version!==Me.__version||ne===!0){if(i.activeTexture(e.TEXTURE0+I),!(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)){let k=st.getPrimaries(st.workingColorSpace),B=M.colorSpace===sr?null:st.getPrimaries(M.colorSpace),ce=M.colorSpace===sr||k===B?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}i.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let z=m(M.image,!1,a.maxTextureSize);z=De(M,z);let ge=n.convert(M.format,M.colorSpace),Te=n.convert(M.type),Ae=v(M.internalFormat,ge,Te,M.normalized,M.colorSpace,M.isVideoTexture);Se($,M);let pe,E=M.mipmaps,U=M.isVideoTexture!==!0,F=Me.__version===void 0||ne===!0,se=he.dataReady,A=C(M,z);if(M.isDepthTexture)Ae=T(M.format===yr,M.type),F&&(U?i.texStorage2D(e.TEXTURE_2D,1,Ae,z.width,z.height):i.texImage2D(e.TEXTURE_2D,0,Ae,z.width,z.height,0,ge,Te,null));else if(M.isDataTexture)if(E.length>0){U&&F&&i.texStorage2D(e.TEXTURE_2D,A,Ae,E[0].width,E[0].height);for(let k=0,B=E.length;k<B;k++)pe=E[k],U?se&&i.texSubImage2D(e.TEXTURE_2D,k,0,0,pe.width,pe.height,ge,Te,pe.data):i.texImage2D(e.TEXTURE_2D,k,Ae,pe.width,pe.height,0,ge,Te,pe.data);M.generateMipmaps=!1}else U?(F&&i.texStorage2D(e.TEXTURE_2D,A,Ae,z.width,z.height),se&&re(M,z,ge,Te)):i.texImage2D(e.TEXTURE_2D,0,Ae,z.width,z.height,0,ge,Te,z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){U&&F&&i.texStorage3D(e.TEXTURE_2D_ARRAY,A,Ae,E[0].width,E[0].height,z.depth);for(let k=0,B=E.length;k<B;k++)if(pe=E[k],M.format!==Mi)if(ge!==null)if(U){if(se)if(M.layerUpdates.size>0){let ce=Fc(pe.width,pe.height,M.format,M.type);for(let ve of M.layerUpdates){let le=pe.data.subarray(ve*ce/pe.data.BYTES_PER_ELEMENT,(ve+1)*ce/pe.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,k,0,0,ve,pe.width,pe.height,1,ge,le)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,k,0,0,0,pe.width,pe.height,z.depth,ge,pe.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,k,Ae,pe.width,pe.height,z.depth,0,pe.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?se&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,k,0,0,0,pe.width,pe.height,z.depth,ge,Te,pe.data):i.texImage3D(e.TEXTURE_2D_ARRAY,k,Ae,pe.width,pe.height,z.depth,0,ge,Te,pe.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{U&&F&&i.texStorage2D(e.TEXTURE_2D,A,Ae,E[0].width,E[0].height);for(let k=0,B=E.length;k<B;k++)pe=E[k],M.format!==Mi?ge!==null?U?se&&i.compressedTexSubImage2D(e.TEXTURE_2D,k,0,0,pe.width,pe.height,ge,pe.data):i.compressedTexImage2D(e.TEXTURE_2D,k,Ae,pe.width,pe.height,0,pe.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?se&&i.texSubImage2D(e.TEXTURE_2D,k,0,0,pe.width,pe.height,ge,Te,pe.data):i.texImage2D(e.TEXTURE_2D,k,Ae,pe.width,pe.height,0,ge,Te,pe.data)}else if(M.isDataArrayTexture)if(U){if(F&&i.texStorage3D(e.TEXTURE_2D_ARRAY,A,Ae,z.width,z.height,z.depth),se)if(M.layerUpdates.size>0){let k=Fc(z.width,z.height,M.format,M.type);for(let B of M.layerUpdates){let ce=z.data.subarray(B*k/z.data.BYTES_PER_ELEMENT,(B+1)*k/z.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,B,z.width,z.height,1,ge,Te,ce)}M.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,ge,Te,z.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Ae,z.width,z.height,z.depth,0,ge,Te,z.data);else if(M.isData3DTexture)U?(F&&i.texStorage3D(e.TEXTURE_3D,A,Ae,z.width,z.height,z.depth),se&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,ge,Te,z.data)):i.texImage3D(e.TEXTURE_3D,0,Ae,z.width,z.height,z.depth,0,ge,Te,z.data);else if(M.isFramebufferTexture){if(F)if(U)i.texStorage2D(e.TEXTURE_2D,A,Ae,z.width,z.height);else{let k=z.width,B=z.height;for(let ce=0;ce<A;ce++)i.texImage2D(e.TEXTURE_2D,ce,Ae,k,B,0,ge,Te,null),k>>=1,B>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in e){let k=e.canvas;if(k.hasAttribute("layoutsubtree")||k.setAttribute("layoutsubtree","true"),z.parentNode!==k){k.appendChild(z),d.add(M),k.onpaint=B=>{let ce=B.changedElements;for(let ve of d)ce.includes(ve.image)&&(ve.needsUpdate=!0)},k.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,z);else{let B=e.RGBA,ce=e.RGBA,ve=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,B,ce,ve,z)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(E.length>0){if(U&&F){let k=Ve(E[0]);i.texStorage2D(e.TEXTURE_2D,A,Ae,k.width,k.height)}for(let k=0,B=E.length;k<B;k++)pe=E[k],U?se&&i.texSubImage2D(e.TEXTURE_2D,k,0,0,ge,Te,pe):i.texImage2D(e.TEXTURE_2D,k,Ae,ge,Te,pe);M.generateMipmaps=!1}else if(U){if(F){let k=Ve(z);i.texStorage2D(e.TEXTURE_2D,A,Ae,k.width,k.height)}se&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,ge,Te,z)}else i.texImage2D(e.TEXTURE_2D,0,Ae,ge,Te,z);f(M)&&x($),Me.__version=he.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function _e(w,M,I){if(M.image.length!==6)return;let $=W(w,M),ne=M.source;i.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+I);let he=r.get(ne);if(ne.version!==he.__version||$===!0){i.activeTexture(e.TEXTURE0+I);let Me=st.getPrimaries(st.workingColorSpace),z=M.colorSpace===sr?null:st.getPrimaries(M.colorSpace),ge=M.colorSpace===sr||Me===z?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Te=M.isCompressedTexture||M.image[0].isCompressedTexture,Ae=M.image[0]&&M.image[0].isDataTexture,pe=[];for(let le=0;le<6;le++)!Te&&!Ae?pe[le]=m(M.image[le],!0,a.maxCubemapSize):pe[le]=Ae?M.image[le].image:M.image[le],pe[le]=De(M,pe[le]);let E=pe[0],U=n.convert(M.format,M.colorSpace),F=n.convert(M.type),se=v(M.internalFormat,U,F,M.normalized,M.colorSpace),A=M.isVideoTexture!==!0,k=he.__version===void 0||$===!0,B=ne.dataReady,ce=C(M,E);Se(e.TEXTURE_CUBE_MAP,M);let ve;if(Te){A&&k&&i.texStorage2D(e.TEXTURE_CUBE_MAP,ce,se,E.width,E.height);for(let le=0;le<6;le++){ve=pe[le].mipmaps;for(let be=0;be<ve.length;be++){let Fe=ve[be];M.format!==Mi?U!==null?A?B&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,be,0,0,Fe.width,Fe.height,U,Fe.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,be,se,Fe.width,Fe.height,0,Fe.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):A?B&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,be,0,0,Fe.width,Fe.height,U,F,Fe.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,be,se,Fe.width,Fe.height,0,U,F,Fe.data)}}}else{if(ve=M.mipmaps,A&&k){ve.length>0&&ce++;let le=Ve(pe[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,ce,se,le.width,le.height)}for(let le=0;le<6;le++)if(Ae){A?B&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,pe[le].width,pe[le].height,U,F,pe[le].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,se,pe[le].width,pe[le].height,0,U,F,pe[le].data);for(let be=0;be<ve.length;be++){let Fe=ve[be].image[le].image;A?B&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,be+1,0,0,Fe.width,Fe.height,U,F,Fe.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,be+1,se,Fe.width,Fe.height,0,U,F,Fe.data)}}else{A?B&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,U,F,pe[le]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,se,U,F,pe[le]);for(let be=0;be<ve.length;be++){let Fe=ve[be];A?B&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,be+1,0,0,U,F,Fe.image[le]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,be+1,se,U,F,Fe.image[le])}}}f(M)&&x(e.TEXTURE_CUBE_MAP),he.__version=ne.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function me(w,M,I,$,ne,he){let Me=n.convert(I.format,I.colorSpace),z=n.convert(I.type),ge=v(I.internalFormat,Me,z,I.normalized,I.colorSpace),Te=r.get(M),Ae=r.get(I);if(Ae.__renderTarget=M,!Te.__hasExternalTextures){let pe=Math.max(1,M.width>>he),E=Math.max(1,M.height>>he);ne===e.TEXTURE_3D||ne===e.TEXTURE_2D_ARRAY?i.texImage3D(ne,he,ge,pe,E,M.depth,0,Me,z,null):i.texImage2D(ne,he,ge,pe,E,0,Me,z,null)}i.bindFramebuffer(e.FRAMEBUFFER,w),N(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,$,ne,Ae.__webglTexture,0,tt(M)):(ne===e.TEXTURE_2D||ne>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,$,ne,Ae.__webglTexture,he),i.bindFramebuffer(e.FRAMEBUFFER,null)}function je(w,M,I){if(e.bindRenderbuffer(e.RENDERBUFFER,w),M.depthBuffer){let $=M.depthTexture,ne=$&&$.isDepthTexture?$.type:null,he=T(M.stencilBuffer,ne),Me=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;N(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(M),he,M.width,M.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(M),he,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,he,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Me,e.RENDERBUFFER,w)}else{let $=M.textures;for(let ne=0;ne<$.length;ne++){let he=$[ne],Me=n.convert(he.format,he.colorSpace),z=n.convert(he.type),ge=v(he.internalFormat,Me,z,he.normalized,he.colorSpace);N(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(M),ge,M.width,M.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(M),ge,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,ge,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(w,M,I){let $=M.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=r.get(M.depthTexture);if(ne.__renderTarget=M,(!ne.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),$){if(ne.__webglInit===void 0&&(ne.__webglInit=!0,M.depthTexture.addEventListener("dispose",P)),ne.__webglTexture===void 0){ne.__webglTexture=e.createTexture(),i.bindTexture(e.TEXTURE_CUBE_MAP,ne.__webglTexture),Se(e.TEXTURE_CUBE_MAP,M.depthTexture);let Te=n.convert(M.depthTexture.format),Ae=n.convert(M.depthTexture.type),pe;M.depthTexture.format===ji?pe=e.DEPTH_COMPONENT24:M.depthTexture.format===yr&&(pe=e.DEPTH24_STENCIL8);for(let E=0;E<6;E++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,pe,M.width,M.height,0,Te,Ae,null)}}else J(M.depthTexture,0);let he=ne.__webglTexture,Me=tt(M),z=$?e.TEXTURE_CUBE_MAP_POSITIVE_X+I:e.TEXTURE_2D,ge=M.depthTexture.format===yr?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===ji)N(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ge,z,he,0,Me):e.framebufferTexture2D(e.FRAMEBUFFER,ge,z,he,0);else if(M.depthTexture.format===yr)N(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ge,z,he,0,Me):e.framebufferTexture2D(e.FRAMEBUFFER,ge,z,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(w){let M=r.get(w),I=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let $=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){let ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",ne)};$.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=$}if(w.depthTexture&&!M.__autoAllocateDepthBuffer)if(I)for(let $=0;$<6;$++)Ee(M.__webglFramebuffer[$],w,$);else{let $=w.texture.mipmaps;$&&$.length>0?Ee(M.__webglFramebuffer[0],w,0):Ee(M.__webglFramebuffer,w,0)}else if(I){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=e.createRenderbuffer(),je(M.__webglDepthbuffer[$],w,!1);else{let ne=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer[$];e.bindRenderbuffer(e.RENDERBUFFER,he),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,he)}}else{let $=w.texture.mipmaps;if($&&$.length>0?i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),je(M.__webglDepthbuffer,w,!1);else{let ne=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,he),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,he)}}i.bindFramebuffer(e.FRAMEBUFFER,null)}function Je(w,M,I){let $=r.get(w);M!==void 0&&me($.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&fe(w)}function nt(w){let M=w.texture,I=r.get(w),$=r.get(M);w.addEventListener("dispose",_);let ne=w.textures,he=w.isWebGLCubeRenderTarget===!0,Me=ne.length>1;if(Me||($.__webglTexture===void 0&&($.__webglTexture=e.createTexture()),$.__version=M.version,s.memory.textures++),he){I.__webglFramebuffer=[];for(let z=0;z<6;z++)if(M.mipmaps&&M.mipmaps.length>0){I.__webglFramebuffer[z]=[];for(let ge=0;ge<M.mipmaps.length;ge++)I.__webglFramebuffer[z][ge]=e.createFramebuffer()}else I.__webglFramebuffer[z]=e.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){I.__webglFramebuffer=[];for(let z=0;z<M.mipmaps.length;z++)I.__webglFramebuffer[z]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(Me)for(let z=0,ge=ne.length;z<ge;z++){let Te=r.get(ne[z]);Te.__webglTexture===void 0&&(Te.__webglTexture=e.createTexture(),s.memory.textures++)}if(w.samples>0&&N(w)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let z=0;z<ne.length;z++){let ge=ne[z];I.__webglColorRenderbuffer[z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[z]);let Te=n.convert(ge.format,ge.colorSpace),Ae=n.convert(ge.type),pe=v(ge.internalFormat,Te,Ae,ge.normalized,ge.colorSpace,w.isXRRenderTarget===!0),E=tt(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,E,pe,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+z,e.RENDERBUFFER,I.__webglColorRenderbuffer[z])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),je(I.__webglDepthRenderbuffer,w,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(he){i.bindTexture(e.TEXTURE_CUBE_MAP,$.__webglTexture),Se(e.TEXTURE_CUBE_MAP,M);for(let z=0;z<6;z++)if(M.mipmaps&&M.mipmaps.length>0)for(let ge=0;ge<M.mipmaps.length;ge++)me(I.__webglFramebuffer[z][ge],w,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+z,ge);else me(I.__webglFramebuffer[z],w,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);f(M)&&x(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Me){for(let z=0,ge=ne.length;z<ge;z++){let Te=ne[z],Ae=r.get(Te),pe=e.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(pe=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(pe,Ae.__webglTexture),Se(pe,Te),me(I.__webglFramebuffer,w,Te,e.COLOR_ATTACHMENT0+z,pe,0),f(Te)&&x(pe)}i.unbindTexture()}else{let z=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(z=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(z,$.__webglTexture),Se(z,M),M.mipmaps&&M.mipmaps.length>0)for(let ge=0;ge<M.mipmaps.length;ge++)me(I.__webglFramebuffer[ge],w,M,e.COLOR_ATTACHMENT0,z,ge);else me(I.__webglFramebuffer,w,M,e.COLOR_ATTACHMENT0,z,0);f(M)&&x(z),i.unbindTexture()}w.depthBuffer&&fe(w)}function xe(w){let M=w.textures;for(let I=0,$=M.length;I<$;I++){let ne=M[I];if(f(ne)){let he=R(w),Me=r.get(ne).__webglTexture;i.bindTexture(he,Me),x(he),i.unbindTexture()}}}let Re=[],Pe=[];function Ge(w){if(w.samples>0){if(N(w)===!1){let M=w.textures,I=w.width,$=w.height,ne=e.COLOR_BUFFER_BIT,he=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Me=r.get(w),z=M.length>1;if(z)for(let Te=0;Te<M.length;Te++)i.bindFramebuffer(e.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);let ge=w.texture.mipmaps;ge&&ge.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Te=0;Te<M.length;Te++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ne|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ne|=e.STENCIL_BUFFER_BIT)),z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Me.__webglColorRenderbuffer[Te]);let Ae=r.get(M[Te]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ae,0)}e.blitFramebuffer(0,0,I,$,0,0,I,$,ne,e.NEAREST),c===!0&&(Re.length=0,Pe.length=0,Re.push(e.COLOR_ATTACHMENT0+Te),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&(Re.push(he),Pe.push(he),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Pe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Re))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),z)for(let Te=0;Te<M.length;Te++){i.bindFramebuffer(e.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.RENDERBUFFER,Me.__webglColorRenderbuffer[Te]);let Ae=r.get(M[Te]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.TEXTURE_2D,Ae,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&c){let M=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function tt(w){return Math.min(a.maxSamples,w.samples)}function N(w){let M=r.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ut(w){let M=s.render.frame;h.get(w)!==M&&(h.set(w,M),w.update())}function De(w,M){let I=w.colorSpace,$=w.format,ne=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||I!==$n&&I!==sr&&(st.getTransfer(I)===dt?($!==Mi||ne!==si)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",I)),M}function Ve(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=oe,this.resetTextureUnits=D,this.getTextureUnits=V,this.setTextureUnits=Z,this.setTexture2D=J,this.setTexture2DArray=q,this.setTexture3D=K,this.setTextureCube=Q,this.rebindTextures=Je,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=me,this.useMultisampledRTT=N,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function D_(e,t){function i(r,a=sr){let n,s=st.getTransfer(a);if(r===si)return e.UNSIGNED_BYTE;if(r===il)return e.UNSIGNED_SHORT_4_4_4_4;if(r===rl)return e.UNSIGNED_SHORT_5_5_5_1;if(r===_h)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===Mh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===gh)return e.BYTE;if(r===vh)return e.SHORT;if(r===Xa)return e.UNSIGNED_SHORT;if(r===tl)return e.INT;if(r===Li)return e.UNSIGNED_INT;if(r===_i)return e.FLOAT;if(r===Ii)return e.HALF_FLOAT;if(r===Sh)return e.ALPHA;if(r===xh)return e.RGB;if(r===Mi)return e.RGBA;if(r===ji)return e.DEPTH_COMPONENT;if(r===yr)return e.DEPTH_STENCIL;if(r===al)return e.RED;if(r===nl)return e.RED_INTEGER;if(r===Tr)return e.RG;if(r===sl)return e.RG_INTEGER;if(r===ol)return e.RGBA_INTEGER;if(r===kn||r===zn||r===Hn||r===Wn)if(s===dt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===kn)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===zn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Hn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Wn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===kn)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===zn)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Hn)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Wn)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===vo||r===_o||r===Mo||r===So)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===vo)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===_o)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Mo)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===So)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===xo||r===yo||r===bo||r===Eo||r===To||r===Jn||r===wo)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===xo||r===yo)return s===dt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===bo)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===Eo)return n.COMPRESSED_R11_EAC;if(r===To)return n.COMPRESSED_SIGNED_R11_EAC;if(r===Jn)return n.COMPRESSED_RG11_EAC;if(r===wo)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Ao||r===Ro||r===Co||r===Po||r===Lo||r===Io||r===No||r===Uo||r===Do||r===Oo||r===Fo||r===Bo||r===Go||r===Vo)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===Ao)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ro)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Co)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Po)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Lo)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Io)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===No)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Uo)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Do)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Oo)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Fo)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Bo)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Go)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Vo)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ko||r===zo||r===Ho)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===ko)return s===dt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===zo)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ho)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Wo||r===Xo||r===Kn||r===jo)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===Wo)return n.COMPRESSED_RED_RGTC1_EXT;if(r===Xo)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Kn)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===jo)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ja?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var O_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F_=`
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

}`,B_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Dh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ni({vertexShader:O_,fragmentShader:F_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ti(new gl(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},G_=class extends Ar{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,c=null,l=null,h=null,d=null,u=null,p=null,g=typeof XRWebGLBinding<"u",S=new B_,m={},f=t.getContextAttributes(),x=null,R=null,v=[],T=[],C=new Oe,P=null,_=null,b=new ni;b.viewport=new At;let X=new ni;X.viewport=new At;let G=[b,X],H=new Bf,D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let te=v[W];return te===void 0&&(te=new Us,v[W]=te),te.getTargetRaySpace()},this.getControllerGrip=function(W){let te=v[W];return te===void 0&&(te=new Us,v[W]=te),te.getGripSpace()},this.getHand=function(W){let te=v[W];return te===void 0&&(te=new Us,v[W]=te),te.getHandSpace()};function Z(W){let te=T.indexOf(W.inputSource);if(te===-1)return;let re=v[te];re!==void 0&&(re.update(W.inputSource,W.frame,c||n),re.dispatchEvent({type:W.type,data:W.inputSource}))}function oe(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",oe),r.removeEventListener("inputsourceschange",O);for(let W=0;W<v.length;W++){let te=T[W];te!==null&&(T[W]=null,v[W].disconnect(te))}D=null,V=null,S.reset();for(let W in m)delete m[W];if(e.setRenderTarget(x),u=null,d=null,h=null,r=null,R=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(C.width,C.height,!1),_!==null){let W=_.camera;W.fov=_.fov,W.zoom=_.zoom,W.updateProjectionMatrix(),_=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){a=W,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){s=W,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||n},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",oe),r.addEventListener("inputsourceschange",O),f.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(C),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,re=null,de=null;f.depth&&(de=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=f.stencil?yr:ji,re=f.stencil?ja:Li);let _e={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:a};h=this.getBinding(),d=h.createProjectionLayer(_e),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),R=new Si(d.textureWidth,d.textureHeight,{format:Mi,type:si,depthTexture:new Ja(d.textureWidth,d.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let te={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,t,te),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),R=new Si(u.framebufferWidth,u.framebufferHeight,{format:Mi,type:si,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(o),c=null,n=await r.requestReferenceSpace(s),Se.setContext(r),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function O(W){for(let te=0;te<W.removed.length;te++){let re=W.removed[te],de=T.indexOf(re);de>=0&&(T[de]=null,v[de].disconnect(re))}for(let te=0;te<W.added.length;te++){let re=W.added[te],de=T.indexOf(re);if(de===-1){for(let me=0;me<v.length;me++)if(me>=T.length){T.push(re),de=me;break}else if(T[me]===null){T[me]=re,de=me;break}if(de===-1)break}let _e=v[de];_e&&_e.connect(re)}}let J=new Y,q=new Y;function K(W,te,re){J.setFromMatrixPosition(te.matrixWorld),q.setFromMatrixPosition(re.matrixWorld);let de=J.distanceTo(q),_e=te.projectionMatrix.elements,me=re.projectionMatrix.elements,je=_e[14]/(_e[10]-1),Ee=_e[14]/(_e[10]+1),fe=(_e[9]+1)/_e[5],Je=(_e[9]-1)/_e[5],nt=(_e[8]-1)/_e[0],xe=(me[8]+1)/me[0],Re=je*nt,Pe=je*xe,Ge=de/(-nt+xe),tt=Ge*-nt;if(te.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(tt),W.translateZ(Ge),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),_e[10]===-1)W.projectionMatrix.copy(te.projectionMatrix),W.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let N=je+Ge,ut=Ee+Ge,De=Re-tt,Ve=Pe+(de-tt),w=fe*Ee/ut*N,M=Je*Ee/ut*N;W.projectionMatrix.makePerspective(De,Ve,w,M,N,ut),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function Q(W,te){te===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(te.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let te=W.near,re=W.far;S.texture!==null&&(S.depthNear>0&&(te=S.depthNear),S.depthFar>0&&(re=S.depthFar)),H.near=X.near=b.near=te,H.far=X.far=b.far=re,(D!==H.near||V!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,V=H.far),H.layers.mask=W.layers.mask|6,b.layers.mask=H.layers.mask&-5,X.layers.mask=H.layers.mask&-3;let de=W.parent,_e=H.cameras;Q(H,de);for(let me=0;me<_e.length;me++)Q(_e[me],de);_e.length===2?K(H,b,X):H.projectionMatrix.copy(b.projectionMatrix),_===null&&W.isPerspectiveCamera&&(_={camera:W,fov:W.fov,zoom:W.zoom}),ye(W,H,de)};function ye(W,te,re){re===null?W.matrix.copy(te.matrixWorld):(W.matrix.copy(re.matrixWorld),W.matrix.invert(),W.matrix.multiply(te.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(te.projectionMatrix),W.projectionMatrixInverse.copy(te.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=qo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&u===null))return o},this.setFoveation=function(W){o=W,d!==null&&(d.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(H)},this.getCameraTexture=function(W){return m[W]};let ue=null;function Ne(W,te){if(l=te.getViewerPose(c||n),p=te,l!==null){let re=l.views;u!==null&&(e.setRenderTargetFramebuffer(R,u.framebuffer),e.setRenderTarget(R));let de=!1;re.length!==H.cameras.length&&(H.cameras.length=0,de=!0);for(let me=0;me<re.length;me++){let je=re[me],Ee=null;if(u!==null)Ee=u.getViewport(je);else{let Je=h.getViewSubImage(d,je);Ee=Je.viewport,me===0&&(e.setRenderTargetTextures(R,Je.colorTexture,Je.depthStencilTexture),e.setRenderTarget(R))}let fe=G[me];fe===void 0&&(fe=new ni,fe.layers.enable(me),fe.viewport=new At,G[me]=fe),fe.matrix.fromArray(je.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(je.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),me===0&&(H.matrix.copy(fe.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),de===!0&&H.cameras.push(fe)}let _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let me=h.getDepthInformation(re[0]);me&&me.isValid&&me.texture&&S.init(me,r.renderState)}if(_e&&_e.includes("camera-access")&&g){e.state.unbindTexture(),h=i.getBinding();for(let me=0;me<re.length;me++){let je=re[me].camera;if(je){let Ee=m[je];Ee||(Ee=new Dh,m[je]=Ee);let fe=h.getCameraImage(je);Ee.sourceTexture=fe}}}}for(let re=0;re<v.length;re++){let de=T[re],_e=v[re];de!==null&&_e!==void 0&&_e.update(de,te,c||n)}ue&&ue(W,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),p=null}let Se=new cu;Se.setAnimationLoop(Ne),this.setAnimationLoop=function(W){ue=W},this.dispose=function(){}}},V_=new St,gu=new Qe;gu.set(-1,0,0,0,1,0,0,0,1);function k_(e,t){function i(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function r(m,f){f.color.getRGB(m.fogColor.value,au(e)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function a(m,f,x,R,v){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?n(m,f):f.isMeshLambertMaterial?(n(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(n(m,f),d(m,f)):f.isMeshPhongMaterial?(n(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(n(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(n(m,f),g(m,f)):f.isMeshDepthMaterial?n(m,f):f.isMeshDistanceMaterial?(n(m,f),S(m,f)):f.isMeshNormalMaterial?n(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,x,R):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,i(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Kt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,i(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Kt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,i(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,i(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let x=t.get(f),R=x.envMap,v=x.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(v)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gu),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,i(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,x,R){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=R*.5,f.map&&(m.map.value=f.map,i(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Kt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function S(m,f){let x=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function z_(e,t,i,r){let a={},n={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,T){let C=T.program;r.uniformBlockBinding(v,C)}function l(v,T){let C=a[v.id];C===void 0&&(m(v),C=h(v),a[v.id]=C,v.addEventListener("dispose",x));let P=T.program;r.updateUBOMapping(v,P);let _=t.render.frame;n[v.id]!==_&&(u(v),n[v.id]=_)}function h(v){let T=d();v.__bindingPointIndex=T;let C=e.createBuffer(),P=v.__size,_=v.usage;return e.bindBuffer(e.UNIFORM_BUFFER,C),e.bufferData(e.UNIFORM_BUFFER,P,_),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,T,C),C}function d(){for(let v=0;v<o;v++)if(s.indexOf(v)===-1)return s.push(v),v;return Ke("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let T=a[v.id],C=v.uniforms,P=v.__cache;e.bindBuffer(e.UNIFORM_BUFFER,T);for(let _=0,b=C.length;_<b;_++){let X=C[_];if(Array.isArray(X))for(let G=0,H=X.length;G<H;G++)p(X[G],_,G,P);else p(X,_,0,P)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(v,T,C,P){if(S(v,T,C,P)===!0){let _=v.__offset,b=v.value;if(Array.isArray(b)){let X=0;for(let G=0;G<b.length;G++){let H=b[G],D=f(H);g(H,v.__data,X),typeof H!="number"&&typeof H!="boolean"&&!H.isMatrix3&&!ArrayBuffer.isView(H)&&(X+=D.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(b,v.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,_,v.__data)}}function g(v,T,C){typeof v=="number"||typeof v=="boolean"?T[0]=v:v.isMatrix3?(T[0]=v.elements[0],T[1]=v.elements[1],T[2]=v.elements[2],T[3]=0,T[4]=v.elements[3],T[5]=v.elements[4],T[6]=v.elements[5],T[7]=0,T[8]=v.elements[6],T[9]=v.elements[7],T[10]=v.elements[8],T[11]=0):ArrayBuffer.isView(v)?T.set(new v.constructor(v.buffer,v.byteOffset,T.length)):v.toArray(T,C)}function S(v,T,C,P){let _=v.value,b=T+"_"+C;if(P[b]===void 0)return typeof _=="number"||typeof _=="boolean"?P[b]=_:ArrayBuffer.isView(_)?P[b]=_.slice():P[b]=_.clone(),!0;{let X=P[b];if(typeof _=="number"||typeof _=="boolean"){if(X!==_)return P[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(X.equals(_)===!1)return X.copy(_),!0}}return!1}function m(v){let T=v.uniforms,C=0,P=16;for(let b=0,X=T.length;b<X;b++){let G=Array.isArray(T[b])?T[b]:[T[b]];for(let H=0,D=G.length;H<D;H++){let V=G[H],Z=Array.isArray(V.value)?V.value:[V.value];for(let oe=0,O=Z.length;oe<O;oe++){let J=Z[oe],q=f(J),K=C%P,Q=K%q.boundary,ye=K+Q;C+=Q,ye!==0&&P-ye<q.storage&&(C+=P-ye),V.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=C,C+=q.storage}}}let _=C%P;return _>0&&(C+=P-_),v.__size=C,v.__cache={},this}function f(v){let T={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(T.boundary=4,T.storage=4):v.isVector2?(T.boundary=8,T.storage=8):v.isVector3||v.isColor?(T.boundary=16,T.storage=12):v.isVector4?(T.boundary=16,T.storage=16):v.isMatrix3?(T.boundary=48,T.storage=48):v.isMatrix4?(T.boundary=64,T.storage=64):v.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(T.boundary=16,T.storage=v.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",v),T}function x(v){let T=v.target;T.removeEventListener("dispose",x);let C=s.indexOf(T.__bindingPointIndex);s.splice(C,1),e.deleteBuffer(a[T.id]),delete a[T.id],delete n[T.id]}function R(){for(let v in a)e.deleteBuffer(a[v]);s=[],a={},n={}}return{bind:c,update:l,dispose:R}}var H_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function W_(){return Ti===null&&(Ti=new Ih(H_,16,16,Tr,Ii),Ti.name="DFG_LUT",Ti.minFilter=Ht,Ti.magFilter=Ht,Ti.wrapS=Ri,Ti.wrapT=Ri,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var X_=class{constructor(e={}){let{canvas:t=Wd(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=si}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=n;let g=u,S=new Set([ol,sl,nl]),m=new Set([si,Li,Xa,ja,il,rl]),f=new Uint32Array(4),x=new Int32Array(4),R=new Y,v=null,T=null,C=[],P=[],_=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,X=!1,G=null,H=null,D=null,V=null;this._outputColorSpace=Jt;let Z=0,oe=0,O=null,J=-1,q=null,K=new At,Q=new At,ye=null,ue=new Ze(0),Ne=0,Se=t.width,W=t.height,te=1,re=null,de=null,_e=new At(0,0,Se,W),me=new At(0,0,Se,W),je=!1,Ee=new dl,fe=!1,Je=!1,nt=new St,xe=new Y,Re=new At,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function tt(){return O===null?te:1}let N=i;function ut(y,j){return t.getContext(y,j)}let De,Ve,w,M,I,$,ne,he,Me,z,ge,Te,Ae,pe,E,U,F,se,A,k,B,ce,ve;try{let y={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r186"),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",We,!1),N===null){let j="webgl2";if(N=ut(j,y),N===null)throw ut(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(y){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",We,!1),Ke("WebGLRenderer: "+y.message),y}function le(){De=new W0(N),De.init(),B=new D_(N,De),Ve=new U0(N,De,e,B),w=new N_(N,De),Ve.reversedDepthBuffer&&d&&w.buffers.depth.setReversed(!0),H=N.createFramebuffer(),D=N.createFramebuffer(),V=N.createFramebuffer(),M=new Y0(N),I=new M_,$=new U_(N,De,w,I,Ve,B,M),ne=new H0(b),he=new Jf(N),ce=new I0(N,he),Me=new X0(N,he,M,ce),z=new J0(N,Me,he,ce,M),se=new q0(N,Ve,$),E=new D0(I),ge=new __(b,ne,De,Ve,ce,E),Te=new k_(b,I),Ae=new x_,pe=new A_(De),F=new L0(b,ne,w,z,p,o),U=new I_(b,z,Ve),ve=new z_(N,M,Ve,w),A=new N0(N,De,M),k=new j0(N,De,M),M.programs=ge.programs,b.capabilities=Ve,b.extensions=De,b.properties=I,b.renderLists=Ae,b.shadowMap=U,b.state=w,b.info=M}g!==si&&(_=new Z0(g,t.width,t.height,s,r,a));let be=new G_(b,N);this.xr=be,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let y=De.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=De.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(y){y!==void 0&&(te=y,this.setSize(Se,W,!1))},this.getSize=function(y){return y.set(Se,W)},this.setSize=function(y,j,ae=!0){if(be.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=y,W=j,t.width=Math.floor(y*te),t.height=Math.floor(j*te),ae===!0&&(t.style.width=y+"px",t.style.height=j+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,y,j)},this.getDrawingBufferSize=function(y){return y.set(Se*te,W*te).floor()},this.setDrawingBufferSize=function(y,j,ae){Se=y,W=j,te=ae,t.width=Math.floor(y*ae),t.height=Math.floor(j*ae),this.setViewport(0,0,y,j)},this.setEffects=function(y){if(g===si){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let j=0;j<y.length;j++)if(y[j].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(K)},this.getViewport=function(y){return y.copy(_e)},this.setViewport=function(y,j,ae,ie){y.isVector4?_e.set(y.x,y.y,y.z,y.w):_e.set(y,j,ae,ie),w.viewport(K.copy(_e).multiplyScalar(te).round())},this.getScissor=function(y){return y.copy(me)},this.setScissor=function(y,j,ae,ie){y.isVector4?me.set(y.x,y.y,y.z,y.w):me.set(y,j,ae,ie),w.scissor(Q.copy(me).multiplyScalar(te).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(y){w.setScissorTest(je=y)},this.setOpaqueSort=function(y){re=y},this.setTransparentSort=function(y){de=y},this.getClearColor=function(y){return y.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(y=!0,j=!0,ae=!0){let ie=0;if(y){let ee=!1;if(O!==null){let we=O.texture.format;ee=S.has(we)}if(ee){let we=O.texture.type,Ie=m.has(we),Be=F.getClearColor(),ke=F.getClearAlpha(),qe=Be.r,it=Be.g,ct=Be.b;Ie?(f[0]=qe,f[1]=it,f[2]=ct,f[3]=ke,N.clearBufferuiv(N.COLOR,0,f)):(x[0]=qe,x[1]=it,x[2]=ct,x[3]=ke,N.clearBufferiv(N.COLOR,0,x))}else ie|=N.COLOR_BUFFER_BIT}j&&(ie|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ie|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&N.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),G=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",We,!1),F.dispose(),Ae.dispose(),pe.dispose(),I.dispose(),ne.dispose(),z.dispose(),ce.dispose(),ve.dispose(),ge.dispose(),be.dispose(),be.removeEventListener("sessionstart",Bl),be.removeEventListener("sessionend",Gl),mr.stop()};function Fe(y){y.preventDefault(),ic("WebGLRenderer: Context Lost."),X=!0}function lt(){ic("WebGLRenderer: Context Restored."),X=!1;let y=M.autoReset,j=U.enabled,ae=U.autoUpdate,ie=U.needsUpdate,ee=U.type;le(),M.autoReset=y,U.enabled=j,U.autoUpdate=ae,U.needsUpdate=ie,U.type=ee}function We(y){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ft(y){let j=y.target;j.removeEventListener("dispose",Ft),ii(j)}function ii(y){hn(y),I.remove(y)}function hn(y){let j=I.get(y).programs;j!==void 0&&(j.forEach(function(ae){ge.releaseProgram(ae)}),y.isShaderMaterial&&ge.releaseShaderCache(y))}this.renderBufferDirect=function(y,j,ae,ie,ee,we){j===null&&(j=Pe);let Ie=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Be=ad(y,j,ae,ie,ee);w.setMaterial(ie,Ie);let ke=ae.index,qe=1;if(ie.wireframe===!0){if(ke=Me.getWireframeAttribute(ae),ke===void 0)return;qe=2}let it=ae.drawRange,ct=ae.attributes.position,Xe=it.start*qe,pt=(it.start+it.count)*qe;we!==null&&(Xe=Math.max(Xe,we.start*qe),pt=Math.min(pt,(we.start+we.count)*qe)),ke!==null?(Xe=Math.max(Xe,0),pt=Math.min(pt,ke.count)):ct!=null&&(Xe=Math.max(Xe,0),pt=Math.min(pt,ct.count));let Pt=pt-Xe;if(Pt<0||Pt===1/0)return;ce.setup(ee,ie,Be,ae,ke);let _t,Mt=A;if(ke!==null&&(_t=he.get(ke),Mt=k,Mt.setIndex(_t)),ee.isMesh)ie.wireframe===!0?(w.setLineWidth(ie.wireframeLinewidth*tt()),Mt.setMode(N.LINES)):Mt.setMode(N.TRIANGLES);else if(ee.isLine){let Et=ie.linewidth;Et===void 0&&(Et=1),w.setLineWidth(Et*tt()),ee.isLineSegments?Mt.setMode(N.LINES):ee.isLineLoop?Mt.setMode(N.LINE_LOOP):Mt.setMode(N.LINE_STRIP)}else ee.isPoints?Mt.setMode(N.POINTS):ee.isSprite&&Mt.setMode(N.TRIANGLES);if(ee.isBatchedMesh)if(De.get("WEBGL_multi_draw"))Mt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Et=ee._multiDrawStarts,He=ee._multiDrawCounts,Yt=ee._multiDrawCount,gr=ke?he.get(ke).bytesPerElement:1,ui=I.get(ie).currentProgram.getUniforms();for(let bi=0;bi<Yt;bi++)ui.setValue(N,"_gl_DrawID",bi),Mt.render(Et[bi]/gr,He[bi])}else if(ee.isInstancedMesh)Mt.renderInstances(Xe,Pt,ee.count);else if(ae.isInstancedBufferGeometry){let Et=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,He=Math.min(ae.instanceCount,Et);Mt.renderInstances(Xe,Pt,He)}else Mt.render(Xe,Pt)};function Fl(y,j,ae,ie){G!==null&&y.isNodeMaterial&&G.setObject(ie,y),fe===!0&&E.setState(y,ae,!1),y.transparent===!0&&y.side===Ai&&y.forceSinglePass===!1?(y.side=Kt,y.needsUpdate=!0,dn(y,j,ie),y.side=lr,y.needsUpdate=!0,dn(y,j,ie),y.side=Ai):dn(y,j,ie)}this.compile=function(y,j,ae=null){ae===null&&(ae=y),G!==null&&G.renderStart(y,j,ae),T=pe.get(ae),T.init(j),P.push(T),ae.traverseVisible(function(ee){ee.isLight&&ee.layers.test(j.layers)&&(T.pushLight(ee),ee.castShadow&&T.pushShadow(ee))}),y!==ae&&y.traverseVisible(function(ee){ee.isLight&&ee.layers.test(j.layers)&&(T.pushLight(ee),ee.castShadow&&T.pushShadow(ee))}),T.setupLights(),G!==null&&G.updateLights(T.state.lightsArray),Je=this.localClippingEnabled,fe=E.init(this.clippingPlanes,Je),fe===!0&&E.setGlobalState(this.clippingPlanes,j),G!==null&&U.render(T.state.shadowsArray,ae,j);let ie=new Set;return y.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let we=ee.material;if(we)if(Array.isArray(we))for(let Ie=0;Ie<we.length;Ie++){let Be=we[Ie];Fl(Be,ae,j,ee),ie.add(Be)}else Fl(we,ae,j,ee),ie.add(we)}),T=P.pop(),G!==null&&G.renderEnd(),ie},this.compileAsync=function(y,j,ae=null){let ie=this.compile(y,j,ae);return new Promise(ee=>{function we(){if(ie.forEach(function(Ie){let Be=I.get(Ie).currentProgram;(Be===void 0||Be.isReady())&&ie.delete(Ie)}),ie.size===0){ee(y);return}setTimeout(we,10)}De.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let xs=null;function id(y){xs&&xs(y)}function Bl(){mr.stop()}function Gl(){mr.start()}let mr=new cu;mr.setAnimationLoop(id),typeof self<"u"&&mr.setContext(self),this.setAnimationLoop=function(y){xs=y,be.setAnimationLoop(y),y===null?mr.stop():mr.start()},be.addEventListener("sessionstart",Bl),be.addEventListener("sessionend",Gl),this.render=function(y,j){if(j!==void 0&&j.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;G!==null&&G.renderStart(y,j);let ae=be.enabled===!0&&be.isPresenting===!0,ie=_!==null&&(O===null||ae)&&_.begin(b,O);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(j),j=be.getCamera()),y.isScene===!0&&y.onBeforeRender(b,y,j,O),T=pe.get(y,P.length),T.init(j),T.state.textureUnits=$.getTextureUnits(),P.push(T),nt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Ee.setFromProjectionMatrix(nt,Ci,j.reversedDepth),Je=this.localClippingEnabled,fe=E.init(this.clippingPlanes,Je),v=Ae.get(y,C.length),v.init(),C.push(v),be.enabled===!0&&be.isPresenting===!0){let we=b.xr.getDepthSensingMesh();we!==null&&ys(we,j,-1/0,b.sortObjects)}ys(y,j,0,b.sortObjects),v.finish(),G!==null&&G.updateLights(T.state.lightsArray),b.sortObjects===!0&&v.sort(re,de),Ge=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Ge&&F.addToRenderList(v,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),fe===!0&&E.beginShadows();let ee=T.state.shadowsArray;if(U.render(ee,y,j),fe===!0&&E.endShadows(),(ie&&_.hasRenderPass())===!1){let we=v.opaque,Ie=v.transmissive;if(T.setupLights(),j.isArrayCamera){let Be=j.cameras;if(Ie.length>0)for(let ke=0,qe=Be.length;ke<qe;ke++){let it=Be[ke];kl(we,Ie,y,it)}Ge&&F.render(y);for(let ke=0,qe=Be.length;ke<qe;ke++){let it=Be[ke];Vl(v,y,it,it.viewport)}}else Ie.length>0&&kl(we,Ie,y,j),Ge&&F.render(y),Vl(v,y,j)}O!==null&&oe===0&&($.updateMultisampleRenderTarget(O),$.updateRenderTargetMipmap(O)),ie&&_.end(b),y.isScene===!0&&y.onAfterRender(b,y,j),ce.resetDefaultState(),J=-1,q=null,P.pop(),P.length>0?(T=P[P.length-1],$.setTextureUnits(T.state.textureUnits),fe===!0&&E.setGlobalState(b.clippingPlanes,T.state.camera)):T=null,C.pop(),C.length>0?v=C[C.length-1]:v=null,G!==null&&G.renderEnd()};function ys(y,j,ae,ie){if(y.visible===!1)return;if(y.layers.test(j.layers)){if(y.isGroup)ae=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(j);else if(y.isLightProbeGrid)T.pushLightProbeGrid(y);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||y.intersectsFrustum(Ee)){ie&&Re.setFromMatrixPosition(y.matrixWorld).applyMatrix4(nt);let we=z.update(y),Ie=y.material;Ie.visible&&v.push(y,we,Ie,ae,Re.z,null,j)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||y.intersectsFrustum(Ee))){let we=z.update(y),Ie=y.material;if(ie&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Re.copy(y.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Re.copy(we.boundingSphere.center)),Re.applyMatrix4(y.matrixWorld).applyMatrix4(nt)),Array.isArray(Ie)){let Be=we.groups;for(let ke=0,qe=Be.length;ke<qe;ke++){let it=Be[ke],ct=Ie[it.materialIndex];ct&&ct.visible&&v.push(y,we,ct,ae,Re.z,it,j)}}else Ie.visible&&v.push(y,we,Ie,ae,Re.z,null,j)}}let ee=y.children;for(let we=0,Ie=ee.length;we<Ie;we++)ys(ee[we],j,ae,ie)}function Vl(y,j,ae,ie){let{opaque:ee,transmissive:we,transparent:Ie}=y;T.setupLightsView(ae),fe===!0&&E.setGlobalState(b.clippingPlanes,ae),ie&&w.viewport(K.copy(ie)),ee.length>0&&un(ee,j,ae),we.length>0&&un(we,j,ae),Ie.length>0&&un(Ie,j,ae),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function kl(y,j,ae,ie){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ie.id]===void 0){let ct=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ie.id]=new Si(1,1,{generateMipmaps:!0,type:ct?Ii:si,minFilter:or,samples:Math.max(4,Ve.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let ee=T.state.transmissionRenderTarget[ie.id],we=ie.viewport||K;ee.setSize(we.z*b.transmissionResolutionScale,we.w*b.transmissionResolutionScale);let Ie=b.getRenderTarget(),Be=b.getActiveCubeFace(),ke=b.getActiveMipmapLevel();b.setRenderTarget(ee),b.getClearColor(ue),Ne=b.getClearAlpha(),Ne<1&&b.setClearColor(16777215,.5),b.clear(),Ge&&F.render(ae);let qe=b.toneMapping;b.toneMapping=Pi;let it=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),T.setupLightsView(ie),fe===!0&&E.setGlobalState(b.clippingPlanes,ie),un(y,ae,ie),$.updateMultisampleRenderTarget(ee),$.updateRenderTargetMipmap(ee),De.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Xe=0,pt=j.length;Xe<pt;Xe++){let Pt=j[Xe],{object:_t,geometry:Mt,material:Et,group:He}=Pt;if(Et.side===Ai&&_t.layers.test(ie.layers)){let Yt=Et.side;Et.side=Kt,Et.needsUpdate=!0,zl(_t,ae,ie,Mt,Et,He),Et.side=Yt,Et.needsUpdate=!0,ct=!0}}ct===!0&&($.updateMultisampleRenderTarget(ee),$.updateRenderTargetMipmap(ee))}b.setRenderTarget(Ie,Be,ke),b.setClearColor(ue,Ne),it!==void 0&&(ie.viewport=it),b.toneMapping=qe}function un(y,j,ae){let ie=j.isScene===!0?j.overrideMaterial:null;for(let ee=0,we=y.length;ee<we;ee++){let Ie=y[ee],{object:Be,geometry:ke,group:qe}=Ie,it=Ie.material;it.allowOverride===!0&&ie!==null&&(it=ie),Be.layers.test(ae.layers)&&zl(Be,j,ae,ke,it,qe)}}function zl(y,j,ae,ie,ee,we){G!==null&&ee.isNodeMaterial&&G.setObject(y,ee),y.onBeforeRender(b,j,ae,ie,ee,we),y.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),ee.onBeforeRender(b,j,ae,ie,y,we),ee.transparent===!0&&ee.side===Ai&&ee.forceSinglePass===!1?(ee.side=Kt,ee.needsUpdate=!0,b.renderBufferDirect(ae,j,ie,ee,y,we),ee.side=lr,ee.needsUpdate=!0,b.renderBufferDirect(ae,j,ie,ee,y,we),ee.side=Ai):b.renderBufferDirect(ae,j,ie,ee,y,we),y.onAfterRender(b,j,ae,ie,ee,we)}function dn(y,j,ae){j.isScene!==!0&&(j=Pe);let ie=I.get(y),ee=T.state.lights,we=T.state.shadowsArray,Ie=ee.state.version,Be=ge.getParameters(y,ee.state,we,j,ae,T.state.lightProbeGridArray),ke=ge.getProgramCacheKey(Be),qe=ie.programs;ie.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?j.environment:null,ie.fog=j.fog;let it=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;ie.envMap=ne.get(y.envMap||ie.environment,it),ie.envMapRotation=ie.environment!==null&&y.envMap===null?j.environmentRotation:y.envMapRotation,qe===void 0&&(y.addEventListener("dispose",Ft),qe=new Map,ie.programs=qe);let ct=qe.get(ke);if(ct!==void 0){if(ie.currentProgram===ct&&ie.lightsStateVersion===Ie)return Wl(y,Be),ct}else Be.uniforms=ge.getUniforms(y),G!==null&&y.isNodeMaterial&&G.build(y,ae,Be),y.onBeforeCompile(Be,b),ct=ge.acquireProgram(Be,ke),qe.set(ke,ct),ie.uniforms=Be.uniforms;let Xe=ie.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Xe.clippingPlanes=E.uniform),Wl(y,Be),ie.needsLights=sd(y),ie.lightsStateVersion=Ie,ie.needsLights&&(Xe.ambientLightColor.value=ee.state.ambient,Xe.lightProbe.value=ee.state.probe,Xe.sunLights.value=ee.state.sun,Xe.sunLightShadows.value=ee.state.sunShadow,Xe.directionalLights.value=ee.state.directional,Xe.directionalLightShadows.value=ee.state.directionalShadow,Xe.spotLights.value=ee.state.spot,Xe.spotLightShadows.value=ee.state.spotShadow,Xe.rectAreaLights.value=ee.state.rectArea,Xe.ltc_1.value=ee.state.rectAreaLTC1,Xe.ltc_2.value=ee.state.rectAreaLTC2,Xe.pointLights.value=ee.state.point,Xe.pointLightShadows.value=ee.state.pointShadow,Xe.hemisphereLights.value=ee.state.hemi,Xe.sunShadowMatrix.value=ee.state.sunShadowMatrix,Xe.sunShadowCascade.value=ee.state.sunShadowCascade,Xe.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Xe.spotLightMatrix.value=ee.state.spotLightMatrix,Xe.spotLightMap.value=ee.state.spotLightMap,Xe.pointShadowMatrix.value=ee.state.pointShadowMatrix),ie.lightProbeGrid=T.state.lightProbeGridArray.length>0,ie.currentProgram=ct,ie.uniformsList=null,ct}function Hl(y){if(y.uniformsList===null){let j=y.currentProgram.getUniforms();y.uniformsList=Yn.seqWithValue(j.seq,y.uniforms)}return y.uniformsList}function Wl(y,j){let ae=I.get(y);ae.outputColorSpace=j.outputColorSpace,ae.batching=j.batching,ae.batchingColor=j.batchingColor,ae.instancing=j.instancing,ae.instancingColor=j.instancingColor,ae.instancingMorph=j.instancingMorph,ae.skinning=j.skinning,ae.morphTargets=j.morphTargets,ae.morphNormals=j.morphNormals,ae.morphColors=j.morphColors,ae.morphTargetsCount=j.morphTargetsCount,ae.numClippingPlanes=j.numClippingPlanes,ae.numIntersection=j.numClipIntersection,ae.vertexAlphas=j.vertexAlphas,ae.vertexTangents=j.vertexTangents,ae.toneMapping=j.toneMapping}function rd(y,j){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;R.setFromMatrixPosition(j.matrixWorld);for(let ae=0,ie=y.length;ae<ie;ae++){let ee=y[ae];if(ee.texture!==null&&ee.boundingBox.containsPoint(R))return ee}return null}function ad(y,j,ae,ie,ee){j.isScene!==!0&&(j=Pe),$.resetTextureUnits();let we=j.fog,Ie=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?j.environment:null,Be=O===null?b.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:st.workingColorSpace,ke=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,qe=ne.get(ie.envMap||Ie,ke),it=ie.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ct=!!ae.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Xe=!!ae.morphAttributes.position,pt=!!ae.morphAttributes.normal,Pt=!!ae.morphAttributes.color,_t=Pi;ie.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(_t=b.toneMapping);let Mt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Et=Mt!==void 0?Mt.length:0,He=I.get(ie),Yt=T.state.lights;if(fe===!0&&(Je===!0||y!==q)){let mt=y===q&&ie.id===J;E.setState(ie,y,mt)}let gr=!1;ie.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Yt.state.version||He.outputColorSpace!==Be||ee.isBatchedMesh&&He.batching===!1||!ee.isBatchedMesh&&He.batching===!0||ee.isBatchedMesh&&He.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&He.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&He.instancing===!1||!ee.isInstancedMesh&&He.instancing===!0||ee.isSkinnedMesh&&He.skinning===!1||!ee.isSkinnedMesh&&He.skinning===!0||ee.isInstancedMesh&&He.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&He.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&He.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&He.instancingMorph===!1&&ee.morphTexture!==null||He.envMap!==qe||ie.fog===!0&&He.fog!==we||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==E.numPlanes||He.numIntersection!==E.numIntersection)||He.vertexAlphas!==it||He.vertexTangents!==ct||He.morphTargets!==Xe||He.morphNormals!==pt||He.morphColors!==Pt||He.toneMapping!==_t||He.morphTargetsCount!==Et||!!He.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(gr=!0):(gr=!0,He.__version=ie.version);let ui=He.currentProgram;gr===!0&&(ui=dn(ie,j,ee),G&&ie.isNodeMaterial&&G.onUpdateProgram(ie,ui,He));let bi=!1,$i=!1,Or=!1,ft=ui.getUniforms(),wt=He.uniforms;if(w.useProgram(ui.program)&&(bi=!0,$i=!0,Or=!0),ie.id!==J&&(J=ie.id,$i=!0),He.needsLights){let mt=rd(T.state.lightProbeGridArray,ee);He.lightProbeGrid!==mt&&(He.lightProbeGrid=mt,$i=!0)}if(bi||q!==y){w.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ft.setValue(N,"projectionMatrix",y.projectionMatrix),ft.setValue(N,"viewMatrix",y.matrixWorldInverse);let mt=ft.map.cameraPosition;mt!==void 0&&mt.setValue(N,xe.setFromMatrixPosition(y.matrixWorld)),Ve.logarithmicDepthBuffer&&ft.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&ft.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),q!==y&&(q=y,$i=!0,Or=!0)}if(He.needsLights&&(Yt.state.sunShadowMap.length>0&&ft.setValue(N,"sunShadowMap",Yt.state.sunShadowMap,$),Yt.state.directionalShadowMap.length>0&&ft.setValue(N,"directionalShadowMap",Yt.state.directionalShadowMap,$),Yt.state.spotShadowMap.length>0&&ft.setValue(N,"spotShadowMap",Yt.state.spotShadowMap,$),Yt.state.pointShadowMap.length>0&&ft.setValue(N,"pointShadowMap",Yt.state.pointShadowMap,$)),ee.isSkinnedMesh){ft.setOptional(N,ee,"bindMatrix"),ft.setOptional(N,ee,"bindMatrixInverse");let mt=ee.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),ft.setValue(N,"boneTexture",mt.boneTexture,$))}ee.isBatchedMesh&&(ft.setOptional(N,ee,"batchingTexture"),ft.setValue(N,"batchingTexture",ee._matricesTexture,$),ft.setOptional(N,ee,"batchingIdTexture"),ft.setValue(N,"batchingIdTexture",ee._indirectTexture,$),ft.setOptional(N,ee,"batchingColorTexture"),ee._colorsTexture!==null&&ft.setValue(N,"batchingColorTexture",ee._colorsTexture,$));let Qi=ae.morphAttributes;if((Qi.position!==void 0||Qi.normal!==void 0||Qi.color!==void 0)&&se.update(ee,ae,ui),($i||He.receiveShadow!==ee.receiveShadow)&&(He.receiveShadow=ee.receiveShadow,ft.setValue(N,"receiveShadow",ee.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&j.environment!==null&&(wt.envMapIntensity.value=j.environmentIntensity),wt.dfgLUT!==void 0&&(wt.dfgLUT.value=W_()),$i){if(ft.setValue(N,"toneMappingExposure",b.toneMappingExposure),He.needsLights&&nd(wt,Or),we&&ie.fog===!0&&Te.refreshFogUniforms(wt,we),Te.refreshMaterialUniforms(wt,ie,te,W,T.state.transmissionRenderTarget[y.id]),He.needsLights&&He.lightProbeGrid){let mt=He.lightProbeGrid;wt.probesSH.value=mt.texture,wt.probesMin.value.copy(mt.boundingBox.min),wt.probesMax.value.copy(mt.boundingBox.max),wt.probesResolution.value.copy(mt.resolution)}Yn.upload(N,Hl(He),wt,$)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Yn.upload(N,Hl(He),wt,$),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&ft.setValue(N,"center",ee.center),ft.setValue(N,"modelViewMatrix",ee.modelViewMatrix),ft.setValue(N,"normalMatrix",ee.normalMatrix),ft.setValue(N,"modelMatrix",ee.matrixWorld),ie.uniformsGroups!==void 0){let mt=ie.uniformsGroups;for(let Ea=0,Fr=mt.length;Ea<Fr;Ea++){let jl=mt[Ea];ve.update(jl,ui),ve.bind(jl,ui)}}return ui}function nd(y,j){y.ambientLightColor.needsUpdate=j,y.lightProbe.needsUpdate=j,y.sunLights.needsUpdate=j,y.sunLightShadows.needsUpdate=j,y.directionalLights.needsUpdate=j,y.directionalLightShadows.needsUpdate=j,y.pointLights.needsUpdate=j,y.pointLightShadows.needsUpdate=j,y.spotLights.needsUpdate=j,y.spotLightShadows.needsUpdate=j,y.rectAreaLights.needsUpdate=j,y.hemisphereLights.needsUpdate=j}function sd(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(y,j,ae){let ie=I.get(y);ie.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),I.get(y.texture).__webglTexture=j,I.get(y.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ae,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,j){let ae=I.get(y);ae.__webglFramebuffer=j,ae.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(y,j=0,ae=0){O=y,Z=j,oe=ae;let ie=null,ee=!1,we=!1;if(y){let Ie=I.get(y);if(Ie.__useDefaultFramebuffer!==void 0){w.bindFramebuffer(N.FRAMEBUFFER,Ie.__webglFramebuffer),K.copy(y.viewport),Q.copy(y.scissor),ye=y.scissorTest,w.viewport(K),w.scissor(Q),w.setScissorTest(ye),J=-1;return}else if(Ie.__webglFramebuffer===void 0)$.setupRenderTarget(y);else if(Ie.__hasExternalTextures)$.rebindTextures(y,I.get(y.texture).__webglTexture,I.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let qe=y.depthTexture;if(Ie.__boundDepthTexture!==qe){if(qe!==null&&I.has(qe)&&(y.width!==qe.image.width||y.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(y)}}let Be=y.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(we=!0);let ke=I.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(ke[j])?ie=ke[j][ae]:ie=ke[j],ee=!0):y.samples>0&&$.useMultisampledRTT(y)===!1?ie=I.get(y).__webglMultisampledFramebuffer:Array.isArray(ke)?ie=ke[ae]:ie=ke,K.copy(y.viewport),Q.copy(y.scissor),ye=y.scissorTest}else K.copy(_e).multiplyScalar(te).floor(),Q.copy(me).multiplyScalar(te).floor(),ye=je;if(ae!==0&&(ie=H),w.bindFramebuffer(N.FRAMEBUFFER,ie)&&w.drawBuffers(y,ie),w.viewport(K),w.scissor(Q),w.setScissorTest(ye),ee){let Ie=I.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie.__webglTexture,ae)}else if(we){let Ie=j;for(let Be=0;Be<y.textures.length;Be++){let ke=I.get(y.textures[Be]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Be,ke.__webglTexture,ae,Ie)}}else if(y!==null&&ae!==0){let Ie=I.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ie.__webglTexture,ae)}J=-1};function Xl(y){let j=I.get(y);return(j.__readFormat!==y.format||j.__readType!==y.type)&&(j.__readFormat=y.format,j.__readType=y.type,j.__formatReadable=Ve.textureFormatReadable(y.format),j.__typeReadable=Ve.textureTypeReadable(y.type)),j}this.readRenderTargetPixels=function(y,j,ae,ie,ee,we,Ie,Be=0){if(!(y&&y.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=I.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ie!==void 0&&(ke=ke[Ie]),ke){w.bindFramebuffer(N.FRAMEBUFFER,ke);try{let qe=y.textures[Be],it=qe.format,ct=qe.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Be);let Xe=Xl(qe);if(Xe.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=y.width-ie&&ae>=0&&ae<=y.height-ee&&N.readPixels(j,ae,ie,ee,B.convert(it),B.convert(ct),we)}finally{let qe=O!==null?I.get(O).__webglFramebuffer:null;w.bindFramebuffer(N.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(y,j,ae,ie,ee,we,Ie,Be=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=I.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ie!==void 0&&(ke=ke[Ie]),ke)if(j>=0&&j<=y.width-ie&&ae>=0&&ae<=y.height-ee){w.bindFramebuffer(N.FRAMEBUFFER,ke);let qe=y.textures[Be],it=qe.format,ct=qe.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Be);let Xe=Xl(qe);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,pt),N.bufferData(N.PIXEL_PACK_BUFFER,we.byteLength,N.STREAM_READ),N.readPixels(j,ae,ie,ee,B.convert(it),B.convert(ct),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Pt=O!==null?I.get(O).__webglFramebuffer:null;w.bindFramebuffer(N.FRAMEBUFFER,Pt);let _t=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Xd(N,_t,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,pt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,we),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(pt),N.deleteSync(_t),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,j=null,ae=0){let ie=Math.pow(2,-ae),ee=Math.floor(y.image.width*ie),we=Math.floor(y.image.height*ie),Ie=j!==null?j.x:0,Be=j!==null?j.y:0;$.setTexture2D(y,0),N.copyTexSubImage2D(N.TEXTURE_2D,ae,0,0,Ie,Be,ee,we),w.unbindTexture()},this.copyTextureToTexture=function(y,j,ae=null,ie=null,ee=0,we=0){let Ie,Be,ke,qe,it,ct,Xe,pt,Pt,_t=y.isCompressedTexture?y.mipmaps[we]:y.image;if(ae!==null)Ie=ae.max.x-ae.min.x,Be=ae.max.y-ae.min.y,ke=ae.isBox3?ae.max.z-ae.min.z:1,qe=ae.min.x,it=ae.min.y,ct=ae.isBox3?ae.min.z:0;else{let wt=Math.pow(2,-ee);Ie=Math.floor(_t.width*wt),Be=Math.floor(_t.height*wt),y.isDataArrayTexture?ke=_t.depth:y.isData3DTexture?ke=Math.floor(_t.depth*wt):ke=1,qe=0,it=0,ct=0}ie!==null?(Xe=ie.x,pt=ie.y,Pt=ie.z):(Xe=0,pt=0,Pt=0);let Mt=B.convert(j.format),Et=B.convert(j.type),He;j.isData3DTexture?($.setTexture3D(j,0),He=N.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?($.setTexture2DArray(j,0),He=N.TEXTURE_2D_ARRAY):($.setTexture2D(j,0),He=N.TEXTURE_2D),w.activeTexture(N.TEXTURE0),w.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,j.flipY),w.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),w.pixelStorei(N.UNPACK_ALIGNMENT,j.unpackAlignment);let Yt=w.getParameter(N.UNPACK_ROW_LENGTH),gr=w.getParameter(N.UNPACK_IMAGE_HEIGHT),ui=w.getParameter(N.UNPACK_SKIP_PIXELS),bi=w.getParameter(N.UNPACK_SKIP_ROWS),$i=w.getParameter(N.UNPACK_SKIP_IMAGES);w.pixelStorei(N.UNPACK_ROW_LENGTH,_t.width),w.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_t.height),w.pixelStorei(N.UNPACK_SKIP_PIXELS,qe),w.pixelStorei(N.UNPACK_SKIP_ROWS,it),w.pixelStorei(N.UNPACK_SKIP_IMAGES,ct);let Or=y.isDataArrayTexture||y.isData3DTexture,ft=j.isDataArrayTexture||j.isData3DTexture;if(y.isDepthTexture){let wt=I.get(y),Qi=I.get(j),mt=I.get(wt.__renderTarget),Ea=I.get(Qi.__renderTarget);w.bindFramebuffer(N.READ_FRAMEBUFFER,mt.__webglFramebuffer),w.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ea.__webglFramebuffer);for(let Fr=0;Fr<ke;Fr++)Or&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,I.get(y).__webglTexture,ee,ct+Fr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,I.get(j).__webglTexture,we,Pt+Fr)),N.blitFramebuffer(qe,it,Ie,Be,Xe,pt,Ie,Be,N.DEPTH_BUFFER_BIT,N.NEAREST);w.bindFramebuffer(N.READ_FRAMEBUFFER,null),w.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(ee!==0||y.isRenderTargetTexture||I.has(y)){let wt=I.get(y),Qi=I.get(j);w.bindFramebuffer(N.READ_FRAMEBUFFER,D),w.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let mt=0;mt<ke;mt++)Or?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wt.__webglTexture,ee,ct+mt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,wt.__webglTexture,ee),ft?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Qi.__webglTexture,we,Pt+mt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Qi.__webglTexture,we),ee!==0?N.blitFramebuffer(qe,it,Ie,Be,Xe,pt,Ie,Be,N.COLOR_BUFFER_BIT,N.NEAREST):ft?N.copyTexSubImage3D(He,we,Xe,pt,Pt+mt,qe,it,Ie,Be):N.copyTexSubImage2D(He,we,Xe,pt,qe,it,Ie,Be);w.bindFramebuffer(N.READ_FRAMEBUFFER,null),w.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ft?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(He,we,Xe,pt,Pt,Ie,Be,ke,Mt,Et,_t.data):j.isCompressedArrayTexture?N.compressedTexSubImage3D(He,we,Xe,pt,Pt,Ie,Be,ke,Mt,_t.data):N.texSubImage3D(He,we,Xe,pt,Pt,Ie,Be,ke,Mt,Et,_t):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,we,Xe,pt,Ie,Be,Mt,Et,_t.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,we,Xe,pt,_t.width,_t.height,Mt,_t.data):N.texSubImage2D(N.TEXTURE_2D,we,Xe,pt,Ie,Be,Mt,Et,_t);w.pixelStorei(N.UNPACK_ROW_LENGTH,Yt),w.pixelStorei(N.UNPACK_IMAGE_HEIGHT,gr),w.pixelStorei(N.UNPACK_SKIP_PIXELS,ui),w.pixelStorei(N.UNPACK_SKIP_ROWS,bi),w.pixelStorei(N.UNPACK_SKIP_IMAGES,$i),we===0&&j.generateMipmaps&&N.generateMipmap(He),w.unbindTexture()},this.initRenderTarget=function(y){I.get(y).__webglFramebuffer===void 0&&$.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?$.setTextureCube(y,0):y.isData3DTexture?$.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?$.setTexture2DArray(y,0):$.setTexture2D(y,0),w.unbindTexture()},this.resetState=function(){Z=0,oe=0,O=null,w.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Wt=.16,oi=e=>()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},gt=(e,t)=>{let i=document.createElement("canvas");return i.width=e,i.height=t,[i,i.getContext("2d")]},vt=(e,t,i)=>{let r=new pl(e);return i||(r.colorSpace=Jt),r.anisotropy=8,t&&(r.wrapS=r.wrapT=ua),r},Ce=e=>new Ze(e),yt=(e,t)=>e.clone().multiplyScalar(t),ur=e=>{let t;return()=>t||(t=e())},Cr=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[]}quad(t,i,r,a,n,s,o,c){let l=c||s;for(let[h,d]of[[t,0],[i,1],[r,2],[t,0],[r,2],[a,3]]){let u=d<2?l:s;this.p.push(...h),this.n.push(...n),this.u.push(...o?o[d]:[0,0]),this.c.push(u.r,u.g,u.b)}}box(t,i,r,a,n,s,o,c={}){let l=t+a,h=i+n,d=r+s,u=m=>{let f=c.ou||0,x=c.ov||0,R=Math.max(1,Math.round(m/.15))/8,v=n/Wt/8;return c.uv?[[f,x],[f+R,x],[f+R,x+v],[f,x+v]]:null},p=c.dark||o,g=c.low&&yt(o,c.low),S=c.low&&yt(p,c.low);this.quad([t,i,d],[l,i,d],[l,h,d],[t,h,d],[0,0,1],o,u(a),g),this.quad([l,i,r],[t,i,r],[t,h,r],[l,h,r],[0,0,-1],o,u(a),g),this.quad([l,i,d],[l,i,r],[l,h,r],[l,h,d],[1,0,0],p,u(s),S),this.quad([t,i,r],[t,i,d],[t,h,d],[t,h,r],[-1,0,0],p,u(s),S),c.noTop||this.quad([t,h,d],[l,h,d],[l,h,r],[t,h,r],[0,1,0],o,c.top)}wall(t,i,r,a,n,s,o,c,l){let h=n+s,d={s:[[i,n,a],[r,n,a],[r,h,a],[i,h,a],[0,0,1]],n:[[r,n,a],[i,n,a],[i,h,a],[r,h,a],[0,0,-1]],e:[[a,n,r],[a,n,i],[a,h,i],[a,h,r],[1,0,0]],w:[[a,n,i],[a,n,r],[a,h,r],[a,h,i],[-1,0,0]]}[t];this.quad(d[0],d[1],d[2],d[3],d[4],o,c,l)}geo(){let t=new Dt,i=ot;return t.setAttribute("position",new i(this.p,3)),t.setAttribute("normal",new i(this.n,3)),t.setAttribute("uv",new i(this.u,2)),t.setAttribute("color",new i(this.c,3)),t}mesh(t){let i=new ti(this.geo(),t);return i.castShadow=i.receiveShadow=!0,i}};var j_=(e,t,i,r,a,n)=>{let s=n();if(s<.3)e.fillStyle="rgba(244,236,220,.85)",e.fillRect(t,i,r*(.2+n()*.35),a);else if(s<.45){e.fillStyle="rgba(240,240,236,.8)";for(let o=0,c=a*(.25+n()*.6)/5|0;o<c;o++)e.fillRect(t,i+o*5,r,3)}else s<.55&&(e.fillStyle="rgba(235,205,170,.7)",e.fillRect(t+r*.7,i,r*.3,a))},Pr=(e,t,i,r,a,n,s="#2c3a48",o="#7f97a8")=>{let c=e.createLinearGradient(t,i,t+r*.3,i+a);c.addColorStop(0,o),c.addColorStop(.55,s),c.addColorStop(1,"#1d2833"),e.fillStyle=c,e.fillRect(t,i,r,a),j_(e,t,i,r,a,n)},ls=(e,t,i,r,a,n,s)=>{e.strokeStyle=s,e.lineWidth=n,e.strokeRect(t+n/2,i+n/2,r-n,a-n)},Y_={house:{rough:.95,glass:[.24,.28,.5,.42],draw(e,t,i,r,a){e.fillStyle="rgba(0,0,0,.045)";for(let l=0;l<12;l++)e.fillRect(t,i+l*r/12,r,1.5);let[n,s,o,c]=[t+r*.24,i+r*.28,r*.5,r*.42];e.fillStyle="rgba(0,0,0,.2)",e.fillRect(n-3,s+c+3,o+8,4),Pr(e,n,s,o,c,a),ls(e,n,s,o,c,4,"#f7f5f0"),e.fillStyle="#f7f5f0",e.fillRect(n+o/2-2,s,4,c),e.fillStyle="#e9e4da",e.fillRect(n-4,s+c,o+8,4)}},machiya:{rough:.9,glass:[.08,.3,.84,.5],draw(e,t,i,r,a){e.fillStyle="#e9dcc4",e.fillRect(t,i,r,r),e.fillStyle="#6b4630",e.fillRect(t,i,r,r*.08),e.fillRect(t,i+r*.88,r,r*.12),e.fillRect(t-3,i,7,r),Pr(e,t+r*.08,i+r*.3,r*.84,r*.5,()=>.9,"#3a2c24","#8a7258"),e.fillStyle="#5a3a28";for(let n=0;n<15;n++)e.fillRect(t+r*.08+n*r*.06,i+r*.3,r*.026,r*.5);e.fillRect(t+r*.06,i+r*.27,r*.88,5),e.fillRect(t+r*.06,i+r*.79,r*.88,5)}},apt:{rough:.85,glass:[.12,.14,.76,.6],draw(e,t,i,r,a){Pr(e,t+r*.12,i+r*.14,r*.76,r*.6,a),ls(e,t+r*.12,i+r*.14,r*.76,r*.6,3.5,"#d9d8d2"),e.fillStyle="#d9d8d2",e.fillRect(t+r*.48,i+r*.14,4,r*.6),e.fillStyle="rgba(0,0,0,.16)",e.fillRect(t,i,r,r*.12),e.fillStyle="rgba(0,0,0,.1)",e.fillRect(t+r*.965,i,r*.035,r),a()<.35&&(e.fillStyle="#eeece6",e.fillRect(t+r*.06,i+r*.76,r*.22,r*.17),e.fillStyle="#9aa0a2",e.beginPath(),e.arc(t+r*.15,i+r*.845,r*.055,0,7),e.fill())}},office:{rough:.7,glass:[0,.24,1,.56],draw(e,t,i,r,a){Pr(e,t,i+r*.24,r,r*.56,a,"#2b4256","#8fb2c8"),e.fillStyle="rgba(255,255,255,.85)",e.fillRect(t,i+r*.24,4,r*.56),e.fillStyle="rgba(0,0,0,.35)",e.fillRect(t,i+r*.24,r,4),e.fillStyle="rgba(0,0,0,.07)",e.fillRect(t,i,2,r*.24),e.fillRect(t,i+r*.8,2,r*.2)}},glass:{rough:.3,glass:[.03,.04,.95,.94],draw(e,t,i,r,a){let n=a()*26|0,s=e.createLinearGradient(t,i,t,i+r);s.addColorStop(0,`rgb(${96+n},${140+n},${166+n})`),s.addColorStop(1,`rgb(${50+n},${88+n},${116+n})`),e.fillStyle=s,e.fillRect(t,i,r,r),a()<.22&&(e.fillStyle="rgba(235,235,225,.4)",e.fillRect(t,i,r,r*(.2+a()*.4))),e.fillStyle="rgba(230,238,244,.95)",e.fillRect(t,i,3,r),e.fillRect(t,i,r,4),e.fillStyle="rgba(30,50,70,.55)",e.fillRect(t,i+r*.82,r,r*.18)}},brick:{rough:.92,glass:[.28,.2,.44,.56],draw(e,t,i,r,a){for(let n=0;n<12;n++)for(let s=-1;s<5;s++)e.fillStyle=`rgba(${a()<.5?"0,0,0":"255,255,255"},${a()*.13})`,e.fillRect(t+(s+n%2/2)*r/4+1,i+n*r/12+1,r/4-2,r/12-2);e.fillStyle="rgba(255,255,255,.3)";for(let n=0;n<12;n++)e.fillRect(t,i+n*r/12,r,1.2);e.fillStyle="#f4efe6",e.fillRect(t+r*.23,i+r*.14,r*.54,r*.07),e.fillRect(t+r*.22,i+r*.76,r*.56,r*.06),Pr(e,t+r*.28,i+r*.2,r*.44,r*.56,a),ls(e,t+r*.28,i+r*.2,r*.44,r*.56,4,"#f4efe6"),e.fillStyle="#f4efe6",e.fillRect(t+r*.28,i+r*.46,r*.44,3)}},tile:{rough:.55,glass:[.2,.22,.6,.5],draw(e,t,i,r,a){for(let n=0;n<16;n++)for(let s=0;s<8;s++)a()<.5&&(e.fillStyle=`rgba(0,0,0,${a()*.1})`,e.fillRect(t+s*r/8,i+n*r/16,r/8-1,r/16-1));Pr(e,t+r*.2,i+r*.22,r*.6,r*.5,a),ls(e,t+r*.2,i+r*.22,r*.6,r*.5,4,"#4a4f55"),e.fillStyle="#4a4f55",e.fillRect(t+r*.5-2,i+r*.22,4,r*.5)}},concrete:{rough:.8,glass:[.06,.3,.88,.36],draw(e,t,i,r,a){e.fillStyle=`rgba(0,0,0,${.03+a()*.07})`,e.fillRect(t,i,r,r),e.fillStyle="rgba(0,0,0,.22)",e.fillRect(t,i,r,1.6),t/r%2<1&&e.fillRect(t,i,1.6,r);for(let[n,s]of[[.25,.15],[.75,.15],[.25,.85],[.75,.85]])e.beginPath(),e.arc(t+r*n,i+r*s,2.6,0,7),e.fill();Pr(e,t+r*.06,i+r*.3,r*.88,r*.36,a,"#26343f","#8aa3b0"),e.fillStyle="rgba(0,0,0,.4)",e.fillRect(t+r*.06,i+r*.3,r*.88,5)}}},Xt={},Lr=Xt;function vu(e,t){let i=e+(t?"N":"");if(Xt[i])return Xt[i];let r=Y_[e],a=80,n=40,[s,o]=gt(a*8,a*8),[c,l]=gt(n*8,n*8),h=oi(e.length*77+3),[d,u,p,g]=r.glass;o.fillStyle="#fff",o.fillRect(0,0,a*8,a*8),l.fillStyle=`rgb(0,${r.rough*255|0},0)`,l.fillRect(0,0,n*8,n*8);for(let f=0;f<8;f++)for(let x=0;x<8;x++)r.draw(o,x*a,f*a,a,h),l.fillStyle=`rgb(0,${20+h()*26|0},${e==="machiya"?0:165})`,l.fillRect((x+d)*n,(f+u)*n,p*n,g*n);let S=vt(c,!0,!0),m=new L.MeshStandardMaterial({map:vt(s,!0),roughnessMap:S,metalnessMap:S,metalness:1,roughness:1,vertexColors:!0});if(t){let[f,x]=gt(n*8,n*8);x.fillStyle="#000",x.fillRect(0,0,n*8,n*8);for(let R=0;R<8;R++){let v=h()<.16;for(let T=0;T<8;T++)if(v||h()<.42){let C=(T+d)*n,P=(R+u)*n,_=p*n,b=g*n;x.globalAlpha=.4+h()*.6;let X=x.createLinearGradient(0,P,0,P+b),G=["#ffd58a","#ffc268","#ffe9bf","#bfe0ff"][h()*4|0];X.addColorStop(0,G),X.addColorStop(1,"#6b4a22"),x.fillStyle=X,x.fillRect(C,P,_,b),x.globalAlpha=1,x.fillStyle="rgba(0,0,0,.6)",x.fillRect(C+_/2-1,P,2,b),h()<.4&&x.fillRect(C+h()*_*.7,P+b*.45,_*.22,b*.55)}}m.emissiveMap=vt(f,!0),m.emissive=Ce("#fff")}return Xt[i]=m}var _u=8,Mu=e=>[[e/8+.002,.01],[(e+1)/8-.002,.01],[(e+1)/8-.002,.99],[e/8+.002,.99]];function Su(e){let t="shop"+(e?"N":"");if(Xt[t])return Xt[t];let i=160,r=112,[a,n]=gt(i*8,r),[s,o]=gt(i*8,r),[c,l]=gt(i*4,r/2),h=oi(5);o.fillStyle="#000",o.fillRect(0,0,i*8,r),l.fillStyle="rgb(0,200,0)",l.fillRect(0,0,i*4,r/2),n.textAlign="center",n.textBaseline="middle";for(let p=0;p<8;p++){let g=p*i,S=["#e8e4da","#5a4334","#c9ccce","#7b3f34","#8d8f92","#f0e6d2","#37564a","#d8d2c6"][p],m=["#1f8a8a","#2d4a7a","#8d959b","#f4ead6","#3a3f46","#e86f8a","#2c4a3e","#c7862e"][p];n.fillStyle=S,n.fillRect(g,0,i,r),n.fillStyle=m,n.fillRect(g,0,i,24),p===0&&(n.fillStyle="#fff",n.fillRect(g,8,i,4));let f=[g+10,32,i-20,r-40];if(p===2){n.fillStyle="#aeb6bb",n.fillRect(...f),n.fillStyle="rgba(0,0,0,.16)";for(let x=0;x<14;x++)n.fillRect(f[0],32+x*5.4,f[2],1.5)}else{let x=n.createLinearGradient(0,30,0,r);x.addColorStop(0,"#fff3d6"),x.addColorStop(1,"#b08a5c"),n.fillStyle=p===4?"#5b6a75":x,n.fillRect(...f),l.fillStyle="rgb(0,40,90)",l.fillRect(f[0]/2,16,f[2]/2,f[3]/2);let R=[["#e8432f","#f0b429","#3a9a6a","#2f7fc2"],["#7a4a30","#c98a50"],[],["#8a5a3c","#e8d0a8"],["#8a959c"],["#e86f8a","#f7c4d0","#7fb35a","#f0d04a","#c06ad0"],["#8a3f34","#d9c090","#4a6a8a","#5a8a5a"],["#c9a060","#e8d9b8"]][p];for(let v=0;v<(p===5?60:34);v++){n.fillStyle=R[h()*R.length|0];let T=f[0]+h()*(f[2]-9),C=p===5?62+h()*38:44+(h()*4|0)*14;p===5?(n.beginPath(),n.arc(T+4,C,5,0,7),n.fill()):n.fillRect(T,C,5+h()*5,11)}n.fillStyle="rgba(40,40,48,.9)";for(let v=0;v<=4;v++)n.fillRect(f[0]+v*f[2]/4-1.5,32,3,f[3]);n.fillRect(f[0],32,f[2],3),n.fillStyle="rgba(255,255,255,.22)",n.beginPath(),n.moveTo(f[0]+30,32),n.lineTo(f[0]+62,32),n.lineTo(f[0]+22,r-8),n.lineTo(f[0]-0,r-8),n.fill()}if(p===1){n.fillStyle="#24406e";for(let x=0;x<4;x++)n.fillRect(g+44+x*19,34,17,26);n.fillStyle="#d8432f",n.beginPath(),n.ellipse(g+26,50,9,13,0,0,7),n.fill()}if(p===3||p===7)for(let x=0;x<10;x++)n.fillStyle=x%2?"#fff6e6":p===3?"#c0392b":"#c7862e",n.beginPath(),n.moveTo(g+x*16,22),n.lineTo(g+x*16+16,22),n.lineTo(g+x*16+16,40),n.arc(g+x*16+8,40,8,0,Math.PI),n.fill();n.fillStyle="rgba(0,0,0,.35)",n.fillRect(g,r-5,i,5),p!==2&&(o.globalAlpha=p===4?.35:.95,o.drawImage(a,f[0],32,f[2],f[3],f[0],32,f[2],f[3]),o.drawImage(a,g,0,i,24,g,0,i,24),o.globalAlpha=1)}let d=vt(c,!1,!0),u=new L.MeshStandardMaterial({map:vt(a),roughnessMap:d,metalnessMap:d,metalness:1,roughness:1,vertexColors:!0});return e&&(u.emissiveMap=vt(s),u.emissive=Ce("#fff")),Xt[t]=u}var q_=["食堂","書店","喫茶","花","酒","模型","パン","銭湯"],J_=["ホテル","居酒屋","歯科","薬","学習塾","写真","鍼灸","理容"],dr=e=>{let[t,i,r,a]=e<8?[e%2/2,(e/2|0)/8,.5,.125]:[(e-8)/8,.5,.125,.5],n=.003;return[[t+n,1-i-a+n],[t+r-n,1-i-a+n],[t+r-n,1-i-n],[t+n,1-i-n]]};function xu(e){let t="sign"+(e?"N":"");if(Xt[t])return Xt[t];let[i,r]=gt(512,512),a='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP",sans-serif',n=[["#d8432f","#fff"],["#1f5a8a","#fff"],["#5a3a28","#f4e2c0"],["#f7c4d0","#a02a50"],["#2a2a2e","#ffd23e"],["#f0b429","#33211c"],["#f6e3c0","#8a4a20"],["#2f7fc2","#fff"],["#b8264a","#fff"],["#c0392b","#fff3d0"],["#f4f6f6","#2a8a7a"],["#2a9a5a","#fff"],["#ffd23e","#1f3a7a"],["#33363f","#fff"],["#e9f0e0","#3a6a3a"],["#fff","#d8432f"]];r.textAlign="center",r.textBaseline="middle",q_.forEach((c,l)=>{let h=l%2*256,d=(l/2|0)*64;r.fillStyle=n[l][0],r.fillRect(h,d,256,64),r.fillStyle=n[l][1],r.font=`900 46px ${a}`,r.fillText([...c].join(c.length<3?"　":""),h+128,d+34,236)}),J_.forEach((c,l)=>{let h=l*64;r.fillStyle=n[l+8][0],r.fillRect(h,256,64,256),r.fillStyle=n[l+8][1];let d=c.length,u=Math.min(54,230/d);r.font=`900 ${u}px ${a}`,[...c].forEach((p,g)=>{let S=384+(g-(d-1)/2)*u*1.12;p==="ー"?(r.save(),r.translate(h+32,S),r.rotate(Math.PI/2),r.fillText(p,0,0),r.restore()):r.fillText(p,h+32,S)})});let s=vt(i),o=new L.MeshStandardMaterial({map:s,roughness:.5,vertexColors:!0});return e&&(o.emissiveMap=s,o.emissive=Ce("#fff")),Xt[t]=o}var K_={morning:{up:"#5fa3d6",mid:"#f3dcc4",low:"#f6bd94",sun:["#fff3d8",26,.1],city:["#e0a78c","#c98d78"],cloud:"#fff1e2"},noon:{up:"#2f86c9",mid:"#a9dcf2",low:"#cfeefa",sun:["#ffffff",20,.42],city:["#a7cfe0","#86b6cc"],cloud:"#ffffff"},dusk:{up:"#3d2c5e",mid:"#c0607a",low:"#f29a62",sun:["#ffd9a0",34,.045],city:["#8a4f72","#5f3a62"],cloud:"#f2a08a"},dawn:{up:"#5a78b8",mid:"#f7b86a",low:"#ffd98a",sun:["#fff6d6",46,.05],city:["#d98a5a","#b06a50"],cloud:"#ffd9a8"},night:{up:"#070a22",mid:"#161d4a",low:"#33366e",sun:["#f4f1dc",17,.4],city:["#1a2050","#11163c"],cloud:"#232a5c",stars:1}};function yu(e,t){let i=K_[e],[r,a]=gt(2048,1024),n=oi(e.length*31+2),s=512,o=a.createLinearGradient(0,0,0,s);if(o.addColorStop(0,i.up),o.addColorStop(.55,i.up),o.addColorStop(.84,i.mid),o.addColorStop(1,i.low),a.fillStyle=o,a.fillRect(0,0,2048,s),a.fillStyle=i.low,a.fillRect(0,s,2048,512),i.stars)for(let p=0;p<420;p++){a.fillStyle=`rgba(255,255,255,${.25+n()*.75})`;let g=n()<.1?2.4:1.3;a.fillRect(n()*2048,n()*400,g,g)}let c=(Math.atan2(t[2],-t[0])/6.28319+1)%1*2048,l=s-i.sun[2]*1024/1,h=i.sun[1];for(let p of[c-2048,c,c+2048]){let g=a.createRadialGradient(p,l,h*.6,p,l,h*9);g.addColorStop(0,i.sun[0]),g.addColorStop(.12,i.sun[0]+(i.stars?"33":"99")),g.addColorStop(1,i.sun[0]+"00"),a.fillStyle=g,a.fillRect(p-h*9,l-h*9,h*18,h*18),a.fillStyle=i.sun[0],a.beginPath(),a.arc(p,l,h,0,7),a.fill()}let d=i.cloud.match(/\w\w/g).map(p=>parseInt(p,16)).join();for(let p=0;p<20;p++){let g=n()*2048,S=270+n()*185,m=70+n()*170,f=.16+n()*.2;for(let x=0;x<16;x++){let R=n()*2-1,v=m*.2*(1.25-Math.abs(R))*(.6+n()*.7),T=g+R*m,C=S-(1-R*R)*m*.1*n(),P=a.createRadialGradient(T,C,0,T,C,v);P.addColorStop(0,`rgba(${d},${f})`),P.addColorStop(1,`rgba(${d},0)`),a.fillStyle=P,a.save(),a.translate(0,C),a.scale(1,.5),a.translate(0,-C),a.fillRect(T-v,C-v,v*2,v*2),a.restore()}}a.fillStyle=i.city[0],a.globalAlpha=.55,a.beginPath(),a.moveTo(0,s);for(let p=0;p<=2048;p+=16)a.lineTo(p,s-22-15*Math.sin(p*.0092)-9*Math.sin(p*.0245+1));a.lineTo(2048,s),a.fill(),a.globalAlpha=1;for(let[p,g,S]of[[0,40,i.city[0]],[1,24,i.city[1]]])for(let m=0;m<2048;){let f=12+n()*30,x=10+n()*n()*g*1.6+8;if(a.fillStyle=S,a.fillRect(m,s-x,f+1,x+2),n()<.16&&a.fillRect(m+f/2-1,s-x-16,2,16),i.stars)for(let R=3;R<f-3;R+=4)for(let v=4;v<x-2;v+=5)n()<.3&&(a.fillStyle=n()<.8?"rgba(255,214,140,.8)":"rgba(180,215,255,.8)",a.fillRect(m+R,s-x+v,1.8,2));m+=f+n()*3}return{t:vt(r),low:i.low}}function bu(e,t,i){let r=e+t+(i?"N":"");if(Xt[r])return Xt[r];let a=512,n=160,[s,o]=gt(a,n),[c,l]=gt(a,n),h=oi(8),d=(p,g,S,m)=>{let f=o.createLinearGradient(p,g,p+S*.4,g+m);f.addColorStop(0,"#a9c6d6"),f.addColorStop(.5,"#3a5364"),f.addColorStop(1,"#22323e"),o.fillStyle=f,o.fillRect(p,g,S,m),l.fillStyle="#ffdc9a",l.fillRect(p,g,S,m)};if(l.fillStyle="#000",l.fillRect(0,0,a,n),e==="bus"){o.fillStyle="#fbf5e8",o.fillRect(0,0,a,n),o.fillStyle=t,o.fillRect(0,84,a,48),o.fillRect(0,0,a,12),o.fillStyle="#ffd23e",o.fillRect(0,78,a,5);for(let p=0;p<7;p++)p!==3&&d(14+p*70,24,60,48);for(let p of[224,446])o.fillStyle="#2b3a46",o.fillRect(p,20,52,106),d(p+4,26,20,84),d(p+28,26,20,84)}else if(e==="truck"){o.fillStyle="#eef0f2",o.fillRect(0,0,380,132),o.strokeStyle="rgba(0,0,0,.14)",o.lineWidth=3;for(let p=20;p<380;p+=24)o.beginPath(),o.moveTo(p,6),o.lineTo(p,126),o.stroke();o.fillStyle=t,o.fillRect(0,92,380,14),o.fillRect(392,22,120,110),d(420,34,70,40)}else{o.fillStyle="#e8ecf0",o.fillRect(0,0,a,n),o.fillStyle=t,o.fillRect(0,96,a,16),o.fillRect(0,14,a,6);for(let p=0;p<4;p++)d(20+p*128,32,66,48);for(let p=0;p<3;p++)o.fillStyle="#c4ccd4",o.fillRect(94+p*128,24,46,112),d(98+p*128,32,17,48),d(119+p*128,32,17,48)}if(o.fillStyle="#23252b",o.fillRect(0,132,a,28),o.fillStyle="#0f1013",e!=="train")for(let p of[96,e==="bus"?396:440])o.beginPath(),o.arc(p,136,25,0,7),o.fill(),o.fillStyle="#9aa0a8",o.beginPath(),o.arc(p,136,11,0,7),o.fill(),o.fillStyle="#0f1013";let u=new L.MeshStandardMaterial({map:vt(s),roughness:.3,metalness:.1});return i&&(u.emissiveMap=vt(c),u.emissive=Ce("#fff"),u.emissiveIntensity=.9),u.keepOn=1,Xt[r]=u}function xl(e,t){let i="nose"+e+t;if(Xt[i])return Xt[i];let[r,a]=gt(128,128);a.fillStyle=e==="bus"?"#fbf5e8":e==="truck"?t:"#e8ecf0",a.fillRect(0,0,128,128),a.fillStyle=t,a.fillRect(0,70,128,34);let n=a.createLinearGradient(0,16,50,66);n.addColorStop(0,"#b4d0de"),n.addColorStop(1,"#263742"),a.fillStyle=n,a.fillRect(8,18,112,46),a.fillStyle="#23252b",a.fillRect(0,106,128,22),a.fillStyle="#fffbe0";for(let s of[18,110])a.beginPath(),a.arc(s,88,9,0,7),a.fill();return Xt[i]=new L.MeshStandardMaterial({map:vt(r),roughness:.3})}var $e=.04,cs=.1;function Eu(e,t,i,r,a,n,s,o){let c=O=>r[O]||(r[O]=new Cr),l=c("plain"),h=c("glow"),d=c("shop"),u=c("sign"),p=c("roof"),g=O=>O[i()*O.length|0],S=[],m=[],f=[],x=[],R=Ce(a?"#c9cde8":"#ffffff"),v=Ce(a?"#7f86b0":"#dfe2e0"),T=Ce(a?"#3a3f66":"#6a7076"),C=(a?["#4b5078","#5a5f8a","#434868"]:["#b9b6ae","#a7aaa8","#c9c2b4","#8fa39a","#9aa7ad"]).map(Ce),P=(a?["#4f5a86","#5a4a70"]:["#7d93a6","#c06a4c","#648a9c","#989da2","#cf8c5a","#8a6e5c"]).map(Ce),_=(O,J,q)=>{let K=0;for(;K<4;){let Q=q-K-.05;if(Q<0)return 9;if(![.1,.5,.9].every(ye=>n(O+J*ye,Q)))break;K+=.1}return K};function b(O,J,q,K,Q,ye,ue){let Se=K>=ye,W=O-.045,te=O+K+.045,re=q-.045,de=q+ye+.045,_e=.016,me=yt(ue,.86),je=yt(ue,.55),Ee=fe=>fe/.3;if(Se){let fe=(re+de)/2,Je=Math.hypot(Q,(de-re)/2),nt=(de-re)/2/Je,xe=Q/Je,Re=[[0,0],[Ee(te-W),0],[Ee(te-W),Ee(Je)],[0,Ee(Je)]];p.quad([W,J,de],[te,J,de],[te,J+Q,fe],[W,J+Q,fe],[0,nt,xe],ue,Re),p.quad([te,J,re],[W,J,re],[W,J+Q,fe],[te,J+Q,fe],[0,nt,-xe],me,Re);for(let[Pe,Ge]of[[W+.045,-1],[te-.045,1]])for(let tt of[1,-1]){let N=[[Pe,J,re],[Pe,J,de],[Pe,J+Q-_e,fe],[Pe,J+Q-_e,fe]];tt<0&&([N[0],N[1]]=[N[1],N[0]]),l.quad(...N,[Ge,0,0],yt(R,.86))}l.box(W,J-_e,de-.012,te-W,_e,.014,je),l.box(W,J-_e,re-.002,te-W,_e,.014,je),l.box(W,J+Q-.006,fe-.014,te-W,.024,.028,je)}else{let fe=(W+te)/2,Je=Math.hypot(Q,(te-W)/2),nt=(te-W)/2/Je,xe=Q/Je,Re=[[0,0],[Ee(de-re),0],[Ee(de-re),Ee(Je)],[0,Ee(Je)]];p.quad([te,J,de],[te,J,re],[fe,J+Q,re],[fe,J+Q,de],[xe,nt,0],ue,Re),p.quad([W,J,re],[W,J,de],[fe,J+Q,de],[fe,J+Q,re],[-xe,nt,0],me,Re);for(let[Pe,Ge]of[[re+.045,-1],[de-.045,1]])for(let tt of[1,-1]){let N=[[W,J,Pe],[te,J,Pe],[fe,J+Q-_e,Pe],[fe,J+Q-_e,Pe]];tt<0&&([N[0],N[1]]=[N[1],N[0]]),l.quad(...N,[0,0,Ge],yt(R,.86))}l.box(te-.012,J-_e,re,.014,_e,de-re,je),l.box(W-.002,J-_e,re,.014,_e,de-re,je),l.box(fe-.014,J+Q-.006,re,.028,.024,de-re,je)}}let X=(O,J,q,K)=>({s:[O,O+q,J+K,1,q],n:[O,O+q,J,-1,q],e:[J,J+K,O+q,1,K],w:[J,J+K,O,-1,K]}),G=(O,J,q,K,Q,ye,ue,Ne,Se)=>{let W=Q>0?K:K-Ne;O==="s"||O==="n"?l.box(J,ye,W,q-J,ue,Ne,Se):l.box(W,ye,J,Ne,ue,q-J,Se)};function H(O,J,q,K,Q){let ye=i()<.3,ue=Wt*(i()<.75?2:3)*.96,Ne=.035+i()*.03,Se=ye?Ce(a?"#a9a2c0":"#ffffff"):Ce(g(t.tint)).multiplyScalar(.92+i()*.12),W=g(P),te=O+Ne,re=J+Ne,de=q-Ne*2,_e=K-Ne*2;c(ye?"machiya":"house").box(te,$e,re,de,ue,_e,Se,{uv:1,ou:(i()*8|0)/8,dark:yt(Se,.93),noTop:1,low:.72}),b(te,$e+ue,re,de,.1+Math.min(de,_e)*.16,_e,W);let je=X(te,re,de,_e);for(let Ee of"snew")if(Q[Ee]){let[fe,Je,nt,xe,Re]=je[Ee];i()<.8&&G(Ee,fe,Je,nt,xe,$e+Wt*.98,.016,.055,yt(W,.8)),i()<.6&&G(Ee,fe+Re*.3,fe+Re*.3+.07,nt,xe,$e,.115,.008,Ce(g(["#5a3a28","#3f4a52","#7a3a30"])));let Pe={s:[O,J+K-.012,q,.012],n:[O,J,q,.012],e:[O+q-.012,J,.012,K],w:[O,J,.012,K]}[Ee];i()<.5?l.box(Pe[0],$e,Pe[1],Pe[2],.05,Pe[3],Ce(a?"#6a6c8c":"#cfc9bd")):l.box(Pe[0],$e,Pe[1],Pe[2],.055,Pe[3],Ce(a?"#2f5a50":"#5f8f45"))}i()<.4&&(l.box(te+de*.3,$e+ue,re+_e*.5,.008,.2,.008,T),l.box(te+de*.3-.04,$e+ue+.19,re+_e*.5,.09,.006,.006,T)),i()<.5&&S.push([O+q-.03,J+K-.03,.5+i()*.3])}function D(O,J,q,K,Q){let ye=Math.max(3,Math.min(4+i()*4,Q/Wt))|0,ue=Ce(g(["#e0572f","#e0572f","#f0a02a"])),Ne=Ce("#d9d3d6"),Se=Wt*1.3,W=.04,te=O+W,re=J+W,de=q-W*2,_e=K-W*2,me=.036,je=ye*Se;for(let fe=0;fe<ye-1;fe++)l.box(te,$e+fe*Se,re,de,.026,_e,Ne);for(let fe of[ye-1,ye]){for(let Je of[0,.5,1])l.box(te,$e+fe*Se,re+Je*(_e-me),de,me,me,ue);for(let Je of[0,.5,1])l.box(te+Je*(de-me),$e+fe*Se,re,me,me,_e,ue)}for(let fe of[0,.5,1])for(let Je of[0,.5,1])l.box(te+fe*(de-me),$e,re+Je*(_e-me),me,je,me,ue);let Ee=Ce(g(["#3f9fd0","#f4efe4","#4fae86"]));i()<.65&&l.box(te,$e,re+_e+.012,de,Se*(1+(i()*2|0)),.01,Ee);for(let fe=0;fe<=ye-1;fe++)l.box(te-.004,$e+fe*Se+.07,re+_e+.026,de+.008,.007,.007,v),l.box(te,$e+fe*Se,re+_e+.012,de,.006,.034,Ce("#b98d5a"));for(let fe=0;fe<=4;fe++)l.box(te+fe*(de-.008)/4,$e,re+_e+.034,.008,je*.92,.008,v);for(let fe=0;fe<3;fe++)i()<.6&&l.box(te+i()*(de-.2),$e+(ye-1)*Se-Se+.03,re+i()*(_e-.12),.16,.03+i()*.04,.06,Ce(g(["#b98d5a","#8f959c","#d9d3c0"])))}function V(O,J,q,K,Q,ye){let ue=.8+_(O,q,J)*1.5;if(Q==="frame")return D(O,J,q,K,ue);if(Q==="house")return H(O,J,q,K,ye);let Ne=Q==="tower"?6+i()*15:4+i()*7,Se=Math.max(3,Math.min(Ne,ue/Wt))|0,W=g(Q==="tower"?["glass","glass","office","tile","concrete","apt"]:["apt","apt","brick","tile","concrete","office"]),te=W==="brick"?Ce(g(a?["#8d6a86","#7a6a98"]:["#c57a55","#b5654a","#c99470"])):W==="concrete"?Ce(a?"#8a90b4":g(["#d2d0ca","#c4c4c0"])):W==="tile"?Ce(g(a?["#6d7aa8","#8a7fae"]:["#e8ded0","#b9a58e","#8d9aa0","#d9cfc4"])):Ce(g(t.tint)).multiplyScalar(.94+i()*.1),re=g(C),de=.012;O+=de,J+=de,q-=de*2,K-=de*2;let _e=Wt*1.3,me=W==="glass"||W==="office"?.035:.008,je={uv:1,ou:(i()*8|0)/8,ov:(i()*8|0)/8,noTop:1,dark:yt(te,.94)},Ee=$e+_e,fe=(Se-1)*Wt;l.box(O+me+.002,$e,J+me+.002,q-me*2-.004,_e,K-me*2-.004,yt(te,.8));let Je=X(O+me,J+me,q-me*2,K-me*2),nt=X(O,J,q,K);for(let De of"snew")if(ye[De]){let[Ve,w,M,,I]=Je[De],$=Math.max(1,Math.round(I/.3)),ne=W==="glass";for(let he=0;he<$;he++)d.wall(De,Ve+I*he/$,Ve+I*(he+1)/$,M,$e,_e,R,Mu(ne?4:i()*_u|0),yt(R,.72))}if(me>.02){for(let De of"sn")if(ye[De])for(let Ve=0,w=Math.max(1,Math.round(q/.4));Ve<=w;Ve++)l.box(O+Ve*(q-.03)/w,$e,De==="s"?J+K-.03:J,.03,_e,.03,yt(te,.95))}let xe=O,Re=J,Pe=q,Ge=K,tt=(De,Ve,w,M,I,$,ne)=>{c(W).box(De,Ve,w,M,I,$,te,je),l.box(De,Ve-.001,w,M,.002,$,yt(te,.5));let he=X(De,w,M,$);if(W==="office"||W==="concrete")for(let Me=0;Me<=ne;Me++)l.box(De-.01,Ve+Me*Wt-.006,w-.01,M+.02,.014,$+.02,yt(te,1.02));for(let Me of"snew")if(ye[Me]){let[z,ge,Te,Ae,pe]=he[Me];if(W==="apt"){let E=i()<.5?R:yt(te,.9);for(let U=0;U<ne;U++)G(Me,z+.01,ge-.01,Te,Ae,Ve+U*Wt,.012,.048,yt(R,.9)),G(Me,z+.01,ge-.01,Te+Ae*.04,Ae,Ve+U*Wt+.012,.05,.007,E);for(let U=0,F=Math.max(1,Math.round(pe/.3));U<=F;U++)G(Me,z+.01+U*(pe-.028)/F,z+.018+U*(pe-.028)/F,Te,Ae,Ve,I,.046,yt(R,.86))}if(W==="glass")for(let E=0,U=Math.max(1,Math.round(pe/.3));E<=U;E++)G(Me,z+E*(pe-.008)/U,z+.008+E*(pe-.008)/U,Te,Ae,Ve,I,.014,v);W==="brick"&&(G(Me,z,ge,Te,Ae,Ve-.012,.02,.018,R),G(Me,z,ge,Te,Ae,Ve+I-.03,.022,.02,R))}};if(Q==="tower"&&Se>10&&q>.5&&K>.5&&i()<.75){let De=Math.round(Se*(.5+i()*.25));tt(xe,Ee,Re,Pe,De*Wt,Ge,De),Ee+=De*Wt,l.box(xe,Ee,Re,Pe,.012,Ge,re),l.box(xe,Ee,Re+Ge-.02,Pe,.035,.02,te);let Ve=.07;xe+=Ve,Re+=Ve,Pe-=Ve*2,Ge-=Ve*2,fe=(Se-1-De)*Wt,tt(xe,Ee,Re,Pe,fe,Ge,Se-1-De),Ee+=fe}else tt(xe,Ee,Re,Pe,fe,Ge,Se-1),Ee+=fe;let N=.024,ut=yt(te,a?.8:.97);l.box(xe,Ee-.004,Re,Pe,.008,Ge,re);for(let De of[[xe,Re,Pe,N],[xe,Re+Ge-N,Pe,N],[xe,Re,N,Ge],[xe+Pe-N,Re,N,Ge]])l.box(De[0],Ee,De[1],De[2],.045,De[3],ut);if(Pe>.3&&Ge>.3){let Ve=xe+.05+i()*(Pe-.1-.15),w=Re+.05+i()*(Ge*.4);l.box(Ve,Ee,w,.15,.13,.12,yt(te,.9)),l.box(Ve-.008,Ee+.13,w-.008,.15+.016,.01,.136,re),l.box(Ve+.05,Ee,w+.12,.04,.09,.003,T);let M=i();if(M<.3){let I=Ve+.035,$=w+.02;for(let[ne,he]of[[0,0],[.07,0],[0,.07],[.07,.07]])l.box(I+ne,Ee+.14,$+he,.008,.05,.008,T);l.box(I-.008,Ee+.19,$-.008,.094,.075,.094,R),l.box(I+.004,Ee+.265,$+.004,.07,.012,.07,v)}else if(M<.5)for(let I=0;I<3;I++)l.quad([xe+.05,Ee+.02,Re+Ge*.55+I*.07+.05],[xe+Pe*.55,Ee+.02,Re+Ge*.55+I*.07+.05],[xe+Pe*.55,Ee+.05,Re+Ge*.55+I*.07],[xe+.05,Ee+.05,Re+Ge*.55+I*.07],[0,.85,.5],Ce("#24406e"));else if(M<.68){l.box(xe+.04,Ee+.004,Re+Ge*.5,Pe-.08,.02,Ge*.44,Ce(a?"#3a6a5c":"#79a854"));for(let I=0;I<4;I++)S.push([xe+.08+i()*(Pe-.16),Re+Ge*(.55+i()*.35),.4+i()*.25,Ee])}for(let I=0,$=2+i()*4|0;I<$;I++){let ne=xe+.05+i()*(Pe-.14),he=Re+Ge*.5+i()*(Ge*.4);if(M>=.5)break;l.box(ne,Ee,he-.02,.07,.05,.045,v),l.box(ne+.015,Ee+.05,he-.01,.04,.004,.026,T)}if(i()<(Q==="mid"?.3:.22)&&Pe>.4){let I=Math.min(.42,Pe*.8),$=xe+(Pe-I)/2,ne=i()*8|0,he=Re+Ge-.05;for(let Me of[0,1])l.box($+.03+Me*(I-.07),Ee,he-.02,.012,.1,.012,T);l.box($,Ee+.07,he-.012,I,I*.27,.012,T),u.wall("s",$,$+I,he+.002,Ee+.07,I*.27,R,dr(ne)),u.wall("n",$,$+I,he-.014,Ee+.07,I*.27,R,dr(ne))}}Se>8&&(l.box(xe+Pe/2,Ee,Re+Ge/2,.012,.26,.012,T),a&&h.box(xe+Pe/2-.008,Ee+.26,Re+Ge/2-.008,.028,.028,.028,Ce("#ff3b3b")));for(let De of"sew")if(ye[De]&&W!=="glass"){let[Ve,w,M,I,$]=nt[De];if(i()<.55&&$>.3){let ne=i()*8|0,he=Ve+.03+i()*($-.36);u.wall(De,he,he+.28,M+I*.016,$e+_e-.012,.07,R,dr(ne)),G(De,he,he+.28,M,I,$e+_e-.012,.07,.015,T)}if(i()<.5&&Se>3){let ne=8+(i()*8|0),he=Math.min(.36,(Se-1)*Wt*.7),Me=he*.25,z=$e+_e+.07,ge=i()<.5?Ve+.02:w-.035,Te=M+I*.055,Ae=Math.min(Te,Te+I*Me),pe=Ae+Me;De==="s"?(l.box(Ae*0+ge,z,Ae,.014,he,Me,T),u.wall("e",Ae,pe,ge+.0155,z,he,R,dr(ne)),u.wall("w",Ae,pe,ge-.0015,z,he,R,dr(ne))):(l.box(Ae,z,ge,Me,he,.014,T),u.wall("s",Ae,pe,ge+.0155,z,he,R,dr(ne)),u.wall("n",Ae,pe,ge-.0015,z,he,R,dr(ne)))}}}function Z(O,J,q,K,Q,ye){let ue=Q==="house"?.62:Q==="tower"?.95:Q==="frame"?1.25:.85;if(q>ue&&(q>=K||K<=ue)){let Ne=Math.max(2,Math.round(q/ue)),Se=q/Ne*(1+(i()-.5)*.3);Z(O,J,Se,K,Q,{...ye,e:0}),Z(O+Se,J,q-Se,K,Q,{...ye,w:0})}else if(K>ue){let Ne=K*(.44+i()*.12);Z(O,J,q,Ne,Q,{...ye,s:0}),Z(O,J+Ne,q,K-Ne,Q,{...ye,n:0})}else V(O,J,q,K,Q,ye)}function oe(O,J,q,K,Q){let ye=c("walk"),ue=(re,de)=>[re/.5,de/.5],Ne=Ce(t.walk),Se=yt(Ne,.82);ye.quad([O,$e,J+K],[O+q,$e,J+K],[O+q,$e,J],[O,$e,J],[0,1,0],Q==="park"?Ce(a?"#3f6a58":"#86b45c"):Ne,[ue(O,J+K),ue(O+q,J+K),ue(O+q,J),ue(O,J)]),l.box(O,0,J,q,$e-.001,K,Se,{noTop:1,low:.7});let W=X(O,J,q,K),te=Ce(a?"#a08a3a":"#f2c230");for(let re of"snew"){let[de,_e,me,je,Ee]=W[re];if(re==="n"&&J<=0||re==="s"&&J+K>=o||re==="w"&&O<=0||re==="e"&&O+q>=s)continue;let fe=(xe,Re,Pe,Ge,tt,N,ut)=>{let De=je>0?me-Pe-Ge:me+Pe;re==="s"||re==="n"?l.box(xe,tt,De,Re-xe,N,Ge,ut):l.box(De,tt,xe,Ge,N,Re-xe,ut)},Je=(xe,Re)=>{let Pe=me-je*Re;return re==="s"||re==="n"?[xe,Pe]:[Pe,xe]},nt={s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[re];if(Q!=="park"&&fe(de+.1,_e-.1,.05,.022,$e,.003,te),Q==="mid"||Q==="tower")for(let xe=de+.25;xe<_e-.5;xe+=.9){fe(xe,xe+.5,.008,.008,$e+.035,.008,R),fe(xe,xe+.5,.008,.008,$e+.018,.008,R);for(let Re of[0,.245,.49])fe(xe+Re,xe+Re+.01,.008,.01,$e,.045,R)}for(let xe=de+.16;xe<_e-.1;xe+=.45+i()*.5){let Re=i(),Pe=Je(xe,.035);if(Q==="park"){Re<.4&&m.push([...Pe,nt]);continue}if(Re<.5)m.push([...Je(xe,.05+i()*.03),i()*6.28]);else if(Re<.68&&Q!=="house")S.push([...Pe,.62+i()*.2]);else if(Re<.76){let Ge=g(["#e8432f","#2f7fc2","#f4f6f6"]);fe(xe,xe+.07,.07,.035,$e,.1,Ce(Ge)),(a?h:l).box(...re==="s"?[xe+.008,$e+.045,me-.07+.001,.054,.045,.001]:re==="n"?[xe+.008,$e+.045,me+.07-.002,.054,.045,.001]:re==="e"?[me-.07+.001,$e+.045,xe+.008,.001,.045,.054]:[me+.07-.002,$e+.045,xe+.008,.001,.045,.054],Ce("#e6f4ff"))}}for(let xe=de+.3,Re=0;xe<_e-.12;xe+=1.25,Re++)f.push([...Je(xe,.022),nt]);if(Q==="house"&&(re==="s"||re==="w")){let xe=null;for(let Re=de+.1;Re<_e;Re+=1.15){let[Pe,Ge]=Je(Math.min(Re,_e-.06),.03);l.box(Pe-.011,$e,Ge-.011,.022,.92,.022,Ce(a?"#5a5c78":"#9a938a"));for(let tt of[.86,.78])re==="s"||re==="n"?l.box(Pe-.07,$e+tt,Ge-.006,.14,.012,.012,T):l.box(Pe-.006,$e+tt,Ge-.07,.012,.012,.14,T);if(i()<.5&&l.box(Pe-.028,$e+.62,Ge-.028,.056,.09,.056,v),xe)for(let[tt,N]of[[-.055,.88],[.055,.88],[0,.8]])for(let ut=0;ut<6;ut++)for(let De of[ut,ut+1]){let Ve=De/6,w=.05*4*Ve*(1-Ve);x.push(xe[0]+(Pe-xe[0])*Ve+(re==="s"||re==="n"?tt:0),$e+N-w,xe[1]+(Ge-xe[1])*Ve+(re==="s"||re==="n"?0:tt))}xe=[Pe,Ge]}}}}for(let[O,J,q,K,Q]of e.blocks)if(oe(O,J,q,K,Q),Q==="park"){for(let ye=0;ye<q*K*8;ye++)S.push([O+.14+i()*(q-.28),J+.14+i()*(K-.28),1.1+i()*.7]);l.box(O+q*.4,$e,J+K*.45,.2,.03,.06,Ce("#9a6a42"))}else{let ye={n:J>0,s:J+K<o,w:O>0,e:O+q<s},ue=ye.w?cs:.01,Ne=ye.e?cs:.01,Se=ye.n?cs:.01,W=ye.s?cs:.01;Z(O+ue,J+Se,q-ue-Ne,K-Se-W,Q,ye)}return{trees:S,people:m,posts:f,wires:x}}var us=e=>{let t=new Cr;return e(t),t.geo()},hs=(e,t,i,r,a,n,s)=>{let o=new L.IcosahedronGeometry(1,1),c=o.attributes.position,l=o.attributes.normal;for(let h=0;h<c.count;h++){let d=.72+.28*(c.getY(h)+1)/2*1.4;e.p.push(t+c.getX(h)*a,i+c.getY(h)*n,r+c.getZ(h)*a),e.n.push(c.getX(h),c.getY(h),c.getZ(h)),e.u.push(0,0),e.c.push(s[0]*d,s[1]*d,s[2]*d)}},Tu=()=>us(e=>{e.box(-.009,0,-.009,.018,.09,.018,Ce("#8a6a4a")),hs(e,0,.14,0,.068,.07,[1,1,1]),hs(e,.035,.115,.02,.045,.042,[.88,.92,.85]),hs(e,-.032,.12,-.018,.045,.045,[.95,.95,.9]),hs(e,.004,.185,-.004,.045,.045,[1.08,1.08,1])}),wu=()=>us(e=>{let t=Ce("#ffffff"),i=Ce("#3a3f4c"),r=Ce("#f0c8a4");e.box(-.012,0,-.007,.01,.038,.014,i),e.box(.002,0,-.007,.01,.038,.014,i),e.box(-.016,.036,-.009,.032,.036,.018,t),e.box(-.022,.04,-.005,.006,.03,.01,t),e.box(.016,.04,-.005,.006,.03,.01,t),e.box(-.009,.073,-.009,.018,.019,.018,r),e.box(-.0105,.086,-.0105,.021,.009,.021,Ce("#2a2220"))}),Au=()=>us(e=>{let t=Ce("#7f868c");e.box(-.007,0,-.007,.014,.5,.014,t),e.box(-.005,.49,-.005,.01,.01,.12,t),e.box(-.012,.478,.07,.024,.014,.06,Ce("#d9dcde"))}),Ru=()=>us(e=>{let t=Ce("#ffffff"),i=Ce("#26323c"),r=Ce("#1b1b1f"),a=(n,s,o,c,l,h,d,u=0)=>{let p=[-o,n,l],g=[o,n,l],S=[o,n,-l],m=[-o,n,-l],f=n+s,x=[-c+u,f,h],R=[c+u,f,h],v=[c+u,f,-h],T=[-c+u,f,-h];e.quad(p,g,R,x,[0,.2,1],d),e.quad(S,m,T,v,[0,.2,-1],d),e.quad(g,S,v,R,[1,.3,0],d),e.quad(m,p,x,T,[-1,.3,0],d),e.quad(x,R,v,T,[0,1,0],d)};a(.02,.045,.15,.15,.07,.072,t),a(.065,.012,.15,.138,.072,.064,t),a(.077,.042,.088,.06,.062,.052,i,-.008),a(.119,.006,.06,.056,.053,.05,t,-.008);for(let n of[-.09,.09])for(let s of[-.066,.054])e.box(n-.024,0,s,.048,.045,.012,r);for(let n of[-.055,.031])e.box(.1495,.04,n,.003,.014,.024,Ce("#fffbe0")),e.box(-.1525,.045,n,.003,.012,.024,Ce("#ff3a2a"))});var{W:ht,H:Rt,R:Z_}=BOARD,$_={morning:{sky:"#f2b28c",desk:"#e8966f",sun:"#ffe2bd",sunI:3.1,dir:[-6,9,3.5],hemi:["#cfe3ff","#d9a27e",1.35],road:"#6f7076",walk:"#d8d0c4",tint:["#fff4e4","#f3dcc3","#e9cdb0","#dfe3e2","#f7ead2","#d9b79c"],lit:0},noon:{sky:"#79c4e8",desk:"#4fa6d3",sun:"#fff7e6",sunI:3.3,dir:[5,11,4.5],hemi:["#d5ecff","#b9b19c",1.45],road:"#696d74",walk:"#dcdcd6",tint:["#ffffff","#f2ede2","#d6dfe4","#efd9c0","#c9d6d2","#e5c4ad"],lit:0},dusk:{sky:"#8a5a86",desk:"#6d4672",sun:"#ffb878",sunI:2.7,dir:[-8,7,4],hemi:["#c9b4e8","#a5685a",1.25],road:"#625f70",walk:"#c9b8b4",tint:["#ffe3c8","#eec3a4","#d9b2b0","#e9d3c8"],lit:0},dawn:{sky:"#f7b94a",desk:"#e79a35",sun:"#ffd79a",sunI:3.1,dir:[5,8,-5],hemi:["#ffe9c9","#c98a8f",1.5],road:"#736b78",walk:"#e6d6c4",tint:["#fff0da","#f6d9bd","#efc7b5","#dcd6e0","#fbe8c8"],lit:0},night:{sky:"#161a3c",desk:"#1f2552",sun:"#a9b8ff",sunI:1.15,dir:[-4,10,4],hemi:["#6d7fd6","#3a2f55",.95],road:"#4d5068",walk:"#8d8ea8",tint:["#aab4d8","#8f98c4","#b7a9c6","#7f8bb5","#a3b3c9"],lit:1}};function Q_(e,t,i){let[n,s]=gt(ht*160+65,Rt*160+65);s.fillStyle=t.road,s.fillRect(0,0,n.width,n.height),s.save(),s.translate(32.5,32.5),s.scale(160,160);for(let l=0;l<2600;l++){s.fillStyle=i()<.5?"rgba(255,255,255,.035)":"rgba(0,0,0,.05)";let h=.02+i()*.12;s.fillRect(i()*ht,i()*Rt,h,h*.6)}for(let l=0;l<16;l++){let h=i()*ht,d=i()*Rt,u=.3+i()*.9,p=.2+i()*.5;s.fillStyle=`rgba(0,0,0,${.05+i()*.07})`,s.fillRect(h,d,u,p),s.strokeStyle="rgba(0,0,0,.16)",s.lineWidth=.012,s.strokeRect(h,d,u,p)}s.lineCap="round";for(let l=0;l<26;l++){let h=i()*ht,d=i()*Rt,u=i()*6.28;s.strokeStyle="rgba(0,0,0,.17)",s.lineWidth=.008,s.beginPath(),s.moveTo(h,d);for(let p=0;p<7;p++)u+=(i()-.5)*1.2,h+=Math.cos(u)*.12,d+=Math.sin(u)*.12,s.lineTo(h,d);s.stroke()}for(let l=0;l<12;l++){let h=i()*ht,d=i()*Rt,u=i()<.5;s.strokeStyle="rgba(10,8,14,.13)",s.lineWidth=.035;for(let p of[0,.13])s.beginPath(),u?(s.moveTo(h,d+p),s.bezierCurveTo(h+.5,d+p,h+.8,d+p+.1,h+1.3,d+p+.3)):(s.moveTo(h+p,d),s.lineTo(h+p,d+1)),s.stroke()}s.lineCap="butt";for(let l=0;l<18;l++){let h=i()*ht,d=i()*Rt;s.fillStyle="rgba(30,30,36,.75)",s.beginPath(),s.arc(h,d,.065,0,7),s.fill(),s.strokeStyle="rgba(190,190,196,.5)",s.lineWidth=.009;for(let u of[.058,.04,.02])s.beginPath(),s.arc(h,d,u,0,7),s.stroke()}let o=(l,h,d,u,p)=>{s.beginPath(),s.roundRect(l,h,d,u,p)};s.strokeStyle="rgba(255,255,255,.75)",s.lineWidth=.035,s.setLineDash([.24,.2]);for(let l of e.lines)s.beginPath(),s.moveTo(l[0],l[1]),s.lineTo(l[2],l[3]),s.stroke();s.setLineDash([]),s.fillStyle="rgba(255,255,255,.82)";for(let l of e.zebra){let h=Math.round(l[2]/.17);for(let d=0;d<h;d++)s.fillRect(l[0]+(d+.25)*l[2]/h,l[1],l[2]/h*.5,l[3])}if(s.save(),s.fillStyle="rgba(255,255,255,.78)",s.font='900 60px "Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP",sans-serif',s.textAlign="center",e.zebra.forEach((l,h)=>{let d=l[1]+l[3]+.1,u=l[2]/2;l[1]+l[3]>Rt-.8||(s.fillRect(l[0]+.08,d,u-.12,.06),h%2===0&&(s.save(),s.translate(l[0]+u/2,d+.16),s.scale(.0034,.0062),["止","ま","れ"].forEach((p,g)=>s.fillText(p,0,48+g*58)),s.restore()))}),s.restore(),e.train){let l=e.train.y;s.fillStyle=t.lit?"#3b3440":"#8a7a6a",s.fillRect(-.3,l-.38,ht+.6,.76),s.fillStyle="rgba(0,0,0,.35)";for(let h=-.2;h<ht+.2;h+=.17)s.fillRect(h,l-.3,.07,.6);s.fillStyle="#c9ccd4",s.fillRect(-.3,l-.2,ht+.6,.035),s.fillRect(-.3,l+.165,ht+.6,.035),s.fillStyle="#ffcf33",s.fillRect(-.3,l-.47,ht+.6,.05),s.fillRect(-.3,l+.42,ht+.6,.05)}for(let l of e.balls){let h=l.amp+l.r,d=l.dir[1]?[l.x-l.r,l.y-h,l.r*2,h*2]:[l.x-h,l.y-l.r,h*2,l.r*2];s.fillStyle="rgba(255,190,30,.2)",o(...d,l.r),s.fill(),s.setLineDash([.12,.1]),s.lineWidth=.05,s.strokeStyle="rgba(255,200,40,.9)",s.stroke(),s.setLineDash([])}for(let l of e.winds){s.fillStyle="rgba(160,220,255,.13)",o(l.x,l.y,l.w,l.d,.2),s.fill(),s.strokeStyle="rgba(190,232,255,.55)",s.lineWidth=.05;for(let h=l.x+.4;h<l.x+l.w-.2;h+=.8)for(let d=l.y+.35;d<l.y+l.d;d+=.55){let[u,p]=l.dir;s.beginPath(),s.moveTo(h-u*.1-p*.1,d-p*.1-u*.1),s.lineTo(h+u*.1,d+p*.1),s.lineTo(h-u*.1+p*.1,d-p*.1+u*.1),s.stroke()}}s.filter="none";for(let[l,h]of[[.2,.1],[.13,.12],[.07,.14]]){s.fillStyle=`rgba(20,16,30,${h})`;for(let d of e.blocks)o(d[0]-l,d[1]-l,d[2]+l*2,d[3]+l*2,.12),s.fill()}for(let l of e.blocks)s.fillStyle=t.walk,o(l[0],l[1],l[2],l[3],.07),s.fill();for(let l of e.water)s.strokeStyle=t.walk,s.lineWidth=.16,s.strokeRect(l[0]-.06,l[1]-.06,l[2]+.12,l[3]+.12);for(let l of e.holes)for(let d=0;d<22;d++)s.beginPath(),s.arc(l[0],l[1],l[2]+.1,d/22*6.2832,(d+1.02)/22*6.2832),s.arc(l[0],l[1],l[2]-.02,(d+1.02)/22*6.2832,d/22*6.2832,!0),s.fillStyle=d%2?"#2a2a2e":"#ffc928",s.fill();for(let l of e.subways)for(let[h,d]of[[l.a,0],[l.b,1]])s.beginPath(),s.arc(h[0],h[1],.6,0,7),s.fillStyle="#fff",s.fill(),s.beginPath(),s.arc(h[0],h[1],.53,0,7),s.fillStyle=l.col,s.fill(),d&&(s.beginPath(),s.arc(h[0],h[1],.36,0,7),s.fillStyle="#fff",s.fill(),s.fillStyle=l.col,s.save(),s.translate(h[0],h[1]),s.rotate(Math.atan2(l.out[1],l.out[0])),s.beginPath(),s.moveTo(.24,0),s.lineTo(-.12,-.2),s.lineTo(-.12,.2),s.fill(),s.restore());for(let l of e.cracks)s.strokeStyle="#ffc928",s.lineWidth=.06,s.setLineDash([.16,.12]),s.strokeRect(l[0]-.04,l[1]-.04,l[2]+.08,l[3]+.08),s.setLineDash([]);let c=(l,h,d,u,p)=>{s.beginPath(),s.arc(l,h,d,0,7),s.lineWidth=p,s.strokeStyle=u,s.stroke()};{let[l,h]=e.goal;s.beginPath(),s.arc(l,h,.82,0,7),s.fillStyle="#f5efe2",s.fill(),s.beginPath(),s.arc(l,h,.62,0,7),s.fillStyle="#e8432f",s.fill(),s.beginPath(),s.arc(l,h,.4,0,7),s.fillStyle="#f5efe2",s.fill(),s.beginPath(),s.arc(l,h,.2,0,7),s.fillStyle="#e8432f",s.fill()}return c(e.start[0],e.start[1],.52,"rgba(255,255,255,.7)",.05),s.restore(),n}function e1(e,t){let[a,n]=gt(ht*48+19.5,Rt*48+19.5);n.fillStyle="#000",n.fillRect(0,0,a.width,a.height),n.translate(9.75,9.75),n.scale(48,48),n.globalCompositeOperation="lighter";let s=(o,c,l,h)=>{let d=n.createRadialGradient(o,c,0,o,c,l);d.addColorStop(0,h),d.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=d,n.fillRect(o-l,c-l,l*2,l*2)};for(let o of e.blocks){for(let c=o[0]+.3;c<o[0]+o[2];c+=.9)s(c,o[1]+o[3]+.16,.75,"rgba(255,178,92,.62)"),s(c+.3,o[1]-.12,.6,"rgba(255,170,90,.4)");for(let c=o[1]+.3;c<o[1]+o[3];c+=.9)s(o[0]-.1,c,.6,"rgba(255,150,120,.4)"),s(o[0]+o[2]+.1,c,.6,"rgba(150,170,255,.42)")}for(let o of e.holes)for(let l=0;l<22;l+=2)n.beginPath(),n.arc(o[0],o[1],o[2]+.1,l/22*6.2832,(l+1)/22*6.2832),n.arc(o[0],o[1],o[2]-.02,(l+1)/22*6.2832,l/22*6.2832,!0),n.fillStyle="rgba(255,190,30,.75)",n.fill();{let[o,c]=e.goal;n.globalCompositeOperation="source-over";for(let[l,h]of[[.82,"#8a7a5c"],[.62,"#a02a18"],[.4,"#8a7a5c"],[.2,"#a02a18"]])n.beginPath(),n.arc(o,c,l,0,7),n.fillStyle=h,n.fill()}return a}function Cu(e){let t=$_[e.time],i=oi(e.seed),r=new L.Group,a=!!t.lit,n=(E,U)=>e.blocks.some(F=>E>F[0]&&E<F[0]+F[2]&&U>F[1]&&U<F[1]+F[3]),s={},o=E=>s[E]||(s[E]=new Cr),c=o("plain"),l=o("glow"),h=E=>E[i()*E.length|0],d=new L.Shape,u=.2;d.moveTo(-u,-u),d.lineTo(ht+u,-u),d.lineTo(ht+u,Rt+u),d.lineTo(-u,Rt+u),d.closePath();for(let E of e.holes){let U=new L.Path;U.absarc(E[0],E[1],E[2],0,Math.PI*2,!0),d.holes.push(U)}for(let E of e.water){let U=new L.Path,F=Math.max(-u+.01,E[0]-(E[0]<=0?.19:0)),se=Math.min(ht+u-.01,E[0]+E[2]+(E[0]+E[2]>=ht?.19:0));U.moveTo(F,E[1]),U.lineTo(F,E[1]+E[3]),U.lineTo(se,E[1]+E[3]),U.lineTo(se,E[1]),U.closePath(),d.holes.push(U)}for(let E of e.subways){let U=new L.Path;U.absarc(E.a[0],E.a[1],.42,0,Math.PI*2,!0),d.holes.push(U)}for(let E of e.cracks){let U=new L.Path;U.moveTo(E[0],E[1]),U.lineTo(E[0],E[1]+E[3]),U.lineTo(E[0]+E[2],E[1]+E[3]),U.lineTo(E[0]+E[2],E[1]),U.closePath(),d.holes.push(U)}let p=new L.ShapeGeometry(d,40),g=p.attributes.position,S=p.attributes.uv,m=p.attributes.normal,f=26/128;for(let E=0;E<g.count;E++){let U=g.getX(E),F=g.getY(E);g.setXYZ(E,U,0,F),m.setXYZ(E,0,1,0),S.setXY(E,(U+f)/(ht+2*f),1-(F+f)/(Rt+2*f))}let x=p.index.array;for(let E=0;E<x.length;E+=3)[x[E],x[E+1]]=[x[E+1],x[E]];let R=new L.MeshLambertMaterial({map:vt(Q_(e,t,i)),normalMap:r1(),normalScale:new L.Vector2(.55,.55)});R.normalMap.repeat.set(ht*1.1,Rt*1.1),a&&(R.emissiveMap=vt(e1(e,i)),R.emissive=Ce("#fff"),R.emissiveIntensity=.8);let v=new L.Mesh(p,R);v.receiveShadow=!0,r.add(v);{let E=new L.CylinderGeometry(1,.94,1.5,40,6,!0),U=[],F=E.attributes.position,se=["#120d12","#1c1418","#2f2020","#4d3226","#7a4f33","#9a6a45","#5c5a60"].map(Ce);for(let B=0;B<F.count;B++){let ce=se[Math.round((F.getY(B)/1.5+.5)*6)];U.push(ce.r,ce.g,ce.b)}E.setAttribute("color",new L.Float32BufferAttribute(U,3));let A=new L.MeshBasicMaterial({vertexColors:!0,side:L.BackSide}),k=new L.MeshBasicMaterial({color:"#0b080c"});a&&(A.color=Ce("#8c86b8"));for(let B of e.holes){let ce=new L.Mesh(E,A);ce.scale.set(B[2],1,B[2]),ce.position.set(B[0],-.75,B[1]);let ve=new L.Mesh(new L.CylinderGeometry(B[2],B[2],.02,24),k);ve.position.set(B[0],-1.49,B[1]),r.add(ce,ve)}}for(let E of e.subways){let U=new L.Mesh(new L.CylinderGeometry(.42,.36,1.5,32,1,!0),new L.MeshBasicMaterial({color:E.col,side:L.BackSide})),F=new L.Mesh(new L.CylinderGeometry(.42,.42,.02,24),new L.MeshBasicMaterial({color:"#0d1226"}));U.position.set(E.a[0],-.75,E.a[1]),F.position.set(E.a[0],-1.2,E.a[1]),r.add(U,F);for(let se=0;se<4;se++){let A=new L.Mesh(new L.RingGeometry(.3-se*.02,.42,28).rotateX(-Math.PI/2),new L.MeshBasicMaterial({color:Ce(E.col).multiplyScalar(.85-se*.18)}));A.position.set(E.a[0],-.2-se*.24,E.a[1]),r.add(A)}}let T=Ce(a?"#1b1830":"#2c1d1a"),C=[];for(let E of e.cracks){let[U,F,se,A]=E,k=-1.5;c.quad([U,k,F],[U+se,k,F],[U+se,0,F],[U,0,F],[0,0,1],Ce("#6b4a38")),c.quad([U,k,F+A],[U,k,F],[U,0,F],[U,0,F+A],[1,0,0],Ce("#57392c")),c.quad([U+se,k,F],[U+se,k,F+A],[U+se,0,F+A],[U+se,0,F],[-1,0,0],Ce("#57392c")),c.quad([U,k,F+A],[U+se,k,F+A],[U+se,k,F],[U,k,F],[0,1,0],T)}if(e.cracks.length){let E=new L.MeshLambertMaterial({map:c1(t.road)}),U=new L.MeshLambertMaterial({color:"#4a4348"});for(let F of e.cracks)for(let se=0;se<F[4]*F[5];se++){let A=F[2]/F[4],k=F[3]/F[5],B=new L.Mesh(new L.BoxGeometry(A-.025,.1,k-.025),[U,U,E,U,U,U]);B.position.set(F[0]+(se%F[4]+.5)*A,-.05,F[1]+((se/F[4]|0)+.5)*k),B.receiveShadow=!0,B.x0=B.position.x,C.push(B),r.add(B)}}let P=[];for(let E of e.water){let U=E[2]+.4,F=E[0]-.2,se=new L.Mesh(new L.PlaneGeometry(U,E[3]+.1).rotateX(-Math.PI/2),P[0]?P[0].material:new L.MeshStandardMaterial({color:"#1f7fae",roughness:.12,metalness:.35,normalMap:a1(),normalScale:new L.Vector2(.5,.5),map:t1()}));se.position.set(F+U/2,-.34,E[1]+E[3]/2),se.receiveShadow=!0;{let k=se.geometry.attributes.uv;for(let B=0;B<k.count;B++)k.setXY(B,k.getX(B)*U/1.6,k.getY(B)*E[3]/1.6)}P.push(se),r.add(se);let A=Ce("#a39a8c");if(c.quad([F,-.5,E[1]],[F+U,-.5,E[1]],[F+U,0,E[1]],[F,0,E[1]],[0,0,1],A),E[0]>0&&c.quad([E[0],-.5,E[1]+E[3]],[E[0],-.5,E[1]],[E[0],0,E[1]],[E[0],0,E[1]+E[3]],[1,0,0],yt(A,.8)),E[0]+E[2]<ht){let k=E[0]+E[2];c.quad([k,-.5,E[1]],[k,-.5,E[1]+E[3]],[k,0,E[1]+E[3]],[k,0,E[1]],[-1,0,0],yt(A,.8))}}if(e.ramps.length){let[E,U]=gt(128,128);U.fillStyle="#ffc928",U.fillRect(0,0,128,128),U.strokeStyle="#2a2a2e",U.lineWidth=17;for(let A of[22,66,110])U.beginPath(),U.moveTo(12,A+30),U.lineTo(64,A-6),U.lineTo(116,A+30),U.stroke();let F=new L.MeshLambertMaterial({map:vt(E),side:L.DoubleSide}),se=new L.MeshLambertMaterial({color:"#c9861a",side:L.DoubleSide});for(let A of e.ramps){let k=A.dir[1]!==0,B=k?A.w:A.d,ce=k?A.d:A.w,ve=new L.Group,le=.3,be=new L.BufferGeometry,Fe=-B/2,lt=B/2,We=ce/2;be.setAttribute("position",new L.Float32BufferAttribute([Fe,.012,We,lt,.012,We,lt,le,-We,Fe,.012,We,lt,le,-We,Fe,le,-We],3)),be.setAttribute("uv",new L.Float32BufferAttribute([0,0,1,0,1,1,0,0,1,1,0,1],2)),be.computeVertexNormals();let Ft=new L.BufferGeometry;Ft.setAttribute("position",new L.Float32BufferAttribute([Fe,0,We,Fe,le,-We,Fe,0,-We,lt,0,We,lt,0,-We,lt,le,-We,Fe,0,-We,Fe,le,-We,lt,le,-We,Fe,0,-We,lt,le,-We,lt,0,-We],3)),Ft.computeVertexNormals();let ii=new L.Mesh(be,F),hn=new L.Mesh(Ft,se);ii.receiveShadow=ii.castShadow=hn.castShadow=!0,ve.add(ii,hn),ve.position.set(A.x+A.w/2,0,A.y+A.d/2),ve.rotation.y=Math.atan2(-A.dir[0],-A.dir[1]),r.add(ve)}}let _=e.draws.map(E=>{let U=ce=>{let ve=new L.Group,le=new L.Mesh(new L.BoxGeometry(E.w-.04,.07,E.d/2-.01),new L.MeshLambertMaterial({color:"#c0503c"})),be=new L.Mesh(new L.BoxGeometry(E.w-.2,.01,E.d/2-.02),new L.MeshLambertMaterial({color:"#8b8790"}));return le.position.set(0,-.035,ce*E.d/4),be.position.set(0,.006,ce*E.d/4),le.castShadow=le.receiveShadow=be.receiveShadow=!0,ve.add(le,be),ve.position.set(E.x+E.w/2,0,ce>0?E.y:E.y+E.d),r.add(ve),ve},F=U(1),se=U(-1),A=new L.Mesh(new L.CylinderGeometry(.44,.5,.06,32),new L.MeshLambertMaterial({color:"#33303a"})),k=new L.Mesh(new L.CylinderGeometry(.34,.34,.07,32),new L.MeshLambertMaterial({color:"#c0503c",emissive:"#ff4a2a",emissiveIntensity:.4})),B=new L.Mesh(new L.RingGeometry(.5,.62,40).rotateX(-Math.PI/2),new L.MeshBasicMaterial({color:"#ffe27a"}));return A.position.set(E.btn[0],.02,E.btn[1]),k.position.set(E.btn[0],.06,E.btn[1]),B.position.set(E.btn[0],.02,E.btn[1]),r.add(A,k,B),{a:F,b:se,cap:k,arc:B}}),b=e.balls.map(E=>{let F=new L.MeshLambertMaterial({color:"#f2b01e"}),se=new L.MeshStandardMaterial({color:"#4a4e5a",roughness:.3,metalness:.8}),A=new L.Mesh(new L.SphereGeometry(E.r,28,20),se),k=new L.Mesh(new L.CylinderGeometry(.018,.018,1,6),new L.MeshLambertMaterial({color:"#2a2a2e"})),B=E.from,ce=Math.hypot(B[0]-E.x,B[1]-E.y)+.5,ve=new L.Mesh(new L.BoxGeometry(.13,2.9+.15,.13),F),le=new L.Mesh(new L.BoxGeometry(.1,.1,ce),F);ve.position.set(B[0],2.9/2,B[1]),le.position.set((B[0]+E.x)/2,2.9,(B[1]+E.y)/2+(B[1]<E.y?-.2:.2));for(let be of[A,ve,le,k])be.castShadow=!0,r.add(be);return{o:A,rope:k,y:2.9}}),X=e.lamps.map(E=>{let U=new L.Mesh(new L.CylinderGeometry(.4,.46,.06,32),new L.MeshLambertMaterial({color:"#20243f"})),F=new L.Mesh(new L.CylinderGeometry(.3,.3,.08,32),new L.MeshBasicMaterial({color:"#39e0ff"})),se=new L.Mesh(new L.PlaneGeometry(2.4,2.4).rotateX(-Math.PI/2),new L.MeshBasicMaterial({map:i1(),color:"#39e0ff",transparent:!0,depthWrite:!1,blending:L.AdditiveBlending}));return U.position.set(E[0],.02,E[1]),F.position.set(E[0],.05,E[1]),se.position.set(E[0],.03,E[1]),r.add(U,F,se),{b:F,h:se}}),G=e.winds.map(E=>{let F=new L.InstancedMesh(new L.PlaneGeometry(.75,.03).rotateX(-Math.PI/2),new L.MeshBasicMaterial({color:"#e8f7ff",transparent:!0,opacity:0,depthWrite:!1}),26);return F.frustumCulled=!1,F.renderOrder=4,F.seeds=Array.from({length:26},()=>[i(),i(),.15+i()*.9,.7+i()*.7]),r.add(F),F}),H=e.kaiju?h1():null;H&&r.add(H.g,H.x);let{trees:D,people:V,posts:Z,wires:oe}=Eu(e,t,oi(e.seed*7+1),s,a,n,ht,Rt);for(let E of e.water)for(let U of[E[1]-.07,E[1]+E[3]+.07])for(let F=Math.max(.1,E[0]+.1);F<Math.min(ht,E[0]+E[2]);F+=.5)i()<.8&&D.push([F,U,.62]);for(let E of e.tanks){let U=new L.Mesh(new L.SphereGeometry(E[2],28,18),new L.MeshStandardMaterial({color:a?"#5fd8d0":"#6fc4a8",roughness:.28,metalness:.25}));a&&(U.material.emissive=Ce("#1d6f72")),U.position.set(E[0],E[2]*.92,E[1]),U.castShadow=U.receiveShadow=!0;let F=new L.Mesh(new L.CylinderGeometry(E[2]*1,E[2]*1,.07,28),new L.MeshLambertMaterial({color:"#f5efe2"}));F.position.set(E[0],E[2]*.92,E[1]),E.mesh=U,r.add(U,F);for(let se=0;se<6;se++){let A=se*1.047+.5;c.box(E[0]+Math.cos(A)*E[2]*.8-.025,0,E[1]+Math.sin(A)*E[2]*.8-.025,.05,E[2]*.8,.05,Ce("#e9e6dc"))}}{let[E,U]=gt(256,64);U.fillStyle="#c98f56",U.fillRect(0,0,256,64);for(let B=0;B<46;B++){U.strokeStyle=i()<.5?"rgba(90,48,18,.22)":"rgba(255,225,180,.2)",U.lineWidth=.6+i()*1.6;let ce=i()*64;U.beginPath(),U.moveTo(0,ce),U.bezierCurveTo(80,ce+i()*8-4,170,ce+i()*8-4,256,ce),U.stroke()}let F=vt(E,!0),se=new L.MeshLambertMaterial({map:F});a&&(se.color=Ce("#b8a4c8"));let A=.36,k=1.15;for(let[B,ce,ve,le]of[[-A,-A,ht+2*A,A],[-A,Rt,ht+2*A,A],[-A,0,A,Rt],[ht,0,A,Rt]]){let be=new L.BoxGeometry(ve,k,le),Fe=be.attributes.uv;for(let We=0;We<Fe.count;We++){let Ft=ve>le?ve:le;Fe.setXY(We,ve>le?Fe.getX(We)*Ft/2.2:Fe.getY(We)*Ft/2.2,ve>le?Fe.getY(We):Fe.getX(We))}let lt=new L.Mesh(be,se);lt.position.set(B+ve/2,.34-k/2,ce+le/2),lt.castShadow=lt.receiveShadow=!0,r.add(lt)}}let O=yu(e.time,t.dir),J=new L.Mesh(new L.SphereGeometry(60,48,24),new L.MeshBasicMaterial({map:O.t,side:L.BackSide,depthWrite:!1,fog:!1}));J.position.set(ht/2,.4,Rt/2),J.renderOrder=-1,J.visible=!1,r.add(J);let q=new L.Mesh(new L.PlaneGeometry(160,160).rotateX(-Math.PI/2),new L.MeshLambertMaterial({color:t.desk}));q.position.set(ht/2,-1.6,Rt/2),q.receiveShadow=!0,r.add(q);let K=new L.MeshLambertMaterial({vertexColors:!0}),Q=new L.MeshBasicMaterial({vertexColors:!0}),ye={plain:()=>K,glow:()=>Q,shop:()=>Su(a),sign:()=>xu(a),roof:n1,walk:s1};for(let E in s)if(s[E].p.length){let U=s[E].mesh((ye[E]||(()=>vu(E,a)))());(E==="glow"||E==="sign"||E==="walk")&&(U.castShadow=!1),r.add(U)}let ue=new L.Matrix4,Ne=new L.Quaternion,Se=new L.Vector3,W=new L.Vector3,te=new L.Vector3(0,1,0),re=new L.MeshLambertMaterial({vertexColors:!0}),de=(E,U,F,se)=>{let A=U.length;if(!A)return null;let k=new L.InstancedMesh(E,re,A);return U.forEach((B,ce)=>{F(B),k.setMatrixAt(ce,ue),se&&k.setColorAt(ce,se(B,ce))}),k.castShadow=k.receiveShadow=!0,k.frustumCulled=!1,r.add(k),k},_e=(a?["#3f6b5c","#4a7a66","#375c58"]:["#6fa648","#86b956","#5b9440","#a3c25e","#7fa03c"]).map(Ce),me=(a?["#8a8fc0","#c08aa0","#9ab0c8","#c8b890"]:["#e8432f","#2f7fc2","#f0b429","#f4f4ee","#3a9a6a","#33383f","#e58fb0","#8a6a4a"]).map(Ce);if(de(Tu(),D,E=>ue.compose(Se.set(E[0],E[3]||.035,E[1]),Ne.setFromAxisAngle(te,E[0]*40),W.set(E[2],E[2]*1.1,E[2])),()=>h(_e)),de(Au(),Z,E=>ue.compose(Se.set(E[0],.04,E[1]),Ne.setFromAxisAngle(te,E[2]),W.set(1,1,1))),a&&Z.length){let E=new L.InstancedMesh(new L.SphereGeometry(.02,8,6),new L.MeshBasicMaterial({color:"#ffdf9a"}),Z.length);Z.forEach((U,F)=>{ue.makeTranslation(U[0]+Math.sin(U[2])*.1,.515,U[1]+Math.cos(U[2])*.1),E.setMatrixAt(F,ue)}),E.frustumCulled=!1,r.add(E)}let je=de(wu(),V,E=>ue.compose(Se.set(E[0],.04,E[1]),Ne.setFromAxisAngle(te,E[2]),W.set(1,1,1)),()=>h(me));if(je&&(je.castShadow=!1),V.forEach(E=>{E.jump=0}),oe.length){let E=new L.BufferGeometry;E.setAttribute("position",new L.Float32BufferAttribute(oe,3)),r.add(new L.LineSegments(E,new L.LineBasicMaterial({color:a?"#0d1024":"#3a3a40",transparent:!0,opacity:.8})))}let Ee=new L.Group;{let E=(U,F,se,A,k)=>{let B=new L.Mesh(U,new L.MeshBasicMaterial({map:o1(),color:F,transparent:!0,opacity:se,side:L.DoubleSide,depthWrite:!1}));B.position.set(A,.15,k),B.renderOrder=3,Ee.add(B)};for(let U of e.holes)E(new L.CylinderGeometry(U[2]+.07,U[2]+.07,.3,32,1,!0),"#ffc928",.95,U[0],U[1]);for(let U of e.subways)E(new L.CylinderGeometry(.56,.56,.3,32,1,!0).scale(1,1.6,1),U.col,.95,...U.a);for(let U of e.draws)E(new L.CylinderGeometry(.5,.5,.3,32,1,!0).scale(1,2,1),"#ff5a3c",.8,...U.btn);for(let U of e.lamps)E(new L.CylinderGeometry(.42,.42,.3,32,1,!0).scale(1,3.2,1),"#39e0ff",.7,...U);r.add(Ee)}let fe=[],Je=0,nt=Phys.make(e,BOARD);for(;fe.length<e.cars&&Je++<900;){let E=h(e.lines),U=i(),F=Math.abs(E[3]-E[1])>Math.abs(E[2]-E[0]),se=i()<.5?-1:1,A=E[0]+(E[2]-E[0])*U+(F?se*.3:0),k=E[1]+(E[3]-E[1])*U+(F?0:se*.3);e.cracks.some(B=>nt.hit(A,k,.22,{x:B[0],y:B[1],w:B[2],h:B[3]}))||e.subways.some(B=>[B.a,B.b].some(ce=>Math.hypot(A-ce[0],k-ce[1])<.8))||e.ramps.some(B=>nt.hit(A,k,.4,{x:B.x,y:B.y,w:B.w,h:B.d}))||[...e.lamps,...e.draws.map(B=>B.btn)].some(B=>Math.hypot(A-B[0],k-B[1])<.8)||A<.3||A>ht-.3||k<.3||k>Rt-.3||e.train&&Math.abs(k-e.train.y)<.7||nt.solid.some(B=>nt.hit(A,k,.24,B))||e.holes.some(B=>Math.hypot(A-B[0],k-B[1])<B[2]+.3)||e.water.some(B=>nt.hit(A,k,.25,{x:B[0],y:B[1],w:B[2],h:B[3]}))||[e.start,e.goal].some(B=>Math.hypot(A-B[0],k-B[1])<1.05)||e.tanks.some(B=>Math.hypot(A-B[0],k-B[1])<B[2]+.3)||fe.some(B=>Math.hypot(A-B.x,k-B.y)<.6)||e.buses.some(B=>Math.abs(k-B.a[1])<.5&&Math.abs(A-(B.a[0]+B.b[0])/2)<2.6)||fe.push({x:A,y:k,a:F?Math.PI/2:0,h:0,vx:0,vy:0,va:0,vh:0,sd:se,col:Ce(h(["#ffffff","#e8432f","#2f7fc2","#f0b429","#f5f5f0","#3b4048","#59b0a0"]))})}let xe=new L.InstancedMesh(Ru(),new L.MeshStandardMaterial({vertexColors:!0,roughness:.35,metalness:.15}),Math.max(1,fe.length));fe.forEach((E,U)=>xe.setColorAt(U,E.col)),xe.castShadow=!0,xe.frustumCulled=!1,fe.length&&r.add(xe);let Re=new L.MeshLambertMaterial({color:"#2a2a2e"}),Pe=new L.MeshLambertMaterial({color:"#34424f"});a&&(Pe.emissive=Ce("#ffd58a"),Pe.emissiveIntensity=.9);let Ge=(E,U,F,se,A)=>{let k=new L.MeshLambertMaterial({color:E==="train"?"#b9c0cc":"#f4efe4"}),B=bu(E,U,a),ce=new L.Mesh(new L.BoxGeometry(F,se,A),[xl(E,U),xl(E,U),k,k,B,B]);return ce.position.y=se/2+.012,ce.castShadow=!0,ce},tt=e.buses.map((E,U)=>{let F=new L.Group,se=Math.max(E.w,E.d),A=Math.min(E.w,E.d),k=e.time==="night"?"truck":"bus",B=Ge(k,["#e8432f","#2a8a7a"][U%2],se,.4,A);F.add(B);for(let ce of[-.25,.22]){let ve=new L.Mesh(new L.BoxGeometry(se*.22,.035,A*.5),Re);ve.position.set(ce*se,.42,0),ve.castShadow=!0,F.add(ve)}return E.d>E.w&&(F.rotation.y=Math.PI/2),r.add(F),F}),N=null,ut=[];if(e.train){let E=e.train;N=new L.Group;let U=3,F=E.len/U;for(let k=0;k<U;k++){let B=Ge("train","#1fa86a",F-.06,.5,E.d);B.position.x=F*(k+.5),N.add(B);for(let ce of[-.3,.3]){let ve=new L.Mesh(new L.BoxGeometry(F*.24,.04,E.d*.55),Re);ve.position.set(F*(k+.5+ce),.53,0),N.add(ve)}}let se=new L.Mesh(new L.BoxGeometry(.02,.07,E.d*.8),new L.MeshBasicMaterial({color:"#fff6cf"}));se.position.set(E.len-.02,.16,0),N.add(se),r.add(N);for(let k of[E.y-.62,E.y+.62])for(let B of e.gates||[.12,1.64,4.47,5.68,8.86]){if(n(B,k))continue;let ce=new L.Mesh(new L.CylinderGeometry(.02,.02,.4,6),new L.MeshLambertMaterial({color:"#ddd"}));ce.position.set(B,.2,k);let ve=new L.Mesh(new L.SphereGeometry(.045,16,12),new L.MeshBasicMaterial({color:"#551018"}));ve.position.set(B,.43,k),ut.push(ve),r.add(ce,ve)}let A=new L.Mesh(new L.PlaneGeometry(ht,.84).rotateX(-Math.PI/2),new L.MeshBasicMaterial({color:"#ff2b3f",transparent:!0,opacity:0,depthWrite:!1}));A.position.set(ht/2,.012,E.y),ut.line=A,r.add(A)}let De=(()=>{let[E,U]=gt(8,128),F=U.createLinearGradient(0,0,0,128);return F.addColorStop(0,"rgba(255,255,255,0)"),F.addColorStop(1,"rgba(255,255,255,1)"),U.fillStyle=F,U.fillRect(0,0,8,128),vt(E)})(),Ve=new L.Mesh(new L.CylinderGeometry(.86,.8,1.5,32,1,!0),new L.MeshBasicMaterial({map:De,color:a?"#ffd58a":"#fff3c4",transparent:!0,opacity:.5,side:L.DoubleSide,depthWrite:!1,blending:L.AdditiveBlending}));Ve.position.set(e.goal[0],.75,e.goal[1]),Ve.renderOrder=3,r.add(Ve);let w=e.checks.map(E=>{let U=new L.Mesh(new L.RingGeometry(.44,.54,36).rotateX(-Math.PI/2),new L.MeshBasicMaterial({color:"#ffffff",transparent:!0,opacity:.75,depthWrite:!1}));return U.position.set(E[0],.014,E[1]),r.add(U),U}),M=new L.Mesh(new L.CylinderGeometry(.84,.84,.34,36,1,!0),new L.MeshBasicMaterial({map:l1(),transparent:!0,opacity:.9,side:L.DoubleSide,depthWrite:!1}));M.position.set(e.goal[0],.17,e.goal[1]),M.renderOrder=3,r.add(M);let I=1,$=0,ne=new L.DirectionalLight(t.sun,t.sunI);ne.position.set(ht/2+t.dir[0],t.dir[1],Rt/2+t.dir[2]),ne.target.position.set(ht/2,0,Rt/2),ne.castShadow=!0,ne.shadow.mapSize.set(2048,2048),Object.assign(ne.shadow.camera,{left:-8.4,right:8.4,top:8.4,bottom:-8.4,near:1,far:30}),ne.shadow.bias=-6e-4,ne.shadow.normalBias=.02,r.add(ne,ne.target,new L.HemisphereLight(...t.hemi));let he=Ce("#39e0ff"),Me=Ce("#ff2b3f"),z=Ce("#551018"),ge=Ce("#ffd23e"),Te=Ce("#ffffff");return{group:r,cars:fe,live:(E,U)=>{if(fe.forEach((F,se)=>{Ne.setFromAxisAngle(te,-F.a);let A=F.h<-1.3?0:1;ue.compose(Se.set(F.x,.005+F.h,F.y),Ne,W.set(A,A,A)),xe.setMatrixAt(se,ue)}),xe.instanceMatrix.needsUpdate=!0,je){let F=!1;V.forEach((se,A)=>{let k=se[0]-E.b.x,B=se[1]-E.b.y;if(k*k+B*B<1.5&&se.jump<=0&&(se.jump=.34+A%5*.03),se.jump>0){se.jump-=.0166;let ve=Math.max(0,Math.sin(se.jump*9.2))*.05;ue.compose(Se.set(se[0],.04+ve,se[1]),Ne.setFromAxisAngle(te,Math.atan2(-k,-B)),W.set(1,1,1)),je.setMatrixAt(A,ue),F=!0}}),F&&(je.instanceMatrix.needsUpdate=!0)}if(E.buses.forEach((F,se)=>tt[se].position.set(F.x,0,F.y)),N){N.visible=E.train.on,N.position.set(E.train.x,0,E.train.y);let F=E.train.warn;ut.forEach((se,A)=>se.material.color.copy(F&&(U*3+A)%2<1?Me:z)),ut.line.material.opacity=F?.16+.12*Math.sin(U*9):0}if(w.forEach((F,se)=>{F.material.color.copy(se===E.check?ge:Te),F.material.opacity=se===E.check?1:.6}),I+=((E.open?0:1)-I)*.12,M.visible=I>.02,M.scale.set(1,Math.max(.01,I),1),M.rotation.y=U*.4,Ve.material.opacity=E.open?.42+.12*Math.sin(U*2.4):.06,E.tiles.forEach((F,se)=>{let A=C[se],k=F.t>=0&&F.h===0;A.visible=F.h>-1.45,A.position.y=-.05+F.h-(k?.03:0),A.position.x=A.x0+(k?Math.sin(U*70+se)*.012:0),A.rotation.x=F.h*-.35,A.rotation.z=F.h*.22}),E.draws.forEach((F,se)=>{let A=_[se],k=(1-F.k)*1.25;A.a.rotation.x=-k,A.b.rotation.x=k,A.cap.position.y=F.left>0?.03:.06;let B=F.left/F.sec;A.arc.visible=B>0,A.arc.geometry.setDrawRange(0,Math.ceil(40*B)*6),A.cap.material.emissiveIntensity=F.left>0?.1:.5+.35*Math.sin(U*5)}),E.balls.forEach((F,se)=>{let A=b[se],k=F.r+.06+.42*(1-Math.cos(F.off*1.1));A.o.position.set(F.px,k,F.py),Se.set(F.x-F.px,A.y-k,F.y-F.py);let B=Se.length();A.rope.scale.y=B,A.rope.position.set((F.x+F.px)/2,(A.y+k)/2,(F.y+F.py)/2),A.rope.quaternion.setFromUnitVectors(te,Se.normalize())}),E.winds.forEach((F,se)=>{let A=G[se];if(A.material.opacity=F.now*(Ee.visible?.5:.75),F.now){let[k,B]=F.dir;Ne.setFromAxisAngle(te,Math.atan2(-B,k)),A.seeds.forEach((ce,ve)=>{let le=(ce[0]+U*ce[3]*1.5*(k?1/F.w:1/F.d)*2.2)%1,be=k?[k>0?le:1-le,ce[1]]:[ce[1],B>0?le:1-le];ue.compose(Se.set(F.x+be[0]*F.w,ce[2]*(Ee.visible?.7:1),F.y+be[1]*F.d),Ne,W.set(Ee.visible?.7:1,1,Ee.visible?.35:1)),A.setMatrixAt(ve,ue)}),A.instanceMatrix.needsUpdate=!0}}),e.lamps.length){let F=E.lit.filter(Boolean).length/E.lit.length;$+=(F-$)*.06;for(let se in Lr)se.endsWith("N")&&!Lr[se].keepOn&&(Lr[se].emissiveIntensity=(se==="signN"||se==="shopN"?.06:.1)+1*$);R.emissiveIntensity=.28+.6*$,Q.color.setScalar(.15+.85*$),X.forEach((se,A)=>{se.b.material.color.copy(E.lit[A]?ge:he),se.h.material.color.copy(E.lit[A]?ge:he),se.h.material.opacity=E.lit[A]?.35:.6+.35*Math.sin(U*4+A)})}if(H&&H.live(E.kaiju,U,E.fires),P[0]){let F=P[0].material;F.map.offset.x=U*.02,F.normalMap.offset.set(U*.035,U*.02)}e.tanks.forEach(F=>{let se=F.hitAt?Math.max(0,.22-(E.clock-F.hitAt)):0,A=1+se*.5;F.mesh.scale.set(A,2-A,A)})},dispose:()=>r.traverse(E=>{E.geometry&&E.geometry.dispose();for(let U of[].concat(E.material||[]))if(!Object.values(Lr).includes(U)){for(let F of["map","emissiveMap"])U[F]&&U[F].dispose();U.dispose()}E.shadow&&E.shadow.map&&E.shadow.dispose()}),sky:t.sky,sun:ne,night:a,near:E=>{Ee.visible=J.visible=E},dome:J,low:O.low}}function t1(){let[e,t]=gt(128,128),i=oi(9);t.fillStyle="#e4f4fa",t.fillRect(0,0,128,128),t.strokeStyle="#ffffff",t.lineWidth=2;for(let r=0;r<26;r++){let a=i()*128,n=i()*128,s=8+i()*22;t.globalAlpha=.35+i()*.5,t.beginPath(),t.moveTo(a,n),t.quadraticCurveTo(a+s/2,n-3,a+s,n),t.stroke()}return vt(e,!0)}var i1=ur(()=>{let[e,t]=gt(64,64),i=t.createRadialGradient(32,32,2,32,32,32);return i.addColorStop(0,"#fff"),i.addColorStop(.4,"#666"),i.addColorStop(1,"#000"),t.fillStyle=i,t.fillRect(0,0,64,64),vt(e)}),r1=ur(()=>{let[t,i]=gt(128,128),r=oi(77),a=new Float32Array(16384).map(()=>r()),n=i.createImageData(128,128);for(let s=0;s<128;s++)for(let o=0;o<128;o++){let c=s*128+o,l=a[s*128+(o+1)%128]-a[s*128+(o+128-1)%128],h=a[(s+1)%128*128+o]-a[(s+128-1)%128*128+o];n.data.set([128+l*46,128+h*46,246,255],c*4)}return i.putImageData(n,0,0),vt(t,!0,!0)}),a1=ur(()=>{let[t,i]=gt(128,128),r=i.createImageData(128,128),a=6.28319/128;for(let n=0;n<128;n++)for(let s=0;s<128;s++){let o=Math.cos(a*(2*s+3*n))+.7*Math.cos(a*(5*s-2*n)+1)+.5*Math.cos(a*(7*s+6*n)+2),c=Math.cos(a*(2*s+3*n))*1.4-.4*Math.cos(a*(5*s-2*n)+1)+.5*Math.cos(a*(7*s+6*n)+2);r.data.set([128+o*26,128+c*26,236,255],(n*128+s)*4)}return i.putImageData(r,0,0),vt(t,!0,!0)}),n1=ur(()=>{let[e,t]=gt(128,128),i=oi(12);t.fillStyle="#fff",t.fillRect(0,0,128,128);for(let r=0;r<8;r++)for(let a=0;a<8;a++){let n=a*16,s=r*16,o=225+i()*30|0,c=t.createLinearGradient(n,0,n+16,0);c.addColorStop(0,`rgb(${o-62},${o-62},${o-58})`),c.addColorStop(.45,`rgb(${o},${o},${o})`),c.addColorStop(1,`rgb(${o-80},${o-80},${o-74})`),t.fillStyle=c,t.fillRect(n,s,16,16),t.fillStyle="rgba(0,0,0,.38)",t.fillRect(n,s+13.5,16,2.5)}return Lr.roof=new L.MeshLambertMaterial({map:vt(e,!0),vertexColors:!0})}),s1=ur(()=>{let[e,t]=gt(128,128),i=oi(3);for(let r=0;r<8;r++)for(let a=0;a<8;a++){let n=214+i()*38|0;t.fillStyle=`rgb(${n},${n},${n})`,t.fillRect(a*16,r*16,16,16),t.strokeStyle="rgba(0,0,0,.2)",t.strokeRect(a*16+.5,r*16+.5,16,16)}return Lr.walk=new L.MeshLambertMaterial({map:vt(e,!0),vertexColors:!0})}),o1=ur(()=>{let[e,t]=gt(8,64),i=t.createLinearGradient(0,0,0,64);return i.addColorStop(0,"rgba(255,255,255,0)"),i.addColorStop(1,"rgba(255,255,255,1)"),t.fillStyle=i,t.fillRect(0,0,8,64),vt(e)}),l1=ur(()=>{let[e,t]=gt(512,32);for(let i=0;i<24;i++)t.fillStyle=i%2?"#e5321f":"#fff6e6",t.beginPath(),t.moveTo(i*512/24,32),t.lineTo((i+1)*512/24,32),t.lineTo((i+1.6)*512/24,0),t.lineTo((i+.6)*512/24,0),t.fill();return vt(e)});function c1(e){let[t,i]=gt(384,384),r=oi(41);i.fillStyle=e,i.fillRect(0,0,384,384),i.fillStyle="rgba(255,214,150,.16)",i.fillRect(0,0,384,384);for(let n=0;n<900;n++)i.fillStyle=r()<.5?"rgba(255,255,255,.05)":"rgba(0,0,0,.07)",i.fillRect(r()*384,r()*384,3+r()*9,3+r()*6);i.lineCap=i.lineJoin="round";let a=(n,s,o,c,l)=>{let h=[[n,s]];for(let d=0;d<c;d++)o+=(r()-.5)*1.2,n+=Math.cos(o)*30,s+=Math.sin(o)*30,h.push([n,s]),l>5&&r()<.45&&a(n,s,o+(r()<.5?.9:-.9),3,l*.45);for(let[d,u,p]of[["rgba(255,240,215,.35)",2.5,l],["rgba(16,11,14,.92)",0,l]])for(let g=0;g<h.length-1;g++)i.strokeStyle=d,i.lineWidth=p*(1-g/h.length*.8),i.beginPath(),i.moveTo(h[g][0]+u,h[g][1]+u),i.lineTo(h[g+1][0]+u,h[g+1][1]+u),i.stroke()};for(let n=0;n<8;n++)a(192+(r()-.5)*70,192+(r()-.5)*70,n/8*6.28,7,9);return vt(t)}function h1(){let e=new L.Group,t=new L.Group,i=new L.MeshPhongMaterial({color:"#7a4fc0",shininess:18,specular:"#443366"}),r=new L.MeshLambertMaterial({color:"#ffd9a0"}),a=new L.MeshLambertMaterial({color:"#ff8a2b"}),n=new L.MeshBasicMaterial({color:"#ffffff"}),s=new L.MeshBasicMaterial({color:"#1d1430"}),o=(D,V,Z,oe,O,J=1,q=1,K=1,Q=0,ye=0,ue=0)=>{let Ne=new L.Mesh(D,V);return Ne.position.set(Z,oe,O),Ne.scale.set(J,q,K),Ne.rotation.set(Q,ye,ue),Ne.castShadow=!0,t.add(Ne),Ne},c=new L.SphereGeometry(1,24,18),l=new L.ConeGeometry(1,1,10);o(c,i,0,.42,0,.4,.44,.4),o(c,r,.1,.38,0,.34,.36,.31),o(c,i,.12,.92,0,.31,.28,.33),o(c,i,.33,.84,0,.2,.14,.24);let h=[-1,1].map(D=>(o(c,n,.3,1.04,D*.15,.085,.095,.085),o(c,s,.365,1.05,D*.15,.045,.055,.045))),d=[-1,1].map(D=>o(c,i,.1,.08,D*.22,.2,.1,.14)),u=[-1,1].map(D=>o(c,i,.3,.56,D*.33,.16,.08,.08));[-1,1].forEach(D=>o(l,a,.05,1.24,D*.2,.08,.26,.08,D*.45));for(let D=0;D<4;D++)o(l,a,-.18-D*.1,1.02-D*.24,0,.09-D*.008,.24,.09,0,0,.9+D*.25);o(l,i,-.52,.2,0,.2,.62,.17,0,0,1.75);for(let D of[-.1,.1])o(l,n,.47,.76,D,.035,.09,.035,Math.PI);e.add(t);let p=[0,1,2].map(()=>{let D=new L.Mesh(new L.IcosahedronGeometry(.07,0),new L.MeshBasicMaterial({color:"#ffe14a"}));return e.add(D),D}),g=new L.Mesh(new L.PlaneGeometry(1,.5).rotateX(-Math.PI/2),new L.MeshBasicMaterial({color:"#ff2b2b",transparent:!0,opacity:.4,depthWrite:!1}));g.position.y=.02,e.add(g);let S=Ce("#ffffff"),m=Ce("#ff2020"),f=Ce("#000000"),x=Ce("#7a0f0f"),R=new L.Group,v=(D,V,Z,oe)=>{let O=new L.Mesh(new L.RingGeometry(D,V,56).rotateX(-Math.PI/2),new L.MeshBasicMaterial({color:Z,transparent:!0,opacity:oe,depthWrite:!1,side:L.DoubleSide}));return O.visible=!1,R.add(O),O},T=v(.62,.74,"#ff2020",.95),C=v(0,.62,"#ff3a2a",.4),P=v(.86,1,"#fff3c8",.9),_=new L.Mesh(new L.CylinderGeometry(1,1,.3,56,1,!0),new L.MeshBasicMaterial({color:"#ffd98a",transparent:!0,opacity:.4,depthWrite:!1,side:L.DoubleSide}));R.add(_),_.visible=!1;let b=Array.from({length:10},()=>{let D=new L.Group,V=new L.Mesh(new L.IcosahedronGeometry(.17,2),new L.MeshBasicMaterial({color:"#fff2b0"})),Z=new L.Mesh(new L.IcosahedronGeometry(.25,2),new L.MeshBasicMaterial({color:"#ff5a1e",transparent:!0,opacity:.42,depthWrite:!1})),oe=new L.Mesh(new L.RingGeometry(0,.42,24).rotateX(-Math.PI/2),new L.MeshBasicMaterial({color:"#ff7a2a",transparent:!0,opacity:.35,depthWrite:!1}));return V.position.y=Z.position.y=.22,oe.position.y=.025,D.add(V,Z,oe),D.visible=!1,R.add(D),D}),X=new L.Mesh(new L.SphereGeometry(.13,12,8),new L.MeshBasicMaterial({color:"#ffb03a"}));X.position.set(.56,.82,0),t.add(X);let G=Ce("#7a4fc0"),H=Ce("#c22f3c");return{g:e,x:R,live(D,V,Z){let oe=(D.max-D.hp)/Math.max(1,D.max-1);i.color.lerpColors(G,H,Math.min(1,oe));let O=D.st==="crouch"||D.st==="leap",J=D.st==="leap"?Math.min(1,D.t/D.air):0;if(T.visible=C.visible=O,O){T.position.set(D.lx,.03,D.ly),C.position.set(D.lx,.028,D.ly);let W=Math.max(.05,D.st==="leap"?J:0);C.scale.set(W,1,W);let te=1+Math.sin(V*22)*.05;T.scale.set(te,1,te)}let q=D.wave>.05;if(P.visible=_.visible=q,q&&(P.position.set(D.wx,.035,D.wy),P.scale.set(D.wave,1,D.wave),_.position.set(D.wx,.15,D.wy),_.scale.set(D.wave,1,D.wave),P.material.opacity=Math.max(0,.95-D.wave*.3),_.material.opacity=Math.max(0,.5-D.wave*.18)),b.forEach((W,te)=>{let re=Z[te];if(W.visible=!!re,re){W.position.set(re.x,0,re.y),W.children[0].rotation.set(V*9,te,V*7);let de=1+Math.sin(V*30+te*2)*.14;W.children[1].scale.set(de,de,de)}}),X.visible=D.st==="spit",X.visible){let W=.4+D.t*1.5;X.scale.set(W,W,W)}let K=Math.hypot(D.vx,D.vy),Q=D.st==="aim"||D.st==="rush"||D.st==="crouch"||D.st==="leap"||D.st==="spit",ye=V*(D.st==="rush"?26:9);e.visible=D.st!=="gone"&&D.h>-1.6,e.visible||(X.visible=!1),e.position.set(D.x,D.h,D.y),e.rotation.y=-D.a;let ue=D.st==="dizzy"?0:Math.min(1,K);d.forEach((W,te)=>{W.position.y=.08+Math.max(0,Math.sin(ye+te*Math.PI))*.12*ue}),u.forEach((W,te)=>{W.position.y=.56+(D.st==="gloat"?.25+Math.sin(V*16)*.08:Q?.16:Math.sin(ye+te*Math.PI)*.05*ue)}),t.position.y=Math.abs(Math.sin(ye))*.05*ue,t.rotation.z=D.st==="rush"?-.28:D.st==="leap"?.3-J*.6:D.st==="spit"?.12:D.st==="aim"?.16+Math.sin(V*40)*.02:0,t.rotation.x=D.st==="dizzy"?Math.sin(V*8)*.22:Math.sin(ye)*.06*ue;let Ne=D.st==="aim"?1+.1*Math.min(1,D.t*2):D.st==="crouch"?1+.3*Math.min(1,D.t*3):D.st==="stuck"?1+.25*Math.max(0,1-D.t*3):1;t.scale.set(Ne,1/Ne,Ne),h.forEach(W=>W.material.color.copy(Q?m:u1)),i.emissive.copy(Q?x:f),n.color.copy(Q?d1:S),g.visible=D.st==="aim";let Se=Math.min(4.6,D.t*8);g.scale.set(Se,1,1),g.position.x=Se/2,p.forEach((W,te)=>{W.visible=D.st==="dizzy"||D.st==="stuck";let re=V*6+te*2.1;W.position.set(Math.cos(re)*.4,1.38,Math.sin(re)*.4)})}}}var u1=Ce("#1d1430"),d1=Ce("#ffd0c0");function Pu(){let[e,t]=gt(512,256),i=8;for(let o=0;o<i;o++)t.fillStyle=o%2?"#fff6e6":"#e5321f",t.fillRect(o*64,0,65,256),t.strokeStyle="rgba(80,20,10,.4)",t.lineWidth=2,t.setLineDash([6,5]),t.beginPath(),t.moveTo(o*64+4,0),t.lineTo(o*64+4,256),t.stroke();t.setLineDash([]);for(let o of[0,230])t.fillStyle="#ffc928",t.fillRect(0,o,512,26);t.fillStyle="rgba(120,50,20,.07)";for(let o=0;o<900;o++)t.fillRect(o*37.7%512,o*91.3%256,2,1);let r=new L.SphereGeometry(Z_,40,28),a=vt(e);a.anisotropy=8;let n=new L.Mesh(r,new L.MeshStandardMaterial({map:a,roughness:.55,emissive:"#ffffff",emissiveMap:a,emissiveIntensity:.05}));n.castShadow=!0;let s=new L.Mesh(r,new L.MeshBasicMaterial({map:a,transparent:!0,opacity:.42,depthFunc:L.GreaterDepth,depthWrite:!1}));return s.renderOrder=2,{mesh:n,ghost:s}}var Ue=e=>document.getElementById(e),Zt=(e,t)=>{Ue(e).hidden=!t},p1=()=>performance.now(),Lu=location.href.split("#")[0],Vt={get:e=>{try{return localStorage.getItem("oodama."+e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem("oodama."+e,t)}catch{}}},Hu=matchMedia("(prefers-reduced-motion:reduce)").matches,Wu=[["ゆったり",.72],["ふつう",1],["きびきび",1.4]],Ct=Math.min(COURSES.length-1,Math.max(0,+Vt.get("course")||0)),yl=Vt.get("sens")===null?1:+Vt.get("sens")||0,at="demo",Bi="tilt",Ot=null,ze=null;Sound.set(Vt.get("mute")!=="1");var Ur=Ue("app"),Zi=new L.WebGLRenderer({canvas:Ue("c"),antialias:!0,powerPreference:"high-performance"}),hi=new L.Scene,Oi=new L.PerspectiveCamera(26,1,5,80),ci=Pu();Zi.shadowMap.enabled=!0;Zi.shadowMap.autoUpdate=!1;var Xu=0;Zi.shadowMap.type=L.PCFShadowMap;hi.add(ci.mesh,ci.ghost);var gs=0,f1=[2,1.5,1.1],ln=new L.Mesh(new L.PlaneGeometry(2.6,2.6).rotateX(-Math.PI/2),new L.MeshBasicMaterial({transparent:!0,depthWrite:!1,blending:L.AdditiveBlending,opacity:.5}));{let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createRadialGradient(32,32,4,32,32,32);i.addColorStop(0,"#c98a5a"),i.addColorStop(.5,"#4a2c1c"),i.addColorStop(1,"#000"),t.fillStyle=i,t.fillRect(0,0,64,64),ln.material.map=new L.CanvasTexture(e),ln.material.map.colorSpace=L.SRGBColorSpace}hi.add(ln);var Ki=new L.InstancedMesh(new L.PlaneGeometry(.16,.1),new L.MeshBasicMaterial({side:L.DoubleSide}),70),bl=[];Ki.frustumCulled=!1;Ki.visible=!1;hi.add(Ki);for(let e=0;e<70;e++)Ki.setColorAt(e,new L.Color(["#e5321f","#ffc928","#ffffff","#2f9fd8","#59c08a"][e%5]));var El=0,Tl=0,wl=0;function m1(e,t){let i=getComputedStyle(Ue("ins")),r=matchMedia("(pointer:coarse)").matches,a=r&&Math.max(screen.width,screen.height)-Math.max(e,t)<24;El=Math.max(parseFloat(i.paddingTop)||0,a?60:0),Tl=Math.max(parseFloat(i.paddingBottom)||0,a?34:r?12:0)+wl,Ur.style.setProperty("--t",El+"px"),Ur.style.setProperty("--b",Tl+"px")}try{new IntersectionObserver(e=>{let t=e[e.length-1],i=_a?0:t.boundingClientRect.bottom-t.intersectionRect.bottom,r=t.isIntersecting&&t.intersectionRect.width>200&&i>3&&i<220?Math.round(i):0;r!==wl&&(wl=r,xa())},{threshold:Array.from({length:101},(e,t)=>t/100)}).observe(Ue("see"))}catch{}var _a=0;function xa(){let e=innerWidth,t=innerHeight,i=typeof window.orientation=="number"?window.orientation:screen.orientation&&screen.orientation.angle||0;_a=e>t&&matchMedia("(pointer:coarse)").matches?i>180?i-360:i:0;let r=_a?t:e,a=_a?e:t;m1(e,t),Ur.style.width=r+"px",Ur.style.height=a+"px",Ur.style.transform=`translate(-50%,-50%) rotate(${-_a}deg)`,Zi.setPixelRatio(Math.min(devicePixelRatio||1,f1[gs])),Zi.setSize(r,a,!1),g1(r,a),Fi.aspect=r/a,Fi.updateProjectionMatrix()}function g1(e,t){let i=21*Math.PI/180,r=27,a=new L.Vector3(BOARD.W/2,0,BOARD.H/2);Oi.aspect=e/t,Oi.position.set(a.x,Math.cos(i)*r,a.z+Math.sin(i)*r),Oi.lookAt(a),Oi.updateMatrixWorld(),Oi.updateProjectionMatrix();let n=9,s=-9,o=9,c=-9,l=new L.Vector3,h=.36;for(let v of[-h,BOARD.W+h])for(let T of[-h,BOARD.H+h])l.set(v,.34,T).project(Oi),n=Math.min(n,l.x),s=Math.max(s,l.x),o=Math.min(o,l.y),c=Math.max(c,l.y);let d=at==="demo"||at==="level"?["title","saf","level"].map(Ue).find(v=>!v.hidden):null,u=(d?10:72)+El,p=d?Math.min(t*.66,d.offsetHeight)+6:80+Tl,g=6,S=2*(e-g*2)/e,m=2*Math.max(120,t-u-p)/t,f=Math.min(S/(s-n),m/(c-o)),x=(1-2*u/t+-1+2*p/t)/2-f*(o+c)/2,R=-f*(n+s)/2;Oi.projectionMatrix.premultiply(new L.Matrix4().set(f,0,0,R,0,f,0,x,0,0,1,0,0,0,0,1)),Oi.projectionMatrixInverse.copy(Oi.projectionMatrix).invert()}var Fi=new L.PerspectiveCamera(85,1,.04,90),xt=Eye.make(),fi=!1,ju=!1,Al=Vt.get("pace")===null?2:+Vt.get("pace")||0,pr=0,ms=null,Ir=1.9,v1=e=>{ms=e},_1=["上から","玉の目線","玉のうしろ"],Yu=0;function qu(e,t){let i=()=>{let r=fi;Yu=e,fi=e>0,ju=e===2,xt.cut=!0,fi&&!r&&xt.reset(ze.b,Ll()),ci.mesh.material.colorWrite=ci.mesh.material.depthWrite=e!==1,Ot.near(fi),Ju(),Zt("mm",fi&&at==="play"),Ue("vw").firstElementChild.textContent=_1[e]};t?i():v1(i)}var Ll=()=>{let e=ze.b,t=COURSES[Ct],i=ze.check<0?t.start:t.checks[ze.check];return ze.state==="roll"&&Math.hypot(e.vx,e.vy)>.6?Math.atan2(e.vx,-e.vy):Math.hypot(e.x-i[0],e.y-i[1])<1.2?t.face[ze.check+1]*Math.PI/180:xt.yaw};function M1(e){let[t,i]=xt.fwd();if(Fi.rotation.order="YXZ",Fi.rotation.y=-xt.yaw,Fi.rotation.z=0,!ju){Fi.position.set(xt.x-t*.12,.98+xt.h,xt.y-i*.12),Fi.rotation.x=-.37;return}let r=.3;for(;r<2;r+=.1){let n=xt.x-t*r,s=xt.y-i*r;if(n<-.2||s<-.2||n>BOARD.W+.2||s>BOARD.H+.2||ze.solid.some(o=>ze.hit(n,s,.08,o)))break}r=Math.max(.35,r-.15),Ir=xt.cut?r:Ir+(r-Ir)*Math.min(1,e*(r<Ir?9:2.2)),xt.cut=!1;let a=Ir/1.85;Fi.position.set(xt.x-t*Ir,2.15-.5*a+xt.h,xt.y-i*Ir),Fi.rotation.x=-(.95-.5*a)}addEventListener("resize",xa);addEventListener("orientationchange",()=>setTimeout(xa,80));var Iu=new L.Vector3,Nu=new L.Quaternion,Uu=new L.Matrix4,S1=new L.Euler,x1=new L.Vector3,y1=new L.Vector3(1,1,1),Rl=0,Cl=0,yi=new Set;function vs(e){Ct=e,Xu=-1,Vt.set("course",e),Ot&&(hi.remove(Ot.group),Ot.dispose()),Ot=Cu(COURSES[e]),hi.add(Ot.group),Ot.near(fi),N1(),hi.background=new L.Color(Ot.sky),E1(),document.documentElement.style.background=document.body.style.background=Ot.sky,ci.mesh.material.emissiveIntensity=Ot.night?.32:.05,ya(),I1()}var b1=new L.PMREMGenerator(Zi),ds=null;function E1(){let e=new L.Scene,t=Ot.dome.clone();t.visible=!0,t.position.set(0,0,0),e.add(t),ds&&ds.dispose(),ds=b1.fromScene(e,.01,.1,100),hi.environment=ds.texture,hi.environmentIntensity=Ot.night?.5:.55,hi.fog=hi.fog||new L.Fog("#fff",200,400),hi.fog.color.set(Ot.low),Ju()}var Ju=()=>{let e=hi.fog;e&&(e.near=fi?9:200,e.far=fi?34:400)};function ya(){ze=Phys.make(COURSES[Ct],BOARD),ze.cars=Ot.cars,Ot.cars.forEach(e=>{e.o=e.o||{x:e.x,y:e.y,a:e.a},Object.assign(e,e.o,{h:0,vx:0,vy:0,va:0,vh:0,gone:!1})}),Rl=ze.b.x,Cl=ze.b.y,Ki.visible=!1,yi.clear(),xt.reset(ze.b,Ll())}var $t=Tilt.make(),Gt={x:0,y:0,on:!1},Ma={},Nr=[0,0],T1=e=>Math.max(-.47,Math.min(.47,e)),ps=e=>Math.sign(e)*Math.max(0,Math.abs(e)-.007);function w1(e){if(at==="demo")return Hu?[0,0]:[Math.sin(e*.9)*.09,-.05+Math.cos(e*.63)*.08];if(at==="goal")return[0,0];let t=(Ma.ArrowRight?1:0)-(Ma.ArrowLeft?1:0),i=(Ma.ArrowDown?1:0)-(Ma.ArrowUp?1:0);return t||i?(Gt.x+=(t*.17-Gt.x)*.12,Gt.y+=(i*.17-Gt.y)*.12,[Gt.x,Gt.y]):Bi==="finger"?(Gt.on||(Gt.x*=.8,Gt.y*=.8),[Gt.x,Gt.y]):[$t.x,$t.y]}{let e=Ue("pad"),t=e.firstElementChild,i=null,r=0,a=0,n=null,s=0,o=l=>{let h=-_a*Math.PI/180,d=l.clientX-innerWidth/2,u=l.clientY-innerHeight/2,p=Math.cos(-h),g=Math.sin(-h);return[d*p-u*g+Ur.clientWidth/2,d*g+u*p+Ur.clientHeight/2]};Ue("c").addEventListener("pointerdown",l=>{if(at==="play"&&Bi==="tilt"&&fi){n=l.pointerId,s=o(l)[0];return}if(!(at!=="play"||Bi!=="finger")){i=l.pointerId,[r,a]=o(l),Gt.on=!0,Gt.x=Gt.y=0,e.style.left=r+"px",e.style.top=a+"px",t.style.transform="",Zt("pad",!0);try{Ue("c").setPointerCapture(i)}catch{}}}),Ue("c").addEventListener("pointermove",l=>{if(l.pointerId===n){let S=o(l)[0];xt.turn((s-S)*.0065),s=S;return}if(l.pointerId!==i)return;let[h,d]=o(l),u=(h-r)/60,p=(d-a)/60,g=Math.hypot(u,p);g>1&&(u/=g,p/=g),Gt.x=u*.24,Gt.y=p*.24,t.style.transform=`translate(${u*60}px,${p*60}px)`});let c=l=>{l.pointerId===n&&(n=null),l.pointerId===i&&(i=null,Gt.on=!1,Zt("pad",!1))};Ue("c").addEventListener("pointerup",c),Ue("c").addEventListener("pointercancel",c)}addEventListener("keydown",e=>{e.key.startsWith("Arrow")&&(Ma[e.key]=1,e.preventDefault())});addEventListener("keyup",e=>{Ma[e.key]=0});var an=null,qi="",cn=!1,A1=0,Ji={o:"－",m:"－",err:""},Pl=navigator.userAgent,Dr=/iPhone|iPad|Android/.test(Pl)||navigator.maxTouchPoints>1,Ms=document.documentElement.dataset.play==="finger",Ku=!Ms&&/iPhone|iPad/.test(Pl)&&!/Version\/.*Safari|CriOS|FxiOS|EdgiOS/.test(Pl),R1=()=>Promise.resolve(null),Zu=e=>e&&e.state||e||"";Ms||R1("permissions").then(async e=>{an=e;try{qi=Zu(await e.state("motion"))}catch{}qi==="unavailable"&&Dr&&at==="demo"&&!cn&&nn()});var Du=e=>{let t=$t.n;$t.read(e.beta,e.gamma,p1()),!t&&$t.n&&cn&&at==="demo"&&Nl()},C1=()=>{removeEventListener("deviceorientation",Du),addEventListener("deviceorientation",Du)},Ou=e=>{try{return e?e.requestPermission?e.requestPermission():Promise.resolve("不要"):Promise.resolve("なし")}catch(t){return Promise.reject(t)}},Fu=()=>Promise.allSettled([Ou(window.DeviceOrientationEvent),Ou(window.DeviceMotionEvent)]);function $u(){try{navigator.wakeLock&&navigator.wakeLock.request("screen").catch(()=>{})}catch{}let e=Ue("keep");e.ontimeupdate=()=>{e.currentTime>1.5&&(e.currentTime=Math.random()*.5)};try{let t=e.play();t&&t.catch(()=>{})}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden&&at==="play"&&Dl()});function nn(e){Dr?e&&(Ue("why").textContent=e):Ue("why").textContent="この端末では傾きを読み取れません。スマホで開いてください。",Ue("dg").textContent=cn?`いまの様子: 動きの許可 ${Ji.o}／${Ji.m}・届いた数 ${$t.n}${Ji.err?"・"+Ji.err:""}`:"",fr("saf")}async function Il(){if($t.n&&cn)return Nl();cn=!0,Sound.start(),$u(),C1();let e=an&&an.request&&qi&&qi!=="granted"&&qi!=="unavailable",t=e?null:Fu(),i=s=>{Ue("lead").textContent=s};if(!Dr)return nn();if(e){Vt.set("asked","1"),i("聞かれたら「許可」を押してください。");try{await an.request(["motion"])}catch(s){Ji.err="ページの許可 "+(s&&(s.code||s.name)||"?")}try{qi=Zu(await an.state("motion"))||qi}catch{}if(qi==="denied")return nn("このページの動きの許可がオフになっています。オンにするか、指で遊んでください。");if(qi==="unavailable")return nn();t=Fu()}i("傾きを確かめています…");let r=s=>s.status==="fulfilled"?s.value:"断られた("+(s.reason&&s.reason.name||"?")+")",[a,n]=await t;if(Ji.o=r(a),Ji.m=r(n),/NotAllowed/.test(Ji.o)&&!A1++)return i("もう一度「傾けて遊ぶ」を押してください。");for(let s=0;s<18&&!$t.n;s++)await new Promise(o=>setTimeout(o,100));$t.n||nn(Ji.o==="denied"?"動きの許可が「しない」になっています。タブを閉じて開き直すと、もう一度聞かれます。":Ku?"":"この開き方では傾きが届きません。Safariで開き直すか、指で遊んでください。")}Vt.get("asked")&&(Vt.set("asked",""),Ue("lead").textContent="許可できたら、もう一度「傾けて遊ぶ」を押してください。");var P1=["title","saf","level","goal","menu"];function fr(e){P1.forEach(i=>Zt(i,i===e)),Zt("top",at==="play"||at==="pause"||at==="goal"),Zt("bot",at==="play"),Zt("mm",at==="play"&&fi),Zt("warn",!1),Zt("pad",!1),xa()}var Bu=0,jt=(e,t=1700)=>{Ue("toast").textContent=e,Ue("toast").className="show",clearTimeout(Bu),Bu=setTimeout(()=>{Ue("toast").className=""},t)},fs=0;function Nl(){Bi="tilt",at="level",ya(),fr("level"),clearInterval(fs);let e=0,t=$t.d;fs=setInterval(()=>{if(at!=="level")return clearInterval(fs);let i=$t.d,r=Math.hypot(i[0]-t[0],i[1]-t[1]);t=i,e=-i[2]>.93&&r<.03?e+1:0,e>=6&&(clearInterval(fs),Ue("set").click())},100)}function ba(){at="play",fr(""),Ue("nm").textContent=COURSES[Ct].name,Zt("re",!0),Ue("re").disabled=!1,Ue("re").textContent=Bi==="tilt"?"水平を合わせる":"最初から"}function Ul(){Bi="finger",Sound.start(),$u(),ya(),ba(),Sa=li,jt(Dr?"画面を指で引っぱると、その向きに傾く":"画面を引っぱるか、矢印キーで傾く",3e3)}function Dl(){at="pause",Sound.rolling(0),Ue("snd").textContent=Sound.on?"音: あり":"音: なし",Ue("mode").textContent="傾けて遊ぶ",Zt("mode",Bi!=="tilt"&&Dr),Ol(),fr("menu")}var _s=(e,t,i,r)=>{e.textContent="",t.forEach((a,n)=>{let s=document.createElement("button");s.textContent=a,n===i&&(s.className="on"),s.setAttribute("aria-pressed",n===i),s.onclick=()=>r(n),e.append(s)})},Ol=()=>{_s(Ue("turn"),["変えない","ゆっくり","ふつう"],Al,e=>{Al=e,Vt.set("pace",e),Ol()}),L1()},L1=()=>_s(Ue("sens"),Wu.map(e=>e[0]),yl,e=>{yl=e,Vt.set("sens",e),Ol()});function I1(){let e=COURSES.map((i,r)=>i.tab),t=COURSES[Ct];_s(Ue("pick"),e,Ct,i=>{i!==Ct&&vs(i)}),_s(Ue("pick2"),e,Ct,i=>{vs(i),ba(),Ss()}),Ue("cn").textContent=t.name,Ue("ct").textContent=t.trick}var Ss=()=>{Sa=li,jt("仕掛け: "+COURSES[Ct].trick,2400),Vt.get("knowsPov")||(Vt.set("knowsPov","1"),setTimeout(()=>{at==="play"&&!fi&&(Sa=li,jt("まん中のボタンで、玉の目線になる",3e3))},2600))};Ue("go").onclick=Ms?()=>{Ul(),setTimeout(()=>{at==="play"&&Ss()},3100)}:Il;Ms&&(Zt("fin",!1),Zt("mode",!1),Ue("go").textContent="遊ぶ",Ue("lead").textContent=Dr?"指で引っぱって、大玉をゴールまで転がす。":"画面を引っぱるか矢印キーで、大玉をゴールまで転がす。");Ue("fin").onclick=Ue("fin2").onclick=Ul;Ue("again").onclick=()=>{fr("title"),Il()};Ue("cp").onclick=async()=>{try{await navigator.clipboard.writeText(Lu),Ue("cp").textContent="コピーしました。Safariに貼ってください"}catch{Ue("dg").textContent=Lu}};Ue("set").onclick=()=>{$t.level()&&(Sound.start(),Sound.play("tick"),ba(),Ss())};Ue("re").onclick=()=>{if(Bi==="finger")return ya();$t.level(),Sound.play("tick"),jt("ここを水平にした",1e3)};Ue("mn").onclick=Dl;Ue("vw").onclick=()=>{let e=(Yu+1)%3;qu(e),e===1&&!yi.has("pov")&&(yi.add("pov"),Sa=li,jt(Bi==="tilt"?"見えている向きに転がる。指でなぞると見回せる":"見えている向きに転がる",2600))};Ue("cont").onclick=()=>{Sound.start(),ba()};Ue("retry").onclick=()=>{ya(),ba()};Ue("next").onclick=()=>{vs((Ct+1)%COURSES.length),ba(),Ss()};Ue("snd").onclick=()=>{Sound.set(!Sound.on),Vt.set("mute",Sound.on?"":"1"),Dl()};Ue("mode").onclick=()=>{Bi==="tilt"?Ul():$t.n?Nl():(at="demo",fr("title"),Il())};var sn=null,on=11,Gu=/^(aim|rush|crouch|leap|spit)$/;function N1(){let e=COURSES[Ct],t=sn=document.createElement("canvas"),i=t.getContext("2d");t.width=BOARD.W*on*2,t.height=BOARD.H*on*2,i.scale(on*2,on*2),i.fillStyle="#5b5e68",i.fillRect(0,0,9,13),i.fillStyle="#4aa8dc";for(let r of e.water)i.fillRect(...r);i.fillStyle="#efe4d2";for(let r of e.blocks)i.fillRect(r[0],r[1],r[2],r[3]);i.fillStyle="#8fd8c4";for(let r of e.tanks)i.beginPath(),i.arc(...r,0,7),i.fill();i.fillStyle="#b08a5a";for(let r of e.cracks)i.fillRect(r[0],r[1],r[2],r[3]);i.fillStyle="#ffc928";for(let r of e.ramps)i.fillRect(r.x,r.y,r.w,r.d);for(let r of e.holes)i.beginPath(),i.arc(r[0],r[1],r[2]+.08,0,7),i.fillStyle="#ffc928",i.fill(),i.beginPath(),i.arc(r[0],r[1],r[2]-.06,0,7),i.fillStyle="#120d12",i.fill();for(let r of e.subways){i.fillStyle=r.col;for(let a of[r.a,r.b])i.beginPath(),i.arc(a[0],a[1],.5,0,7),i.fill();i.fillStyle="#fff",i.beginPath(),i.arc(r.b[0],r.b[1],.25,0,7),i.fill()}}function U1(){let e=Ue("mm"),t=e.getContext("2d"),i=COURSES[Ct],r=on*2,a=(c,l,h,d)=>{t.beginPath(),t.arc(c,l,h,0,7),t.fillStyle=d,t.fill()};e.width!==sn.width&&(e.width=sn.width,e.height=sn.height),t.setTransform(1,0,0,1,0,0),t.drawImage(sn,0,0),t.scale(r,r),t.fillStyle="#120d12";for(let c of ze.tiles)c.t>.53&&t.fillRect(c.x,c.y,c.w,c.d);t.fillStyle="#d9694f";for(let c of ze.draws)c.k>.85&&t.fillRect(c.x,c.y,c.w,c.d);for(let c of i.draws)a(...c.btn,.4,"#ff5a3c");i.lamps.forEach((c,l)=>a(...c,.42,ze.lit[l]?"#ffd23e":"#39e0ff")),t.fillStyle="#ffffff";for(let c of ze.buses)t.fillRect(c.x-c.w/2,c.y-c.d/2,c.w,c.d);ze.train&&ze.train.warn&&(t.fillStyle="#ff4a5a",t.fillRect(0,ze.train.y-.3,9,.6));for(let c of ze.balls)a(c.px,c.py,c.r,"#1b1d26");a(...i.goal,.62,ze.open?"#e5321f":"#8d8790"),a(...i.goal,.28,"#fff6e6");let n=ze.kaiju,s=ze.b;if(n&&n.st!=="gone"&&n.st!=="fall"){let c=Gu.test(n.st);(n.st==="crouch"||n.st==="leap")&&a(n.lx,n.ly,.8,"rgba(255,32,32,.55)");for(let l of ze.fires)a(l.x,l.y,.26,"#ff8a2a");a(n.x,n.y,.62,"#fff"),a(n.x,n.y,.5,c?"#ff2020":"#8a5fd6")}t.save(),t.translate(s.x,s.y),t.rotate(xt.yaw),t.beginPath(),t.moveTo(0,0),t.arc(0,0,2.6,-Math.PI/2-.46,-Math.PI/2+.46),t.fillStyle="rgba(255,255,255,.28)",t.fill(),t.beginPath(),t.moveTo(0,-.75),t.lineTo(.5,.5),t.lineTo(-.5,.5),t.closePath(),t.fillStyle="#e5321f",t.strokeStyle="#fff",t.lineWidth=.16,t.stroke(),t.fill(),t.restore();let o=Ue("warn");if(n&&Gu.test(n.st)&&at==="play"){let c=Eye.wrap(Math.atan2(n.x-s.x,-(n.y-s.y))-xt.yaw),l=Math.abs(c)>.42;if(o.hidden=!l,l){let h=Math.sin(c),d=-Math.cos(c);o.style.left=50+h*38+"%",o.style.top=46+d*26+"%",o.firstElementChild.style.transform=`rotate(${c}rad)`}}else o.hidden=!0}function D1(){at="goal";let e=(COURSES[Ct].rec||"best2.")+COURSES[Ct].id,t=ze.t,i=parseFloat(Vt.get(e)),r=!(i<=t);if(r&&Vt.set(e,t.toFixed(2)),Ue("gt").textContent=Ct===COURSES.length-1?"ぜんぶ着いた":"着いた",Ue("g1").textContent=t.toFixed(1),Ue("g2").textContent=ze.falls,Ue("g3").textContent=(r?t:i).toFixed(1),Ue("next").textContent=Ct<COURSES.length-1?"次の街へ":"最初の街へ",!Hu){Ki.visible=!0;let a=COURSES[Ct].goal;bl.length=0;for(let n=0;n<70;n++){let s=Math.random()*6.28,o=.5+Math.random()*1.7;bl.push({x:a[0],y:.5,z:a[1],vx:Math.cos(s)*o,vz:Math.sin(s)*o,vy:3+Math.random()*3.5,r:Math.random()*6})}}setTimeout(()=>{at==="goal"&&fr("goal")},1100)}var Vu=0,li=0,Sa=-9;var ku=0,zu=0,Qu=!1,rn=[];function ed(e){requestAnimationFrame(ed);let t=(e-Vu)/1e3,i=Math.min(.05,t||.016);Vu=e,!Qu&&(td(i),t<.2&&(rn.push(t),rn.length>=90&&(rn.sort((r,a)=>r-a),rn[45]>.0225&&gs<2&&(gs++,xa()),rn.length=0)))}function td(e,t=!0){li+=e;let i=at==="play"||at==="goal"||at==="demo",r=fi&&at!=="demo"&&at!=="level",[a,n]=w1(li).map(T1),s=Wu[yl][1],[o,c]=r?xt.world(ps(a)*s,ps(n)*s):[ps(a)*s,ps(n)*s],l=ze.state;if(i&&ze.step(e,o,c),r){if(l!=="drop"&&ze.state==="drop"&&(xt.x=ze.b.x,xt.y=ze.b.y,pr=1,xt.reset(ze.b,Ll())),l==="warp"&&ze.state==="roll"){pr=1;let m=ze.b;xt.reset(m,Math.atan2(m.vx,-m.vy))}i&&xt.step(e,ze,Al,o,c)}ms?(pr=Math.min(1,pr+e*9),pr>=1&&(ms(),ms=null)):pr=Math.max(0,pr-e*4.5),Ue("dim").style.opacity=ze.state==="warp"&&r?Math.min(1,ze.st*3):pr;let h=ze.b,d=h.x-Rl,u=h.y-Cl,p=Math.hypot(d,u);Rl=h.x,Cl=h.y,p>1e-5&&p<1&&(Iu.set(u/p,0,-d/p),ci.mesh.quaternion.premultiply(Nu.setFromAxisAngle(Iu,p/BOARD.R))),ci.mesh.position.set(h.x,BOARD.R+h.h,h.y),ci.ghost.position.copy(ci.mesh.position),ci.ghost.quaternion.copy(ci.mesh.quaternion),ci.ghost.visible=!r&&h.h>-.05,ci.mesh.visible=!(ze.state==="warp"&&h.h<-1.15),ln.visible=Ot.night&&h.h>-.3,ln.position.set(h.x,.02,h.y),Ot.live(ze,li);for(let m of ze.events.splice(0))if(at!=="demo"){if(m.n==="car"||m.n==="wall"){if(li-ku<.05)continue;ku=li}Sound.play(m.n,m.v),m.n==="check"&&jt("落ちたら、ここからやり直せる"),m.n==="splash"&&jt(m.v===1?"道が崩れた":"ぼちゃん"),m.n==="lamp"&&m.v<3&&jt("明かりがついた。あと"+(3-m.v)),m.n==="open"&&jt("ゴールが開いた",2400),m.n==="ko"&&jt(ze.kaiju.hp?"落とした。"+["","怒って、飛びかかってくる","火の玉も吐いてくる","次で最後。いちばん速い"][ze.kaiju.max-ze.kaiju.hp]:"怪獣をやっつけた",2400),m.n==="bonk"&&jt("いい当たり。そのまま穴へ押しこめ"),m.n==="crouch"&&!yi.has("cr")&&(yi.add("cr"),jt("赤い丸の外へ逃げて。着地のすぐあとは、ぶつけるチャンス",3200)),m.n==="roar"&&ze.kaiju.st==="spit"&&!yi.has("sp")&&(yi.add("sp"),jt("火の玉は、建物のかげか横へよけて",2600)),m.n==="train"&&jt("電車にはねられた"),m.n==="goal"&&D1()}if(at==="play"&&(COURSES[Ct].tips.forEach((m,f)=>{!yi.has(f)&&Math.hypot(h.x-m[0],h.y-m[1])<m[2]&&li-Sa>2.6&&(yi.add(f),Sa=li,jt(m[3],3400))}),!ze.open&&!yi.has("g")&&Math.hypot(h.x-COURSES[Ct].goal[0],h.y-COURSES[Ct].goal[1])<.8&&(yi.add("g"),jt(ze.kaiju?"怪獣を4回落としたら、ここが開く":"スイッチを3つ踏んだら、ここが開く",2600))),at==="demo"&&ze.state==="goal"&&ya(),at==="play"){let m=ze.state==="roll"||ze.state==="ready"?Math.hypot(h.vx,h.vy):0;Sound.rolling(m),ze.train&&ze.train.warn&&li-zu>.34&&(zu=li,Sound.play("bell"))}else Sound.rolling(0);Ki.visible&&(bl.forEach((m,f)=>{m.vy-=5*e,m.vx*=1-e,m.vz*=1-e,m.vy=Math.max(m.vy,-1.2),m.x+=m.vx*e,m.y=Math.max(.03,m.y+m.vy*e),m.z+=m.vz*e,m.y>.03&&(m.r+=e*7),Uu.compose(x1.set(m.x,m.y,m.z),Nu.setFromEuler(S1.set(m.r,m.r*.7,f)),y1),Ki.setMatrixAt(f,Uu)}),Ki.instanceMatrix.needsUpdate=!0),Nr[0]+=(a-Nr[0])*.4,Nr[1]+=(n-Nr[1])*.4;let g=Math.hypot(...Nr),S=Math.min(17,g*60)/(g||1);if(Ue("bub").style.transform=`translate(${(-Nr[0]*S).toFixed(1)}px,${(-Nr[1]*S).toFixed(1)}px)`,at==="play"){let m=ze.t.toFixed(1);Ue("tm").textContent!==m&&(Ue("tm").textContent=m);let f=ze.kaiju?ze.open?"ゴールへ":"怪獣 あと"+ze.kaiju.hp:ze.lit.length?ze.open?"ゴールへ":"あかり "+ze.lit.filter(Boolean).length+"/"+ze.lit.length:"ゴールへ",x="落ちた "+ze.falls;Ue("fc").textContent!==x&&(Ue("fc").textContent=x),Ue("fl").textContent!==f&&(Ue("fl").textContent=f)}r&&(M1(e),U1()),t&&(Zi.shadowMap.needsUpdate=++Xu%(gs?3:2)===0),t&&Zi.render(hi,r?Fi:Oi)}vs(Ct);fr("title");Dr||(Ue("lead").innerHTML="<b>スマホで開くと、板にして遊べます。</b><br>ここでは、矢印キーで転がせます。",Zt("go",!1),Zt("fin",!0));Ku&&(Ue("lead").textContent="傾きで遊ぶには、Safariで開いてください。ここでは指で遊べます。");window.Oodama={set hold(e){Qu=e},get sim(){return ze},get mode(){return at},eye:xt,view:e=>qu(e,!0),get city(){return Ot},step:td,tilt:$t,get info(){return Zi.info.render}};requestAnimationFrame(ed);document.fonts&&document.fonts.ready.then(xa);addEventListener("touchmove",e=>{e.cancelable&&!e.target.closest(".sheet")&&e.preventDefault()},{passive:!1});})();
