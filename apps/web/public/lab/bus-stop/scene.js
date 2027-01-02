(()=>{var Ti={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ai={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Mh=0,Tl=1,Sh=2;var Mr=1,bh=2,Is=3,jn=0,je=1,$e=2,Ki=0,Ls=1,Al=2,Rl=3,Cl=4,Eh=5;var ji=100,wh=101,Th=102,Ah=103,Rh=104,Ch=200,Ph=201,Ih=202,Lh=203,Pl=204,Il=205,Dh=206,Nh=207,Uh=208,Fh=209,Oh=210,Bh=211,zh=212,kh=213,Hh=214,vo=0,_o=1,yo=2,Ss=3,Mo=4,So=5,bo=6,Eo=7,Ll=0,Vh=1,Gh=2,Cn=0,Dl=1,Nl=2,Ul=3,Fl=4,Ol=5,Bl=6,zl=7;var kl=300,ci=301,Ri=302,Sr=303,br=304,Tn=1e3,En=1001,bs=1002,pe=1003,Yo=1004;var Hl=1005;var Se=1006,Wh=1007;var Je=1008;var Ke=1009,Vl=1010,Gl=1011,Ds=1012,Zo=1013,zn=1014,Fe=1015,we=1016,$o=1017,Jo=1018,hi=1020,Wl=35902,Xl=35899,ql=1021,Yl=1022,fn=1023,$n=1026,Pn=1027,Ns=1028,Ko=1029,Ci=1030,jo=1031;var Qo=1033,Er=33776,wr=33777,Tr=33778,Ar=33779,ta=35840,ea=35841,na=35842,ia=35843,sa=36196,ra=37492,oa=37496,aa=37488,la=37489,Rr=37490,ca=37491,ha=37808,ua=37809,da=37810,fa=37811,pa=37812,ma=37813,ga=37814,xa=37815,va=37816,_a=37817,ya=37818,Ma=37819,Sa=37820,ba=37821,Ea=36492,wa=36494,Ta=36495,Aa=36283,Ra=36284,Cr=36285,Ca=36286;var ir=2300,wo=2301,go=2302,yl=2303,Ml=2400,Sl=2401,bl=2402;var Xh=3200;var Zl=0,qh=1,kn="",cn="srgb",Wi="srgb-linear",sr="linear",ve="srgb";var xo=7680;var Yh=519,Zh=512,$h=513,Jh=514,$l=515,Kh=516,jh=517,Jl=518,Kl=519,Qh=35044,jl=35048;var Pr="300 es",wn=2e3,rr=2001;function Ed(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var wd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wd.Float16Array=Float16Array);function Td(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tu(){let i=or("canvas");return i.style.display="block",i}var qc={},Es=null;function Ql(...i){let t="THREE."+i.shift();Es?Es("log",t,...i):console.log(t,...i)}function eu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=eu(i);let t="THREE."+i.shift();if(Es)Es("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=eu(i);let t="THREE."+i.shift();if(Es)Es("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Zn(...i){let t=i.join(" ");t in qc||(qc[t]=!0,Xt(...i))}function nu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var iu={[vo]:vo,[yo]:bo,[Mo]:Mo,[Ss]:So,[_o]:_o,[bo]:yo,[Eo]:Eo,[So]:Ss},Bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yc=1234567,er=Math.PI/180,ws=180/Math.PI;function Us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function tc(i,t){return(i%t+t)%t}function Ad(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Rd(i,t,e){return i!==t?(e-i)/(t-i):0}function nr(i,t,e){return(1-e)*i+e*t}function Cd(i,t,e,n){return nr(i,t,1-Math.exp(-e*n))}function Pd(i,t=1){return t-Math.abs(tc(i,t*2)-t)}function Id(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ld(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Dd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Nd(i,t){return i+Math.random()*(t-i)}function Ud(i){return i*(.5-Math.random())}function Fd(i){i!==void 0&&(Yc=i);let t=Yc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Od(i){return i*er}function Bd(i){return i*ws}function zd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function kd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ir(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Hd(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),a=o(e/2),c=r((t+n)/2),d=o((t+n)/2),m=r((t-n)/2),u=o((t-n)/2),p=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(l*d,a*m,a*u,l*c);break;case"YZY":i.set(a*u,l*d,a*m,l*c);break;case"ZXZ":i.set(a*m,a*u,l*d,l*c);break;case"XZX":i.set(l*d,a*x,a*p,l*c);break;case"YXY":i.set(a*p,l*d,a*x,l*c);break;case"ZYZ":i.set(a*x,a*p,l*d,l*c);break;default:Xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ec(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function su(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ec(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ru(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ec(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Qi={DEG2RAD:er,RAD2DEG:ws,generateUUID:Us,clamp:ne,euclideanModulo:tc,mapLinear:Ad,inverseLerp:Rd,lerp:nr,damp:Cd,pingpong:Pd,smoothstep:Id,smootherstep:Ld,randInt:Dd,randFloat:Nd,randFloatSpread:Ud,seededRandom:Fd,degToRad:Od,radToDeg:Bd,isPowerOfTwo:zd,ceilPowerOfTwo:kd,floorPowerOfTwo:Ir,setQuaternionFromProperEuler:Hd,normalize:ru,denormalize:su},ac=class ac{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ac.prototype.isVector2=!0;var Bt=ac,Ve=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],d=n[s+2],m=n[s+3],u=r[o+0],p=r[o+1],x=r[o+2],_=r[o+3];if(m!==_||a!==u||c!==p||d!==x){let g=a*u+c*p+d*x+m*_;g<0&&(u=-u,p=-p,x=-x,_=-_,g=-g);let f=1-l;if(g<.9995){let y=Math.acos(g),T=Math.sin(y);f=Math.sin(f*y)/T,l=Math.sin(l*y)/T,a=a*f+u*l,c=c*f+p*l,d=d*f+x*l,m=m*f+_*l}else{a=a*f+u*l,c=c*f+p*l,d=d*f+x*l,m=m*f+_*l;let y=1/Math.sqrt(a*a+c*c+d*d+m*m);a*=y,c*=y,d*=y,m*=y}}t[e]=a,t[e+1]=c,t[e+2]=d,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],d=n[s+3],m=r[o],u=r[o+1],p=r[o+2],x=r[o+3];return t[e]=l*x+d*m+a*p-c*u,t[e+1]=a*x+d*u+c*m-l*p,t[e+2]=c*x+d*p+l*u-a*m,t[e+3]=d*x-l*m-a*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),d=l(s/2),m=l(r/2),u=a(n/2),p=a(s/2),x=a(r/2);switch(o){case"XYZ":this._x=u*d*m+c*p*x,this._y=c*p*m-u*d*x,this._z=c*d*x+u*p*m,this._w=c*d*m-u*p*x;break;case"YXZ":this._x=u*d*m+c*p*x,this._y=c*p*m-u*d*x,this._z=c*d*x-u*p*m,this._w=c*d*m+u*p*x;break;case"ZXY":this._x=u*d*m-c*p*x,this._y=c*p*m+u*d*x,this._z=c*d*x+u*p*m,this._w=c*d*m-u*p*x;break;case"ZYX":this._x=u*d*m-c*p*x,this._y=c*p*m+u*d*x,this._z=c*d*x-u*p*m,this._w=c*d*m+u*p*x;break;case"YZX":this._x=u*d*m+c*p*x,this._y=c*p*m+u*d*x,this._z=c*d*x-u*p*m,this._w=c*d*m-u*p*x;break;case"XZY":this._x=u*d*m-c*p*x,this._y=c*p*m-u*d*x,this._z=c*d*x+u*p*m,this._w=c*d*m+u*p*x;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],d=e[6],m=e[10],u=n+l+m;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-a)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>l&&n>m){let p=2*Math.sqrt(1+n-l-m);this._w=(d-a)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(l>m){let p=2*Math.sqrt(1+l-n-m);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(a+d)/p}else{let p=2*Math.sqrt(1+m-n-l);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(a+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,d=e._w;return this._x=n*d+o*l+s*c-r*a,this._y=s*d+o*a+r*l-n*c,this._z=r*d+o*c+n*a-s*l,this._w=o*d-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),d=Math.sin(c);a=Math.sin(a*c)/d,e=Math.sin(e*c)/d,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lc=class lc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),d=2*(l*e-r*s),m=2*(r*n-o*e);return this.x=e+a*c+o*m-l*d,this.y=n+a*d+l*c-r*m,this.z=s+a*m+r*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ja.copy(this).projectOnVector(t),this.sub(Ja)}reflect(t){return this.sub(Ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lc.prototype.isVector3=!0;var k=lc,Ja=new k,Zc=new Ve,cc=class cc{constructor(t,e,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=l,d[3]=e,d[4]=r,d[5]=a,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],d=n[4],m=n[7],u=n[2],p=n[5],x=n[8],_=s[0],g=s[3],f=s[6],y=s[1],T=s[4],E=s[7],R=s[2],M=s[5],h=s[8];return r[0]=o*_+l*y+a*R,r[3]=o*g+l*T+a*M,r[6]=o*f+l*E+a*h,r[1]=c*_+d*y+m*R,r[4]=c*g+d*T+m*M,r[7]=c*f+d*E+m*h,r[2]=u*_+p*y+x*R,r[5]=u*g+p*T+x*M,r[8]=u*f+p*E+x*h,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],d=t[8];return e*o*d-e*l*c-n*r*d+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],d=t[8],m=d*o-l*c,u=l*a-d*r,p=c*r-o*a,x=e*m+n*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=m*_,t[1]=(s*c-d*n)*_,t[2]=(l*n-s*o)*_,t[3]=u*_,t[4]=(d*e-s*a)*_,t[5]=(s*r-l*e)*_,t[6]=p*_,t[7]=(n*a-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ka.makeScale(t,e)),this}rotate(t){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ka.makeRotation(-t)),this}translate(t,e){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};cc.prototype.isMatrix3=!0;var Kt=cc,Ka=new Kt,$c=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jc=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vd(){let i={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ve&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wi]:{primaries:t,whitePoint:n,transfer:sr,toXYZ:$c,fromXYZ:Jc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:$c,fromXYZ:Jc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var ce=Vd();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,To=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{as===void 0&&(as=or("canvas")),as.width=t.width,as.height=t.height;let s=as.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=as}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=or("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=li(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(li(e[n]/255)*255):e[n]=li(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gd=0,Ts=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(ja(s[o].image)):r.push(ja(s[o]))}else r=ja(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?To.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var Wd=0,Qa=new k,dn=class i extends Bn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=En,s=En,r=Se,o=Je,l=fn,a=Ke,c=i.DEFAULT_ANISOTROPY,d=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Us(),this.name="",this.source=new Ts(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qa).x}get height(){return this.source.getSize(Qa).y}get depth(){return this.source.getSize(Qa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tn:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case bs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tn:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case bs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=kl;dn.DEFAULT_ANISOTROPY=1;var hc=class hc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],d=a[4],m=a[8],u=a[1],p=a[5],x=a[9],_=a[2],g=a[6],f=a[10];if(Math.abs(d-u)<.01&&Math.abs(m-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(m+_)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,E=(p+1)/2,R=(f+1)/2,M=(d+u)/4,h=(m+_)/4,v=(x+g)/4;return T>E&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=M/n,r=h/n):E>R?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=M/s,r=v/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=h/r,s=v/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-x)*(g-x)+(m-_)*(m-_)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(g-x)/y,this.y=(m-_)/y,this.z=(u-d)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hc.prototype.isVector4=!0;var ge=hc,Ao=class extends Bn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Se,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Se,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=t,a.height=e,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ts(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ue=class extends Ao{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ar=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pe,this.minFilter=pe,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xi=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pe,this.minFilter=pe,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qo=class qo{constructor(t,e,n,s,r,o,l,a,c,d,m,u,p,x,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,d,m,u,p,x,_,g)}set(t,e,n,s,r,o,l,a,c,d,m,u,p,x,_,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=l,f[13]=a,f[2]=c,f[6]=d,f[10]=m,f[14]=u,f[3]=p,f[7]=x,f[11]=_,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),o=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),d=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let u=o*d,p=o*m,x=l*d,_=l*m;e[0]=a*d,e[4]=-a*m,e[8]=c,e[1]=p+x*c,e[5]=u-_*c,e[9]=-l*a,e[2]=_-u*c,e[6]=x+p*c,e[10]=o*a}else if(t.order==="YXZ"){let u=a*d,p=a*m,x=c*d,_=c*m;e[0]=u+_*l,e[4]=x*l-p,e[8]=o*c,e[1]=o*m,e[5]=o*d,e[9]=-l,e[2]=p*l-x,e[6]=_+u*l,e[10]=o*a}else if(t.order==="ZXY"){let u=a*d,p=a*m,x=c*d,_=c*m;e[0]=u-_*l,e[4]=-o*m,e[8]=x+p*l,e[1]=p+x*l,e[5]=o*d,e[9]=_-u*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let u=o*d,p=o*m,x=l*d,_=l*m;e[0]=a*d,e[4]=x*c-p,e[8]=u*c+_,e[1]=a*m,e[5]=_*c+u,e[9]=p*c-x,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let u=o*a,p=o*c,x=l*a,_=l*c;e[0]=a*d,e[4]=_-u*m,e[8]=x*m+p,e[1]=m,e[5]=o*d,e[9]=-l*d,e[2]=-c*d,e[6]=p*m+x,e[10]=u-_*m}else if(t.order==="XZY"){let u=o*a,p=o*c,x=l*a,_=l*c;e[0]=a*d,e[4]=-m,e[8]=c*d,e[1]=u*m+_,e[5]=o*d,e[9]=p*m-x,e[2]=x*m-p,e[6]=l*d,e[10]=_*m+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xd,t,qd)}lookAt(t,e,n){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),fi.crossVectors(n,gn),fi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),fi.crossVectors(n,gn)),fi.normalize(),Gr.crossVectors(gn,fi),s[0]=fi.x,s[4]=Gr.x,s[8]=gn.x,s[1]=fi.y,s[5]=Gr.y,s[9]=gn.y,s[2]=fi.z,s[6]=Gr.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],d=n[1],m=n[5],u=n[9],p=n[13],x=n[2],_=n[6],g=n[10],f=n[14],y=n[3],T=n[7],E=n[11],R=n[15],M=s[0],h=s[4],v=s[8],S=s[12],b=s[1],P=s[5],N=s[9],w=s[13],I=s[2],U=s[6],z=s[10],D=s[14],W=s[3],V=s[7],K=s[11],rt=s[15];return r[0]=o*M+l*b+a*I+c*W,r[4]=o*h+l*P+a*U+c*V,r[8]=o*v+l*N+a*z+c*K,r[12]=o*S+l*w+a*D+c*rt,r[1]=d*M+m*b+u*I+p*W,r[5]=d*h+m*P+u*U+p*V,r[9]=d*v+m*N+u*z+p*K,r[13]=d*S+m*w+u*D+p*rt,r[2]=x*M+_*b+g*I+f*W,r[6]=x*h+_*P+g*U+f*V,r[10]=x*v+_*N+g*z+f*K,r[14]=x*S+_*w+g*D+f*rt,r[3]=y*M+T*b+E*I+R*W,r[7]=y*h+T*P+E*U+R*V,r[11]=y*v+T*N+E*z+R*K,r[15]=y*S+T*w+E*D+R*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],d=t[2],m=t[6],u=t[10],p=t[14],x=t[3],_=t[7],g=t[11],f=t[15],y=a*p-c*u,T=l*p-c*m,E=l*u-a*m,R=o*p-c*d,M=o*u-a*d,h=o*m-l*d;return e*(_*y-g*T+f*E)-n*(x*y-g*R+f*M)+s*(x*T-_*R+f*h)-r*(x*E-_*M+g*h)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],d=t[10];return e*(o*d-l*c)-n*(r*d-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],d=t[8],m=t[9],u=t[10],p=t[11],x=t[12],_=t[13],g=t[14],f=t[15],y=e*l-n*o,T=e*a-s*o,E=e*c-r*o,R=n*a-s*l,M=n*c-r*l,h=s*c-r*a,v=d*_-m*x,S=d*g-u*x,b=d*f-p*x,P=m*g-u*_,N=m*f-p*_,w=u*f-p*g,I=y*w-T*N+E*P+R*b-M*S+h*v;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/I;return t[0]=(l*w-a*N+c*P)*U,t[1]=(s*N-n*w-r*P)*U,t[2]=(_*h-g*M+f*R)*U,t[3]=(u*M-m*h-p*R)*U,t[4]=(a*b-o*w-c*S)*U,t[5]=(e*w-s*b+r*S)*U,t[6]=(g*E-x*h-f*T)*U,t[7]=(d*h-u*E+p*T)*U,t[8]=(o*N-l*b+c*v)*U,t[9]=(n*b-e*N-r*v)*U,t[10]=(x*M-_*E+f*y)*U,t[11]=(m*E-d*M-p*y)*U,t[12]=(l*S-o*P-a*v)*U,t[13]=(e*P-n*S+s*v)*U,t[14]=(_*T-x*R-g*y)*U,t[15]=(d*R-m*T+u*y)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,d=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,d*l+n,d*a-s*o,0,c*a-s*l,d*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,d=o+o,m=l+l,u=r*c,p=r*d,x=r*m,_=o*d,g=o*m,f=l*m,y=a*c,T=a*d,E=a*m,R=n.x,M=n.y,h=n.z;return s[0]=(1-(_+f))*R,s[1]=(p+E)*R,s[2]=(x-T)*R,s[3]=0,s[4]=(p-E)*M,s[5]=(1-(u+f))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(x+T)*h,s[9]=(g-y)*h,s[10]=(1-(u+_))*h,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ls.set(s[0],s[1],s[2]).length(),l=ls.set(s[4],s[5],s[6]).length(),a=ls.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Nn.copy(this);let c=1/o,d=1/l,m=1/a;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=d,Nn.elements[5]*=d,Nn.elements[6]*=d,Nn.elements[8]*=m,Nn.elements[9]*=m,Nn.elements[10]*=m,e.setFromRotationMatrix(Nn),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=wn,a=!1){let c=this.elements,d=2*r/(e-t),m=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),x,_;if(a)x=r/(o-r),_=o*r/(o-r);else if(l===wn)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(l===rr)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=wn,a=!1){let c=this.elements,d=2/(e-t),m=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),x,_;if(a)x=1/(o-r),_=o/(o-r);else if(l===wn)x=-2/(o-r),_=-(o+r)/(o-r);else if(l===rr)x=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};qo.prototype.isMatrix4=!0;var ee=qo,ls=new k,Nn=new ee,Xd=new k(0,0,0),qd=new k(1,1,1),fi=new k,Gr=new k,gn=new k,Kc=new ee,jc=new Ve,An=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],d=s[9],m=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-ne(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jc.setFromEuler(this),this.setFromQuaternion(jc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yd=0,Qc=new k,cs=new Ve,ni=new ee,Wr=new k,$s=new k,Zd=new k,$d=new Ve,th=new k(1,0,0),eh=new k(0,1,0),nh=new k(0,0,1),ih={type:"added"},Jd={type:"removed"},hs={type:"childadded",child:null},tl={type:"childremoved",child:null},el=!0,nl=!0,Jn=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new An,n=new Ve,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Kt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=el,this.matrixWorldAutoUpdate=nl,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(th,t)}rotateY(t){return this.rotateOnAxis(eh,t)}rotateZ(t){return this.rotateOnAxis(nh,t)}translateOnAxis(t,e){return Qc.copy(t).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(th,t)}translateY(t){return this.translateOnAxis(eh,t)}translateZ(t){return this.translateOnAxis(nh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wr.copy(t):Wr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt($s,Wr,this.up):ni.lookAt(Wr,$s,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(ni),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ih),hs.child=t,this.dispatchEvent(hs),hs.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jd),tl.child=t,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ih),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,Zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,$d,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,d=a.length;c<d;c++){let m=a[c];r(t.shapes,m)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),d=o(t.images),m=o(t.shapes),u=o(t.skeletons),p=o(t.animations),x=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(l){let a=[];for(let c in l){let d=l[c];delete d.metadata,a.push(d)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),el}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),el=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nl=t}};Jn.DEFAULT_UP=new k(0,1,0);var vn=class extends Jn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kd={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),f=this._getHandJoint(c,_);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let d=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=d.position.distanceTo(m.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Kd)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},zi={h:0,s:0,l:0};function il(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var de=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=tc(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=il(o,r,t+1/3),this.g=il(o,r,t),this.b=il(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let n=ou[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return ce.workingToColorSpace(sn.copy(this),t),Math.round(ne(sn.r*255,0,255))*65536+Math.round(ne(sn.g*255,0,255))*256+Math.round(ne(sn.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(sn.copy(this),e);let n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,d=(l+o)/2;if(l===o)a=0,c=0;else{let m=o-l;switch(c=d<=.5?m/(o+l):m/(2-o-l),o){case n:a=(s-r)/m+(s<r?6:0);break;case s:a=(r-n)/m+2;break;case r:a=(n-s)/m+4;break}a/=6}return t.h=a,t.s=c,t.l=d,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=cn){ce.workingToColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,s=sn.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(zi),Un.s===0&&(Un.h=zi.h),zi.s===0&&(zi.h=Un.h);let n=nr(Un.h,zi.h,e),s=nr(Un.s,zi.s,e),r=nr(Un.l,zi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new de;de.NAMES=ou;var Xi=class extends Jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new k,ii=new k,sl=new k,si=new k,us=new k,ds=new k,sh=new k,rl=new k,ol=new k,al=new k,ll=new ge,cl=new ge,hl=new ge,cr=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),ii.subVectors(n,e),sl.subVectors(t,e);let o=Fn.dot(Fn),l=Fn.dot(ii),a=Fn.dot(sl),c=ii.dot(ii),d=ii.dot(sl),m=o*c-l*l;if(m===0)return r.set(0,0,0),null;let u=1/m,p=(c*a-l*d)*u,x=(o*d-l*a)*u;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,si)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,si.x),a.addScaledVector(o,si.y),a.addScaledVector(l,si.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return ll.setScalar(0),cl.setScalar(0),hl.setScalar(0),ll.fromBufferAttribute(t,e),cl.fromBufferAttribute(t,n),hl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ll,r.x),o.addScaledVector(cl,r.y),o.addScaledVector(hl,r.z),o}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),ii.subVectors(t,e),Fn.cross(ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Fn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;us.subVectors(s,n),ds.subVectors(r,n),rl.subVectors(t,n);let a=us.dot(rl),c=ds.dot(rl);if(a<=0&&c<=0)return e.copy(n);ol.subVectors(t,s);let d=us.dot(ol),m=ds.dot(ol);if(d>=0&&m<=d)return e.copy(s);let u=a*m-d*c;if(u<=0&&a>=0&&d<=0&&a-d>0)return o=a/(a-d),e.copy(n).addScaledVector(us,o);al.subVectors(t,r);let p=us.dot(al),x=ds.dot(al);if(x>=0&&p<=x)return e.copy(r);let _=p*c-a*x;if(_<=0&&c>=0&&x<=0)return l=c/(c-x),e.copy(n).addScaledVector(ds,l);let g=d*x-p*m;if(g<=0&&m-d>=0&&p-x>=0)return sh.subVectors(r,s),l=(m-d)/(m-d+(p-x)),e.copy(s).addScaledVector(sh,l);let f=1/(g+_+u);return o=_*f,l=u*f,e.copy(n).addScaledVector(us,o).addScaledVector(ds,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xr.copy(n.boundingBox)),Xr.applyMatrix4(t.matrixWorld),this.union(Xr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Js),qr.subVectors(this.max,Js),fs.subVectors(t.a,Js),ps.subVectors(t.b,Js),ms.subVectors(t.c,Js),!ul(jd,fs,ps,ms,qr)))return!1;pi.subVectors(ps,fs),mi.subVectors(ms,ps),ki.subVectors(fs,ms);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-ki.z,ki.y,pi.z,0,-pi.x,mi.z,0,-mi.x,ki.z,0,-ki.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-ki.y,ki.x,0];return ul(e,fs,ps,ms,qr)?(Yr.crossVectors(pi,mi),e=[Yr.x,Yr.y,Yr.z],ul(e,fs,ps,ms,qr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ri=[new k,new k,new k,new k,new k,new k,new k,new k],On=new k,Xr=new Rn,fs=new k,ps=new k,ms=new k,pi=new k,mi=new k,ki=new k,Js=new k,qr=new k,Yr=new k,Hi=new k,jd=[1,0,0,0,1,0,0,0,1];function ul(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Hi.fromArray(i,r);let l=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),a=t.dot(Hi),c=e.dot(Hi),d=n.dot(Hi);if(Math.max(-Math.max(a,c,d),Math.min(a,c,d))>l)return!1}return!0}var Be=new k,Zr=new Bt,Qd=0,un=class extends Bn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qh,this.updateRanges=[],this.gpuType=Fe,this.version=0,this._normalizationScale=t!==void 0?ec(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zr.fromBufferAttribute(this,e),Zr.applyMatrix3(t),this.setXY(e,Zr.x,Zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):su(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ru(t,this.array)}};var hr=class extends un{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ur=class extends un{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends un{constructor(t,e,n){super(new Float32Array(t),e,n)}},tf=new Rn,Ks=new k,dl=new k,vi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);let e=Ks.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ks,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(dl)),this.expandByPoint(Ks.copy(t.center).sub(dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ef=0,bn=new ee,fl=new Jn,gs=new k,xn=new Rn,js=new Rn,qn=new k,$r=new k,Jr=new k,ze=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ed(t)?ur:hr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return fl.lookAt(t),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?($r.addVectors(this.boundingBox.min,xn.min),Jr.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint($r),this.boundingBox.expandByPoint(Jr)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];js.setFromBufferAttribute(l),this.morphTargetsRelative?($r.addVectors(xn.min,js.min),Jr.addVectors(xn.max,js.max),xn.expandByPoint($r),xn.expandByPoint(Jr)):(xn.expandByPoint(js.min),xn.expandByPoint(js.max))}xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qn));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,d=l.count;c<d;c++)qn.fromBufferAttribute(l,c),a&&(gs.fromBufferAttribute(t,c),qn.add(gs)),s=Math.max(s,n.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new un(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let S=0;S<n.count;S++)l[S]=new k,a[S]=new k;let d=new k,m=new k,u=new k,p=new Bt,x=new Bt,_=new Bt,g=new k,f=new k;function y(S,b,P){c[S]=c[b]=c[P]=1,d.fromBufferAttribute(n,S),m.fromBufferAttribute(n,b),u.fromBufferAttribute(n,P),p.fromBufferAttribute(r,S),x.fromBufferAttribute(r,b),_.fromBufferAttribute(r,P),m.sub(d),u.sub(d),x.sub(p),_.sub(p);let N=1/(x.x*_.y-_.x*x.y);isFinite(N)&&(g.copy(m).multiplyScalar(_.y).addScaledVector(u,-x.y).multiplyScalar(N),f.copy(u).multiplyScalar(x.x).addScaledVector(m,-_.x).multiplyScalar(N),l[S].add(g),l[b].add(g),l[P].add(g),a[S].add(f),a[b].add(f),a[P].add(f))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let S=0,b=T.length;S<b;++S){let P=T[S],N=P.start,w=P.count;for(let I=N,U=Math.min(t.count,N+w);I<U;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let E=new k,R=new k,M=new k,h=new k;function v(S){M.fromBufferAttribute(s,S),h.copy(M);let b=l[S];E.copy(b),E.sub(M.multiplyScalar(M.dot(b))).normalize(),E.lengthSq()===0&&(Math.abs(h.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(h,E).normalize()),R.crossVectors(h,b);let N=R.dot(a[S])<0?-1:1;o.setXYZW(S,E.x,E.y,E.z,N)}for(let S=0,b=n.count;S<b;++S)c[S]&&v(S);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new k,r=new k,o=new k,l=new k,a=new k,c=new k,d=new k,m=new k;if(t)for(let u=0,p=t.count;u<p;u+=3){let x=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),d.subVectors(o,r),m.subVectors(s,r),d.cross(m),l.fromBufferAttribute(n,x),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.add(d),a.add(d),c.add(d),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),d.subVectors(o,r),m.subVectors(s,r),d.cross(m),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qn.fromBufferAttribute(t,e),qn.normalize(),t.setXYZ(e,qn.x,qn.y,qn.z)}toNonIndexed(){function t(l,a){let c=l.array,d=l.itemSize,m=l.normalized,u=new c.constructor(a.length*d),p=0,x=0;for(let _=0,g=a.length;_<g;_++){l.isInterleavedBufferAttribute?p=a[_]*l.data.stride+l.offset:p=a[_]*d;for(let f=0;f<d;f++)u[x++]=c[p++]}return new un(u,d,m)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let d=0,m=c.length;d<m;d++){let u=c[d],p=t(u,n);a.push(p)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],d=[];for(let m=0,u=c.length;m<u;m++){let p=c[m];d.push(p.toJSON(t.data))}d.length>0&&(s[a]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],m=r[c];for(let u=0,p=m.length;u<p;u++)d.push(m[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,d=o.length;c<d;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pl=new k,nf=new k,sf=new Kt,hn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pl.subVectors(n,e).cross(nf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(pl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sf.getNormalMatrix(t),s=this.coplanarPoint(pl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rf=0,qi=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=Ls,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Il,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xo,this.stencilZFail=xo,this.stencilZPass=xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new de().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var oi=new k,ml=new k,Kr=new k,jr=new k,Rs=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ml.copy(t).add(e).multiplyScalar(.5),Kr.copy(e).sub(t).normalize(),jr.copy(this.origin).sub(ml);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Kr),l=jr.dot(this.direction),a=-jr.dot(Kr),c=jr.lengthSq(),d=Math.abs(1-o*o),m,u,p,x;if(d>0)if(m=o*a-l,u=o*l-a,x=r*d,m>=0)if(u>=-x)if(u<=x){let _=1/d;m*=_,u*=_,p=m*(m+o*u+2*l)+u*(o*m+u+2*a)+c}else u=r,m=Math.max(0,-(o*u+l)),p=-m*m+u*(u+2*a)+c;else u=-r,m=Math.max(0,-(o*u+l)),p=-m*m+u*(u+2*a)+c;else u<=-x?(m=Math.max(0,-(-o*r+l)),u=m>0?-r:Math.min(Math.max(-r,-a),r),p=-m*m+u*(u+2*a)+c):u<=x?(m=0,u=Math.min(Math.max(-r,-a),r),p=u*(u+2*a)+c):(m=Math.max(0,-(o*r+l)),u=m>0?r:Math.min(Math.max(-r,-a),r),p=-m*m+u*(u+2*a)+c);else u=o>0?-r:r,m=Math.max(0,-(o*u+l)),p=-m*m+u*(u+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(ml).addScaledVector(Kr,u),p}intersectSphere(t,e){if(t.radius<0)return null;oi.subVectors(t.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),d>=0?(r=(t.min.y-u.y)*d,o=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,o=(t.min.y-u.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(l=(t.min.z-u.z)*m,a=(t.max.z-u.z)*m):(l=(t.max.z-u.z)*m,a=(t.min.z-u.z)*m),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,d=l.z,m=t.x-o.x,u=t.y-o.y,p=t.z-o.z,x=e.x-o.x,_=e.y-o.y,g=e.z-o.z,f=n.x-o.x,y=n.y-o.y,T=n.z-o.z,E=Math.abs(a),R=Math.abs(c),M=Math.abs(d),h,v,S,b,P,N,w,I,U,z,D,W;if(E>=R&&E>=M?(S=a,N=m,U=x,W=f,a>=0?(h=c,v=d,b=u,P=p,w=_,I=g,z=y,D=T):(h=d,v=c,b=p,P=u,w=g,I=_,z=T,D=y)):R>=M?(S=c,N=u,U=_,W=y,c>=0?(h=d,v=a,b=p,P=m,w=g,I=x,z=T,D=f):(h=a,v=d,b=m,P=p,w=x,I=g,z=f,D=T)):(S=d,N=p,U=g,W=T,d>=0?(h=a,v=c,b=m,P=u,w=x,I=_,z=f,D=y):(h=c,v=a,b=u,P=m,w=_,I=x,z=y,D=f)),S===0)return null;let V=h/S,K=v/S,rt=1/S,ut=b-V*N,Z=P-K*N,F=w-V*U,G=I-K*U,$=z-V*W,Q=D-K*W,et=$*G-Q*F,pt=ut*Q-Z*$,Rt=F*Z-G*ut;if(s){if(et<0||pt<0||Rt<0)return null}else if((et<0||pt<0||Rt<0)&&(et>0||pt>0||Rt>0))return null;let ot=et+pt+Rt;if(ot===0)return null;let Et=rt*(et*N+pt*U+Rt*W);return(ot>0?Et<0:Et>0)?null:this.at(Et/ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ro=class extends qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rh=new ee,Vi=new Rs,Qr=new vi,oh=new k,to=new k,eo=new k,no=new k,ah=new k,lh=new k,ch=new k,io=new Bt,so=new Bt,ro=new Bt,gl=new ge,oo=new ge,hh=new k,ao=new k,ye=class extends Jn{constructor(t=new ze,e=new Ro){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){oo.setScalar(0);for(let c=0,d=o.length;c<d;c++){let m=a[c];m!==0&&(gl.fromBufferAttribute(o[c],e),l?oo.addScaledVector(gl,m):oo.addScaledVector(gl.sub(n),m))}n.add(oo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(Qr.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Qr,oh)===null||Vi.origin.distanceToSquared(oh)>(t.far-t.near)**2))&&(rh.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(rh),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,m=r.attributes.normal,u=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let x=0,_=u.length;x<_;x++){let g=u[x],f=o[g.materialIndex],y=Math.max(g.start,p.start),T=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let E=y,R=T;E<R;E+=3){let M=l.getX(E),h=l.getX(E+1),v=l.getX(E+2);s=lo(this,f,t,n,c,d,m,M,h,v),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=x,f=_;g<f;g+=3){let y=l.getX(g),T=l.getX(g+1),E=l.getX(g+2);s=lo(this,o,t,n,c,d,m,y,T,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let x=0,_=u.length;x<_;x++){let g=u[x],f=o[g.materialIndex],y=Math.max(g.start,p.start),T=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let E=y,R=T;E<R;E+=3){let M=E,h=E+1,v=E+2;s=lo(this,f,t,n,c,d,m,M,h,v),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let g=x,f=_;g<f;g+=3){let y=g,T=g+1,E=g+2;s=lo(this,o,t,n,c,d,m,y,T,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function of(i,t,e,n,s,r,o,l){let a;if(t.side===je?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===jn,l),a===null)return null;ao.copy(l),ao.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ao);return c<e.near||c>e.far?null:{distance:c,point:ao.clone(),object:i}}function lo(i,t,e,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,to),i.getVertexAttribute("position",a,eo),i.getVertexAttribute("position",c,no);let d=of(i,t,e,n,to,eo,no,hh);if(d){let m=new k;cr.getBarycoord(hh,to,eo,no,m),s&&(i.getVertexAttribute("uv",l,io),i.getVertexAttribute("uv",a,so),i.getVertexAttribute("uv",c,ro),d.uv=new Bt().addScaledVector(io,m.x).addScaledVector(so,m.y).addScaledVector(ro,m.z)),r&&(i.getVertexAttribute("uv1",l,io),i.getVertexAttribute("uv1",a,so),i.getVertexAttribute("uv1",c,ro),d.uv1=new Bt().addScaledVector(io,m.x).addScaledVector(so,m.y).addScaledVector(ro,m.z)),o&&(i.getVertexAttribute("normal",l,ah),i.getVertexAttribute("normal",a,lh),i.getVertexAttribute("normal",c,ch),d.normal=new k().addScaledVector(ah,m.x).addScaledVector(lh,m.y).addScaledVector(ch,m.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:l,b:a,c,normal:new k,materialIndex:0};cr.getNormal(to,eo,no,u.normal),d.face=u,d.barycoord=m}return d}var dr=class extends dn{constructor(t=null,e=1,n=1,s,r,o,l,a,c=pe,d=pe,m,u){super(null,o,l,a,c,d,s,r,m,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kn=class extends un{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xs=new ee,uh=new ee,co=[],dh=new Rn,af=new ee,Qs=new ye,tr=new vi,Yi=class extends ye{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,af)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),dh.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(dh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),tr.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(n),t.ray.intersectsSphere(tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),uh.multiplyMatrices(n,xs),Qs.matrixWorld=uh,Qs.raycast(t,co);for(let o=0,l=co.length;o<l;o++){let a=co[o];a.instanceId=r,a.object=this,e.push(a)}co.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new dr(new Float32Array(s*this.count),s,this.count,Ns,Fe));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gi=new vi,lf=new Bt(.5,.5),ho=new k,Zi=class{constructor(t=new hn,e=new hn,n=new hn,s=new hn,r=new hn,o=new hn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],d=r[4],m=r[5],u=r[6],p=r[7],x=r[8],_=r[9],g=r[10],f=r[11],y=r[12],T=r[13],E=r[14],R=r[15];if(s[0].setComponents(c-o,p-d,f-x,R-y).normalize(),s[1].setComponents(c+o,p+d,f+x,R+y).normalize(),s[2].setComponents(c+l,p+m,f+_,R+T).normalize(),s[3].setComponents(c-l,p-m,f-_,R-T).normalize(),n)s[4].setComponents(a,u,g,E).normalize(),s[5].setComponents(c-a,p-u,f-g,R-E).normalize();else if(s[4].setComponents(c-a,p-u,f-g,R-E).normalize(),e===wn)s[5].setComponents(c+a,p+u,f+g,R+E).normalize();else if(e===rr)s[5].setComponents(a,u,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);let e=lf.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ho.x=s.normal.x>0?t.max.x:t.min.x,ho.y=s.normal.y>0?t.max.y:t.min.y,ho.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fh=new ee,Co=class i{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];fh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zi),n[s].setFromProjectionMatrix(fh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var fr=class extends dn{constructor(t=[],e=ci,n,s,r,o,l,a,c,d){super(t,e,n,s,r,o,l,a,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pr=class extends dn{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _n=class extends dn{constructor(t,e,n=zn,s,r,o,l=pe,a=pe,c,d=$n,m=1){if(d!==$n&&d!==Pn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:m};super(u,s,r,o,l,a,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ts(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},mr=class extends _n{constructor(t,e=zn,n=ci,s,r,o=pe,l=pe,a,c=$n){let d={width:t,height:t,depth:1},m=[d,d,d,d,d,d];super(t,t,e,n,s,r,o,l,a,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},gr=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Cs=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],d=[],m=[],u=0,p=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(m,2));function x(_,g,f,y,T,E,R,M,h,v,S){let b=E/h,P=R/v,N=E/2,w=R/2,I=M/2,U=h+1,z=v+1,D=0,W=0,V=new k;for(let K=0;K<z;K++){let rt=K*P-w;for(let ut=0;ut<U;ut++){let Z=ut*b-N;V[_]=Z*y,V[g]=rt*T,V[f]=I,c.push(V.x,V.y,V.z),V[_]=0,V[g]=0,V[f]=M>0?1:-1,d.push(V.x,V.y,V.z),m.push(ut/h),m.push(1-K/v),D+=1}}for(let K=0;K<v;K++)for(let rt=0;rt<h;rt++){let ut=u+rt+U*K,Z=u+rt+U*(K+1),F=u+(rt+1)+U*(K+1),G=u+(rt+1)+U*K;a.push(ut,Z,G),a.push(Z,F,G),W+=6}l.addGroup(p,W,S),p+=W,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Po=class i extends ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),c(n),d(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let T=new k,E=new k,R=new k;for(let M=0;M<e.length;M+=3)p(e[M+0],T),p(e[M+1],E),p(e[M+2],R),a(T,E,R,y)}function a(y,T,E,R){let M=R+1,h=[];for(let v=0;v<=M;v++){h[v]=[];let S=y.clone().lerp(E,v/M),b=T.clone().lerp(E,v/M),P=M-v;for(let N=0;N<=P;N++)N===0&&v===M?h[v][N]=S:h[v][N]=S.clone().lerp(b,N/P)}for(let v=0;v<M;v++)for(let S=0;S<2*(M-v)-1;S++){let b=Math.floor(S/2);S%2===0?(u(h[v][b+1]),u(h[v+1][b]),u(h[v][b])):(u(h[v][b+1]),u(h[v+1][b+1]),u(h[v+1][b]))}}function c(y){let T=new k;for(let E=0;E<r.length;E+=3)T.x=r[E+0],T.y=r[E+1],T.z=r[E+2],T.normalize().multiplyScalar(y),r[E+0]=T.x,r[E+1]=T.y,r[E+2]=T.z}function d(){let y=new k;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let E=g(y)/2/Math.PI+.5,R=f(y)/Math.PI+.5;o.push(E,1-R)}x(),m()}function m(){for(let y=0;y<o.length;y+=6){let T=o[y+0],E=o[y+2],R=o[y+4],M=Math.max(T,E,R),h=Math.min(T,E,R);M>.9&&h<.1&&(T<.2&&(o[y+0]+=1),E<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function p(y,T){let E=y*3;T.x=t[E+0],T.y=t[E+1],T.z=t[E+2]}function x(){let y=new k,T=new k,E=new k,R=new k,M=new Bt,h=new Bt,v=new Bt;for(let S=0,b=0;S<r.length;S+=9,b+=6){y.set(r[S+0],r[S+1],r[S+2]),T.set(r[S+3],r[S+4],r[S+5]),E.set(r[S+6],r[S+7],r[S+8]),M.set(o[b+0],o[b+1]),h.set(o[b+2],o[b+3]),v.set(o[b+4],o[b+5]),R.copy(y).add(T).add(E).divideScalar(3);let P=g(R);_(M,b+0,y,P),_(h,b+2,T,P),_(v,b+4,E,P)}}function _(y,T,E,R){R<0&&y.x===1&&(o[T]=y.x-1),E.x===0&&E.z===0&&(o[T]=R/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Io=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let d=n[s],u=n[s+1]-d,p=(o-d)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=e||(o.isVector2?new Bt:new k);return a.copy(l).sub(o).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],o=[],l=new k,a=new ee;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),m=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),u<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();let x=Math.acos(ne(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(a.makeRotationAxis(l,x))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ne(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(a.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function nc(){let i=0,t=0,e=0,n=0;function s(r,o,l,a){i=r,t=l,e=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,d,m){let u=(o-r)/c-(l-r)/(c+d)+(l-o)/d,p=(l-o)/d-(a-o)/(d+m)+(a-l)/m;u*=d,p*=d,s(o,l,u,p)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}var ph=new k,mh=new k,xl=new nc,vl=new nc,_l=new nc,_i=class extends Io{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,d;this.closed||l>0?c=s[(l-1)%r]:(mh.subVectors(s[0],s[1]).add(s[0]),c=mh);let m=s[l%r],u=s[(l+1)%r];if(this.closed||l+2<r?d=s[(l+2)%r]:(ph.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=ph),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(m),p),_=Math.pow(m.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p);_<1e-4&&(_=1),x<1e-4&&(x=_),g<1e-4&&(g=_),xl.initNonuniformCatmullRom(c.x,m.x,u.x,d.x,x,_,g),vl.initNonuniformCatmullRom(c.y,m.y,u.y,d.y,x,_,g),_l.initNonuniformCatmullRom(c.z,m.z,u.z,d.z,x,_,g)}else this.curveType==="catmullrom"&&(xl.initCatmullRom(c.x,m.x,u.x,d.x,this.tension),vl.initCatmullRom(c.y,m.y,u.y,d.y,this.tension),_l.initCatmullRom(c.z,m.z,u.z,d.z,this.tension));return n.set(xl.calc(a),vl.calc(a),_l.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Ps=class i extends Po{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var xr=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,d=a+1,m=t/l,u=e/a,p=[],x=[],_=[],g=[];for(let f=0;f<d;f++){let y=f*u-o;for(let T=0;T<c;T++){let E=T*m-r;x.push(E,-y,0),_.push(0,0,1),g.push(T/l),g.push(1-f/a)}}for(let f=0;f<a;f++)for(let y=0;y<l;y++){let T=y+c*f,E=y+c*(f+1),R=y+1+c*(f+1),M=y+1+c*f;p.push(T,E,M),p.push(E,R,M)}this.setIndex(p),this.setAttribute("position",new he(x,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var vr=class i extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,d=[],m=new k,u=new k,p=[],x=[],_=[],g=[];for(let f=0;f<=n;f++){let y=[],T=f/n,E=o+T*l,R=t*Math.cos(E),M=Math.sqrt(t*t-R*R),h=0;f===0&&o===0?h=.5/e:f===n&&a===Math.PI&&(h=-.5/e);for(let v=0;v<=e;v++){let S=v/e,b=s+S*r;m.x=-M*Math.cos(b),m.y=R,m.z=M*Math.sin(b),x.push(m.x,m.y,m.z),u.copy(m).normalize(),_.push(u.x,u.y,u.z),g.push(S+h,1-T),y.push(c++)}d.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){let T=d[f][y+1],E=d[f][y],R=d[f+1][y],M=d[f+1][y+1];(f!==0||o>0)&&p.push(T,E,M),(f!==n-1||a<Math.PI)&&p.push(E,R,M)}this.setIndex(p),this.setAttribute("position",new he(x,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(gh(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(gh(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function on(i){let t={};for(let e=0;e<i.length;e++){let n=ts(i[e]);for(let s in n)t[s]=n[s]}return t}function gh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ic(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var au={clone:ts,merge:on},hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Me=class extends qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hf,this.fragmentShader=uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=cf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new de().setHex(s.value);break;case"v2":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Lo=class extends Me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Do=class extends qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},No=class extends qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function uo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var yi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uo=class extends yi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ml,endingEnd:Ml}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Sl:r=t,l=2*e-n;break;case bl:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Sl:o=t,a=2*n-e;break;case bl:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,d=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,d=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),_=x*x,g=_*x,f=-u*g+2*u*_-u*x,y=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*x+1,T=(-1-p)*g+(1.5+p)*_+.5*x,E=p*g-p*_;for(let R=0;R!==l;++R)r[R]=f*o[d+R]+y*o[c+R]+T*o[a+R]+E*o[m+R];return r}},Fo=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,d=(n-e)/(s-e),m=1-d;for(let u=0;u!==l;++u)r[u]=o[c+u]*m+o[a+u]*d;return r}},Oo=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bo=class extends yi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,d=this.inTangents,m=this.outTangents;if(!d||!m){let x=(n-e)/(s-e),_=1-x;for(let g=0;g!==l;++g)r[g]=o[c+g]*_+o[a+g]*x;return r}let u=l*2,p=t-1;for(let x=0;x!==l;++x){let _=o[c+x],g=o[a+x],f=p*u+x*2,y=m[f],T=m[f+1],E=t*u+x*2,R=d[E],M=d[E+1],h=ff(n,e,y,R,s);r[x]=lu(h,_,T,M,g)}return r}};function lu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function df(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ff(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=lu(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=df(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vs(e,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vs(t.times,Array),values:vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),uo(t.settings)&&(n.settings={inTangents:vs(t.settings.inTangents,Array),outTangents:vs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Bo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ir:e=this.InterpolantFactoryMethodDiscrete;break;case wo:e=this.InterpolantFactoryMethodLinear;break;case go:e=this.InterpolantFactoryMethodSmooth;break;case yl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return go;case this.InterpolantFactoryMethodBezier:return yl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;uo(this.settings)&&(xh(this.settings.inTangents,t),xh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;uo(this.settings)&&(vh(this.settings.inTangents,t),vh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){Zt("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){Zt("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&Td(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===go,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],d=t[l+1];if(c!==d&&(l!==1||c!==t[0]))if(s)a=!0;else{let m=l*n,u=m-n,p=m+n;for(let x=0;x!==n;++x){let _=e[m+x];if(_!==e[u+x]||_!==e[p+x]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let m=l*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[m+p]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,uo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function vh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=wo;var Mi=class extends yn{constructor(t,e,n){super(t,e,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=ir;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};zo.prototype.ValueTypeName="color";var ko=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};ko.prototype.ValueTypeName="number";var Ho=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let d=c+l;c!==d;c+=4)Ve.slerpFlat(r,0,o,c-l,o,c,a);return r}},_r=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ho(this.times,this.values,this.getValueSize(),t)}};_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends yn{constructor(t,e,n){super(t,e,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=ir;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Vo.prototype.ValueTypeName="vector";var Go=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){l++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,l),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),a?a(d):d},this.setURLModifier=function(d){return a=d,this},this.addHandler=function(d,m){return c.push(d,m),this},this.removeHandler=function(d){let m=c.indexOf(d);return m!==-1&&c.splice(m,2),this},this.getHandler=function(d){for(let m=0,u=c.length;m<u;m+=2){let p=c[m],x=c[m+1];if(p.global&&(p.lastIndex=0),p.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cu=new Go,Wo=class{constructor(t){this.manager=t!==void 0?t:cu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var fo=new k,po=new Ve,Yn=new k,$i=class extends Jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fo,po,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(fo,po,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,Yn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},gi=new k,_h=new Bt,yh=new Bt,rn=class extends $i{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,_h,yh),e.subVectors(yh,_h)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(er*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var bi=class extends $i{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=d*this.view.offsetY,a=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var _s=-90,ys=1,Ei=class extends Jn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(_s,ys,t,e);s.layers=this.layers,this.add(s);let r=new rn(_s,ys,t,e);r.layers=this.layers,this.add(r);let o=new rn(_s,ys,t,e);o.layers=this.layers,this.add(o);let l=new rn(_s,ys,t,e);l.layers=this.layers,this.add(l);let a=new rn(_s,ys,t,e);a.layers=this.layers,this.add(a);let c=new rn(_s,ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,d]=this.children,m=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(m,u,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Xo=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var sc="\\[\\]\\.:\\/",pf=new RegExp("["+sc+"]","g"),rc="[^"+sc+"]",mf="[^"+sc.replace("\\.","")+"]",gf=/((?:WC+[\/:])*)/.source.replace("WC",rc),xf=/(WCOD+)?/.source.replace("WCOD",mf),vf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rc),_f=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rc),yf=new RegExp("^"+gf+xf+vf+_f+"$"),Mf=["material","materials","bones","map"],mo=["__proto__","constructor","prototype"],El=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pf,"")}static parseTrackName(t){let e=yf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(mo.includes(n)||mo.includes(e.objectIndex)||mo.includes(s)||mo.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=El;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gx=new Float32Array(1);var wi=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ne(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ne(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var uc=class uc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};uc.prototype.isMatrix2=!0;var wl=uc;var yr=class extends Bn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},ai=Sf();function Sf(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let a=0;a<256;++a){let c=a-127;c<-27?(n[a]=0,n[a|256]=32768,s[a]=24,s[a|256]=24):c<-14?(n[a]=1024>>-c-14,n[a|256]=1024>>-c-14|32768,s[a]=-c-1,s[a|256]=-c-1):c<=15?(n[a]=c+15<<10,n[a|256]=c+15<<10|32768,s[a]=13,s[a|256]=13):c<128?(n[a]=31744,n[a|256]=64512,s[a]=24,s[a|256]=24):(n[a]=31744,n[a|256]=64512,s[a]=13,s[a|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let a=1;a<1024;++a){let c=a<<13,d=0;for(;(c&8388608)===0;)c<<=1,d-=8388608;c&=-8388609,d+=947912704,r[a]=c|d}for(let a=1024;a<2048;++a)r[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(l[a]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:l}}function bf(i){Math.abs(i)>65504&&Xt("DataUtils.toHalfFloat(): Value out of range."),i=ne(i,-65504,65504),ai.floatView[0]=i;let t=ai.uint32View[0],e=t>>23&511;return ai.baseTable[e]+((t&8388607)>>ai.shiftTable[e])}function Ef(i){let t=i>>10;return ai.uint32View[0]=ai.mantissaTable[ai.offsetTable[t]+(i&1023)]+ai.exponentTable[t],ai.floatView[0]}var Ji=class{static toHalfFloat(t){return bf(t)}static fromHalfFloat(t){return Ef(t)}};function oc(i,t,e,n){let s=wf(n);switch(e){case ql:return i*t;case Ns:return i*t/s.components*s.byteLength;case Ko:return i*t/s.components*s.byteLength;case Ci:return i*t*2/s.components*s.byteLength;case jo:return i*t*2/s.components*s.byteLength;case Yl:return i*t*3/s.components*s.byteLength;case fn:return i*t*4/s.components*s.byteLength;case Qo:return i*t*4/s.components*s.byteLength;case Er:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ea:case ia:return Math.max(i,16)*Math.max(t,8)/4;case ta:case na:return Math.max(i,8)*Math.max(t,8)/2;case sa:case ra:case aa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oa:case Rr:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ua:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case da:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ma:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ga:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case va:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ya:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ba:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ea:case wa:case Ta:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Aa:case Ra:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Cr:case Ca:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wf(i){switch(i){case Ke:case Vl:return{byteLength:1,components:1};case Ds:case Gl:case we:return{byteLength:2,components:1};case $o:case Jo:return{byteLength:2,components:4};case zn:case Zo:case Fe:return{byteLength:4,components:1};case Wl:case Xl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Iu(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Af(i){let t=new WeakMap;function e(a,c){let d=a.array,m=a.usage,u=d.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,d,m),a.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=i.HALF_FLOAT;else if(d instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,d){let m=c.array,u=c.updateRanges;if(i.bindBuffer(d,a),u.length===0)i.bufferSubData(d,0,m);else{u.sort(s);let p=0;for(let x=1;x<u.length;x++){let _=u[p],g=u[x];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++p,u[p]=g)}u.length=p+1;for(let x=0,_=u.length;x<_;x++){let g=u[x];i.bufferSubData(d,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let m=t.get(a);(!m||m.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let d=t.get(a);if(d===void 0)t.set(a,e(a,c));else if(d.version<a.version){if(d.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,a,c),d.version=a.version}}return{get:r,remove:o,update:l}}var Rf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cf=`#ifdef USE_ALPHAHASH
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
#endif`,Pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,If=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Df=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nf=`#ifdef USE_AOMAP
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
#endif`,Uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ff=`#ifdef USE_BATCHING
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
#endif`,Of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hf=`#ifdef USE_IRIDESCENCE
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
#endif`,Vf=`#ifdef USE_BUMPMAP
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Kf=`#define PI 3.141592653589793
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
} // validated`,jf=`vec3 transformedNormal = objectNormal;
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
#endif`,Qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,np=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",sp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rp=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pp=`#ifdef USE_GRADIENTMAP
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
}`,mp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_p=`#ifdef USE_ANISOTROPY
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
#endif`,yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ep=`PhysicalMaterial material;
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
#endif`,wp=`uniform sampler2D dfgLUT;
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
}`,Tp=`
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
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Op=`#if defined( USE_POINTS_UV )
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
#endif`,Bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gp=`#ifdef USE_MORPHTARGETS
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
#endif`,Wp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jp=`#ifdef USE_NORMALMAP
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
#endif`,Kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dm=`float getShadowMask() {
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
}`,fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gm=`#ifdef USE_SKINNING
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
#endif`,xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ym=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mm=`#ifdef USE_TRANSMISSION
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
#endif`,Sm=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rm=`uniform sampler2D t2D;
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`uniform float backgroundBlurriness;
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`#include <common>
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
}`,Nm=`#if DEPTH_PACKING == 3200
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
}`,Um=`#define DISTANCE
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
}`,Fm=`#define DISTANCE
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`uniform float scale;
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
}`,km=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Gm=`#define LAMBERT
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
}`,Wm=`#define LAMBERT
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
}`,Xm=`#define MATCAP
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
}`,qm=`#define MATCAP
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
}`,Ym=`#define NORMAL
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
}`,Zm=`#define NORMAL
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
}`,$m=`#define PHONG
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
}`,Jm=`#define PHONG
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
}`,Km=`#define STANDARD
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
}`,jm=`#define STANDARD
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
}`,Qm=`#define TOON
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
}`,t0=`#define TOON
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
}`,e0=`uniform float size;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 color;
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
}`,r0=`uniform float rotation;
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
}`,o0=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Rf,alphahash_pars_fragment:Cf,alphamap_fragment:Pf,alphamap_pars_fragment:If,alphatest_fragment:Lf,alphatest_pars_fragment:Df,aomap_fragment:Nf,aomap_pars_fragment:Uf,batching_pars_vertex:Ff,batching_vertex:Of,begin_vertex:Bf,beginnormal_vertex:zf,bsdfs:kf,iridescence_fragment:Hf,bumpmap_pars_fragment:Vf,clipping_planes_fragment:Gf,clipping_planes_pars_fragment:Wf,clipping_planes_pars_vertex:Xf,clipping_planes_vertex:qf,color_fragment:Yf,color_pars_fragment:Zf,color_pars_vertex:$f,color_vertex:Jf,common:Kf,defaultnormal_vertex:jf,displacementmap_pars_vertex:Qf,displacementmap_vertex:tp,emissivemap_fragment:ep,emissivemap_pars_fragment:np,colorspace_fragment:ip,colorspace_pars_fragment:sp,envmap_fragment:rp,envmap_common_pars_fragment:op,envmap_pars_fragment:ap,envmap_pars_vertex:lp,envmap_physical_pars_fragment:_p,envmap_vertex:cp,fog_vertex:hp,fog_pars_vertex:up,fog_fragment:dp,fog_pars_fragment:fp,gradientmap_pars_fragment:pp,lightmap_pars_fragment:mp,lights_lambert_fragment:gp,lights_lambert_pars_fragment:xp,lights_pars_begin:vp,lights_toon_fragment:yp,lights_toon_pars_fragment:Mp,lights_phong_fragment:Sp,lights_phong_pars_fragment:bp,lights_physical_fragment:Ep,lights_physical_pars_fragment:wp,lights_fragment_begin:Tp,lights_fragment_maps:Ap,lights_fragment_end:Rp,lightprobes_pars_fragment:Cp,logdepthbuf_fragment:Pp,logdepthbuf_pars_fragment:Ip,logdepthbuf_pars_vertex:Lp,logdepthbuf_vertex:Dp,map_fragment:Np,map_pars_fragment:Up,map_particle_fragment:Fp,map_particle_pars_fragment:Op,metalnessmap_fragment:Bp,metalnessmap_pars_fragment:zp,morphinstance_vertex:kp,morphcolor_vertex:Hp,morphnormal_vertex:Vp,morphtarget_pars_vertex:Gp,morphtarget_vertex:Wp,normal_fragment_begin:Xp,normal_fragment_maps:qp,normal_pars_fragment:Yp,normal_pars_vertex:Zp,normal_vertex:$p,normalmap_pars_fragment:Jp,clearcoat_normal_fragment_begin:Kp,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:Qp,iridescence_pars_fragment:tm,opaque_fragment:em,packing:nm,premultiplied_alpha_fragment:im,project_vertex:sm,dithering_fragment:rm,dithering_pars_fragment:om,roughnessmap_fragment:am,roughnessmap_pars_fragment:lm,shadowmap_pars_fragment:cm,shadowmap_pars_vertex:hm,shadowmap_vertex:um,shadowmask_pars_fragment:dm,skinbase_vertex:fm,skinning_pars_vertex:pm,skinning_vertex:mm,skinnormal_vertex:gm,specularmap_fragment:xm,specularmap_pars_fragment:vm,tonemapping_fragment:_m,tonemapping_pars_fragment:ym,transmission_fragment:Mm,transmission_pars_fragment:Sm,uv_pars_fragment:bm,uv_pars_vertex:Em,uv_vertex:wm,worldpos_vertex:Tm,background_vert:Am,background_frag:Rm,backgroundCube_vert:Cm,backgroundCube_frag:Pm,cube_vert:Im,cube_frag:Lm,depth_vert:Dm,depth_frag:Nm,distance_vert:Um,distance_frag:Fm,equirect_vert:Om,equirect_frag:Bm,linedashed_vert:zm,linedashed_frag:km,meshbasic_vert:Hm,meshbasic_frag:Vm,meshlambert_vert:Gm,meshlambert_frag:Wm,meshmatcap_vert:Xm,meshmatcap_frag:qm,meshnormal_vert:Ym,meshnormal_frag:Zm,meshphong_vert:$m,meshphong_frag:Jm,meshphysical_vert:Km,meshphysical_frag:jm,meshtoon_vert:Qm,meshtoon_frag:t0,points_vert:e0,points_frag:n0,shadow_vert:i0,shadow_frag:s0,sprite_vert:r0,sprite_frag:o0},es=class extends ue{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cs(5,5,5),r=new Me({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Ki});r.uniforms.tEquirect.value=e;let o=new ye(s,r),l=e.minFilter;return e.minFilter===Je&&(e.minFilter=Se),new Ei(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},La=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ei(1,10,null),this._boxMesh=new ye(new Cs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ci||t.mapping===Ri?(this._cubemapMaterial===null&&(this._cubemapMaterial=uu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Da(i,t,e){return new es(i,{minFilter:Je,generateMipmaps:t,type:we,colorSpace:Wi,depthBuffer:e})}function Os(i,t,e){return new Me({name:i,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:je,blending:Ki,depthTest:!1,depthWrite:!1})}function hu(i){return Os(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uu(i){return Os(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var a0=256,du=256,l0=512,pc=class{constructor(t){this._cubeMapGenerator=new La(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ir(6/r),16),a0),l=Math.min(2*o,du),a=2/l,c=2/o,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Da(o,!1,!1),n.texture.minFilter=Se);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=c0());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(m.width/l),u.sourceSize.value=l,u.radius.value=o>16?Math.ceil(4*d/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ci||t.mapping===Ri?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ir(s),du),l0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Da(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function c0(){return Os("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},ti={basic:{uniforms:on([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:on([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new de(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:on([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:on([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:on([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new de(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:on([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:on([At.points,At.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:on([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:on([At.common,At.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:on([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:on([At.sprite,At.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:on([At.common,At.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:on([At.lights,At.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};ti.physical={uniforms:on([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Pa={r:0,b:0,g:0},h0=new ee,Lu=new Kt;Lu.set(-1,0,0,0,1,0,0,0,1);function u0(i,t,e,n,s,r){let o=new de(0),l=s===!0?0:1,a,c,d=null,m=0,u=null,p=new WeakMap,x=null;function _(R){let M=R.isScene===!0?R.background:null;if(M&&M.isTexture){let h=M.mapping;(h===ci||h===Ri||h===Sr||h===br)&&R.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(R):M=t.get(M)}return M}function g(R){let M=R.background,h=p.get(R);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},p.set(R,h));let v=R.backgroundBlurriness;if(h.texture!==M||h.version!==M.pmremVersion||h.blurriness!==v){let S=M.image;if(!(S&&(M.isCubeTexture===!0?S.length===6&&S.includes(void 0)===!1:S.height>0)))return null;x===null&&(x=new pc(i)),h.renderTarget=x.fromTexture(M,v,h.renderTarget),h.texture!==M&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),M.addEventListener("dispose",h.onTextureDispose),h.texture=M),h.version=M.pmremVersion,h.blurriness=v}return h.renderTarget.texture}function f(R){let M=!1,h=_(R);h===null?T(o,l):h&&h.isColor&&(T(h,1),M=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(R,M){let h=_(M);h&&h.isCubeTexture?(c===void 0&&(c=new ye(new Cs(1,1,1),new Me({name:"BackgroundCubeMaterial",uniforms:ts(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,S,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=h,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(h0.makeRotationFromEuler(M.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lu),c.material.toneMapped=ce.getTransfer(h.colorSpace)!==ve,(d!==h||m!==h.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=h,m=h.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):h&&h.isTexture&&(a===void 0&&(a=new ye(new xr(2,2),new Me({name:"BackgroundMaterial",uniforms:ts(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=h,a.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,a.material.toneMapped=ce.getTransfer(h.colorSpace)!==ve,h.matrixAutoUpdate===!0&&h.updateMatrix(),a.material.uniforms.uvTransform.value.copy(h.matrix),(d!==h||m!==h.version||u!==i.toneMapping)&&(a.material.needsUpdate=!0,d=h,m=h.version,u=i.toneMapping),a.layers.enableAll(),R.unshift(a,a.geometry,a.material,0,0,null))}function T(R,M){R.getRGB(Pa,ic(i)),e.buffers.color.setClear(Pa.r,Pa.g,Pa.b,M,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(R,M=1){o.set(R),l=M,T(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,T(o,l)},render:f,addToRenderList:y,dispose:E}}function d0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function l(P,N,w,I,U){let z=!1,D=m(P,I,w,N);r!==D&&(r=D,c(r.object)),z=p(P,I,w,U),z&&x(P,I,w,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,E(P,N,w,I),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function a(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function d(P){return i.deleteVertexArray(P)}function m(P,N,w,I){let U=I.wireframe===!0,z=n[N.id];z===void 0&&(z={},n[N.id]=z);let D=P.isInstancedMesh===!0?P.id:0,W=z[D];W===void 0&&(W={},z[D]=W);let V=W[w.id];V===void 0&&(V={},W[w.id]=V);let K=V[U];return K===void 0&&(K=u(a()),V[U]=K),K}function u(P){let N=[],w=[],I=[];for(let U=0;U<e;U++)N[U]=0,w[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:w,attributeDivisors:I,object:P,attributes:{},index:null}}function p(P,N,w,I){let U=r.attributes,z=N.attributes,D=0,W=w.getAttributes();for(let V in W)if(W[V].location>=0){let rt=U[V],ut=z[V];if(ut===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(ut=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(ut=P.instanceColor)),rt===void 0||rt.attribute!==ut||ut&&rt.data!==ut.data)return!0;D++}return r.attributesNum!==D||r.index!==I}function x(P,N,w,I){let U={},z=N.attributes,D=0,W=w.getAttributes();for(let V in W)if(W[V].location>=0){let rt=z[V];rt===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(rt=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(rt=P.instanceColor));let ut={};ut.attribute=rt,rt&&rt.data&&(ut.data=rt.data),U[V]=ut,D++}r.attributes=U,r.attributesNum=D,r.index=I}function _(){let P=r.newAttributes;for(let N=0,w=P.length;N<w;N++)P[N]=0}function g(P){f(P,0)}function f(P,N){let w=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;w[P]=1,I[P]===0&&(i.enableVertexAttribArray(P),I[P]=1),U[P]!==N&&(i.vertexAttribDivisor(P,N),U[P]=N)}function y(){let P=r.newAttributes,N=r.enabledAttributes;for(let w=0,I=N.length;w<I;w++)N[w]!==P[w]&&(i.disableVertexAttribArray(w),N[w]=0)}function T(P,N,w,I,U,z,D){D===!0?i.vertexAttribIPointer(P,N,w,U,z):i.vertexAttribPointer(P,N,w,I,U,z)}function E(P,N,w,I){_();let U=I.attributes,z=w.getAttributes(),D=N.defaultAttributeValues;for(let W in z){let V=z[W];if(V.location>=0){let K=U[W];if(K===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let rt=K.normalized,ut=K.itemSize,Z=t.get(K);if(Z===void 0)continue;let F=Z.buffer,G=Z.type,$=Z.bytesPerElement,Q=G===i.INT||G===i.UNSIGNED_INT||K.gpuType===Zo;if(K.isInterleavedBufferAttribute){let et=K.data,pt=et.isInterleavedBuffer===!0?et.stride:et.itemSize,Rt=K.offset;if(et.isInstancedInterleavedBuffer||et.isInstancedBufferAttribute){for(let ot=0;ot<V.locationSize;ot++)f(V.location+ot,et.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ot=0;ot<V.locationSize;ot++)g(V.location+ot);i.bindBuffer(i.ARRAY_BUFFER,F);for(let ot=0;ot<V.locationSize;ot++)T(V.location+ot,ut/V.locationSize,G,rt,pt*$,(Rt+ut/V.locationSize*ot)*$,Q)}else{if(K.isInstancedBufferAttribute){for(let et=0;et<V.locationSize;et++)f(V.location+et,K.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let et=0;et<V.locationSize;et++)g(V.location+et);i.bindBuffer(i.ARRAY_BUFFER,F);for(let et=0;et<V.locationSize;et++)T(V.location+et,ut/V.locationSize,G,rt,ut*$,ut/V.locationSize*et*$,Q)}}else if(D!==void 0){let rt=D[W];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(V.location,rt);break;case 3:i.vertexAttrib3fv(V.location,rt);break;case 4:i.vertexAttrib4fv(V.location,rt);break;default:i.vertexAttrib1fv(V.location,rt)}}}}y()}function R(){S();for(let P in n){let N=n[P];for(let w in N){let I=N[w];for(let U in I){let z=I[U];for(let D in z)d(z[D].object),delete z[D];delete I[U]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let N=n[P.id];for(let w in N){let I=N[w];for(let U in I){let z=I[U];for(let D in z)d(z[D].object),delete z[D];delete I[U]}}delete n[P.id]}function h(P){for(let N in n){let w=n[N];for(let I in w){let U=w[I];if(U[P.id]===void 0)continue;let z=U[P.id];for(let D in z)d(z[D].object),delete z[D];delete U[P.id]}}}function v(P){for(let N in n){let w=n[N],I=P.isInstancedMesh===!0?P.id:0,U=w[I];if(U!==void 0){for(let z in U){let D=U[z];for(let W in D)d(D[W].object),delete D[W];delete U[z]}delete w[I],Object.keys(w).length===0&&delete n[N]}}}function S(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:S,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:h,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function f0(i,t,e){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,d){d!==0&&(i.drawArraysInstanced(n,a,c,d),e.update(c,n,d))}function l(a,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,d);let u=0;for(let p=0;p<d;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function p0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(h){return!(h!==fn&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(h){let v=h===we&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==Ke&&h!==Fe&&!v&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=a(c);d!==c&&(Xt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:E,maxSamples:R,samples:M}}function m0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new hn,l=new Kt,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let p=m.length!==0||u||n!==0||s;return s=u,n=m.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){e=d(m,u,0)},this.setState=function(m,u,p){let x=m.clippingPlanes,_=m.clipIntersection,g=m.clipShadows,f=i.get(m);if(!s||x===null||x.length===0||r&&!g)r?d(null):c();else{let y=r?0:n,T=y*4,E=f.clippingState||null;a.value=E,E=d(x,u,T,p);for(let R=0;R!==T;++R)E[R]=e[R];f.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(m,u,p,x){let _=m!==null?m.length:0,g=null;if(_!==0){if(g=a.value,x!==!0||g===null){let f=p+_*4,y=u.matrixWorldInverse;l.getNormalMatrix(y),(g===null||g.length<f)&&(g=new Float32Array(f));for(let T=0,E=p;T!==_;++T,E+=4)o.copy(m[T]).applyMatrix4(y,l),o.normal.toArray(g,E),g[E+3]=o.constant}a.value=g,a.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var fu=256,g0=3,x0=20,Du=256,Nu=16,v0=3,_0=new k,y0=new de,Na=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new La(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=_0}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let m=a.autoClear,u=a.autoClearColor,p=a.autoClearDepth,x=a.autoClearStencil,_=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null&&(t.background=a.getClearColor(y0));let g=new Ei(n,s,d);return g.position.copy(l),g.update(a,t),a.autoClear=m,a.autoClearColor=u,a.autoClearDepth=p,a.autoClearStencil=x,t.background=_,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(fu,Ir(t))}_fromTexture(t,e){t.mapping===ci||t.mapping===Ri?this._setSize(t.image.length===0?fu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Da(t,!1,!1),n=Math.log2(t)-g0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Da(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=M0(),this._integrationMaterial=S0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Nu);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-v0)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(Du*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=b0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function M0(){return Os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Du}u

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
	`)}function S0(){return Os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nu}},`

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
	`)}function b0(){return Os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${x0}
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
	`)}function E0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Sr||p===br)if(t.has(u)){let x=t.get(u).texture;return l(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let _=new es(x.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),l(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,x=p===Sr||p===br,_=p===ci||p===Ri;if(x||_){let g=e.get(u),f=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new Na(i)),g=x?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return x&&y&&y.height>0||_&&y&&a(y)?(n===null&&(n=new Na(i)),g=x?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",d),g.texture):null}}}return u}function l(u,p){return p===Sr?u.mapping=ci:p===br&&(u.mapping=Ri),u}function a(u){let p=0,x=6;for(let _=0;_<x;_++)u[_]!==void 0&&p++;return p===x}function c(u){let p=u.target;p.removeEventListener("dispose",c);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function d(u){let p=u.target;p.removeEventListener("dispose",d);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function w0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Zn("WebGLRenderer: "+n+" extension not supported."),s}}}function T0(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function l(x){a(x.target)}function a(x){x.index!==null&&t.remove(x.index);for(let g in x.attributes)t.remove(x.attributes[g]);x.removeEventListener("dispose",l),delete s[x.id],o.unregister(x);let _=r.get(x);_&&(t.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function d(x){let _=x.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function m(x){let _=x.index,g=x.attributes.position,f=0;if(g===void 0)return;let y=_!==null?_.count:g.count-1,T=g.count>=65535?ur:hr,E=new T(Math.ceil(y/3)*6,1),R=E.array;if(_!==null){let h=_.array;f=_.version;for(let v=0,S=0;v<y;v+=3){let b=h[v+0],P=h[v+1],N=h[v+2];R[S++]=b,R[S++]=P,R[S++]=P,R[S++]=N,R[S++]=N,R[S++]=b}}else{f=g.version;for(let h=0,v=0;h<y;h+=3){let S=h+0,b=h+1,P=h+2;R[v++]=S,R[v++]=b,R[v++]=b,R[v++]=P,R[v++]=P,R[v++]=S}}E.version=f;let M=r.get(x);M&&t.remove(M),r.set(x,E)}function u(x){let _=r.get(x);if(_){let g=x.index;g!==null&&_.version<g.version&&m(x)}else m(x);return r.get(x)}function p(){for(let x in s){let _=s[x].deref();_!==void 0&&a(_)}}return{get:c,update:d,getWireframeAttribute:u,dispose:p}}function A0(i,t,e){let n;function s(m){n=m}let r,o;function l(m){r=m.type,o=m.bytesPerElement}function a(m,u){i.drawElements(n,u,r,m*o),e.update(u,n,1)}function c(m,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,m*o,p),e.update(u,n,p))}function d(m,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,p);let _=0;for(let g=0;g<p;g++)_+=u[g];e.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=d}function R0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function C0(i,t,e){let n=new WeakMap,s=new ge;function r(o,l,a){let c=o.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=d!==void 0?d.length:0,u=n.get(l);if(u===void 0||u.count!==m){let S=function(){h.dispose(),n.delete(l),l.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let p=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],T=0;p===!0&&(T=1),x===!0&&(T=2),_===!0&&(T=3);let E=l.attributes.position.count*T,R=1;E>t.maxTextureSize&&(R=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let M=new Float32Array(E*R*4*m),h=new ar(M,E,R,m);h.type=Fe,h.needsUpdate=!0;let v=T*4;for(let b=0;b<m;b++){let P=g[b],N=f[b],w=y[b],I=E*R*4*b;for(let U=0;U<P.count;U++){let z=U*v;p===!0&&(s.fromBufferAttribute(P,U),M[I+z+0]=s.x,M[I+z+1]=s.y,M[I+z+2]=s.z,M[I+z+3]=0),x===!0&&(s.fromBufferAttribute(N,U),M[I+z+4]=s.x,M[I+z+5]=s.y,M[I+z+6]=s.z,M[I+z+7]=0),_===!0&&(s.fromBufferAttribute(w,U),M[I+z+8]=s.x,M[I+z+9]=s.y,M[I+z+10]=s.z,M[I+z+11]=w.itemSize===4?s.w:1)}}u={count:m,texture:h,size:new Bt(E,R)},n.set(l,u),l.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let x=l.morphTargetsRelative?1:1-p;a.getUniforms().setValue(i,"morphTargetBaseInfluence",x),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function P0(i,t,e,n,s){let r=new WeakMap;function o(c){let d=s.render.frame,m=c.geometry,u=t.get(c,m);if(r.get(u)!==d&&(t.update(u),r.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return u}function l(){r=new WeakMap}function a(c){let d=c.target;d.removeEventListener("dispose",a),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:o,dispose:l}}var I0={[Dl]:"LINEAR_TONE_MAPPING",[Nl]:"REINHARD_TONE_MAPPING",[Ul]:"CINEON_TONE_MAPPING",[Fl]:"ACES_FILMIC_TONE_MAPPING",[Bl]:"AGX_TONE_MAPPING",[zl]:"NEUTRAL_TONE_MAPPING",[Ol]:"CUSTOM_TONE_MAPPING"};function L0(i,t,e,n,s,r){let o=new ue(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,d=new ze;d.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new he([0,2,0,0,2,0],2));let m=new Lo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ye(d,m),p=new bi(-1,1,1,-1,0,1),x=null,_=null,g=!1,f,y=null,T=[],E=!1,R=performance.now();this.setSize=function(M,h){o.setSize(M,h),l!==null&&l.setSize(M,h),a!==null&&a.setSize(M,h);for(let v=0;v<T.length;v++){let S=T[v];S.setSize&&S.setSize(M,h)}},this.setEffects=function(M){T=M,E=T.length>0&&T[0].isRenderPass===!0;let h=o.width,v=o.height;T.length>0&&l===null&&(l=new ue(h,v,{type:we,depthBuffer:!1,stencilBuffer:!1}),a=new ue(h,v,{type:we,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&T.some(b=>b.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new _n(h,v),r===!0&&(c.format=Pn,c.type=hi)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let b=0;b<T.length;b++){let P=T[b];P.setSize&&P.setSize(h,v),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,h){if(g||M.toneMapping===Cn&&T.length===0)return!1;if(y=h,h!==null){let v=h.width,S=h.height;(o.width!==v||o.height!==S)&&this.setSize(v,S)}return E===!1&&M.setRenderTarget(o),f=M.toneMapping,M.toneMapping=Cn,!0},this.hasRenderPass=function(){return E},this.end=function(M){M.toneMapping=f,g=!0;let h=performance.now(),v=(h-R)/1e3;R=h;let S=o,b=l;for(let P=0;P<T.length;P++){let N=T[P];N.enabled!==!1&&(N.render(M,b,S,v),N.needsSwap!==!1&&(S=b,b=b===l?a:l))}if(x!==M.outputColorSpace||_!==M.toneMapping){x=M.outputColorSpace,_=M.toneMapping,m.defines={},ce.getTransfer(x)===ve&&(m.defines.SRGB_TRANSFER="");let P=I0[_];P&&(m.defines[P]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=S.texture,M.setRenderTarget(y),M.render(u,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),d.dispose(),m.dispose()}}var Uu=new dn,Fu=new _n(1,1),Ou=new mr(1),Bu=new ar,zu=new xi,ku=new fr,pu=[],mu=[],gu=new Float32Array(16),xu=new Float32Array(9),vu=new Float32Array(4);function Bs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=pu[s];if(r===void 0&&(r=new Float32Array(s),pu[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fa(i,t){let e=mu[t];e===void 0&&(e=new Int32Array(t),mu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function D0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function N0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function U0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function O0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;vu.set(n),i.uniformMatrix2fv(this.addr,!1,vu),We(e,n)}}function B0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;xu.set(n),i.uniformMatrix3fv(this.addr,!1,xu),We(e,n)}}function z0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;gu.set(n),i.uniformMatrix4fv(this.addr,!1,gu),We(e,n)}}function k0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function H0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function W0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Oa(i){return i.version===0&&(i.compareFunction=Kl,i.needsUpdate=!0),i}function Z0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Oa(Fu):r=Uu,e.setTexture2D(t||r,s)}function $0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zu,s)}function J0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Oa(Ou):r=ku,e.setTextureCube(t||r,s)}function K0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bu,s)}function j0(i){switch(i){case 5126:return D0;case 35664:return N0;case 35665:return U0;case 35666:return F0;case 35674:return O0;case 35675:return B0;case 35676:return z0;case 5124:case 35670:return k0;case 35667:case 35671:return H0;case 35668:case 35672:return V0;case 35669:case 35673:return G0;case 5125:return W0;case 36294:return X0;case 36295:return q0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return Z0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return J0;case 36289:case 36303:case 36311:case 36292:return K0}}function Q0(i,t){i.uniform1fv(this.addr,t)}function tg(i,t){let e=Bs(t,this.size,2);i.uniform2fv(this.addr,e)}function eg(i,t){let e=Bs(t,this.size,3);i.uniform3fv(this.addr,e)}function ng(i,t){let e=Bs(t,this.size,4);i.uniform4fv(this.addr,e)}function ig(i,t){let e=Bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sg(i,t){let e=Bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rg(i,t){let e=Bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function og(i,t){i.uniform1iv(this.addr,t)}function ag(i,t){i.uniform2iv(this.addr,t)}function lg(i,t){i.uniform3iv(this.addr,t)}function cg(i,t){i.uniform4iv(this.addr,t)}function hg(i,t){i.uniform1uiv(this.addr,t)}function ug(i,t){i.uniform2uiv(this.addr,t)}function dg(i,t){i.uniform3uiv(this.addr,t)}function fg(i,t){i.uniform4uiv(this.addr,t)}function pg(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Oa(Fu):o=Uu;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function mg(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zu,r[o])}function gg(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Oa(Ou):o=ku;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function xg(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Bu,r[o])}function vg(i){switch(i){case 5126:return Q0;case 35664:return tg;case 35665:return eg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return og;case 35667:case 35671:return ag;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return hg;case 36294:return ug;case 36295:return dg;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return xg}}var mc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=j0(e.type)}},gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vg(e.type)}},xc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},dc=/(\w+)(\])?(\[|\.)?/g;function _u(i,t){i.seq.push(t),i.map[t.id]=t}function _g(i,t,e){let n=i.name,s=n.length;for(dc.lastIndex=0;;){let r=dc.exec(n),o=dc.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){_u(e,c===void 0?new mc(l,i,t):new gc(l,i,t));break}else{let m=e.map[l];m===void 0&&(m=new xc(l),_u(e,m)),e=m}}}var Fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);_g(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function yu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var yg=37297,Mg=0;function Sg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var Mu=new Kt;function bg(i){ce._getMatrix(Mu,ce.workingColorSpace,i);let t=`mat3( ${Mu.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case sr:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Su(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Sg(i.getShaderSource(t),l)}else return r}function Eg(i,t){let e=bg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wg={[Dl]:"Linear",[Nl]:"Reinhard",[Ul]:"Cineon",[Fl]:"ACESFilmic",[Bl]:"AgX",[zl]:"Neutral",[Ol]:"Custom"};function Tg(i,t){let e=wg[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ia=new k;function Ag(){ce.getLuminanceCoefficients(Ia);let i=Ia.x.toFixed(4),t=Ia.y.toFixed(4),e=Ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function Cg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Pg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function Dr(i){return i!==""}function bu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Eu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(i){return i.replace(Ig,Lg)}function Lg(i,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vc(e)}var Dg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wu(i){return i.replace(Dg,Ng)}function Ng(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Ug={[Mr]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function Fg(i){return Ug[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Og={[Ri]:"ENVMAP_MODE_REFRACTION"};function Bg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Og[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zg={[Ll]:"ENVMAP_BLENDING_MULTIPLY",[Vh]:"ENVMAP_BLENDING_MIX",[Gh]:"ENVMAP_BLENDING_ADD"};function kg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zg[i.combine]||"ENVMAP_BLENDING_NONE"}function Hg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=Fg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Bg(e),m=kg(e),u=Rg(e),p=Cg(r),x=s.createProgram(),_,g,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Dr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Dr).join(`
`),g.length>0&&(g+=`
`)):(_=[Tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),g=[Tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Cn?"#define TONE_MAPPING":"",e.toneMapping!==Cn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Cn?Tg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Eg("linearToOutputTexel",e.outputColorSpace),Ag(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),o=vc(o),o=bu(o,e),o=Eu(o,e),l=vc(l),l=bu(l,e),l=Eu(l,e),o=wu(o),l=wu(l),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Pr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=f+_+o,T=f+g+l,E=yu(s,s.VERTEX_SHADER,y),R=yu(s,s.FRAGMENT_SHADER,T);s.attachShader(x,E),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(b){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(E)||"",w=s.getShaderInfoLog(R)||"",I=P.trim(),U=N.trim(),z=w.trim(),D=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,R);else{let V=Su(s,E,"vertex"),K=Su(s,R,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+I+`
`+V+`
`+K)}else I!==""?Xt("WebGLProgram: Program Info Log:",I):(U===""||z==="")&&(W=!1);W&&(b.diagnostics={runnable:D,programLog:I,vertexShader:{log:U,prefix:_},fragmentShader:{log:z,prefix:g}})}s.deleteShader(E),s.deleteShader(R),h=new Fs(s,x),v=Pg(s,x)}let h;this.getUniforms=function(){return h===void 0&&M(this),h};let v;this.getAttributes=function(){return v===void 0&&M(this),v};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,yg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=R,this}var Vg=0,_c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yc(t),e.set(t,n)),n}},yc=class{constructor(t){this.id=Vg++,this.code=t,this.usedTimes=0}};function Gg(i){return i===Ci||i===Rr||i===Cr}function Wg(i,t,e,n,s,r){let o=new lr,l=new _c,a=new Set,c=[],d=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(h){return a.add(h),h===0?"uv":`uv${h}`}function x(h,v,S,b,P,N){let w=b.fog,I=P.geometry,U=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?b.environment:null,z=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,D=t.get(h.envMap||U,z),W=u[h.type],V=n.precision;h.precision!==null&&(V=n.getMaxPrecision(h.precision),V!==h.precision&&Xt("WebGLProgram.getParameters:",h.precision,"not supported, using",V,"instead."));let K=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,rt=K!==void 0?K.length:0,ut=0;I.morphAttributes.position!==void 0&&(ut=1),I.morphAttributes.normal!==void 0&&(ut=2),I.morphAttributes.color!==void 0&&(ut=3);let Z,F,G,$;if(W){let Tt=ti[W];Z=Tt.vertexShader,F=Tt.fragmentShader}else{Z=h.vertexShader,F=h.fragmentShader;let Tt=l.getVertexShaderStage(h),se=l.getFragmentShaderStage(h);l.update(h,Tt,se),G=Tt.id,$=se.id}let Q=i.getRenderTarget(),et=i.state.buffers.depth.getReversed(),pt=P.isInstancedMesh===!0,Rt=P.isBatchedMesh===!0,ot=!!h.map,Et=!!h.matcap,Ht=!!D,xt=Ht&&D.isPMREMTexture===!0,Pt=!!h.aoMap,Dt=!!h.lightMap,Wt=!!h.bumpMap&&h.wireframe===!1,It=!!h.normalMap,te=!!h.displacementMap,at=!!h.emissiveMap,dt=!!h.metalnessMap,Lt=!!h.roughnessMap,Ut=h.anisotropy>0,B=h.clearcoat>0,De=h.diffuseRoughness>0,ae=h.dispersion>0,_e=h.retroreflectivity>0,mt=h.iridescence>0,Ce=h.sheen>0,qt=h.transmission>0,jt=Ut&&!!h.anisotropyMap,L=B&&!!h.clearcoatMap,A=B&&!!h.clearcoatNormalMap,q=B&&!!h.clearcoatRoughnessMap,lt=De&&!!h.diffuseRoughnessMap,st=mt&&!!h.iridescenceMap,vt=mt&&!!h.iridescenceThicknessMap,yt=Ce&&!!h.sheenColorMap,nt=Ce&&!!h.sheenRoughnessMap,it=!!h.specularMap,_t=!!h.specularColorMap,Nt=!!h.specularIntensityMap,O=qt&&!!h.transmissionMap,tt=qt&&!!h.thicknessMap,ct=!!h.gradientMap,gt=!!h.alphaMap,bt=h.alphaTest>0,wt=!!h.alphaHash,Yt=!!h.extensions,ht=Cn;h.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ht=i.toneMapping);let ie=xt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,kt={shaderID:W,shaderType:h.type,shaderName:h.name,vertexShader:Z,fragmentShader:F,defines:h.defines,customVertexShaderID:G,customFragmentShaderID:$,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:V,batching:Rt,batchingColor:Rt&&P._colorsTexture!==null,instancing:pt,instancingColor:pt&&P.instanceColor!==null,instancingMorph:pt&&P.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:ot,matcap:Et,envMap:Ht,envMapMode:Ht&&D.mapping,envMapPMREM:xt,envMapMaxLod:xt?ie.length-1:null,envMapSize:xt?ie[0].width:null,aoMap:Pt,lightMap:Dt,bumpMap:Wt,normalMap:It,displacementMap:te,emissiveMap:at,normalMapObjectSpace:It&&h.normalMapType===qh,normalMapTangentSpace:It&&h.normalMapType===Zl,packedNormalMap:It&&h.normalMapType===Zl&&Gg(h.normalMap.format),metalnessMap:dt,roughnessMap:Lt,anisotropy:Ut,anisotropyMap:jt,clearcoat:B,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:q,diffuseRoughness:De,diffuseRoughnessMap:lt,dispersion:ae,retroreflection:_e,iridescence:mt,iridescenceMap:st,iridescenceThicknessMap:vt,sheen:Ce,sheenColorMap:yt,sheenRoughnessMap:nt,specularMap:it,specularColorMap:_t,specularIntensityMap:Nt,transmission:qt,transmissionMap:O,thicknessMap:tt,gradientMap:ct,opaque:h.transparent===!1&&h.blending===Ls&&h.alphaToCoverage===!1,alphaMap:gt,alphaTest:bt,alphaHash:wt,combine:h.combine,mapUv:ot&&p(h.map.channel),aoMapUv:Pt&&p(h.aoMap.channel),lightMapUv:Dt&&p(h.lightMap.channel),bumpMapUv:Wt&&p(h.bumpMap.channel),normalMapUv:It&&p(h.normalMap.channel),displacementMapUv:te&&p(h.displacementMap.channel),emissiveMapUv:at&&p(h.emissiveMap.channel),metalnessMapUv:dt&&p(h.metalnessMap.channel),roughnessMapUv:Lt&&p(h.roughnessMap.channel),anisotropyMapUv:jt&&p(h.anisotropyMap.channel),clearcoatMapUv:L&&p(h.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&p(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&p(h.diffuseRoughnessMap.channel),iridescenceMapUv:st&&p(h.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&p(h.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&p(h.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(h.sheenRoughnessMap.channel),specularMapUv:it&&p(h.specularMap.channel),specularColorMapUv:_t&&p(h.specularColorMap.channel),specularIntensityMapUv:Nt&&p(h.specularIntensityMap.channel),transmissionMapUv:O&&p(h.transmissionMap.channel),thicknessMapUv:tt&&p(h.thicknessMap.channel),alphaMapUv:gt&&p(h.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(It||Ut),vertexNormals:!!I.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(ot||gt),fog:!!w,useFog:h.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||I.attributes.normal===void 0&&It===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:et,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:ut,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:ot&&h.map.isVideoTexture===!0&&ce.getTransfer(h.map.colorSpace)===ve,decodeVideoTextureEmissive:at&&h.emissiveMap.isVideoTexture===!0&&ce.getTransfer(h.emissiveMap.colorSpace)===ve,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===$e,flipSided:h.side===je,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:Yt&&h.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&h.extensions.multiDraw===!0||Rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return kt.vertexUv1s=a.has(1),kt.vertexUv2s=a.has(2),kt.vertexUv3s=a.has(3),a.clear(),kt}function _(h){let v=[];if(h.shaderID?v.push(h.shaderID):(v.push(h.customVertexShaderID),v.push(h.customFragmentShaderID)),h.defines!==void 0)for(let S in h.defines)v.push(S),v.push(h.defines[S]);return h.isRawShaderMaterial===!1&&(g(v,h),f(v,h)),v.push(h.customProgramCacheKey),v.join()}function g(h,v){h.push(v.precision),h.push(v.outputColorSpace),h.push(v.envMapMode),h.push(v.envMapPMREM),h.push(v.envMapMaxLod),h.push(v.envMapSize),h.push(v.mapUv),h.push(v.alphaMapUv),h.push(v.lightMapUv),h.push(v.aoMapUv),h.push(v.bumpMapUv),h.push(v.normalMapUv),h.push(v.displacementMapUv),h.push(v.emissiveMapUv),h.push(v.metalnessMapUv),h.push(v.roughnessMapUv),h.push(v.anisotropyMapUv),h.push(v.clearcoatMapUv),h.push(v.clearcoatNormalMapUv),h.push(v.clearcoatRoughnessMapUv),h.push(v.diffuseRoughnessMapUv),h.push(v.iridescenceMapUv),h.push(v.iridescenceThicknessMapUv),h.push(v.sheenColorMapUv),h.push(v.sheenRoughnessMapUv),h.push(v.specularMapUv),h.push(v.specularColorMapUv),h.push(v.specularIntensityMapUv),h.push(v.transmissionMapUv),h.push(v.thicknessMapUv),h.push(v.combine),h.push(v.fogExp2),h.push(v.sizeAttenuation),h.push(v.morphTargetsCount),h.push(v.numSunLights),h.push(v.numDirLights),h.push(v.numPointLights),h.push(v.numSpotLights),h.push(v.numSpotLightMaps),h.push(v.numHemiLights),h.push(v.numRectAreaLights),h.push(v.numSunLightShadows),h.push(v.numDirLightShadows),h.push(v.numPointLightShadows),h.push(v.numSpotLightShadows),h.push(v.numSpotLightShadowsWithMaps),h.push(v.numLightProbeGrids),h.push(v.shadowMapType),h.push(v.toneMapping),h.push(v.numClippingPlanes),h.push(v.numClipIntersection),h.push(v.depthPacking)}function f(h,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),h.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),h.push(o.mask)}function y(h){let v=u[h.type],S;if(v){let b=ti[v];S=au.clone(b.uniforms)}else S=h.uniforms;return S}function T(h,v){let S=d.get(v);return S!==void 0?++S.usedTimes:(S=new Hg(i,v,h,s),c.push(S),d.set(v,S)),S}function E(h){if(--h.usedTimes===0){let v=c.indexOf(h);c[v]=c[c.length-1],c.pop(),d.delete(h.cacheKey),h.destroy()}}function R(h){l.remove(h)}function M(){l.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:y,acquireProgram:T,releaseProgram:E,releaseShaderCache:R,programs:c,dispose:M}}function Xg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function qg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Au(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ru(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,x,_,g,f){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:p,material:x,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:f},i[t]=y):(y.id=u.id,y.object=u,y.geometry=p,y.material=x,y.materialVariant=o(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=g,y.group=f),t++,y}function a(u,p,x,_,g,f,y){y.reversedDepth===!0&&(g=-g);let T=l(u,p,x,_,g,f);x.transmission>0?n.push(T):x.transparent===!0?s.push(T):e.push(T)}function c(u,p,x,_,g,f){let y=l(u,p,x,_,g,f);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):e.unshift(y)}function d(u,p){e.length>1&&e.sort(u||qg),n.length>1&&n.sort(p||Au),s.length>1&&s.sort(p||Au)}function m(){for(let u=t,p=i.length;u<p;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:m,sort:d}}function Yg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ru,i.set(n,[o])):s>=r.length?(o=new Ru,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Zg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new de};break;case"SpotLight":e={position:new k,direction:new k,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function $g(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Jg=0;function Kg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jg(i){let t=new Zg,e=$g(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new ee,o=new ee;function l(c){let d=0,m=0,u=0,p=0,x=0,_=0,g=0,f=0,y=0,T=0,E=0,R=0,M=0,h=0,v=0,S=0;c.sort(Kg);for(let P=0,N=c.length;P<N;P++){let w=c[P],I=w.color,U=w.intensity,z=w.distance,D=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Ci?D=w.shadow.map.texture:D=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)d+=I.r*U,m+=I.g*U,u+=I.b*U;else if(w.isSunLight){let W=t.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let V=w.shadow,K=e.get(w);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[x]=K,n.sunShadowMap[x]=D;let rt=V.getViewportCount();for(let ut=0;ut<rt;ut++)n.sunShadowMatrix[_+ut]=V.getMatrix(ut),n.sunShadowCascade[_+ut]=V._cascadeData[ut];_+=rt,x++}n.sun[p]=W,p++}else if(w.isDirectionalLight){let W=t.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let V=w.shadow,K=e.get(w);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=D,n.directionalShadowMatrix[g]=w.shadow.matrix,R++}n.directional[g]=W,g++}else if(w.isSpotLight){let W=t.get(w);W.position.setFromMatrixPosition(w.matrixWorld),W.color.copy(I).multiplyScalar(U),W.distance=z,W.coneCos=Math.cos(w.angle),W.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),W.decay=w.decay,n.spot[y]=W;let V=w.shadow;if(w.map&&(n.spotLightMap[v]=w.map,v++,V.updateMatrices(w),w.castShadow&&S++),n.spotLightMatrix[y]=V.matrix,w.castShadow){let K=e.get(w);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,n.spotShadow[y]=K,n.spotShadowMap[y]=D,h++}y++}else if(w.isRectAreaLight){let W=t.get(w);W.color.copy(I).multiplyScalar(U),W.halfWidth.set(w.width*.5,0,0),W.halfHeight.set(0,w.height*.5,0),n.rectArea[T]=W,T++}else if(w.isPointLight){let W=t.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),W.distance=w.distance,W.decay=w.decay,w.castShadow){let V=w.shadow,K=e.get(w);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,K.shadowCameraNear=V.camera.near,K.shadowCameraFar=V.camera.far,n.pointShadow[f]=K,n.pointShadowMap[f]=D,n.pointShadowMatrix[f]=w.shadow.matrix,M++}n.point[f]=W,f++}else if(w.isHemisphereLight){let W=t.get(w);W.skyColor.copy(w.color).multiplyScalar(U),W.groundColor.copy(w.groundColor).multiplyScalar(U),n.hemi[E]=W,E++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=m,n.ambient[2]=u;let b=n.hash;(b.sunLength!==p||b.directionalLength!==g||b.pointLength!==f||b.spotLength!==y||b.rectAreaLength!==T||b.hemiLength!==E||b.numSunShadows!==x||b.numDirectionalShadows!==R||b.numPointShadows!==M||b.numSpotShadows!==h||b.numSpotMaps!==v)&&(n.sun.length=p,n.directional.length=g,n.spot.length=y,n.rectArea.length=T,n.point.length=f,n.hemi.length=E,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+v-S,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=S,b.sunLength=p,b.directionalLength=g,b.pointLength=f,b.spotLength=y,b.rectAreaLength=T,b.hemiLength=E,b.numSunShadows=x,b.numDirectionalShadows=R,b.numPointShadows=M,b.numSpotShadows=h,b.numSpotMaps=v,n.version=Jg++)}function a(c,d){let m=0,u=0,p=0,x=0,_=0,g=0,f=d.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let E=c[y];if(E.isSunLight){let R=n.sun[m];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(f),m++}else if(E.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),u++}else if(E.isSpotLight){let R=n.spot[x];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),x++}else if(E.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(f),o.identity(),r.copy(E.matrixWorld),r.premultiply(f),o.extractRotation(r),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),_++}else if(E.isPointLight){let R=n.point[p];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(f),p++}else if(E.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(f),g++}}}return{setup:l,setupView:a,state:n}}function Cu(i){let t=new jg(i),e=[],n=[],s=[];function r(m){d.camera=m,e.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):e.push(m)}function l(m){n.push(m)}function a(){t.setup(e),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function c(m){t.setupView(e,m)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function Qg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new Cu(i),t.set(s,[l])):r>=o.length?(l=new Cu(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ex=`uniform sampler2D shadow_pass;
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
}`,nx=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],ix=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Pu=new ee,Lr=new k,fc=new k;function sx(i,t,e){let n=new Zi,s=new Bt,r=new Bt,o=new ge,l=new Do,a=new No,c={},d=e.maxTextureSize,m={[jn]:je,[je]:jn,[$e]:$e},u=new Me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:tx,fragmentShader:ex}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new ze;x.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ye(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let f=this.type;this.render=function(M,h,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===bh&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let S=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ki),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let w=f!==this.type;w&&h.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(U=>U.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,U=M.length;I<U;I++){let z=M[I],D=z.shadow;if(D===void 0){Xt("WebGLShadowMap:",z,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let W=D.getFrameExtents();s.multiply(W),r.copy(D.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/W.x),s.x=r.x*W.x,D.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/W.y),s.y=r.y*W.y,D.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=V,D.map===null||w===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Is){if(z.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new ue(s.x,s.y,{format:Ci,type:we,minFilter:Se,magFilter:Se,generateMipmaps:!1}),D.map.texture.name=z.name+".shadowMap",D.map.depthTexture=new _n(s.x,s.y,Fe),D.map.depthTexture.name=z.name+".shadowMapDepth",D.map.depthTexture.format=$n,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=pe,D.map.depthTexture.magFilter=pe}else z.isPointLight?(D.map=new es(s.x),D.map.depthTexture=new mr(s.x,zn)):(D.map=new ue(s.x,s.y),D.map.depthTexture=new _n(s.x,s.y,zn)),D.map.depthTexture.name=z.name+".shadowMap",D.map.depthTexture.format=$n,this.type===Mr?(D.map.depthTexture.compareFunction=V?Jl:$l,D.map.depthTexture.minFilter=Se,D.map.depthTexture.magFilter=Se):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=pe,D.map.depthTexture.magFilter=pe);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let K=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();z.isPointLight!==!0&&D.updateMatrices(z,v);let rt=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:v.layers;for(let ut=0;ut<K;ut++){let Z=D.getCamera(ut);if(z.isPointLight){let F=D.camera,G=D.matrix,$=z.distance||F.far;$!==F.far&&(F.far=$,F.updateProjectionMatrix()),Lr.setFromMatrixPosition(z.matrixWorld),F.position.copy(Lr),fc.copy(F.position),fc.add(nx[ut]),F.up.copy(ix[ut]),F.lookAt(fc),F.updateMatrixWorld(),G.makeTranslation(-Lr.x,-Lr.y,-Lr.z),Pu.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Pu,F.coordinateSystem,F.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,ut),i.clear();else{ut===0&&(i.setRenderTarget(D.map),i.clear());let F=D.getViewport(ut);o.set(r.x*F.x,r.y*F.y,r.x*F.z,r.y*F.w),N.viewport(o)}n=D.getFrustum(ut),E(h,v,Z,z,rt,this.type)}D.isPointLightShadow!==!0&&this.type===Is&&y(D,v),D.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(S,b,P)};function y(M,h){let v=t.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new ue(s.x,s.y,{format:Ci,type:we}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(h,null,v,u,_,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(h,null,v,p,_,null)}function T(M,h,v,S){let b=null,P=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)b=P;else if(b=v.isPointLight===!0?a:l,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let N=b.uuid,w=h.uuid,I=c[N];I===void 0&&(I={},c[N]=I);let U=I[w];U===void 0&&(U=b.clone(),I[w]=U,h.addEventListener("dispose",R)),b=U}if(b.visible=h.visible,b.wireframe=h.wireframe,S===Is?b.side=h.shadowSide!==null?h.shadowSide:h.side:b.side=h.shadowSide!==null?h.shadowSide:m[h.side],b.alphaMap=h.alphaMap,b.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,b.map=h.map,b.clipShadows=h.clipShadows,b.clippingPlanes=h.clippingPlanes,b.clipIntersection=h.clipIntersection,b.displacementMap=h.displacementMap,b.displacementScale=h.displacementScale,b.displacementBias=h.displacementBias,b.wireframeLinewidth=h.wireframeLinewidth,b.linewidth=h.linewidth,v.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let N=i.properties.get(b);N.light=v}return b}function E(M,h,v,S,b,P){if(M.visible===!1)return;if(M.layers.test(b)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===Is)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);let I=t.update(M),U=M.material;if(Array.isArray(U)){let z=I.groups;for(let D=0,W=z.length;D<W;D++){let V=z[D],K=U[V.materialIndex];if(K&&K.visible){let rt=T(M,K,S,P);M.onBeforeShadow(i,M,h,v,I,rt,V),i.renderBufferDirect(v,null,I,rt,M,V),M.onAfterShadow(i,M,h,v,I,rt,V)}}}else if(U.visible){let z=T(M,U,S,P);M.onBeforeShadow(i,M,h,v,I,z,null),i.renderBufferDirect(v,null,I,z,M,null),M.onAfterShadow(i,M,h,v,I,z,null)}}let w=M.children;for(let I=0,U=w.length;I<U;I++)E(w[I],h,v,S,b,P)}function R(M){M.target.removeEventListener("dispose",R);for(let v in c){let S=c[v],b=M.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}function rx(i,t){function e(){let O=!1,tt=new ge,ct=null,gt=new ge(0,0,0,0);return{setMask:function(bt){ct!==bt&&!O&&(i.colorMask(bt,bt,bt,bt),ct=bt)},setLocked:function(bt){O=bt},setClear:function(bt,wt,Yt,ht,ie){ie===!0&&(bt*=ht,wt*=ht,Yt*=ht),tt.set(bt,wt,Yt,ht),gt.equals(tt)===!1&&(i.clearColor(bt,wt,Yt,ht),gt.copy(tt))},reset:function(){O=!1,ct=null,gt.set(-1,0,0,0)}}}function n(){let O=!1,tt=!1,ct=null,gt=null,bt=null;return{setReversed:function(wt){if(tt!==wt){let Yt=t.get("EXT_clip_control");wt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),tt=wt;let ht=bt;bt=null,this.setClear(ht)}},getReversed:function(){return tt},setTest:function(wt){wt?et(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(wt){ct!==wt&&!O&&(i.depthMask(wt),ct=wt)},setFunc:function(wt){if(tt&&(wt=iu[wt]),gt!==wt){switch(wt){case vo:i.depthFunc(i.NEVER);break;case _o:i.depthFunc(i.ALWAYS);break;case yo:i.depthFunc(i.LESS);break;case Ss:i.depthFunc(i.LEQUAL);break;case Mo:i.depthFunc(i.EQUAL);break;case So:i.depthFunc(i.GEQUAL);break;case bo:i.depthFunc(i.GREATER);break;case Eo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=wt}},setLocked:function(wt){O=wt},setClear:function(wt){bt!==wt&&(bt=wt,tt&&(wt=1-wt),i.clearDepth(wt))},reset:function(){O=!1,ct=null,gt=null,bt=null,tt=!1}}}function s(){let O=!1,tt=null,ct=null,gt=null,bt=null,wt=null,Yt=null,ht=null,ie=null;return{setTest:function(kt){O||(kt?et(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(kt){tt!==kt&&!O&&(i.stencilMask(kt),tt=kt)},setFunc:function(kt,Tt,se){(ct!==kt||gt!==Tt||bt!==se)&&(i.stencilFunc(kt,Tt,se),ct=kt,gt=Tt,bt=se)},setOp:function(kt,Tt,se){(wt!==kt||Yt!==Tt||ht!==se)&&(i.stencilOp(kt,Tt,se),wt=kt,Yt=Tt,ht=se)},setLocked:function(kt){O=kt},setClear:function(kt){ie!==kt&&(i.clearStencil(kt),ie=kt)},reset:function(){O=!1,tt=null,ct=null,gt=null,bt=null,wt=null,Yt=null,ht=null,ie=null}}}let r=new e,o=new n,l=new s,a={},c=new WeakMap,d={},m={},u={},p=new WeakMap,x=[],_=null,g=!1,f=null,y=null,T=null,E=null,R=null,M=null,h=null,v=new de(0,0,0),S=0,b=!1,P=null,N=null,w=null,I=null,U=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,W=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(V)[1]),D=W>=1):V.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),D=W>=2);let K=null,rt={},ut=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),F=new ge().fromArray(ut),G=new ge().fromArray(Z);function $(O,tt,ct,gt){let bt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(O,wt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<ct;Yt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(tt+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return wt}let Q={};Q[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),et(i.DEPTH_TEST),o.setFunc(Ss),It(!1),te(Tl),et(i.CULL_FACE),Dt(Ki);function et(O){d[O]!==!0&&(i.enable(O),d[O]=!0)}function pt(O){d[O]!==!1&&(i.disable(O),d[O]=!1)}function Rt(O,tt){return O===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===tt&&u[i.READ_FRAMEBUFFER]===tt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,tt),u[i.DRAW_FRAMEBUFFER]=tt,u[i.READ_FRAMEBUFFER]=tt,!0):u[O]===tt?!1:(i.bindFramebuffer(O,tt),u[O]=tt,!0)}function ot(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),u[O]||null}function Et(O,tt){let ct=x,gt=!1;if(O){ct=p.get(tt),ct===void 0&&(ct=[],p.set(tt,ct));let bt=O.textures;if(ct.length!==bt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Yt=bt.length;wt<Yt;wt++)ct[wt]=i.COLOR_ATTACHMENT0+wt;ct.length=bt.length,gt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,gt=!0);gt&&i.drawBuffers(ct)}function Ht(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let xt={[ji]:i.FUNC_ADD,[wh]:i.FUNC_SUBTRACT,[Th]:i.FUNC_REVERSE_SUBTRACT};xt[Ah]=i.MIN,xt[Rh]=i.MAX;let Pt={[Ch]:i.ZERO,[Ph]:i.ONE,[Ih]:i.SRC_COLOR,[Pl]:i.SRC_ALPHA,[Oh]:i.SRC_ALPHA_SATURATE,[Uh]:i.DST_COLOR,[Dh]:i.DST_ALPHA,[Lh]:i.ONE_MINUS_SRC_COLOR,[Il]:i.ONE_MINUS_SRC_ALPHA,[Fh]:i.ONE_MINUS_DST_COLOR,[Nh]:i.ONE_MINUS_DST_ALPHA,[Bh]:i.CONSTANT_COLOR,[zh]:i.ONE_MINUS_CONSTANT_COLOR,[kh]:i.CONSTANT_ALPHA,[Hh]:i.ONE_MINUS_CONSTANT_ALPHA};function Dt(O,tt,ct,gt,bt,wt,Yt,ht,ie,kt){if(O===Ki){g===!0&&(pt(i.BLEND),g=!1);return}if(g===!1&&(et(i.BLEND),g=!0),O!==Eh){if(O!==f||kt!==b){if((y!==ji||R!==ji)&&(i.blendEquation(i.FUNC_ADD),y=ji,R=ji),kt)switch(O){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Al:i.blendFunc(i.ONE,i.ONE);break;case Rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",O);break}else switch(O){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Al:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rl:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cl:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",O);break}T=null,E=null,M=null,h=null,v.set(0,0,0),S=0,f=O,b=kt}return}bt=bt||tt,wt=wt||ct,Yt=Yt||gt,(tt!==y||bt!==R)&&(i.blendEquationSeparate(xt[tt],xt[bt]),y=tt,R=bt),(ct!==T||gt!==E||wt!==M||Yt!==h)&&(i.blendFuncSeparate(Pt[ct],Pt[gt],Pt[wt],Pt[Yt]),T=ct,E=gt,M=wt,h=Yt),(ht.equals(v)===!1||ie!==S)&&(i.blendColor(ht.r,ht.g,ht.b,ie),v.copy(ht),S=ie),f=O,b=!1}function Wt(O,tt){O.side===$e?pt(i.CULL_FACE):et(i.CULL_FACE);let ct=O.side===je;tt&&(ct=!ct),It(ct),O.blending===Ls&&O.transparent===!1?Dt(Ki):Dt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let gt=O.stencilWrite;l.setTest(gt),gt&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),dt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function It(O){P!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),P=O)}function te(O){O!==Mh?(et(i.CULL_FACE),O!==N&&(O===Tl?i.cullFace(i.BACK):O===Sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),N=O}function at(O){O!==w&&(D&&i.lineWidth(O),w=O)}function dt(O,tt,ct){O?(et(i.POLYGON_OFFSET_FILL),(I!==tt||U!==ct)&&(I=tt,U=ct,o.getReversed()&&(tt=-tt,ct=-ct),i.polygonOffset(tt,ct))):pt(i.POLYGON_OFFSET_FILL)}function Lt(O){O?et(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function Ut(O){O===void 0&&(O=i.TEXTURE0+z-1),K!==O&&(i.activeTexture(O),K=O)}function B(O,tt,ct){ct===void 0&&(K===null?ct=i.TEXTURE0+z-1:ct=K);let gt=rt[ct];gt===void 0&&(gt={type:void 0,texture:void 0},rt[ct]=gt),(gt.type!==O||gt.texture!==tt)&&(K!==ct&&(i.activeTexture(ct),K=ct),i.bindTexture(O,tt||Q[O]),gt.type=O,gt.texture=tt)}function De(){let O=rt[K];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ae(){try{i.compressedTexImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}function _e(){try{i.compressedTexImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}function mt(){try{i.texSubImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}function Ce(){try{i.texSubImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}function qt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}function jt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}function L(){try{i.texStorage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}function A(){try{i.texStorage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}function q(){try{i.texImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}function lt(){try{i.texImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}function st(O){return m[O]!==void 0?m[O]:i.getParameter(O)}function vt(O,tt){m[O]!==tt&&(i.pixelStorei(O,tt),m[O]=tt)}function yt(O){F.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),F.copy(O))}function nt(O){G.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),G.copy(O))}function it(O,tt){let ct=c.get(tt);ct===void 0&&(ct=new WeakMap,c.set(tt,ct));let gt=ct.get(O);gt===void 0&&(gt=i.getUniformBlockIndex(tt,O.name),i.uniformBlockBinding(tt,gt,gt),ct.set(O,gt))}function _t(O,tt,ct){let bt=c.get(tt).get(O);a[bt]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,bt,ct),a[bt]=ct)}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},m={},K=null,rt={},u={},a={},p=new WeakMap,x=[],_=null,g=!1,f=null,y=null,T=null,E=null,R=null,M=null,h=null,v=new de(0,0,0),S=0,b=!1,P=null,N=null,w=null,I=null,U=null,F.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:et,disable:pt,bindFramebuffer:Rt,getBoundFramebuffer:ot,drawBuffers:Et,useProgram:Ht,setBlending:Dt,setMaterial:Wt,setFlipSided:It,setCullFace:te,setLineWidth:at,setPolygonOffset:dt,setScissorTest:Lt,activeTexture:Ut,bindTexture:B,unbindTexture:De,compressedTexImage2D:ae,compressedTexImage3D:_e,texImage2D:q,texImage3D:lt,pixelStorei:vt,getParameter:st,updateUBOMapping:it,uniformBlockBinding:_t,texStorage2D:L,texStorage3D:A,texSubImage2D:mt,texSubImage3D:Ce,compressedTexSubImage2D:qt,compressedTexSubImage3D:jt,scissor:yt,viewport:nt,reset:Nt}}function ox(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,d=new WeakMap,m=new Set,u,p=new WeakMap,x=new Set,_=new FinalizationRegistry(L=>x.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(L,A){return g?new OffscreenCanvas(L,A):or("canvas")}function y(L,A,q){let lt=1,st=jt(L);if((st.width>q||st.height>q)&&(lt=q/Math.max(st.width,st.height)),lt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let vt=Math.floor(lt*st.width),yt=Math.floor(lt*st.height);u===void 0&&(u=f(vt,yt));let nt=A?f(vt,yt):u;return nt.width=vt,nt.height=yt,nt.getContext("2d").drawImage(L,0,0,vt,yt),Xt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+vt+"x"+yt+")."),nt}else return"data"in L&&Xt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),L;return L}function T(L){return L.type===Fe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function E(L){i.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(L,A,q,lt,st,vt=!1){if(L!==null){if(i[L]!==void 0)return i[L];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let yt;lt&&(yt=t.get("EXT_texture_norm16"),yt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=A;if(A===i.RED&&(q===i.FLOAT&&(nt=i.R32F),q===i.HALF_FLOAT&&(nt=i.R16F),q===i.UNSIGNED_BYTE&&(nt=i.R8),q===i.UNSIGNED_SHORT&&yt&&(nt=yt.R16_EXT),q===i.SHORT&&yt&&(nt=yt.R16_SNORM_EXT)),A===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.R8UI),q===i.UNSIGNED_SHORT&&(nt=i.R16UI),q===i.UNSIGNED_INT&&(nt=i.R32UI),q===i.BYTE&&(nt=i.R8I),q===i.SHORT&&(nt=i.R16I),q===i.INT&&(nt=i.R32I)),A===i.RG&&(q===i.FLOAT&&(nt=i.RG32F),q===i.HALF_FLOAT&&(nt=i.RG16F),q===i.UNSIGNED_BYTE&&(nt=i.RG8),q===i.UNSIGNED_SHORT&&yt&&(nt=yt.RG16_EXT),q===i.SHORT&&yt&&(nt=yt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RG8UI),q===i.UNSIGNED_SHORT&&(nt=i.RG16UI),q===i.UNSIGNED_INT&&(nt=i.RG32UI),q===i.BYTE&&(nt=i.RG8I),q===i.SHORT&&(nt=i.RG16I),q===i.INT&&(nt=i.RG32I)),A===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),q===i.UNSIGNED_INT&&(nt=i.RGB32UI),q===i.BYTE&&(nt=i.RGB8I),q===i.SHORT&&(nt=i.RGB16I),q===i.INT&&(nt=i.RGB32I)),A===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),q===i.UNSIGNED_INT&&(nt=i.RGBA32UI),q===i.BYTE&&(nt=i.RGBA8I),q===i.SHORT&&(nt=i.RGBA16I),q===i.INT&&(nt=i.RGBA32I)),A===i.RGB&&(q===i.UNSIGNED_SHORT&&yt&&(nt=yt.RGB16_EXT),q===i.SHORT&&yt&&(nt=yt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),A===i.RGBA){let it=vt?sr:ce.getTransfer(st);q===i.FLOAT&&(nt=i.RGBA32F),q===i.HALF_FLOAT&&(nt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(nt=it===ve?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&yt&&(nt=yt.RGBA16_EXT),q===i.SHORT&&yt&&(nt=yt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function h(L,A){let q;return L?A===null||A===zn||A===hi?q=i.DEPTH24_STENCIL8:A===Fe?q=i.DEPTH32F_STENCIL8:A===Ds&&(q=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===zn||A===hi?q=i.DEPTH_COMPONENT24:A===Fe?q=i.DEPTH_COMPONENT32F:A===Ds&&(q=i.DEPTH_COMPONENT16),q}function v(L,A){return T(L)===!0||L.isFramebufferTexture&&L.minFilter!==pe&&L.minFilter!==Se?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function S(L){let A=new WeakRef(L);n.get(L).__ref=A,x.add(A),_.register(L,A,A)}function b(L){let A=n.get(L).__ref;A!==void 0&&(x.delete(A),_.unregister(A))}function P(L){w(L.target)}function N(L){I(L.target)}function w(L){L.removeEventListener("dispose",P),b(L),z(L),L.isVideoTexture&&d.delete(L),L.isHTMLTexture&&m.delete(L)}function I(L){L.removeEventListener("dispose",N),b(L),W(L)}function U(){for(let L of x){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):w(A))}x.clear(),m.clear()}function z(L){let A=n.get(L);if(A.__webglInit===void 0)return;let q=L.source,lt=p.get(q);if(lt){let st=lt[A.__cacheKey];st.usedTimes--,st.usedTimes===0&&D(L),Object.keys(lt).length===0&&p.delete(q)}n.remove(L)}function D(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let q=L.source,lt=p.get(q);delete lt[A.__cacheKey],o.memory.textures--}function W(L){let A=n.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let q=L.depthTexture;if(q&&q.renderTarget===L&&w(q),L.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(A.__webglFramebuffer[st]))for(let vt=0;vt<A.__webglFramebuffer[st].length;vt++)i.deleteFramebuffer(A.__webglFramebuffer[st][vt]);else i.deleteFramebuffer(A.__webglFramebuffer[st]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[st])}else{if(Array.isArray(A.__webglFramebuffer))for(let st=0;st<A.__webglFramebuffer.length;st++)i.deleteFramebuffer(A.__webglFramebuffer[st]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let st=0;st<A.__webglColorRenderbuffer.length;st++)A.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[st]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let lt=L.textures;for(let st=0,vt=lt.length;st<vt;st++){let yt=n.get(lt[st]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),o.memory.textures--),n.remove(lt[st])}n.remove(L)}let V=0;function K(){V=0}function rt(){return V}function ut(L){V=L}function Z(){let L=V;return L>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,L}function F(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function G(L,A){let q=n.get(L);if(L.isVideoTexture&&Ce(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let lt=L.image;if(lt===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(q,L,A);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+A)}function $(L,A){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){Dt(q,L,A);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+A)}function Q(L,A){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){Dt(q,L,A);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+A)}function et(L,A){let q=n.get(L);if(L.version>0&&q.__version!==L.version){Wt(q,L,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+A)}let pt={[Tn]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[bs]:i.MIRRORED_REPEAT},Rt={[pe]:i.NEAREST,[Yo]:i.NEAREST_MIPMAP_NEAREST,[Hl]:i.NEAREST_MIPMAP_LINEAR,[Se]:i.LINEAR,[Wh]:i.LINEAR_MIPMAP_NEAREST,[Je]:i.LINEAR_MIPMAP_LINEAR},ot={[Zh]:i.NEVER,[Kl]:i.ALWAYS,[$h]:i.LESS,[$l]:i.LEQUAL,[Jh]:i.EQUAL,[Jl]:i.GEQUAL,[Kh]:i.GREATER,[jh]:i.NOTEQUAL};function Et(L,A){let q=A.magFilter,lt=A.minFilter;if(A.type===Fe&&A.format!==$n&&A.format!==Pn&&t.has("OES_texture_float_linear")===!1&&((q!==pe||lt!==pe&&lt!==Yo)&&Zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=pe,lt=lt!==pe&&lt!==Se&&A.mipmaps.length>0?Yo:pe),i.texParameteri(L,i.TEXTURE_WRAP_S,pt[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,pt[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,pt[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Rt[q]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Rt[lt]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ot[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===pe||A.minFilter!==Hl&&A.minFilter!==Je||A.type===Fe&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ht(L,A){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",P),S(A));let lt=A.source,st=p.get(lt);st===void 0&&(st={},p.set(lt,st));let vt=F(A);if(vt!==L.__cacheKey){st[vt]===void 0&&(st[vt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),st[vt].usedTimes++;let yt=st[L.__cacheKey];yt!==void 0&&(st[L.__cacheKey].usedTimes--,yt.usedTimes===0&&D(A)),L.__cacheKey=vt,L.__webglTexture=st[vt].texture}return q}function xt(L,A,q){return Math.floor(Math.floor(L/q)/A)}function Pt(L,A,q,lt){let vt=L.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,q,lt,A.data);else{vt.sort((Nt,O)=>Nt.start-O.start);let yt=0;for(let Nt=1;Nt<vt.length;Nt++){let O=vt[yt],tt=vt[Nt],ct=O.start+O.count,gt=xt(tt.start,A.width,4),bt=xt(O.start,A.width,4);tt.start<=ct+1&&gt===bt&&xt(tt.start+tt.count-1,A.width,4)===gt?O.count=Math.max(O.count,tt.start+tt.count-O.start):(++yt,vt[yt]=tt)}vt.length=yt+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Nt=0,O=vt.length;Nt<O;Nt++){let tt=vt[Nt],ct=Math.floor(tt.start/4),gt=Math.ceil(tt.count/4),bt=ct%A.width,wt=Math.floor(ct/A.width),Yt=gt,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(i.TEXTURE_2D,0,bt,wt,Yt,ht,q,lt,A.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function Dt(L,A,q){let lt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(lt=i.TEXTURE_3D);let st=Ht(L,A),vt=A.source;e.bindTexture(lt,L.__webglTexture,i.TEXTURE0+q);let yt=n.get(vt);if(vt.version!==yt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ht=ce.getPrimaries(ce.workingColorSpace),ie=A.colorSpace===kn?null:ce.getPrimaries(A.colorSpace),kt=A.colorSpace===kn||ht===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let it=y(A.image,!1,s.maxTextureSize);it=qt(A,it);let _t=r.convert(A.format,A.colorSpace),Nt=r.convert(A.type),O=M(A.internalFormat,_t,Nt,A.normalized,A.colorSpace,A.isVideoTexture);Et(lt,A);let tt,ct=A.mipmaps,gt=A.isVideoTexture!==!0,bt=yt.__version===void 0||st===!0,wt=vt.dataReady,Yt=v(A,it);if(A.isDepthTexture)O=h(A.format===Pn,A.type),bt&&(gt?e.texStorage2D(i.TEXTURE_2D,1,O,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,O,it.width,it.height,0,_t,Nt,null));else if(A.isDataTexture)if(ct.length>0){gt&&bt&&e.texStorage2D(i.TEXTURE_2D,Yt,O,ct[0].width,ct[0].height);for(let ht=0,ie=ct.length;ht<ie;ht++)tt=ct[ht],gt?wt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,tt.width,tt.height,_t,Nt,tt.data):e.texImage2D(i.TEXTURE_2D,ht,O,tt.width,tt.height,0,_t,Nt,tt.data);A.generateMipmaps=!1}else gt?(bt&&e.texStorage2D(i.TEXTURE_2D,Yt,O,it.width,it.height),wt&&Pt(A,it,_t,Nt)):e.texImage2D(i.TEXTURE_2D,0,O,it.width,it.height,0,_t,Nt,it.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){gt&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,O,ct[0].width,ct[0].height,it.depth);for(let ht=0,ie=ct.length;ht<ie;ht++)if(tt=ct[ht],A.format!==fn)if(_t!==null)if(gt){if(wt)if(A.layerUpdates.size>0){let kt=oc(tt.width,tt.height,A.format,A.type);for(let Tt of A.layerUpdates){let se=tt.data.subarray(Tt*kt/tt.data.BYTES_PER_ELEMENT,(Tt+1)*kt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Tt,tt.width,tt.height,1,_t,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,tt.width,tt.height,it.depth,_t,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,O,tt.width,tt.height,it.depth,0,tt.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,tt.width,tt.height,it.depth,_t,Nt,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,O,tt.width,tt.height,it.depth,0,_t,Nt,tt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{gt&&bt&&e.texStorage2D(i.TEXTURE_2D,Yt,O,ct[0].width,ct[0].height);for(let ht=0,ie=ct.length;ht<ie;ht++)tt=ct[ht],A.format!==fn?_t!==null?gt?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,tt.width,tt.height,_t,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,O,tt.width,tt.height,0,tt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?wt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,tt.width,tt.height,_t,Nt,tt.data):e.texImage2D(i.TEXTURE_2D,ht,O,tt.width,tt.height,0,_t,Nt,tt.data)}else if(A.isDataArrayTexture)if(gt){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,O,it.width,it.height,it.depth),wt)if(A.layerUpdates.size>0){let ht=oc(it.width,it.height,A.format,A.type);for(let ie of A.layerUpdates){let kt=it.data.subarray(ie*ht/it.data.BYTES_PER_ELEMENT,(ie+1)*ht/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,it.width,it.height,1,_t,Nt,kt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,_t,Nt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,it.width,it.height,it.depth,0,_t,Nt,it.data);else if(A.isData3DTexture)gt?(bt&&e.texStorage3D(i.TEXTURE_3D,Yt,O,it.width,it.height,it.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,_t,Nt,it.data)):e.texImage3D(i.TEXTURE_3D,0,O,it.width,it.height,it.depth,0,_t,Nt,it.data);else if(A.isFramebufferTexture){if(bt)if(gt)e.texStorage2D(i.TEXTURE_2D,Yt,O,it.width,it.height);else{let ht=it.width,ie=it.height;for(let kt=0;kt<Yt;kt++)e.texImage2D(i.TEXTURE_2D,kt,O,ht,ie,0,_t,Nt,null),ht>>=1,ie>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ht=i.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==ht){ht.appendChild(it),m.add(A),ht.onpaint=se=>{let Oe=se.changedElements;for(let Ln of m)Oe.includes(Ln.image)&&(Ln.needsUpdate=!0)},ht.requestPaint();return}let ie;try{ie=ht.getElementImageDefaultSize(it)}catch(se){if(se.name!=="InvalidStateError")throw se;ht.requestPaint();return}let kt=Math.ceil(ie.width),Tt=Math.ceil(ie.height);if(kt===0||Tt===0)return;(bt||L.__width!==kt||L.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,kt,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=kt,L.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,it,{width:kt,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(gt&&bt){let ht=jt(ct[0]);e.texStorage2D(i.TEXTURE_2D,Yt,O,ht.width,ht.height)}for(let ht=0,ie=ct.length;ht<ie;ht++)tt=ct[ht],gt?wt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,_t,Nt,tt):e.texImage2D(i.TEXTURE_2D,ht,O,_t,Nt,tt);A.generateMipmaps=!1}else if(gt){if(bt){let ht=jt(it);e.texStorage2D(i.TEXTURE_2D,Yt,O,ht.width,ht.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Nt,it)}else e.texImage2D(i.TEXTURE_2D,0,O,_t,Nt,it);T(A)&&A.mipmapsAutoUpdate===!0&&E(lt),yt.__version=vt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Wt(L,A,q){if(A.image.length!==6)return;let lt=Ht(L,A),st=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+q);let vt=n.get(st);if(st.version!==vt.__version||lt===!0){e.activeTexture(i.TEXTURE0+q);let yt=ce.getPrimaries(ce.workingColorSpace),nt=A.colorSpace===kn?null:ce.getPrimaries(A.colorSpace),it=A.colorSpace===kn||yt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let _t=A.isCompressedTexture||A.image[0].isCompressedTexture,Nt=A.image[0]&&A.image[0].isDataTexture,O=[];for(let Tt=0;Tt<6;Tt++)!_t&&!Nt?O[Tt]=y(A.image[Tt],!0,s.maxCubemapSize):O[Tt]=Nt?A.image[Tt].image:A.image[Tt],O[Tt]=qt(A,O[Tt]);let tt=O[0],ct=r.convert(A.format,A.colorSpace),gt=r.convert(A.type),bt=M(A.internalFormat,ct,gt,A.normalized,A.colorSpace),wt=A.isVideoTexture!==!0,Yt=vt.__version===void 0||lt===!0,ht=st.dataReady,ie=v(A,tt);Et(i.TEXTURE_CUBE_MAP,A);let kt;if(A.isDepthTexture){if(bt=h(A.format===Pn,A.type),Yt)if(wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,bt,tt.width,tt.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,tt.width,tt.height,0,ct,gt,null)}else if(_t){wt&&Yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,bt,tt.width,tt.height);for(let Tt=0;Tt<6;Tt++){kt=O[Tt].mipmaps;for(let se=0;se<kt.length;se++){let Oe=kt[se];A.format!==fn?ct!==null?wt?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se,0,0,Oe.width,Oe.height,ct,Oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se,bt,Oe.width,Oe.height,0,Oe.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se,0,0,Oe.width,Oe.height,ct,gt,Oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se,bt,Oe.width,Oe.height,0,ct,gt,Oe.data)}}}else{if(kt=A.mipmaps,wt&&Yt){kt.length>0&&ie++;let Tt=jt(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,bt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Nt){wt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,O[Tt].width,O[Tt].height,ct,gt,O[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,O[Tt].width,O[Tt].height,0,ct,gt,O[Tt].data);for(let se=0;se<kt.length;se++){let Ln=kt[se].image[Tt].image;wt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se+1,0,0,Ln.width,Ln.height,ct,gt,Ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se+1,bt,Ln.width,Ln.height,0,ct,gt,Ln.data)}}else{wt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,ct,gt,O[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,ct,gt,O[Tt]);for(let se=0;se<kt.length;se++){let Oe=kt[se];wt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se+1,0,0,ct,gt,Oe.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se+1,bt,ct,gt,Oe.image[Tt])}}}T(A)&&A.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),vt.__version=st.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function It(L,A,q,lt,st,vt){let yt=r.convert(q.format,q.colorSpace),nt=r.convert(q.type),it=M(q.internalFormat,yt,nt,q.normalized,q.colorSpace),_t=n.get(A),Nt=n.get(q);if(Nt.__renderTarget=A,!_t.__hasExternalTextures){let O=Math.max(1,A.width>>vt),tt=Math.max(1,A.height>>vt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,vt,it,O,tt,A.depth,0,yt,nt,null):e.texImage2D(st,vt,it,O,tt,0,yt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),mt(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,st,Nt.__webglTexture,0,_e(A)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,st,Nt.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(L,A,q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let lt=A.depthTexture,st=lt&&lt.isDepthTexture?lt.type:null,vt=h(A.stencilBuffer,st),yt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(A),vt,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(A),vt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,vt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,L)}else{let lt=A.textures;for(let st=0;st<lt.length;st++){let vt=lt[st],yt=r.convert(vt.format,vt.colorSpace),nt=r.convert(vt.type),it=M(vt.internalFormat,yt,nt,vt.normalized,vt.colorSpace);mt(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(A),it,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(A),it,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,it,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(L,A,q){let lt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(A.depthTexture);st.__renderTarget=A;let vt=lt?A.depthTexture.image[0]:A.depthTexture.image;(!st.__webglTexture||vt.width!==A.width||vt.height!==A.height)&&(vt.width=A.width,vt.height=A.height,A.depthTexture.needsUpdate=!0),lt?et(A.depthTexture,0):G(A.depthTexture,0);let yt=st.__webglTexture,nt=_e(A),it=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,_t=A.depthTexture.format===Pn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===$n)mt(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,it,yt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,_t,it,yt,0);else if(A.depthTexture.format===Pn)mt(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,it,yt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,_t,it,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(L){let A=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let lt=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),lt){let st=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,lt.removeEventListener("dispose",st)};lt.addEventListener("dispose",st),A.__depthDisposeCallback=st}A.__boundDepthTexture=lt}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(q)for(let lt=0;lt<6;lt++)at(A.__webglFramebuffer[lt],L,lt);else L.texture.mipmaps.length>0?at(A.__webglFramebuffer[0],L,0):at(A.__webglFramebuffer,L,0);else if(q){A.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[lt]),A.__webglDepthbuffer[lt]===void 0)A.__webglDepthbuffer[lt]=i.createRenderbuffer(),te(A.__webglDepthbuffer[lt],L,!1);else{let st=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=A.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,vt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),te(A.__webglDepthbuffer,L,!1);else{let st=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(L,A,q){let lt=n.get(L);A!==void 0&&It(lt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&dt(L)}function Ut(L){let A=L.texture,q=n.get(L),lt=n.get(A);L.addEventListener("dispose",N),S(L);let st=L.textures,vt=L.isWebGLCubeRenderTarget===!0,yt=st.length>1;if(yt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=A.version,o.memory.textures++),vt){q.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(A.mipmaps.length>0){q.__webglFramebuffer[nt]=[];for(let it=0;it<A.mipmaps.length;it++)q.__webglFramebuffer[nt][it]=i.createFramebuffer()}else q.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(A.mipmaps.length>0){q.__webglFramebuffer=[];for(let nt=0;nt<A.mipmaps.length;nt++)q.__webglFramebuffer[nt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(yt)for(let nt=0,it=st.length;nt<it;nt++){let _t=n.get(st[nt]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&mt(L)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let nt=0;nt<st.length;nt++){let it=st[nt];q.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[nt]);let _t=r.convert(it.format,it.colorSpace),Nt=r.convert(it.type),O=M(it.internalFormat,_t,Nt,it.normalized,it.colorSpace,L.isXRRenderTarget===!0),tt=_e(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,O,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,q.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),te(q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),Et(i.TEXTURE_CUBE_MAP,A);for(let nt=0;nt<6;nt++)if(A.mipmaps.length>0)for(let it=0;it<A.mipmaps.length;it++)It(q.__webglFramebuffer[nt][it],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else It(q.__webglFramebuffer[nt],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);T(A)?E(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let nt=0,it=st.length;nt<it;nt++){let _t=st[nt],Nt=n.get(_t),O=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(O=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,Nt.__webglTexture),Et(O,_t),It(q.__webglFramebuffer,L,_t,i.COLOR_ATTACHMENT0+nt,O,0),T(_t)&&E(O)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(nt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,lt.__webglTexture),Et(nt,A),A.mipmaps.length>0)for(let it=0;it<A.mipmaps.length;it++)It(q.__webglFramebuffer[it],L,A,i.COLOR_ATTACHMENT0,nt,it);else It(q.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,nt,0);T(A)?E(nt):A.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&dt(L)}function B(L){let A=L.textures;for(let q=0,lt=A.length;q<lt;q++){let st=A[q];if(T(st)&&st.mipmapsAutoUpdate===!0){let vt=R(L),yt=n.get(st).__webglTexture;e.bindTexture(vt,yt),E(vt),e.unbindTexture()}}}let De=[];function ae(L){if(L.samples>0){if(mt(L)===!1){let A=L.textures,q=L.width,lt=L.height,st=i.COLOR_BUFFER_BIT,vt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(L),nt=A.length>1;if(nt)for(let _t=0;_t<A.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let _t=0;_t<A.length;_t++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);let Nt=n.get(A[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,q,lt,0,0,q,lt,st,i.NEAREST),a===!0&&(De.length=0,De.push(i.COLOR_ATTACHMENT0+_t),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&De.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let _t=0;_t<A.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);let Nt=n.get(A[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&a){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function _e(L){return Math.min(s.maxSamples,L.samples)}function mt(L){let A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ce(L){let A=o.render.frame;d.get(L)!==A&&(d.set(L,A),L.update())}function qt(L,A){let q=L.colorSpace,lt=L.format,st=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Wi&&q!==kn&&(ce.getTransfer(q)===ve?(lt!==fn||st!==Ke)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",q)),A}function jt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=K,this.getTextureUnits=rt,this.setTextureUnits=ut,this.setTexture2D=G,this.setTexture2DArray=$,this.setTexture3D=Q,this.setTextureCube=et,this.rebindTextures=Lt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=It,this.useMultisampledRTT=mt,this.dispose=U}function ax(i,t){function e(n,s=kn){let r,o=ce.getTransfer(s);if(n===Ke)return i.UNSIGNED_BYTE;if(n===$o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vl)return i.BYTE;if(n===Gl)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===Zo)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===Fe)return i.FLOAT;if(n===we)return i.HALF_FLOAT;if(n===ql)return i.ALPHA;if(n===Yl)return i.RGB;if(n===fn)return i.RGBA;if(n===$n)return i.DEPTH_COMPONENT;if(n===Pn)return i.DEPTH_STENCIL;if(n===Ns)return i.RED;if(n===Ko)return i.RED_INTEGER;if(n===Ci)return i.RG;if(n===jo)return i.RG_INTEGER;if(n===Qo)return i.RGBA_INTEGER;if(n===Er||n===wr||n===Tr||n===Ar)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ta||n===ea||n===na||n===ia)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sa||n===ra||n===oa||n===aa||n===la||n===Rr||n===ca)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sa||n===ra)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oa)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===aa)return r.COMPRESSED_R11_EAC;if(n===la)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Rr)return r.COMPRESSED_RG11_EAC;if(n===ca)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===xa||n===va||n===_a||n===ya||n===Ma||n===Sa||n===ba)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ha)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ua)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===da)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fa)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pa)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ma)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ga)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xa)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===va)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_a)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ya)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ma)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sa)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ba)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ea||n===wa||n===Ta)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ea)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Aa||n===Ra||n===Cr||n===Ca)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cx=`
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

}`,Mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new gr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Me({vertexShader:lx,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new xr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sc=class extends Bn{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,d=null,m=null,u=null,p=null,x=null,_=typeof XRWebGLBinding<"u",g=new Mc,f={},y=e.getContextAttributes(),T=null,E=null,R=[],M=[],h=new Bt,v=null,S=null,b=new rn;b.viewport=new ge;let P=new rn;P.viewport=new ge;let N=[b,P],w=new Xo,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let G=R[F];return G===void 0&&(G=new As,R[F]=G),G.getTargetRaySpace()},this.getControllerGrip=function(F){let G=R[F];return G===void 0&&(G=new As,R[F]=G),G.getGripSpace()},this.getHand=function(F){let G=R[F];return G===void 0&&(G=new As,R[F]=G),G.getHandSpace()};function z(F){let G=M.indexOf(F.inputSource);if(G===-1)return;let $=R[G];$!==void 0&&($.update(F.inputSource,F.frame,c||o),$.dispatchEvent({type:F.type,data:F.inputSource}))}function D(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",W);for(let F=0;F<R.length;F++){let G=M[F];G!==null&&(M[F]=null,R[F].disconnect(G))}I=null,U=null,g.reset();for(let F in f)delete f[F];if(t.setRenderTarget(T),p=null,u=null,m=null,s=null,E=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(h.width,h.height,!1),S!==null){let F=S.camera;F.fov=S.fov,F.zoom=S.zoom,F.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){l=F,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return m===null&&_&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",D),s.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(h),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,Q=null,et=null;y.depth&&(et=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=y.stencil?Pn:$n,Q=y.stencil?hi:zn);let pt={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new ue(u.textureWidth,u.textureHeight,{format:fn,type:Ke,depthTexture:new _n(u.textureWidth,u.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let $={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new ue(p.framebufferWidth,p.framebufferHeight,{format:fn,type:Ke,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(F){for(let G=0;G<F.removed.length;G++){let $=F.removed[G],Q=M.indexOf($);Q>=0&&(M[Q]=null,R[Q].disconnect($))}for(let G=0;G<F.added.length;G++){let $=F.added[G],Q=M.indexOf($);if(Q===-1){for(let pt=0;pt<R.length;pt++)if(pt>=M.length){M.push($),Q=pt;break}else if(M[pt]===null){M[pt]=$,Q=pt;break}if(Q===-1)break}let et=R[Q];et&&et.connect($)}}function V(F,G){G===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(G.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let G=F.near,$=F.far;g.texture!==null&&(g.depthNear>0&&(G=g.depthNear),g.depthFar>0&&($=g.depthFar)),w.near=P.near=b.near=G,w.far=P.far=b.far=$,(I!==w.near||U!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),I=w.near,U=w.far),w.layers.mask=F.layers.mask|6,b.layers.mask=w.layers.mask&-5,P.layers.mask=w.layers.mask&-3;let Q=F.parent,et=w.cameras;V(w,Q);for(let pt=0;pt<et.length;pt++)V(et[pt],Q);w.projectionMatrix.copy(b.projectionMatrix),w.projectionMatrixInverse.copy(b.projectionMatrixInverse),S===null&&F.isPerspectiveCamera&&(S={camera:F,fov:F.fov,zoom:F.zoom}),K(F,w,Q)};function K(F,G,$){$===null?F.matrix.copy(G.matrixWorld):(F.matrix.copy($.matrixWorld),F.matrix.invert(),F.matrix.multiply(G.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(G.projectionMatrix),F.projectionMatrixInverse.copy(G.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=ws*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&p===null))return a},this.setFoveation=function(F){a=F,u!==null&&(u.fixedFoveation=F),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=F)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(w)},this.getCameraTexture=function(F){return f[F]};let rt=null;function ut(F,G){if(d=G.getViewerPose(c||o),x=G,d!==null){let $=d.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let Q=!1;$.length!==w.cameras.length&&(w.cameras.length=0,Q=!0);for(let ot=0;ot<$.length;ot++){let Et=$[ot],Ht=null;if(p!==null)Ht=p.getViewport(Et);else{let Pt=m.getViewSubImage(u,Et);Ht=Pt.viewport,ot===0&&(t.setRenderTargetTextures(E,Pt.colorTexture,Pt.depthStencilTexture),t.setRenderTarget(E))}let xt=N[ot];xt===void 0&&(xt=new rn,xt.layers.enable(ot),xt.viewport=new ge,N[ot]=xt),xt.matrix.fromArray(Et.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(Et.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),ot===0&&(w.matrix.copy(xt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Q===!0&&w.cameras.push(xt)}let et=s.enabledFeatures;if(et&&et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){m=n.getBinding();let ot=m.getDepthInformation($[0]);ot&&ot.isValid&&ot.texture&&g.init(ot,s.renderState)}if(et&&et.includes("camera-access")&&_){t.state.unbindTexture(),m=n.getBinding();for(let ot=0;ot<$.length;ot++){let Et=$[ot].camera;if(Et){let Ht=f[Et];Ht||(Ht=new gr,f[Et]=Ht);let xt=m.getCameraImage(Et);Ht.sourceTexture=xt}}}}for(let $=0;$<R.length;$++){let Q=M[$],et=R[$];Q!==null&&et!==void 0&&et.update(Q,G,c||o)}rt&&rt(F,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),x=null}let Z=new Iu;Z.setAnimationLoop(ut),this.setAnimationLoop=function(F){rt=F},this.dispose=function(){}}},hx=new ee,Hu=new Kt;Hu.set(-1,0,0,0,1,0,0,0,1);function ux(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,ic(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,y,T,E){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),m(g,f)):f.isMeshPhongMaterial?(r(g,f),d(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),u(g,f),f.isMeshPhysicalMaterial&&p(g,f,E)):f.isMeshMatcapMaterial?(r(g,f),x(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),_(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&l(g,f)):f.isPointsMaterial?a(g,f,y,T):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===je&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===je&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let y=t.get(f),T=y.envMap,E=y.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(hx.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Hu),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function l(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function a(g,f,y,T){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*y,g.scale.value=T*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function d(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function m(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,y){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===je&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,f){f.matcap&&(g.matcap.value=f.matcap)}function _(g,f){let y=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dx(i,t,e,n){let s={},r={};function o(y,T){let E=T.program;n.uniformBlockBinding(y,E,s[y.id])}function l(y,T){let E=s[y.id];E===void 0&&(x(y),E=a(y),s[y.id]=E,y.addEventListener("dispose",g));let R=T.program;n.updateUBOMapping(y,R);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function a(y){let T=i.createBuffer(),E=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,E,R),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],E=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let M=0,h=E.length;M<h;M++){let v=E[M];if(Array.isArray(v))for(let S=0,b=v.length;S<b;S++)d(v[S],M,S,R);else d(v,M,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,T,E,R){if(u(y,T,E,R)===!0){let M=y.__offset,h=y.value;if(Array.isArray(h)){let v=0;for(let S=0;S<h.length;S++){let b=h[S],P=_(b,!0);m(b,y.__data,v),v+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else m(h,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function m(y,T,E){typeof y=="number"||typeof y=="boolean"?T[E]=y:y.isMatrix3?(T[E]=y.elements[0],T[E+1]=y.elements[1],T[E+2]=y.elements[2],T[E+3]=0,T[E+4]=y.elements[3],T[E+5]=y.elements[4],T[E+6]=y.elements[5],T[E+7]=0,T[E+8]=y.elements[6],T[E+9]=y.elements[7],T[E+10]=y.elements[8],T[E+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-E),E):y.toArray(T,E)}function u(y,T,E,R){let M=y.value,h=T+"_"+E;if(Array.isArray(M)){R[h]===void 0&&(R[h]=[]);let v=R[h],S=!1;for(let b=0;b<M.length;b++)p(M[b],v,b)===!0&&(S=!0);return S}return p(M,R,h)}function p(y,T,E){if(T[E]===void 0)return typeof y=="number"||typeof y=="boolean"?T[E]=y:ArrayBuffer.isView(y)?T[E]=y.slice():T[E]=y.clone(),!0;{let R=T[E];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return T[E]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function x(y){let T=y.uniforms,E=0,R=16;for(let h=0,v=T.length;h<v;h++){let S=Array.isArray(T[h])?T[h]:[T[h]];for(let b=0,P=S.length;b<P;b++){let N=S[b],w=Array.isArray(N.value)?N.value:[N.value],I=Array.isArray(T[h])||Array.isArray(N.value),U=E;for(let D=0,W=w.length;D<W;D++){let V=w[D],K=_(V,I),rt=E%R,ut=rt%K.boundary,Z=rt+ut;E+=ut,Z!==0&&R-Z<K.storage&&(E+=R-Z),D===0&&(U=E),E+=K.storage}let z=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new z((E-U)/Float32Array.BYTES_PER_ELEMENT),N.__offset=U}}let M=E%R;return M>0&&(E+=R-M),y.__size=E,y.__cache={},this}function _(y,T){let E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=16,E.storage=48):y.isMatrix4?(E.boundary=16,E.storage=64):y.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(E.boundary=16,E.storage=y.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(y){let T=y.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:l,dispose:f}}var fx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qn=null;function px(){return Qn===null&&(Qn=new dr(fx,16,16,Ci,we),Qn.name="DFG_LUT",Qn.minFilter=Se,Qn.magFilter=Se,Qn.wrapS=En,Qn.wrapT=En,Qn.generateMipmaps=!1,Qn.needsUpdate=!0),Qn}var Ua=class{constructor(t={}){let{canvas:e=tu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Ke}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let _=p,g=new Set([Qo,jo,Ko]),f=new Set([Ke,zn,Ds,hi,$o,Jo]),y=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,M=null,h=[],v=[],S=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,P=!1,N=null,w=null,I=null,U=null;this._outputColorSpace=cn;let z=0,D=0,W=null,V=-1,K=null,rt=new ge,ut=new ge,Z=null,F=new de(0),G=0,$=e.width,Q=e.height,et=1,pt=null,Rt=null,ot=new ge(0,0,$,Q),Et=new ge(0,0,$,Q),Ht=!1,xt=new Zi,Pt=new Co,Dt=!1,Wt=!1,It=new ee,te=new k,at=new ge,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function Ut(){return W===null?et:1}let B=n;function De(C,H){return e.getContext(C,H)}let ae,_e,mt,Ce,qt,jt,L,A,q,lt,st,vt,yt,nt,it,_t,Nt,O,tt,ct,gt,bt,wt;try{let C={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),B===null){let H="webgl2";if(B=De(H,C),B===null)throw De(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(C){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Zt("WebGLRenderer: "+C.message),C}function Yt(){ae=new w0(B),ae.init(),gt=new ax(B,ae),_e=new p0(B,ae,t,gt),mt=new rx(B,ae),_e.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),w=B.createFramebuffer(),I=B.createFramebuffer(),U=B.createFramebuffer(),Ce=new R0(B),qt=new Xg,jt=new ox(B,ae,mt,qt,_e,gt,Ce),L=new E0(b),A=new Af(B),bt=new d0(B,A),q=new T0(B,A,Ce,bt),lt=new P0(B,q,A,bt,Ce),O=new C0(B,_e,jt),it=new m0(qt),st=new Wg(b,L,ae,_e,bt,it),vt=new ux(b,qt),yt=new Yg,nt=new Qg(ae),Nt=new u0(b,L,mt,lt,x,a),_t=new sx(b,lt,_e),wt=new dx(B,Ce,_e,mt),tt=new f0(B,ae,Ce),ct=new A0(B,ae,Ce),Ce.programs=st.programs,b.capabilities=_e,b.extensions=ae,b.properties=qt,b.renderLists=yt,b.shadowMap=_t,b.state=mt,b.info=Ce}_!==Ke&&(S=new L0(_,e.width,e.height,l,s,r));let ht=new Sc(b,B);this.xr=ht,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let C=ae.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ae.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(C){C===void 0||C===et||(et=C,this.setSize($,Q,!1))},this.getSize=function(C){return C.set($,Q)},this.setSize=function(C,H,j=!0){if(ht.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}$=C,Q=H,e.width=Math.floor(C*et),e.height=Math.floor(H*et),j===!0&&(e.style.width=C+"px",e.style.height=H+"px"),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set($*et,Q*et).floor()},this.setDrawingBufferSize=function(C,H,j){$=C,Q=H,et=j,e.width=Math.floor(C*j),e.height=Math.floor(H*j),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,C,H)},this.setEffects=function(C){if(_===Ke){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let H=0;H<C.length;H++)if(C[H].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(rt)},this.getViewport=function(C){return C.copy(ot)},this.setViewport=function(C,H,j,Y){C.isVector4?ot.set(C.x,C.y,C.z,C.w):ot.set(C,H,j,Y),mt.viewport(rt.copy(ot).multiplyScalar(Ut()).round())},this.getScissor=function(C){return C.copy(Et)},this.setScissor=function(C,H,j,Y){C.isVector4?Et.set(C.x,C.y,C.z,C.w):Et.set(C,H,j,Y),mt.scissor(ut.copy(Et).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(C){mt.setScissorTest(Ht=C)},this.setOpaqueSort=function(C){pt=C},this.setTransparentSort=function(C){Rt=C},this.getClearColor=function(C){return C.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,j=!0){let Y=0;if(C){let J=!1;if(W!==null){let Mt=W.texture.format;J=g.has(Mt)}if(J){let Mt=W.texture.type,Ft=f.has(Mt),St=Nt.getClearColor(),Ct=Nt.getClearAlpha(),Vt=St.r,$t=St.g,le=St.b;Ft?(y[0]=Vt,y[1]=$t,y[2]=le,y[3]=Ct,B.clearBufferuiv(B.COLOR,0,y)):(T[0]=Vt,T[1]=$t,T[2]=le,T[3]=Ct,B.clearBufferiv(B.COLOR,0,T))}else Y|=B.COLOR_BUFFER_BIT}H&&(Y|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Y|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&B.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),S!==null&&S.dispose(),Nt.dispose(),yt.dispose(),nt.dispose(),jt.dispose(),qt.dispose(),L.dispose(),lt.dispose(),q.dispose(),bt.dispose(),wt.dispose(),st.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Fc),ht.removeEventListener("sessionend",Oc),Fi.stop()};function ie(C){C.preventDefault(),Ql("WebGLRenderer: Context Lost."),P=!0}function kt(){Ql("WebGLRenderer: Context Restored."),P=!1;let C=Ce.autoReset,H=_t.enabled,j=_t.autoUpdate,Y=_t.needsUpdate,J=_t.type;Yt(),Ce.autoReset=C,_t.enabled=H,_t.autoUpdate=j,_t.needsUpdate=Y,_t.type=J}function Tt(C){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function se(C){let H=C.target;H.removeEventListener("dispose",se),Oe(H)}function Oe(C){Ln(C),qt.remove(C)}function Ln(C){let H=qt.get(C).programs;H!==void 0&&(H.forEach(function(j){st.releaseProgram(j)}),(C.isShaderMaterial||C.isNodeMaterial)&&st.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,j,Y,J,Mt){H===null&&(H=dt);let Ft=J.isMesh&&J.matrixWorld.determinantAffine()<0,St=Md(C,H,j,Y,J);mt.setMaterial(Y,Ft);let Ct=j.index,Vt=1;if(Y.wireframe===!0){if(Ct=q.getWireframeAttribute(j),Ct===void 0)return;Vt=2}let $t=j.drawRange,le=j.attributes.position,zt=$t.start*Vt,oe=($t.start+$t.count)*Vt;Mt!==null&&(zt=Math.max(zt,Mt.start*Vt),oe=Math.min(oe,(Mt.start+Mt.count)*Vt)),Ct!==null?(zt=Math.max(zt,0),oe=Math.min(oe,Ct.count)):le!=null&&(zt=Math.max(zt,0),oe=Math.min(oe,le.count));let Ne=oe-zt;if(Ne<0||Ne===1/0)return;bt.setup(J,Y,St,j,Ct);let Ee,be=tt;if(Ct!==null&&(Ee=A.get(Ct),be=ct,be.setIndex(Ee)),J.isMesh)Y.wireframe===!0?(mt.setLineWidth(Y.wireframeLinewidth*Ut()),be.setMode(B.LINES)):be.setMode(B.TRIANGLES);else if(J.isLine){let tn=Y.linewidth;tn===void 0&&(tn=1),mt.setLineWidth(tn*Ut()),J.isLineSegments?be.setMode(B.LINES):J.isLineLoop?be.setMode(B.LINE_LOOP):be.setMode(B.LINE_STRIP)}else J.isPoints?be.setMode(B.POINTS):J.isSprite&&be.setMode(B.TRIANGLES);if(J.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))be.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let tn=J._multiDrawStarts,Ot=J._multiDrawCounts,ln=J._multiDrawCount,me=Ct?A.get(Ct).bytesPerElement:1,Oi=qt.get(Y).currentProgram.getUniforms();for(let en=0;en<ln;en++)Oi.setValue(B,"_gl_DrawID",en),be.render(tn[en]/me,Ot[en])}else if(J.isInstancedMesh)be.renderInstances(zt,Ne,J.count);else if(j.isInstancedBufferGeometry){let tn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ot=Math.min(j.instanceCount,tn);be.renderInstances(zt,Ne,Ot)}else be.render(zt,Ne)};function Uc(C,H,j,Y){N!==null&&C.isNodeMaterial&&N.setObject(Y,C),Dt===!0&&it.setState(C,j,!1),C.transparent===!0&&C.side===$e&&C.forceSinglePass===!1?(C.side=je,C.needsUpdate=!0,Zs(C,H,Y),C.side=jn,C.needsUpdate=!0,Zs(C,H,Y),C.side=$e):Zs(C,H,Y)}this.compile=function(C,H,j=null){j===null&&(j=C),N!==null&&N.renderStart(C,H,j),M=nt.get(j),M.init(H),v.push(M),j.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),C!==j&&C.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),Wt=this.localClippingEnabled,Dt=it.init(this.clippingPlanes,Wt),Dt===!0&&it.setGlobalState(this.clippingPlanes,H),N!==null&&_t.render(M.state.shadowsArray,j,H);let Y=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Mt=J.material;if(Mt)if(Array.isArray(Mt))for(let Ft=0;Ft<Mt.length;Ft++){let St=Mt[Ft];Uc(St,j,H,J),Y.add(St)}else Uc(Mt,j,H,J),Y.add(Mt)}),M=v.pop(),N!==null&&N.renderEnd(),Y},this.compileAsync=function(C,H,j=null){let Y=this.compile(C,H,j);return new Promise(J=>{function Mt(){if(Y.forEach(function(Ft){let Ct=qt.get(Ft).currentProgram;(Ct===void 0||Ct.isReady())&&Y.delete(Ft)}),Y.size===0){J(C);return}setTimeout(Mt,10)}ae.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Za=null;function _d(C){Za&&Za(C)}function Fc(){Fi.stop()}function Oc(){Fi.start()}let Fi=new Iu;Fi.setAnimationLoop(_d),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(C){Za=C,ht.setAnimationLoop(C),C===null?Fi.stop():Fi.start()},ht.addEventListener("sessionstart",Fc),ht.addEventListener("sessionend",Oc),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(C,H);let j=ht.enabled===!0&&ht.isPresenting===!0,Y=S!==null&&(W===null||j)&&S.begin(b,W);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(H),H=ht.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,H,W),M=nt.get(C,v.length),M.init(H),M.state.textureUnits=jt.getTextureUnits(),v.push(M),It.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Pt.setFromArrayCamera(H):xt.setFromProjectionMatrix(It,wn,H.reversedDepth),Wt=this.localClippingEnabled,Dt=it.init(this.clippingPlanes,Wt),R=yt.get(C,h.length),R.init(),h.push(R),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Ft=b.xr.getDepthSensingMesh();Ft!==null&&$a(Ft,H,-1/0,b.sortObjects)}$a(C,H,0,b.sortObjects),R.finish(),N!==null&&N.updateLights(M.state.lightsArray),b.sortObjects===!0&&R.sort(pt,Rt),Lt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Lt&&Nt.addToRenderList(R,C),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&it.beginShadows();let J=M.state.shadowsArray;if(_t.render(J,C,H),Dt===!0&&it.endShadows(),(Y&&S.hasRenderPass())===!1){let Ft=R.opaque,St=R.transmissive;if(M.setupLights(),H.isArrayCamera){let Ct=H.cameras;if(St.length>0)for(let Vt=0,$t=Ct.length;Vt<$t;Vt++){let le=Ct[Vt];zc(Ft,St,C,le)}Lt&&Nt.render(C);for(let Vt=0,$t=Ct.length;Vt<$t;Vt++){let le=Ct[Vt];Bc(R,C,le,le.viewport)}}else St.length>0&&zc(Ft,St,C,H),Lt&&Nt.render(C),Bc(R,C,H)}W!==null&&D===0&&(jt.updateMultisampleRenderTarget(W),jt.updateRenderTargetMipmap(W)),Y&&S.end(b),C.isScene===!0&&C.onAfterRender(b,C,H),bt.resetDefaultState(),V=-1,K=null,v.pop(),v.length>0?(M=v[v.length-1],jt.setTextureUnits(M.state.textureUnits),Dt===!0&&it.setGlobalState(b.clippingPlanes,M.state.camera)):M=null,h.pop(),h.length>0?R=h[h.length-1]:R=null,N!==null&&N.renderEnd()};function $a(C,H,j,Y){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let Ft=H.isArrayCamera?Pt:xt;if(!C.frustumCulled||C.intersectsFrustum(Ft)){Y&&at.setFromMatrixPosition(C.matrixWorld).applyMatrix4(It);let St=lt.update(C),Ct=C.material;Ct.visible&&R.push(C,St,Ct,j,at.z,null,H)}}else if(C.isMesh||C.isLine||C.isPoints){let Ft=H.isArrayCamera?Pt:xt;if(!C.frustumCulled||C.intersectsFrustum(Ft)){let St=lt.update(C),Ct=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),at.copy(C.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),at.copy(St.boundingSphere.center)),at.applyMatrix4(C.matrixWorld).applyMatrix4(It)),Array.isArray(Ct)){let Vt=St.groups;for(let $t=0,le=Vt.length;$t<le;$t++){let zt=Vt[$t],oe=Ct[zt.materialIndex];oe&&oe.visible&&R.push(C,St,oe,j,at.z,zt,H)}}else Ct.visible&&R.push(C,St,Ct,j,at.z,null,H)}}}let Mt=C.children;for(let Ft=0,St=Mt.length;Ft<St;Ft++)$a(Mt[Ft],H,j,Y)}function Bc(C,H,j,Y){let{opaque:J,transmissive:Mt,transparent:Ft}=C;M.setupLightsView(j),Dt===!0&&it.setGlobalState(b.clippingPlanes,j),Y&&mt.viewport(rt.copy(Y)),J.length>0&&Hr(J,H,j),Mt.length>0&&Hr(Mt,H,j),Ft.length>0&&Hr(Ft,H,j),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function zc(C,H,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Y.id]===void 0){let zt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Y.id]=new ue(1,1,{generateMipmaps:!0,type:zt?we:Ke,minFilter:Je,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let Mt=M.state.transmissionRenderTarget[Y.id],Ft=Y.viewport||rt;Mt.setSize(Ft.z*b.transmissionResolutionScale,Ft.w*b.transmissionResolutionScale);let St=b.getRenderTarget(),Ct=b.getActiveCubeFace(),Vt=b.getActiveMipmapLevel();b.setRenderTarget(Mt),b.getClearColor(F),G=b.getClearAlpha(),G<1&&b.setClearColor(16777215,.5),b.clear(),Lt&&Nt.render(j);let $t=b.toneMapping;b.toneMapping=Cn;let le=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),M.setupLightsView(Y),Dt===!0&&it.setGlobalState(b.clippingPlanes,Y),Hr(C,j,Y),jt.updateMultisampleRenderTarget(Mt),jt.updateRenderTargetMipmap(Mt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let oe=0,Ne=H.length;oe<Ne;oe++){let Ee=H[oe],{object:be,geometry:tn,material:Ot,group:ln}=Ee;if(Ot.side===$e&&be.layers.test(Y.layers)){let me=Ot.side;Ot.side=je,Ot.needsUpdate=!0,kc(be,j,Y,tn,Ot,ln),Ot.side=me,Ot.needsUpdate=!0,zt=!0}}zt===!0&&(jt.updateMultisampleRenderTarget(Mt),jt.updateRenderTargetMipmap(Mt))}b.setRenderTarget(St,Ct,Vt),b.setClearColor(F,G),le!==void 0&&(Y.viewport=le),b.toneMapping=$t}function Hr(C,H,j){let Y=H.isScene===!0?H.overrideMaterial:null;for(let J=0,Mt=C.length;J<Mt;J++){let Ft=C[J],{object:St,geometry:Ct,group:Vt}=Ft,$t=Ft.material;$t.allowOverride===!0&&Y!==null&&($t=Y),St.layers.test(j.layers)&&kc(St,H,j,Ct,$t,Vt)}}function kc(C,H,j,Y,J,Mt){N!==null&&J.isNodeMaterial&&N.setObject(C,J),C.onBeforeRender(b,H,j,Y,J,Mt),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(b,H,j,Y,C,Mt),J.transparent===!0&&J.side===$e&&J.forceSinglePass===!1?(J.side=je,J.needsUpdate=!0,b.renderBufferDirect(j,H,Y,J,C,Mt),J.side=jn,J.needsUpdate=!0,b.renderBufferDirect(j,H,Y,J,C,Mt),J.side=$e):b.renderBufferDirect(j,H,Y,J,C,Mt),C.onAfterRender(b,H,j,Y,J,Mt)}function Hc(C){let H=0;for(let j of C)j.texture!==null&&H++;return H}function Zs(C,H,j){H.isScene!==!0&&(H=dt);let Y=qt.get(C),J=M.state.lights,Mt=M.state.shadowsArray,Ft=J.state.version,St=st.getParameters(C,J.state,Mt,H,j,M.state.lightProbeGridArray),Ct=st.getProgramCacheKey(St),Vt=Y.programs;Y.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?H.environment:null,Y.fog=H.fog;let $t=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Y.envMap=L.get(C.envMap||Y.environment,$t),Y.envMapRotation=Y.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Vt===void 0&&(C.addEventListener("dispose",se),Vt=new Map,Y.programs=Vt,Y.programVariants=new Map);let le=Vt.get(Ct);if(le!==void 0){if(Y.currentProgram===le&&Y.lightsStateVersion===Ft)return Gc(C,St),le}else St.uniforms=st.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,j,St),C.onBeforeCompile(St,b),le=st.acquireProgram(St,Ct),Vt.set(Ct,le),Y.uniforms=St.uniforms;let zt=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(zt.clippingPlanes=it.uniform),Gc(C,St),Y.needsLights=bd(C),Y.lightsStateVersion=Ft,Y.needsLights&&(zt.ambientLightColor.value=J.state.ambient,zt.sunLights.value=J.state.sun,zt.sunLightShadows.value=J.state.sunShadow,zt.directionalLights.value=J.state.directional,zt.directionalLightShadows.value=J.state.directionalShadow,zt.spotLights.value=J.state.spot,zt.spotLightShadows.value=J.state.spotShadow,zt.rectAreaLights.value=J.state.rectArea,zt.ltc_1.value=J.state.rectAreaLTC1,zt.ltc_2.value=J.state.rectAreaLTC2,zt.pointLights.value=J.state.point,zt.pointLightShadows.value=J.state.pointShadow,zt.hemisphereLights.value=J.state.hemi,zt.sunShadowMatrix.value=J.state.sunShadowMatrix,zt.sunShadowCascade.value=J.state.sunShadowCascade,zt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,zt.spotLightMatrix.value=J.state.spotLightMatrix,zt.spotLightMap.value=J.state.spotLightMap,zt.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=Hc(M.state.lightProbeGridArray),Y.currentProgram=le,Y.uniformsList=null,le}function yd(C,H,j,Y,J){let Mt=qt.get(C),Ft=Mt.currentProgram.id+","+Y+","+J,St=Mt.programVariants.get(Ft);return St===void 0?(St=Zs(C,H,j),Mt.programVariants.set(Ft,St)):(Mt.currentProgram=St,Mt.uniformsList=null,Mt.outputColorSpace=Y,Mt.toneMapping=J),St}function Vc(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=Fs.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function Gc(C,H){let j=qt.get(C);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function Md(C,H,j,Y,J){H.isScene!==!0&&(H=dt),jt.resetTextureUnits();let Mt=H.fog,Ft=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?H.environment:null,St=W===null?b.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ce.workingColorSpace,Ct=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Vt=L.get(Y.envMap||Ft,Ct),$t=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,le=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),zt=!!j.morphAttributes.position,oe=!!j.morphAttributes.normal,Ne=!!j.morphAttributes.color,Ee=Cn;Y.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ee=b.toneMapping);let be=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,tn=be!==void 0?be.length:0,Ot=qt.get(Y),ln=M.state.lights;if(Dt===!0&&(Wt===!0||C!==K)){let Te=C===K&&Y.id===V;it.setState(Y,C,Te)}let me=!1,Oi=!1;Y.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==ln.state.version||J.isBatchedMesh&&Ot.batching===!1||!J.isBatchedMesh&&Ot.batching===!0||J.isBatchedMesh&&Ot.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ot.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ot.instancing===!1||!J.isInstancedMesh&&Ot.instancing===!0||J.isSkinnedMesh&&Ot.skinning===!1||!J.isSkinnedMesh&&Ot.skinning===!0||J.isInstancedMesh&&Ot.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ot.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ot.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ot.instancingMorph===!1&&J.morphTexture!==null||Ot.envMap!==Vt||Y.fog===!0&&Ot.fog!==Mt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==it.numPlanes||Ot.numIntersection!==it.numIntersection)||Ot.vertexAlphas!==$t||Ot.vertexTangents!==le||Ot.morphTargets!==zt||Ot.morphNormals!==oe||Ot.morphColors!==Ne||Ot.morphTargetsCount!==tn||Ot.numLightProbeGrids!==Hc(M.state.lightProbeGridArray)?me=!0:(Ot.outputColorSpace!==St||Ot.toneMapping!==Ee)&&(Oi=!0):(me=!0,Ot.__version=Y.version);let en=Ot.currentProgram;(me===!0||Oi===!0)&&(en=Oi===!0?yd(Y,H,J,St,Ee):Zs(Y,H,J),N&&Y.isNodeMaterial&&N.onUpdateProgram(Y,en,Ot));let Vr=!1,di=!1,Bi=!1,fe=en.getUniforms(),Ze=Ot.uniforms;if(mt.useProgram(en.program)&&(Vr=!0,di=!0,Bi=!0),Y.id!==V&&(V=Y.id,di=!0),Vr||K!==C){mt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),fe.setValue(B,"projectionMatrix",C.projectionMatrix),fe.setValue(B,"viewMatrix",C.matrixWorldInverse);let He=fe.map.cameraPosition;He!==void 0&&He.setValue(B,te.setFromMatrixPosition(C.matrixWorld)),_e.logarithmicDepthBuffer&&fe.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&fe.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),K!==C&&(K=C,di=!0,Bi=!0)}if(Ot.needsLights&&(ln.state.sunShadowMap.length>0&&fe.setValue(B,"sunShadowMap",ln.state.sunShadowMap,jt),ln.state.directionalShadowMap.length>0&&fe.setValue(B,"directionalShadowMap",ln.state.directionalShadowMap,jt),ln.state.spotShadowMap.length>0&&fe.setValue(B,"spotShadowMap",ln.state.spotShadowMap,jt),ln.state.pointShadowMap.length>0&&fe.setValue(B,"pointShadowMap",ln.state.pointShadowMap,jt)),J.isSkinnedMesh){fe.setOptional(B,J,"bindMatrix"),fe.setOptional(B,J,"bindMatrixInverse");let Te=J.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),fe.setValue(B,"boneTexture",Te.boneTexture,jt))}J.isBatchedMesh&&(fe.setOptional(B,J,"batchingTexture"),fe.setValue(B,"batchingTexture",J._matricesTexture,jt),fe.setOptional(B,J,"batchingIdTexture"),fe.setValue(B,"batchingIdTexture",J._indirectTexture,jt),fe.setOptional(B,J,"batchingColorTexture"),J._colorsTexture!==null&&fe.setValue(B,"batchingColorTexture",J._colorsTexture,jt));let Dn=j.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&O.update(J,j,en),(di||Ot.receiveShadow!==J.receiveShadow)&&(Ot.receiveShadow=J.receiveShadow,fe.setValue(B,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&H.environment!==null&&(Ze.envMapIntensity.value=H.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=px()),di){if(fe.setValue(B,"toneMappingExposure",b.toneMappingExposure),Ot.needsLights&&Sd(Ze,Bi),Mt&&Y.fog===!0&&vt.refreshFogUniforms(Ze,Mt),vt.refreshMaterialUniforms(Ze,Y,et,Q,M.state.transmissionRenderTarget[C.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Te=E,He=0;for(let Xn of M.state.lightProbeGridArray)Xn.texture!==null&&(Te.textures[He]=Xn.texture,Te.min[He]=Xn.boundingBox.min,Te.max[He]=Xn.boundingBox.max,Te.resolution[He]=Xn.resolution,Te.intensity[He]=Xn.intensity,He++);for(let Xn in Te)Te[Xn].length=He;Ze.probesSH.value=Te.textures,Ze.probesMin.value=Te.min,Ze.probesMax.value=Te.max,Ze.probesResolution.value=Te.resolution,Ze.probesIntensity.value=Te.intensity}Fs.upload(B,Vc(Ot),Ze,jt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Fs.upload(B,Vc(Ot),Ze,jt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&fe.setValue(B,"center",J.center),fe.setValue(B,"modelViewMatrix",J.modelViewMatrix),fe.setValue(B,"normalMatrix",J.normalMatrix),fe.setValue(B,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){let Te=Y.uniformsGroups;for(let He=0,Xn=Te.length;He<Xn;He++){let Xc=Te[He];wt.update(Xc,en),wt.bind(Xc,en)}}return en}function Sd(C,H){C.ambientLightColor.needsUpdate=H,C.sunLights.needsUpdate=H,C.sunLightShadows.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function bd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(C,H,j){let Y=qt.get(C);Y.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),qt.get(C.texture).__webglTexture=H,qt.get(C.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let j=qt.get(C);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,j=0){W=C,z=H,D=j;let Y=null,J=!1,Mt=!1;if(C){let St=qt.get(C);if(St.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(B.FRAMEBUFFER,St.__webglFramebuffer),rt.copy(C.viewport),ut.copy(C.scissor),Z=C.scissorTest,mt.viewport(rt),mt.scissor(ut),mt.setScissorTest(Z),V=-1;return}else if(St.__webglFramebuffer===void 0)jt.setupRenderTarget(C);else if(St.__hasExternalTextures)jt.rebindTextures(C,qt.get(C.texture).__webglTexture,qt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let $t=C.depthTexture;if(St.__boundDepthTexture!==$t){if($t!==null&&qt.has($t)&&(C.width!==$t.image.width||C.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(C)}}let Ct=C.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(Mt=!0);let Vt=qt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Vt[H])?Y=Vt[H][j]:Y=Vt[H],J=!0):C.samples>0&&jt.useMultisampledRTT(C)===!1?Y=qt.get(C).__webglMultisampledFramebuffer:Array.isArray(Vt)?Y=Vt[j]:Y=Vt,rt.copy(C.viewport),ut.copy(C.scissor),Z=C.scissorTest}else rt.copy(ot).multiplyScalar(et).round(),ut.copy(Et).multiplyScalar(et).round(),Z=Ht;if(j!==0&&(Y=w),mt.bindFramebuffer(B.FRAMEBUFFER,Y)&&mt.drawBuffers(C,Y),mt.viewport(rt),mt.scissor(ut),mt.setScissorTest(Z),J){let St=qt.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+H,St.__webglTexture,j)}else if(Mt){let St=H;for(let Ct=0;Ct<C.textures.length;Ct++){let Vt=qt.get(C.textures[Ct]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ct,Vt.__webglTexture,j,St)}}else if(C!==null&&j!==0){let St=qt.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,St.__webglTexture,j)}V=-1};function Wc(C){let H=qt.get(C);return(H.__readFormat!==C.format||H.__readType!==C.type)&&(H.__readFormat=C.format,H.__readType=C.type,H.__formatReadable=_e.textureFormatReadable(C.format),H.__typeReadable=_e.textureTypeReadable(C.type)),H}this.readRenderTargetPixels=function(C,H,j,Y,J,Mt,Ft,St=0){if(!(C&&C.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ct=Ct[Ft]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Vt=mt.getBoundFramebuffer(B.READ_FRAMEBUFFER);mt.bindFramebuffer(B.READ_FRAMEBUFFER,Ct);try{let $t=C.textures[St],le=$t.format,zt=$t.type;C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+St);let oe=Wc($t);if(oe.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-Y&&j>=0&&j<=C.height-J&&B.readPixels(H,j,Y,J,gt.convert(le),gt.convert(zt),Mt)}finally{mt.bindFramebuffer(B.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(C,H,j,Y,J,Mt,Ft,St=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ct=Ct[Ft]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(H>=0&&H<=C.width-Y&&j>=0&&j<=C.height-J){let Vt=mt.getBoundFramebuffer(B.READ_FRAMEBUFFER);mt.bindFramebuffer(B.READ_FRAMEBUFFER,Ct);let $t=C.textures[St],le=$t.format,zt=$t.type;C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+St);let oe=Wc($t);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ne),B.bufferData(B.PIXEL_PACK_BUFFER,Mt.byteLength,B.STREAM_READ),B.readPixels(H,j,Y,J,gt.convert(le),gt.convert(zt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(B.READ_FRAMEBUFFER,Vt);let Ee=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await nu(B,Ee,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ne),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Mt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ne),B.deleteSync(Ee),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,j=0){let Y=Math.pow(2,-j),J=Math.floor(C.image.width*Y),Mt=Math.floor(C.image.height*Y),Ft=H!==null?H.x:0,St=H!==null?H.y:0;jt.setTexture2D(C,0),mt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,Ft,St,J,Mt),mt.unbindTexture()},this.copyTextureToTexture=function(C,H,j=null,Y=null,J=0,Mt=0){let Ft,St,Ct,Vt,$t,le,zt,oe,Ne,Ee=C.isCompressedTexture?C.mipmaps[Mt]:C.image;if(j!==null)Ft=j.max.x-j.min.x,St=j.max.y-j.min.y,Ct=j.isBox3?j.max.z-j.min.z:1,Vt=j.min.x,$t=j.min.y,le=j.isBox3?j.min.z:0;else{let fe=Math.pow(2,-J);Ft=Math.floor(C.width*fe),St=Math.floor(C.height*fe),C.isDataArrayTexture?Ct=Ee.depth:C.isData3DTexture?Ct=Math.floor(Ee.depth*fe):Ct=1,Vt=0,$t=0,le=0}Y!==null?(zt=Y.x,oe=Y.y,Ne=Y.z):(zt=0,oe=0,Ne=0);let be=gt.convert(H.format),tn=gt.convert(H.type),Ot;H.isData3DTexture?(jt.setTexture3D(H,0),Ot=B.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(jt.setTexture2DArray(H,0),Ot=B.TEXTURE_2D_ARRAY):(jt.setTexture2D(H,0),Ot=B.TEXTURE_2D),mt.activeTexture(B.TEXTURE0),mt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,H.flipY),mt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),mt.pixelStorei(B.UNPACK_ALIGNMENT,H.unpackAlignment);let ln=mt.getParameter(B.UNPACK_ROW_LENGTH),me=mt.getParameter(B.UNPACK_IMAGE_HEIGHT),Oi=mt.getParameter(B.UNPACK_SKIP_PIXELS),en=mt.getParameter(B.UNPACK_SKIP_ROWS),Vr=mt.getParameter(B.UNPACK_SKIP_IMAGES);mt.pixelStorei(B.UNPACK_ROW_LENGTH,Ee.width),mt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ee.height),mt.pixelStorei(B.UNPACK_SKIP_PIXELS,Vt),mt.pixelStorei(B.UNPACK_SKIP_ROWS,$t),mt.pixelStorei(B.UNPACK_SKIP_IMAGES,le);let di=C.isDataArrayTexture||C.isData3DTexture,Bi=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let fe=qt.get(C),Ze=qt.get(H),Dn=qt.get(fe.__renderTarget),Te=qt.get(Ze.__renderTarget);mt.bindFramebuffer(B.READ_FRAMEBUFFER,Dn.__webglFramebuffer),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let He=0;He<Ct;He++)di&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qt.get(C).__webglTexture,J,le+He),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qt.get(H).__webglTexture,Mt,Ne+He)),B.blitFramebuffer(Vt,$t,Vt+Ft,$t+St,zt,oe,zt+Ft,oe+St,B.DEPTH_BUFFER_BIT,B.NEAREST);mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||qt.has(C)){let fe=qt.get(C),Ze=qt.get(H);mt.bindFramebuffer(B.READ_FRAMEBUFFER,I),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,U);for(let Dn=0;Dn<Ct;Dn++)di?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,fe.__webglTexture,J,le+Dn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,fe.__webglTexture,J),Bi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ze.__webglTexture,Mt,Ne+Dn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ze.__webglTexture,Mt),J!==0?B.blitFramebuffer(Vt,$t,Vt+Ft,$t+St,zt,oe,zt+Ft,oe+St,B.COLOR_BUFFER_BIT,B.NEAREST):Bi?B.copyTexSubImage3D(Ot,Mt,zt,oe,Ne+Dn,Vt,$t,Ft,St):B.copyTexSubImage2D(Ot,Mt,zt,oe,Vt,$t,Ft,St);mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Bi?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(Ot,Mt,zt,oe,Ne,Ft,St,Ct,be,tn,Ee.data):H.isCompressedArrayTexture?B.compressedTexSubImage3D(Ot,Mt,zt,oe,Ne,Ee.width,Ee.height,Ct,be,Ee.data):B.texSubImage3D(Ot,Mt,zt,oe,Ne,Ft,St,Ct,be,tn,Ee):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Mt,zt,oe,Ft,St,be,tn,Ee.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Mt,zt,oe,Ee.width,Ee.height,be,Ee.data):B.texSubImage2D(B.TEXTURE_2D,Mt,zt,oe,Ft,St,be,tn,Ee);mt.pixelStorei(B.UNPACK_ROW_LENGTH,ln),mt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,me),mt.pixelStorei(B.UNPACK_SKIP_PIXELS,Oi),mt.pixelStorei(B.UNPACK_SKIP_ROWS,en),mt.pixelStorei(B.UNPACK_SKIP_IMAGES,Vr),Mt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&B.generateMipmap(Ot),mt.unbindTexture()},this.initRenderTarget=function(C){qt.get(C).__webglFramebuffer===void 0&&jt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?jt.setTextureCube(C,0):C.isData3DTexture?jt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?jt.setTexture2DArray(C,0):jt.setTexture2D(C,0),mt.unbindTexture()},this.resetState=function(){z=0,D=0,W=null,mt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var Vu={type:"change"},Ec={type:"start"},Wu={type:"end"},Ba=new Rs,Gu=new hn,mx=Math.cos(70*Qi.DEG2RAD),Xe=new k,pn=2*Math.PI,xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},bc=1e-6,za=class extends yr{constructor(t,e=null){super(t,e),this.state=xe.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ti.ROTATE,MIDDLE:Ti.DOLLY,RIGHT:Ti.PAN},this.touches={ONE:Ai.ROTATE,TWO:Ai.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Ve,this._lastTargetPosition=new k,this._quat=new Ve().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new wi,this._sphericalDelta=new wi,this._scale=1,this._panOffset=new k,this._rotateStart=new Bt,this._rotateEnd=new Bt,this._rotateDelta=new Bt,this._panStart=new Bt,this._panEnd=new Bt,this._panDelta=new Bt,this._dollyStart=new Bt,this._dollyEnd=new Bt,this._dollyDelta=new Bt,this._dollyDirection=new k,this._mouse=new Bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=xx.bind(this),this._onPointerDown=gx.bind(this),this._onPointerUp=vx.bind(this),this._onContextMenu=wx.bind(this),this._onMouseWheel=Mx.bind(this),this._onKeyDown=Sx.bind(this),this._onTouchStart=bx.bind(this),this._onTouchMove=Ex.bind(this),this._onMouseDown=_x.bind(this),this._onMouseMove=yx.bind(this),this._interceptControlDown=Tx.bind(this),this._interceptControlUp=Ax.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=xe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Vu),this.update(),this.state=xe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Xe.copy(e).sub(this.target),Xe.applyQuaternion(this._quat),this._spherical.setFromVector3(Xe),this.autoRotate&&this.state===xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=pn:n>Math.PI&&(n-=pn),s<-Math.PI?s+=pn:s>Math.PI&&(s-=pn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Xe.setFromSpherical(this._spherical),Xe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Xe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let l=Xe.length();o=this._clampDistance(l*this._scale);let a=l-o;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),r=!!a}else if(this.object.isOrthographicCamera){let l=new k(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=a!==this.object.zoom;let c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),o=Xe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ba.origin.copy(this.object.position),Ba.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ba.direction))<mx?this.object.lookAt(this.target):(Gu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ba.intersectPlane(Gu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>bc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>bc||this._lastTargetPosition.distanceToSquared(this.target)>bc?(this.dispatchEvent(Vu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?pn/60*this.autoRotateSpeed*t:pn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Xe.setFromMatrixColumn(e,0),Xe.multiplyScalar(-t),this._panOffset.add(Xe)}_panUp(t,e){this.screenSpacePanning===!0?Xe.setFromMatrixColumn(e,1):(Xe.setFromMatrixColumn(e,0),Xe.crossVectors(this.object.up,Xe)),Xe.multiplyScalar(t),this._panOffset.add(Xe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Xe.copy(s).sub(this.target);let r=Xe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,l=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(o,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Bt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function gx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function xx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function vx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wu),this.state=xe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function _x(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ti.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=xe.DOLLY;break;case Ti.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xe.ROTATE}break;case Ti.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xe.PAN}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Ec)}function yx(i){switch(this.state){case xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Mx(i){this.enabled===!1||this.enableZoom===!1||this.state!==xe.NONE||(i.preventDefault(),this.dispatchEvent(Ec),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Wu))}function Sx(i){this.enabled!==!1&&this._handleKeyDown(i)}function bx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ai.ROTATE:if(this.enableRotate===!1){this.state=xe.NONE;break}this._handleTouchStartRotate(i),this.state=xe.TOUCH_ROTATE;break;case Ai.PAN:if(this.enablePan===!1){this.state=xe.NONE;break}this._handleTouchStartPan(i),this.state=xe.TOUCH_PAN;break;default:this.state=xe.NONE}break;case 2:switch(this.touches.TWO){case Ai.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=xe.TOUCH_DOLLY_PAN;break;case Ai.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=xe.TOUCH_DOLLY_ROTATE;break;default:this.state=xe.NONE}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Ec)}function Ex(i){switch(this._trackPointer(i),this.state){case xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=xe.NONE}}function wx(i){this.enabled!==!1&&i.preventDefault()}function Tx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ax(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var qu={full:{sky:8192,skySteps:96,sheet:4096,wood:2048,mosaic:4096,map:5120,tile:2048,sh0:6144,sh1:6144,sh1h:2048,cube:256,probes:160,near:1,grass:72,leaves:1,pebbles:1,mesh:1,still:24e5,move:12e5,mirror:.65,samples:4},desk:{sky:4096,skySteps:72,sheet:3072,wood:2048,mosaic:3072,map:3072,tile:1024,sh0:4096,sh1:4096,sh1h:1366,cube:256,probes:128,near:.72,grass:40,leaves:.4,pebbles:.8,mesh:1.4,still:24e5,move:1e6,mirror:.6,samples:4},phone:{sky:4096,skySteps:40,sheet:2048,wood:1024,mosaic:2048,map:2048,tile:1024,sh0:3072,sh1:2048,sh1h:683,cube:128,probes:64,near:.42,grass:18,leaves:.2,pebbles:.3,mesh:2,still:11e5,move:45e4,mirror:.5,samples:4}},Xu=new URLSearchParams(location.search).get("q"),Rx=matchMedia("(pointer: coarse)").matches||(navigator.deviceMemory||8)<=4,ka=qu[Xu]?Xu:Rx?"phone":"desk",Gt=qu[ka];var Cx=new bi(-1,1,1,-1,0,1),wc=class extends ze{constructor(){super(),this.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new he([0,2,0,0,2,0],2))}},Px=new wc,Ha=class{constructor(t){this._mesh=new ye(Px,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Cx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ks=Math.log2(8192/Gt.sky),Ac=Math.log2(256/Gt.cube),Tc=9*Math.PI/180,Yu=22.5*Math.PI/180,Rc=new k(-Math.cos(Tc)*Math.cos(Yu),Math.sin(Tc),Math.cos(Tc)*Math.sin(Yu)),Pi=-.052,re={uSun:{value:Rc},uSunCol:{value:new de(2.05,1.13,.62)},tSky:{value:null},uSH:{value:Array.from({length:9},()=>new k)},tSh0:{value:null},mSh0:{value:new ee},pSh0:{value:new ge},tSh1:{value:null},mSh1:{value:new ee},pSh1:{value:new ge},tGI:{value:null},giMin:{value:new k},giDim:{value:new k},giCell:{value:.1},tLocal:{value:null},uLocal:{value:0},uFogK:{value:1},uPack:{value:1}},an=`
uvec3 pcg3(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec3 h33(vec3 p){ return vec3(pcg3(uvec3(ivec3(floor(p))+ivec3(20000))))*(1./4294967295.); }
float h13(vec3 p){ return h33(p).x; }
float h12(vec2 p){ return h33(vec3(p,7.)).x; }
vec3 h32(vec2 p){ return h33(vec3(p,3.)); }
float vn(vec3 p){ vec3 i=floor(p),f=p-i; f=f*f*f*(f*(f*6.-15.)+10.);
  float a=mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y);
  float b=mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y);
  return mix(a,b,f.z); }
float fbm(vec3 p,int o){ float s=0.,a=.5,n=0.; for(int i=0;i<o;i++){ s+=a*vn(p); n+=a; a*=.5; p=p*2.03+vec3(17.3,9.1,4.7);} return s/n; }
float ridge(vec3 p,int o){ float s=0.,a=.5,n=0.; for(int i=0;i<o;i++){ s+=a*(1.-abs(2.*vn(p)-1.)); n+=a; a*=.5; p=p*2.07+vec3(7.3,19.1,2.7);} return s/n; }
vec4 worley(vec3 p){ vec3 i=floor(p),f=p-i; float a=9.,b=9.; vec3 id=vec3(0.); for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec3 g=vec3(x,y,z); vec3 o=h33(i+g); vec3 r=g+o-f; float d=dot(r,r); if(d<a){b=a;a=d;id=o;}else if(d<b)b=d; } return vec4(sqrt(a),sqrt(b),id.xy); }
`,Hs=`
#define PI 3.14159265
vec2 skyUV(vec3 d){ float e=asin(clamp(d.y,-1.,1.)); return vec2(fract((atan(d.x,-d.z)+2.74)/(2.*PI)), sqrt(max(e,0.)/(PI*.5))); }
vec3 skyDir(vec2 uv){ float a=uv.x*2.*PI-2.74, e=uv.y*uv.y*PI*.5; return vec3(sin(a)*cos(e),sin(e),-cos(a)*cos(e)); }
`,Va=`
uniform vec3 uSun,uSunCol; uniform sampler2D tSky,tSh0,tSh1; uniform vec3 uSH[9]; uniform mat4 mSh0,mSh1; uniform vec4 pSh0,pSh1;
uniform highp sampler3D tGI; uniform vec3 giMin,giDim; uniform float giCell; uniform samplerCube tLocal; uniform float uLocal,uFogK,uPack;
${Hs}
vec3 skyRad(vec3 d,float lod){ vec3 c=textureLod(tSky,skyUV(vec3(d.x,max(d.y,.004),d.z)),max(lod-${ks}.,0.)).rgb; float g=smoothstep(.0,-.06,d.y); return mix(c,vec3(.085,.075,.055),g); }
vec3 shIrr(vec3 n){ return max(vec3(0.), uSH[0]+uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x+uSH[4]*(n.x*n.y)+uSH[5]*(n.y*n.z)+uSH[6]*(3.*n.z*n.z-1.)+uSH[7]*(n.x*n.z)+uSH[8]*(n.x*n.x-n.y*n.y)); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
vec4 giTap(vec3 c,float dir){ c=clamp(c,vec3(.5),giDim-.5); return texture(tGI,vec3(c.x,c.y,c.z+dir*giDim.z)/vec3(giDim.xy,giDim.z*6.)); }
// irradiance / pi. Inside the baked volume: traced light; outside: open sky
vec3 irr(vec3 P,vec3 N,vec3 Ng){
  vec3 q=(P+Ng*.075-giMin)/giCell; vec3 b=min(q,giDim-q); float w=clamp(min(b.x,min(b.z,giDim.y-q.y))/5.,0.,1.);
  vec3 s=shIrr(N); if(w<=0.) return s;
  vec3 n2=N*N; vec4 a=giTap(q,N.x>0.?0.:1.)*n2.x+giTap(q,N.y>0.?2.:3.)*n2.y+giTap(q,N.z>0.?4.:5.)*n2.z;
  return mix(s,a.rgb/max(a.a,.05)*vec3(3.05,3.14,3.24),w); }
const vec2 VOG[16]=vec2[16](vec2(.176,0.),vec2(-.225,.206),vec2(.034,-.394),vec2(.285,.371),vec2(-.522,-.092),vec2(.494,-.314),vec2(-.166,.615),vec2(-.316,-.608),vec2(.685,.25),vec2(-.711,.295),vec2(.342,-.734),vec2(.255,.808),vec2(-.765,-.443),vec2(.897,-.197),vec2(-.548,.779),vec2(-.13,-.976));
float shTap(sampler2D t,vec2 uv,float z){ return step(z,texture(t,uv).r); }
float shadowSun(vec3 P,vec3 N,int q){
  float c=dot(N,uSun); vec3 Po=P+N*(.012+.02*(1.-abs(c)));
  vec4 s=mSh0*vec4(Po,1.); vec3 u=s.xyz; vec2 b=min(u.xy,1.-u.xy);
  float a=ign(gl_FragCoord.xy)*6.2831853; mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a));
  if(min(b.x,b.y)>.004&&u.z<1.){
    float z=u.z-.004/pSh0.z; float occ=0.,n=0.; float sr=q>1?.055:.03; vec2 k=1./pSh0.xy;
    if(q>1){ for(int i=0;i<8;i++){ vec2 o=R*VOG[i*2]*sr*k; float d=texture(tSh0,u.xy+o).r; if(d<z){occ+=d;n+=1.;} } if(n<.5) return 1.; float dist=(z-occ/n)*pSh0.z; sr=clamp(dist*.0075,.004,.055); } else sr=.012;
    float r=0.; int m=q>1?16:(q>0?6:3); for(int i=0;i<m;i++){ vec2 o=R*VOG[q>1?i:i*2+1]*sr*k; r+=shTap(tSh0,u.xy+o,z);} return r/float(m); }
  s=mSh1*vec4(P+N*.05,1.); u=s.xyz; b=min(u.xy,1.-u.xy); if(min(b.x,b.y)<=.002||u.z>=1.) return 1.;
  float z=u.z-.06/pSh1.z,r=0.; for(int i=0;i<4;i++) r+=shTap(tSh1,u.xy+R*VOG[i*3]*.05/pSh1.xy,z); return r*.25; }
float ggx(vec3 N,vec3 V,vec3 L,float r,float f0,out float F){ vec3 H=normalize(V+L); float a=max(r*r,.002),a2=a*a; float nh=max(dot(N,H),0.),nl=max(dot(N,L),0.),nv=max(dot(N,V),.02),vh=max(dot(V,H),0.);
  float d=nh*nh*(a2-1.)+1.; float D=a2/(PI*d*d); float k=a*.5; float G_=1./((nl*(1.-k)+k)*(nv*(1.-k)+k)*4.); F=f0+(1.-f0)*pow(1.-vh,5.); return D*G_*F*nl; }
vec3 envSpec(vec3 P,vec3 R,float r){ vec3 a=skyRad(R,r*9.); if(uLocal>.5){ vec3 l=textureLod(tLocal,vec3(-R.x,R.yz),max(r*7.5-${Ac}.,0.)).rgb; return l; } return a; }
vec2 envBRDF(float r,float nv){ vec4 c=vec4(-1.,-.0275,-.572,.022)*r+vec4(1.,.0425,1.04,-.04); float a=min(c.x*c.x,exp2(-9.28*nv))*c.x+c.y; return vec2(-1.04,1.04)*a+c.zw; }
vec3 fog(vec3 c,vec3 P){ vec3 v=P-cameraPosition; float d=length(v); v/=d; float f=1.-exp(-max(d-12.,0.)*.0015*uFogK); vec3 h=textureLod(tSky,skyUV(normalize(vec3(v.x,.035,v.z))),${6-ks}.).rgb; return mix(c,h,f); }
// lit = colour; amb = share of it that is ambient (used by the screen-space occlusion)
vec4 pack(vec3 c,float amb){ c=max(c,vec3(0.)); return uPack<.5?vec4(c,1.):vec4(c/(1.+max(c.r,max(c.g,c.b))),amb); }
float lum(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }
`,Zu=new Ha;function ke(i,t,e,n){Zu.material=t,i.setRenderTarget(e,n||0),Zu.render(i),i.setRenderTarget(null)}var Ix="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }";function qe(i,t={},e={}){return new Me({vertexShader:Ix,fragmentShader:`varying vec2 vUv;
`+i,uniforms:t,depthTest:!1,depthWrite:!1,...e})}function Ye(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var X=(i,t,e)=>i+(t-i)*e,Re=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Vs=(i,t,e)=>{let n=Re((e-i)/(t-i));return n*n*(3-2*n)},zs=(i,t)=>{let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function ui(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;return s=s*s*(3-2*s),r=r*r*(3-2*r),X(X(zs(e,n),zs(e+1,n),s),X(zs(e,n+1),zs(e+1,n+1),s),r)}function Vn(i,t,e=4){let n=0,s=.5,r=0;for(let o=0;o<e;o++)n+=s*ui(i,t),r+=s,s*=.5,i=i*2.03+17.1,t=t*2.03+9.7;return n/r}var Mn=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.m=[],this.i=[]}get count(){return this.p.length/3}v(t,e,n,s,r){return this.p.push(t[0],t[1],t[2]),this.n.push(e[0],e[1],e[2]),this.c.push(n[0],n[1],n[2]),this.u.push(s[0],s[1]),this.m.push(r[0],r[1],r[2]||0,r[3]||0),this.count-1}tri(t,e,n){this.i.push(t,e,n)}quad(t,e,n,s){this.i.push(t,e,n,t,n,s)}grid(t,e,n,s){let r=this.count;for(let o=0;o<=e;o++)for(let l=0;l<=t;l++){let a=n(l/t,o/e,l,o);this.v(a.p,a.n,a.c,a.u||[l/t,o/e],a.m)}for(let o=0;o<e;o++)for(let l=0;l<t;l++){let a=r+o*(t+1)+l,c=a+1,d=c+t+1,m=a+t+1;s?this.quad(a,m,d,c):this.quad(a,c,d,m)}}tube(t,e,n,s,r,o){let l=this.count,a=t.map(x=>new k(...x)),c=new k,d=new k,m=new k,u=0,p=o==="closed";for(let x=0;x<a.length;x++){let _=p?a[(x-1+a.length-(x===0?1:0))%a.length]:a[Math.max(x-1,0)],g=p?a[(x+1+(x===a.length-1?1:0))%a.length]:a[Math.min(x+1,a.length-1)];d.subVectors(g,_).normalize(),x===0?(c.set(Math.abs(d.y)<.9?0:1,Math.abs(d.y)<.9?1:0,0),c.addScaledVector(d,-c.dot(d)).normalize()):(c.addScaledVector(d,-c.dot(d)).normalize(),u+=a[x].distanceTo(a[x-1])),m.crossVectors(d,c);let f=typeof e=="function"?e(x/(a.length-1)):e,y=typeof s=="function"?s(x/(a.length-1)):s;for(let T=0;T<=n;T++){let E=T/n*Math.PI*2,R=Math.cos(E),M=Math.sin(E),h=[c.x*R+m.x*M,c.y*R+m.y*M,c.z*R+m.z*M];this.v([a[x].x+h[0]*f,a[x].y+h[1]*f,a[x].z+h[2]*f],h,y,[T/n,u],r)}}for(let x=0;x<a.length-1;x++)for(let _=0;_<n;_++){let g=l+x*(n+1)+_;this.quad(g,g+1,g+n+2,g+n+1)}if(o===!0)for(let x of[0,a.length-1]){let _=l+x*(n+1),g=this.v([a[x].x,a[x].y,a[x].z],[d.x*(x?1:-1),d.y*(x?1:-1),d.z*(x?1:-1)],typeof s=="function"?s(x?1:0):s,[0,0],r);for(let f=0;f<n;f++)x?this.tri(g,_+f,_+f+1):this.tri(g,_+f+1,_+f)}}ribbon(t,e,n,s,r,o=0){let l=this.count,a=t.length,c=t.map(_=>new k(..._)),d=new k,m=new k,u=new k,p=o!==0,x=p?3:2;for(let _=0;_<a;_++){d.subVectors(c[Math.min(_+1,a-1)],c[Math.max(_-1,0)]).normalize(),m.set(...n).addScaledVector(d,-d.dot(m)).normalize(),u.crossVectors(m,d).normalize();let g=_/(a-1),f=e(g),y=typeof s=="function"?s(g):s;for(let T=0;T<x;T++){let E=p?T-1:T*2-1,R=p?Math.abs(E)*f*o:0,M=[u.x-m.x*E*o*.7,u.y-m.y*E*o*.7,u.z-m.z*E*o*.7],h=Math.hypot(...M);this.v([c[_].x+m.x*f*E+u.x*R,c[_].y+m.y*f*E+u.y*R,c[_].z+m.z*f*E+u.z*R],M.map(v=>v/h),y,[E*.5+.5,g],r)}}for(let _=0;_<a-1;_++)for(let g=0;g<x-1;g++){let f=l+_*x+g;this.quad(f,f+1,f+x+1,f+x)}}build(){let t=new ze;return t.setAttribute("position",new he(this.p,3)),t.setAttribute("normal",new he(this.n,3)),t.setAttribute("aCol",new he(this.c,3)),t.setAttribute("uv",new he(this.u,2)),t.setAttribute("aMat",new he(this.m,4)),t.setIndex(this.i),t}};function Lx(i=64){let t=new Float32Array(i*i*i*4),e=Ye(77),n=l=>{let a=new Float32Array(l*l*l);for(let c=0;c<a.length;c++)a[c]=e();return a},s=(l,a,c)=>{let d=n(a),m=a/i,u=g=>g*g*g*(g*(g*6-15)+10),p=[],x=[];for(let g=0;g<i;g++){let f=g*m,y=Math.floor(f);p.push([y%a,(y+1)%a]),x.push(u(f-y))}let _=l;for(let g=0;g<i;g++)for(let f=0;f<i;f++)for(let y=0;y<i;y++,_+=4){let[T,E]=p[y],[R,M]=p[f],[h,v]=p[g],S=x[y],b=x[f],P=x[g],N=(U,z,D)=>d[(D*a+z)*a+U],w=(N(T,R,h)*(1-S)+N(E,R,h)*S)*(1-b)+(N(T,M,h)*(1-S)+N(E,M,h)*S)*b,I=(N(T,R,v)*(1-S)+N(E,R,v)*S)*(1-b)+(N(T,M,v)*(1-S)+N(E,M,v)*S)*b;t[_]+=c*(w*(1-P)+I*P)}};s(0,4,.5),s(0,8,.28),s(0,16,.15),s(0,32,.07),s(2,5,.5),s(2,10,.28),s(2,20,.15),s(2,32,.07);let r=(l,a,c)=>{let d=[];for(let p=0;p<a*a*a;p++)d.push([e(),e(),e()]);let m=l,u=a/i;for(let p=0;p<i;p++)for(let x=0;x<i;x++)for(let _=0;_<i;_++,m+=4){let g=_*u,f=x*u,y=p*u,T=g|0,E=f|0,R=y|0,M=9;for(let h=-1;h<2;h++)for(let v=-1;v<2;v++)for(let S=-1;S<2;S++){let b=d[((R+h+a)%a*a+(E+v+a)%a)*a+(T+S+a)%a],P=T+S+b[0]-g,N=E+v+b[1]-f,w=R+h+b[2]-y,I=P*P+N*N+w*w;I<M&&(M=I)}t[m]+=c*(1-Math.min(1,Math.sqrt(M)))}};r(1,5,.6),r(1,10,.4),r(3,9,.6),r(3,18,.4);let o=new xi(Uint16Array.from(t,Ji.toHalfFloat),i,i,i);return o.format=fn,o.type=we,o.minFilter=o.magFilter=Se,o.wrapS=o.wrapT=o.wrapR=Tn,o.needsUpdate=!0,o}var Dx=`
precision highp sampler3D; uniform sampler3D tN; uniform vec3 uSun; ${Hs}
const float RE=6371.,HB=1.25,HT=2.35;
vec3 clear(vec3 d){ float h=max(d.y,0.); float sa=max(dot(normalize(d.xz),normalize(uSun.xz)),-1.)*.5+.5; float g=max(dot(d,uSun),0.);
  vec3 far=mix(vec3(.40,.38,.46),vec3(1.25,.66,.27),pow(sa,3.2)); far=mix(far,vec3(.66,.45,.38),pow(1.-sa,2.)*.8);
  vec3 mid=mix(vec3(.25,.34,.50),vec3(.66,.52,.42),pow(sa,4.)); vec3 zen=vec3(.10,.17,.33);
  vec3 c=mix(far,mid,smoothstep(.0,.17,h)); c=mix(c,zen,smoothstep(.12,.75,h));
  c+=vec3(1.5,.74,.27)*pow(g,14.)*.55+vec3(2.6,1.5,.62)*pow(g,120.)*1.0; return c; }
float dens(vec3 p,float h,bool hi){ // p in km, h = share of the layer height
  vec2 q=p.xz; float along=dot(q,normalize(uSun.xz));
  float w=texture(tN,vec3(q*.021+vec2(.31,.12),.37)).r*.62+texture(tN,vec3(q*.057,.71)).b*.38;
  float cov=.60-smoothstep(3.2,9.,along)*.17-smoothstep(9.,26.,along)*.06+smoothstep(0.,-20.,along)*.03; cov+=(w-.5)*1.45; { float sd=length(vec2(along-9.2,dot(q,vec2(-uSun.z,uSun.x))/length(uSun.xz)+.4)/vec2(3.4,1.5)); cov-=.30*exp(-sd*sd); }
  float prof=smoothstep(0.,.16,h)*smoothstep(1.,.35,h); vec3 r=p*vec3(.21,.34,.21); float n=texture(tN,r).r*.46+texture(tN,r*2.1+.3).g*.54;
  float d=cov*prof*1.18-(1.-n)*.62; if(d<=0.) return 0.; if(hi){ d-=(1.-texture(tN,p*vec3(1.05,1.3,1.05)).a)*.20*(1.25-h)+(1.-texture(tN,p*2.7).a)*.105+(1.-texture(tN,p*6.1).g)*.045; } return max(d,0.)*13.; }
float hOf(vec3 p){ return (length(p+vec3(0.,RE,0.))-RE-HB)/(HT-HB); }
void main(){ vec3 d=skyDir(vUv); vec3 bg=clear(d); float g=dot(d,uSun);
  // thin high veil
  { float t=6.2/max(d.y+.03,.03); vec2 q=d.xz*t; float n=texture(tN,vec3(q*vec2(.018,.035),.2)).r*.6+texture(tN,vec3(q*vec2(.06,.11),.6)).b*.4; float v=smoothstep(.45,.8,n)*.55*exp(-t*.012); vec3 vc=mix(vec3(.46,.44,.52),vec3(1.35,.80,.46),pow(max(g*.5+.5,0.),5.)); bg=mix(bg,vc,v); }
  float b=RE*max(d.y,.0005); float t0=-b+sqrt(b*b+2.*RE*HB+HB*HB),t1=-b+sqrt(b*b+2.*RE*HT+HT*HT); t1=min(t1,t0+14.);
  float T=1.; vec3 L=vec3(0.); float dt=(t1-t0)/${Gt.skySteps}.; float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584)))); float dist=0.,wd=0.;
  float ph=mix((1.-.55*.55)/pow(1.+.55*.55-2.*.55*g,1.5),(1.-.0625)/pow(1.0625+.5*g,1.5),.45);
  vec3 sc=vec3(2.05,1.02,.46)*ph*1.05; 
  for(int i=0;i<${Gt.skySteps};i++){ float t=t0+(float(i)+.2+j*.6)*dt; vec3 p=d*t; float h=hOf(p); float s=dens(p,h,true); if(s>.001){
      float o=0.,st=.10; vec3 l=p; for(int k=0;k<6;k++){ l+=uSun*st; o+=dens(l,hOf(l),k<2)*st; st*=1.75; }
      float ta=exp(-o*1.55)*.82+exp(-o*.30)*.18; float pw=1.-exp(-s*1.3)*.55;
      vec3 amb=mix(vec3(.088,.094,.138),vec3(.25,.31,.47),pow(clamp(h,0.,1.),1.4)); 
      vec3 c=sc*ta*pw+amb; float a=exp(-s*dt*2.1); L+=T*(1.-a)*c; wd+=T*(1.-a); dist+=T*(1.-a)*t; T*=a; if(T<.01) break; } }
  dist=wd>0.?dist/wd:0.; float hz=1.-exp(-max(dist-4.,0.)*.024); vec3 fogc=clear(normalize(vec3(d.x,max(d.y*.5,.015),d.z)));
  vec3 c=L+bg*T; c=mix(c,L+(1.-T)*0.+bg*T,0.); vec3 cl=wd>0.?L/wd:vec3(0.); cl=mix(cl,fogc,hz); c=cl*(1.-T)+bg*T;
  // the disc, softened by thin cloud
  c+=vec3(1.7,.86,.30)*(pow(max(g,0.),260.)*1.6+pow(max(g,0.),36.)*.42)*(.35+.65*T);
  float lo=exp(-max(d.y,0.)*55.); c=mix(c,clear(normalize(vec3(d.x,.012,d.z))),lo*.65);
  gl_FragColor=vec4(c,T); }`;async function $u(i,t){let e=Gt.sky,n=e/4,s=()=>new ue(e,n,{type:we,depthBuffer:!1,minFilter:Je,magFilter:Se,generateMipmaps:!1,wrapS:Tn}),r=s(),o=s();o.texture.minFilter=Se;let l=qe(Dx,{tN:{value:Lx()},uSun:re.uSun});o.scissorTest=!0;let a=16;for(let h=0;h<a;h++)o.scissor.set(Math.floor(e*h/a),0,Math.ceil(e/a),n),i.autoClear=!1,ke(i,l,o),i.autoClear=!0,await t();r.texture.generateMipmaps=!0,ke(i,qe(`uniform sampler2D t; void main(){ vec2 e=vec2(${1/e},${1/n}); vec4 s=vec4(0.); float w=0.; for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){ float k=exp(-float(i*i+j*j)*.42); s+=min(texture(t,vUv+vec2(i,j)*e),vec4(2000.))*k; w+=k; } gl_FragColor=s/w; }`,{t:{value:o.texture}}),r),o.dispose(),l.uniforms.tN.value.dispose(),l.dispose(),re.tSky.value=r.texture;let c=96,d=32,m=new ue(c,d,{type:Fe,depthBuffer:!1});ke(i,qe(`uniform sampler2D tSky; void main(){ gl_FragColor=min(textureLod(tSky,vUv,${6-ks}.),vec4(6.)); }`,{tSky:re.tSky}),m);let u=new Float32Array(c*d*4);i.readRenderTargetPixels(m,0,0,c,d,u),m.dispose();let p=Array.from({length:9},()=>[0,0,0]),x=(h,v,S)=>[.282095,.488603*v,.488603*S,.488603*h,1.092548*h*v,1.092548*v*S,.315392*(3*S*S-1),1.092548*h*S,.546274*(h*h-v*v)],_=(h,v,S,b,P,N,w)=>{let I=x(h,v,S);for(let U=0;U<9;U++)p[U][0]+=b*I[U]*w,p[U][1]+=P*I[U]*w,p[U][2]+=N*I[U]*w},g=[0,0,0];for(let h=0;h<d;h++){let v=h/d,S=(h+1)/d,b=v*v*Math.PI/2,P=S*S*Math.PI/2,N=(b+P)/2,w=(Math.sin(P)-Math.sin(b))*2*Math.PI/c;for(let I=0;I<c;I++){let U=(I+.5)/c*2*Math.PI-2.74,z=(h*c+I)*4,D=Math.sin(U)*Math.cos(N),W=Math.sin(N),V=-Math.cos(U)*Math.cos(N);_(D,W,V,u[z],u[z+1],u[z+2],w);for(let K=0;K<3;K++)g[K]+=u[z+K]*w*W/Math.PI}}let f=[.13,.115,.075],y=[re.uSunCol.value.r,re.uSunCol.value.g,re.uSunCol.value.b],T=g.map((h,v)=>f[v]*(h+y[v]*.156*.6)),E=24;for(let h=0;h<E;h++)for(let v=0;v<48;v++){let S=-(h+.5)/E,b=Math.sqrt(1-S*S),P=(v+.5)/48*2*Math.PI;_(b*Math.sin(P),S,b*Math.cos(P),T[0],T[1],T[2],2*Math.PI/48/E)}let R=[1,2/3,2/3,2/3,.25,.25,.25,.25,.25],M=[.282095,.488603,.488603,.488603,1.092548,1.092548,.315392,1.092548,.546274];for(let h=0;h<9;h++)re.uSH.value[h].set(...p[h].map((v,S)=>v*R[h]*M[h]*[1.42,1.58,1.75][S]));return{avg:g,rt:r}}var Ju=()=>{let i=new ye(new vr(900,48,24),new Me({side:je,depthWrite:!1,uniforms:{tSky:re.tSky,uPack:re.uPack,uSun:re.uSun},vertexShader:"varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position.z=gl_Position.w*.999999; }",fragmentShader:`uniform sampler2D tSky; uniform float uPack; uniform vec3 uSun; varying vec3 vD; ${Hs} void main(){ vec3 d=normalize(vD); vec4 q=textureLod(tSky,skyUV(vec3(d.x,max(d.y,.003),d.z)),0.); vec3 c=q.rgb; if(uPack>.5) c+=vec3(1500.,900.,380.)*smoothstep(.999962,.999980,dot(d,uSun))*pow(clamp(q.a,0.,1.),.7); gl_FragColor=uPack<.5?vec4(c,1.):vec4(c/(1.+max(c.r,max(c.g,c.b))),0.); }`}));return i.frustumCulled=!1,i.renderOrder=100,i};var Ku=`vec3 un(vec3 c){ return c/max(1.-max(c.r,max(c.g,c.b)),.004); }
`,Iy=Qt.tonemapping_pars_fragment.slice(Qt.tonemapping_pars_fragment.indexOf("const mat3 LINEAR_REC2020"),Qt.tonemapping_pars_fragment.indexOf("vec3 NeutralToneMapping")),Nr=class{constructor(t,e,n,s,r=4){this.r=t;let o=Math.round(e*s),l=Math.round(n*s),a={type:we,depthBuffer:!1,minFilter:Se,magFilter:Se};this.main=new ue(o,l,{...a,depthBuffer:!0,samples:r}),this.main.depthTexture=new _n(o,l,hi),this.main.depthTexture.format=Pn,this.main.stencilBuffer=!0;let c=e>>1,d=n>>1;this.ao=new ue(c,d,{...a}),this.ao2=new ue(c,d,{...a}),this.mips=[];for(let u=0,p=e>>1,x=n>>1;u<7;u++,p=Math.max(p>>1,2),x=Math.max(x>>1,2))this.mips.push([new ue(p,x,a),new ue(p,x,a)]);let m=u=>({value:u});this.mAO=qe(`uniform sampler2D tD; uniform mat4 iP; uniform mat4 mP; uniform vec2 px;
      float dz(vec2 u){ return texture(tD,u).r; }
      vec3 vp(vec2 u){ float d=dz(u); vec4 q=iP*vec4(vec3(u,d)*2.-1.,1.); return q.xyz/q.w; }
      void main(){ vec3 P=vp(vUv); if(-P.z>70.){ gl_FragColor=vec4(1.,-P.z,0.,1.); return; }
        vec3 a=vp(vUv+vec2(px.x,0.))-P,b=P-vp(vUv-vec2(px.x,0.)),c=vp(vUv+vec2(0.,px.y))-P,d=P-vp(vUv-vec2(0.,px.y)); vec3 dx=abs(a.z)<abs(b.z)?a:b, dy=abs(c.z)<abs(d.z)?c:d; vec3 N=normalize(cross(dx,dy));
        float R=.42,s=0.,ph=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283; float rp=min(R*mP[1][1]/-P.z*.5,.22);
        for(int i=0;i<12;i++){ float t=(float(i)+.5)/12.; float an=ph+float(i)*2.4; vec2 o=vec2(cos(an),sin(an))*rp*t*t*vec2(mP[0][0]/mP[1][1],1.); o+=sign(o)*px*.7; vec3 v=vp(vUv+o)-P; float l=length(v); float k=max(dot(v,N)/max(l,1e-4)-.09-.004*-P.z/max(l,.02)*.1,0.); s+=k*smoothstep(R*1.6,R*.2,l); }
        gl_FragColor=vec4(clamp(1.-s/12.*2.3,0.,1.),-P.z,0.,1.); }`,{tD:m(this.main.depthTexture),iP:m(new ee),mP:m(new ee),px:m(new Bt(1/c,1/d))}),this.mBl=qe("uniform sampler2D t; uniform vec2 d; void main(){ vec2 c=texture(t,vUv).rg; float s=0.,w=0.; for(int i=-3;i<=3;i++){ vec2 q=texture(t,vUv+d*float(i)).rg; float k=exp(-float(i*i)*.16)*max(0.,1.-abs(q.g-c.g)/(c.g*.03+.02)); s+=q.r*k; w+=k; } gl_FragColor=vec4(s/max(w,1e-4),c.g,0.,1.); }",{t:m(null),d:m(new Bt)}),this.mD0=qe(`uniform sampler2D t; uniform vec2 px; ${Ku} void main(){ vec3 s=vec3(0.); for(int j=-1;j<=1;j+=2)for(int i=-1;i<=1;i+=2) s+=texture(t,vUv+vec2(i,j)*px).rgb; gl_FragColor=vec4(min(un(s*.25),vec3(40.)),1.); }`,{t:m(this.main.texture),px:m(new Bt(.6/e,.6/n))}),this.mDn=qe("uniform sampler2D t; uniform vec2 px; void main(){ vec3 s=texture(t,vUv).rgb*4.; for(int j=-1;j<=1;j+=2)for(int i=-1;i<=1;i+=2) s+=texture(t,vUv+vec2(i,j)*px).rgb; gl_FragColor=vec4(s/8.,1.); }",{t:m(null),px:m(new Bt)}),this.mUp=qe("uniform sampler2D t,b; uniform vec2 px; uniform float k; void main(){ vec3 s=vec3(0.); for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++) s+=texture(t,vUv+vec2(i,j)*px).rgb*float((2-abs(i))*(2-abs(j))); gl_FragColor=vec4(texture(b,vUv).rgb+s/16.*k,1.); }",{t:m(null),b:m(null),px:m(new Bt),k:m(1)}),this.mOut=qe(`uniform sampler2D t,tB,tA; uniform vec2 px,opx; uniform float toneMappingExposure,uRaw; ${Ku}
      vec4 tap(vec2 u){ return texture(t,u); }
      vec3 scene(vec2 u){ vec4 c=(tap(u+px*vec2(.25,.12))+tap(u+px*vec2(-.12,.25))+tap(u+px*vec2(-.25,-.12))+tap(u+px*vec2(.12,-.25)))*.25; vec3 h=un(c.rgb); float ao=texture(tA,u).r; return h*(1.-clamp(c.a,0.,1.)*(1.-ao)*.9); }
      vec3 gt(vec3 x){ const float m=.22,l=.40,cc=1.30,P=1.; float l0=((P-m)*l)/1.; float S0=m+l0,S1=m+l0,C2=P/(P-S1),CP=-C2/P; vec3 w0=1.-smoothstep(vec3(0.),vec3(m),x),w2=step(vec3(m+l0),x),w1=1.-w0-w2; vec3 T=m*pow(x/m,vec3(cc)),S=P-(P-S1)*exp(CP*(x-S0)),L=m+(x-m); return T*w0+L*w1+S*w2; }
      vec3 grade(vec3 c){ float l=dot(c,vec3(.2126,.7152,.0722)); float d=smoothstep(.75,6.,l); c=mix(c,vec3(l)*vec3(1.05,1.,.90),d*.62); c=gt(max(c,vec3(0.))); c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c)); float q=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(q),c,1.06); return clamp(c,0.,1.); }
      float hs(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      void main(){ vec2 r=vUv-.5; vec3 h=scene(vUv); vec3 b=texture(tB,vUv).rgb; h=mix(h,b/5.4,.048); h=max(h-.0065,vec3(0.)); float vg=1.-dot(r,r)*.42; h*=vg*toneMappingExposure;
        vec3 c=grade(h);
        vec3 e=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i<2?float(i*2-1):0.,i<2?0.:float(i*2-5))*opx; vec3 q=scene(vUv+o)*vg*toneMappingExposure; e+=q; } e=grade(e*.25); c+=(c-e)*.28;
        float g=hs(gl_FragCoord.xy)+hs(gl_FragCoord.xy+71.3)-1.; g=mix(g,hs(floor(gl_FragCoord.xy*.5))+hs(floor(gl_FragCoord.xy*.5)+9.1)-1.,.35); float l=dot(c,vec3(.33)); c+=g*.020*(1.-l*.6);
        gl_FragColor=vec4(uRaw>.5?texture(t,vUv).rgb:c,1.); }`,{t:m(this.main.texture),tB:m(this.mips[0][1].texture),tA:m(this.ao.texture),px:m(new Bt(1/o,1/l)),opx:m(new Bt(1/e,1/n)),toneMappingExposure:m(1.12),uRaw:m(0)})}run(t){let e=this.r;this.mAO.uniforms.iP.value.copy(t.projectionMatrixInverse),this.mAO.uniforms.mP.value.copy(t.projectionMatrix),ke(e,this.mAO,this.ao);let n=this.ao,s=this.ao2;for(let[r,o,l,a]of[[n,s,1.3/n.width,0],[s,n,0,1.3/n.height]])this.mBl.uniforms.t.value=r.texture,this.mBl.uniforms.d.value.set(l,a),ke(e,this.mBl,o);ke(e,this.mD0,this.mips[0][0]);for(let r=1;r<7;r++){let o=this.mips[r-1][0];this.mDn.uniforms.t.value=o.texture,this.mDn.uniforms.px.value.set(1/o.width,1/o.height),ke(e,this.mDn,this.mips[r][0])}for(let r=5;r>=0;r--){let o=r===5?this.mips[6][0]:this.mips[r+1][1];this.mUp.uniforms.t.value=o.texture,this.mUp.uniforms.b.value=this.mips[r][0].texture,this.mUp.uniforms.px.value.set(1/o.width,1/o.height),this.mUp.uniforms.k.value=.9,ke(e,this.mUp,this.mips[r][1])}ke(e,this.mOut,null)}dispose(){this.main.depthTexture.dispose();for(let t of[this.main,this.ao,this.ao2,...this.mips.flat()])t.dispose();for(let t of[this.mAO,this.mBl,this.mD0,this.mDn,this.mUp,this.mOut])t.dispose()}};var ft=(i,t,e)=>new k(i,t,e),Ga=(i,t,e)=>zs(i+e*57,t+e*131);function Ur(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),o=i-n,l=t-s,a=e-r;o*=o*(3-2*o),l*=l*(3-2*l),a*=a*(3-2*a);let c=d=>X(X(Ga(n,s,d),Ga(n+1,s,d),o),X(Ga(n,s+1,d),Ga(n+1,s+1,d),o),l);return X(c(r),c(r+1),a)}var Qe=[[-2.85,2.5],[-2.175,2.95],[-1.5,2.5],[-.825,2.95],[-.15,2.5],[.525,2.95],[1.2,2.5],[1.875,2.95],[2.55,2.5],[3,2.8]],Li=i=>{for(let t=0;t<9;t++)if(i<=Qe[t+1][0]||t===8)return X(Qe[t][1],Qe[t+1][1],(i-Qe[t][0])/(Qe[t+1][0]-Qe[t][0]))},Ws={t:.1442,z0:-2.5,z1:.6},Sn={x0:-2.5,x1:-2.32,z0:-2.28,z1:0},Xs={z0:-2.28,z1:-2.12},Ie={x0:2.3,x1:2.51,zb:-2.28,a:.04,b:-1.12,H:2.62},ju=i=>X(Ie.a,Ie.b,i/Ie.H),Pe=.032,Xa=(i,t)=>{let e=[0,Pe/3,Pe*.66,Pe],n=Math.max(1,Math.round((i-2*Pe)/t));for(let s=1;s<n;s++)e.push(Pe+(i-2*Pe)*s/n);return e.push(i-Pe,i-Pe*.66,i-Pe/3,i),e.map(s=>s/i)},Cc=(i,t,e)=>{let n=Ur(i.x*7+3,i.y*7,i.z*7),s=Ur(i.x*23,i.y*23+9,i.z*23),r=Ur(i.x*60,i.y*60,i.z*60+5);return t+e*Math.max(0,n-.55)*4.2*(.4+s)+(s-.5)*.5+(r-.5)*.35};function Wa(i,t,e,n,s){let r=ft(0,0,0);for(let m of e){let u=m.d-m.n.dot(i);u<Pe&&r.addScaledVector(m.n,Pe-Math.max(u,0))}let o=r.length();if(o<=Pe*1.001)return{p:i,n:t,e:0};let l=Math.max(.1,Cc(i,n,s)),a=r.clone().multiplyScalar(Pe/o-1),c=Re((o-Pe)/(Pe*.4142)),d=t.clone().lerp(r.clone().divideScalar(o),Math.min(1,.35+l*.6)*c).normalize();return{p:i.clone().addScaledVector(a,l),n:d,e:c}}var ns=class{constructor(t){this.S=t,this.panels=[]}add(t){this.panels.push(t)}build(){let t=this.S,e=5;for(let f of this.panels)f.pw=Math.ceil(f.w*f.dens)+2*e,f.ph=Math.ceil(f.h*f.dens)+2*e,f.rot=f.ph>f.pw&&f.ph>700,f.rot&&([f.pw,f.ph]=[f.ph,f.pw]);let n=[...this.panels].sort((f,y)=>y.ph-f.ph),s=0,r=0,o=0,l=[];for(let f of n){let y=l.find(T=>T.x+f.pw<=t&&f.ph<=T.h&&f.ph>T.h*.55)||l.find(T=>T.x+f.pw<=t&&f.ph<=T.h);y||(y={x:0,y:r,h:f.ph},r+=f.ph,l.push(y)),f.ax=y.x,f.ay=y.y,y.x+=f.pw}let a=Math.max(...n.map(f=>f.pw));if(r>t||a>t){let f=Math.min(1,(t-2*e-1)/(a-2*e),r>t?Math.sqrt(t/r)*.985:1);for(let y of this.panels)y.dens*=f;return this.build()}let c=Math.min(t,Math.ceil(r/64)*64),d=[],m=[],u=[],p=[],x=[],_=[];for(let f of this.panels){let y=d.length/3,T=f.us.length,E=f.vs.length;for(let R=0;R<E;R++)for(let M=0;M<T;M++){let h=f.us[M],v=f.vs[R],S=f.f(h,v,M,R),[b,P]=S.uv||[h,v];d.push(S.p.x,S.p.y,S.p.z),m.push(S.n.x,S.n.y,S.n.z);let N=f.rot?P:b,w=f.rot?b:P;u.push((f.ax+e+N*(f.pw-2*e))/t,(f.ay+e+w*(f.ph-2*e))/c),p.push(f.part,S.e||0)}for(let R=0;R<E-1;R++)for(let M=0;M<T-1;M++){let h=y+R*T+M,v=h+T,S=ft(...d.slice(h*3,h*3+3)),b=ft(...d.slice(h*3+3,h*3+6)),P=ft(...d.slice(v*3,v*3+3)),N=ft(...d.slice(v*3+3,v*3+6)),w=b.clone().sub(S).add(N).sub(P).cross(P.clone().sub(S).add(N).sub(b));w.x*m[h*3]+w.y*m[h*3+1]+w.z*m[h*3+2]<0?x.push(h,v,h+1,h+1,v,v+1):x.push(h,h+1,v,h+1,v+1,v)}}let g=new ze;return g.setAttribute("position",new he(d,3)),g.setAttribute("normal",new he(m,3)),g.setAttribute("uv",new he(u,2)),g.setAttribute("aPart",new he(p,2)),g.setIndex(x),g.userData.sheet=[t,c],g}};function Ii(i,t,e,n,s,r,o,l,a=.07,c=.35,d=1.6,m){let u=n.length(),p=s.length();i.add({part:t,w:u,h:p,dens:l,us:Xa(u,a),vs:Xa(p,a),f:(x,_)=>{let g=e.clone().addScaledVector(n,x).addScaledVector(s,_);return m&&(g=m(g,x,_)),Wa(g,r,o,c,d)}})}var Ue=(i,t)=>({n:i,d:i.dot(t)});function Gs(i,t,e,n,s,r,o,l,a="",c=0){let d=n.clone().sub(e),m=ft(1,0,0),u=ft(0,1,0),p=ft(0,0,1),x=[Ue(m,n),Ue(m.clone().negate(),e),Ue(u,n),Ue(u.clone().negate(),e),Ue(p,n),Ue(p.clone().negate(),e)],_=(g,f,y,T,E)=>{a.includes(g)||Ii(i,t,f,y,T,E,x,s,r,o,l)};_("r",ft(n.x,e.y,n.z),ft(0,0,-d.z),ft(0,d.y,0),m),_("l",ft(e.x,e.y,e.z),ft(0,0,d.z),ft(0,d.y,0),m.clone().negate()),_("f",ft(e.x,e.y,n.z),ft(d.x,0,0),ft(0,d.y,0),p),_("b",ft(n.x,e.y,e.z),ft(-d.x,0,0),ft(0,d.y,0),p.clone().negate()),_("t",ft(e.x,n.y,n.z),ft(d.x,0,0),ft(0,0,-d.z),u),_("d",ft(e.x,e.y,e.z),ft(d.x,0,0),ft(0,0,d.z),u.clone().negate())}function Qu(){let i=new ns(Gt.sheet),t=new ns(Gt.sheet),e=-.16;{let{x0:n,x1:s,z0:r,z1:o}=Sn,l=-1.1,a=1.45,c=.45,d=[Ue(ft(-1,0,0),ft(n,0,0)),Ue(ft(1,0,0),ft(s,0,0)),Ue(ft(0,0,1),ft(0,0,o)),Ue(ft(0,0,-1),ft(0,0,r))];for(let u of[0,1]){let p=u?s:n,x=Li(p)+.03,_=ft(u?1:-1,0,0),g=112,f=[];for(let R=0;R<=g;R++)f.push(R/g*2*Math.PI);let y=[[r,e],[o,e],[o,x],[r,x]].map(R=>(Math.atan2(R[1]-a,R[0]-l)+2*Math.PI)%(2*Math.PI));for(let R of y){let M=0;for(let h=1;h<g;h++)Math.abs(f[h]-R)<Math.abs(f[M]-R)&&(M=h);f[M]=R}let T=R=>{let M=Math.cos(R),h=Math.sin(R);return Math.min(M>1e-6?(o-l)/M:M<-1e-6?(r-l)/M:9,h>1e-6?(x-a)/h:h<-1e-6?(e-a)/h:9)},E=[0,.012,.03,.06,.12,.2,.3,.4,.5,.6,.7,.8,.88,.93,.96,.98,1];i.add({part:0,w:o-r,h:x-e,dens:u?560:640,us:f.map(R=>R/(2*Math.PI)),vs:E,f:(R,M,h,v)=>{let S=f[h],b=X(c,T(S),M),P=ft(p,a+Math.sin(S)*b,l+Math.cos(S)*b),N=[(P.z-r)/(o-r),(P.y-e)/(x-e)],w=Wa(P,_,d,.35,1.7),I=b-c;if(I<Pe){let U=1-I/Pe,z=Re(Cc(P,.35,.5),.2,.8);w.p.x-=_.x*Pe*.42*U*U*z;let D=ft(0,-Math.sin(S),-Math.cos(S));w.p.addScaledVector(D,-Pe*.3*U*z*(I<1e-5?1:.6)),w.n=_.clone().addScaledVector(D,U).normalize(),w.e=Math.max(w.e,U)}return w.uv=N,w}})}let m=112;i.add({part:0,w:2*Math.PI*c,h:s-n,dens:420,us:Array.from({length:m+1},(u,p)=>p/m),vs:[0,.06,.14,.3,.5,.7,.86,.94,1],f:(u,p)=>{let x=u*2*Math.PI,_=X(n,s,p),g=Math.min(p,1-p)*(s-n),f=p<.5?-1:1,y=ft(_,a+Math.sin(x)*c,l+Math.cos(x)*c),T=ft(0,-Math.sin(x),-Math.cos(x)),E=T.clone(),R=0;if(g<Pe){R=1-g/Pe;let M=ft(f<0?n:s,y.y,y.z),h=Re(Cc(M,.35,.5),.2,.8);y.addScaledVector(T,-Pe*.3*R*R*h),g<1e-5?y.x-=f*Pe*.42*h:y.x-=f*Pe*.25*R*h,E.addScaledVector(ft(f,0,0),R).normalize()}return{p:y,n:E,e:R}}}),Ii(i,0,ft(n,e,o),ft(s-n,0,0),ft(0,2.99,0),ft(0,0,1),d,460,.07,.35,1.7,(u,p,x)=>(u.y=X(e,Li(u.x)+.03,x),u)),Ii(i,0,ft(s,e,r),ft(n-s,0,0),ft(0,2.99,0),ft(0,0,-1),d,300,.07,.35,1.7,(u,p,x)=>(u.y=X(e,Li(u.x)+.03,x),u))}{let{z0:n}=Xs,s=[Ue(ft(0,0,-1),ft(0,0,n)),Ue(ft(1,0,0),ft(Ie.x1,0,0)),Ue(ft(-1,0,0),ft(Sn.x0,0,0))];Ii(t,1,ft(Ie.x1,e,n),ft(Sn.x0-Ie.x1,0,0),ft(0,3,0),ft(0,0,-1),s,380,.07,.35,1.7,(r,o,l)=>(r.y=X(e,Li(r.x)+.03,l),r))}{let{x0:n,x1:s,zb:r}=Ie,o=Math.hypot(Ie.H,Ie.a-Ie.b),l=ft(0,(Ie.a-Ie.b)/o,Ie.H/o),a=[Ue(ft(-1,0,0),ft(n,0,0)),Ue(ft(1,0,0),ft(s,0,0)),Ue(l,ft(0,0,Ie.a))];for(let c of[0,1]){let d=c?s:n;Ii(i,2,ft(d,e,r),ft(0,0,2.4),ft(0,2.8,0),ft(c?1:-1,0,0),a,c?480:560,.06,.35,1.8,(m,u,p)=>{let x=X(e,Li(d)+.03,p);return ft(d,x,X(r,ju(x),u))})}Ii(i,2,ft(n,e,0),ft(s-n,0,0),ft(0,3.05,0),l,a,600,.06,.35,1.8,(c,d,m)=>{let u=X(e,Li(c.x)+.03,m);return ft(c.x,u,ju(u))})}{let{t:n,z0:s,z1:r}=Ws,o=r-s;for(let l=0;l<9;l++){let a=ft(Qe[l][0],Qe[l][1],0),c=ft(Qe[l+1][0],Qe[l+1][1],0),d=c.clone().sub(a),m=d.length(),u=ft(-d.y/m,d.x/m,0),p=u.clone().negate(),x=[Ue(u,a.clone().add(ft(0,n,0))),Ue(p,a),Ue(ft(0,0,1),ft(0,0,r)),Ue(ft(0,0,-1),ft(0,0,s))];l===0&&x.push(Ue(ft(-1,0,0),a)),l===8&&x.push(Ue(ft(1,0,0),c)),Ii(t,3,a.clone().setZ(s),d,ft(0,0,o),p,x,400,.09,.3,1.8),Ii(t,4,a.clone().add(ft(0,n,r)),d,ft(0,0,-o),u,x,330,.09,.3,1.8);let _=[0,.12,.24,.5,.76,.88,1];for(let g of[0,1]){let f=ft(0,0,g?1:-1),y=g?r:s;i.add({part:5,w:m,h:n,dens:520,us:Xa(m,.045).map(T=>T),vs:_,f:(T,E)=>{let R=a.clone().addScaledVector(d,T);return R.y+=E*n,R.z=y,Wa(R,f,[x[0],x[1],x[2],x[3],...x.slice(4)],.3,1.8)}})}if(l===0||l===8){let g=ft(l?1:-1,0,0),f=l?c:a;i.add({part:5,w:o,h:n,dens:520,us:Xa(o,.06),vs:_,f:(y,T)=>{let E=ft(f.x,f.y+T*n,s+y*o);return Wa(E,g,x,.3,1.8)}})}}}Gs(i,6,ft(-2.72,-.2,-2.3),ft(2.74,0,.13),470,.06,.5,1.6,"dbl");for(let n of[-1.62,.62])Gs(i,7,ft(n-.16,-.02,-2),ft(n+.16,.405,-1.62),460,.06,.4,1.8,"d");{let n=[[.245,-.03],[.252,.02],[.25,.2],[.243,.4],[.234,.6],[.226,.78],[.222,.83],[.214,.852],[.2,.858],[.186,.852],[.178,.835],[.172,.8],[.168,.6],[.166,.42]],s=[0];for(let l=1;l<n.length;l++)s.push(s[l-1]+Math.hypot(n[l][0]-n[l-1][0],n[l][1]-n[l-1][1]));let r=s[s.length-1],o=56;i.add({part:8,w:1.5,h:r,dens:520,us:Array.from({length:o+1},(l,a)=>a/o),vs:s.map(l=>l/r),f:(l,a,c,d)=>{let m=l*2*Math.PI,[u,p]=n[d],x=n[Math.min(d+1,n.length-1)],_=n[Math.max(d-1,0)],g=x[0]-_[0],f=x[1]-_[1],y=Math.hypot(g,f),T=Math.cos(m),E=Math.sin(m),R=(Ur(T*5+9,p*9,E*5)-.5)*.005-Math.max(0,Ur(T*4,p*5,E*4+4)-.7)*(p>.8?.06:.01),M=u+R;return{p:ft(-3.2+T*M,p+(p>.8?R*.7:0),.3+E*M),n:ft(T*f/y,-g/y,E*f/y),e:p>.8?.8:0}}})}return[i.build(),t.build()]}var Nx=`
void surf(vec3 p,vec3 n,float part,float e,out vec3 alb,out float rough,out float h,out float ao){
  float big=fbm(p*1.1+part*3.7,4),mid=fbm(p*5.+3.,5),fine=fbm(p*34.,4),grit=vn(mat3(.36,.48,-.8,-.8,.6,0.,.48,.64,.6)*p*150.),gr2=.5;
  vec4 ag=worley(p*70.); vec4 ag2=worley(p*115.+4.);
  vec3 con=mix(vec3(.215,.200,.182),vec3(.37,.345,.312),mid*.7+fine*.45-.05); con*=.86+.28*grit;
  float st=smoothstep(.52,.34,ag.x)*step(.45,ag.z), st2=smoothstep(.5,.3,ag2.x)*step(.5,ag2.z);
  con=mix(con,mix(vec3(.17,.155,.145),vec3(.52,.47,.40),ag.w),st*.55); con=mix(con,mix(vec3(.14,.13,.12),vec3(.55,.5,.44),ag2.w),st2*.4);
  h=-.0022+st*.0012+st2*.0006+(fine-.5)*.0035+(grit-.5)*.0006; rough=.86; ao=1.;
  // little blow holes
  float pit=0.; { vec4 w=worley(p*vec3(17.,11.,17.)+part); float r=.05+.20*w.w*w.w; pit=step(.66,w.z)*smoothstep(r,r*.55,w.x)*smoothstep(.40,.58,fbm(p*1.9+80.,3)); vec4 w2=worley(p*vec3(42.,30.,42.)+part*2.); pit=max(pit,step(.62,w2.z)*smoothstep(.26*w2.w,.1*w2.w,w2.x)*.8); }
  float y=p.y; float hor=dot(p.xz,vec2(1.,1.13));
  float sk=fbm(vec3(hor*17.,y*.7,part*5.),4), sk2=fbm(vec3(hor*48.,y*1.6,part*9.+2.),3), src=vn(vec3(hor*3.1,part*7.,1.5));
  vec3 paint=mix(vec3(.46,.410,.352),vec3(.63,.575,.510),big*.6+fine*.5); float pthick=.0024;
  float c=0.,T=.6; float low=smoothstep(.75,.0,y);
  if(part<2.5){ // walls and fin: old whitewash
    c=fbm(p*2.3+part*11.,6)*.74+(.5-worley(p*13.+part).x)*.16+(fbm(p*21.,3)-.5)*.16; vec3 wq=p+(vec3(fbm(p*14.,3),fbm(p*14.+5.,3),fbm(p*14.+9.,3))-.5)*.045; vec4 f8=worley(wq*vec3(13.,11.,13.)+part),f9=worley(wq*vec3(36.,30.,36.)+part*3.); c=fbm(p*2.6+part*11.,5)*.78-.015+(f8.z-.5)*.085+(f9.z-.5)*.060+(fbm(p*70.,2)-.5)*.025; c+=low*.17*(.4+vn(p*2.7))+e*.07+smoothstep(2.2,2.75,y)*.05; T=.475;
    if(part>1.5) c-=.030; if(part>.5&&part<1.5) c+=.012;
  } else if(part<3.5){ // underside of the roof: thin limewash on board-marked concrete
    float bd=p.x/.105; float bi=floor(bd); con*=.8+.45*h12(vec2(bi,3.)); h+=(h12(vec2(bi,8.))-.5)*.0022-smoothstep(.06,.0,abs(fract(bd)-.5)-.44)*0.; float gv=smoothstep(.45,.5,abs(fract(bd)-.5)); h-=gv*.0016; con*=1.-gv*.35;
    c=fbm(vec3(p.x*5.,p.y*5.,p.z*1.7)+31.,6)*.78+(.5-worley(p*vec3(15.,15.,9.)).x)*.13+(fbm(vec3(p.x*30.,p.y*30.,p.z*7.),3)-.5)*.20+e*.12+(h12(vec2(bi,5.))-.5)*.05; c+=smoothstep(2.62,2.5,p.y)*.07; T=.535; paint=mix(vec3(.47,.395,.285),vec3(.66,.58,.45),fine*.6+h12(vec2(bi,1.))*.35+big*.2); pthick=.0012;
  } else if(part<4.5){ c=fbm(p*3.,5)*.8+(fbm(p*22.,3)-.5)*.2; T=.44; paint=vec3(.47,.45,.42); pthick=.001; }
  else if(part<5.5){ c=fbm(p*7.+5.,5)*.72+(.5-worley(p*24.).x)*.20+(fbm(p*45.,3)-.5)*.22+e*.05; T=.50; }
  else { c=1.; T=0.; }
  float chip=smoothstep(T,T+.007,c), rim=smoothstep(T-.022,T,c)*(1.-chip), under_=smoothstep(T+.030,T+.004,c)*chip,edge_=smoothstep(T-.006,T+.002,c)*smoothstep(T+.013,T+.004,c);
  float cr=ridge(p*3.3+part,3); float crack=smoothstep(.955,.985,cr)*smoothstep(.45,.6,fbm(p*1.7+8.,2)); 
  if(part<2.5||(part>4.5&&part<5.5)){ // flecks and short vertical scars in the whitewash
    float dn=smoothstep(.36,.66,fbm(p*2.1+90.,4)); vec4 f1=worley(p*vec3(46.,25.,46.)+part*3.); float fk=step(1.-.55*dn,f1.z)*smoothstep(.30*f1.w+.06,.12*f1.w,f1.x); vec4 f2=worley(p*vec3(110.,62.,110.)+part); fk=max(fk,step(1.-.50*dn,f2.z)*smoothstep(.34,.12,f2.x)*.8); paint=mix(paint,mix(vec3(.33,.25,.17),vec3(.26,.235,.20),f1.w),fk*.80); h-=fk*.0013; { vec3 qs=p+(vec3(fbm(p*19.,3),fbm(p*19.+5.,3),fbm(p*19.+9.,3))-.5)*.05; vec4 f3=worley(qs*vec3(21.,12.,21.)+part*5.); float sc=step(1.-.62*smoothstep(.30,.62,fbm(p*1.3+33.,4)),f3.z)*smoothstep(.36*f3.w+.08,.20*f3.w+.02,f3.x); paint=mix(paint,mix(vec3(.30,.235,.165),con*.9,f3.w),sc*.78); h-=sc*.0016; } 
    paint*=.90+.20*vn(p*62.); paint=mix(paint,paint*vec3(.80,.72,.60),smoothstep(.52,.70,fbm(p*vec3(9.,5.,9.)+20.,4))*.45); h+=(fbm(p*85.,2)-.5)*.0016+(fbm(p*13.+8.,3)-.5)*.004; con*=part<.5?.74:.84; }
  // dirt held by the paint
  paint*=1.-.40*smoothstep(.42,.75,fine)*mid; paint=mix(paint,vec3(.36,.30,.22),(part>4.5?0.:1.)*smoothstep(.54,.80,sk)*.20*smoothstep(.35,.65,big)+(part>4.5?0.:1.)*smoothstep(.6,.85,sk2)*.10); paint=mix(paint,paint*vec3(.70,.66,.60),smoothstep(.50,.72,fbm(p*vec3(1.6,.9,1.6)+60.,5))*.55); paint*=.93+.14*grit; paint*=1.-rim*.25;
  h+=pthick*(1.-chip)+pthick*.5*rim*vn(p*60.); alb=mix(paint,con,chip); alb*=1.-under_*.38; alb*=1.-edge_*(part<2.5?.55:.35); ao*=1.-under_*.35; rough=mix(.72,.88,chip);
  pit*=part<5.5?1.:.6; h-=pit*.0032; alb*=1.-pit*.60; ao*=1.-pit*.5; h-=crack*.002; alb*=1.-crack*.55;
  if(part<2.5||(part>4.5&&part<5.5)){
    float ed_=part<5.?1.:0.; float d=2.72-y; 
    float s3=fbm(vec3(hor*62.,y*2.2,part*3.),3),s4=fbm(vec3(hor*27.,y*.55,part*4.+7.),3); float rs=smoothstep(.62,.78,src)*exp(-d*(1.+1.4*vn(vec3(hor*21.,part,3.))))*smoothstep(.42,.56,s4)*(.45+.75*smoothstep(.40,.60,s3))*ed_; vec3 rust=mix(vec3(.42,.17,.045),vec3(.55,.30,.10),sk2); alb=mix(alb,rust*(.55+.6*fine),clamp(rs*1.25,0.,.80)); alb*=1.-ed_*.35*smoothstep(.62,.72,src)*exp(-d*2.2)*smoothstep(.5,.62,s3);
    float dm=smoothstep(.45,.62,s4)*(.5+.7*s3)*exp(-d*1.6)*.85*ed_; if(part<.5) dm+=smoothstep(.40,.12,abs(p.z+1.1))*smoothstep(1.06,.98,y)*exp(-(1.05-y)*1.5)*smoothstep(.36,.6,sk)*.95; alb*=mix(vec3(1.),vec3(.40,.37,.32),clamp(dm,0.,.9));
    float dp=smoothstep(.62,.0,y+(mid-.5)*.55)*(part<3.?1.:0.); alb*=mix(vec3(1.),vec3(.50,.44,.36),dp*.8); rough=mix(rough,.55,dp*.5);
  }
  if(part>2.5&&part<3.5){ float s=smoothstep(.5,.72,fbm(vec3(p.x*3.,p.y*3.,p.z*.8)+3.,4)); alb*=mix(vec3(1.),vec3(.50,.43,.35),s*.75); float v=smoothstep(2.60,2.51,p.y)*smoothstep(.35,.6,mid); alb*=1.-v*.45; }
  // lichen and black algae where rain stays
  float li=0.; float lf=fbm(p*9.+40.,4)*.7+(.6-worley(p*32.).x)*.32;
  if(part>3.5&&part<5.5){ li=smoothstep(.50,.56,lf); float al=smoothstep(.48,.62,fbm(p*6.+70.,5)); alb=mix(alb,vec3(.115,.105,.09)*(.7+.8*grit),al*(part>4.5?.60:.55)); rough=mix(rough,.9,al); }
  if(part>7.5){ // urn: washed aggregate, lichen towards the rim
    vec4 a1=worley(p*92.+3.),a2_=worley(p*vec3(150.)+7.); float s1=smoothstep(.56,.40,a1.x),s2=smoothstep(.52,.36,a2_.x)*step(.3,a2_.z); vec3 bed=mix(vec3(.27,.235,.19),vec3(.38,.335,.275),mid); vec3 c1=mix(vec3(.26,.215,.17),vec3(.60,.545,.46),a1.z*a1.z*.6+a1.w*.4),c2=mix(vec3(.17,.14,.11),vec3(.60,.54,.45),a2_.w); alb=mix(bed*(.7+.6*grit),c2,s2*.8); alb=mix(alb,c1*(.85+.3*fine),s1*step(.28,a1.z)); h=max(s1*step(.28,a1.z)*.0030,s2*.0018)+(fine-.5)*.002; ao=mix(.62,1.,max(s1,s2)); rough=.86;
    float up=smoothstep(.40,.80,y+(mid-.5)*.5); alb=mix(alb,vec3(.085,.075,.055)*(.7+.7*grit),smoothstep(.46,.66,fbm(p*7.+3.,5))*up*.75); li=smoothstep(.43,.52,lf)*up; float ins=step(length(p.xz-vec2(-3.2,.3)),.195)*smoothstep(.85,.72,y); alb*=1.-.75*ins; alb*=mix(1.,.55,smoothstep(.30,.0,y+(mid-.5)*.3)); alb=mix(alb,vec3(.16,.17,.07),smoothstep(.22,.0,y+(mid-.5)*.2)*.4); }
  if(part>6.5&&part<7.5){ alb*=vec3(1.28,1.22,1.10); alb*=mix(1.,.6,smoothstep(.14,.0,y+(mid-.5)*.12)); }
  if(part<.5) li=max(li,smoothstep(.60,.66,lf)*smoothstep(1.9,2.7,y)*.6);
  vec3 lic=mix(vec3(.56,.30,.045),vec3(.50,.42,.17),step(.55,vn(p*13.))); lic=mix(lic,vec3(.42,.43,.36),step(.62,vn(p*7.+9.))); alb=mix(alb,lic*(.65+.6*fine),li*.85); h+=li*.0012*grit;
  if(part>3.5&&part<4.5){ float wt=smoothstep(.42,.6,fbm(p*2.+9.,3)); alb*=mix(1.,.74,wt); rough=mix(rough,.34,wt*.75); }
  if(part>5.5&&part<6.5){ // floor
    float d1=fbm(p*2.1+5.,5); alb=mix(vec3(.225,.195,.16),vec3(.33,.295,.245),mid*.6+d1*.5)*(.8+.35*fine)*(.88+.24*grit); alb=mix(alb,vec3(.17,.135,.095),smoothstep(.48,.72,fbm(p*3.7+20.,5))*.75); 
    float wt=smoothstep(.52,.66,fbm(p*1.5+2.,4)+smoothstep(-.9,.1,p.z)*.13-.03); alb*=mix(1.,.55,wt); rough=mix(.85,.32,wt); h*=mix(1.,.5,wt); h+=(d1-.5)*.012;
    float ck=smoothstep(.965,.99,ridge(p*vec3(1.1,1.,1.1)+2.,4)); alb*=1.-.6*ck; h-=ck*.004; vec4 lf2=worley(p*vec3(26.,1.,26.)); float cb=step(.80,lf2.z)*smoothstep(.22*lf2.w+.05,.12*lf2.w,lf2.x); alb=mix(alb,mix(vec3(.12,.10,.08),vec3(.42,.36,.28),lf2.w),cb*.8); h+=cb*.006; }
}`;function Fr(i,t,e=Nx,n=!0){let[s,r]=t.userData.sheet,o={depthBuffer:!1,minFilter:Je,magFilter:Se,generateMipmaps:!1,anisotropy:8},l=_=>new ue(s,r,{...o,type:_}),a=l(Ke),c=l(we),d=l(Ke),m=l(we);for(let _ of[d,m])_.texture.minFilter=pe,_.texture.magFilter=pe;let u=new $i,p=new Xi;i.autoClear=!0;let x=i.getClearAlpha();i.setClearColor(0,0);for(let _ of[0,1]){let g=new Me({side:$e,depthTest:!1,vertexShader:"attribute vec2 aPart; varying vec3 vP,vN; varying vec2 vA; void main(){ vP=position; vN=normal; vA=aPart; gl_Position=vec4(uv*2.-1.,0.,1.); }",fragmentShader:`varying vec3 vP,vN; varying vec2 vA; ${an} ${e} void main(){ vec3 n=normalize(vN); vec3 a; float r,h,ao; float pt=floor(vA.x+.5); surf(vP,n,pt,vA.y,a,r,h,ao);
        ${_?"vec3 dx=dFdx(vP),dy=dFdy(vP); vec3 a2; float r2,h1,h2,ao2; surf(vP+dx,n,pt,vA.y,a2,r2,h1,ao2); surf(vP+dy,n,pt,vA.y,a2,r2,h2,ao2); vec3 c1=cross(dy,n),c2=cross(n,dx); float det=dot(dx,c1); vec3 g=(c1*(h1-h)+c2*(h2-h))/(abs(det)<1e-12?1e-12:det); float l=length(g); g*=min(1.,1.6/max(l,1e-5)); gl_FragColor=vec4(g*.5+2.,ao+1.);":"gl_FragColor=vec4(sqrt(clamp(a,0.,1.)),clamp(r,.02,1.)*.98+.02);"} }`}),f=new ye(t,g);f.frustumCulled=!1,p.clear(),p.add(f);let y=_?m:d;i.setRenderTarget(y),i.clear(),i.render(p,u);let T=qe(`uniform sampler2D t; void main(){ ivec2 p=ivec2(gl_FragCoord.xy); vec4 c=texelFetch(t,p,0); if(c.a<.01){ for(int r=1;r<=4&&c.a<.01;r++) for(int k=0;k<8;k++){ ivec2 o=ivec2(round(vec2(cos(float(k)*.7854),sin(float(k)*.7854))*float(r))); vec4 q=texelFetch(t,clamp(p+o,ivec2(0),ivec2(${s-1},${r-1})),0); if(q.a>.01){ c=q; break; } } if(c.a<.01) c=${_?"vec4(2.,2.,2.,2.)":"vec4(.6,.57,.5,.8)"}; } gl_FragColor=c; }`,{t:{value:y.texture}}),E=_?c:a;E.texture.generateMipmaps=n,ke(i,T,E),y.dispose(),g.dispose()}return i.setClearColor(0,x),{col:a.texture,grad:c.texture}}var Di=`
${Va}
vec4 shadeStd(vec3 P,vec3 N,vec3 Ng,vec3 V,vec3 alb,float rough,float metal,float ao,float loc,float cav){
  float nl=max(dot(N,uSun),0.); float sh=nl>0.&&dot(Ng,uSun)>-.05?shadowSun(P,Ng,2):0.; float F;
  float f0=mix(.04,.0,metal); float sp=ggx(N,V,uSun,max(rough,.12),.04,F); vec3 A=irr(P,N,Ng)*ao; vec3 dif=alb*(1.-metal);
  vec3 sun=uSunCol*sh; vec3 F0=mix(vec3(.04),alb,metal); float nv=max(dot(N,V),.02); vec2 eb=envBRDF(rough,nv); vec3 Rr=reflect(-V,N); float so=clamp(pow(nv+ao,exp2(-16.*rough-1.))-1.+ao,0.,1.);
  vec3 er=loc>.5?textureLod(tLocal,vec3(-Rr.x,Rr.yz),max(rough*7.-${Ac}.,0.)).rgb:skyRad(Rr,rough*9.); vec3 es=er*(F0*eb.x+eb.y)*so*cav;
  vec3 amb=dif*A+es; vec3 dir=dif*sun*nl+sun*sp*(metal>.5?F0/.04:vec3(1.))*3.14159*.32; vec3 c=amb+dir; return vec4(fog(c,P),clamp(lum(amb)/max(lum(c),1e-4),0.,1.)); }
`;function Or(i,t={}){return new Me({side:jn,uniforms:{...re,tC:{value:i.col},tG:{value:i.grad}},defines:t.defines||{},vertexShader:"varying vec3 vP,vN; varying vec2 vU; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=mat3(modelMatrix)*normal; vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vP,vN; varying vec2 vU; uniform sampler2D tC,tG; ${an} ${Di}
      void main(){ vec4 c=texture(tC,vU),g=texture(tG,vU); vec3 Ng=normalize(vN),V=normalize(cameraPosition-vP); float px=length(fwidth(vP)),df=1.-smoothstep(.0012,.0045,px); vec3 gn=vec3(0.); if(df>.01){ vec3 vq=mat3(.36,.48,-.8,-.8,.6,0.,.48,.64,.6)*vP; float n1=vn(vq*430.),n2=vn(vq.yzx*430.+17.),n3=vn(vq.zxy*430.+31.),n4=vn(vq.yzx*190.+5.); c.rgb*=1.+((n1-.5)*.16+(n4-.5)*.16)*df; gn=(vec3(n1,n2,n3)-.5)*.34*df; } vec3 N=normalize(Ng-(g.rgb-2.)*2.*1.25+gn); if(dot(N,V)<.02) N=normalize(N+V*(.02-dot(N,V)));
        float in_=step(-2.31,vP.x)*step(vP.x,2.31)*step(-2.13,vP.z)*step(vP.y,2.96)*step(vP.z,.3); float fl=step(vP.y,.06)*step(.8,Ng.y); float cao=1.; if(fl>.5){ vec2 q=vP.xz,b0=vec2(1.989,-.426),b1=vec2(1.341,-1.351),dr=normalize(b1-b0); vec2 r0=q-b0,r1=q-b1,rm=q-b0-dr*clamp(dot(q-b0,dr),0.,1.13)-vec2(.07,-.03); float s0=length(vec2(dot(r0,dr)*.30,dot(r0,vec2(-dr.y,dr.x)))),s1=length(vec2(dot(r1,dr)*.30,dot(r1,vec2(-dr.y,dr.x)))); cao=(1.-.80*exp(-s0*s0*900.))*(1.-.80*exp(-s1*s1*900.))*(1.-.30*exp(-dot(rm,rm)*28.)); } vec4 o=shadeStd(vP,N,Ng,V,c.rgb*c.rgb*mix(1.,cao,.6),(c.a-.02)/.98,0.,(g.a-1.)*cao,in_*step(.5,uLocal),mix(.7,.38,fl)); gl_FragColor=pack(o.rgb,o.a); }`})}var ei=[92,35,70],td=ei[2]*6;async function ed(i,t){let n=[-4.7,-.1,-4.6],s=[],r=(S,b,P,N,w=0)=>s.push({o:S,a:b,b:P,alb:N,type:w}),o=[.55,.49,.4],l=[.42,.35,.26],a=[.24,.22,.19],c=[.2,.25,.22],d=[.05,.062,.018];for(let S of[Sn.x0,Sn.x1])r([S,-.1,Sn.z0],[0,0,2.28],[0,2.9,0],o,1);r([Sn.x0,-.1,Xs.z1],[5,0,0],[0,2.75,0],c),r([Sn.x0,-.1,Xs.z0],[5,0,0],[0,2.75,0],o);for(let S of[Ie.x0,Ie.x1])r([S,0,Ie.zb],[0,0,Ie.a-Ie.zb],[0,2.62,0],o,2);r([Sn.x0,-.1,0],[.18,0,0],[0,2.85,0],o);for(let S=0;S<9;S++)for(let b of[0,1])r([Qe[S][0],Qe[S][1]+b*Ws.t,Ws.z0],[Qe[S+1][0]-Qe[S][0],Qe[S+1][1]-Qe[S][1],0],[0,0,Ws.z1-Ws.z0],b?a:l);r([-2,.43,-1.95],[3,0,0],[0,0,.34],[.2,.19,.12]),r([-2,.54,-2.02],[3,0,0],[0,.28,-.04],[.2,.19,.12]),r([-60,-.1,-4.5],[120,0,0],[0,1.4,0],d),r([-60,1.3,-60],[120,0,0],[0,0,55.5],d);let m=s.length,u=S=>({value:s.map(b=>new k(...b[S]))}),p=ei[0]*ei[1],x=ei[2]*6,_=new ue(p,x,{type:Fe,depthBuffer:!1,minFilter:pe,magFilter:pe}),g=qe(`uniform vec3 qo[${m}],qa[${m}],qb[${m}],qc[${m}]; uniform float qt[${m}]; uniform int NQ; const int NS=${Gt.probes}; uniform sampler2D tSky; uniform vec3 uSun,uSunCol; ${Hs} ${an}
    bool hitQ(int i,vec3 o,vec3 d,out float t){ vec3 a=qa[i],b=qb[i]; vec3 n=cross(a,b); float k=dot(n,d); if(abs(k)<1e-7) return false; vec3 r=qo[i]-o; t=dot(n,r)/k; if(t<.004) return false; vec3 p=o+d*t-qo[i]; float n2=dot(n,n); float u=dot(cross(p,b),n)/n2,v=dot(cross(a,p),n)/n2; if(u<0.||u>1.||v<0.||v>1.) return false; if(qt[i]>1.5) return u<1.-.5*v; if(qt[i]>.5){ vec3 h=p+qo[i]; return length(h.yz-vec2(1.45,-1.1))>.45; } return true; }
    bool occ(vec3 o,vec3 d){ float t; for(int i=0;i<NQ;i++) if(hitQ(i,o,d,t)) return true; return false; }
    float trace(vec3 o,vec3 d,out vec3 n,out vec3 a){ float T=1e9,t; int k=-1; for(int i=0;i<NQ;i++) if(hitQ(i,o,d,t)&&t<T){T=t;k=i;} if(k>=0){ n=normalize(cross(qa[k],qb[k])); a=qc[k]; if(dot(n,d)>0.) n=-n; if(k==2){ vec3 p=o+d*T; a=mix(vec3(.12,.20,.19),vec3(.34,.22,.06),smoothstep(.9,.5,length(p.xy-vec2(-1.7,2.35)))); a=mix(a,vec3(.03,.06,.16),smoothstep(1.0,.8,p.y)); } }
      if(d.y<-1e-4){ t=(-.01-o.y)/d.y; if(t>.004&&t<T){ T=t; n=vec3(0.,1.,0.); vec3 p=o+d*t; a=p.z>2.?vec3(.055,.052,.05):(p.z>.1||abs(p.x)>2.7?vec3(.12,.095,.065):vec3(.24,.205,.165)); if(p.z<-3.) a=vec3(.05,.055,.02); } } return T; }
    vec3 cosD(vec3 n,vec2 r){ float a=6.2831853*r.x,s=sqrt(r.y); vec3 t=normalize(abs(n.y)<.9?cross(n,vec3(0,1,0)):cross(n,vec3(1,0,0))),b=cross(n,t); return normalize(t*cos(a)*s+b*sin(a)*s+n*sqrt(1.-r.y)); }
    vec3 sky(vec3 d){ return min(textureLod(tSky,skyUV(d),${6-ks}.).rgb,vec3(3.)); }
    float fold(float x){ float u=mod(x+2.85,1.35)/.675; return 2.5+.45*(u<1.?u:2.-u); }
    void main(){ ivec2 g=ivec2(gl_FragCoord.xy); vec3 ci=vec3(g.x%${ei[0]},g.x/${ei[0]},g.y%${ei[2]}); int dr=g.y/${ei[2]}; vec3 P=vec3(${n[0]},${n[1]},${n[2]})+(ci+.5)*${.1};
      vec3 N=dr==0?vec3(1,0,0):dr==1?vec3(-1,0,0):dr==2?vec3(0,1,0):dr==3?vec3(0,-1,0):dr==4?vec3(0,0,1):vec3(0,0,-1);
      bool in_=P.y<-.0||(P.x>${Sn.x0}&&P.x<${Sn.x1}&&P.z>${Sn.z0}&&P.z<0.&&P.y<2.8&&length(P.yz-vec2(1.45,-1.1))>.45)||(P.z>${Xs.z0}&&P.z<${Xs.z1}&&abs(P.x)<2.5&&P.y<fold(P.x)+.1)||(P.x>${Ie.x0}&&P.x<${Ie.x1}&&P.z>${Ie.zb}&&P.y<2.6&&P.z<mix(.04,-1.12,P.y/2.62))||(P.x>-2.85&&P.x<3.&&P.z>-2.5&&P.z<.6&&P.y>fold(P.x)&&P.y<fold(P.x)+.145);
      if(in_){ gl_FragColor=vec4(0.); return; }
      vec3 S=vec3(0.); for(int i=0;i<NS;i++){ vec2 r=fract(vec2(float(i)*.7548776662+.31,(float(i)+.5)/float(NS))); vec3 o=P,d=cosD(N,r),th=vec3(1.),L=vec3(0.);
        for(int b=0;b<3;b++){ vec3 n,a; float t=trace(o,d,n,a); if(t>1e8){ L+=th*sky(d); break; } o+=d*t+n*.004; th*=a; float nl=dot(n,uSun); if(nl>0.&&!occ(o,uSun)) L+=th*uSunCol*nl; if(b==2){ L+=th*vec3(.09,.085,.09); break; } vec3 q=h33(vec3(float(i),float(b),5.)); d=cosD(n,q.xy); }
        S+=L; } gl_FragColor=vec4(S/float(NS),1.); }`,{qo:u("o"),qa:u("a"),qb:u("b"),qc:u("alb"),qt:{value:s.map(S=>S.type)},tSky:re.tSky,uSun:re.uSun,uSunCol:re.uSunCol,NQ:{value:m}});_.scissorTest=!0;let f=14;for(let S=0;S<f;S++)_.scissor.set(0,Math.floor(x*S/f),p,Math.ceil(x/f)),i.autoClear=!1,ke(i,g,_),i.autoClear=!0,await t();_.scissorTest=!1;let y=new Float32Array(p*x*4);i.readRenderTargetPixels(_,0,0,p,x,y),_.dispose(),g.dispose();let[T,E,R]=ei,M=new Uint16Array(T*E*R*6*4),h=Ji.toHalfFloat;for(let S=0;S<R*6;S++)for(let b=0;b<E;b++)for(let P=0;P<T;P++){let N=(S*p+b*T+P)*4,w=((S*E+b)*T+P)*4;for(let I=0;I<4;I++)M[w+I]=h(y[N+I])}let v=new xi(M,T,E,R*6);return v.format=fn,v.type=we,v.minFilter=v.magFilter=Se,v.needsUpdate=!0,re.tGI.value=v,re.giMin.value.set(...n),re.giDim.value.set(...ei),re.giCell.value=.1,v}var In=-2.33,Ni=2.31,qa=2.98,Ui=Gt.mosaic,Ya=Ui/(Ni-In),Br=Math.round(qa*Ya);function nd(i){let t=()=>{let Z=document.createElement("canvas");return Z.width=Ui,Z.height=Br,Z},e=t(),n=t(),s=e.getContext("2d"),r=n.getContext("2d"),o=Ye(5),l=Z=>[(Z[0]-In)*Ya,Br-Z[1]*Ya],a=(Z,F)=>{Z.beginPath(),F.forEach((G,$)=>{let[Q,et]=l(G);$?Z.lineTo(Q,et):Z.moveTo(Q,et)}),Z.closePath()},c=[178,175,166],d=[104,95,80],m=[158,146,112],u=110;s.fillStyle=`rgb(${d})`,s.fillRect(0,0,Ui,Br),r.fillStyle=`rgb(128,128,${u})`,r.fillRect(0,0,Ui,Br);let p=[[-.62,.93,.21],[-1.05,1.28,.07],[-.35,1.32,.13],[-.12,1.83,.15],[.38,2.05,.13],[-1.95,1.05,.1],[-1.3,.72,.09],[.42,2.42,.1],[1.02,2.38,.12],[-.75,2.02,.07],[-1.45,1.52,.06],[1.92,1.35,.1],[1.05,1.18,.07],[2.08,.75,.16],[.25,.62,.12],[-2.05,.5,.15],[1.45,.5,.12],[-.9,.42,.13],[2.12,2.42,.09],[-.02,2.35,.07],[.62,1.36,.05],[.95,.42,.12]],x=(Z,F)=>{let G=Vn(Z*8+40,F*8+7,4)-.5,$=Vn(Z*24,F*24+90,2)-.5,Q=-1;for(let[et,pt,Rt]of p){let ot=1-Math.hypot(Z-et,(F-pt)*1.1)/Rt+G*2.6+$*1.5-.12;ot>Q&&(Q=ot)}return Q=Math.max(Q,(.2+G*.28+$*.1-F)*14),Q},_=(Z,F)=>{let G=(o()-.5)*2*F,$=(o()-.5)*F*.55;return[Z[0]+G+$,Z[1]+G,Z[2]+G-$].map(Q=>Re(Q,0,255)|0)};function g(Z,F,G={}){let $=0,Q=0;for(let It of Z)$+=It[0],Q+=It[1];if($/=Z.length,Q/=Z.length,$<In-.05||$>Ni+.05||Q>qa+.05)return;let et=x($,Q),pt=et>0||o()<(G.loss??.012),Rt=pt?-.0026:G.g??.0024,ot=Z.map((It,te)=>{let at=It[0]-$,dt=It[1]-Q,Lt=Math.hypot(at,dt)||1,Ut=1-Rt*1.25/Lt,B=G.w??.0019;return[$+at*Ut+(o()-.5)*B,Q+dt*Ut+(o()-.5)*B]});if(pt){let It=(o()-.5)*9;a(s,ot),s.fillStyle=`rgb(${c.map(te=>te-6+It|0)})`,s.fill(),a(r,ot),r.fillStyle=`rgb(${118+o()*20|0},${118+o()*20|0},${70+o()*24|0})`,r.fill();return}let Et=_(F,G.d??8),Ht=o();Ht<.05?Et=Et.map(It=>It*.72|0):Ht<.085&&(Et=Et.map(It=>X(It,205,.3)|0)),et>-.35&&(Et=Et.map((It,te)=>X(It,c[te],(et+.35)*.9)|0)),a(s,ot),s.fillStyle=`rgb(${Et})`,s.fill();let xt=o()<.07;a(r,ot);let Pt=.5,Dt=128+(o()+o()-1)*127*Pt,Wt=128+(o()+o()-1)*127*Pt;if(r.fillStyle=`rgb(${Dt|0},${Wt|0},${205+o()*42|0})`,r.fill(),xt){let It=o()*ot.length|0,te=ot[It],at=ot[(It+1)%ot.length],dt=ot[(It+ot.length-1)%ot.length],Lt=.25+o()*.3,Ut=[te,[X(te[0],at[0],Lt),X(te[1],at[1],Lt)],[X(te[0],dt[0],Lt),X(te[1],dt[1],Lt)]];a(s,Ut),s.fillStyle=`rgb(${c})`,s.fill(),a(r,Ut),r.fillStyle=`rgb(128,128,${u})`,r.fill()}}let f=(Z,F=3,G=d)=>{for(let[$,Q]of[[s,`rgb(${G})`],[r,`rgb(128,128,${u})`]])a($,Z),$.fillStyle=Q,$.strokeStyle=Q,$.lineWidth=F*Ui/4096,$.fill(),$.stroke()},y=(Z,F)=>{for(let G of[s,r])G.save(),a(G,Z),G.clip();F(),s.restore(),r.restore()},T=.0275,E=(Z,F)=>{let G=Vn(Z*2.1+9,F*2.6+3,3),$=Re((F-.7)/2.1),Q=[X(124,78,$),X(200,172,$),X(216,190,$)],et=(G-.5)*70;Q=[Q[0]+et*.7,Q[1]+et*.5,Q[2]+et*.35];let pt=o();return pt<.13?Q=[Q[0]-24,Q[1]-22,Q[2]-12]:pt<.24?Q=[Q[0]+22,Q[1]+18,Q[2]+10]:pt<.265&&(Q=[104,158,128]),Q};for(let Z=-1;Z<qa/T+1;Z++){let F=In-o()*T;for(;F<Ni+T;){let G=T*(.9+o()*.2),$=(Q,et)=>(Z+et)*T+(ui(Q*2.3,7.7)-.5)*.05+(ui(Q*9,Z*.11)-.5)*.006;g([[F,$(F,0)],[F+G,$(F+G,0)],[F+G,$(F+G,1)],[F,$(F,1)]],E(F,Z*T)),F+=G}}let R=Z=>{let F=Z-In,G=.26*Math.exp(-(((F-.3)/.42)**2)),$=.36*Math.exp(-(((F-1.22)/.36)**2)),Q=.22*Math.exp(-(((F-2.02)/.32)**2)),et=.1*Math.exp(-(((F-4.1)/.5)**2));return .74-.19*Vs(1.6,2.7,F)+G+$+Q+et};{let Z=[[In-.1,-.1]];for(let F=0;F<=160;F++){let G=X(In-.1,Ni+.1,F/160);Z.push([G,R(G)])}Z.push([Ni+.1,-.1]),f(Z),y(Z,()=>{for(let F=0;F<52;F++){let G=In-o()*T;for(;G<Ni+T;){let $=T*(.85+o()*.45),Q=Ht=>R(Ht)-F*T,et=G-In,pt=F<4?0:1,Rt=Vs(1.9,2.8,et),ot=pt?[20,70,172]:[30,92,196],Et=o();Et<.25?ot=[16,52,142]:Et<.4&&(ot=[44,118,196]),ot=ot.map((Ht,xt)=>X(Ht,[74,150,196][xt],Rt*(.25+.5*o()))),g([[G,Q(G)-T],[G+$,Q(G+$)-T],[G+$,Q(G+$)],[G,Q(G)]],ot,{d:11}),G+=$}}})}let M=[-1.7,2.33],h=Z=>Array.from({length:72},(F,G)=>[M[0]+Math.cos(G/36*Math.PI)*Z,M[1]+Math.sin(G/36*Math.PI)*Z]),v=[[33,1.05,2],[18,1.35,2],[2,1.52,3],[-9,.98,2],[-20,1.46,3],[-32,.95,2],[-43,1.32,3],[-54,.9,2],[-64,1.38,3],[-75,.98,2],[-85,1.16,3],[-96,.92,2],[-107,1.34,3],[-118,.94,2],[-129,1.22,3],[-142,.95,2],[-155,1.2,3],[170,1,2],[48,.95,2],[64,1.1,2]];for(let[Z,F,G]of v){let $=Z*Math.PI/180,Q=Math.cos($),et=Math.sin($),pt=.638,Rt=xt=>G*.0125*X(.85,1.22,(xt-pt)/(F-pt)),ot=(xt,Pt)=>[M[0]+Q*xt-et*Pt,M[1]+et*xt+Q*Pt];f([ot(pt,-Rt(pt)),ot(F,-Rt(F)),ot(F,Rt(F)),ot(pt,Rt(pt))],5);let Et=pt,Ht=G===2;for(;Et<F-.012;){let xt=Math.min(.029+o()*.007,F-Et);for(let Pt=0;Pt<G;Pt++){let Dt=Ut=>[X(-Rt(Ut),Rt(Ut),Pt/G),X(-Rt(Ut),Rt(Ut),(Pt+1)/G)],[Wt,It]=Dt(Et),[te,at]=Dt(Et+xt),dt=Et>F-.19,Lt=Ht?o()<.3?[232,146,44]:[228,104,36]:dt?[230,116,36]:o()<.2?[240,168,44]:[250,204,66];g([ot(Et,Wt),ot(Et+xt,te),ot(Et+xt,at),ot(Et,It)],Lt,{d:14})}Et+=xt}}f(h(.634),4);for(let Z=.628;Z>.004;Z-=.0282){let F=Math.max(3,Math.round(2*Math.PI*Z/.029)),G=o();for(let $=0;$<F;$++){let Q=($+G)/F*2*Math.PI,et=($+1+G)/F*2*Math.PI,pt=Math.max(Z-.0282,.001),Rt=(Et,Ht)=>[M[0]+Math.cos(Et)*Ht,M[1]+Math.sin(Et)*Ht],ot=Z>.53?o()<.25?[234,130,42]:[226,98,34]:Z>.36?o()<.25?[240,172,50]:[250,206,74]:o()<.22?[232,116,38]:[218,80,30];g([Rt(Q,pt),Rt(Q,Z),Rt(et,Z),Rt(et,pt)],ot,{d:13})}}let S=(Z,F)=>{let G=1-F;return[0,1].map($=>G*G*Z[0][$]+2*G*F*Z[1][$]+F*F*Z[2][$])},b=(Z,F,G)=>{let Q=[],et=[];for(let xt=0;xt<=40;xt++){let Pt=xt/40,Dt=S(Z,Pt),Wt=S(Z,Pt+.01),It=Wt[0]-Dt[0],te=Wt[1]-Dt[1],at=Math.hypot(It,te);Q.push(Dt),et.push([-te/at,It/at])}let pt=(xt,Pt)=>{let Dt=Re(xt)*40,Wt=Math.min(39,Dt|0),It=Dt-Wt,te=X(F,G,xt);return[X(Q[Wt][0],Q[Wt+1][0],It)+et[Wt][0]*Pt*te,X(Q[Wt][1],Q[Wt+1][1],It)+et[Wt][1]*Pt*te]},Rt=[];for(let xt=0;xt<=20;xt++)Rt.push(pt(xt/20,-1));for(let xt=20;xt>=0;xt--)Rt.push(pt(xt/20,1));f(Rt,5);let ot=Math.hypot(Z[2][0]-Z[0][0],Z[2][1]-Z[0][1])*1.04,Et=Math.max(3,Math.round(ot/.03)),Ht=F>.022?3:F>.012?2:1;for(let xt=0;xt<Et;xt++)for(let Pt=0;Pt<Ht;Pt++){let Dt=-1+2*Pt/Ht,Wt=Dt+2/Ht;g([pt(xt/Et,Dt),pt((xt+1)/Et,Dt),pt((xt+1)/Et,Wt),pt(xt/Et,Wt)],o()<.3?[62,134,76]:[38,108,64],{d:10})}},P=(Z,F,G,$,Q=.15)=>{let et=Math.cos(F),pt=Math.sin(F),Rt=Pt=>$*Math.pow(Math.sin(Math.PI*Math.pow(Re(Pt),.62)),.78)*(1-.12*Pt),ot=(Pt,Dt)=>{let Wt=Pt*G,It=Dt*Rt(Pt)+Q*G*Math.sin(Math.PI*Pt)*.5;return[Z[0]+et*Wt-pt*It,Z[1]+pt*Wt+et*It]},Et=[];for(let Pt=0;Pt<=26;Pt++)Et.push(ot(Pt/26,-1));for(let Pt=26;Pt>=0;Pt--)Et.push(ot(Pt/26,1));f(Et,6,m);let Ht=Math.round(G/.046),xt=Math.max(2,Math.round($/.048));y(Et,()=>{for(let Pt of[-1,1])for(let Dt=-2;Dt<Ht;Dt++)for(let Wt=0;Wt<xt;Wt++){let te=(dt,Lt)=>{let Ut=Lt/xt,B=Re(dt/Ht+Ut*.62*$/G);return ot(B,Pt*(Ut+0))},at=Dt%4===0;g([te(Dt,Wt),te(Dt+1,Wt),te(Dt+1,Wt+1),te(Dt,Wt+1)],at?[40,122,72]:o()<.25?[34,116,70]:o()<.3?[22,88,56]:[26,104,64],{d:7,g:.0024,w:.0055})}});for(let Pt of[s]){Pt.strokeStyle=`rgb(${m})`,Pt.lineWidth=5.5*Ui/4096,Pt.beginPath();for(let Dt=0;Dt<=20;Dt++){let[Wt,It]=l(ot(Dt/20*.96,0));Dt?Pt.lineTo(Wt,It):Pt.moveTo(Wt,It)}Pt.stroke()}},N=(Z,F,G,$,Q)=>{let et=Ye(Q);for(let Rt of[0,1])for(let ot=0;ot<$;ot++){let Et=(ot+(Rt?.5:0)+(et()-.5)*.18)/$*2*Math.PI,Ht=F*(Rt?1:.88)*(.93+et()*.12),xt=Math.PI*F/$*1.02,Pt=Math.cos(Et),Dt=Math.sin(Et),Wt=dt=>xt*Math.pow(Math.sin(Math.PI*Math.pow(Re(dt*.86+.14),.8)),.8),It=(dt,Lt)=>{let Ut=X(G*.9,Ht,dt),B=Lt*Wt(dt);return[Z[0]+Pt*Ut-Dt*B,Z[1]+Dt*Ut+Pt*B]},te=[];for(let dt=0;dt<=12;dt++)te.push(It(dt/12,-1));for(let dt=12;dt>=0;dt--)te.push(It(dt/12,1));for(let[dt,Lt]of[[s,"rgb(74,58,40)"],[r,`rgb(128,128,${u})`]])a(dt,te),dt.fillStyle=Lt,dt.strokeStyle=Lt,dt.lineWidth=5*Ui/4096,dt.fill(),dt.stroke();let at=Math.max(3,Math.round((Ht-G)/.036));for(let dt=0;dt<at;dt++)for(let Lt of[-1,1]){let Ut=dt/at,B=(dt+1)/at;g([It(Ut,0),It(B,0),It(B,Lt),It(Ut,Lt)],dt===0||!Rt?[236,158,40]:o()<.25?[242,176,46]:[252,208,60],{d:10,g:.0021})}}f(Array.from({length:48},(Rt,ot)=>[Z[0]+Math.cos(ot/24*Math.PI)*G*1.04,Z[1]+Math.sin(ot/24*Math.PI)*G*1.04]),4);let pt=.0205;for(let Rt=G;Rt>.003;Rt-=pt){let ot=Math.max(3,Math.round(2*Math.PI*Rt/.022)),Et=et();for(let Ht=0;Ht<ot;Ht++){let xt=(Ht+Et)/ot*2*Math.PI,Pt=(Ht+1+Et)/ot*2*Math.PI,Dt=(te,at)=>[Z[0]+Math.cos(te)*at,Z[1]+Math.sin(te)*at],Wt=Math.max(Rt-pt,.001),It=Rt/G;g([Dt(xt,Wt),Dt(xt,Rt),Dt(Pt,Rt),Dt(Pt,Wt)],It>.8?[70,42,30]:It>.52&&It<.7?[104,66,42]:[48,31,26],{d:10,loss:.004})}}},w=[[[.06,1.5],.245,.115],[[.74,1.8],.275,.13],[[1.5,2.2],.345,.165]];b([[.1,.25],[.12,.8],w[0][0]],.024,.017),b([[.8,.25],[.76,1],w[1][0]],.026,.019),b([[1.62,.22],[1.6,1.1],w[2][0]],.034,.024),P([.09,.72],2.7,.5,.17,-.12),P([.12,.8],.52,.44,.145,.12),P([.77,.82],2.18,.47,.15,-.14),P([.8,.74],.62,.47,.17,.12),P([1.6,1.12],2.62,.6,.2,-.12),P([1.62,1.3],.78,.58,.185,.12),P([1.62,.62],.6,.62,.21,.12),P([1.58,.6],2.65,.42,.14,-.12),N(w[0][0],w[0][1],w[0][2],15,3),N(w[1][0],w[1][1],w[1][2],16,8),N(w[2][0],w[2][1],w[2][2],17,12);let I=(Z,F)=>{let G=new pr(Z);return G.anisotropy=16,G.minFilter=Je,G.colorSpace=F?cn:kn,G},U=new ze,z=[],D=[],W=[],V=[],K=180;for(let Z=0;Z<=K;Z++){let F=X(In,Ni,Z/K),G=Li(F)+.03;for(let $ of[-.05,G])z.push(F,$,-2.12),D.push((F-In)/(Ni-In),$/qa),W.push(0,0,1)}for(let Z=0;Z<K;Z++){let F=Z*2;V.push(F,F+2,F+3,F,F+3,F+1)}U.setAttribute("position",new he(z,3)),U.setAttribute("normal",new he(W,3)),U.setAttribute("uv",new he(D,2)),U.setIndex(V);let rt=new Me({uniforms:{...re,tA:{value:I(e,!0)},tB:{value:I(n,!1)},uPx:{value:new Bt(1/Ui,1/Br)}},vertexShader:"varying vec3 vP; varying vec2 vU; void main(){ vP=position; vU=uv; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vP; varying vec2 vU; uniform sampler2D tA,tB; uniform vec2 uPx; ${an} ${Di}
      void main(){ vec3 V=normalize(cameraPosition-vP),Ng=vec3(0.,0.,1.); vec3 al=texture(tA,vU).rgb; vec3 d=texture(tB,vU).rgb; float w=${(1/Ya).toFixed(7)};
        vec2 e=uPx*1.0; float hx=texture(tB,vU+vec2(e.x,0.)).b-texture(tB,vU-vec2(e.x,0.)).b,hy=texture(tB,vU+vec2(0.,e.y)).b-texture(tB,vU-vec2(0.,e.y)).b; float gls=smoothstep(.60,.78,d.b); float px=length(fwidth(vP));
        float g1=fbm(vP*vec3(5.,5.,1.),4),g2=fbm(vP*70.,3),st=fbm(vec3(vP.x*13.,vP.y*.8,3.),4);
        float tf=1.-.75*smoothstep(.0014,.006,px); vec3 N=vec3((d.rg-.5)*.17*gls*tf,0.)+vec3(-hx,-hy,0.)*.0026/(2.*w)*.62*(1.-.9*smoothstep(.0011,.0036,px)); float fd=1.-smoothstep(.002,.006,px); N.xy+=(vec2(vn(vP*420.),vn(vP*420.+9.))-.5)*.35*(1.-gls)*fd; N=normalize(vec3(N.xy,1.));
        al=mix(al*(.80+.40*g2),al,gls); float dirt=smoothstep(.42,.74,g1)*.5+smoothstep(.55,.12,vP.y)*.42; al=mix(al,vec3(.20,.17,.13),clamp(dirt*(.26+.34*g2),0.,.30)); al*=1.-smoothstep(.5,.75,st)*.18*smoothstep(1.2,2.7,vP.y); al=mix(al,vec3(.55,.53,.48),smoothstep(.60,.80,st)*smoothstep(.45,.7,g2)*.22); 
        float top=smoothstep(.16,.0,(2.5+.45*(1.-abs(mod(vP.x+2.85,1.35)/.675-1.)))-vP.y); al*=1.-top*.25;
        float r=mix(.88,.20+.34*g2+dirt*.35,gls); r=mix(r,.60,smoothstep(.0012,.0040,px)*gls); vec4 o=shadeStd(vP,N,Ng,V,al,r,0.,mix(.62,1.,smoothstep(.36,.72,d.b)),uLocal,mix(.35,1.1,smoothstep(.1,.5,V.z))); gl_FragColor=pack(o.rgb,o.a); }`});return new ye(U,rt)}var mn=(i,t,e)=>new k(i,t,e),id=`
void surf(vec3 p,vec3 n,float part,float e,out vec3 alb,out float rough,out float h,out float ao){
  vec3 q=vec3(p.x*1.6+part*13.,p.y*26.,p.z*26.); float w=fbm(vec3(p.x*2.,p.y*7.,p.z*7.)+part*5.,3); float g1=fbm(q+w*3.,4),g2=fbm(q*vec3(3.,4.5,4.5),3),ln=fbm(vec3(p.x*5.,p.y*190.,p.z*190.)+part,3);
  vec3 wd=mix(vec3(.155,.120,.085),vec3(.40,.315,.215),g1*.75+g2*.35-.05); wd*=.62+.7*ln; float gray=fbm(p*vec3(2.,9.,9.)+part*3.,4); wd=mix(wd,vec3(lum3(wd))*vec3(1.02,1.,.95),smoothstep(.35,.65,gray)*.65);
  float cr=smoothstep(.70,.80,fbm(vec3(p.x*1.1,p.y*42.,p.z*42.)+part*7.,3)); wd*=1.-.78*cr; h=ln*.0012+g2*.0010-cr*.0035;
  float c=fbm(vec3(p.x*4.2,p.y*16.,p.z*16.)+part*9.,5)*.80+(fbm(vec3(p.x*26.,p.y*80.,p.z*80.),3)-.5)*.42+(fbm(p*1.3+part*2.,2)-.5)*.35+e*.13; float bare=smoothstep(.475,.49,c),rim=smoothstep(.45,.475,c)*(1.-bare);
  vec3 gr=mix(vec3(.030,.115,.058),vec3(.085,.215,.115),fbm(p*vec3(7.,20.,20.)+4.,3)); gr=mix(gr,vec3(.26,.34,.24),smoothstep(.60,.8,g2)*.4); gr*=.85+.3*ln; gr=mix(gr,gr*1.5,rim*.6);
  float old=smoothstep(.60,.66,fbm(vec3(p.x*6.,p.y*30.,p.z*30.)+50.+part,4)); wd=mix(wd,vec3(.36,.39,.31)*(.7+.5*ln),old*.35);
  alb=mix(gr,wd,bare); alb*=1.-.38*smoothstep(.52,.49,c)*bare; h+=(1.-bare)*.0011; rough=mix(.48,.86,bare); ao=1.-cr*.5; alb*=.86+.25*vn(p*300.);
}`.replace("void surf",`float lum3(vec3 c){ return dot(c,vec3(.3,.6,.1)); }
void surf`);function rd(i){let t=new ns(Gt.wood),e=600,n=-1.98,s=1.02;Gs(t,1,mn(n,.405,-1.93),mn(s,.45,-1.6),e,.05,.35,1.5);let r=t.build(),o=new ns(Gt.wood);Gs(o,2,mn(n+.02,-.055,-.017),mn(s-.01,.055,.017),e,.05,.35,1.5),Gs(o,3,mn(n+.035,-.055,-.017),mn(s-.025,.055,.017),e,.05,.35,1.5);let l=o.build(),a=Or(Fr(i,r,id)),c=Or(Fr(i,l,id)),d=new vn;d.add(new ye(r,a));let m=l.attributes.position,u=l.attributes.normal,p=l.attributes.aPart,x=mn(0,0,0);for(let _=0;_<m.count;_++){let g=p.getX(_)>2.5?1:0,f=new ee().makeRotationX(-.16);x.fromBufferAttribute(m,_).applyMatrix4(f),m.setXYZ(_,x.x,x.y+(g?.755:.605),x.z-(g?2.035:2.012)),x.fromBufferAttribute(u,_).applyMatrix4(f),u.setXYZ(_,x.x,x.y,x.z)}return m.needsUpdate=u.needsUpdate=!0,l.computeBoundingSphere(),d.add(new ye(l,c)),d}function od(){return new Me({side:$e,uniforms:re,vertexShader:"attribute vec3 aCol; attribute vec4 aMat; varying vec3 vP,vN,vC,vO; varying vec4 vM; varying vec2 vU; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vO=position; vN=mat3(modelMatrix)*normal; vC=aCol; vM=aMat; vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vP,vN,vC,vO; varying vec4 vM; varying vec2 vU; ${an} ${Di}
      void main(){ vec3 V=normalize(cameraPosition-vP),N=normalize(vN); if(dot(N,V)<0.) N=-N; vec3 Ng=N; vec3 c=vC; float r=vM.x,m=vM.y,k=floor(vM.z+.5); float px=length(fwidth(vP)); float d=1.-smoothstep(.0015,.006,px);
        float a=fbm(vO*22.,3),b=mix(.5,fbm(vO*95.,3),d); vec3 rust=mix(vec3(.13,.052,.020),vec3(.27,.125,.045),b);
        if(k<.5){ float t=smoothstep(.66,.73,a*.6+b*.4)*.6; c=mix(c,rust*.6,t); r=mix(r+.14*a,.9,t); c=mix(c,vec3(.15,.12,.09),smoothstep(.45,.80,a)*.10+max(N.y,0.)*.06); }
        else if(k<1.5){ float t=smoothstep(.50,.66,a*.55+b*.45)*.85; c=mix(c,rust*.8,t); m=mix(m,.1,t); r=mix(r+b*.15,.85,t); }
        else if(k<2.5){ c*=.75+.5*b; c=mix(c,vec3(.20,.16,.115),smoothstep(.35,.7,a)*.45); if(vM.w>.5){ float s=abs(fract(vU.y*62.)-.5),e=abs(fract(vU.x*8.)-.5); float g=smoothstep(.10,.2,s)*smoothstep(.08,.16,e); c*=.45+.55*g; } }
        else if(k<3.5){ c*=.68+.55*a; c=mix(c,c*.45,smoothstep(.55,.7,b)*.6); r+=.2*b; }
        else if(k<4.5){ vec2 q=fract(vU*vec2(10.,6.))-.5; c*=.7+.6*smoothstep(.5,.1,length(q)); }
        else if(k<5.5){ c=rust*(.7+.8*a); }
        else if(k<6.5){ float g=fbm(vec3(vO.x*30.,vO.y*1.4,vO.z*30.),4),g2=fbm(vec3(vO.x*110.,vO.y*3.,vO.z*110.),3); c*=.45+.75*g+.35*g2; c*=1.-.6*smoothstep(.66,.74,g2); c=mix(c,vec3(.05,.042,.035),smoothstep(1.4,.0,vO.y)*.5); N=normalize(N+(vec3(g2,0.,g)-.5)*.5); }
        N=normalize(N+(vec3(vn(vO*300.),vn(vO*300.+7.),vn(vO*300.+13.))-.5)*.22*d*(k>2.5&&k<3.5?1.6:.5));
        float lc=step(.5,uLocal)*step(-2.6,vP.x)*step(vP.x,2.6)*step(vP.z,.3)*step(-2.2,vP.z); vec4 o=shadeStd(vP,N,Ng,V,c,clamp(r,.08,1.),m,1.,lc,1.); gl_FragColor=pack(o.rgb,o.a); }`})}var sd=i=>i*i*(3-2*i);function ad(){let i=new Mn,t=[.016,.015,.015],e=[.3,0,0],n=[.5,.47,.42],s=[.3,1,1],r=[.03,.027,.025],o=[.85,0,2],l=[.33,.3,.27],a=[.45,.8,1],c=(w,I,U,z,D,W=0)=>Array.from({length:D+1},(V,K)=>{let rt=X(U,z,K/D);return[w[0]+Math.cos(rt)*I,w[1]+Math.sin(rt)*I,W]}),d=[.6,.352],m=[-.53,.352],u=[-.07,.285],p=Math.PI/180;function x(w,I){let U=(V,K,rt,ut,Z,F=1,G)=>{i.grid(72,rt,(Q,et)=>{let pt=Q*2*Math.PI,Rt=et*2*Math.PI,ot=Math.cos(Rt)*K,Et=Math.sin(Rt)*K*F;return{p:[w[0]+Math.cos(pt)*(V+ot),w[1]+Math.sin(pt)*(V+ot),Et],n:[Math.cos(pt)*Math.cos(Rt),Math.sin(pt)*Math.cos(Rt),Math.sin(Rt)],c:ut,u:[et,Q*2.1],m:Z}})};U(.3335,.0185,12,r,[.85,0,2,1],1),U(.313,.0085,8,[.4,.34,.28],[.42,.9,1],1.7);let z=I?.017:.03,D=I?.032:.036;i.tube([[w[0],w[1],-.055],[w[0],w[1],-D],[w[0],w[1],-D+.001],[w[0],w[1],-D+.006],[w[0],w[1],-D+.007],[w[0],w[1],D-.007],[w[0],w[1],D-.006],[w[0],w[1],D-.001],[w[0],w[1],D],[w[0],w[1],.055]],V=>{let K=Math.round(V*9);return[.008,.008,z+.008,z+.008,z*.75,z*.75,z+.008,z+.008,.008,.008][K]},12,l,[.5,.7,1]);for(let V of[-1,1])i.tube([[w[0],w[1],V*.055],[w[0],w[1],V*.072]],.0095,6,l,[.5,.8,1],!0);let W=36;for(let V=0;V<W;V++){let K=V%2?1:-1,rt=Math.floor(V/2)%2?1:-1,ut=V/W*2*Math.PI,Z=ut+rt*1.05;i.tube([[w[0]+Math.cos(Z)*(z+.004),w[1]+Math.sin(Z)*(z+.004),K*D*.95],[w[0]+Math.cos(ut)*.307,w[1]+Math.sin(ut)*.307,K*.003]],.0015,4,[.42,.38,.33],[.45,.9,1])}i.tube([[w[0]+Math.cos(-1.2)*.306,w[1]+Math.sin(-1.2)*.306,0],[w[0]+Math.cos(-1.2)*.272,w[1]+Math.sin(-1.2)*.272,0]],.003,6,l,a,!0)}function _(w,I,U,z,D){for(let V of[0,1])i.grid(40,6,(K,rt)=>{let ut=X(I,U,K),Z=rt*2-1,F=-Math.pow(Math.abs(Z),2.2)*.016-V*.0014,G=z+F,$=Math.sign(Z)*Math.pow(Math.abs(Z),1.3)*.8,Q=Math.hypot(1,$),et=V?-1:1,pt=w===m&&ut>172*p;return{p:[w[0]+Math.cos(ut)*G,w[1]+Math.sin(ut)*G,Z*D],n:[et*Math.cos(ut)/Q,et*Math.sin(ut)/Q,et*$/Q],c:pt?[.42,.39,.35]:t,m:pt?[.42,.85,1]:[.26,0,0]}})}let g=(w,I,U=.004,z=t,D=e,W=6)=>i.tube([w,I],U,W,z,D,!0);x(m,!1),_(m,48*p,206*p,.378,.029);for(let w of[-1,1])g([m[0],m[1],w*.062],[m[0]+Math.cos(196*p)*.372,m[1]+Math.sin(196*p)*.372,w*.027],.0026,l,a),g([m[0],m[1],w*.062],[m[0]+Math.cos(150*p)*.372,m[1]+Math.sin(150*p)*.372,w*.027],.0026,l,a);let f=[-.265,.775],y=[.397,.672],T=[.338,.822],E=(w,I,U,z=12)=>i.tube([[w[0],w[1],0],[I[0],I[1],0]],U,z,t,e,!0);E(u,f,.015),E([-.258,.752],[.352,.786],.014),E(u,[.388,.695],.0158),E(y,T,.0185),g([u[0],u[1],-.036],[u[0],u[1],.036],.023,t,e,14);for(let w of[y,T])i.tube([[w[0],w[1],0],[w[0]-.006,w[1]+.015,0]],.0225,14,n,s,!0);for(let w of[-1,1])i.tube([[-.258,.752,w*.012],[-.3,.69,w*.034],[m[0],m[1],w*.06]],.0072,8,t,e),i.tube([[u[0],u[1],w*.022],[-.2,.302,w*.04],[m[0],m[1],w*.06]],.0088,8,t,e);i.tube([[f[0],f[1],0],[-.303,.868,0]],.0125,10,n,s),i.tube([[f[0]+.003,f[1]-.02,0],[f[0],f[1]+.004,0]],.0185,12,n,s,!0);let R=-.33,M=.925,h=[.046,.02,.011];i.grid(22,14,(w,I)=>{let U=w,z=I*2-1,D=X(.104,.021,sd(Re((U-.2)/.55)))*Math.pow(Math.min(1,U/.2+.001),.42)*(U>.93?Math.sqrt(Math.max(.03,(1-U)/.07)):1),W=z*1.95,V=Math.cos(Math.min(Math.abs(W),1.571)),K=Math.sin(Math.min(Math.abs(W),1.571))*Math.sign(W),rt=Math.max(0,Math.abs(W)-1.571)*(.05+.07*sd(Re(U/.5))),ut=R-.135+U*.285,Z=M+.016*Math.cos((U-.02)*4.6)+V*.034-.01-rt-(U>.9?(U-.9)*.1:0)-.008;return{p:[ut,Z,K*D],n:(()=>{let F=[U<.06?-.8:U>.93?.8:0,Math.max(.15,V),K*.95],G=Math.hypot(...F);return F.map($=>$/G)})(),c:h,m:[.38,0,3]}});for(let w of[-1,1]){let I=[];for(let z=0;z<=60;z++){let D=z/60*5*2*Math.PI;I.push([R-.098+Math.cos(D)*.017,M-.062+z/60*.056,w*.066+Math.sin(D)*.017])}i.tube(I,.003,5,l,a),g([R-.098,M-.063,w*.066],[-.3,.868,w*.012],.0045,l,a),g([-.3,.868,w*.012],[R+.135,M-.012,w*.01],.004,l,a)}g([R-.098,M-.063,-.075],[R-.098,M-.063,.075],.0045,l,a);{let I=[[-.29,.758,-.052],[-.6,.758,-.06],[-.735,.758,-.056],[-.75,.758,0],[-.735,.758,.056],[-.6,.758,.06],[-.29,.758,.052]];i.tube(I,.0048,6,t,e);for(let U of[-.022,.022])g([-.285,.758,U],[-.745,.758,U],.0036);for(let U of[-.31,-.46,-.61])g([U,.758,-.055],[U,.758,.055],.0036);for(let U of[-1,1])g([-.66,.758,U*.058],[m[0],m[1]+.012,U*.066],.0042),g([-.4,.758,U*.057],[m[0]+.01,m[1]+.012,U*.066],.004),g([-.29,.758,U*.05],[-.272,.735,U*.014],.004);i.tube([[-.42,.758+.012,-.035],[-.66,.758+.016,-.03],[-.67,.758+.016,.03],[-.42,.758+.012,.035]],.003,5,l,a)}{let w=186*p,I=[m[0]+Math.cos(w)*.384,m[1]+Math.sin(w)*.384+.02,0];g(I,[I[0]-.01,I[1]-.001,0],.0245,[.3,.28,.25],a,18);let U=i.v([I[0]-.0115,I[1],0],[-1,0,0],[.42,.012,.01],[.5,.5],[.15,0,4]),z=i.count;for(let D=0;D<=18;D++){let W=D/18*2*Math.PI;i.v([I[0]-.0108,I[1]+Math.sin(W)*.0215,Math.cos(W)*.0215],[-1,0,0],[.42,.012,.01],[Math.cos(W)*.5+.5,Math.sin(W)*.5+.5],[.15,0,4])}for(let D=0;D<18;D++)i.tri(U,z+D,z+D+1)}{i.grid(88,1,(D,W,V)=>{let K=D*2*Math.PI,rt=W?V%2?.09:.0945:.074;return{p:[u[0]+Math.cos(K)*rt,u[1]+Math.sin(K)*rt,.044],n:[0,0,1],c:l,m:a}});for(let D=0;D<5;D++){let W=D/5*2*Math.PI+.3;g([u[0]+Math.cos(W)*.015,u[1]+Math.sin(W)*.015,.044],[u[0]+Math.cos(W)*.078,u[1]+Math.sin(W)*.078,.044],.006,l,a)}let U=-100*p;for(let D of[-1,1]){let W=D>0?U+Math.PI:U,V=[u[0]+Math.cos(W)*.168,u[1]+Math.sin(W)*.168];i.tube([[u[0],u[1],D*.058],[X(u[0],V[0],.5),X(u[1],V[1],.5),D*.062],[V[0],V[1],D*.066]],rt=>X(.0135,.0095,rt),8,l,a,!0),g([u[0],u[1],D*.036],[u[0],u[1],D*.068],.016,l,a,10);let K=D*.118;for(let rt of[-1,1])i.grid(1,1,(ut,Z)=>({p:[V[0]+rt*.031+0,V[1]+(Z-.5)*.022,K+(ut-.5)*.088],n:[rt,0,0],c:r,m:o}));for(let rt of[-1,1])i.grid(1,1,(ut,Z)=>({p:[V[0]+rt*X(.012,.031,Z),V[1]+.011,K+(ut-.5)*.088],n:[0,1,0],c:r,m:o})),i.grid(1,1,(ut,Z)=>({p:[V[0]+rt*X(.012,.031,Z),V[1]-.011,K+(ut-.5)*.088],n:[0,-1,0],c:r,m:o}));g([V[0],V[1],D*.07],[V[0],V[1],D*.165],.008,l,a,8)}let z=.036;i.tube([[u[0]-.005,u[1]+.092,.044],[m[0],m[1]+z,.044]],.0042,4,[.1,.075,.055],[.6,.5,1]),i.tube([[u[0]-.005,u[1]-.092,.044],[X(u[0],m[0],.5),X(u[1]-.092,m[1]-z,.5)-.008,.044],[m[0],m[1]-z,.044]],.0042,4,[.1,.075,.055],[.6,.5,1]),i.tube(c(m,z,Math.PI/2,1.5*Math.PI,8,.044),.0042,4,[.1,.075,.055],[.6,.5,1])}let v=i.count;x(d,!0),_(d,32*p,205*p,.378,.028);for(let w of[-1,1])for(let I of[60,192])g([d[0],d[1],w*.058],[d[0]+Math.cos(I*p)*.372,d[1]+Math.sin(I*p)*.372,w*.026],.0026,l,a);for(let w of[-1,1])i.tube([[.403,.664,w*.018],[.412,.64,w*.046],[.455,.53,w*.05],[.512,.425,w*.052],[.56,.372,w*.054],[d[0],d[1],w*.056]],I=>X(.0125,.0078,I),10,t,e);i.tube([[.403,.664,-.05],[.403,.668,0],[.403,.664,.05]],.014,10,t,e,!0),i.tube([[T[0],T[1],0],[.302,.912,0],[.299,.925,0]],.0112,10,n,s),i.tube([[.299,.915,0],[.335,.955,0]],.0125,10,n,s,!0),i.tube([[.335,.955,-.022],[.335,.955,.022]],.017,12,n,s,!0);for(let w of[-1,1]){let I=[[.335,.955,0],[.35,.962,.05],[.375,.985,.115],[.365,1.008,.175],[.31,1.018,.225],[.235,1.012,.252],[.165,.998,.262],[.085,.98,.266]].map(D=>[D[0],D[1],D[2]*w]),U=new _i(I.map(D=>mn(...D)));i.tube(U.getPoints(28).map(D=>D.toArray()),.011,10,n,s,!0);let z=[];for(let D=0;D<=8;D++)z.push(U.getPoint(X(.8,1.012,D/8)).toArray());i.tube(z,D=>.0158+(D>.9?.002:0)+Math.sin(D*60)*6e-4,12,[.045,.032,.026],[.6,0,2],!0)}{let w=[[.335,.938,-.03],[.385,.955,-.115],[.36,.968,-.19],[.3,.972,-.235],[.22,.968,-.255]];i.tube(w,.0042,6,n,s),i.tube([[.385,.955,-.11],[.42,.8,-.03],[.425,.7,-.03]],.003,5,n,s)}{let w=[.3,1.035,.218];i.grid(16,6,(I,U)=>{let z=I*2*Math.PI,D=U*Math.PI/2,W=.026;return{p:[w[0]+Math.cos(z)*Math.sin(D)*W,w[1]+Math.cos(D)*W*.8,w[2]+Math.sin(z)*Math.sin(D)*W],n:[Math.cos(z)*Math.sin(D),Math.cos(D),Math.sin(z)*Math.sin(D)],c:[.6,.57,.52],m:[.18,1,1]}})}{let w=mn(-.3746,.9272,0).normalize(),I=mn(.5397,.3277,0),U=new Ve().setFromAxisAngle(w,.17),z=mn(0,0,0);for(let D=v;D<i.count;D++)z.set(i.p[D*3],i.p[D*3+1],i.p[D*3+2]).sub(I).applyQuaternion(U).add(I),i.p[D*3]=z.x,i.p[D*3+1]=z.y,i.p[D*3+2]=z.z,z.set(i.n[D*3],i.n[D*3+1],i.n[D*3+2]).applyQuaternion(U),i.n[D*3]=z.x,i.n[D*3+1]=z.y,i.n[D*3+2]=z.z}let S=i.build(),b=12*p,P=35*p,N=new ee().makeBasis(mn(0,0,-1),mn(Math.sin(b),Math.cos(b),0),mn(Math.cos(b),-Math.sin(b),0));return N.premultiply(new ee().makeRotationY(P)),N.setPosition(1.685,.002,-.86),S.applyMatrix4(N),S}function ld(){let i=new Mn,t=Ye(9),e=[.27,.205,.14],n=[-41,-16,9,34,59,84,109,134,159,184,209],s=[];for(let r of n){let o=(t()-.5)*.22,l=(t()-.5)*.16,a=6.5+(t()-.5)*.2,c=r>60,d=x=>[r+o*x,-.2+(a+.2)*x,-3.4+l*x],m=c?3:12;i.tube(Array.from({length:m+1},(x,_)=>d(_/m)),x=>X(.125,.085,x)*(1+.02*Math.sin(x*40)),c?6:12,e,[.85,0,6],!0);let u=d(1),p=[];for(let[x,_]of[[-.28,-1],[-.28,1],[-.75,-1],[-.75,1]].slice(0,4)){let g=u[1]+x,f=X(0,1,g/a),y=u[2]+_*.19;i.tube([[u[0],g-.05,u[2]+_*.07],[u[0],g-.05,y],[u[0],g+.02,y]],.01,5,[.1,.07,.05],[.8,.3,5]),i.tube([[u[0],g+.01,y],[u[0],g+.03,y],[u[0],g+.065,y],[u[0],g+.1,y],[u[0],g+.115,y]],T=>[.02,.036,.026,.032,.015][Math.round(T*4)],c?5:10,[.62,.62,.58],[.25,0,7],!0),p.push([u[0],g+.075,y])}s.push(p)}for(let r=0;r<n.length-1;r++)for(let o=0;o<4;o++){let l=s[r][o],a=s[r+1][o],c=[.62,.7,.78,.66][o]+(t()-.5)*.12,d=28;i.tube(Array.from({length:d+1},(m,u)=>{let p=u/d;return[X(l[0],a[0],p),X(l[1],a[1],p)-c*4*p*(1-p),X(l[2],a[2],p)]}),.0052,4,[.035,.033,.033],[.6,.3,7])}return i.build()}var is=20,ss=-7,zr=13,qs=Gt.map,kr=qs/2,Ux=`${an}
// signed: >0 inside the puddle
float puddle(vec2 p){ vec2 q=(p-vec2(.6,1.6))/vec2(1.74,.73); float a=atan(q.y,q.x); float r=length(q); float n=(fbm(vec3(p*1.5,2.),3)-.5)*.62+(fbm(vec3(p*5.,4.),3)-.5)*.26; return 1.-r+n; }
float small(vec2 p){ float d=-9.; d=max(d,1.-length((p-vec2(-4.6,2.7))/vec2(.8,.28))); d=max(d,1.-length((p-vec2(4.4,3.2))/vec2(1.1,.35))); d=max(d,1.-length((p-vec2(-9.4,3.4))/vec2(1.3,.36))); d=max(d,1.-length((p-vec2(8.2,5.9))/vec2(1.6,.5))); d=max(d,1.-length((p-vec2(1.9,6.9))/vec2(1.2,.4))); d=max(d,1.-length((p-vec2(-7.6,5.6))/vec2(1.5,.5))); d=max(d,1.-length((p-vec2(12.5,3.1))/vec2(1.9,.4))); d=max(d,1.-length((p-vec2(15.,6.4))/vec2(1.4,.6))); d=max(d,1.-length((p-vec2(5.6,1.35))/vec2(.8,.22))); return d+(fbm(vec3(p*1.9,9.),4)-.5)*1.0; }
void ground(vec2 p,out float h,out vec4 A,out vec4 B){ // A: road, wet, patch tone, crack   B: grass, mud, joint, dry
  float e0=2.0+(fbm(vec3(p.x*.8,1.,0.),3)-.5)*.42+(fbm(vec3(p*4.,3.),4)-.5)*.34+.52*exp(-pow((p.x-.6)/1.9,4.)), e1=8.+(fbm(vec3(p.x*.7,5.,0.),3)-.5)*.6+(fbm(vec3(p*4.,8.),4)-.5)*.30; float road=smoothstep(-.02,.035,min(p.y-e0,e1-p.y));
  float n1=fbm(vec3(p*.55,1.),4),n2=fbm(vec3(p*2.3,5.),4),n3=fbm(vec3(p*9.,7.),4);
  float pd=puddle(p),sm=small(p);
  float soil=-.030+(n1-.5)*.055+(n2-.5)*.030+(n3-.5)*.016; float verge=smoothstep(.8,.1,p.y); soil=mix(soil,-.012+(n2-.5)*.03+(n3-.5)*.014,verge); if(p.y>8.) soil=.02+(n1-.5)*.12+(n2-.5)*.05;
  float cr=(p.y-5.)/3.; float asph=.012+.030*(1.-cr*cr)+(n1-.5)*.040+(n2-.5)*.009-exp(-pow((p.y-3.5)/.35,2.))*.010-exp(-pow((p.y-5.3)/.35,2.))*.008;
  // patches laid over older asphalt
  float tone=.5,joint=0.; { vec2 q=p*vec2(.42,.62)+vec2(n2,n1)*.16; vec2 c=floor(q); vec3 r=h32(c+3.); vec2 f=abs(fract(q)-.5)*2.; float ed=1.-max(f.x*(1.05+.3*r.x),f.y*(1.05+.4*r.y)); float on=step(.58,r.z)*smoothstep(-.005,.02,ed+(n3-.5)*.05); tone=mix(.42+.26*(n1-.3),r.x*.75+.05,on); joint=step(.58,r.z)*smoothstep(.030,.006,abs(ed+(n3-.5)*.05)); asph+=on*.006; }
  // cracks: long ones and crazed areas
  vec2 w=p+(vec2(fbm(vec3(p*2.2,11.),3),fbm(vec3(p*2.2,12.),3))-.5)*.42+(vec2(fbm(vec3(p*9.,11.),2),fbm(vec3(p*9.,12.),2))-.5)*.10; vec4 v=worley(vec3(w*.62,.5)); float c1=smoothstep(.011,.001,v.y-v.x)*smoothstep(.40,.56,fbm(vec3(p*.8,14.),3)); vec4 v2=worley(vec3(w*3.6,.5)); float al=smoothstep(.52,.64,fbm(vec3(p*.7,21.),3)); float c2=smoothstep(.040,.006,v2.y-v2.x)*al; float ck=max(c1*smoothstep(.35,.5,n1+.1),c2);
  float pot=smoothstep(.10,.5,sm)*.045; asph-=pot; asph-=ck*.0015; float edgeDip=smoothstep(.45,.0,min(p.y-e0,e1-p.y))*.018; asph-=edgeDip;
  h=mix(soil,asph,road); h=mix(h,-.098+(n3-.5)*.03,smoothstep(-.22,.42,pd)*mix(1.,.7,road)); h-=smoothstep(-.5,.0,pd)*.010; if(p.y<e0+.3) h-=smoothstep(.0,.6,sm)*.03*(1.-road);
  float slab=smoothstep(.10,-.05,max(abs(p.x)-2.72,max(p.y-.12,-2.35-p.y))); h=mix(h,-.06,slab);
  float dw=h-(${Pi.toFixed(3)}); float wet=smoothstep(.040,.004,dw); float film=clamp(-.93+2.4*(fbm(vec3(p*vec2(.42,.95),31.),5)+(n3-.5)*.12-(tone-.4)*.16-(asph-.03)*2.2),0.,1.); film*=1.-.85*exp(-pow((p.x-.6)/2.9,4.)-pow((p.y-2.5)/.75,2.)); wet=max(wet*(1.-road*.4),film*road); wet=max(wet,smoothstep(.02,.25,sm)); wet=max(wet,smoothstep(.55,.7,n1+(n3-.5)*.2)*.45*(1.-road));
  float gr=smoothstep(.40,.60,fbm(vec3(p*1.7,41.),4)+(verge-.4)*.32-smoothstep(.7,1.4,p.y)*.35+(p.y>8.?.45:0.)+smoothstep(-1.,-4.,p.y)*.4)*(1.-road)*smoothstep(.0,.03,dw)*(1.-slab); float mud=smoothstep(.40,.62,fbm(vec3(p*1.1,51.),4)+smoothstep(1.2,.3,p.y)*.12);
  A=vec4(road,clamp(wet,0.,1.),tone,ck); B=vec4(gr,mud,joint,sm); }`,cd=`${an}
vec3 wr(vec3 i,float n){ return vec3(mod(i.xy,n),i.z); }
float tvn(vec2 p,float n,float z){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h13(wr(vec3(i,z),n)),h13(wr(vec3(i+vec2(1,0),z),n)),f.x),mix(h13(wr(vec3(i+vec2(0,1),z),n)),h13(wr(vec3(i+vec2(1,1),z),n)),f.x),f.y); }
float tf(vec2 u,float n,int o,float z){ float s=0.,a=.5,w=0.; for(int i=0;i<o;i++){ s+=a*tvn(u*n,n,z+float(i)*3.); w+=a; a*=.5; n*=2.; } return s/w; }
// stones: returns height above bed, id
vec4 stones(vec2 u,float n,float z,float fill,vec2 sz){ vec2 p=u*n,i=floor(p),f=p-i; float best=-1.; vec3 id=vec3(0.); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec3 r=h33(wr(vec3(i+g,z),n)),r2=h33(wr(vec3(i+g,z+31.),n)); if(r2.z>fill) continue; vec2 d=g+.15+.7*r.xy-f; float a=r.z*6.283; d=mat2(cos(a),sin(a),-sin(a),cos(a))*d; d.x*=1.+.7*r2.x; float an=atan(d.y,d.x); float R=mix(sz.x,sz.y,r2.y*r2.y)*(1.+.13*sin(an*3.+r.x*20.)+.08*sin(an*5.+r.y*20.)); float q=1.-dot(d,d)/(R*R); if(q>0.){ float h=pow(q,.42)*R*(.55+.4*r2.x); if(h>best){best=h;id=vec3(r2.x,r.y,r.x);} } } return vec4(max(best,0.)/n,id); }
void gravel(vec2 u,out vec3 c,out float h,out float r){ float d1=tf(u,6.,5,1.),d2=tf(u,90.,4,2.),d3=tf(u,360.,2,3.); c=mix(vec3(.105,.085,.066),vec3(.215,.176,.136),d1*.6+d2*.5)*(.72+.5*d3); h=(d1-.5)*.016+(d2-.5)*.0060+(d3-.5)*.0016; r=.9;
  vec4 s; for(int k=0;k<4;k++){ s=k==0?stones(u,150.,5.,.75,vec2(.22,.5)):k==1?stones(u,84.,6.,.62,vec2(.2,.5)):k==2?stones(u,44.,7.,.62,vec2(.22,.50)):stones(u,24.,8.,.40,vec2(.2,.46)); if(s.x>0.){ float sh=s.x*2.*.62; float b=h*.5-.0008; float top=b+sh; if(top>h){ vec3 sc=mix(vec3(.13,.112,.098),vec3(.38,.33,.275),s.y*s.y); sc=mix(sc,vec3(.25,.145,.095),step(.80,s.z)*.7); sc=mix(sc,vec3(.40,.37,.33),step(.90,s.w)*.8); sc*=.78+.44*d3; float ed=smoothstep(.0,.0022,top-h); c=mix(c*.55,sc,ed); h=top; r=.74; } } } }
void asphalt(vec2 u,out vec3 c,out float h,out float r){ float d1=tf(u,5.,5,11.),d2=tf(u,70.,4,12.),d3=tf(u,420.,2,13.); c=vec3(.034,.033,.034)*(.75+.5*d2)*(.75+.5*d3); h=(d2-.5)*.0034+(d3-.5)*.0010; r=.82; for(int k=0;k<3;k++){ vec4 s=k==0?stones(u,330.,15.,.85,vec2(.25,.5)):k==1?stones(u,190.,16.,.85,vec2(.25,.52)):stones(u,115.,17.,.55,vec2(.2,.45)); if(s.x>0.){ float top=-.0012+s.x*1.05+(d2-.5)*.002; if(top>h){ vec3 sc=mix(vec3(.055,.053,.052),vec3(.19,.178,.165),s.y*s.y); sc=mix(sc,vec3(.16,.115,.085),step(.86,s.z)*.6); float bare=smoothstep(.25,.7,s.w+d1*.5-.2); c=mix(c,sc*(.8+.4*d3),bare*smoothstep(.0,.0008,top-h)); h=top; r=.78; } } } }`;function hd(i){let t={depthBuffer:!1,type:we,minFilter:Je,magFilter:Se,generateMipmaps:!0,anisotropy:8,wrapS:bs,wrapT:En},e=new ue(qs,kr,{...t,count:3}),n={glslVersion:Pr},s=new Me({...n,depthTest:!1,vertexShader:"out vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`in vec2 vUv; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1; layout(location=2) out vec4 o2; ${Ux}
    void main(){ vec2 p=vec2(mix(-${is}.,${is}.,vUv.x),mix(${ss}.,${zr}.,vUv.y)); float h; vec4 A,B; ground(p,h,A,B); o0=vec4(h,A.x,A.y,A.w); o1=vec4(A.z,B.x,B.y,B.z); o2=vec4(fbm(vec3(p*.9,2.),3),fbm(vec3(p*vec2(.5,2.2),7.),4),fbm(vec3(p*3.2,1.),3),fbm(vec3(p*3.2,8.),3)); }`});ke(i,s,e);let r=S=>Math.max(0,S-Math.log2(5120/qs)).toFixed(2),o=1600,l=800,a=new ue(o,l,{type:Fe,depthBuffer:!1});ke(i,qe(`uniform sampler2D t,u; void main(){ gl_FragColor=vec4(textureLod(t,vUv,${r(1.6)}).r,textureLod(t,vUv,${r(2)}).g,textureLod(u,vUv,${r(2)}).g,textureLod(t,vUv,${r(2)}).b); }`,{t:{value:e.textures[0]},u:{value:e.textures[1]}}),a);let c=new Float32Array(o*l*4);i.readRenderTargetPixels(a,0,0,o,l,c),a.dispose();let d=(S,b,P=0)=>{let N=(S+is)/(2*is);N=Math.abs((N%2+2)%2),N>1&&(N=2-N);let w=Re(N*o-.5,0,o-1.001),I=Re((b-ss)/(zr-ss)*l-.5,0,l-1.001),U=w|0,z=I|0,D=w-U,W=I-z,V=(K,rt)=>c[(rt*o+K)*4+P];return X(X(V(U,z),V(U+1,z),D),X(V(U,z+1),V(U+1,z+1),D),W)},m=Gt.tile,u={};for(let S of["gravel","asphalt"]){let b=new ue(m,m,{...t,type:Ke,wrapS:Tn,wrapT:Tn,anisotropy:16}),P=new ue(m,m,{...t,wrapS:Tn,wrapT:Tn,anisotropy:16});ke(i,qe(`${cd} void main(){ vec3 c; float h,r; ${S}(vUv,c,h,r); gl_FragColor=vec4(sqrt(c),r); }`),b),ke(i,qe(`${cd} void main(){ vec3 c; float h,h1,h2,r; ${S}(vUv,c,h,r); ${S}(vUv+vec2(${1/m},0.),c,h1,r); ${S}(vUv+vec2(0.,${1/m}),c,h2,r); float e=1.6/${m}.; vec2 s=vec2(h1-h,h2-h)/e; float l=length(s); s*=min(1.,2.2/max(l,1e-4)); gl_FragColor=vec4(s,h*20.,1.); }`),P),u[S]=[b.texture,P.texture]}let p=(S,b,P)=>{let N=[S],w=S;for(;w<b;)w=Math.min(b,w+P(w)),b-w<P(w)*.3&&(w=b),N.push(w);return N},x=p(-420,420,S=>{let b=Math.max(0,Math.abs(S)-9);return .06*Gt.mesh+b*.035}),_=p(-140,420,S=>S<-7?.3+(-7-S)*.12:S>9?.08+(S-9)*.12:S>-.5&&S<3.2?.035*Gt.mesh:.1*Gt.mesh),g=x.length,f=_.length,y=new Float32Array(g*f*3),T=0;for(let S of _)for(let b of x){let P=Re(S,ss+.05,zr-.05);y[T++]=b,y[T++]=d(b,P)+(S>12?-Math.min(.35,(S-12)*.02):0),y[T++]=S}let E=new Uint32Array((g-1)*(f-1)*6);T=0;for(let S=0;S<f-1;S++)for(let b=0;b<g-1;b++){let P=S*g+b,N=P+g;E[T++]=P,E[T++]=N,E[T++]=P+1,E[T++]=P+1,E[T++]=N,E[T++]=N+1}let R=new ze;R.setAttribute("position",new un(y,3)),R.setIndex(new un(E,1)),R.computeBoundingSphere();let M={...re,tM0:{value:e.textures[0]},tM1:{value:e.textures[1]},tM2:{value:e.textures[2]},tGc:{value:u.gravel[0]},tGn:{value:u.gravel[1]},tAc:{value:u.asphalt[0]},tAn:{value:u.asphalt[1]},tRefl:{value:null},mRefl:{value:new ee},uReflOn:{value:0}},h=new Me({uniforms:M,vertexShader:"varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vP; uniform sampler2D tM0,tM1,tM2,tGc,tGn,tAc,tAn,tRefl; uniform mat4 mRefl; uniform float uReflOn; ${an} ${Di}
    vec2 muv(vec2 p){ return vec2((p.x+${is}.)/${2*is}.,(p.y-(${ss}.))/${zr-ss}.); }
    vec3 un(vec3 c){ return c/max(1.-max(c.r,max(c.g,c.b)),.004); }
    vec3 mirror(vec3 P,vec2 n,float blur){ vec4 q=mRefl*vec4(P,1.); vec2 u=q.xy/q.w; u+=n*vec2(.5,1.)*min(1.,2.2/q.w); vec3 s=vec3(0.); float a=ign(gl_FragCoord.xy)-.5; if(blur<.012) return un(textureLod(tRefl,u,0.).rgb); float w=0.; for(int i=-3;i<=3;i++){ float t=(float(i)+a)/3.; float k=1.-t*t*.7; vec2 o=vec2(fract(a*7.3+float(i)*.618)-.5,t)*blur*vec2(.35,1.); s+=un(textureLod(tRefl,clamp(u+o,vec2(.002),vec2(.998)),clamp(log2(blur*260.),0.,5.)).rgb)*k; w+=k; } return s/w; }
    void main(){ vec2 p=vP.xz; vec3 V=cameraPosition-vP; float dist=length(V); V/=dist; vec2 mu=muv(p); vec4 A=texture(tM0,mu),B=texture(tM1,mu),C=texture(tM2,mu); float road=A.g,wet=A.b,ck=A.a,tone=B.r,gr=B.g,mud=B.b,joint=B.a;
      if(p.y>12.8||p.y<-6.9){ road=0.; ck=0.; joint=0.; wet=.3; gr=.8; }
      vec2 e=vec2(1./${qs}.,0.); float lod=max(0.,log2(length(fwidth(mu*vec2(${qs}.,${kr}.))))); float el=exp2(max(lod-.5,0.)); float hx=texture(tM0,mu+e.xy*el).r-texture(tM0,mu-e.xy*el).r,hz=texture(tM0,mu+vec2(0.,1./${kr}.)*el).r-texture(tM0,mu-vec2(0.,1./${kr}.)*el).r; vec2 sl=vec2(hx/(2.*el*${(2*is/qs).toFixed(6)}),hz/(2.*el*${((zr-ss)/kr).toFixed(6)})); if(p.y>12.8||p.y<-6.9) sl=vec2(0.);
      vec2 t=p/1.6; vec2 t2=mat2(.8,.6,-.6,.8)*p/1.6*1.37+.37; float mixr=smoothstep(.42,.58,vn(vec3(p*1.7,3.)));
      vec4 gc=texture(tGc,t),gn=texture(tGn,t),g2=texture(tGc,t2),gm=texture(tGn,t2); gm.xy=vec2(.8*gm.x+.6*gm.y,-.6*gm.x+.8*gm.y); gc=mix(gc,g2,mixr); gn=mix(gn,gm,mixr);
      vec4 ac=texture(tAc,t),an=texture(tAn,t),a2=texture(tAc,t2),am=texture(tAn,t2); am.xy=vec2(.8*am.x+.6*am.y,-.6*am.x+.8*am.y); ac=mix(ac,a2,mixr); an=mix(an,am,mixr);
      float hd=mix(gn.b,an.b*1.6,road)*.05; 
      vec3 gcol=gc.rgb*gc.rgb; vec3 dirt=vec3(.112,.082,.056)*(.6+.8*gn.b*.6+.5*vn(vec3(p*60.,1.))); gcol=mix(gcol,dirt*1.25,mud*.42*smoothstep(.35,-.1,gn.b)); float big=C.r; gcol*=(.75+.5*big)*1.75; gcol=mix(gcol,gcol*vec3(.72,.86,.52),gr*.65);
      vec3 acol=ac.rgb*ac.rgb*mix(3.6,6.2,tone)*(.78+.44*big)*vec3(.95,1.07,.98); acol=mix(acol,vec3(.030),joint*.34); acol=mix(acol,mix(vec3(.018,.016,.014),dirt*.5,smoothstep(.45,.7,big)),ck*(.30+.50*smoothstep(.35,.65,C.b))); acol=mix(acol,dirt*1.0,smoothstep(.5,.75,C.g+smoothstep(.9,.0,abs(p.y-2.2)-.1)*.16)*.45);
      vec3 al=mix(gcol,acol,road); vec2 ns=mix(gn.xy*.85,an.xy*.75,road)+sl; float rough=mix(.92,.80,road);
      // water: the height of the grain decides where it stands
      if(p.y>12.8){ vec2 q=p+vec2(vn(vec3(p*.2,1.)),vn(vec3(p*.2,5.)))*1.2; float fw=length(fwidth(p)); float row=.5+.5*sin(q.y*6.2831853/.62+q.x*.02); float n4=fbm(vec3(p*.07,3.),5),n5=fbm(vec3(p*2.4,3.),3),n6=fbm(vec3(p*vec2(.5,1.6),8.),4); row=mix(row,.5,smoothstep(.08,.4,fw)); vec3 stub=mix(vec3(.115,.088,.052),vec3(.42,.325,.17),clamp(row*.7+n5*.6+(n6-.5)*1.3-.15,0.,1.)); al=mix(stub,mix(vec3(.10,.13,.038),vec3(.19,.19,.07),n6)*(.7+.6*n5),smoothstep(.44,.56,n4+(n6-.5)*.3)); road=0.; rough=.95; ns=(vec2(n5,n6)-.5)*.5; wet=0.; }
      float level=(${Pi.toFixed(3)})-(A.r+(hd-.012)*.55); float pool=smoothstep(-.0015,.0025,level)*step(p.y,12.)*step(-3.,p.y); float ah=clamp(an.b/.05,-1.5,1.5); float film=smoothstep(-.85,1.05,(wet*2.3-.72)+(C.g-.5)*1.5+(C.b-.5)*.8-ah*.60)*road; float w=max(pool,film*.0);
      al*=mix(1.,mix(.58,.60,road),smoothstep(.15,.7,wet)); al=mix(al,al*vec3(.34,.30,.25),pool*smoothstep(-.001,.012,level)); rough=mix(rough,mix(.50,.30,road),smoothstep(.2,.8,wet)); rough=mix(rough,.20,film);
      ns*=mix(1.,.30,film); vec3 Ng=vec3(0.,1.,0.); vec3 N=normalize(vec3(-ns.x,1.,-ns.y)); if(dot(N,V)<.02) N=normalize(N+V*(.03-dot(N,V)));
      float fld=smoothstep(-4.3,-5.6,p.y); al*=1.-.4*fld; float ao=(1.-.72*fld)*mix(clamp(.72+gn.b*.45,.5,1.),clamp(.85+an.b*.3,.6,1.),road)*(1.-.45*gr); vec4 o=shadeStd(vP,N,Ng,V,al,rough,0.,ao,0.,0.); vec3 c=o.rgb;
      float cv=max(dot(vec3(0.,1.,0.),V),.0); 
      if(uReflOn>.5){ vec2 rip=(C.ba-.5)*.0016; float amt=pool; vec3 rc=vec3(0.); float F=.03+.97*pow(1.-cv,1.75);
          float rf=mix(1.-smoothstep(.0,1.,rough),1.,0.); float sheen=smoothstep(.62,.16,rough)*(1.-pool); if(pool>.003){ rc+=mirror(vec3(vP.x,${Pi.toFixed(3)},vP.z),rip,0.)*F*pool; }
          if(sheen>.01){ float nz=clamp(dot(N,V),0.,1.); float Fr=(.035+.965*pow(1.-max(nz,cv),4.)); vec2 gr2=an.xy*(1.-smoothstep(.004,.02,length(fwidth(p)))); vec3 m=mirror(vP,-(N.xz+gr2*.35)*vec2(.080,.060),.030+.10*rough); rc+=m*Fr*sheen*mix(.45,.80,film)*(.72+.28*smoothstep(-.6,.6,-ah)); }
          c=mix(c,c*(1.-F),pool)+rc; o.a*=1.-pool*F; }
      else c+=skyRad(reflect(-V,vec3(0.,1.,0.)),2.)*pow(1.-cv,5.)*max(pool,film*.7);
      gl_FragColor=pack(fog(c,vP)*0.+c,o.a); }`}),v=new ye(R,h);return v.frustumCulled=!1,{mesh:v,at:d,U:M,tris:E.length/3}}function ud(i){let t=Ye(31),e=new Ps(1,1),n=[],s=new Me({uniforms:re,vertexShader:"attribute vec4 iT; varying vec3 vP,vN,vC; varying float vW; void main(){ vec4 w=instanceMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(instanceMatrix)*(normal/vec3(dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz),dot(instanceMatrix[1].xyz,instanceMatrix[1].xyz),dot(instanceMatrix[2].xyz,instanceMatrix[2].xyz)))); vC=iT.rgb; vW=iT.a; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vP,vN,vC; varying float vW; ${an} ${Di} void main(){ vec3 V=normalize(cameraPosition-vP),N=normalize(vN); vec3 Ng=N; float a=fbm(vP*120.,3),b=vn(vP*420.); vec3 c=vC*(.62+.5*a+.25*b); c=mix(c,vec3(.085,.062,.044),smoothstep(.55,.0,N.y+a-.4)*.75); N=normalize(N+(vec3(a,b,vn(vP*300.+4.))-.5)*.35); float w=max(vW,smoothstep(.012,.0,vP.y-(${Pi.toFixed(3)}))); c*=mix(1.,.55,w); vec4 o=shadeStd(vP,N,Ng,V,c,mix(.8,.22,w),0.,mix(.55,1.,smoothstep(-.6,.5,Ng.y)),0.,.7); gl_FragColor=pack(o.rgb,o.a); }`});for(let p=0;p<4;p++){let x=(p===3?e:new Ps(1,0)).clone(),_=x.attributes.position;for(let f=0;f<_.count;f++){let y=_.getX(f),T=_.getY(f),E=_.getZ(f),R=1+.22*Math.sin(y*2.3+p*5+T*1.7)+.16*Math.sin(E*3.1+p*3+y*2.2)-(Math.abs(T)>.75?.12:0);_.setXYZ(f,y*R,T*R,E*R)}x.deleteAttribute("uv"),x.deleteAttribute("normal");let g=new Float32Array(_.count*3);for(let f=0;f<_.count;f++){let y=Math.hypot(_.getX(f),_.getY(f),_.getZ(f));g.set([_.getX(f)/y,_.getY(f)/y,_.getZ(f)/y],f*3)}x.setAttribute("normal",new un(g,3)),n.push({g:x,m:[],t:[]})}let r=new ee,o=new Ve,l=new An,a=new k,c=new k,d=(p,x,_)=>{if(Gt.pebbles<1&&t()>Gt.pebbles)return;let g=i.at(p,x);if(i.at(p,x,1)>.6&&t()>.1||g<-.075||Math.abs(p)<2.75&&x<.12&&x>-2.4)return;l.set((t()-.5)*.7,t()*6.3,(t()-.5)*.7),o.setFromEuler(l);let y=.45+t()*.35;a.set(p,g+_*y*.05,x),c.set(_*(.8+t()*.5),_*y,_*(.7+t()*.4)),r.compose(a,o,c);let T=_>.0075?3:Math.floor(t()*3),E=t(),R=n[T];R.m.push(...r.elements);let M=E<.55?[.17,.145,.122]:E<.8?[.26,.225,.185]:E<.86?[.2,.125,.085]:E<.96?[.36,.325,.28]:[.09,.085,.085],h=.7+t()*.6;R.t.push(M[0]*h,M[1]*h,M[2]*h,t()<.4?.6:.1)},m=()=>.0028+Math.pow(t(),5)*.013+(t()<.01?.012*t():0);for(let p=0;p<15e3;p++){let x=-5+t()*11,_=.15+t()*2.6;d(x,_,m())}for(let p=0;p<4e3;p++){let x=.2+t()*3.4,_=1.6+t()*1.6;d(x,_,m())}for(let p=0;p<6e3;p++)d(-11+t()*26,1+Math.pow(t(),.7)*1.6,m());for(let p=0;p<1500;p++)d(-9+t()*20,7.6+t()*1.2,m());let u=new vn;for(let p of n){let x=p.m.length/16,_=new Yi(p.g,s,x);_.instanceMatrix=new Kn(new Float32Array(p.m),16),p.g.setAttribute("iT",new Kn(new Float32Array(p.t),4)),_.frustumCulled=!1,u.add(_)}return u}var Jt=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],Gn=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Le=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)};function rs(i,t,e,n,s,r,o){i.grid(t,e,(a,c)=>{let d=n(a,c),m=n(Math.min(a+.01,1),c),u=n(Math.max(a-.01,0),c),p=n(a,Math.min(c+.01,1)),x=n(a,Math.max(c-.01,0)),_=Le(Gn(Jt(m,u,-1),Jt(p,x,-1)));return o&&(_=_.map(g=>-g)),{p:d,n:_,c:typeof s=="function"?s(a,c):s,u:[a,c],m:r}},o)}var Ys=[.094,.152,.042],os=[.12,.17,.055];function Dc(i,t,e,n,s,r,o,l,a,c,d,m,u=.0035){let p=Math.cos(e),x=Math.sin(e),_=(S,b)=>[p*S,b,x*S],g=[-x,0,p],f=[];for(let S=0;S<=3;S++){let b=S/3;f.push(Jt(t,_(n*b*Math.cos(o),n*(Math.sin(o)*b-.1*b*b))))}u>0&&i.tube(f,u,c>2?5:3,[os[0]*1.1,os[1]*1,os[2]],[.25,0]);let y=f[3],T=12,E=[[0,0]],R=a()*6,M=(a()-.5)*.6;for(let S=0;S<T;S++){let b=o*.55-l*(S+.5)/T;E.push([E[S][0]+Math.cos(b)*s/T,E[S][1]+Math.sin(b)*s/T])}let h=.16+a()*.22,v=.03+a()*.03;rs(i,c,d,(S,b)=>{let P=S*2-1,N=b*T,w=Math.min(T-1,N|0),I=N-w,U=X(E[w][0],E[w+1][0],I),z=X(E[w][1],E[w+1][1],I),D=r*Math.pow(Math.sin(Math.PI*Math.pow(Re(b*.985+.012),.56)),.85)*(1-.15*b),W=-Math.abs(P)*Math.max(0,.18-b)*.9*s*Math.abs(P),V=Math.abs(P)*D*h+Math.sin(b*10+R+P*2)*v*s*Math.abs(P)*.55+P*D*M;return Jt(Jt(y,_(U+W,z+V)),g,P*D)},m,[.85,1],!0)}function Pc(i,t){let e=new Mn,n=Ye(t*97+5),s=1.65,r=(n()-.5)*.1,o=(n()-.5)*.08,l=.1+n()*.42,a=(n()-.5)*.7,c=P=>{let N=Math.max(0,(P-.86)/.14);return[o*P*P+Math.sin(P*7+t)*.008,s*P-N*N*.035*(1+l),r*P*P+N*N*.085]},d=i===0?12:i===1?6:2,m=[];for(let P=0;P<=d;P++)m.push(c(Math.pow(P/d,.85)));e.tube(m,P=>X(.0155,.0095,P)*(i>1?1.3:1),i===0?8:i===1?5:3,P=>[os[0]*X(.8,1.1,P),os[1]*X(.75,1.1,P),os[2]],[.15,0]);let u=i===0?17:i===1?14:7,p=n()*6.28;for(let P=0;P<u;P++){let N=X(i>1?.4:.2,.955,(P+n()*.4)/u),w=c(N);p+=2.4+(n()-.5)*.5;let I=(.55+.62*Math.sin(Math.PI*Re(N*.95)))*X(.85,1.15,n())*(i>1?1.4:1),z=(N<.36?n():0)>.55?[.17,.13,.045]:[Ys[0]*X(.75,1.35,n())+N*.012,Ys[1]*X(.8,1.2,n())+N*.018,Ys[2]*X(.7,1.3,n())],D=.235*I,W=.105*I,V=X(.05,.16,1-N)*(N>.9?.4:1);Dc(e,w,p,V,D,W,X(.35,.85,n())*(N>.85?1.1:1),X(.8,1.7,n())+(1-N)*.5,n,i===0?6:2,i===0?8:i===1?4:2,z,i>1?0:.0036)}let x=c(1),_=.86+n()*.32,g=.078*_,f=.104*_,y=Math.cos(l),T=Math.sin(l),E=Math.cos(a),R=Math.sin(a),M=P=>{let[N,w,I]=P;return[w,I]=[w*y+I*-T,w*T+I*y],[N,I]=[N*E+I*R,-N*R+I*E],[x[0]+N,x[1]+w,x[2]+I+.012]};if(rs(e,i===0?28:i===1?14:8,i===0?7:i===1?3:1,(P,N)=>{let w=P*2*Math.PI,I=(1-N)*g+1e-4;return M([Math.cos(w)*I,Math.sin(w)*I,.02*(1-Math.pow(I/g,3))+.01-.01*Math.exp(-I*I/(g*g*.06))])},[1,1,1],[0,3]),rs(e,i===0?20:i===1?9:5,i===0?4:i===1?2:1,(P,N)=>{let w=-P*2*Math.PI,I=Math.sin(N*Math.PI/2)*g*1.08+1e-4;return M([Math.cos(w)*I,Math.sin(w)*I,-.034*Math.pow(Math.cos(N*Math.PI/2),.8)+.004])},[.215,.27,.115],[.45,4]),i<2)for(let P of i===0?[0,1,2]:[0,1]){let N=i===0?19-P*3:9;for(let w=0;w<N;w++){let I=(w+P*.5+(n()-.5)*.5)/N*2*Math.PI,U=Math.cos(I),z=Math.sin(I),D=X(.036,.062,n())*_,W=.0145*_*(i?1.5:1),V=.004+n()*.03+P*.006,K=g*[.86,.7,.48][P],rt=X(.72,1.25,n()),ut=-.012-P*.0075;rs(e,2,i===0?4:1,(Z,F)=>{let G=K+F*D,$=(Z*2-1)*W*Math.pow(1-F*.995,.75)*(.7+.6*Math.sin(Math.min(1,F*2.2)*1.571))*.8;return M([U*G-z*$,z*G+U*$,ut+F*.008*(2-P)-F*F*V-(1-Math.abs(Z*2-1))*.0035])},(Z,F)=>[X(.15,.105,F)*rt,X(.225,.17,F)*rt,.068*rt],[.8,4])}}let S=i===0||i===1?2:1,b=i===0?19:i===1?14:13;for(let P=0;P<S;P++)for(let N=0;N<b;N++){let w=(N+P*.5+(n()-.5)*.5)/b*2*Math.PI,I=Math.cos(w),U=Math.sin(w),z=f*X(.8,1.16,n())*(P?.93:1),D=.015*_*X(.85,1.15,n())*(i===1?1.35:i===2?1.75:1),W=X(-.05,.036,n()*n()+.2)-P*.01+(n()<.12?.06:0),V=(n()-.5)*1.5,K=X(.7,1.06,n()),rt=n()*.1,ut=G=>[.84*K,X(.39,.53-rt,G)*K,.016],Z=i===0?7:i===1?3:1,F=i===0?2:1;if(i<2)rs(e,F,Z,(G,$)=>{let Q=G*2-1,et=D*($<.45?.62+.38*Math.sin($/.45*Math.PI/2):Math.pow(Math.max(0,1-Math.pow(($-.45)/.56,1.9)),.72)),pt=g*.93+$*z;return M([I*pt-U*Q*et,U*pt+I*Q*et,.006-P*.005+W*$*$-Math.abs(Q)*et*.35+Q*et*V*$])},(G,$)=>ut($),[.95,2]);else{let G=(Ht,xt,Pt)=>M([I*Ht-U*xt,U*Ht+I*xt,Pt]),$=Le(Jt(M([0,0,1]),M([0,0,0]),-1)),Q=[.95,2],et=e.v(G(g*.92,-D*.6,.004),$,ut(0),[0,0],Q),pt=e.v(G(g*.92,D*.6,.004),$,ut(0),[1,0],Q),Rt=e.v(G(g+z*.5,D,.006),$,ut(.6),[1,.5],Q),ot=e.v(G(g+z,0,.006+W),$,ut(1),[.5,1],Q),Et=e.v(G(g+z*.5,-D,.006),$,ut(.6),[0,.5],Q);e.tri(et,pt,Rt),e.tri(et,Rt,ot),e.tri(et,ot,Et)}}return e.build()}function dd(i,t){let e=new Mn,n=Ye(i+900),s=1.4;for(let r=0;r<(t?6:8);r++){let o=(n()-.5)*s,l=(n()-.5)*s,a=1.42+n()*.42,c=.1+n()*.4,d=(n()-.5)*.9,m=.135*(.8+n()*.4)*(t?1.15:1),u=Le([Math.sin(d),-c,Math.cos(d)]),p=Le(Gn([0,1,0],u)),x=Gn(u,p),_=t?3:7,g=(M,h,v)=>Jt(Jt(Jt([o,a,l],p,Math.cos(M)*h),x,Math.sin(M)*h),u,v),f=[.9,2],y=e.v([o,a,l],u,[.86,.48,.018],[.5,.4],f),T=e.count;for(let M=0;M<_*2;M++)e.v(g(M/_*Math.PI,t||M%2?m:m*.74,0),u,[.88,.54,.02],[.5,.8],f);for(let M=0;M<_*2;M++)e.tri(y,T+M,T+(M+1)%(_*2));let E=e.v(g(0,0,.014),u,[.055,.03,.014],[.5,.5],[0,0]),R=e.count;if(!t)for(let M=0;M<6;M++)e.v(g(M/3*Math.PI,m*.5,.01),u,[.075,.042,.016],[.5,.5],[0,0]);if(t){let M=[];for(let h=0;h<4;h++)M.push(e.v(g(h/2*Math.PI,m*.52,.02),u,[.075,.042,.016],[.5,.5],[0,0]));e.quad(...M)}else for(let M=0;M<6;M++)e.tri(E,R+M,R+(M+1)%6);for(let M=0;M<(t?4:6);M++){let h=n()*6.28,v=X(.75,1.02,n())*(a-.1),S=(.17+n()*.12)*(t?1.3:1),b=(.09+n()*.05)*(t?1.3:1),P=.2+n()*.7,N=[Math.cos(h),-P,Math.sin(h)],w=[-Math.sin(h),0,Math.cos(h)],I=[o+Math.cos(h)*.06,v,l+Math.sin(h)*.06],U=Le(Gn(w,N)).map(F=>F),z=U[1]<0?U.map(F=>-F):U,D=X(.7,1.3,n()),W=[Ys[0]*D,Ys[1]*D,Ys[2]*D],V=[.8,1],K=e.v(I,z,W,[.5,0],V),rt=e.v(Jt(Jt(I,N,S*.4),w,b),z,W,[1,.4],V),ut=e.v(Jt(I,N,S),z,W,[.5,1],V),Z=e.v(Jt(Jt(I,N,S*.4),w,-b),z,W,[0,.4],V);e.tri(K,rt,ut),e.tri(K,ut,Z)}}return e.build()}function Lc(i,t,e,n,s,r=.05,o=4,l=.35){let a=new Mn,c=Ye(i);for(let d=0;d<t;d++){let m=c()*6.28,u=Math.sqrt(c())*r,p=e*X(.45,1.1,c()),x=X(.15,.95,c()*c()+.1),_=Math.cos(m),g=Math.sin(m),f=[],y=_*u,T=-.01,E=g*u,R=X(1.45,.95,x),M=X(.5,2,c())*x*1.6/o;for(let b=0;b<=o;b++)f.push([y,T,E]),y+=Math.cos(R)*_*p/o,E+=Math.cos(R)*g*p/o,T+=Math.sin(R)*p/o,R-=M;let h=s[Math.floor(c()*s.length)],v=X(.75,1.25,c()),S=n*X(.7,1.3,c());a.ribbon(f,b=>S*(1-b*b*.96)*(b<.1?.7:1),[-g,0,_],b=>[h[0]*v*X(.7,1.12,b),h[1]*v*X(.7,1.1,b),h[2]*v*X(.8,1,b)],[.8,0],l)}return a}var fd=[[.075,.135,.028],[.095,.15,.034],[.06,.115,.026],[.13,.165,.045],[.2,.17,.07]],pd=[[.4,.29,.135],[.34,.24,.105],[.46,.35,.18],[.28,.2,.09],[.22,.2,.075]];function md(i,t){let e=Ye(i),n=Lc(i+7,t?9:20,.46,t?.0045:.0026,pd,.07,t?3:5,t?0:.35),s=t?5:9;for(let r=0;r<s;r++){let o=e()*6.28,l=e()*.07,a=X(.62,1.12,e()),c=Math.cos(o),d=Math.sin(o),m=[],u=c*l,p=0,x=d*l,_=X(1.5,1.22,e()),g=X(.03,.16,e()),f=t?4:7;for(let M=0;M<=f;M++)m.push([u,p,x]),u+=Math.cos(_)*c*a/f,x+=Math.cos(_)*d*a/f,p+=Math.sin(_)*a/f,_-=g*(M>f*.5?1.7:.5);let y=pd[Math.floor(e()*4)];t?n.ribbon(m,M=>X(.003,.0014,M),[-d,0,c],y,[.3,0]):n.tube(m,M=>X(.0019,9e-4,M),3,y,[.3,0]);let T=new _i(m.map(M=>new k(...M))),E=e(),R=t?13:28;for(let M=0;M<R;M++){let h=X(E<.5?.76:.68,1,M/R),v=T.getPoint(h).toArray(),S=T.getTangent(h).toArray(),b=e()*6.28,P=[Math.cos(b),.4,Math.sin(b)],N=E<.5?.004:.045*(1.05-(h-.68)/.32)*e(),w=Jt(v,P,N),I=Le(Jt(Jt(S,P,E<.5?.35:.65),[0,E<.5?.3:-.35,0])),U=X(.009,.017,e())*(t?1.9:1),z=t?.0042:.0021,D=Le(Gn(I,[Math.sin(b),.2,Math.cos(b)])),W=[y[0]*X(.85,1.35,e()),y[1]*X(.8,1.25,e()),y[2]*X(.7,1.3,e())];n.ribbon(t?[w,Jt(w,I,U)]:[w,Jt(w,I,U*.5),Jt(w,I,U)],V=>t?z*(1-V*.6):z*(V<.2?.4:V>.8?.1:1),D,W,[.7,0]),N>.02&&!t&&n.ribbon([v,w],()=>4e-4,D,y,[.3,0])}}return n.build()}function Fx(i){let t=new Mn,e=Ye(i),n=[.115,.15,.065],s=[.2,.27,.74],r=(l,a)=>{let c=Le(Gn(a,[.3,.9,.2])),d=Gn(a,c),m=15,u=.0165+e()*.004;for(let p=0;p<m;p++){let x=(p+e()*.3)/m*6.283,_=Jt(c.map(y=>y*Math.cos(x)),d,Math.sin(x)),g=Le(Gn(a,_)),f=X(.85,1.3,e());t.ribbon([Jt(l,_,.002),Jt(Jt(l,_,u*.55),a,.0028),Jt(Jt(l,_,u),a,.0012+e()*.003)],y=>y<.1?.001:.0031,g,[s[0]*f,s[1]*f,s[2]*f],[.9,0],.15)}t.tube([l,Jt(l,a,.005)],.0022,5,[.1,.12,.42],[.3,0],!0)},o=(l,a,c,d,m)=>{let p=[l],x=l,_=a;for(let g=0;g<6;g++){if(_=Le(Jt(_,[(e()-.5)*.35,.14,(e()-.5)*.35])),x=Jt(x,_,c/6),p.push(x),m<2&&g>0&&e()<(m?.35:.78)&&o(x,Le(Jt(_,[(e()-.5)*1.9,.1,(e()-.5)*1.9])),c*X(.28,.55,e()),d*.6,m+1),g>1&&e()<.3){let f=Le([(e()-.5)*1.4,.35+e()*.5,(e()-.3)*1.4]);r(Jt(x,f,.006),f)}else if(e()<.5){let f=Le([e()-.5,.6,e()-.5]);t.tube([x,Jt(x,f,.006),Jt(x,f,.012)],y=>.0028*(1-y*.6),4,[.09,.13,.05],[.3,0])}if(e()<.4){let f=e()*6.28;t.ribbon([x,Jt(x,[Math.cos(f),.3,Math.sin(f)],.022),Jt(x,[Math.cos(f),-.1,Math.sin(f)],.045)],y=>.0045*(1-y*.8),[-Math.sin(f),0,Math.cos(f)],n,[.6,0],.2)}}t.tube(p,g=>X(d,d*.5,g),4,n,[.2,0])};for(let l=0;l<3;l++){let a=e()*6.28;o([Math.cos(a)*.03,0,Math.sin(a)*.03],Le([Math.cos(a)*.22,1,Math.sin(a)*.22]),X(.62,.98,e()),.0036,0)}for(let l=0;l<9;l++)Dc(t,[0,.01,0],e()*6.28,.02,.15+e()*.1,.022,.7,1.1,e,2,4,[.075,.125,.035],0);return t.build()}function Ic(i,t){let e=new Mn,n=Ye(i),s=[.215,.245,.165],r=t>1?5:t?7:12;for(let o=0;o<r;o++){let l=n()*6.28,a=X(.65,1.12,n()),c=X(.08,.42,n()),d=[],m=Math.cos(l),u=Math.sin(l);for(let _=0;_<=6;_++){let g=_/6;d.push([m*(.04+c*a*g*(1-.25*g))+(n()-.5)*.012,a*g,u*(.04+c*a*g*(1-.25*g))+(n()-.5)*.012])}e.tube(d,_=>X(.0036,.0012,_),t?3:4,_=>[X(.17,.22,_),X(.15,.24,_),X(.09,.16,_)],[.2,0]);let p=new _i(d.map(_=>new k(..._))),x=t>1?10:t?16:26;for(let _=0;_<x;_++){let g=X(.16,1,_/x),f=p.getPoint(g).toArray(),y=n()*6.28,T=X(.12,.035,g)*X(.7,1.3,n()),E=Le([Math.cos(y),X(.5,1.5,g),Math.sin(y)]),R=Jt(f,E,T),M=t>1?3:t?4:8;t||e.ribbon([f,R],()=>7e-4,[-Math.sin(y),0,Math.cos(y)],s,[.3,0]);for(let h=0;h<M;h++){let v=Jt(f,E,T*X(.15,1.05,(h+n()*.5)/M)),S=n()*6.28,b=Le(Jt(E,[Math.cos(S),(n()-.3)*.8,Math.sin(S)],.9)),P=X(.012,.03,n())*X(1.1,.6,g)*(t>1?2.6:t?1.8:1),N=X(.75,1.35,n()),w=X(.0022,.0036,n())*(t>1?3:t?1.9:1);e.ribbon(t?[v,Jt(v,b,P)]:[v,Jt(v,b,P*.55),Jt(v,Jt(b,[0,-.2,0]),P)],I=>t?w*(1-.5*I):w*(I<.1?.5:I>.9?.15:1),Le(Gn(b,[.2,1,.3])),[s[0]*N,s[1]*N,s[2]*N],[.6,0],t?0:.2)}}}return e.build()}function Ox(i){let t=new Mn,e=Ye(i),n=12;for(let s=0;s<n;s++){let r=e();Dc(t,[(e()-.5)*.05,r*.22,(e()-.5)*.05],s*2.4+e(),.03+e()*.08,.1+e()*.1,.035+e()*.03,.5+e()*.7,.8+e()*1.1,e,4,5,[X(.05,.085,e()),X(.11,.16,e()),.028],.0016)}return t.tube([[0,0,0],[.01,.15,0],[0,.28,.01]],.003,5,os,[.2,0]),t.build()}function gd(i,t){let e=new Mn,n=Ye(i),s=Math.round((t?3600:2600)*Gt.leaves),r=1/Math.sqrt(Gt.leaves);e.tube([[0,0,0],[.004,.2,0],[0,.7,0]],c=>X(.016,.004,c),5,[.1,.085,.065],[0,0]);let o=[];if(t){for(let c=0;c<34;c++){let d=(c+n())/34,m=.1+d*.74,u=n()*6.28,p=Math.pow(Math.sin(Math.PI*Math.pow(Re(d*.86+.1),.85)),.7),x=.082*p*(.45+.55*n());o.push([Math.cos(u)*x,m,Math.sin(u)*x,X(.03,.046,n())*X(.6,1,p),X(.085,.15,n())])}o.push([0,.88,0,.022,.1],[.012,.84,.008,.02,.09])}else for(let c=0;c<13;c++){let d=.14+n()*.68,m=1-Math.pow(Math.abs(d-.38)/.56,2);o.push([(n()-.5)*.75*m,d,(n()-.5)*.6*m,.09+n()*.13])}let l=t?[.026,.038,.017]:[.03,.042,.018];if(t)for(let c of o)rs(e,7,7,(d,m)=>{let u=d*2*Math.PI,p=m*Math.PI,x=c[3]*(.62+.3*ui(d*6+c[1]*31,m*7));return[c[0]+Math.cos(u)*Math.sin(p)*x,Math.max(0,c[1]+Math.cos(p)*c[4]*.86),c[2]+Math.sin(u)*Math.sin(p)*x]},(d,m)=>l,[.1,0,1]);else for(let c of o)rs(e,9,6,(d,m)=>{let u=d*2*Math.PI,p=m*Math.PI,x=c[3]*(.52+.34*ui(d*7+c[0]*9,m*6));return[c[0]+Math.cos(u)*Math.sin(p)*x,Math.max(-.02,c[1]+Math.cos(p)*x),c[2]+Math.sin(u)*Math.sin(p)*x]},(d,m)=>l,[.1,0,1]);let a=[];for(let c=0;c<46;c++){let d=Math.pow((c+n())/46,.9);a.push([d*.86+.03,n()*6.28,.55+n()*.6])}for(let c=0;c<s;c++){let d,m;if(t){let R=o[Math.floor(n()*o.length)],M=n()*6.28,h=Math.acos(X(-.9,1,n())),v=.8+.34*n()*n(),S=Math.sin(h);d=[R[0]+Math.cos(M)*S*R[3]*v,R[1]+Math.cos(h)*R[4]*v,R[2]+Math.sin(M)*S*R[3]*v],m=[Math.cos(M)*S+R[0]*9,.35+Math.cos(h)*.5,Math.sin(M)*S+R[2]*9]}else{let R=o[Math.floor(n()*o.length)],M=Le([n()-.5,n()-.42,n()-.5]),h=R[3]*(.55+.62*Math.pow(n(),.6));d=[R[0]+M[0]*h,Math.max(0,R[1]+M[1]*h),R[2]+M[2]*h],m=M}let u=(t?.0085:.021)*r*X(.5,1.4,n()),p=Le(Jt(Le(m),[n()-.5,n()-.5,n()-.5],.9)),x=Le(Gn(p,[n()-.5,1,n()-.5])),_=Gn(p,x),g=X(.55,1.3,n()),f=t?[.05*g,.072*g,.028*g]:[.06*g,.08*g,.03*g],y=[.4,0,1],T=Le(Jt(p,Le(m),.8)),E=[e.v(Jt(d,x,-u),T,f,[0,0],y),e.v(Jt(d,_,u*.6),T,f,[0,1],y),e.v(Jt(d,x,u),T,f,[1,1],y),e.v(Jt(d,_,-u*.6),T,f,[1,0],y)];e.quad(...E)}return e.build()}function Bx(){return new Me({side:$e,uniforms:re,vertexShader:"attribute vec3 aCol; attribute vec4 aMat; attribute vec4 iT; varying vec3 vP,vN,vC; varying vec4 vM; varying vec2 vU; varying vec4 vT; void main(){ vec4 w=instanceMatrix*vec4(position,1.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; vC=aCol; vM=aMat; vM.w=position.y; vU=uv; vT=iT; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vP,vN,vC; varying vec4 vM; varying vec2 vU; varying vec4 vT; ${an} ${Va}
    void main(){ vec3 V=cameraPosition-vP; float dist=length(V); V/=dist; vec3 N=normalize(vN); bool bk=!gl_FrontFacing; if(bk) N=-N; float k=floor(vM.y+.5),tr=vM.x; vec3 c=vC; float rough=.55,spec=1.; float vn_=1.,px=length(fwidth(vP)); float near=1.-smoothstep(.003,.012,px);
      if(k>.5&&k<1.5){ float x=abs(vU.x-.5)*2.; float md=smoothstep(.085,.02,x); float s=fract(vU.y*7.5-x*2.6*(1.-.3*vU.y)); float sv=smoothstep(.09,.0,min(s,1.-s))*smoothstep(1.,.6,x)*.75; float ve=max(md,sv)*near; float mt=vn(vec3(vU*vec2(9.,14.),vT.x*50.)); c*=.78+.45*mt; c=mix(c,c*vec3(1.75,1.45,1.6)+.012,ve*.7); if(bk) c=mix(c,vec3(.115,.160,.075),.55); else { N=normalize(N+(vec3(dFdx(ve),0.,dFdy(ve)))*.0); } float dg=smoothstep(.72,.80,fbm(vec3(vU*vec2(5.,8.),vT.x*90.),3)+x*.10); c=mix(c,vec3(.16,.10,.035),dg*.6); rough=.72; spec=.45; vn_=1.-ve*.45; float ph=vn(vec3(vU*vec2(5.,9.),2.+vT.x*20.)),p2=vn(vec3(vU*vec2(17.,30.),6.)); N=normalize(N+(vec3(ph,p2,vn(vec3(vU*vec2(5.,9.),9.)))-.5)*.55*near+cross(N,vec3(0.,1.,0.))*(ve-.3)*.22*near); }
      else if(k>1.5&&k<2.5){ float x=abs(vU.x-.5)*2.; float st=vn(vec3(vU.x*14.,vU.y*1.5,vT.x*40.)); c*=mix(1.,.70+.52*st,near); vn_=mix(1.,.62+.6*st,near)*(1.-.35*smoothstep(.0,.55,1.-vU.y)); c=mix(c,vec3(.62,.21,.008),smoothstep(.32,.0,vU.y)*.62); if(bk) c=mix(c,vec3(.62,.38,.045),.35); rough=.6; spec=.5; }
      else if(k>2.5&&k<3.5){ float r=1.-vU.y,a=vU.x*6.2831853; vec2 q=vec2(cos(a),sin(a))*r; float ring=smoothstep(.62,.80,r); float n=sqrt(r)*18.; float sp=0.; { float ph=a*21./6.2831853+n*2.2,p2=a*-13./6.2831853+n*2.2; sp=max(abs(fract(ph)-.5),abs(fract(p2)-.5))*2.; } float dot_=smoothstep(.95,.35,sp); vec3 in_=mix(vec3(.016,.009,.006),vec3(.10,.052,.022),dot_*near+.35*(1.-near)); in_=mix(in_,vec3(.12,.11,.035),smoothstep(.30,.05,r)*.7); vec3 ou=mix(vec3(.10,.045,.012),vec3(.62,.30,.022),dot_*near+.45*(1.-near)); c=mix(in_,ou,ring*.85); c*=.8+.4*vn(vec3(q*30.,vT.x*30.)); N=normalize(N+vec3(q.x,q.y,0.)*(sp-.5)*.5*near); rough=.8; spec=.3; }
      else if(k>3.5){ float rb=.5+.5*sin(vU.x*6.2831853*21.); c*=.72+.35*vn(vec3(vU*vec2(26.,9.),1.))+.22*rb*smoothstep(.15,.9,vU.y); c=mix(c,vec3(.24,.27,.10),smoothstep(.25,.0,vU.y)*.4); N=normalize(N+cross(N,vec3(0.,1.,0.))*(rb-.5)*.35*near); rough=.85; spec=.12; }
      vec3 hue=vec3(1.+vT.x*.28,1.,1.-vT.x*.18); c*=hue*(1.+vT.y*.35); 
      float fld=vT.z; float ao; if(vM.z>.5){ ao=mix(.40,1.,smoothstep(.0,.9,vM.w)); spec=.12; rough=.9; } else if(fld>.001) ao=mix(1.,mix(.10,1.,pow(clamp((vM.w-.35)/1.15,0.,1.),1.7)),fld); else ao=mix(.42,1.,smoothstep(.0,.22,vM.w*vT.w));
      if(k>1.5&&k<3.5) ao=max(ao,.75);
      float nl=dot(N,uSun),sh=shadowSun(vP+uSun*.028,N*.1,1); vec3 S=uSunCol*sh; vec3 tc=pow(c,vec3(.72))*(k>1.5&&k<2.5?vec3(1.15,1.02,.35):vec3(.95,1.,.38))*(k>1.5&&k<2.5?.62:1.15)*vn_;
      float fr=max(nl,0.),bc=max(-nl,0.); float hz=pow(max(dot(-V,uSun),0.),6.); vec3 dif=c*S*(fr*.95+.05); vec3 trn=tc*S*tr*(bc*.85+.05+hz*.35); vec3 A=irr(vP,N,N)*ao; vec3 B=irr(vP,-N,N)*ao; vec3 amb=c*A+tc*B*tr*.45;
      float F; float sp=ggx(N,V,uSun,rough,.04,F)*spec; vec3 R=reflect(-V,N); float fz=.04+.5*pow(1.-max(dot(N,V),0.),5.); vec3 es=skyRad(R,rough*9.)*fz*spec*ao*smoothstep(-.3,.4,R.y)*.75; vec3 o=dif+trn+amb+es+S*sp*max(nl,0.)*.8;
      gl_FragColor=pack(fog(o,vP),clamp(lum(amb+es)/max(lum(o),1e-4),0.,1.)); }`})}function xd(i){let t=Bx(),e=new vn,n={},s=(h,v,S)=>{v.computeBoundingSphere();let b=new Yi(v,t,S);return b.instanceMatrix.setUsage(jl),v.setAttribute("iT",new Kn(new Float32Array(S*4),4)),b.frustumCulled=!1,b.count=0,b.name=h,e.add(b),n[h]=b,b};for(let h=0;h<4;h++)s("s0"+h,Pc(0,h+1),260),s("s1"+h,Pc(1,h+1),1600),s("s2"+h,Pc(2,h+1),3600);for(let h=0;h<3;h++)s("sp"+h,dd(h),2500),s("sq"+h,dd(h,!0),7e3);for(let h=0;h<4;h++)s("g0"+h,Lc(50+h,30,.17+h*.02,.0026,fd,.055,4).build(),1500),s("g1"+h,Lc(60+h,13,.2+h*.02,.0052,fd,.07,3,0).build(),5e3),s("d0"+h,md(70+h,!1),320),s("d1"+h,md(80+h,!0),2200);for(let h=0;h<3;h++)s("c0"+h,Fx(90+h),60),s("w0"+h,Ic(100+h,!1),40),s("w1"+h,Ic(110+h,1),60),s("w2"+h,Ic(115+h,2),220),s("b0"+h,Ox(120+h),130),s("p"+h,gd(130+h,!0),60),s("t"+h,gd(140+h,!1),220);let r=[],o=Ye(2024),l=new ee,a=new Ve,c=new An,d=new k,m=new k,u=(h,v,S,b,P,N,w,I,U=0)=>{c.set((o()-.5)*U,P,(o()-.5)*U),a.setFromEuler(c),d.set(v,S,b),m.set(N,w,N),l.compose(d,a,m),r.push({type:h,x:v,y:S,z:b,v:Math.floor(o()*12),m:l.toArray(),t:I})},p=[8.5,-7.5];for(let h=-4.62;h>-46;h-=.56)for(let v=-46;v<48;v+=.4){let S=v+(o()-.5)*.3,b=h+(o()-.5)*.34,P=Vn(S*.35,b*.35,3);if(o()<.1+(P<.36?.35:0)||Math.hypot(S-p[0],b-p[1])<.95)continue;let N=Vs(-4.4,-6.2,b),w=X(.8,1.1,o())*X(.9,1,N)*(.93+.16*ui(S*.4+9,b*.4));u("s",S,i.at(S,Math.max(b,-6.9))-.02,b,(o()-.5)*1.1+(o()<.06?(o()-.5)*3:0)-.15,X(.88,1.12,o()),w,[(o()-.5)*1,(o()-.5)*.8,X(.45,1,N),1],.12)}for(let h=-4.9;h>-80;h-=1.25)for(let v=-120;v<330;v+=1.25)v>-45&&v<46&&h>-45&&o()<0||u("sp",v+(o()-.5)*.5,-.02,h+(o()-.5)*.5,(o()-.5)*.5,1,X(.93,1.07,o()),[(o()-.5)*.7,(o()-.5)*.6,1,1]);let x=(h,v)=>!(Math.abs(h)<2.72&&v>-2.42&&v<.2)&&Math.hypot(h+3.2,v-.3)>.3,_=(h,v)=>i.at(h,Re(v,-6.9,12.9))-.008,g=(h,v,S)=>{!x(h,v)||i.at(h,Re(v,-6.9,12.9))<-.056||v>2&&v<8&&i.at(h,v,1)>.5||u("g",h,_(h,v),v,o()*6.3,S,S*X(.7,1.2,o()),[(o()-.4)*1.1,(o()-.5)*.8,0,S],.3)},f=(h,v,S)=>{x(h,v)&&u("d",h,_(h,v),v,o()*6.3,X(.9,1.2,o()),S,[(o()-.5)*.8,(o()-.5)*.7,0,S],.22)};for(let h=0;h<640;h++){let v=-2.8+o()*5.7,S=.14+Math.pow(o(),1.7)*.62;Vn(v*2.2,S*3+4,2)>.43&&g(v,S,X(.35,.95,o()))}for(let h=0;h<900;h++){let v=-12+o()*26,S=.3+o()*1.6;Vn(v*1.3,S*1.6,3)>.54&&g(v,S,X(.35,.9,o()))}for(let h=0;h<5200;h++){let v=-12+o()*26,S=-4.8+o()*5.2;v>-2.7&&v<2.7&&S>-2.3||g(v,S,X(.7,1.9,o())*(S<-2.6?1.3:1))}for(let h=0;h<9e3;h++){let v=12+Math.pow(o(),1.5)*130,S=-4.6+o()*6.3;g(v,S,X(1,2.4,o())),o()<.3&&g(-12-o()*40,S,X(1,2.2,o()))}for(let h=0;h<9e3;h++){let v=-45+o()*75,S=8.2+Math.pow(o(),1.6)*16;g(v,S,X(.8,2.2,o()))}for(let h=0;h<230;h++){let v=-5.6+o()*3,S=-3+o()*3,b=X(.55,1,o())*(v>-3.1&&S>-1.9?.72:1);o()<.85-.5*Vs(-.9,.1,S)&&f(v,S,b)}for(let h=0;h<520;h++){let v=-11+o()*25,S=-4.7+o()*1.5;v>-2.6&&v<2.6&&o()<.4||f(v,S,X(.6,1.12,o()))}for(let h=0;h<90;h++)f(-2.5+o()*5.4,-3.2+o()*.7,X(.5,.95,o()));for(let h=0;h<80;h++)f(2.75+o()*2.2,-2.6+o()*2.9,X(.5,.9,o()));for(let h=0;h<120;h++)f(-8.6+o()*3.5,-3.4+o()*3.2,X(.5,.9,o()));for(let h=0;h<3e3;h++){let v=5+Math.pow(o(),1.4)*120,S=-4.6+o()*4.6;Vn(v*.5,S*.8,2)>.42&&f(v,S,X(.6,1.05,o()))}for(let h=0;h<1500;h++){let v=-45+o()*75,S=9+o()*12;Vn(v*.3,S*.4+40,2)>.45&&f(v,S,X(.6,1,o()))}for(let h=0;h<5200;h++){let v=-75+o()*105,S=14+Math.pow(o(),1.35)*62;Vn(v*.11+7,S*.16,3)>.5&&(o()<.62?f:g)(v,S,X(.55,1.15,o())*(o()<.5?.7:1)*1.15)}for(let[h,v,S]of[[-3,-.35,.92],[-3.5,-.8,1.05],[-4.2,-.4,1],[-3.1,-1.5,.95],[-4.9,-.2,.9],[-5.4,-1.1,1.05],[-2.86,.22,.7],[-6.1,-.5,.95],[2.85,.1,.75],[3.6,.1,.8],[4.6,-.6,.95],[5.8,-.4,.9],[-3.9,-1.9,1.1],[7.4,-1.2,1],[-6.8,-1.7,1.05],[.4,-2.9,.95],[-1.4,-3,1],[2.9,-3,1],[9.5,-.8,1],[12,-1.4,1]])u("c",h,_(h,v),v,o()*6.3,S,S,[(o()-.5)*.5,(o()-.5)*.4,0,1],.15);for(let[h,v,S]of[[3.25,-.55,1.15],[3,-1.3,1.05],[3.9,-1,1.2],[4.6,-1.7,1.1],[5.6,-1.9,1.15],[3.4,-2.3,1.2],[-4.4,-2.4,1.1],[-5.6,-2.7,1.2],[-3.3,-2.7,1],[6.9,-2.4,1.1],[1.4,-3.3,1.1],[-.6,-3.5,1.15],[4.3,-3.4,1.2],[8.2,-2.2,1.2],[9.8,-2.9,1.1],[-7.4,-2.9,1.1],[2.4,-3.7,1.2],[11,-2.1,1.2]])u("w",h,_(h,v),v,o()*6.3,S,S,[(o()-.5)*.3,(o()-.3)*.5,0,1],.12);for(let h=0;h<120;h++){let v=12+Math.pow(o(),1.3)*90,S=-4.3+o()*3;u("w",v,_(v,S),S,o()*6.3,1.1,X(.9,1.25,o()),[(o()-.5)*.4,(o()-.4)*.5,0,1])}for(let h=0;h<150;h++){let v=o(),S,b;v<.3?(S=2.62+o()*1.4,b=-1.6+o()*1.9):v<.6?(S=-4.5+o()*1.9,b=-2.4+o()*2.6):(S=-9+o()*20,b=-4.4+o()*1.8),x(S,b)&&u("b",S,_(S,b),b,o()*6.3,X(.6,1.2,o()),X(.6,1.2,o()),[(o()-.4)*.8,(o()-.5)*.6,0,.8],.2)}{let h=-150;for(;h<260;){let v=1+Math.floor(o()*5);for(let S=0;S<v;S++){let b=X(8.5,13.5,o());u("p",h+(o()-.5),-.3,-90+(o()-.5)*5,o()*6.3,b*X(.95,1.25,o()),b,[(o()-.5)*.4,(o()-.5)*.3,0,1]),h+=X(2.6,4.4,o())}h+=o()<.3?X(14,26,o()):X(4,10,o())}for(let v=0;v<170;v++){let S=X(5,10,o());u("t",-260+o()*640,-.4,-190-o()*60,o()*6.3,S*1.6,S,[(o()-.5)*.3,(o()-.5)*.3,0,1])}for(let v=0;v<330;v++){let S=X(5,11,o()),b=o();u("t",-420+b*760,-.7,230+o()*40+ui(b*9,3)*60,o()*6.3,S*1.6,S,[(o()-.5)*.3,(o()-.5)*.3,0,1])}for(let v=0;v<50;v++){let S=X(4,9,o());u("t",330+o()*90,-1,-150+o()*330,o()*6.3,S*1.5,S,[0,(o()-.5)*.3,0,1])}}let y=Gt.near,T={s:[6.5*y,21*y,44*(y+1)/2],g:[8*y],d:[7.5*y],w:[12*y]};function E(h){let v={};for(let S in n)v[S]=0;for(let S of r){let b=h(S);if(!b)continue;let P=n[b],N=v[b];N>=P.instanceMatrix.count||(P.instanceMatrix.array.set(S.m,N*16),P.geometry.attributes.iT.array.set(S.t,N*4),v[b]++)}for(let S in n){let b=n[S];b.count=v[S],b.visible=v[S]>0,b.instanceMatrix.needsUpdate=!0,b.geometry.attributes.iT.needsUpdate=!0}return v}let R=(h,v,S)=>y===1||v<S*y||(h.v/3|0)%4<(v<S*2*y?2:1),M=(h,v)=>{switch(h.type){case"s":return v<T.s[0]?"s0"+h.v%4:v<T.s[1]?"s1"+h.v%4:v<T.s[2]?"s2"+h.v%4:null;case"sp":return v>=T.s[2]&&R(h,v,100)?(v<85*y?"sp":"sq")+h.v%3:null;case"g":return(v<T.g[0]?"g0":v<Gt.grass||y<1&&v<Gt.grass*2.4&&(h.v>>2)%3===0?"g1":null)&&(v<T.g[0]?"g0":"g1")+h.v%4;case"d":return R(h,v,30)&&(v<T.d[0]?"d0":"d1")+h.v%4;case"w":return(v<T.w[0]?"w0":v<30?"w1":"w2")+h.v%3;case"c":return v<40*y?"c0"+h.v%3:null;case"b":return v<40?"b0"+h.v%3:null;default:return h.type+h.v%3}};return{group:e,forView(h){let v=h.position,S=new k;h.getWorldDirection(S);let b=Math.hypot(S.x,S.z),P=S.x/b,N=S.z/b,w=Math.tan(h.fov*Math.PI/360)*h.aspect*1.06;return E(I=>{let U=I.x-v.x,z=I.z-v.z,D=U*P+z*N,W=Math.abs(z*P-U*N),V=I.type==="t"||I.type==="p"?12:1.3;return D<-V||W>D*w+V?null:M(I,Math.hypot(U,z,v.y-I.y-.8))})},forShadow(h,v,S,b,P){return E(N=>N.x<h||N.x>v||N.z<S||N.z>b?null:P?N.type==="sp"?null:M(N,8):N.type==="s"?"s2"+N.v%4:N.type==="sp"?N.x>-45.5&&N.x<47.5&&N.z>-45.5?null:"sq"+N.v%3:N.type==="t"||N.type==="p"||N.type==="g"?null:M(N,30))}}}var zx=new Me({side:$e,vertexShader:`void main(){ vec4 p=vec4(position,1.);
  #ifdef USE_INSTANCING
  p=instanceMatrix*p;
  #endif
  gl_Position=projectionMatrix*viewMatrix*modelMatrix*p; }`,fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"});function Nc(i,t,e,n,s,r,o){let l=new k().addVectors(n,s).multiplyScalar(.5),a=new bi(-1,1,1,-1,1,10);a.position.copy(l).addScaledVector(Rc,200),a.lookAt(l),a.updateMatrixWorld();let c=a.matrixWorld.clone().invert(),d=new Rn;for(let u=0;u<8;u++)d.expandByPoint(new k(u&1?n.x:s.x,u&2?n.y:s.y,u&4?n.z:s.z).applyMatrix4(c));a.left=d.min.x,a.right=d.max.x,a.bottom=d.min.y,a.top=d.max.y,a.near=-d.max.z-60,a.far=-d.min.z+1,a.updateProjectionMatrix();let m=new ue(r,o,{format:Ns,minFilter:pe,magFilter:pe});m.depthTexture=new _n(r,o,Fe),t.overrideMaterial=zx,i.setRenderTarget(m),i.clear(),i.render(t,a),i.setRenderTarget(null),t.overrideMaterial=null,re["tSh"+e].value=m.depthTexture,re["mSh"+e].value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse),re["pSh"+e].value.set(a.right-a.left,a.top-a.bottom,a.far-a.near,0)}var vd={A:{p:[4.5,1.6,9.5],t:[-.2,1.3,-.8],fov:35,ev:1.06},B:{p:[-9,1.5,1.8],t:[0,1.4,-.6],fov:35,ev:.82},C:{p:[1.6,.45,3.6],t:[-.6,1.25,-1.5],fov:45,ev:1.26},D:{p:[8.5,2.6,-7.5],t:[0,1.2,0],fov:35,ev:1}},kx=46*Math.PI/180,Wn=(...i)=>new k(...i);async function Hx({canvas:i,onStep:t,onLost:e}){let n=new Ua({canvas:i,antialias:!1,powerPreference:"high-performance"}),s=n.getContext();if(!n.extensions.has("EXT_color_buffer_float"))throw Error("no float targets");n.toneMapping=Cn,n.outputColorSpace=Wi,n.info.autoReset=!1;let r=!1,o=!1,l="",a=()=>{r=!0,o&&(o=!1,e())};if(i.addEventListener("webglcontextlost",a),n.debug.onShaderError=(at,dt,Lt,Ut)=>{l=s.getProgramInfoLog(dt)||s.getShaderInfoLog(Lt)||s.getShaderInfoLog(Ut)||"a shader"},Gt.samples=Math.min(Gt.samples,s.getInternalformatParameter(s.RENDERBUFFER,s.RGBA16F,s.SAMPLES)?.[0]||0),s.getParameter(s.MAX_3D_TEXTURE_SIZE)<td||s.getParameter(s.MAX_TEXTURE_SIZE)<Math.max(Gt.sky,Gt.sheet,Gt.mosaic,Gt.map,Gt.sh0,Gt.sh1))throw Error("textures too small");let c=()=>new Promise(at=>{let dt=setTimeout(at,120);requestAnimationFrame(()=>{clearTimeout(dt),at()})}),d=async()=>{let at=s.fenceSync(s.SYNC_GPU_COMMANDS_COMPLETE,0);s.flush();do if(await c(),r)throw Error("context lost");while(s.clientWaitSync(at,0,0)===s.TIMEOUT_EXPIRED);s.deleteSync(at),m()},m=()=>{for(let at=0,dt;at<9&&(dt=s.getError());at++)(dt===s.OUT_OF_MEMORY||dt===s.INVALID_FRAMEBUFFER_OPERATION)&&(l||="WebGL error "+dt);if(l&&!r){let at=!o;if(a(),n.forceContextLoss(),at)throw Error(l)}},u=new Xi,p=new rn(35,1,.08,1200),x={},_={},g=od(),f=[async()=>{await $u(n,d),u.add(x.sky=Ju())},()=>ed(n,d),async()=>{for(let at of Qu())u.add(new ye(at,Or(Fr(n,at)))),await d()},()=>{u.add(nd(n))},()=>{u.add(rd(n),new ye(ad(),g),new ye(ld(),g))},async()=>{x.ground=hd(n),u.add(x.ground.mesh),await d(),u.add(x.stones=ud(x.ground))},()=>{x.plants=xd(x.ground),u.add(x.plants.group)},async()=>{let{sky:at,plants:dt}=x;at.visible=!1,dt.forShadow(-14,13,-13,9,!0),Nc(n,u,0,Wn(-13,-.1,-11),Wn(12,3.4,9),Gt.sh0,Gt.sh0/2),await d(),dt.forShadow(-60,130,-62,14,!1),Nc(n,u,1,Wn(-50,0,-60),Wn(120,6.5,12),Gt.sh1,Gt.sh1h),at.visible=!0,await d();let Lt=new es(Gt.cube,{type:we,generateMipmaps:!0,minFilter:Je}),Ut=new Ei(.05,1200,Lt);Ut.position.set(.1,1.15,-.75),Ut.updateMatrixWorld(),re.uPack.value=0,dt.forShadow(-20,20,-20,12,!1),Ut.update(n,u),re.uPack.value=1,re.tLocal.value=Lt.texture,re.uLocal.value=1}],y=performance.now();for(let at=0;at<f.length;at++){t(at,f.length),await c();let dt=performance.now();await f[at](),await d(),_[at]=Math.round(performance.now()-dt)}let{ground:T,stones:E,plants:R}=x,M,h,v,S=Gt.move,b=0,P=0,N=new Set;function w(at){let dt=Math.min(devicePixelRatio||1,2),Lt=Math.round(innerWidth*dt),Ut=Math.round(innerHeight*dt);if(!Lt||!Ut||!at&&Lt===b&&Ut===P)return;b=Lt,P=Ut,n.setSize(b,P,!1);for(let Ce of[M,h,v])Ce?.dispose();let B=b*P,De=Math.min(1.15,Math.sqrt(Gt.still/B)),ae=Math.min(1,Math.sqrt(S/B)),_e=Math.round(b*De*Gt.mirror),mt=Math.round(P*De*Gt.mirror);N.clear(),M=new Nr(n,b,P,De,Gt.samples),h=new Nr(n,Math.round(b*ae),Math.round(P*ae),1,Gt.samples),v=new ue(_e,mt,{type:we,samples:Gt.samples,generateMipmaps:!0,minFilter:Je}),T.U.tRefl.value=v.texture,T.U.uReflOn.value=1,N.add(M).add(h),p.aspect=b/P,rt()}let I=new rn,U=new ee().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function z(){let at=Wn();p.getWorldDirection(at),I.position.set(p.position.x,2*Pi-p.position.y,p.position.z),I.up.set(0,1,0),I.lookAt(I.position.x+at.x,I.position.y-at.y,I.position.z+at.z),I.updateMatrixWorld(),I.projectionMatrix.copy(p.projectionMatrix),T.U.mRefl.value.copy(U).multiply(I.projectionMatrix).multiply(I.matrixWorldInverse);let dt=new hn(Wn(0,1,0),-Pi-.002).applyMatrix4(I.matrixWorldInverse),Lt=new ge(dt.normal.x,dt.normal.y,dt.normal.z,dt.constant),Ut=I.projectionMatrix.elements,B=new ge((Math.sign(Lt.x)+Ut[8])/Ut[0],(Math.sign(Lt.y)+Ut[9])/Ut[5],-1,(1+Ut[10])/Ut[14]);Lt.multiplyScalar(2/Lt.dot(B)),Ut[2]=Lt.x,Ut[6]=Lt.y,Ut[10]=Lt.z+1,Ut[14]=Lt.w,I.projectionMatrixInverse.copy(I.projectionMatrix).invert();let De=[T.mesh,E,...R.group.children.filter(ae=>/^(sq|sp|t\d|w2|g1)/.test(ae.name)&&ae.visible)];for(let ae of De)ae.visible=!1;n.setRenderTarget(v),n.clear(),n.render(u,I);for(let ae of De)ae.visible=!0}let D=new za(p,Vx(i));Object.assign(D,{enablePan:!1,enableDamping:!0,dampingFactor:.12,rotateSpeed:.4,minDistance:4.2,maxDistance:13,minPolarAngle:66*Math.PI/180,maxPolarAngle:99*Math.PI/180});let W=35,V=Wn(1e9),K=Wn();function rt(){p.fov=Math.max(W,Math.min(62,2*Math.atan(Math.tan(kx/2)/p.aspect)*180/Math.PI)),p.updateProjectionMatrix(),V.set(1e9,0,0)}function ut(){let at=p.position,dt=Qi.smoothstep,Lt=D.target,Ut=at.clone().sub(Lt).normalize();for(let mt=0;mt<30&&at.x>-3.2&&at.x<3.35&&at.z>-2.85&&at.z<.95&&at.y<3.4;mt++)at.addScaledVector(Ut,.1);at.y=Math.max(at.y,.42+2.08*dt(-at.z,2.6,4.4)+.55*dt(at.z,6,8.5)),p.lookAt(Lt),p.updateMatrixWorld();let B=0,De=0;for(let mt of Object.values(vd)){let Ce=1/(at.distanceToSquared(Wn(...mt.p))+.05);B+=Ce*mt.ev,De+=Ce}let ae=1.12*B/De;M.mOut.uniforms.toneMappingExposure.value=h.mOut.uniforms.toneMappingExposure.value=ae;let _e=p.getWorldDirection(Wn());(V.distanceTo(at)>.3||K.distanceTo(_e)>.03)&&(V.copy(at),K.copy(_e),R.forView(p))}function Z(at){n.info.reset(),z(),n.setRenderTarget(at.main),n.clear(),n.render(u,p),at.run(p),N.delete(at)&&m()}let F=0,G=0,$=0,Q=[],et=!1,pt=Wn(),Rt=()=>{!F&&!r&&($=0,F=requestAnimationFrame(ot))};function ot(at){F=-1,!r&&(w(),D.update(),ut(),p.position.distanceToSquared(pt)>1e-8&&(pt.copy(p.position),G=et?-1e9:at),et=!1,at-G<160?(Z(h),$&&Et(at-$),$=at,F=requestAnimationFrame(ot)):(Z(M),$=F=0))}function Et(at){if(Q.push(at),Q.length<14)return;let dt=Q.sort((Lt,Ut)=>Lt-Ut)[7];Q=[],dt>42&&S>16e4&&(S*=.6,w(!0))}D.addEventListener("change",Rt),addEventListener("resize",Rt),new ResizeObserver(Rt).observe(i.parentElement);function Ht(at){let dt=vd[at];W=dt.fov,D.enableDamping=!1,D.update(),p.position.set(...dt.p),D.target.set(...dt.t),D.update(),D.enableDamping=!0,b&&rt(),et=!0,Rt()}function xt(at,dt,Lt=1){let Ut=p.position.clone().sub(D.target),B=new wi().setFromVector3(Ut);B.theta+=at,B.phi=Qi.clamp(B.phi+dt,D.minPolarAngle,D.maxPolarAngle),B.radius=Qi.clamp(B.radius*Lt,D.minDistance,D.maxDistance),p.position.copy(D.target).add(Ut.setFromSpherical(B)),Rt()}Ht("A"),w(!0),ut(),Z(M),await d(),o=!0,_.all=Math.round(performance.now()-y);let Pt=new Uint8Array(4),Dt=()=>s.readPixels(0,0,1,1,s.RGBA,s.UNSIGNED_BYTE,Pt),Wt=(at,dt=8)=>{Dt();let Lt=performance.now();for(let Ut=0;Ut<dt;Ut++)Z(at);return Dt(),+((performance.now()-Lt)/dt).toFixed(1)};return{view:Ht,turn:xt,took:_,probe:()=>{w(),D.update(),ut(),Z(M);let at={level:ka,at:p.position.toArray().map(dt=>+dt.toFixed(2)),triangles:n.info.render.triangles,still:Wt(M),move:Wt(h),size:[b,P],inner:[M.main.width,M.main.height],moving:[h.main.width,h.main.height],fill:(()=>{let dt=performance.now();for(let Lt=0;Lt<5;Lt++)R.forView(p);return+((performance.now()-dt)/5).toFixed(1)})()};return Z(M),at},kinds:()=>{let at={};for(let dt of R.group.children)if(dt.visible){let Lt=dt.name.replace(/\d$/,"");at[Lt]=(at[Lt]||0)+Math.round(dt.count*dt.geometry.index.count/3e3)}return at.ground=Math.round(T.tris/1e3),at.stones=Math.round(E.children.reduce((dt,Lt)=>dt+Lt.count*(Lt.geometry.index?.count||Lt.geometry.attributes.position.count)/3e3,0)),at},level:ka,camera:p,isStill:()=>!F}}function Vx(i){return i.addEventListener("wheel",t=>{t.ctrlKey||t.stopImmediatePropagation()},{capture:!0}),i}window.BUS={start:Hx};})();
/*! three.js 0.188.0
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
