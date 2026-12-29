var Xl="170";var bd=0,Zh=1,wd=2;var tf=1,ql=2,di=3,Fi=0,tn=1,ae=2,Ui=0,Vs=1,Ro=2,$h=3,Jh=4,Sd=5,as=100,Ed=101,Td=102,Ad=103,Rd=104,Cd=200,Id=201,Pd=202,Ld=203,_c=204,vc=205,Dd=206,Ud=207,Nd=208,Fd=209,Od=210,zd=211,kd=212,Bd=213,Hd=214,Mc=0,bc=1,wc=2,qs=3,Sc=4,Ec=5,Tc=6,Ac=7,ef=0,Vd=1,Gd=2,Ni=0,Wd=1,Xd=2,qd=3,Yl=4,Yd=5,Zd=6,$d=7;var nf=300,Ys=301,Zs=302,Rc=303,Cc=304,ta=306,Oi=1e3,hs=1001,Ic=1002,Sn=1003,Jd=1004;var Jr=1005;var Qn=1006,ka=1007;var us=1008;var xi=1009,sf=1010,rf=1011,Nr=1012,Zl=1013,fs=1014,jn=1015,Br=1016,$l=1017,Jl=1018,$s=1020,of=35902,af=1021,cf=1022,Vn=1023,lf=1024,hf=1025,Gs=1026,Js=1027,Kl=1028,Ql=1029,uf=1030,jl=1031;var th=1033,wo=33776,So=33777,Eo=33778,To=33779,Pc=35840,Lc=35841,Dc=35842,Uc=35843,Nc=36196,Fc=37492,Oc=37496,zc=37808,kc=37809,Bc=37810,Hc=37811,Vc=37812,Gc=37813,Wc=37814,Xc=37815,qc=37816,Yc=37817,Zc=37818,$c=37819,Jc=37820,Kc=37821,Ao=36492,Qc=36494,jc=36495,ff=36283,tl=36284,el=36285,nl=36286;var Co=2300,il=2301,Ba=2302,Kh=2400,Qh=2401,jh=2402;var Kd=3200,Qd=3201;var df=0,jd=1,Di="",De="srgb",ir="srgb-linear",ea="linear",ge="srgb";var Ts=7680;var tu=519,t0=512,e0=513,n0=514,pf=515,i0=516,s0=517,r0=518,o0=519,eu=35044;var nu="300 es",mi=2e3,Io=2001,zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ha=Math.PI/180,sl=180/Math.PI;function Hr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function Ze(i,t,e){return Math.max(t,Math.min(e,i))}function a0(i,t){return(i%t+t)%t}function Va(i,t,e){return(1-e)*i+e*t}function wr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Wt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],m=n[5],p=n[8],y=s[0],g=s[3],d=s[6],_=s[1],S=s[4],x=s[7],M=s[2],v=s[5],w=s[8];return r[0]=o*y+a*_+c*M,r[3]=o*g+a*S+c*v,r[6]=o*d+a*x+c*w,r[1]=l*y+h*_+f*M,r[4]=l*g+h*S+f*v,r[7]=l*d+h*x+f*w,r[2]=u*y+m*_+p*M,r[5]=u*g+m*S+p*v,r[8]=u*d+m*x+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,m=l*r-o*c,p=e*f+n*u+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=f*y,t[1]=(s*l-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=m*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ga.makeScale(t,e)),this}rotate(t){return this.premultiply(Ga.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ga.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ga=new Qt;function mf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Po(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function c0(){let i=Po("canvas");return i.style.display="block",i}var iu={};function Ir(i){i in iu||(iu[i]=!0,console.warn(i))}function l0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function h0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function u0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var oe={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(i.r=gi(i.r),i.g=gi(i.g),i.b=gi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(i.r=Ws(i.r),i.g=Ws(i.g),i.b=Ws(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Di?ea:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var su=[.64,.33,.3,.6,.15,.06],ru=[.2126,.7152,.0722],ou=[.3127,.329],au=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cu=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[ir]:{primaries:su,whitePoint:ou,transfer:ea,toXYZ:au,fromXYZ:cu,luminanceCoefficients:ru,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:su,whitePoint:ou,transfer:ge,toXYZ:au,fromXYZ:cu,luminanceCoefficients:ru,outputColorSpaceConfig:{drawingBufferColorSpace:De}}});var As,rl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{As===void 0&&(As=Po("canvas")),As.width=t.width,As.height=t.height;let n=As.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=As}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Po("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gi(e[n]/255)*255):e[n]=gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},f0=0,Lo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Hr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wa(s[o].image)):r.push(Wa(s[o]))}else r=Wa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var d0=0,xn=class i extends zi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hs,s=hs,r=Qn,o=us,a=Vn,c=xi,l=i.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Hr(),this.name="",this.source=new Lo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oi:t.x=t.x-Math.floor(t.x);break;case hs:t.x=t.x<0?0:1;break;case Ic:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oi:t.y=t.y-Math.floor(t.y);break;case hs:t.y=t.y<0?0:1;break;case Ic:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=nf;xn.DEFAULT_ANISOTROPY=1;var Ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],m=c[5],p=c[9],y=c[2],g=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(p+g)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,x=(m+1)/2,M=(d+1)/2,v=(h+u)/4,w=(f+y)/4,A=(p+g)/4;return S>x&&S>M?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=v/n,r=w/n):x>M?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=v/s,r=A/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=w/r,s=A/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(f-y)/_,this.z=(u-h)/_,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ol=class extends zi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new xn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Lo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends ol{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Do=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var al=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var en=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],m=r[o+1],p=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=m,t[e+2]=p,t[e+3]=y;return}if(f!==y||c!==u||l!==m||h!==p){let g=1-a,d=c*u+l*m+h*p+f*y,_=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let M=Math.sqrt(S),v=Math.atan2(M,d*_);g=Math.sin(g*v)/M,a=Math.sin(a*v)/M}let x=a*_;if(c=c*g+u*x,l=l*g+m*x,h=h*g+p*x,f=f*g+y*x,g===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=M,l*=M,h*=M,f*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],m=r[o+2],p=r[o+3];return t[e]=a*p+h*f+c*m-l*u,t[e+1]=c*p+h*u+l*f-a*m,t[e+2]=l*p+h*m+a*u-c*f,t[e+3]=h*p-a*f-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),m=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*m*p,this._y=l*m*f-u*h*p,this._z=l*h*p+u*m*f,this._w=l*h*f-u*m*p;break;case"YXZ":this._x=u*h*f+l*m*p,this._y=l*m*f-u*h*p,this._z=l*h*p-u*m*f,this._w=l*h*f+u*m*p;break;case"ZXY":this._x=u*h*f-l*m*p,this._y=l*m*f+u*h*p,this._z=l*h*p+u*m*f,this._w=l*h*f-u*m*p;break;case"ZYX":this._x=u*h*f-l*m*p,this._y=l*m*f+u*h*p,this._z=l*h*p-u*m*f,this._w=l*h*f+u*m*p;break;case"YZX":this._x=u*h*f+l*m*p,this._y=l*m*f+u*h*p,this._z=l*h*p-u*m*f,this._w=l*h*f-u*m*p;break;case"XZY":this._x=u*h*f-l*m*p,this._y=l*m*f-u*h*p,this._z=l*h*p+u*m*f,this._w=l*h*f+u*m*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xa.copy(this).projectOnVector(t),this.sub(Xa)}reflect(t){return this.sub(Xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xa=new H,lu=new en,yi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Kr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(t.matrixWorld),this.union(Kr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sr),Qr.subVectors(this.max,Sr),Rs.subVectors(t.a,Sr),Cs.subVectors(t.b,Sr),Is.subVectors(t.c,Sr),Ai.subVectors(Cs,Rs),Ri.subVectors(Is,Cs),ts.subVectors(Rs,Is);let e=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-ts.z,ts.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,ts.z,0,-ts.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-ts.y,ts.x,0];return!qa(e,Rs,Cs,Is,Qr)||(e=[1,0,0,0,1,0,0,0,1],!qa(e,Rs,Cs,Is,Qr))?!1:(jr.crossVectors(Ai,Ri),e=[jr.x,jr.y,jr.z],qa(e,Rs,Cs,Is,Qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ci=[new H,new H,new H,new H,new H,new H,new H,new H],kn=new H,Kr=new yi,Rs=new H,Cs=new H,Is=new H,Ai=new H,Ri=new H,ts=new H,Sr=new H,Qr=new H,jr=new H,es=new H;function qa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){es.fromArray(i,r);let a=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),c=t.dot(es),l=e.dot(es),h=n.dot(es);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var p0=new yi,Er=new H,Ya=new H,ki=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):p0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Er.subVectors(t,this.center);let e=Er.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Er,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Er.copy(t.center).add(Ya)),this.expandByPoint(Er.copy(t.center).sub(Ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new H,Za=new H,to=new H,Ci=new H,$a=new H,eo=new H,Ja=new H,Uo=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Za.copy(t).add(e).multiplyScalar(.5),to.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(Za);let r=t.distanceTo(e)*.5,o=-this.direction.dot(to),a=Ci.dot(this.direction),c=-Ci.dot(to),l=Ci.lengthSq(),h=Math.abs(1-o*o),f,u,m,p;if(h>0)if(f=o*c-a,u=o*a-c,p=r*h,f>=0)if(u>=-p)if(u<=p){let y=1/h;f*=y,u*=y,m=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Za).addScaledVector(to,u),m}intersectSphere(t,e){li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){$a.subVectors(e,t),eo.subVectors(n,t),Ja.crossVectors($a,eo);let o=this.direction.dot(Ja),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,t);let c=a*this.direction.dot(eo.crossVectors(Ci,eo));if(c<0)return null;let l=a*this.direction.dot($a.cross(Ci));if(l<0||c+l>o)return null;let h=-a*Ci.dot(Ja);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class i{constructor(t,e,n,s,r,o,a,c,l,h,f,u,m,p,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,u,m,p,y,g)}set(t,e,n,s,r,o,a,c,l,h,f,u,m,p,y,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=m,d[7]=p,d[11]=y,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),o=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,m=o*f,p=a*h,y=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=m+p*l,e[5]=u-y*l,e[9]=-a*c,e[2]=y-u*l,e[6]=p+m*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,m=c*f,p=l*h,y=l*f;e[0]=u+y*a,e[4]=p*a-m,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-p,e[6]=y+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,m=c*f,p=l*h,y=l*f;e[0]=u-y*a,e[4]=-o*f,e[8]=p+m*a,e[1]=m+p*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,m=o*f,p=a*h,y=a*f;e[0]=c*h,e[4]=p*l-m,e[8]=u*l+y,e[1]=c*f,e[5]=y*l+u,e[9]=m*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,m=o*l,p=a*c,y=a*l;e[0]=c*h,e[4]=y-u*f,e[8]=p*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*f+p,e[10]=u-y*f}else if(t.order==="XZY"){let u=o*c,m=o*l,p=a*c,y=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+y,e[5]=o*h,e[9]=m*f-p,e[2]=p*f-m,e[6]=a*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(m0,t,g0)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ii.crossVectors(n,bn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ii.crossVectors(n,bn)),Ii.normalize(),no.crossVectors(bn,Ii),s[0]=Ii.x,s[4]=no.x,s[8]=bn.x,s[1]=Ii.y,s[5]=no.y,s[9]=bn.y,s[2]=Ii.z,s[6]=no.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],m=n[13],p=n[2],y=n[6],g=n[10],d=n[14],_=n[3],S=n[7],x=n[11],M=n[15],v=s[0],w=s[4],A=s[8],b=s[12],E=s[1],R=s[5],L=s[9],T=s[13],C=s[2],D=s[6],P=s[10],z=s[14],O=s[3],V=s[7],J=s[11],tt=s[15];return r[0]=o*v+a*E+c*C+l*O,r[4]=o*w+a*R+c*D+l*V,r[8]=o*A+a*L+c*P+l*J,r[12]=o*b+a*T+c*z+l*tt,r[1]=h*v+f*E+u*C+m*O,r[5]=h*w+f*R+u*D+m*V,r[9]=h*A+f*L+u*P+m*J,r[13]=h*b+f*T+u*z+m*tt,r[2]=p*v+y*E+g*C+d*O,r[6]=p*w+y*R+g*D+d*V,r[10]=p*A+y*L+g*P+d*J,r[14]=p*b+y*T+g*z+d*tt,r[3]=_*v+S*E+x*C+M*O,r[7]=_*w+S*R+x*D+M*V,r[11]=_*A+S*L+x*P+M*J,r[15]=_*b+S*T+x*z+M*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],m=t[14],p=t[3],y=t[7],g=t[11],d=t[15];return p*(+r*c*f-s*l*f-r*a*u+n*l*u+s*a*m-n*c*m)+y*(+e*c*m-e*l*u+r*o*u-s*o*m+s*l*h-r*c*h)+g*(+e*l*f-e*a*m-r*o*f+n*o*m+r*a*h-n*l*h)+d*(-s*a*h-e*c*f+e*a*u+s*o*f-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],m=t[11],p=t[12],y=t[13],g=t[14],d=t[15],_=f*g*l-y*u*l+y*c*m-a*g*m-f*c*d+a*u*d,S=p*u*l-h*g*l-p*c*m+o*g*m+h*c*d-o*u*d,x=h*y*l-p*f*l+p*a*m-o*y*m-h*a*d+o*f*d,M=p*f*c-h*y*c-p*a*u+o*y*u+h*a*g-o*f*g,v=e*_+n*S+s*x+r*M;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/v;return t[0]=_*w,t[1]=(y*u*r-f*g*r-y*s*m+n*g*m+f*s*d-n*u*d)*w,t[2]=(a*g*r-y*c*r+y*s*l-n*g*l-a*s*d+n*c*d)*w,t[3]=(f*c*r-a*u*r-f*s*l+n*u*l+a*s*m-n*c*m)*w,t[4]=S*w,t[5]=(h*g*r-p*u*r+p*s*m-e*g*m-h*s*d+e*u*d)*w,t[6]=(p*c*r-o*g*r-p*s*l+e*g*l+o*s*d-e*c*d)*w,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*m+e*c*m)*w,t[8]=x*w,t[9]=(p*f*r-h*y*r-p*n*m+e*y*m+h*n*d-e*f*d)*w,t[10]=(o*y*r-p*a*r+p*n*l-e*y*l-o*n*d+e*a*d)*w,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*m-e*a*m)*w,t[12]=M*w,t[13]=(h*y*s-p*f*s+p*n*u-e*y*u-h*n*g+e*f*g)*w,t[14]=(p*a*s-o*y*s-p*n*c+e*y*c+o*n*g-e*a*g)*w,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*u+e*a*u)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,m=r*h,p=r*f,y=o*h,g=o*f,d=a*f,_=c*l,S=c*h,x=c*f,M=n.x,v=n.y,w=n.z;return s[0]=(1-(y+d))*M,s[1]=(m+x)*M,s[2]=(p-S)*M,s[3]=0,s[4]=(m-x)*v,s[5]=(1-(u+d))*v,s[6]=(g+_)*v,s[7]=0,s[8]=(p+S)*w,s[9]=(g-_)*w,s[10]=(1-(u+y))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ps.set(s[0],s[1],s[2]).length(),o=Ps.set(s[4],s[5],s[6]).length(),a=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Bn.copy(this);let l=1/r,h=1/o,f=1/a;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,e.setFromRotationMatrix(Bn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=mi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),m,p;if(a===mi)m=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Io)m=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=mi){let c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*l,m=(n+s)*h,p,y;if(a===mi)p=(o+r)*f,y=-2*f;else if(a===Io)p=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=y,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ps=new H,Bn=new ce,m0=new H(0,0,0),g0=new H(1,1,1),Ii=new H,no=new H,bn=new H,hu=new ce,uu=new en,ti=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uu.setFromEuler(this),this.setFromQuaternion(uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var No=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},x0=0,fu=new H,Ls=new en,hi=new ce,io=new H,Tr=new H,y0=new H,_0=new en,du=new H(1,0,0),pu=new H(0,1,0),mu=new H(0,0,1),gu={type:"added"},v0={type:"removed"},Ds={type:"childadded",child:null},Ka={type:"childremoved",child:null},nn=class i extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new ti,n=new en,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Qt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new No,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(du,t)}rotateY(t){return this.rotateOnAxis(pu,t)}rotateZ(t){return this.rotateOnAxis(mu,t)}translateOnAxis(t,e){return fu.copy(t).applyQuaternion(this.quaternion),this.position.add(fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(du,t)}translateY(t){return this.translateOnAxis(pu,t)}translateZ(t){return this.translateOnAxis(mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?io.copy(t):io.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Tr,io,this.up):hi.lookAt(io,Tr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(hi),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gu),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(v0),Ka.child=t,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gu),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,y0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,_0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),m=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};nn.DEFAULT_UP=new H(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new H,ui=new H,Qa=new H,fi=new H,Us=new H,Ns=new H,xu=new H,ja=new H,tc=new H,ec=new H,nc=new Ae,ic=new Ae,sc=new Ae,cs=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hn.subVectors(s,e),ui.subVectors(n,e),Qa.subVectors(t,e);let o=Hn.dot(Hn),a=Hn.dot(ui),c=Hn.dot(Qa),l=ui.dot(ui),h=ui.dot(Qa),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(l*c-a*h)*u,p=(o*h-a*c)*u;return r.set(1-m-p,p,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fi.x),c.addScaledVector(o,fi.y),c.addScaledVector(a,fi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return nc.setScalar(0),ic.setScalar(0),sc.setScalar(0),nc.fromBufferAttribute(t,e),ic.fromBufferAttribute(t,n),sc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(nc,r.x),o.addScaledVector(ic,r.y),o.addScaledVector(sc,r.z),o}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),ui.subVectors(t,e),Hn.cross(ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Hn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Us.subVectors(s,n),Ns.subVectors(r,n),ja.subVectors(t,n);let c=Us.dot(ja),l=Ns.dot(ja);if(c<=0&&l<=0)return e.copy(n);tc.subVectors(t,s);let h=Us.dot(tc),f=Ns.dot(tc);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Us,o);ec.subVectors(t,r);let m=Us.dot(ec),p=Ns.dot(ec);if(p>=0&&m<=p)return e.copy(r);let y=m*l-c*p;if(y<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Ns,a);let g=h*p-m*f;if(g<=0&&f-h>=0&&m-p>=0)return xu.subVectors(r,s),a=(f-h)/(f-h+(m-p)),e.copy(s).addScaledVector(xu,a);let d=1/(g+y+u);return o=y*d,a=u*d,e.copy(n).addScaledVector(Us,o).addScaledVector(Ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},so={h:0,s:0,l:0};function rc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=a0(t,1),e=Ze(e,0,1),n=Ze(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=rc(o,r,t+1/3),this.g=rc(o,r,t),this.b=rc(o,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=De){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let n=gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return oe.fromWorkingColorSpace(je.copy(this),t),Math.round(Ze(je.r*255,0,255))*65536+Math.round(Ze(je.g*255,0,255))*256+Math.round(Ze(je.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(je.copy(this),e);let n=je.r,s=je.g,r=je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=De){oe.fromWorkingColorSpace(je.copy(this),t);let e=je.r,n=je.g,s=je.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(so);let n=Va(Pi.h,so.h,e),s=Va(Pi.s,so.s,e),r=Va(Pi.l,so.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Ft;Ft.NAMES=gf;var M0=0,_i=class extends zi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Hr(),this.name="",this.blending=Vs,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=vc,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(n.blending=this.blending),this.side!==Fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_c&&(n.blendSrc=this.blendSrc),this.blendDst!==vc&&(n.blendDst=this.blendDst),this.blendEquation!==as&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ue=class extends _i{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new H,ro=new Wt,re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=eu,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ro.fromBufferAttribute(this,e),ro.applyMatrix3(t),this.setXY(e,ro.x,ro.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=wr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=gn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wr(e,this.array)),e}setX(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wr(e,this.array)),e}setY(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wr(e,this.array)),e}setW(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array),s=gn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array),s=gn(s,this.array),r=gn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==eu&&(t.usage=this.usage),t}};var Fo=class extends re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Oo=class extends re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends re{constructor(t,e,n){super(new Float32Array(t),e,n)}},b0=0,Pn=new ce,oc=new nn,Fs=new H,wn=new yi,Ar=new yi,We=new H,ee=class i extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mf(t)?Oo:Fo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return oc.lookAt(t),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(wn.min,Ar.min),wn.expandByPoint(We),We.addVectors(wn.max,Ar.max),wn.expandByPoint(We)):(wn.expandByPoint(Ar.min),wn.expandByPoint(Ar.max))}wn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)We.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(We));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)We.fromBufferAttribute(a,l),c&&(Fs.fromBufferAttribute(t,l),We.add(Fs)),s=Math.max(s,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new re(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new H,c[A]=new H;let l=new H,h=new H,f=new H,u=new Wt,m=new Wt,p=new Wt,y=new H,g=new H;function d(A,b,E){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,E),u.fromBufferAttribute(r,A),m.fromBufferAttribute(r,b),p.fromBufferAttribute(r,E),h.sub(l),f.sub(l),m.sub(u),p.sub(u);let R=1/(m.x*p.y-p.x*m.y);isFinite(R)&&(y.copy(h).multiplyScalar(p.y).addScaledVector(f,-m.y).multiplyScalar(R),g.copy(f).multiplyScalar(m.x).addScaledVector(h,-p.x).multiplyScalar(R),a[A].add(y),a[b].add(y),a[E].add(y),c[A].add(g),c[b].add(g),c[E].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,b=_.length;A<b;++A){let E=_[A],R=E.start,L=E.count;for(let T=R,C=R+L;T<C;T+=3)d(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let S=new H,x=new H,M=new H,v=new H;function w(A){M.fromBufferAttribute(s,A),v.copy(M);let b=a[A];S.copy(b),S.sub(M.multiplyScalar(M.dot(b))).normalize(),x.crossVectors(v,b);let R=x.dot(c[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,R)}for(let A=0,b=_.length;A<b;++A){let E=_[A],R=E.start,L=E.count;for(let T=R,C=R+L;T<C;T+=3)w(t.getX(T+0)),w(t.getX(T+1)),w(t.getX(T+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,f=new H;if(t)for(let u=0,m=t.count;u<m;u+=3){let p=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),m=0,p=0;for(let y=0,g=c.length;y<g;y++){a.isInterleavedBufferAttribute?m=c[y]*a.data.stride+a.offset:m=c[y]*h;for(let d=0;d<h;d++)u[p++]=l[m++]}return new re(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],m=t(u,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yu=new ce,ns=new Uo,oo=new ki,_u=new H,ao=new H,co=new H,lo=new H,ac=new H,ho=new H,vu=new H,uo=new H,se=class extends nn{constructor(t=new ee,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ho.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(ac.fromBufferAttribute(f,t),o?ho.addScaledVector(ac,h):ho.addScaledVector(ac.sub(e),h))}e.add(ho)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(oo.containsPoint(ns.origin)===!1&&(ns.intersectSphere(oo,_u)===null||ns.origin.distanceToSquared(_u)>(t.far-t.near)**2))&&(yu.copy(r).invert(),ns.copy(t.ray).applyMatrix4(yu),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let g=u[p],d=o[g.materialIndex],_=Math.max(g.start,m.start),S=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let x=_,M=S;x<M;x+=3){let v=a.getX(x),w=a.getX(x+1),A=a.getX(x+2);s=fo(this,d,t,n,l,h,f,v,w,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let g=p,d=y;g<d;g+=3){let _=a.getX(g),S=a.getX(g+1),x=a.getX(g+2);s=fo(this,o,t,n,l,h,f,_,S,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let g=u[p],d=o[g.materialIndex],_=Math.max(g.start,m.start),S=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let x=_,M=S;x<M;x+=3){let v=x,w=x+1,A=x+2;s=fo(this,d,t,n,l,h,f,v,w,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),y=Math.min(c.count,m.start+m.count);for(let g=p,d=y;g<d;g+=3){let _=g,S=g+1,x=g+2;s=fo(this,o,t,n,l,h,f,_,S,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function w0(i,t,e,n,s,r,o,a){let c;if(t.side===tn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Fi,a),c===null)return null;uo.copy(a),uo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(uo);return l<e.near||l>e.far?null:{distance:l,point:uo.clone(),object:i}}function fo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ao),i.getVertexPosition(c,co),i.getVertexPosition(l,lo);let h=w0(i,t,e,n,ao,co,lo,vu);if(h){let f=new H;cs.getBarycoord(vu,ao,co,lo,f),s&&(h.uv=cs.getInterpolatedAttribute(s,a,c,l,f,new Wt)),r&&(h.uv1=cs.getInterpolatedAttribute(r,a,c,l,f,new Wt)),o&&(h.normal=cs.getInterpolatedAttribute(o,a,c,l,f,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new H,materialIndex:0};cs.getNormal(ao,co,lo,u.normal),h.face=u,h.barycoord=f}return h}var sn=class i extends ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,m=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(f,2));function p(y,g,d,_,S,x,M,v,w,A,b){let E=x/w,R=M/A,L=x/2,T=M/2,C=v/2,D=w+1,P=A+1,z=0,O=0,V=new H;for(let J=0;J<P;J++){let tt=J*R-T;for(let vt=0;vt<D;vt++){let ft=vt*E-L;V[y]=ft*_,V[g]=tt*S,V[d]=C,l.push(V.x,V.y,V.z),V[y]=0,V[g]=0,V[d]=v>0?1:-1,h.push(V.x,V.y,V.z),f.push(vt/w),f.push(1-J/A),z+=1}}for(let J=0;J<A;J++)for(let tt=0;tt<w;tt++){let vt=u+tt+D*J,ft=u+tt+D*(J+1),Z=u+(tt+1)+D*(J+1),Q=u+(tt+1)+D*J;c.push(vt,ft,Q),c.push(ft,Z,Q),O+=6}a.addGroup(m,O,b),m+=O,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ln(i){let t={};for(let e=0;e<i.length;e++){let n=Ks(i[e]);for(let s in n)t[s]=n[s]}return t}function S0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var E0={clone:Ks,merge:ln},T0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends _i{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T0,this.fragmentShader=A0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=S0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},zo=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new H,Mu=new Wt,bu=new Wt,Fe=class extends zo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sl*2*Math.atan(Math.tan(Ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,Mu,bu),e.subVectors(bu,Mu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ha*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Os=-90,zs=1,cl=class extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fe(Os,zs,t,e);s.layers=this.layers,this.add(s);let r=new Fe(Os,zs,t,e);r.layers=this.layers,this.add(r);let o=new Fe(Os,zs,t,e);o.layers=this.layers,this.add(o);let a=new Fe(Os,zs,t,e);a.layers=this.layers,this.add(a);let c=new Fe(Os,zs,t,e);c.layers=this.layers,this.add(c);let l=new Fe(Os,zs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Io)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ko=class extends xn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ys,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ll=class extends Gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ko(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Qn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sn(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Ui});r.uniforms.tEquirect.value=e;let o=new se(s,r),a=e.minFilter;return e.minFilter===us&&(e.minFilter=Qn),new cl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},cc=new H,R0=new H,C0=new Qt,pi=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=cc.subVectors(n,e).cross(R0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(cc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||C0.getNormalMatrix(t),s=this.coplanarPoint(cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new ki,po=new H,Fr=class{constructor(t=new pi,e=new pi,n=new pi,s=new pi,r=new pi,o=new pi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],m=s[8],p=s[9],y=s[10],g=s[11],d=s[12],_=s[13],S=s[14],x=s[15];if(n[0].setComponents(c-r,u-l,g-m,x-d).normalize(),n[1].setComponents(c+r,u+l,g+m,x+d).normalize(),n[2].setComponents(c+o,u+h,g+p,x+_).normalize(),n[3].setComponents(c-o,u-h,g-p,x-_).normalize(),n[4].setComponents(c-a,u-f,g-y,x-S).normalize(),e===mi)n[5].setComponents(c+a,u+f,g+y,x+S).normalize();else if(e===Io)n[5].setComponents(a,f,y,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){return is.center.set(0,0,0),is.radius=.7071067811865476,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(po.x=s.normal.x>0?t.max.x:t.min.x,po.y=s.normal.y>0?t.max.y:t.min.y,po.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(po)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function I0(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((m,p)=>m.start-p.start);let u=0;for(let m=1;m<f.length;m++){let p=f[u],y=f[m];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++u,f[u]=y)}f.length=u+1;for(let m=0,p=f.length;m<p;m++){let y=f[m];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var rn=class i extends ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,m=[],p=[],y=[],g=[];for(let d=0;d<h;d++){let _=d*u-o;for(let S=0;S<l;S++){let x=S*f-r;p.push(x,-_,0),y.push(0,0,1),g.push(S/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<a;_++){let S=_+l*d,x=_+l*(d+1),M=_+1+l*(d+1),v=_+1+l*d;m.push(S,x,v),m.push(x,M,v)}this.setIndex(m),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(y,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},P0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L0=`#ifdef USE_ALPHAHASH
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
#endif`,D0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O0=`#ifdef USE_AOMAP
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
#endif`,z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,B0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,H0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W0=`#ifdef USE_IRIDESCENCE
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
#endif`,X0=`#ifdef USE_BUMPMAP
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,tp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,ep=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,np=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yp=`#ifdef USE_GRADIENTMAP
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
}`,_p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,wp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,Sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Cp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ip=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bp=`#if defined( USE_POINTS_UV )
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
#endif`,Hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`#ifdef USE_MORPHTARGETS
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
#endif`,Yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$p=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jp=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,mm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pm=`uniform sampler2D t2D;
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`#include <common>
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
}`,Om=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zm=`#define DISTANCE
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
}`,km=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`uniform float scale;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#define LAMBERT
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
}`,Ym=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Zm=`#define MATCAP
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
}`,$m=`#define MATCAP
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
}`,Jm=`#define NORMAL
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
}`,Km=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Qm=`#define PHONG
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
}`,jm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,tg=`#define STANDARD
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
}`,eg=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,ng=`#define TOON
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
}`,ig=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sg=`uniform float size;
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
}`,rg=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,ag=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,cg=`uniform float rotation;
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
}`,lg=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:P0,alphahash_pars_fragment:L0,alphamap_fragment:D0,alphamap_pars_fragment:U0,alphatest_fragment:N0,alphatest_pars_fragment:F0,aomap_fragment:O0,aomap_pars_fragment:z0,batching_pars_vertex:k0,batching_vertex:B0,begin_vertex:H0,beginnormal_vertex:V0,bsdfs:G0,iridescence_fragment:W0,bumpmap_pars_fragment:X0,clipping_planes_fragment:q0,clipping_planes_pars_fragment:Y0,clipping_planes_pars_vertex:Z0,clipping_planes_vertex:$0,color_fragment:J0,color_pars_fragment:K0,color_pars_vertex:Q0,color_vertex:j0,common:tp,cube_uv_reflection_fragment:ep,defaultnormal_vertex:np,displacementmap_pars_vertex:ip,displacementmap_vertex:sp,emissivemap_fragment:rp,emissivemap_pars_fragment:op,colorspace_fragment:ap,colorspace_pars_fragment:cp,envmap_fragment:lp,envmap_common_pars_fragment:hp,envmap_pars_fragment:up,envmap_pars_vertex:fp,envmap_physical_pars_fragment:wp,envmap_vertex:dp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:xp,gradientmap_pars_fragment:yp,lightmap_pars_fragment:_p,lights_lambert_fragment:vp,lights_lambert_pars_fragment:Mp,lights_pars_begin:bp,lights_toon_fragment:Sp,lights_toon_pars_fragment:Ep,lights_phong_fragment:Tp,lights_phong_pars_fragment:Ap,lights_physical_fragment:Rp,lights_physical_pars_fragment:Cp,lights_fragment_begin:Ip,lights_fragment_maps:Pp,lights_fragment_end:Lp,logdepthbuf_fragment:Dp,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Fp,map_fragment:Op,map_pars_fragment:zp,map_particle_fragment:kp,map_particle_pars_fragment:Bp,metalnessmap_fragment:Hp,metalnessmap_pars_fragment:Vp,morphinstance_vertex:Gp,morphcolor_vertex:Wp,morphnormal_vertex:Xp,morphtarget_pars_vertex:qp,morphtarget_vertex:Yp,normal_fragment_begin:Zp,normal_fragment_maps:$p,normal_pars_fragment:Jp,normal_pars_vertex:Kp,normal_vertex:Qp,normalmap_pars_fragment:jp,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:em,clearcoat_pars_fragment:nm,iridescence_pars_fragment:im,opaque_fragment:sm,packing:rm,premultiplied_alpha_fragment:om,project_vertex:am,dithering_fragment:cm,dithering_pars_fragment:lm,roughnessmap_fragment:hm,roughnessmap_pars_fragment:um,shadowmap_pars_fragment:fm,shadowmap_pars_vertex:dm,shadowmap_vertex:pm,shadowmask_pars_fragment:mm,skinbase_vertex:gm,skinning_pars_vertex:xm,skinning_vertex:ym,skinnormal_vertex:_m,specularmap_fragment:vm,specularmap_pars_fragment:Mm,tonemapping_fragment:bm,tonemapping_pars_fragment:wm,transmission_fragment:Sm,transmission_pars_fragment:Em,uv_pars_fragment:Tm,uv_pars_vertex:Am,uv_vertex:Rm,worldpos_vertex:Cm,background_vert:Im,background_frag:Pm,backgroundCube_vert:Lm,backgroundCube_frag:Dm,cube_vert:Um,cube_frag:Nm,depth_vert:Fm,depth_frag:Om,distanceRGBA_vert:zm,distanceRGBA_frag:km,equirect_vert:Bm,equirect_frag:Hm,linedashed_vert:Vm,linedashed_frag:Gm,meshbasic_vert:Wm,meshbasic_frag:Xm,meshlambert_vert:qm,meshlambert_frag:Ym,meshmatcap_vert:Zm,meshmatcap_frag:$m,meshnormal_vert:Jm,meshnormal_frag:Km,meshphong_vert:Qm,meshphong_frag:jm,meshphysical_vert:tg,meshphysical_frag:eg,meshtoon_vert:ng,meshtoon_frag:ig,points_vert:sg,points_frag:rg,shadow_vert:og,shadow_frag:ag,sprite_vert:cg,sprite_frag:lg},Lt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Kn={basic:{uniforms:ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:ln([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:ln([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:ln([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:ln([Lt.points,Lt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:ln([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:ln([Lt.common,Lt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:ln([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:ln([Lt.sprite,Lt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:ln([Lt.common,Lt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:ln([Lt.lights,Lt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Kn.physical={uniforms:ln([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var mo={r:0,b:0,g:0},ss=new ti,hg=new ce;function ug(i,t,e,n,s,r,o){let a=new Ft(0),c=r===!0?0:1,l,h,f=null,u=0,m=null;function p(_){let S=_.isScene===!0?_.background:null;return S&&S.isTexture&&(S=(_.backgroundBlurriness>0?e:t).get(S)),S}function y(_){let S=!1,x=p(_);x===null?d(a,c):x&&x.isColor&&(d(x,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,S){let x=p(S);x&&(x.isCubeTexture||x.mapping===ta)?(h===void 0&&(h=new se(new sn(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Ks(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,v,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ss.copy(S.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hg.makeRotationFromEuler(ss)),h.material.toneMapped=oe.getTransfer(x.colorSpace)!==ge,(f!==x||u!==x.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=x,u=x.version,m=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new se(new rn(2,2),new yn({name:"BackgroundMaterial",uniforms:Ks(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=oe.getTransfer(x.colorSpace)!==ge,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,u=x.version,m=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,S){_.getRGB(mo,xf(i)),n.buffers.color.setClear(mo.r,mo.g,mo.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),c=S,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(a,c)},render:y,addToRenderList:g}}function fg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(E,R,L,T,C){let D=!1,P=f(T,L,R);r!==P&&(r=P,l(r.object)),D=m(E,T,L,C),D&&p(E,T,L,C),C!==null&&t.update(C,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,x(E,R,L,T),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function f(E,R,L){let T=L.wireframe===!0,C=n[E.id];C===void 0&&(C={},n[E.id]=C);let D=C[R.id];D===void 0&&(D={},C[R.id]=D);let P=D[T];return P===void 0&&(P=u(c()),D[T]=P),P}function u(E){let R=[],L=[],T=[];for(let C=0;C<e;C++)R[C]=0,L[C]=0,T[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:T,object:E,attributes:{},index:null}}function m(E,R,L,T){let C=r.attributes,D=R.attributes,P=0,z=L.getAttributes();for(let O in z)if(z[O].location>=0){let J=C[O],tt=D[O];if(tt===void 0&&(O==="instanceMatrix"&&E.instanceMatrix&&(tt=E.instanceMatrix),O==="instanceColor"&&E.instanceColor&&(tt=E.instanceColor)),J===void 0||J.attribute!==tt||tt&&J.data!==tt.data)return!0;P++}return r.attributesNum!==P||r.index!==T}function p(E,R,L,T){let C={},D=R.attributes,P=0,z=L.getAttributes();for(let O in z)if(z[O].location>=0){let J=D[O];J===void 0&&(O==="instanceMatrix"&&E.instanceMatrix&&(J=E.instanceMatrix),O==="instanceColor"&&E.instanceColor&&(J=E.instanceColor));let tt={};tt.attribute=J,J&&J.data&&(tt.data=J.data),C[O]=tt,P++}r.attributes=C,r.attributesNum=P,r.index=T}function y(){let E=r.newAttributes;for(let R=0,L=E.length;R<L;R++)E[R]=0}function g(E){d(E,0)}function d(E,R){let L=r.newAttributes,T=r.enabledAttributes,C=r.attributeDivisors;L[E]=1,T[E]===0&&(i.enableVertexAttribArray(E),T[E]=1),C[E]!==R&&(i.vertexAttribDivisor(E,R),C[E]=R)}function _(){let E=r.newAttributes,R=r.enabledAttributes;for(let L=0,T=R.length;L<T;L++)R[L]!==E[L]&&(i.disableVertexAttribArray(L),R[L]=0)}function S(E,R,L,T,C,D,P){P===!0?i.vertexAttribIPointer(E,R,L,C,D):i.vertexAttribPointer(E,R,L,T,C,D)}function x(E,R,L,T){y();let C=T.attributes,D=L.getAttributes(),P=R.defaultAttributeValues;for(let z in D){let O=D[z];if(O.location>=0){let V=C[z];if(V===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(V=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(V=E.instanceColor)),V!==void 0){let J=V.normalized,tt=V.itemSize,vt=t.get(V);if(vt===void 0)continue;let ft=vt.buffer,Z=vt.type,Q=vt.bytesPerElement,mt=Z===i.INT||Z===i.UNSIGNED_INT||V.gpuType===Zl;if(V.isInterleavedBufferAttribute){let gt=V.data,St=gt.stride,bt=V.offset;if(gt.isInstancedInterleavedBuffer){for(let $=0;$<O.locationSize;$++)d(O.location+$,gt.meshPerAttribute);E.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let $=0;$<O.locationSize;$++)g(O.location+$);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let $=0;$<O.locationSize;$++)S(O.location+$,tt/O.locationSize,Z,J,St*Q,(bt+tt/O.locationSize*$)*Q,mt)}else{if(V.isInstancedBufferAttribute){for(let gt=0;gt<O.locationSize;gt++)d(O.location+gt,V.meshPerAttribute);E.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let gt=0;gt<O.locationSize;gt++)g(O.location+gt);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let gt=0;gt<O.locationSize;gt++)S(O.location+gt,tt/O.locationSize,Z,J,tt*Q,tt/O.locationSize*gt*Q,mt)}}else if(P!==void 0){let J=P[z];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(O.location,J);break;case 3:i.vertexAttrib3fv(O.location,J);break;case 4:i.vertexAttrib4fv(O.location,J);break;default:i.vertexAttrib1fv(O.location,J)}}}}_()}function M(){A();for(let E in n){let R=n[E];for(let L in R){let T=R[L];for(let C in T)h(T[C].object),delete T[C];delete R[L]}delete n[E]}}function v(E){if(n[E.id]===void 0)return;let R=n[E.id];for(let L in R){let T=R[L];for(let C in T)h(T[C].object),delete T[C];delete R[L]}delete n[E.id]}function w(E){for(let R in n){let L=n[R];if(L[E.id]===void 0)continue;let T=L[E.id];for(let C in T)h(T[C].object),delete T[C];delete L[E.id]}}function A(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:v,releaseStatesOfProgram:w,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function dg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let m=0;for(let p=0;p<f;p++)m+=h[p];e.update(m,n,1)}function c(l,h,f,u){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<l.length;p++)o(l[p],h[p],u[p]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let p=0;for(let y=0;y<f;y++)p+=h[y]*u[y];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function pg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Vn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let A=w===Br&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==xi&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==jn&&!A)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,v=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:M,maxSamples:v}}function mg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new pi,a=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let p=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,d=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,S=_*4,x=d.clippingState||null;c.value=x,x=h(p,u,S,m);for(let M=0;M!==S;++M)x[M]=e[M];d.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,p){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=c.value,p!==!0||g===null){let d=m+y*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<d)&&(g=new Float32Array(d));for(let S=0,x=m;S!==y;++S,x+=4)o.copy(f[S]).applyMatrix4(_,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function gg(i){let t=new WeakMap;function e(o,a){return a===Rc?o.mapping=Ys:a===Cc&&(o.mapping=Zs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Rc||a===Cc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ll(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Bo=class extends zo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hs=4,wu=[.125,.215,.35,.446,.526,.582],ls=20,lc=new Bo,Su=new Ft,hc=null,uc=0,fc=0,dc=!1,os=(1+Math.sqrt(5))/2,ks=1/os,Eu=[new H(-os,ks,0),new H(os,ks,0),new H(-ks,0,os),new H(ks,0,os),new H(0,os,-ks),new H(0,os,ks),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Qs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hc,uc,fc),this._renderer.xr.enabled=dc,t.scissorTest=!1,go(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ys||t.mapping===Zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:Br,format:Vn,colorSpace:ir,depthBuffer:!1},s=Tu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xg(r)),this._blurMaterial=yg(r,t,e)}return s}_compileMaterial(t){let e=new se(this._lodPlanes[0],t);this._renderer.compile(e,lc)}_sceneToCubeUV(t,e,n,s){let a=new Fe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Su),h.toneMapping=Ni,h.autoClear=!1;let m=new Ue({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),p=new se(new sn,m),y=!1,g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,y=!0):(m.color.copy(Su),y=!0);for(let d=0;d<6;d++){let _=d%3;_===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):_===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let S=this._cubeSize;go(s,_*S,d>2?S:0,S,S),h.setRenderTarget(s),y&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ys||t.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Au());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;go(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,lc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Eu[(s-r-1)%Eu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new se(this._lodPlanes[s],l),u=l.uniforms,m=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ls-1),y=r/p,g=isFinite(r)?1+Math.floor(h*y):ls;g>ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ls}`);let d=[],_=0;for(let w=0;w<ls;++w){let A=w/y,b=Math.exp(-A*A/2);d.push(b),w===0?_+=b:w<g&&(_+=2*b)}for(let w=0;w<d.length;w++)d[w]=d[w]/_;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:S}=this;u.dTheta.value=p,u.mipInt.value=S-n;let x=this._sizeLods[s],M=3*x*(s>S-Hs?s-S+Hs:0),v=4*(this._cubeSize-x);go(e,M,v,3*x,2*x),c.setRenderTarget(e),c.render(f,lc)}};function xg(i){let t=[],e=[],n=[],s=i,r=i-Hs+1+wu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Hs?c=wu[o-i+Hs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,p=6,y=3,g=2,d=1,_=new Float32Array(y*p*m),S=new Float32Array(g*p*m),x=new Float32Array(d*p*m);for(let v=0;v<m;v++){let w=v%3*2/3-1,A=v>2?0:-1,b=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];_.set(b,y*p*v),S.set(u,g*p*v);let E=[v,v,v,v,v,v];x.set(E,d*p*v)}let M=new ee;M.setAttribute("position",new re(_,y)),M.setAttribute("uv",new re(S,g)),M.setAttribute("faceIndex",new re(x,d)),t.push(M),s>Hs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Tu(i,t,e){let n=new Gn(i,t,e);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function go(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function yg(i,t,e){let n=new Float32Array(ls),s=new H(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Au(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eh(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Ru(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function eh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function _g(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Rc||c===Cc,h=c===Ys||c===Zs;if(l||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Qs(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return l&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Qs(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function vg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ir("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Mg(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let y=u.morphAttributes[p];for(let g=0,d=y.length;g<d;g++)t.remove(y[g])}u.removeEventListener("dispose",o),delete s[u.id];let m=r.get(u);m&&(t.remove(m),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER);let m=f.morphAttributes;for(let p in m){let y=m[p];for(let g=0,d=y.length;g<d;g++)t.update(y[g],i.ARRAY_BUFFER)}}function l(f){let u=[],m=f.index,p=f.attributes.position,y=0;if(m!==null){let _=m.array;y=m.version;for(let S=0,x=_.length;S<x;S+=3){let M=_[S+0],v=_[S+1],w=_[S+2];u.push(M,v,v,w,w,M)}}else if(p!==void 0){let _=p.array;y=p.version;for(let S=0,x=_.length/3-1;S<x;S+=3){let M=S+0,v=S+1,w=S+2;u.push(M,v,v,w,w,M)}}else return;let g=new(mf(u)?Oo:Fo)(u,1);g.version=y;let d=r.get(f);d&&t.remove(d),r.set(f,g)}function h(f){let u=r.get(f);if(u){let m=f.index;m!==null&&u.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function bg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,m){i.drawElements(n,m,r,u*o),e.update(m,n,1)}function l(u,m,p){p!==0&&(i.drawElementsInstanced(n,m,r,u*o,p),e.update(m,n,p))}function h(u,m,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,u,0,p);let g=0;for(let d=0;d<p;d++)g+=m[d];e.update(g,n,1)}function f(u,m,p,y){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<u.length;d++)l(u[d]/o,m[d],y[d]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,u,0,y,0,p);let d=0;for(let _=0;_<p;_++)d+=m[_]*y[_];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function wg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sg(i,t,e){let n=new WeakMap,s=new Ae;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let b=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;m===!0&&(S=1),p===!0&&(S=2),y===!0&&(S=3);let x=a.attributes.position.count*S,M=1;x>t.maxTextureSize&&(M=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let v=new Float32Array(x*M*4*f),w=new Do(v,x,M,f);w.type=jn,w.needsUpdate=!0;let A=S*4;for(let E=0;E<f;E++){let R=g[E],L=d[E],T=_[E],C=x*M*4*E;for(let D=0;D<R.count;D++){let P=D*A;m===!0&&(s.fromBufferAttribute(R,D),v[C+P+0]=s.x,v[C+P+1]=s.y,v[C+P+2]=s.z,v[C+P+3]=0),p===!0&&(s.fromBufferAttribute(L,D),v[C+P+4]=s.x,v[C+P+5]=s.y,v[C+P+6]=s.z,v[C+P+7]=0),y===!0&&(s.fromBufferAttribute(T,D),v[C+P+8]=s.x,v[C+P+9]=s.y,v[C+P+10]=s.z,v[C+P+11]=T.itemSize===4?s.w:1)}}u={count:f,texture:w,size:new Wt(x,M)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let y=0;y<l.length;y++)m+=l[y];let p=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Eg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Ho=class extends xn{constructor(t,e,n,s,r,o,a,c,l,h=Gs){if(h!==Gs&&h!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gs&&(n=fs),n===void 0&&h===Js&&(n=$s),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Sn,this.minFilter=c!==void 0?c:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},_f=new xn,Cu=new Ho(1,1),vf=new Do,Mf=new al,bf=new ko,Iu=[],Pu=[],Lu=new Float32Array(16),Du=new Float32Array(9),Uu=new Float32Array(4);function sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Iu[s];if(r===void 0&&(r=new Float32Array(s),Iu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function na(i,t){let e=Pu[t];e===void 0&&(e=new Int32Array(t),Pu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function Ig(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;Uu.set(n),i.uniformMatrix2fv(this.addr,!1,Uu),ke(e,n)}}function Pg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;Du.set(n),i.uniformMatrix3fv(this.addr,!1,Du),ke(e,n)}}function Lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;Lu.set(n),i.uniformMatrix4fv(this.addr,!1,Lu),ke(e,n)}}function Dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function Og(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function Hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Cu.compareFunction=pf,r=Cu):r=_f,e.setTexture2D(t||r,s)}function Vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Mf,s)}function Gg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||bf,s)}function Wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vf,s)}function Xg(i){switch(i){case 5126:return Tg;case 35664:return Ag;case 35665:return Rg;case 35666:return Cg;case 35674:return Ig;case 35675:return Pg;case 35676:return Lg;case 5124:case 35670:return Dg;case 35667:case 35671:return Ug;case 35668:case 35672:return Ng;case 35669:case 35673:return Fg;case 5125:return Og;case 36294:return zg;case 36295:return kg;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Wg}}function qg(i,t){i.uniform1fv(this.addr,t)}function Yg(i,t){let e=sr(t,this.size,2);i.uniform2fv(this.addr,e)}function Zg(i,t){let e=sr(t,this.size,3);i.uniform3fv(this.addr,e)}function $g(i,t){let e=sr(t,this.size,4);i.uniform4fv(this.addr,e)}function Jg(i,t){let e=sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Kg(i,t){let e=sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Qg(i,t){let e=sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function jg(i,t){i.uniform1iv(this.addr,t)}function t1(i,t){i.uniform2iv(this.addr,t)}function e1(i,t){i.uniform3iv(this.addr,t)}function n1(i,t){i.uniform4iv(this.addr,t)}function i1(i,t){i.uniform1uiv(this.addr,t)}function s1(i,t){i.uniform2uiv(this.addr,t)}function r1(i,t){i.uniform3uiv(this.addr,t)}function o1(i,t){i.uniform4uiv(this.addr,t)}function a1(i,t,e){let n=this.cache,s=t.length,r=na(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||_f,r[o])}function c1(i,t,e){let n=this.cache,s=t.length,r=na(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Mf,r[o])}function l1(i,t,e){let n=this.cache,s=t.length,r=na(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||bf,r[o])}function h1(i,t,e){let n=this.cache,s=t.length,r=na(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||vf,r[o])}function u1(i){switch(i){case 5126:return qg;case 35664:return Yg;case 35665:return Zg;case 35666:return $g;case 35674:return Jg;case 35675:return Kg;case 35676:return Qg;case 5124:case 35670:return jg;case 35667:case 35671:return t1;case 35668:case 35672:return e1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return h1}}var hl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xg(e.type)}},ul=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=u1(e.type)}},fl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},pc=/(\w+)(\])?(\[|\.)?/g;function Nu(i,t){i.seq.push(t),i.map[t.id]=t}function f1(i,t,e){let n=i.name,s=n.length;for(pc.lastIndex=0;;){let r=pc.exec(n),o=pc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Nu(e,l===void 0?new hl(a,i,t):new ul(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new fl(a),Nu(e,f)),e=f}}}var Xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);f1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Fu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var d1=37297,p1=0;function m1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ou=new Qt;function g1(i){oe._getMatrix(Ou,oe.workingColorSpace,i);let t=`mat3( ${Ou.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case ea:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+m1(i.getShaderSource(t),o)}else return s}function x1(i,t){let e=g1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function y1(i,t){let e;switch(t){case Wd:e="Linear";break;case Xd:e="Reinhard";break;case qd:e="Cineon";break;case Yl:e="ACESFilmic";break;case Zd:e="AgX";break;case $d:e="Neutral";break;case Yd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xo=new H;function _1(){oe.getLuminanceCoefficients(xo);let i=xo.x.toFixed(4),t=xo.y.toFixed(4),e=xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function M1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function b1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Pr(i){return i!==""}function ku(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w1=/^[ \t]*#include +<([\w\d./]+)>/gm;function dl(i){return i.replace(w1,E1)}var S1=new Map;function E1(i,t){let e=te[t];if(e===void 0){let n=S1.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return dl(e)}var T1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hu(i){return i.replace(T1,A1)}function A1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function R1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===tf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ql?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function C1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ys:case Zs:t="ENVMAP_TYPE_CUBE";break;case ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Zs:t="ENVMAP_MODE_REFRACTION";break}return t}function P1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ef:t="ENVMAP_BLENDING_MULTIPLY";break;case Vd:t="ENVMAP_BLENDING_MIX";break;case Gd:t="ENVMAP_BLENDING_ADD";break}return t}function L1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function D1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=R1(e),l=C1(e),h=I1(e),f=P1(e),u=L1(e),m=v1(e),p=M1(r),y=s.createProgram(),g,d,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Pr).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Pr).join(`
`),d.length>0&&(d+=`
`)):(g=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),d=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?te.tonemapping_pars_fragment:"",e.toneMapping!==Ni?y1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,x1("linearToOutputTexel",e.outputColorSpace),_1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pr).join(`
`)),o=dl(o),o=ku(o,e),o=Bu(o,e),a=dl(a),a=ku(a,e),a=Bu(a,e),o=Hu(o),a=Hu(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=_+g+o,x=_+d+a,M=Fu(s,s.VERTEX_SHADER,S),v=Fu(s,s.FRAGMENT_SHADER,x);s.attachShader(y,M),s.attachShader(y,v),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function w(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(y).trim(),T=s.getShaderInfoLog(M).trim(),C=s.getShaderInfoLog(v).trim(),D=!0,P=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,M,v);else{let z=zu(s,M,"vertex"),O=zu(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+z+`
`+O)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(T===""||C==="")&&(P=!1);P&&(R.diagnostics={runnable:D,programLog:L,vertexShader:{log:T,prefix:g},fragmentShader:{log:C,prefix:d}})}s.deleteShader(M),s.deleteShader(v),A=new Xs(s,y),b=b1(s,y)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(y,d1)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=p1++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=M,this.fragmentShader=v,this}var U1=0,pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ml(t),e.set(t,n)),n}},ml=class{constructor(t){this.id=U1++,this.code=t,this.usedTimes=0}};function N1(i,t,e,n,s,r,o){let a=new No,c=new pl,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,m=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,E,R,L,T){let C=L.fog,D=T.geometry,P=b.isMeshStandardMaterial?L.environment:null,z=(b.isMeshStandardMaterial?e:t).get(b.envMap||P),O=z&&z.mapping===ta?z.image.height:null,V=p[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let J=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,tt=J!==void 0?J.length:0,vt=0;D.morphAttributes.position!==void 0&&(vt=1),D.morphAttributes.normal!==void 0&&(vt=2),D.morphAttributes.color!==void 0&&(vt=3);let ft,Z,Q,mt;if(V){let Ot=Kn[V];ft=Ot.vertexShader,Z=Ot.fragmentShader}else ft=b.vertexShader,Z=b.fragmentShader,c.update(b),Q=c.getVertexShaderID(b),mt=c.getFragmentShaderID(b);let gt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),bt=T.isInstancedMesh===!0,$=T.isBatchedMesh===!0,K=!!b.map,_t=!!b.matcap,Ct=!!z,B=!!b.aoMap,Gt=!!b.lightMap,at=!!b.bumpMap,xt=!!b.normalMap,lt=!!b.displacementMap,wt=!!b.emissiveMap,Tt=!!b.metalnessMap,F=!!b.roughnessMap,I=b.anisotropy>0,W=b.clearcoat>0,ct=b.dispersion>0,dt=b.iridescence>0,yt=b.sheen>0,Nt=b.transmission>0,Rt=I&&!!b.anisotropyMap,Pt=W&&!!b.clearcoatMap,Jt=W&&!!b.clearcoatNormalMap,Et=W&&!!b.clearcoatRoughnessMap,N=dt&&!!b.iridescenceMap,G=dt&&!!b.iridescenceThicknessMap,j=yt&&!!b.sheenColorMap,et=yt&&!!b.sheenRoughnessMap,nt=!!b.specularMap,ht=!!b.specularColorMap,Mt=!!b.specularIntensityMap,k=Nt&&!!b.transmissionMap,ot=Nt&&!!b.thicknessMap,X=!!b.gradientMap,it=!!b.alphaMap,pt=b.alphaTest>0,ut=!!b.alphaHash,It=!!b.extensions,Ut=Ni;b.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Ut=i.toneMapping);let Ht={shaderID:V,shaderType:b.type,shaderName:b.name,vertexShader:ft,fragmentShader:Z,defines:b.defines,customVertexShaderID:Q,customFragmentShaderID:mt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:$,batchingColor:$&&T._colorsTexture!==null,instancing:bt,instancingColor:bt&&T.instanceColor!==null,instancingMorph:bt&&T.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:ir,alphaToCoverage:!!b.alphaToCoverage,map:K,matcap:_t,envMap:Ct,envMapMode:Ct&&z.mapping,envMapCubeUVHeight:O,aoMap:B,lightMap:Gt,bumpMap:at,normalMap:xt,displacementMap:u&&lt,emissiveMap:wt,normalMapObjectSpace:xt&&b.normalMapType===jd,normalMapTangentSpace:xt&&b.normalMapType===df,metalnessMap:Tt,roughnessMap:F,anisotropy:I,anisotropyMap:Rt,clearcoat:W,clearcoatMap:Pt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:Et,dispersion:ct,iridescence:dt,iridescenceMap:N,iridescenceThicknessMap:G,sheen:yt,sheenColorMap:j,sheenRoughnessMap:et,specularMap:nt,specularColorMap:ht,specularIntensityMap:Mt,transmission:Nt,transmissionMap:k,thicknessMap:ot,gradientMap:X,opaque:b.transparent===!1&&b.blending===Vs&&b.alphaToCoverage===!1,alphaMap:it,alphaTest:pt,alphaHash:ut,combine:b.combine,mapUv:K&&y(b.map.channel),aoMapUv:B&&y(b.aoMap.channel),lightMapUv:Gt&&y(b.lightMap.channel),bumpMapUv:at&&y(b.bumpMap.channel),normalMapUv:xt&&y(b.normalMap.channel),displacementMapUv:lt&&y(b.displacementMap.channel),emissiveMapUv:wt&&y(b.emissiveMap.channel),metalnessMapUv:Tt&&y(b.metalnessMap.channel),roughnessMapUv:F&&y(b.roughnessMap.channel),anisotropyMapUv:Rt&&y(b.anisotropyMap.channel),clearcoatMapUv:Pt&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:N&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:G&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:j&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:et&&y(b.sheenRoughnessMap.channel),specularMapUv:nt&&y(b.specularMap.channel),specularColorMapUv:ht&&y(b.specularColorMap.channel),specularIntensityMapUv:Mt&&y(b.specularIntensityMap.channel),transmissionMapUv:k&&y(b.transmissionMap.channel),thicknessMapUv:ot&&y(b.thicknessMap.channel),alphaMapUv:it&&y(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(xt||I),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!D.attributes.uv&&(K||it),fog:!!C,useFog:b.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:St,skinning:T.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:vt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ut,decodeVideoTexture:K&&b.map.isVideoTexture===!0&&oe.getTransfer(b.map.colorSpace)===ge,decodeVideoTextureEmissive:wt&&b.emissiveMap.isVideoTexture===!0&&oe.getTransfer(b.emissiveMap.colorSpace)===ge,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ae,flipSided:b.side===tn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:It&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&b.extensions.multiDraw===!0||$)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function d(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)E.push(R),E.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(_(E,b),S(E,b),E.push(i.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function _(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function S(b,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let E=p[b.type],R;if(E){let L=Kn[E];R=E0.clone(L.uniforms)}else R=b.uniforms;return R}function M(b,E){let R;for(let L=0,T=h.length;L<T;L++){let C=h[L];if(C.cacheKey===E){R=C,++R.usedTimes;break}}return R===void 0&&(R=new D1(i,E,b,r),h.push(R)),R}function v(b){if(--b.usedTimes===0){let E=h.indexOf(b);h[E]=h[h.length-1],h.pop(),b.destroy()}}function w(b){c.remove(b)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:x,acquireProgram:M,releaseProgram:v,releaseShaderCache:w,programs:h,dispose:A}}function F1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function O1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Gu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,m,p,y,g){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:m,groupOrder:p,renderOrder:f.renderOrder,z:y,group:g},i[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=m,d.groupOrder=p,d.renderOrder=f.renderOrder,d.z=y,d.group=g),t++,d}function a(f,u,m,p,y,g){let d=o(f,u,m,p,y,g);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):e.push(d)}function c(f,u,m,p,y,g){let d=o(f,u,m,p,y,g);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,u){e.length>1&&e.sort(f||O1),n.length>1&&n.sort(u||Gu),s.length>1&&s.sort(u||Gu)}function h(){for(let f=t,u=i.length;f<u;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function z1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Wu,i.set(n,[o])):s>=r.length?(o=new Wu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function k1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Ft};break;case"SpotLight":e={position:new H,direction:new H,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function B1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var H1=0;function V1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function G1(i){let t=new k1,e=B1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new ce,o=new ce;function a(l){let h=0,f=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let m=0,p=0,y=0,g=0,d=0,_=0,S=0,x=0,M=0,v=0,w=0;l.sort(V1);for(let b=0,E=l.length;b<E;b++){let R=l[b],L=R.color,T=R.intensity,C=R.distance,D=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*T,f+=L.g*T,u+=L.b*T;else if(R.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(R.sh.coefficients[P],T);w++}else if(R.isDirectionalLight){let P=t.get(R);if(P.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let z=R.shadow,O=e.get(R);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,n.directionalShadow[m]=O,n.directionalShadowMap[m]=D,n.directionalShadowMatrix[m]=R.shadow.matrix,_++}n.directional[m]=P,m++}else if(R.isSpotLight){let P=t.get(R);P.position.setFromMatrixPosition(R.matrixWorld),P.color.copy(L).multiplyScalar(T),P.distance=C,P.coneCos=Math.cos(R.angle),P.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),P.decay=R.decay,n.spot[y]=P;let z=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,z.updateMatrices(R),R.castShadow&&v++),n.spotLightMatrix[y]=z.matrix,R.castShadow){let O=e.get(R);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,n.spotShadow[y]=O,n.spotShadowMap[y]=D,x++}y++}else if(R.isRectAreaLight){let P=t.get(R);P.color.copy(L).multiplyScalar(T),P.halfWidth.set(R.width*.5,0,0),P.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=P,g++}else if(R.isPointLight){let P=t.get(R);if(P.color.copy(R.color).multiplyScalar(R.intensity),P.distance=R.distance,P.decay=R.decay,R.castShadow){let z=R.shadow,O=e.get(R);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,n.pointShadow[p]=O,n.pointShadowMap[p]=D,n.pointShadowMatrix[p]=R.shadow.matrix,S++}n.point[p]=P,p++}else if(R.isHemisphereLight){let P=t.get(R);P.skyColor.copy(R.color).multiplyScalar(T),P.groundColor.copy(R.groundColor).multiplyScalar(T),n.hemi[d]=P,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let A=n.hash;(A.directionalLength!==m||A.pointLength!==p||A.spotLength!==y||A.rectAreaLength!==g||A.hemiLength!==d||A.numDirectionalShadows!==_||A.numPointShadows!==S||A.numSpotShadows!==x||A.numSpotMaps!==M||A.numLightProbes!==w)&&(n.directional.length=m,n.spot.length=y,n.rectArea.length=g,n.point.length=p,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+M-v,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=w,A.directionalLength=m,A.pointLength=p,A.spotLength=y,A.rectAreaLength=g,A.hemiLength=d,A.numDirectionalShadows=_,A.numPointShadows=S,A.numSpotShadows=x,A.numSpotMaps=M,A.numLightProbes=w,n.version=H1++)}function c(l,h){let f=0,u=0,m=0,p=0,y=0,g=h.matrixWorldInverse;for(let d=0,_=l.length;d<_;d++){let S=l[d];if(S.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(S.isSpotLight){let x=n.spot[m];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),m++}else if(S.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(S.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),u++}else if(S.isHemisphereLight){let x=n.hemi[y];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(g),y++}}}return{setup:a,setupView:c,state:n}}function Xu(i){let t=new G1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function W1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Xu(i),t.set(s,[a])):r>=o.length?(a=new Xu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var gl=class extends _i{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xl=class extends _i{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},X1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Y1(i,t,e){let n=new Fr,s=new Wt,r=new Wt,o=new Ae,a=new gl({depthPacking:Qd}),c=new xl,l={},h=e.maxTextureSize,f={[Fi]:tn,[tn]:Fi,[ae]:ae},u=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:X1,fragmentShader:q1}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let p=new ee;p.setAttribute("position",new re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new se(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tf;let d=this.type;this.render=function(v,w,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;let b=i.getRenderTarget(),E=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ui),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let T=d!==di&&this.type===di,C=d===di&&this.type!==di;for(let D=0,P=v.length;D<P;D++){let z=v[D],O=z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let V=O.getFrameExtents();if(s.multiply(V),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,O.mapSize.y=r.y)),O.map===null||T===!0||C===!0){let tt=this.type!==di?{minFilter:Sn,magFilter:Sn}:{};O.map!==null&&O.map.dispose(),O.map=new Gn(s.x,s.y,tt),O.map.texture.name=z.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let J=O.getViewportCount();for(let tt=0;tt<J;tt++){let vt=O.getViewport(tt);o.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),L.viewport(o),O.updateMatrices(z,tt),n=O.getFrustum(),x(w,A,O.camera,z,this.type)}O.isPointLightShadow!==!0&&this.type===di&&_(O,A),O.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(b,E,R)};function _(v,w){let A=t.update(y);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,m.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Gn(s.x,s.y)),u.uniforms.shadow_pass.value=v.map.texture,u.uniforms.resolution.value=v.mapSize,u.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(w,null,A,u,y,null),m.uniforms.shadow_pass.value=v.mapPass.texture,m.uniforms.resolution.value=v.mapSize,m.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(w,null,A,m,y,null)}function S(v,w,A,b){let E=null,R=A.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(R!==void 0)E=R;else if(E=A.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let L=E.uuid,T=w.uuid,C=l[L];C===void 0&&(C={},l[L]=C);let D=C[T];D===void 0&&(D=E.clone(),C[T]=D,w.addEventListener("dispose",M)),E=D}if(E.visible=w.visible,E.wireframe=w.wireframe,b===di?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:f[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,A.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=i.properties.get(E);L.light=A}return E}function x(v,w,A,b,E){if(v.visible===!1)return;if(v.layers.test(w.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&E===di)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,v.matrixWorld);let T=t.update(v),C=v.material;if(Array.isArray(C)){let D=T.groups;for(let P=0,z=D.length;P<z;P++){let O=D[P],V=C[O.materialIndex];if(V&&V.visible){let J=S(v,V,b,E);v.onBeforeShadow(i,v,w,A,T,J,O),i.renderBufferDirect(A,null,T,J,v,O),v.onAfterShadow(i,v,w,A,T,J,O)}}}else if(C.visible){let D=S(v,C,b,E);v.onBeforeShadow(i,v,w,A,T,D,null),i.renderBufferDirect(A,null,T,D,v,null),v.onAfterShadow(i,v,w,A,T,D,null)}}let L=v.children;for(let T=0,C=L.length;T<C;T++)x(L[T],w,A,b,E)}function M(v){v.target.removeEventListener("dispose",M);for(let A in l){let b=l[A],E=v.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}var Z1={[Mc]:bc,[wc]:Tc,[Sc]:Ac,[qs]:Ec,[bc]:Mc,[Tc]:wc,[Ac]:Sc,[Ec]:qs};function $1(i,t){function e(){let k=!1,ot=new Ae,X=null,it=new Ae(0,0,0,0);return{setMask:function(pt){X!==pt&&!k&&(i.colorMask(pt,pt,pt,pt),X=pt)},setLocked:function(pt){k=pt},setClear:function(pt,ut,It,Ut,Ht){Ht===!0&&(pt*=Ut,ut*=Ut,It*=Ut),ot.set(pt,ut,It,Ut),it.equals(ot)===!1&&(i.clearColor(pt,ut,It,Ut),it.copy(ot))},reset:function(){k=!1,X=null,it.set(-1,0,0,0)}}}function n(){let k=!1,ot=!1,X=null,it=null,pt=null;return{setReversed:function(ut){if(ot!==ut){let It=t.get("EXT_clip_control");ot?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);let Ut=pt;pt=null,this.setClear(Ut)}ot=ut},getReversed:function(){return ot},setTest:function(ut){ut?gt(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(ut){X!==ut&&!k&&(i.depthMask(ut),X=ut)},setFunc:function(ut){if(ot&&(ut=Z1[ut]),it!==ut){switch(ut){case Mc:i.depthFunc(i.NEVER);break;case bc:i.depthFunc(i.ALWAYS);break;case wc:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case Sc:i.depthFunc(i.EQUAL);break;case Ec:i.depthFunc(i.GEQUAL);break;case Tc:i.depthFunc(i.GREATER);break;case Ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=ut}},setLocked:function(ut){k=ut},setClear:function(ut){pt!==ut&&(ot&&(ut=1-ut),i.clearDepth(ut),pt=ut)},reset:function(){k=!1,X=null,it=null,pt=null,ot=!1}}}function s(){let k=!1,ot=null,X=null,it=null,pt=null,ut=null,It=null,Ut=null,Ht=null;return{setTest:function(Ot){k||(Ot?gt(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(Ot){ot!==Ot&&!k&&(i.stencilMask(Ot),ot=Ot)},setFunc:function(Ot,ne,be){(X!==Ot||it!==ne||pt!==be)&&(i.stencilFunc(Ot,ne,be),X=Ot,it=ne,pt=be)},setOp:function(Ot,ne,be){(ut!==Ot||It!==ne||Ut!==be)&&(i.stencilOp(Ot,ne,be),ut=Ot,It=ne,Ut=be)},setLocked:function(Ot){k=Ot},setClear:function(Ot){Ht!==Ot&&(i.clearStencil(Ot),Ht=Ot)},reset:function(){k=!1,ot=null,X=null,it=null,pt=null,ut=null,It=null,Ut=null,Ht=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,m=[],p=null,y=!1,g=null,d=null,_=null,S=null,x=null,M=null,v=null,w=new Ft(0,0,0),A=0,b=!1,E=null,R=null,L=null,T=null,C=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,z=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(O)[1]),P=z>=1):O.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),P=z>=2);let V=null,J={},tt=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),ft=new Ae().fromArray(tt),Z=new Ae().fromArray(vt);function Q(k,ot,X,it){let pt=new Uint8Array(4),ut=i.createTexture();i.bindTexture(k,ut),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<X;It++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(ot+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return ut}let mt={};mt[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),o.setFunc(qs),at(!1),xt(Zh),gt(i.CULL_FACE),B(Ui);function gt(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function St(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function bt(k,ot){return f[k]!==ot?(i.bindFramebuffer(k,ot),f[k]=ot,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ot),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function $(k,ot){let X=m,it=!1;if(k){X=u.get(ot),X===void 0&&(X=[],u.set(ot,X));let pt=k.textures;if(X.length!==pt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,It=pt.length;ut<It;ut++)X[ut]=i.COLOR_ATTACHMENT0+ut;X.length=pt.length,it=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,it=!0);it&&i.drawBuffers(X)}function K(k){return p!==k?(i.useProgram(k),p=k,!0):!1}let _t={[as]:i.FUNC_ADD,[Ed]:i.FUNC_SUBTRACT,[Td]:i.FUNC_REVERSE_SUBTRACT};_t[Ad]=i.MIN,_t[Rd]=i.MAX;let Ct={[Cd]:i.ZERO,[Id]:i.ONE,[Pd]:i.SRC_COLOR,[_c]:i.SRC_ALPHA,[Od]:i.SRC_ALPHA_SATURATE,[Nd]:i.DST_COLOR,[Dd]:i.DST_ALPHA,[Ld]:i.ONE_MINUS_SRC_COLOR,[vc]:i.ONE_MINUS_SRC_ALPHA,[Fd]:i.ONE_MINUS_DST_COLOR,[Ud]:i.ONE_MINUS_DST_ALPHA,[zd]:i.CONSTANT_COLOR,[kd]:i.ONE_MINUS_CONSTANT_COLOR,[Bd]:i.CONSTANT_ALPHA,[Hd]:i.ONE_MINUS_CONSTANT_ALPHA};function B(k,ot,X,it,pt,ut,It,Ut,Ht,Ot){if(k===Ui){y===!0&&(St(i.BLEND),y=!1);return}if(y===!1&&(gt(i.BLEND),y=!0),k!==Sd){if(k!==g||Ot!==b){if((d!==as||x!==as)&&(i.blendEquation(i.FUNC_ADD),d=as,x=as),Ot)switch(k){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ro:i.blendFunc(i.ONE,i.ONE);break;case $h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ro:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case $h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,S=null,M=null,v=null,w.set(0,0,0),A=0,g=k,b=Ot}return}pt=pt||ot,ut=ut||X,It=It||it,(ot!==d||pt!==x)&&(i.blendEquationSeparate(_t[ot],_t[pt]),d=ot,x=pt),(X!==_||it!==S||ut!==M||It!==v)&&(i.blendFuncSeparate(Ct[X],Ct[it],Ct[ut],Ct[It]),_=X,S=it,M=ut,v=It),(Ut.equals(w)===!1||Ht!==A)&&(i.blendColor(Ut.r,Ut.g,Ut.b,Ht),w.copy(Ut),A=Ht),g=k,b=!1}function Gt(k,ot){k.side===ae?St(i.CULL_FACE):gt(i.CULL_FACE);let X=k.side===tn;ot&&(X=!X),at(X),k.blending===Vs&&k.transparent===!1?B(Ui):B(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let it=k.stencilWrite;a.setTest(it),it&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),wt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(k){E!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),E=k)}function xt(k){k!==bd?(gt(i.CULL_FACE),k!==R&&(k===Zh?i.cullFace(i.BACK):k===wd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),R=k}function lt(k){k!==L&&(P&&i.lineWidth(k),L=k)}function wt(k,ot,X){k?(gt(i.POLYGON_OFFSET_FILL),(T!==ot||C!==X)&&(i.polygonOffset(ot,X),T=ot,C=X)):St(i.POLYGON_OFFSET_FILL)}function Tt(k){k?gt(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function F(k){k===void 0&&(k=i.TEXTURE0+D-1),V!==k&&(i.activeTexture(k),V=k)}function I(k,ot,X){X===void 0&&(V===null?X=i.TEXTURE0+D-1:X=V);let it=J[X];it===void 0&&(it={type:void 0,texture:void 0},J[X]=it),(it.type!==k||it.texture!==ot)&&(V!==X&&(i.activeTexture(X),V=X),i.bindTexture(k,ot||mt[k]),it.type=k,it.texture=ot)}function W(){let k=J[V];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Jt(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function N(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function G(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(k){ft.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ft.copy(k))}function et(k){Z.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Z.copy(k))}function nt(k,ot){let X=l.get(ot);X===void 0&&(X=new WeakMap,l.set(ot,X));let it=X.get(k);it===void 0&&(it=i.getUniformBlockIndex(ot,k.name),X.set(k,it))}function ht(k,ot){let it=l.get(ot).get(k);c.get(ot)!==it&&(i.uniformBlockBinding(ot,it,k.__bindingPointIndex),c.set(ot,it))}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},V=null,J={},f={},u=new WeakMap,m=[],p=null,y=!1,g=null,d=null,_=null,S=null,x=null,M=null,v=null,w=new Ft(0,0,0),A=0,b=!1,E=null,R=null,L=null,T=null,C=null,ft.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:St,bindFramebuffer:bt,drawBuffers:$,useProgram:K,setBlending:B,setMaterial:Gt,setFlipSided:at,setCullFace:xt,setLineWidth:lt,setPolygonOffset:wt,setScissorTest:Tt,activeTexture:F,bindTexture:I,unbindTexture:W,compressedTexImage2D:ct,compressedTexImage3D:dt,texImage2D:N,texImage3D:G,updateUBOMapping:nt,uniformBlockBinding:ht,texStorage2D:Jt,texStorage3D:Et,texSubImage2D:yt,texSubImage3D:Nt,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Pt,scissor:j,viewport:et,reset:Mt}}function qu(i,t,e,n){let s=J1(n);switch(e){case af:return i*t;case lf:return i*t;case hf:return i*t*2;case Kl:return i*t/s.components*s.byteLength;case Ql:return i*t/s.components*s.byteLength;case uf:return i*t*2/s.components*s.byteLength;case jl:return i*t*2/s.components*s.byteLength;case cf:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case th:return i*t*4/s.components*s.byteLength;case wo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Eo:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lc:case Uc:return Math.max(i,16)*Math.max(t,8)/4;case Pc:case Dc:return Math.max(i,8)*Math.max(t,8)/2;case Nc:case Fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Kc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ao:case Qc:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ff:case tl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case el:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function J1(i){switch(i){case xi:case sf:return{byteLength:1,components:1};case Nr:case rf:case Br:return{byteLength:2,components:1};case $l:case Jl:return{byteLength:2,components:4};case fs:case Zl:case jn:return{byteLength:4,components:1};case of:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function K1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Wt,h=new WeakMap,f,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,I){return m?new OffscreenCanvas(F,I):Po("canvas")}function y(F,I,W){let ct=1,dt=Tt(F);if((dt.width>W||dt.height>W)&&(ct=W/Math.max(dt.width,dt.height)),ct<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let yt=Math.floor(ct*dt.width),Nt=Math.floor(ct*dt.height);f===void 0&&(f=p(yt,Nt));let Rt=I?p(yt,Nt):f;return Rt.width=yt,Rt.height=Nt,Rt.getContext("2d").drawImage(F,0,0,yt,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+yt+"x"+Nt+")."),Rt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),F;return F}function g(F){return F.generateMipmaps}function d(F){i.generateMipmap(F)}function _(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(F,I,W,ct,dt=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let yt=I;if(I===i.RED&&(W===i.FLOAT&&(yt=i.R32F),W===i.HALF_FLOAT&&(yt=i.R16F),W===i.UNSIGNED_BYTE&&(yt=i.R8)),I===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(yt=i.R8UI),W===i.UNSIGNED_SHORT&&(yt=i.R16UI),W===i.UNSIGNED_INT&&(yt=i.R32UI),W===i.BYTE&&(yt=i.R8I),W===i.SHORT&&(yt=i.R16I),W===i.INT&&(yt=i.R32I)),I===i.RG&&(W===i.FLOAT&&(yt=i.RG32F),W===i.HALF_FLOAT&&(yt=i.RG16F),W===i.UNSIGNED_BYTE&&(yt=i.RG8)),I===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(yt=i.RG8UI),W===i.UNSIGNED_SHORT&&(yt=i.RG16UI),W===i.UNSIGNED_INT&&(yt=i.RG32UI),W===i.BYTE&&(yt=i.RG8I),W===i.SHORT&&(yt=i.RG16I),W===i.INT&&(yt=i.RG32I)),I===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(yt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(yt=i.RGB16UI),W===i.UNSIGNED_INT&&(yt=i.RGB32UI),W===i.BYTE&&(yt=i.RGB8I),W===i.SHORT&&(yt=i.RGB16I),W===i.INT&&(yt=i.RGB32I)),I===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(yt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(yt=i.RGBA16UI),W===i.UNSIGNED_INT&&(yt=i.RGBA32UI),W===i.BYTE&&(yt=i.RGBA8I),W===i.SHORT&&(yt=i.RGBA16I),W===i.INT&&(yt=i.RGBA32I)),I===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(yt=i.RGB9_E5),I===i.RGBA){let Nt=dt?ea:oe.getTransfer(ct);W===i.FLOAT&&(yt=i.RGBA32F),W===i.HALF_FLOAT&&(yt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(yt=Nt===ge?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(yt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(yt=i.RGB5_A1)}return(yt===i.R16F||yt===i.R32F||yt===i.RG16F||yt===i.RG32F||yt===i.RGBA16F||yt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function x(F,I){let W;return F?I===null||I===fs||I===$s?W=i.DEPTH24_STENCIL8:I===jn?W=i.DEPTH32F_STENCIL8:I===Nr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===fs||I===$s?W=i.DEPTH_COMPONENT24:I===jn?W=i.DEPTH_COMPONENT32F:I===Nr&&(W=i.DEPTH_COMPONENT16),W}function M(F,I){return g(F)===!0||F.isFramebufferTexture&&F.minFilter!==Sn&&F.minFilter!==Qn?Math.log2(Math.max(I.width,I.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?I.mipmaps.length:1}function v(F){let I=F.target;I.removeEventListener("dispose",v),A(I),I.isVideoTexture&&h.delete(I)}function w(F){let I=F.target;I.removeEventListener("dispose",w),E(I)}function A(F){let I=n.get(F);if(I.__webglInit===void 0)return;let W=F.source,ct=u.get(W);if(ct){let dt=ct[I.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&b(F),Object.keys(ct).length===0&&u.delete(W)}n.remove(F)}function b(F){let I=n.get(F);i.deleteTexture(I.__webglTexture);let W=F.source,ct=u.get(W);delete ct[I.__cacheKey],o.memory.textures--}function E(F){let I=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(I.__webglFramebuffer[ct]))for(let dt=0;dt<I.__webglFramebuffer[ct].length;dt++)i.deleteFramebuffer(I.__webglFramebuffer[ct][dt]);else i.deleteFramebuffer(I.__webglFramebuffer[ct]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[ct])}else{if(Array.isArray(I.__webglFramebuffer))for(let ct=0;ct<I.__webglFramebuffer.length;ct++)i.deleteFramebuffer(I.__webglFramebuffer[ct]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ct=0;ct<I.__webglColorRenderbuffer.length;ct++)I.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[ct]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let W=F.textures;for(let ct=0,dt=W.length;ct<dt;ct++){let yt=n.get(W[ct]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),o.memory.textures--),n.remove(W[ct])}n.remove(F)}let R=0;function L(){R=0}function T(){let F=R;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),R+=1,F}function C(F){let I=[];return I.push(F.wrapS),I.push(F.wrapT),I.push(F.wrapR||0),I.push(F.magFilter),I.push(F.minFilter),I.push(F.anisotropy),I.push(F.internalFormat),I.push(F.format),I.push(F.type),I.push(F.generateMipmaps),I.push(F.premultiplyAlpha),I.push(F.flipY),I.push(F.unpackAlignment),I.push(F.colorSpace),I.join()}function D(F,I){let W=n.get(F);if(F.isVideoTexture&&lt(F),F.isRenderTargetTexture===!1&&F.version>0&&W.__version!==F.version){let ct=F.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,F,I);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+I)}function P(F,I){let W=n.get(F);if(F.version>0&&W.__version!==F.version){Z(W,F,I);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+I)}function z(F,I){let W=n.get(F);if(F.version>0&&W.__version!==F.version){Z(W,F,I);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+I)}function O(F,I){let W=n.get(F);if(F.version>0&&W.__version!==F.version){Q(W,F,I);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+I)}let V={[Oi]:i.REPEAT,[hs]:i.CLAMP_TO_EDGE,[Ic]:i.MIRRORED_REPEAT},J={[Sn]:i.NEAREST,[Jd]:i.NEAREST_MIPMAP_NEAREST,[Jr]:i.NEAREST_MIPMAP_LINEAR,[Qn]:i.LINEAR,[ka]:i.LINEAR_MIPMAP_NEAREST,[us]:i.LINEAR_MIPMAP_LINEAR},tt={[t0]:i.NEVER,[o0]:i.ALWAYS,[e0]:i.LESS,[pf]:i.LEQUAL,[n0]:i.EQUAL,[r0]:i.GEQUAL,[i0]:i.GREATER,[s0]:i.NOTEQUAL};function vt(F,I){if(I.type===jn&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===Qn||I.magFilter===ka||I.magFilter===Jr||I.magFilter===us||I.minFilter===Qn||I.minFilter===ka||I.minFilter===Jr||I.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,V[I.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,V[I.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,V[I.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,J[I.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,J[I.minFilter]),I.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,tt[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Sn||I.minFilter!==Jr&&I.minFilter!==us||I.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function ft(F,I){let W=!1;F.__webglInit===void 0&&(F.__webglInit=!0,I.addEventListener("dispose",v));let ct=I.source,dt=u.get(ct);dt===void 0&&(dt={},u.set(ct,dt));let yt=C(I);if(yt!==F.__cacheKey){dt[yt]===void 0&&(dt[yt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),dt[yt].usedTimes++;let Nt=dt[F.__cacheKey];Nt!==void 0&&(dt[F.__cacheKey].usedTimes--,Nt.usedTimes===0&&b(I)),F.__cacheKey=yt,F.__webglTexture=dt[yt].texture}return W}function Z(F,I,W){let ct=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ct=i.TEXTURE_3D);let dt=ft(F,I),yt=I.source;e.bindTexture(ct,F.__webglTexture,i.TEXTURE0+W);let Nt=n.get(yt);if(yt.version!==Nt.__version||dt===!0){e.activeTexture(i.TEXTURE0+W);let Rt=oe.getPrimaries(oe.workingColorSpace),Pt=I.colorSpace===Di?null:oe.getPrimaries(I.colorSpace),Jt=I.colorSpace===Di||Rt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let Et=y(I.image,!1,s.maxTextureSize);Et=wt(I,Et);let N=r.convert(I.format,I.colorSpace),G=r.convert(I.type),j=S(I.internalFormat,N,G,I.colorSpace,I.isVideoTexture);vt(ct,I);let et,nt=I.mipmaps,ht=I.isVideoTexture!==!0,Mt=Nt.__version===void 0||dt===!0,k=yt.dataReady,ot=M(I,Et);if(I.isDepthTexture)j=x(I.format===Js,I.type),Mt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,j,Et.width,Et.height):e.texImage2D(i.TEXTURE_2D,0,j,Et.width,Et.height,0,N,G,null));else if(I.isDataTexture)if(nt.length>0){ht&&Mt&&e.texStorage2D(i.TEXTURE_2D,ot,j,nt[0].width,nt[0].height);for(let X=0,it=nt.length;X<it;X++)et=nt[X],ht?k&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,et.width,et.height,N,G,et.data):e.texImage2D(i.TEXTURE_2D,X,j,et.width,et.height,0,N,G,et.data);I.generateMipmaps=!1}else ht?(Mt&&e.texStorage2D(i.TEXTURE_2D,ot,j,Et.width,Et.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et.width,Et.height,N,G,Et.data)):e.texImage2D(i.TEXTURE_2D,0,j,Et.width,Et.height,0,N,G,Et.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){ht&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,j,nt[0].width,nt[0].height,Et.depth);for(let X=0,it=nt.length;X<it;X++)if(et=nt[X],I.format!==Vn)if(N!==null)if(ht){if(k)if(I.layerUpdates.size>0){let pt=qu(et.width,et.height,I.format,I.type);for(let ut of I.layerUpdates){let It=et.data.subarray(ut*pt/et.data.BYTES_PER_ELEMENT,(ut+1)*pt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,ut,et.width,et.height,1,N,It)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,et.width,et.height,Et.depth,N,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,j,et.width,et.height,Et.depth,0,et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,et.width,et.height,Et.depth,N,G,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,j,et.width,et.height,Et.depth,0,N,G,et.data)}else{ht&&Mt&&e.texStorage2D(i.TEXTURE_2D,ot,j,nt[0].width,nt[0].height);for(let X=0,it=nt.length;X<it;X++)et=nt[X],I.format!==Vn?N!==null?ht?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,et.width,et.height,N,et.data):e.compressedTexImage2D(i.TEXTURE_2D,X,j,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?k&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,et.width,et.height,N,G,et.data):e.texImage2D(i.TEXTURE_2D,X,j,et.width,et.height,0,N,G,et.data)}else if(I.isDataArrayTexture)if(ht){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,j,Et.width,Et.height,Et.depth),k)if(I.layerUpdates.size>0){let X=qu(Et.width,Et.height,I.format,I.type);for(let it of I.layerUpdates){let pt=Et.data.subarray(it*X/Et.data.BYTES_PER_ELEMENT,(it+1)*X/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,Et.width,Et.height,1,N,G,pt)}I.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,N,G,Et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,j,Et.width,Et.height,Et.depth,0,N,G,Et.data);else if(I.isData3DTexture)ht?(Mt&&e.texStorage3D(i.TEXTURE_3D,ot,j,Et.width,Et.height,Et.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,N,G,Et.data)):e.texImage3D(i.TEXTURE_3D,0,j,Et.width,Et.height,Et.depth,0,N,G,Et.data);else if(I.isFramebufferTexture){if(Mt)if(ht)e.texStorage2D(i.TEXTURE_2D,ot,j,Et.width,Et.height);else{let X=Et.width,it=Et.height;for(let pt=0;pt<ot;pt++)e.texImage2D(i.TEXTURE_2D,pt,j,X,it,0,N,G,null),X>>=1,it>>=1}}else if(nt.length>0){if(ht&&Mt){let X=Tt(nt[0]);e.texStorage2D(i.TEXTURE_2D,ot,j,X.width,X.height)}for(let X=0,it=nt.length;X<it;X++)et=nt[X],ht?k&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,N,G,et):e.texImage2D(i.TEXTURE_2D,X,j,N,G,et);I.generateMipmaps=!1}else if(ht){if(Mt){let X=Tt(Et);e.texStorage2D(i.TEXTURE_2D,ot,j,X.width,X.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,N,G,Et)}else e.texImage2D(i.TEXTURE_2D,0,j,N,G,Et);g(I)&&d(ct),Nt.__version=yt.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function Q(F,I,W){if(I.image.length!==6)return;let ct=ft(F,I),dt=I.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+W);let yt=n.get(dt);if(dt.version!==yt.__version||ct===!0){e.activeTexture(i.TEXTURE0+W);let Nt=oe.getPrimaries(oe.workingColorSpace),Rt=I.colorSpace===Di?null:oe.getPrimaries(I.colorSpace),Pt=I.colorSpace===Di||Nt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Jt=I.isCompressedTexture||I.image[0].isCompressedTexture,Et=I.image[0]&&I.image[0].isDataTexture,N=[];for(let it=0;it<6;it++)!Jt&&!Et?N[it]=y(I.image[it],!0,s.maxCubemapSize):N[it]=Et?I.image[it].image:I.image[it],N[it]=wt(I,N[it]);let G=N[0],j=r.convert(I.format,I.colorSpace),et=r.convert(I.type),nt=S(I.internalFormat,j,et,I.colorSpace),ht=I.isVideoTexture!==!0,Mt=yt.__version===void 0||ct===!0,k=dt.dataReady,ot=M(I,G);vt(i.TEXTURE_CUBE_MAP,I);let X;if(Jt){ht&&Mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,nt,G.width,G.height);for(let it=0;it<6;it++){X=N[it].mipmaps;for(let pt=0;pt<X.length;pt++){let ut=X[pt];I.format!==Vn?j!==null?ht?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt,0,0,ut.width,ut.height,j,ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt,nt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt,0,0,ut.width,ut.height,j,et,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt,nt,ut.width,ut.height,0,j,et,ut.data)}}}else{if(X=I.mipmaps,ht&&Mt){X.length>0&&ot++;let it=Tt(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,nt,it.width,it.height)}for(let it=0;it<6;it++)if(Et){ht?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,N[it].width,N[it].height,j,et,N[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,nt,N[it].width,N[it].height,0,j,et,N[it].data);for(let pt=0;pt<X.length;pt++){let It=X[pt].image[it].image;ht?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt+1,0,0,It.width,It.height,j,et,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt+1,nt,It.width,It.height,0,j,et,It.data)}}else{ht?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,j,et,N[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,nt,j,et,N[it]);for(let pt=0;pt<X.length;pt++){let ut=X[pt];ht?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt+1,0,0,j,et,ut.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt+1,nt,j,et,ut.image[it])}}}g(I)&&d(i.TEXTURE_CUBE_MAP),yt.__version=dt.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function mt(F,I,W,ct,dt,yt){let Nt=r.convert(W.format,W.colorSpace),Rt=r.convert(W.type),Pt=S(W.internalFormat,Nt,Rt,W.colorSpace),Jt=n.get(I),Et=n.get(W);if(Et.__renderTarget=I,!Jt.__hasExternalTextures){let N=Math.max(1,I.width>>yt),G=Math.max(1,I.height>>yt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,yt,Pt,N,G,I.depth,0,Nt,Rt,null):e.texImage2D(dt,yt,Pt,N,G,0,Nt,Rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),xt(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,dt,Et.__webglTexture,0,at(I)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,dt,Et.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(F,I,W){if(i.bindRenderbuffer(i.RENDERBUFFER,F),I.depthBuffer){let ct=I.depthTexture,dt=ct&&ct.isDepthTexture?ct.type:null,yt=x(I.stencilBuffer,dt),Nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=at(I);xt(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,yt,I.width,I.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,yt,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,yt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,F)}else{let ct=I.textures;for(let dt=0;dt<ct.length;dt++){let yt=ct[dt],Nt=r.convert(yt.format,yt.colorSpace),Rt=r.convert(yt.type),Pt=S(yt.internalFormat,Nt,Rt,yt.colorSpace),Jt=at(I);W&&xt(I)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Pt,I.width,I.height):xt(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,Pt,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(F,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ct=n.get(I.depthTexture);ct.__renderTarget=I,(!ct.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),D(I.depthTexture,0);let dt=ct.__webglTexture,yt=at(I);if(I.depthTexture.format===Gs)xt(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(I.depthTexture.format===Js)xt(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function bt(F){let I=n.get(F),W=F.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==F.depthTexture){let ct=F.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),ct){let dt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,ct.removeEventListener("dispose",dt)};ct.addEventListener("dispose",dt),I.__depthDisposeCallback=dt}I.__boundDepthTexture=ct}if(F.depthTexture&&!I.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");St(I.__webglFramebuffer,F)}else if(W){I.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[ct]),I.__webglDepthbuffer[ct]===void 0)I.__webglDepthbuffer[ct]=i.createRenderbuffer(),gt(I.__webglDepthbuffer[ct],F,!1);else{let dt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=I.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,yt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),gt(I.__webglDepthbuffer,F,!1);else{let ct=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $(F,I,W){let ct=n.get(F);I!==void 0&&mt(ct.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&bt(F)}function K(F){let I=F.texture,W=n.get(F),ct=n.get(I);F.addEventListener("dispose",w);let dt=F.textures,yt=F.isWebGLCubeRenderTarget===!0,Nt=dt.length>1;if(Nt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=I.version,o.memory.textures++),yt){W.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(I.mipmaps&&I.mipmaps.length>0){W.__webglFramebuffer[Rt]=[];for(let Pt=0;Pt<I.mipmaps.length;Pt++)W.__webglFramebuffer[Rt][Pt]=i.createFramebuffer()}else W.__webglFramebuffer[Rt]=i.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){W.__webglFramebuffer=[];for(let Rt=0;Rt<I.mipmaps.length;Rt++)W.__webglFramebuffer[Rt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let Rt=0,Pt=dt.length;Rt<Pt;Rt++){let Jt=n.get(dt[Rt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&xt(F)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Rt=0;Rt<dt.length;Rt++){let Pt=dt[Rt];W.__webglColorRenderbuffer[Rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Rt]);let Jt=r.convert(Pt.format,Pt.colorSpace),Et=r.convert(Pt.type),N=S(Pt.internalFormat,Jt,Et,Pt.colorSpace,F.isXRRenderTarget===!0),G=at(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,G,N,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,W.__webglColorRenderbuffer[Rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(W.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),vt(i.TEXTURE_CUBE_MAP,I);for(let Rt=0;Rt<6;Rt++)if(I.mipmaps&&I.mipmaps.length>0)for(let Pt=0;Pt<I.mipmaps.length;Pt++)mt(W.__webglFramebuffer[Rt][Pt],F,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Pt);else mt(W.__webglFramebuffer[Rt],F,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);g(I)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let Rt=0,Pt=dt.length;Rt<Pt;Rt++){let Jt=dt[Rt],Et=n.get(Jt);e.bindTexture(i.TEXTURE_2D,Et.__webglTexture),vt(i.TEXTURE_2D,Jt),mt(W.__webglFramebuffer,F,Jt,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,0),g(Jt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let Rt=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Rt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Rt,ct.__webglTexture),vt(Rt,I),I.mipmaps&&I.mipmaps.length>0)for(let Pt=0;Pt<I.mipmaps.length;Pt++)mt(W.__webglFramebuffer[Pt],F,I,i.COLOR_ATTACHMENT0,Rt,Pt);else mt(W.__webglFramebuffer,F,I,i.COLOR_ATTACHMENT0,Rt,0);g(I)&&d(Rt),e.unbindTexture()}F.depthBuffer&&bt(F)}function _t(F){let I=F.textures;for(let W=0,ct=I.length;W<ct;W++){let dt=I[W];if(g(dt)){let yt=_(F),Nt=n.get(dt).__webglTexture;e.bindTexture(yt,Nt),d(yt),e.unbindTexture()}}}let Ct=[],B=[];function Gt(F){if(F.samples>0){if(xt(F)===!1){let I=F.textures,W=F.width,ct=F.height,dt=i.COLOR_BUFFER_BIT,yt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(F),Rt=I.length>1;if(Rt)for(let Pt=0;Pt<I.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Pt=0;Pt<I.length;Pt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),Rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Pt]);let Jt=n.get(I[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,W,ct,0,0,W,ct,dt,i.NEAREST),c===!0&&(Ct.length=0,B.length=0,Ct.push(i.COLOR_ATTACHMENT0+Pt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Ct.push(yt),B.push(yt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Rt)for(let Pt=0;Pt<I.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Pt]);let Jt=n.get(I[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let I=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function at(F){return Math.min(s.maxSamples,F.samples)}function xt(F){let I=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function lt(F){let I=o.render.frame;h.get(F)!==I&&(h.set(F,I),F.update())}function wt(F,I){let W=F.colorSpace,ct=F.format,dt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||W!==ir&&W!==Di&&(oe.getTransfer(W)===ge?(ct!==Vn||dt!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),I}function Tt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=T,this.resetTextureUnits=L,this.setTexture2D=D,this.setTexture2DArray=P,this.setTexture3D=z,this.setTextureCube=O,this.rebindTextures=$,this.setupRenderTarget=K,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=xt}function Q1(i,t){function e(n,s=Di){let r,o=oe.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===$l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===of)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sf)return i.BYTE;if(n===rf)return i.SHORT;if(n===Nr)return i.UNSIGNED_SHORT;if(n===Zl)return i.INT;if(n===fs)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===Br)return i.HALF_FLOAT;if(n===af)return i.ALPHA;if(n===cf)return i.RGB;if(n===Vn)return i.RGBA;if(n===lf)return i.LUMINANCE;if(n===hf)return i.LUMINANCE_ALPHA;if(n===Gs)return i.DEPTH_COMPONENT;if(n===Js)return i.DEPTH_STENCIL;if(n===Kl)return i.RED;if(n===Ql)return i.RED_INTEGER;if(n===uf)return i.RG;if(n===jl)return i.RG_INTEGER;if(n===th)return i.RGBA_INTEGER;if(n===wo||n===So||n===Eo||n===To)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pc||n===Lc||n===Dc||n===Uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nc||n===Fc||n===Oc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nc||n===Fc)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zc||n===kc||n===Bc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===$c||n===Jc||n===Kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ao||n===Qc||n===jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ao)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ff||n===tl||n===el||n===nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var yl=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Oe=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},j1={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),d=this._getHandJoint(l,y);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,p=.005;l.inputState.pinching&&u>m+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(j1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ex=`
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

}`,_l=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new xn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new yn({vertexShader:tx,fragmentShader:ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vl=class extends zi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,m=null,p=null,y=new _l,g=e.getContextAttributes(),d=null,_=null,S=[],x=[],M=new Wt,v=null,w=new Fe;w.viewport=new Ae;let A=new Fe;A.viewport=new Ae;let b=[w,A],E=new yl,R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=S[Z];return Q===void 0&&(Q=new Lr,S[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=S[Z];return Q===void 0&&(Q=new Lr,S[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=S[Z];return Q===void 0&&(Q=new Lr,S[Z]=Q),Q.getHandSpace()};function T(Z){let Q=x.indexOf(Z.inputSource);if(Q===-1)return;let mt=S[Q];mt!==void 0&&(mt.update(Z.inputSource,Z.frame,l||o),mt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function C(){s.removeEventListener("select",T),s.removeEventListener("selectstart",T),s.removeEventListener("selectend",T),s.removeEventListener("squeeze",T),s.removeEventListener("squeezestart",T),s.removeEventListener("squeezeend",T),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",D);for(let Z=0;Z<S.length;Z++){let Q=x[Z];Q!==null&&(x[Z]=null,S[Z].disconnect(Q))}R=null,L=null,y.reset(),t.setRenderTarget(d),m=null,u=null,f=null,s=null,_=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",T),s.addEventListener("selectstart",T),s.addEventListener("selectend",T),s.addEventListener("squeeze",T),s.addEventListener("squeezestart",T),s.addEventListener("squeezeend",T),s.addEventListener("end",C),s.addEventListener("inputsourceschange",D),g.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(M),s.renderState.layers===void 0){let Q={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new Gn(m.framebufferWidth,m.framebufferHeight,{format:Vn,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Q=null,mt=null,gt=null;g.depth&&(gt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=g.stencil?Js:Gs,mt=g.stencil?$s:fs);let St={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(St),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Gn(u.textureWidth,u.textureHeight,{format:Vn,type:xi,depthTexture:new Ho(u.textureWidth,u.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function D(Z){for(let Q=0;Q<Z.removed.length;Q++){let mt=Z.removed[Q],gt=x.indexOf(mt);gt>=0&&(x[gt]=null,S[gt].disconnect(mt))}for(let Q=0;Q<Z.added.length;Q++){let mt=Z.added[Q],gt=x.indexOf(mt);if(gt===-1){for(let bt=0;bt<S.length;bt++)if(bt>=x.length){x.push(mt),gt=bt;break}else if(x[bt]===null){x[bt]=mt,gt=bt;break}if(gt===-1)break}let St=S[gt];St&&St.connect(mt)}}let P=new H,z=new H;function O(Z,Q,mt){P.setFromMatrixPosition(Q.matrixWorld),z.setFromMatrixPosition(mt.matrixWorld);let gt=P.distanceTo(z),St=Q.projectionMatrix.elements,bt=mt.projectionMatrix.elements,$=St[14]/(St[10]-1),K=St[14]/(St[10]+1),_t=(St[9]+1)/St[5],Ct=(St[9]-1)/St[5],B=(St[8]-1)/St[0],Gt=(bt[8]+1)/bt[0],at=$*B,xt=$*Gt,lt=gt/(-B+Gt),wt=lt*-B;if(Q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(wt),Z.translateZ(lt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),St[10]===-1)Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Tt=$+lt,F=K+lt,I=at-wt,W=xt+(gt-wt),ct=_t*K/F*Tt,dt=Ct*K/F*Tt;Z.projectionMatrix.makePerspective(I,W,ct,dt,Tt,F),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function V(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let Q=Z.near,mt=Z.far;y.texture!==null&&(y.depthNear>0&&(Q=y.depthNear),y.depthFar>0&&(mt=y.depthFar)),E.near=A.near=w.near=Q,E.far=A.far=w.far=mt,(R!==E.near||L!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),R=E.near,L=E.far),w.layers.mask=Z.layers.mask|2,A.layers.mask=Z.layers.mask|4,E.layers.mask=w.layers.mask|A.layers.mask;let gt=Z.parent,St=E.cameras;V(E,gt);for(let bt=0;bt<St.length;bt++)V(St[bt],gt);St.length===2?O(E,w,A):E.projectionMatrix.copy(w.projectionMatrix),J(Z,E,gt)};function J(Z,Q,mt){mt===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy(mt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=sl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(E)};let tt=null;function vt(Z,Q){if(h=Q.getViewerPose(l||o),p=Q,h!==null){let mt=h.views;m!==null&&(t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_));let gt=!1;mt.length!==E.cameras.length&&(E.cameras.length=0,gt=!0);for(let bt=0;bt<mt.length;bt++){let $=mt[bt],K=null;if(m!==null)K=m.getViewport($);else{let Ct=f.getViewSubImage(u,$);K=Ct.viewport,bt===0&&(t.setRenderTargetTextures(_,Ct.colorTexture,u.ignoreDepthValues?void 0:Ct.depthStencilTexture),t.setRenderTarget(_))}let _t=b[bt];_t===void 0&&(_t=new Fe,_t.layers.enable(bt),_t.viewport=new Ae,b[bt]=_t),_t.matrix.fromArray($.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray($.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(K.x,K.y,K.width,K.height),bt===0&&(E.matrix.copy(_t.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),gt===!0&&E.cameras.push(_t)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")){let bt=f.getDepthInformation(mt[0]);bt&&bt.isValid&&bt.texture&&y.init(t,bt,s.renderState)}}for(let mt=0;mt<S.length;mt++){let gt=x[mt],St=S[mt];gt!==null&&St!==void 0&&St.update(gt,Q,l||o)}tt&&tt(Z,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),p=null}let ft=new yf;ft.setAnimationLoop(vt),this.setAnimationLoop=function(Z){tt=Z},this.dispose=function(){}}},rs=new ti,nx=new ce;function ix(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,xf(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,_,S,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),f(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),u(g,d),d.isMeshPhysicalMaterial&&m(g,d,x)):d.isMeshMatcapMaterial?(r(g,d),p(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),y(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,_,S):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===tn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===tn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let _=t.get(d),S=_.envMap,x=_.envMapRotation;S&&(g.envMap.value=S,rs.copy(x),rs.x*=-1,rs.y*=-1,rs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),g.envMapRotation.value.setFromMatrix4(nx.makeRotationFromEuler(rs)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,_,S){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*_,g.scale.value=S*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function m(g,d,_){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===tn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,d){d.matcap&&(g.matcap.value=d.matcap)}function y(g,d){let _=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,S){let x=S.program;n.uniformBlockBinding(_,x)}function l(_,S){let x=s[_.id];x===void 0&&(p(_),x=h(_),s[_.id]=x,_.addEventListener("dispose",g));let M=S.program;n.updateUBOMapping(_,M);let v=t.render.frame;r[_.id]!==v&&(u(_),r[_.id]=v)}function h(_){let S=f();_.__bindingPointIndex=S;let x=i.createBuffer(),M=_.__size,v=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,M,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,x),x}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let S=s[_.id],x=_.uniforms,M=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let v=0,w=x.length;v<w;v++){let A=Array.isArray(x[v])?x[v]:[x[v]];for(let b=0,E=A.length;b<E;b++){let R=A[b];if(m(R,v,b,M)===!0){let L=R.__offset,T=Array.isArray(R.value)?R.value:[R.value],C=0;for(let D=0;D<T.length;D++){let P=T[D],z=y(P);typeof P=="number"||typeof P=="boolean"?(R.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,L+C,R.__data)):P.isMatrix3?(R.__data[0]=P.elements[0],R.__data[1]=P.elements[1],R.__data[2]=P.elements[2],R.__data[3]=0,R.__data[4]=P.elements[3],R.__data[5]=P.elements[4],R.__data[6]=P.elements[5],R.__data[7]=0,R.__data[8]=P.elements[6],R.__data[9]=P.elements[7],R.__data[10]=P.elements[8],R.__data[11]=0):(P.toArray(R.__data,C),C+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(_,S,x,M){let v=_.value,w=S+"_"+x;if(M[w]===void 0)return typeof v=="number"||typeof v=="boolean"?M[w]=v:M[w]=v.clone(),!0;{let A=M[w];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return M[w]=v,!0}else if(A.equals(v)===!1)return A.copy(v),!0}return!1}function p(_){let S=_.uniforms,x=0,M=16;for(let w=0,A=S.length;w<A;w++){let b=Array.isArray(S[w])?S[w]:[S[w]];for(let E=0,R=b.length;E<R;E++){let L=b[E],T=Array.isArray(L.value)?L.value:[L.value];for(let C=0,D=T.length;C<D;C++){let P=T[C],z=y(P),O=x%M,V=O%z.boundary,J=O+V;x+=V,J!==0&&M-J<z.storage&&(x+=M-J),L.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=z.storage}}}let v=x%M;return v>0&&(x+=M-v),_.__size=x,_.__cache={},this}function y(_){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=48,S.storage=48):_.isMatrix4?(S.boundary=64,S.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),S}function g(_){let S=_.target;S.removeEventListener("dispose",g);let x=o.indexOf(S.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Vo=class{constructor(t={}){let{canvas:e=c0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let p=new Uint32Array(4),y=new Int32Array(4),g=null,d=null,_=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=De,this.toneMapping=Ni,this.toneMappingExposure=1;let x=this,M=!1,v=0,w=0,A=null,b=-1,E=null,R=new Ae,L=new Ae,T=null,C=new Ft(0),D=0,P=e.width,z=e.height,O=1,V=null,J=null,tt=new Ae(0,0,P,z),vt=new Ae(0,0,P,z),ft=!1,Z=new Fr,Q=!1,mt=!1,gt=new ce,St=new ce,bt=new H,$=new Ae,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function Ct(){return A===null?O:1}let B=n;function Gt(U,q){return e.getContext(U,q)}try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Xl}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),B===null){let q="webgl2";if(B=Gt(q,U),B===null)throw Gt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let at,xt,lt,wt,Tt,F,I,W,ct,dt,yt,Nt,Rt,Pt,Jt,Et,N,G,j,et,nt,ht,Mt,k;function ot(){at=new vg(B),at.init(),ht=new Q1(B,at),xt=new pg(B,at,t,ht),lt=new $1(B,at),xt.reverseDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),wt=new wg(B),Tt=new F1,F=new K1(B,at,lt,Tt,xt,ht,wt),I=new gg(x),W=new _g(x),ct=new I0(B),Mt=new fg(B,ct),dt=new Mg(B,ct,wt,Mt),yt=new Eg(B,dt,ct,wt),j=new Sg(B,xt,F),Et=new mg(Tt),Nt=new N1(x,I,W,at,xt,Mt,Et),Rt=new ix(x,Tt),Pt=new z1,Jt=new W1(at),G=new ug(x,I,W,lt,yt,m,c),N=new Y1(x,yt,xt),k=new sx(B,wt,xt,lt),et=new dg(B,at,wt),nt=new bg(B,at,wt),wt.programs=Nt.programs,x.capabilities=xt,x.extensions=at,x.properties=Tt,x.renderLists=Pt,x.shadowMap=N,x.state=lt,x.info=wt}ot();let X=new vl(x,B);this.xr=X,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let U=at.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=at.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(U){U!==void 0&&(O=U,this.setSize(P,z,!1))},this.getSize=function(U){return U.set(P,z)},this.setSize=function(U,q,st=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=U,z=q,e.width=Math.floor(U*O),e.height=Math.floor(q*O),st===!0&&(e.style.width=U+"px",e.style.height=q+"px"),this.setViewport(0,0,U,q)},this.getDrawingBufferSize=function(U){return U.set(P*O,z*O).floor()},this.setDrawingBufferSize=function(U,q,st){P=U,z=q,O=st,e.width=Math.floor(U*st),e.height=Math.floor(q*st),this.setViewport(0,0,U,q)},this.getCurrentViewport=function(U){return U.copy(R)},this.getViewport=function(U){return U.copy(tt)},this.setViewport=function(U,q,st,rt){U.isVector4?tt.set(U.x,U.y,U.z,U.w):tt.set(U,q,st,rt),lt.viewport(R.copy(tt).multiplyScalar(O).round())},this.getScissor=function(U){return U.copy(vt)},this.setScissor=function(U,q,st,rt){U.isVector4?vt.set(U.x,U.y,U.z,U.w):vt.set(U,q,st,rt),lt.scissor(L.copy(vt).multiplyScalar(O).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(U){lt.setScissorTest(ft=U)},this.setOpaqueSort=function(U){V=U},this.setTransparentSort=function(U){J=U},this.getClearColor=function(U){return U.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor.apply(G,arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha.apply(G,arguments)},this.clear=function(U=!0,q=!0,st=!0){let rt=0;if(U){let Y=!1;if(A!==null){let At=A.texture.format;Y=At===th||At===jl||At===Ql}if(Y){let At=A.texture.type,Dt=At===xi||At===fs||At===Nr||At===$s||At===$l||At===Jl,zt=G.getClearColor(),kt=G.getClearAlpha(),Zt=zt.r,Kt=zt.g,Bt=zt.b;Dt?(p[0]=Zt,p[1]=Kt,p[2]=Bt,p[3]=kt,B.clearBufferuiv(B.COLOR,0,p)):(y[0]=Zt,y[1]=Kt,y[2]=Bt,y[3]=kt,B.clearBufferiv(B.COLOR,0,y))}else rt|=B.COLOR_BUFFER_BIT}q&&(rt|=B.DEPTH_BUFFER_BIT),st&&(rt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Pt.dispose(),Jt.dispose(),Tt.dispose(),I.dispose(),W.dispose(),yt.dispose(),Mt.dispose(),k.dispose(),Nt.dispose(),X.dispose(),X.removeEventListener("sessionstart",cn),X.removeEventListener("sessionend",Ge),_e.stop()};function it(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let U=wt.autoReset,q=N.enabled,st=N.autoUpdate,rt=N.needsUpdate,Y=N.type;ot(),wt.autoReset=U,N.enabled=q,N.autoUpdate=st,N.needsUpdate=rt,N.type=Y}function ut(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function It(U){let q=U.target;q.removeEventListener("dispose",It),Ut(q)}function Ut(U){Ht(U),Tt.remove(U)}function Ht(U){let q=Tt.get(U).programs;q!==void 0&&(q.forEach(function(st){Nt.releaseProgram(st)}),U.isShaderMaterial&&Nt.releaseShaderCache(U))}this.renderBufferDirect=function(U,q,st,rt,Y,At){q===null&&(q=K);let Dt=Y.isMesh&&Y.matrixWorld.determinant()<0,zt=_d(U,q,st,rt,Y);lt.setMaterial(rt,Dt);let kt=st.index,Zt=1;if(rt.wireframe===!0){if(kt=dt.getWireframeAttribute(st),kt===void 0)return;Zt=2}let Kt=st.drawRange,Bt=st.attributes.position,ue=Kt.start*Zt,ye=(Kt.start+Kt.count)*Zt;At!==null&&(ue=Math.max(ue,At.start*Zt),ye=Math.min(ye,(At.start+At.count)*Zt)),kt!==null?(ue=Math.max(ue,0),ye=Math.min(ye,kt.count)):Bt!=null&&(ue=Math.max(ue,0),ye=Math.min(ye,Bt.count));let ve=ye-ue;if(ve<0||ve===1/0)return;Mt.setup(Y,rt,zt,st,kt);let mn,fe=et;if(kt!==null&&(mn=ct.get(kt),fe=nt,fe.setIndex(mn)),Y.isMesh)rt.wireframe===!0?(lt.setLineWidth(rt.wireframeLinewidth*Ct()),fe.setMode(B.LINES)):fe.setMode(B.TRIANGLES);else if(Y.isLine){let Vt=rt.linewidth;Vt===void 0&&(Vt=1),lt.setLineWidth(Vt*Ct()),Y.isLineSegments?fe.setMode(B.LINES):Y.isLineLoop?fe.setMode(B.LINE_LOOP):fe.setMode(B.LINE_STRIP)}else Y.isPoints?fe.setMode(B.POINTS):Y.isSprite&&fe.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)fe.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))fe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Vt=Y._multiDrawStarts,ai=Y._multiDrawCounts,de=Y._multiDrawCount,zn=kt?ct.get(kt).bytesPerElement:1,Es=Tt.get(rt).currentProgram.getUniforms();for(let Mn=0;Mn<de;Mn++)Es.setValue(B,"_gl_DrawID",Mn),fe.render(Vt[Mn]/zn,ai[Mn])}else if(Y.isInstancedMesh)fe.renderInstances(ue,ve,Y.count);else if(st.isInstancedBufferGeometry){let Vt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,ai=Math.min(st.instanceCount,Vt);fe.renderInstances(ue,ve,ai)}else fe.render(ue,ve)};function Ot(U,q,st){U.transparent===!0&&U.side===ae&&U.forceSinglePass===!1?(U.side=tn,U.needsUpdate=!0,ji(U,q,st),U.side=Fi,U.needsUpdate=!0,ji(U,q,st),U.side=ae):ji(U,q,st)}this.compile=function(U,q,st=null){st===null&&(st=U),d=Jt.get(st),d.init(q),S.push(d),st.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),U!==st&&U.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),d.setupLights();let rt=new Set;return U.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let At=Y.material;if(At)if(Array.isArray(At))for(let Dt=0;Dt<At.length;Dt++){let zt=At[Dt];Ot(zt,st,Y),rt.add(zt)}else Ot(At,st,Y),rt.add(At)}),S.pop(),d=null,rt},this.compileAsync=function(U,q,st=null){let rt=this.compile(U,q,st);return new Promise(Y=>{function At(){if(rt.forEach(function(Dt){Tt.get(Dt).currentProgram.isReady()&&rt.delete(Dt)}),rt.size===0){Y(U);return}setTimeout(At,10)}at.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let ne=null;function be(U){ne&&ne(U)}function cn(){_e.stop()}function Ge(){_e.start()}let _e=new yf;_e.setAnimationLoop(be),typeof self<"u"&&_e.setContext(self),this.setAnimationLoop=function(U){ne=U,X.setAnimationLoop(U),U===null?_e.stop():_e.start()},X.addEventListener("sessionstart",cn),X.addEventListener("sessionend",Ge),this.render=function(U,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(q),q=X.getCamera()),U.isScene===!0&&U.onBeforeRender(x,U,q,A),d=Jt.get(U,S.length),d.init(q),S.push(d),St.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Z.setFromProjectionMatrix(St),mt=this.localClippingEnabled,Q=Et.init(this.clippingPlanes,mt),g=Pt.get(U,_.length),g.init(),_.push(g),X.enabled===!0&&X.isPresenting===!0){let At=x.xr.getDepthSensingMesh();At!==null&&pn(At,q,-1/0,x.sortObjects)}pn(U,q,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(V,J),_t=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,_t&&G.addToRenderList(g,U),this.info.render.frame++,Q===!0&&Et.beginShadows();let st=d.state.shadowsArray;N.render(st,U,q),Q===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();let rt=g.opaque,Y=g.transmissive;if(d.setupLights(),q.isArrayCamera){let At=q.cameras;if(Y.length>0)for(let Dt=0,zt=At.length;Dt<zt;Dt++){let kt=At[Dt];Ke(rt,Y,U,kt)}_t&&G.render(U);for(let Dt=0,zt=At.length;Dt<zt;Dt++){let kt=At[Dt];vn(g,U,kt,kt.viewport)}}else Y.length>0&&Ke(rt,Y,U,q),_t&&G.render(U),vn(g,U,q);A!==null&&(F.updateMultisampleRenderTarget(A),F.updateRenderTargetMipmap(A)),U.isScene===!0&&U.onAfterRender(x,U,q),Mt.resetDefaultState(),b=-1,E=null,S.pop(),S.length>0?(d=S[S.length-1],Q===!0&&Et.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function pn(U,q,st,rt){if(U.visible===!1)return;if(U.layers.test(q.layers)){if(U.isGroup)st=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(q);else if(U.isLight)d.pushLight(U),U.castShadow&&d.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||Z.intersectsSprite(U)){rt&&$.setFromMatrixPosition(U.matrixWorld).applyMatrix4(St);let Dt=yt.update(U),zt=U.material;zt.visible&&g.push(U,Dt,zt,st,$.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||Z.intersectsObject(U))){let Dt=yt.update(U),zt=U.material;if(rt&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),$.copy(U.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),$.copy(Dt.boundingSphere.center)),$.applyMatrix4(U.matrixWorld).applyMatrix4(St)),Array.isArray(zt)){let kt=Dt.groups;for(let Zt=0,Kt=kt.length;Zt<Kt;Zt++){let Bt=kt[Zt],ue=zt[Bt.materialIndex];ue&&ue.visible&&g.push(U,Dt,ue,st,$.z,Bt)}}else zt.visible&&g.push(U,Dt,zt,st,$.z,null)}}let At=U.children;for(let Dt=0,zt=At.length;Dt<zt;Dt++)pn(At[Dt],q,st,rt)}function vn(U,q,st,rt){let Y=U.opaque,At=U.transmissive,Dt=U.transparent;d.setupLightsView(st),Q===!0&&Et.setGlobalState(x.clippingPlanes,st),rt&&lt.viewport(R.copy(rt)),Y.length>0&&Ki(Y,q,st),At.length>0&&Ki(At,q,st),Dt.length>0&&Ki(Dt,q,st),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Ke(U,q,st,rt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[rt.id]===void 0&&(d.state.transmissionRenderTarget[rt.id]=new Gn(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Br:xi,minFilter:us,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let At=d.state.transmissionRenderTarget[rt.id],Dt=rt.viewport||R;At.setSize(Dt.z,Dt.w);let zt=x.getRenderTarget();x.setRenderTarget(At),x.getClearColor(C),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear(),_t&&G.render(st);let kt=x.toneMapping;x.toneMapping=Ni;let Zt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),d.setupLightsView(rt),Q===!0&&Et.setGlobalState(x.clippingPlanes,rt),Ki(U,st,rt),F.updateMultisampleRenderTarget(At),F.updateRenderTargetMipmap(At),at.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Bt=0,ue=q.length;Bt<ue;Bt++){let ye=q[Bt],ve=ye.object,mn=ye.geometry,fe=ye.material,Vt=ye.group;if(fe.side===ae&&ve.layers.test(rt.layers)){let ai=fe.side;fe.side=tn,fe.needsUpdate=!0,Qi(ve,st,rt,mn,fe,Vt),fe.side=ai,fe.needsUpdate=!0,Kt=!0}}Kt===!0&&(F.updateMultisampleRenderTarget(At),F.updateRenderTargetMipmap(At))}x.setRenderTarget(zt),x.setClearColor(C,D),Zt!==void 0&&(rt.viewport=Zt),x.toneMapping=kt}function Ki(U,q,st){let rt=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,At=U.length;Y<At;Y++){let Dt=U[Y],zt=Dt.object,kt=Dt.geometry,Zt=rt===null?Dt.material:rt,Kt=Dt.group;zt.layers.test(st.layers)&&Qi(zt,q,st,kt,Zt,Kt)}}function Qi(U,q,st,rt,Y,At){U.onBeforeRender(x,q,st,rt,Y,At),U.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),Y.onBeforeRender(x,q,st,rt,U,At),Y.transparent===!0&&Y.side===ae&&Y.forceSinglePass===!1?(Y.side=tn,Y.needsUpdate=!0,x.renderBufferDirect(st,q,rt,Y,U,At),Y.side=Fi,Y.needsUpdate=!0,x.renderBufferDirect(st,q,rt,Y,U,At),Y.side=ae):x.renderBufferDirect(st,q,rt,Y,U,At),U.onAfterRender(x,q,st,rt,Y,At)}function ji(U,q,st){q.isScene!==!0&&(q=K);let rt=Tt.get(U),Y=d.state.lights,At=d.state.shadowsArray,Dt=Y.state.version,zt=Nt.getParameters(U,Y.state,At,q,st),kt=Nt.getProgramCacheKey(zt),Zt=rt.programs;rt.environment=U.isMeshStandardMaterial?q.environment:null,rt.fog=q.fog,rt.envMap=(U.isMeshStandardMaterial?W:I).get(U.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&U.envMap===null?q.environmentRotation:U.envMapRotation,Zt===void 0&&(U.addEventListener("dispose",It),Zt=new Map,rt.programs=Zt);let Kt=Zt.get(kt);if(Kt!==void 0){if(rt.currentProgram===Kt&&rt.lightsStateVersion===Dt)return qh(U,zt),Kt}else zt.uniforms=Nt.getUniforms(U),U.onBeforeCompile(zt,x),Kt=Nt.acquireProgram(zt,kt),Zt.set(kt,Kt),rt.uniforms=zt.uniforms;let Bt=rt.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Bt.clippingPlanes=Et.uniform),qh(U,zt),rt.needsLights=Md(U),rt.lightsStateVersion=Dt,rt.needsLights&&(Bt.ambientLightColor.value=Y.state.ambient,Bt.lightProbe.value=Y.state.probe,Bt.directionalLights.value=Y.state.directional,Bt.directionalLightShadows.value=Y.state.directionalShadow,Bt.spotLights.value=Y.state.spot,Bt.spotLightShadows.value=Y.state.spotShadow,Bt.rectAreaLights.value=Y.state.rectArea,Bt.ltc_1.value=Y.state.rectAreaLTC1,Bt.ltc_2.value=Y.state.rectAreaLTC2,Bt.pointLights.value=Y.state.point,Bt.pointLightShadows.value=Y.state.pointShadow,Bt.hemisphereLights.value=Y.state.hemi,Bt.directionalShadowMap.value=Y.state.directionalShadowMap,Bt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Bt.spotShadowMap.value=Y.state.spotShadowMap,Bt.spotLightMatrix.value=Y.state.spotLightMatrix,Bt.spotLightMap.value=Y.state.spotLightMap,Bt.pointShadowMap.value=Y.state.pointShadowMap,Bt.pointShadowMatrix.value=Y.state.pointShadowMatrix),rt.currentProgram=Kt,rt.uniformsList=null,Kt}function Xh(U){if(U.uniformsList===null){let q=U.currentProgram.getUniforms();U.uniformsList=Xs.seqWithValue(q.seq,U.uniforms)}return U.uniformsList}function qh(U,q){let st=Tt.get(U);st.outputColorSpace=q.outputColorSpace,st.batching=q.batching,st.batchingColor=q.batchingColor,st.instancing=q.instancing,st.instancingColor=q.instancingColor,st.instancingMorph=q.instancingMorph,st.skinning=q.skinning,st.morphTargets=q.morphTargets,st.morphNormals=q.morphNormals,st.morphColors=q.morphColors,st.morphTargetsCount=q.morphTargetsCount,st.numClippingPlanes=q.numClippingPlanes,st.numIntersection=q.numClipIntersection,st.vertexAlphas=q.vertexAlphas,st.vertexTangents=q.vertexTangents,st.toneMapping=q.toneMapping}function _d(U,q,st,rt,Y){q.isScene!==!0&&(q=K),F.resetTextureUnits();let At=q.fog,Dt=rt.isMeshStandardMaterial?q.environment:null,zt=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ir,kt=(rt.isMeshStandardMaterial?W:I).get(rt.envMap||Dt),Zt=rt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Kt=!!st.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Bt=!!st.morphAttributes.position,ue=!!st.morphAttributes.normal,ye=!!st.morphAttributes.color,ve=Ni;rt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ve=x.toneMapping);let mn=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,fe=mn!==void 0?mn.length:0,Vt=Tt.get(rt),ai=d.state.lights;if(Q===!0&&(mt===!0||U!==E)){let In=U===E&&rt.id===b;Et.setState(rt,U,In)}let de=!1;rt.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==ai.state.version||Vt.outputColorSpace!==zt||Y.isBatchedMesh&&Vt.batching===!1||!Y.isBatchedMesh&&Vt.batching===!0||Y.isBatchedMesh&&Vt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Vt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Vt.instancing===!1||!Y.isInstancedMesh&&Vt.instancing===!0||Y.isSkinnedMesh&&Vt.skinning===!1||!Y.isSkinnedMesh&&Vt.skinning===!0||Y.isInstancedMesh&&Vt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Vt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Vt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Vt.instancingMorph===!1&&Y.morphTexture!==null||Vt.envMap!==kt||rt.fog===!0&&Vt.fog!==At||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==Et.numPlanes||Vt.numIntersection!==Et.numIntersection)||Vt.vertexAlphas!==Zt||Vt.vertexTangents!==Kt||Vt.morphTargets!==Bt||Vt.morphNormals!==ue||Vt.morphColors!==ye||Vt.toneMapping!==ve||Vt.morphTargetsCount!==fe)&&(de=!0):(de=!0,Vt.__version=rt.version);let zn=Vt.currentProgram;de===!0&&(zn=ji(rt,q,Y));let Es=!1,Mn=!1,Mr=!1,Me=zn.getUniforms(),Jn=Vt.uniforms;if(lt.useProgram(zn.program)&&(Es=!0,Mn=!0,Mr=!0),rt.id!==b&&(b=rt.id,Mn=!0),Es||E!==U){lt.buffers.depth.getReversed()?(gt.copy(U.projectionMatrix),h0(gt),u0(gt),Me.setValue(B,"projectionMatrix",gt)):Me.setValue(B,"projectionMatrix",U.projectionMatrix),Me.setValue(B,"viewMatrix",U.matrixWorldInverse);let Ei=Me.map.cameraPosition;Ei!==void 0&&Ei.setValue(B,bt.setFromMatrixPosition(U.matrixWorld)),xt.logarithmicDepthBuffer&&Me.setValue(B,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Me.setValue(B,"isOrthographic",U.isOrthographicCamera===!0),E!==U&&(E=U,Mn=!0,Mr=!0)}if(Y.isSkinnedMesh){Me.setOptional(B,Y,"bindMatrix"),Me.setOptional(B,Y,"bindMatrixInverse");let In=Y.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),Me.setValue(B,"boneTexture",In.boneTexture,F))}Y.isBatchedMesh&&(Me.setOptional(B,Y,"batchingTexture"),Me.setValue(B,"batchingTexture",Y._matricesTexture,F),Me.setOptional(B,Y,"batchingIdTexture"),Me.setValue(B,"batchingIdTexture",Y._indirectTexture,F),Me.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Me.setValue(B,"batchingColorTexture",Y._colorsTexture,F));let br=st.morphAttributes;if((br.position!==void 0||br.normal!==void 0||br.color!==void 0)&&j.update(Y,st,zn),(Mn||Vt.receiveShadow!==Y.receiveShadow)&&(Vt.receiveShadow=Y.receiveShadow,Me.setValue(B,"receiveShadow",Y.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Jn.envMap.value=kt,Jn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&q.environment!==null&&(Jn.envMapIntensity.value=q.environmentIntensity),Mn&&(Me.setValue(B,"toneMappingExposure",x.toneMappingExposure),Vt.needsLights&&vd(Jn,Mr),At&&rt.fog===!0&&Rt.refreshFogUniforms(Jn,At),Rt.refreshMaterialUniforms(Jn,rt,O,z,d.state.transmissionRenderTarget[U.id]),Xs.upload(B,Xh(Vt),Jn,F)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Xs.upload(B,Xh(Vt),Jn,F),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Me.setValue(B,"center",Y.center),Me.setValue(B,"modelViewMatrix",Y.modelViewMatrix),Me.setValue(B,"normalMatrix",Y.normalMatrix),Me.setValue(B,"modelMatrix",Y.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){let In=rt.uniformsGroups;for(let Ei=0,Ti=In.length;Ei<Ti;Ei++){let Yh=In[Ei];k.update(Yh,zn),k.bind(Yh,zn)}}return zn}function vd(U,q){U.ambientLightColor.needsUpdate=q,U.lightProbe.needsUpdate=q,U.directionalLights.needsUpdate=q,U.directionalLightShadows.needsUpdate=q,U.pointLights.needsUpdate=q,U.pointLightShadows.needsUpdate=q,U.spotLights.needsUpdate=q,U.spotLightShadows.needsUpdate=q,U.rectAreaLights.needsUpdate=q,U.hemisphereLights.needsUpdate=q}function Md(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(U,q,st){Tt.get(U.texture).__webglTexture=q,Tt.get(U.depthTexture).__webglTexture=st;let rt=Tt.get(U);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=st===void 0,rt.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(U,q){let st=Tt.get(U);st.__webglFramebuffer=q,st.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(U,q=0,st=0){A=U,v=q,w=st;let rt=!0,Y=null,At=!1,Dt=!1;if(U){let kt=Tt.get(U);if(kt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(B.FRAMEBUFFER,null),rt=!1;else if(kt.__webglFramebuffer===void 0)F.setupRenderTarget(U);else if(kt.__hasExternalTextures)F.rebindTextures(U,Tt.get(U.texture).__webglTexture,Tt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Bt=U.depthTexture;if(kt.__boundDepthTexture!==Bt){if(Bt!==null&&Tt.has(Bt)&&(U.width!==Bt.image.width||U.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(U)}}let Zt=U.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Dt=!0);let Kt=Tt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Kt[q])?Y=Kt[q][st]:Y=Kt[q],At=!0):U.samples>0&&F.useMultisampledRTT(U)===!1?Y=Tt.get(U).__webglMultisampledFramebuffer:Array.isArray(Kt)?Y=Kt[st]:Y=Kt,R.copy(U.viewport),L.copy(U.scissor),T=U.scissorTest}else R.copy(tt).multiplyScalar(O).floor(),L.copy(vt).multiplyScalar(O).floor(),T=ft;if(lt.bindFramebuffer(B.FRAMEBUFFER,Y)&&rt&&lt.drawBuffers(U,Y),lt.viewport(R),lt.scissor(L),lt.setScissorTest(T),At){let kt=Tt.get(U.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+q,kt.__webglTexture,st)}else if(Dt){let kt=Tt.get(U.texture),Zt=q||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,kt.__webglTexture,st||0,Zt)}b=-1},this.readRenderTargetPixels=function(U,q,st,rt,Y,At,Dt){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Tt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Dt!==void 0&&(zt=zt[Dt]),zt){lt.bindFramebuffer(B.FRAMEBUFFER,zt);try{let kt=U.texture,Zt=kt.format,Kt=kt.type;if(!xt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=U.width-rt&&st>=0&&st<=U.height-Y&&B.readPixels(q,st,rt,Y,ht.convert(Zt),ht.convert(Kt),At)}finally{let kt=A!==null?Tt.get(A).__webglFramebuffer:null;lt.bindFramebuffer(B.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(U,q,st,rt,Y,At,Dt){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Tt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Dt!==void 0&&(zt=zt[Dt]),zt){let kt=U.texture,Zt=kt.format,Kt=kt.type;if(!xt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=U.width-rt&&st>=0&&st<=U.height-Y){lt.bindFramebuffer(B.FRAMEBUFFER,zt);let Bt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Bt),B.bufferData(B.PIXEL_PACK_BUFFER,At.byteLength,B.STREAM_READ),B.readPixels(q,st,rt,Y,ht.convert(Zt),ht.convert(Kt),0);let ue=A!==null?Tt.get(A).__webglFramebuffer:null;lt.bindFramebuffer(B.FRAMEBUFFER,ue);let ye=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await l0(B,ye,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Bt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,At),B.deleteBuffer(Bt),B.deleteSync(ye),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,q=null,st=0){U.isTexture!==!0&&(Ir("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,U=arguments[1]);let rt=Math.pow(2,-st),Y=Math.floor(U.image.width*rt),At=Math.floor(U.image.height*rt),Dt=q!==null?q.x:0,zt=q!==null?q.y:0;F.setTexture2D(U,0),B.copyTexSubImage2D(B.TEXTURE_2D,st,0,0,Dt,zt,Y,At),lt.unbindTexture()},this.copyTextureToTexture=function(U,q,st=null,rt=null,Y=0){U.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture function signature has changed."),rt=arguments[0]||null,U=arguments[1],q=arguments[2],Y=arguments[3]||0,st=null);let At,Dt,zt,kt,Zt,Kt,Bt,ue,ye,ve=U.isCompressedTexture?U.mipmaps[Y]:U.image;st!==null?(At=st.max.x-st.min.x,Dt=st.max.y-st.min.y,zt=st.isBox3?st.max.z-st.min.z:1,kt=st.min.x,Zt=st.min.y,Kt=st.isBox3?st.min.z:0):(At=ve.width,Dt=ve.height,zt=ve.depth||1,kt=0,Zt=0,Kt=0),rt!==null?(Bt=rt.x,ue=rt.y,ye=rt.z):(Bt=0,ue=0,ye=0);let mn=ht.convert(q.format),fe=ht.convert(q.type),Vt;q.isData3DTexture?(F.setTexture3D(q,0),Vt=B.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(F.setTexture2DArray(q,0),Vt=B.TEXTURE_2D_ARRAY):(F.setTexture2D(q,0),Vt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,q.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,q.unpackAlignment);let ai=B.getParameter(B.UNPACK_ROW_LENGTH),de=B.getParameter(B.UNPACK_IMAGE_HEIGHT),zn=B.getParameter(B.UNPACK_SKIP_PIXELS),Es=B.getParameter(B.UNPACK_SKIP_ROWS),Mn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ve.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ve.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,kt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Zt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Kt);let Mr=U.isDataArrayTexture||U.isData3DTexture,Me=q.isDataArrayTexture||q.isData3DTexture;if(U.isRenderTargetTexture||U.isDepthTexture){let Jn=Tt.get(U),br=Tt.get(q),In=Tt.get(Jn.__renderTarget),Ei=Tt.get(br.__renderTarget);lt.bindFramebuffer(B.READ_FRAMEBUFFER,In.__webglFramebuffer),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let Ti=0;Ti<zt;Ti++)Mr&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tt.get(U).__webglTexture,Y,Kt+Ti),U.isDepthTexture?(Me&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tt.get(q).__webglTexture,Y,ye+Ti),B.blitFramebuffer(kt,Zt,At,Dt,Bt,ue,At,Dt,B.DEPTH_BUFFER_BIT,B.NEAREST)):Me?B.copyTexSubImage3D(Vt,Y,Bt,ue,ye+Ti,kt,Zt,At,Dt):B.copyTexSubImage2D(Vt,Y,Bt,ue,ye+Ti,kt,Zt,At,Dt);lt.bindFramebuffer(B.READ_FRAMEBUFFER,null),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Me?U.isDataTexture||U.isData3DTexture?B.texSubImage3D(Vt,Y,Bt,ue,ye,At,Dt,zt,mn,fe,ve.data):q.isCompressedArrayTexture?B.compressedTexSubImage3D(Vt,Y,Bt,ue,ye,At,Dt,zt,mn,ve.data):B.texSubImage3D(Vt,Y,Bt,ue,ye,At,Dt,zt,mn,fe,ve):U.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Y,Bt,ue,At,Dt,mn,fe,ve.data):U.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Y,Bt,ue,ve.width,ve.height,mn,ve.data):B.texSubImage2D(B.TEXTURE_2D,Y,Bt,ue,At,Dt,mn,fe,ve);B.pixelStorei(B.UNPACK_ROW_LENGTH,ai),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,de),B.pixelStorei(B.UNPACK_SKIP_PIXELS,zn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Es),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Mn),Y===0&&q.generateMipmaps&&B.generateMipmap(Vt),lt.unbindTexture()},this.copyTextureToTexture3D=function(U,q,st=null,rt=null,Y=0){return U.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture3D function signature has changed."),st=arguments[0]||null,rt=arguments[1]||null,U=arguments[2],q=arguments[3],Y=arguments[4]||0),Ir('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,q,st,rt,Y)},this.initRenderTarget=function(U){Tt.get(U).__webglFramebuffer===void 0&&F.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?F.setTextureCube(U,0):U.isData3DTexture?F.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?F.setTexture2DArray(U,0):F.setTexture2D(U,0),lt.unbindTexture()},this.resetState=function(){v=0,w=0,A=null,lt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Go=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},js=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ml=class extends xn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Sn,h=Sn,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wo=class extends re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bs=new ce,Yu=new ce,yo=[],Zu=new yi,rx=new ce,Rr=new se,Cr=new ki,tr=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),Zu.copy(t.boundingBox).applyMatrix4(Bs),this.boundingBox.union(Zu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),Cr.copy(t.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),t.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bs),Yu.multiplyMatrices(n,Bs),Rr.matrixWorld=Yu,Rr.raycast(t,yo);for(let o=0,a=yo.length;o<a;o++){let c=yo[o];c.instanceId=r,c.object=this,e.push(c)}yo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Wo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ml(new Float32Array(s*this.count),s,this.count,Kl,jn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var bl=class extends _i{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$u=new ce,wl=new Uo,_o=new ki,vo=new H,Xo=class extends nn{constructor(t=new ee,e=new bl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,t.ray.intersectsSphere(_o)===!1)return;$u.copy(s).invert(),wl.copy(t.ray).applyMatrix4($u);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let p=u,y=m;p<y;p++){let g=l.getX(p);vo.fromBufferAttribute(f,g),Ju(vo,g,c,s,t,e,this)}}else{let u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let p=u,y=m;p<y;p++)vo.fromBufferAttribute(f,p),Ju(vo,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ju(i,t,e,n,s,r,o){let a=wl.distanceSqToPoint(i);if(a<e){let c=new H;wl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ln=class extends xn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,m=(o-h)/u;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Wt:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new H,s=[],r=[],o=[],a=new H,c=new ce;for(let m=0;m<=t;m++){let p=m/t;s[m]=this.getTangentAt(p,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ze(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,p))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ze(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],m*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qo=class extends En{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Wt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,m=l-this.aY;c=u*h-m*f+this.aX,l=u*f+m*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sl=class extends qo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,m*=h,s(o,a,u,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Mo=new H,mc=new nh,gc=new nh,xc=new nh,El=class extends En{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Mo.subVectors(s[0],s[1]).add(s[0]),l=Mo);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Mo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mo),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),m),y=Math.pow(f.distanceToSquared(u),m),g=Math.pow(u.distanceToSquared(h),m);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),mc.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,p,y,g),gc.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,p,y,g),xc.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(mc.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),gc.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),xc.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(mc.calc(c),gc.calc(c),xc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ku(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function ox(i,t){let e=1-i;return e*e*t}function ax(i,t){return 2*(1-i)*i*t}function cx(i,t){return i*i*t}function Dr(i,t,e,n){return ox(i,t)+ax(i,e)+cx(i,n)}function lx(i,t){let e=1-i;return e*e*e*t}function hx(i,t){let e=1-i;return 3*e*e*i*t}function ux(i,t){return 3*(1-i)*i*i*t}function fx(i,t){return i*i*i*t}function Ur(i,t,e,n,s){return lx(i,t)+hx(i,e)+ux(i,n)+fx(i,s)}var Tl=class extends En{constructor(t=new Wt,e=new Wt,n=new Wt,s=new Wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Wt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(t,s.x,r.x,o.x,a.x),Ur(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Al=class extends En{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(t,s.x,r.x,o.x,a.x),Ur(t,s.y,r.y,o.y,a.y),Ur(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Rl=class extends En{constructor(t=new Wt,e=new Wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cl=class extends En{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Il=class extends En{constructor(t=new Wt,e=new Wt,n=new Wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Wt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Dr(t,s.x,r.x,o.x),Dr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends En{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Dr(t,s.x,r.x,o.x),Dr(t,s.y,r.y,o.y),Dr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pl=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Wt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Ku(a,c.x,l.x,h.x,f.x),Ku(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Wt().fromArray(s))}return this}},dx=Object.freeze({__proto__:null,ArcCurve:Sl,CatmullRomCurve3:El,CubicBezierCurve:Tl,CubicBezierCurve3:Al,EllipseCurve:qo,LineCurve:Rl,LineCurve3:Cl,QuadraticBezierCurve:Il,QuadraticBezierCurve3:Yo,SplineCurve:Pl});var er=class i extends ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new H,h=new Wt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let m=n+f/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Be=class i extends ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],p=0,y=[],g=n/2,d=0;_(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(m,2));function _(){let x=new H,M=new H,v=0,w=(e-t)/n;for(let A=0;A<=r;A++){let b=[],E=A/r,R=E*(e-t)+t;for(let L=0;L<=s;L++){let T=L/s,C=T*c+a,D=Math.sin(C),P=Math.cos(C);M.x=R*D,M.y=-E*n+g,M.z=R*P,f.push(M.x,M.y,M.z),x.set(D,w,P).normalize(),u.push(x.x,x.y,x.z),m.push(T,1-E),b.push(p++)}y.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){let E=y[b][A],R=y[b+1][A],L=y[b+1][A+1],T=y[b][A+1];(t>0||b!==0)&&(h.push(E,R,T),v+=3),(e>0||b!==r-1)&&(h.push(R,L,T),v+=3)}l.addGroup(d,v,0),d+=v}function S(x){let M=p,v=new Wt,w=new H,A=0,b=x===!0?t:e,E=x===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,g*E,0),u.push(0,E,0),m.push(.5,.5),p++;let R=p;for(let L=0;L<=s;L++){let C=L/s*c+a,D=Math.cos(C),P=Math.sin(C);w.x=b*P,w.y=g*E,w.z=b*D,f.push(w.x,w.y,w.z),u.push(0,E,0),v.x=D*.5+.5,v.y=P*.5*E+.5,m.push(v.x,v.y),p++}for(let L=0;L<s;L++){let T=M+L,C=R+L;x===!0?h.push(C,C+1,T):h.push(C+1,C,T),A+=3}l.addGroup(d,A,x===!0?1:2),d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bi=class i extends Be{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ll=class i extends ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let S=new H,x=new H,M=new H;for(let v=0;v<e.length;v+=3)m(e[v+0],S),m(e[v+1],x),m(e[v+2],M),c(S,x,M,_)}function c(_,S,x,M){let v=M+1,w=[];for(let A=0;A<=v;A++){w[A]=[];let b=_.clone().lerp(x,A/v),E=S.clone().lerp(x,A/v),R=v-A;for(let L=0;L<=R;L++)L===0&&A===v?w[A][L]=b:w[A][L]=b.clone().lerp(E,L/R)}for(let A=0;A<v;A++)for(let b=0;b<2*(v-A)-1;b++){let E=Math.floor(b/2);b%2===0?(u(w[A][E+1]),u(w[A+1][E]),u(w[A][E])):(u(w[A][E+1]),u(w[A+1][E+1]),u(w[A+1][E]))}}function l(_){let S=new H;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(_),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function h(){let _=new H;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let x=g(_)/2/Math.PI+.5,M=d(_)/Math.PI+.5;o.push(x,1-M)}p(),f()}function f(){for(let _=0;_<o.length;_+=6){let S=o[_+0],x=o[_+2],M=o[_+4],v=Math.max(S,x,M),w=Math.min(S,x,M);v>.9&&w<.1&&(S<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),M<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function m(_,S){let x=_*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function p(){let _=new H,S=new H,x=new H,M=new H,v=new Wt,w=new Wt,A=new Wt;for(let b=0,E=0;b<r.length;b+=9,E+=6){_.set(r[b+0],r[b+1],r[b+2]),S.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),v.set(o[E+0],o[E+1]),w.set(o[E+2],o[E+3]),A.set(o[E+4],o[E+5]),M.copy(_).add(S).add(x).divideScalar(3);let R=g(M);y(v,E+0,_,R),y(w,E+2,S,R),y(A,E+4,x,R)}}function y(_,S,x,M){M<0&&_.x===1&&(o[S]=_.x-1),x.x===0&&x.z===0&&(o[S]=M/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Or=class i extends Ll{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var zr=class i extends ee{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],f=t,u=(e-t)/s,m=new H,p=new Wt;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let d=r+g/n*o;m.x=f*Math.cos(d),m.y=f*Math.sin(d),c.push(m.x,m.y,m.z),l.push(0,0,1),p.x=(m.x/e+1)/2,p.y=(m.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let y=0;y<s;y++){let g=y*(n+1);for(let d=0;d<n;d++){let _=d+g,S=_,x=_+n+1,M=_+n+2,v=_+1;a.push(S,x,v),a.push(x,M,v)}}this.setIndex(a),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Wn=class i extends ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new H,u=new H,m=[],p=[],y=[],g=[];for(let d=0;d<=n;d++){let _=[],S=d/n,x=0;d===0&&o===0?x=.5/e:d===n&&c===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let v=M/e;f.x=-t*Math.cos(s+v*r)*Math.sin(o+S*a),f.y=t*Math.cos(o+S*a),f.z=t*Math.sin(s+v*r)*Math.sin(o+S*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),g.push(v+x,1-S),_.push(l++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<e;_++){let S=h[d][_+1],x=h[d][_],M=h[d+1][_],v=h[d+1][_+1];(d!==0||o>0)&&m.push(S,x,v),(d!==n-1||c<Math.PI)&&m.push(x,M,v)}this.setIndex(m),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(y,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dn=class i extends ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new H,f=new H,u=new H;for(let m=0;m<=n;m++)for(let p=0;p<=s;p++){let y=p/s*r,g=m/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(p/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let p=1;p<=s;p++){let y=(s+1)*m+p-1,g=(s+1)*(m-1)+p-1,d=(s+1)*(m-1)+p,_=(s+1)*m+p;o.push(y,g,_),o.push(g,d,_)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var kr=class i extends ee{constructor(t=new Yo(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,c=new H,l=new Wt,h=new H,f=[],u=[],m=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(m,2));function y(){for(let S=0;S<e;S++)g(S);g(r===!1?e:0),_(),d()}function g(S){h=t.getPointAt(S/e,h);let x=o.normals[S],M=o.binormals[S];for(let v=0;v<=s;v++){let w=v/s*Math.PI*2,A=Math.sin(w),b=-Math.cos(w);c.x=b*x.x+A*M.x,c.y=b*x.y+A*M.y,c.z=b*x.z+A*M.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function d(){for(let S=1;S<=e;S++)for(let x=1;x<=s;x++){let M=(s+1)*(S-1)+(x-1),v=(s+1)*S+(x-1),w=(s+1)*S+x,A=(s+1)*(S-1)+x;p.push(M,v,A),p.push(v,w,A)}}function _(){for(let S=0;S<=e;S++)for(let x=0;x<=s;x++)l.x=S/e,l.y=x/s,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new dx[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Zo=class extends _i{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Ft(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Re=class extends _i{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=df,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$o=class extends Re{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Wt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function bo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function px(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var nr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dl=class extends nr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qh:r=t,a=2*e-n;break;case jh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qh:o=t,c=2*n-e;break;case jh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,p=(n-e)/(s-e),y=p*p,g=y*p,d=-u*g+2*u*y-u*p,_=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*p+1,S=(-1-m)*g+(1.5+m)*y+.5*p,x=m*g-m*y;for(let M=0;M!==a;++M)r[M]=d*o[h+M]+_*o[l+M]+S*o[c+M]+x*o[f+M];return r}},Ul=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Nl=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bo(e,this.TimeBufferType),this.values=bo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bo(t.times,Array),values:bo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Co:e=this.InterpolantFactoryMethodDiscrete;break;case il:e=this.InterpolantFactoryMethodLinear;break;case Ba:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Co;case this.InterpolantFactoryMethodLinear:return il;case this.InterpolantFactoryMethodSmooth:return Ba}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&px(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ba,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,u=f-n,m=f+n;for(let p=0;p!==n;++p){let y=e[f+p];if(y!==e[u+p]||y!==e[m+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=il;var ds=class extends Xn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Co;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends Xn{};Fl.prototype.ValueTypeName="color";var Ol=class extends Xn{};Ol.prototype.ValueTypeName="number";var zl=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)en.slerpFlat(r,0,o,l-a,o,l,c);return r}},Jo=class extends Xn{InterpolantFactoryMethodLinear(t){return new zl(this.times,this.values,this.getValueSize(),t)}};Jo.prototype.ValueTypeName="quaternion";Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Xn{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Co;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends Xn{};kl.prototype.ValueTypeName="vector";var Bl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let m=l[f],p=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return p}return null}}},mx=new Bl,Hl=class{constructor(t){this.manager=t!==void 0?t:mx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ko=class extends nn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Qo=class extends Ko{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},yc=new ce,Qu=new H,ju=new H,Vl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qu),ju.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ju),e.updateMatrixWorld(),yc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Gl=class extends Vl{constructor(){super(new Bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jo=class extends Ko{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Gl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ih="\\[\\]\\.:\\/",gx=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",xx="[^"+ih.replace("\\.","")+"]",yx=/((?:WC+[\/:])*)/.source.replace("WC",sh),_x=/(WCOD+)?/.source.replace("WCOD",xx),vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),Mx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),bx=new RegExp("^"+yx+_x+vx+Mx+"$"),wx=["material","materials","bones","map"],Wl=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gx,"")}static parseTrackName(t){let e=bx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Wl;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xl);var Sx={lock:38,cg:.46,cgz:0,freq:2,zeta:.42,travel:.16,grip:1.05,gripRear:1.05,off:.75,cda:.62,df:.25,rpm:6800,gears:6,engine:"front",doors:2,roofW:.7,corner:.34,bulge:.1,tumble:.07,flare:.03,crown:.045,lights:"slim",feats:[],spokes:5,arb:.55},Ce=i=>({...Sx,...i}),ia=[Ce({id:"k92",name:"Kaido K-92",type:"\u043A\u0443\u043F\u0435",drive:"RWD",hp:425,mass:1350,size:[4.48,1.8,1.28],wb:2.58,fo:.92,gc:.13,wr:.325,ww:.255,sh:[.62,.86,.92,.88],cab:[.72,.02,-.72,-1.38],color:"#d8262c",lock:48,gripRear:1.02,feats:["wing","skirt","scoop"],lights:"wide",spokes:6}),Ce({id:"s15",name:"Rin S15",type:"\u043B\u0451\u0433\u043A\u043E\u0435 \u043A\u0443\u043F\u0435",drive:"RWD",hp:336,mass:1220,size:[4.42,1.72,1.27],wb:2.52,fo:.9,gc:.13,wr:.315,ww:.24,sh:[.6,.85,.93,.91],cab:[.66,-.06,-.8,-1.42],color:"#1f9fb5",lock:50,gripRear:1,corner:.42,lights:"slim",feats:["lip","skirt"],spokes:10}),Ce({id:"aerovr",name:"Aero VR",type:"\u0441\u0443\u043F\u0435\u0440\u043A\u0430\u0440",drive:"AWD",hp:615,mass:1540,size:[4.52,1.96,1.17],wb:2.66,fo:1.02,gc:.11,wr:.345,ww:.3,sh:[.52,.76,.93,.9],cab:[1.1,.2,-.42,-1.5],color:"#f4f4ef",cg:.41,cgz:-.14,freq:2.4,travel:.11,grip:1.18,gripRear:1.24,off:.6,df:1.1,engine:"mid",rpm:7800,gears:7,roofW:.6,bulge:.2,corner:.5,tumble:.1,flare:.05,lights:"slim",feats:["wing","splitter","intake"],spokes:10}),Ce({id:"zenith",name:"Zenith V8",type:"\u043C\u0430\u0441\u043B\u043A\u0430\u0440",drive:"RWD",hp:556,mass:1720,size:[4.86,1.93,1.37],wb:2.78,fo:.94,gc:.15,wr:.355,ww:.28,sh:[.8,.98,1.02,.98],cab:[.42,-.24,-.98,-1.66],color:"#e8761a",cg:.5,cgz:.08,freq:1.75,grip:1.02,gripRear:1,rpm:6200,corner:.2,bulge:.05,tumble:.05,lights:"round",feats:["scoop","stripes","lip"],spokes:5,lock:42}),Ce({id:"shin",name:"Shin R4",type:"\u0440\u0430\u043B\u043B\u0438\u0439\u043D\u044B\u0439 \u0441\u0435\u0434\u0430\u043D",drive:"AWD",hp:378,mass:1380,size:[4.45,1.77,1.45],wb:2.62,fo:.92,gc:.18,wr:.325,ww:.235,sh:[.72,.94,1,.99],cab:[.8,.18,-.74,-1.24],color:"#2453b8",doors:4,cg:.49,freq:1.8,travel:.21,off:1,feats:["wing","scoop","flaps","lamps"],lights:"wide",spokes:6}),Ce({id:"nova",name:"Nova RS",type:"\u0445\u044D\u0442\u0447\u0431\u0435\u043A",drive:"FWD",hp:266,mass:1160,size:[3.98,1.72,1.41],wb:2.5,fo:.8,gc:.14,wr:.305,ww:.215,sh:[.72,.94,.99,.97],cab:[.74,.12,-1.1,-1.52],color:"#f2c21a",cg:.48,cgz:.18,gripRear:1,lights:"round",feats:["roofspoiler","skirt"],spokes:5}),Ce({id:"kite",name:"Kite GT",type:"\u0441\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0439 \u0445\u044D\u0442\u0447\u0431\u0435\u043A",drive:"FWD",hp:311,mass:1270,size:[4.3,1.81,1.42],wb:2.64,fo:.88,gc:.14,wr:.33,ww:.24,sh:[.7,.93,1.03,1.03],cab:[.92,.22,-1.12,-1.66],color:"#58616b",doors:4,cg:.48,cgz:.17,grip:1.1,lights:"slim",feats:["roofspoiler","splitter","wing"],spokes:10}),Ce({id:"lumen",name:"Lumen EX",type:"\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0441\u0435\u0434\u0430\u043D",drive:"AWD",hp:404,mass:1810,size:[5.06,1.9,1.47],wb:2.98,fo:.9,gc:.15,wr:.35,ww:.25,sh:[.76,.98,1.05,1.02],cab:[.92,.24,-.86,-1.52],color:"#173f38",doors:4,cg:.51,freq:1.45,zeta:.36,lights:"wide",feats:["chrome","lip"],spokes:10,arb:.4}),Ce({id:"orion",name:"Orion 6",type:"\u0441\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0439 \u0441\u0435\u0434\u0430\u043D",drive:"RWD",hp:476,mass:1640,size:[4.72,1.88,1.42],wb:2.82,fo:.82,gc:.13,wr:.345,ww:.27,sh:[.73,.96,1.03,1.02],cab:[.8,.16,-.8,-1.36],color:"#5b2a86",doors:4,cg:.47,grip:1.12,gripRear:1.12,lights:"round",feats:["lip","splitter","skirt"],spokes:10,lock:44}),Ce({id:"atlas",name:"Atlas XR",type:"\u0432\u043D\u0435\u0434\u043E\u0440\u043E\u0436\u043D\u0438\u043A",drive:"AWD",hp:414,mass:2190,size:[4.7,1.96,1.84],wb:2.8,fo:.86,gc:.29,wr:.405,ww:.27,sh:[1.02,1.2,1.24,1.22],cab:[.78,.26,-1.56,-1.92],color:"#8c8f6a",doors:4,cg:.68,freq:1.4,travel:.3,off:1.18,grip:.95,gripRear:.98,cda:.95,df:0,roofW:.76,corner:.26,lights:"wide",feats:["rack","cladding"],spokes:6,arb:.7,lock:36}),Ce({id:"bison",name:"Bison 4X",type:"\u043F\u0438\u043A\u0430\u043F",drive:"AWD",hp:381,mass:2310,size:[5.42,1.98,1.86],wb:3.35,fo:.92,gc:.29,wr:.41,ww:.27,sh:[1.06,1.2,1.22,1.2],cab:[.98,.42,-.62,-.78],color:"#a63a24",doors:4,cg:.68,cgz:.14,freq:1.45,travel:.29,off:1.14,grip:.93,gripRear:.93,cda:1.05,df:0,roofW:.76,corner:.2,bulge:.05,rpm:5600,lights:"square",feats:["bed","chrome","cladding"],spokes:6,arb:.7,lock:36}),Ce({id:"dune",name:"Dune T1",type:"\u0433\u043E\u043D\u043E\u0447\u043D\u044B\u0439 \u043F\u0438\u043A\u0430\u043F",drive:"AWD",hp:611,mass:1960,size:[4.95,2.08,1.86],wb:3.02,fo:.8,gc:.4,wr:.455,ww:.32,sh:[1.06,1.24,1.26,1.24],cab:[.72,.18,-.62,-.84],color:"#efe9dc",doors:2,cg:.72,freq:1.35,zeta:.5,travel:.42,off:1.28,grip:.95,gripRear:.95,cda:1.05,df:0,roofW:.7,flare:.11,corner:.34,bulge:.12,rpm:6600,lights:"round",feats:["bed","spare","lightbar","livery","cage"],spokes:8,arb:.6,lock:38}),Ce({id:"nord",name:"Nord XL",type:"\u0442\u044F\u0436\u0451\u043B\u044B\u0439 \u0432\u043D\u0435\u0434\u043E\u0440\u043E\u0436\u043D\u0438\u043A",drive:"AWD",hp:501,mass:2540,size:[5.1,2.04,1.96],wb:3.05,fo:.88,gc:.31,wr:.43,ww:.29,sh:[1.14,1.27,1.29,1.28],cab:[.86,.52,-1.88,-2.1],color:"#20262b",doors:4,cg:.74,freq:1.35,travel:.31,off:1.2,grip:.95,gripRear:.97,cda:1.2,df:0,roofW:.82,corner:.14,bulge:.03,tumble:.03,lights:"square",feats:["rack","cladding","spareback","bullbar"],spokes:6,arb:.75,lock:35}),Ce({id:"swift",name:"Swift X",type:"\u0440\u0430\u043B\u043B\u0438\u0439\u043D\u044B\u0439 \u0445\u044D\u0442\u0447\u0431\u0435\u043A",drive:"AWD",hp:350,mass:1190,size:[4.02,1.82,1.4],wb:2.52,fo:.8,gc:.19,wr:.325,ww:.24,sh:[.72,.94,1.01,.99],cab:[.7,.08,-1.08,-1.5],color:"#19a56b",cg:.47,freq:1.8,travel:.24,off:1.08,flare:.09,lights:"slim",feats:["wing","roofscoop","flaps","lamps","livery"],spokes:8}),Ce({id:"blitz",name:"Blitz V10",type:"\u0441\u0443\u043F\u0435\u0440\u043A\u0430\u0440",drive:"AWD",hp:708,mass:1620,size:[4.54,2.02,1.14],wb:2.68,fo:1,gc:.1,wr:.35,ww:.32,sh:[.48,.74,.95,.92],cab:[1.28,.1,-.36,-1.24],color:"#a4d020",cg:.4,cgz:-.17,freq:2.5,travel:.1,grip:1.22,gripRear:1.3,off:.55,df:1.3,engine:"mid",rpm:8400,gears:7,roofW:.56,corner:.22,bulge:.26,tumble:.13,flare:.04,lights:"slim",feats:["splitter","intake","bigwing"],spokes:5}),Ce({id:"mistral",name:"Mistral R",type:"\u043B\u0451\u0433\u043A\u0438\u0439 \u0440\u043E\u0434\u0441\u0442\u0435\u0440",drive:"RWD",hp:322,mass:1110,size:[3.96,1.72,1.2],wb:2.32,fo:.82,gc:.13,wr:.305,ww:.225,sh:[.6,.82,.88,.84],cab:[.5,.14,-.62,-.86],color:"#e4dccb",cg:.42,open:!0,corner:.46,bulge:.16,lights:"round",feats:["hoops"],spokes:8,lock:44,gripRear:1.04}),Ce({id:"veloce",name:"Veloce S",type:"\u0440\u043E\u0434\u0441\u0442\u0435\u0440",drive:"RWD",hp:456,mass:1340,size:[4.4,1.9,1.19],wb:2.6,fo:.94,gc:.12,wr:.34,ww:.28,sh:[.58,.82,.94,.88],cab:[.42,0,-.82,-1.16],color:"#9c1730",cg:.43,cgz:-.05,open:!0,corner:.44,bulge:.2,tumble:.09,flare:.045,grip:1.12,gripRear:1.14,rpm:7600,lights:"wide",feats:["hoops","splitter","lip","intake"],spokes:10,lock:42}),Ce({id:"volt",name:"Volt E7",type:"\u044D\u043B\u0435\u043A\u0442\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0444\u0430\u0441\u0442\u0431\u044D\u043A",drive:"AWD",hp:650,mass:2150,size:[4.98,1.96,1.42],wb:2.96,fo:.88,gc:.14,wr:.36,ww:.28,sh:[.7,.95,1.06,1.07],cab:[1.08,.28,-.7,-1.92],color:"#b9c6cf",doors:4,cg:.42,freq:1.8,grip:1.12,gripRear:1.16,engine:"ev",gears:1,rpm:15e3,cda:.52,corner:.48,bulge:.16,lights:"bar",feats:["noGrille","lip"],spokes:5}),Ce({id:"draco",name:"Draco D1",type:"\u0434\u0440\u0438\u0444\u0442-\u043A\u0443\u043F\u0435",drive:"RWD",hp:593,mass:1290,size:[4.46,1.92,1.25],wb:2.62,fo:.88,gc:.1,wr:.33,ww:.285,sh:[.6,.86,.93,.91],cab:[.68,0,-.78,-1.38],color:"#ff4f8b",cg:.42,freq:2.4,travel:.13,lock:58,grip:1.16,gripRear:1.02,flare:.1,corner:.36,rpm:7600,lights:"slim",feats:["bigwing","splitter","skirt","livery","cage","scoop"],spokes:6}),Ce({id:"titan",name:"Titan Baja",type:"\u0433\u043E\u043D\u043E\u0447\u043D\u044B\u0439 \u0432\u043D\u0435\u0434\u043E\u0440\u043E\u0436\u043D\u0438\u043A",drive:"AWD",hp:576,mass:1880,size:[4.4,2.1,1.9],wb:2.9,fo:.66,gc:.46,wr:.47,ww:.33,sh:[1.08,1.26,1.28,1.24],cab:[.58,.1,-1.16,-1.62],color:"#f08c00",cg:.76,freq:1.3,zeta:.5,travel:.46,off:1.32,grip:.95,gripRear:.95,cda:1.1,df:0,roofW:.7,flare:.13,corner:.36,bulge:.16,rpm:6600,lights:"round",feats:["lightbar","spareback","bullbar","cage","livery"],spokes:8,arb:.6,lock:38}),Ce({id:"voltr",name:"Volt Roadster",type:"\u043B\u0435\u0442\u0430\u044E\u0449\u0438\u0439 \u0440\u043E\u0434\u0441\u0442\u0435\u0440",drive:"AWD",hp:1e3,mass:1600,size:[4.36,1.94,1.2],wb:2.62,fo:.88,gc:.13,wr:.345,ww:.28,sh:[.56,.82,.95,.9],cab:[.95,.16,-.7,-1.2],color:"#b31b2c",cg:.4,cgz:-.03,open:!0,freq:2.1,grip:1.14,gripRear:1.18,engine:"ev",gears:1,rpm:15e3,cda:.5,df:.5,corner:.34,bulge:.18,tumble:.1,flare:.05,lights:"slim",feats:["noGrille","lip","splitter","jets"],spokes:10,fly:!0}),Ce({id:"kubik",name:"\u041A\u0443\u0431\u0438\u043A 92",type:"\u043C\u0430\u0448\u0438\u043D\u0430 \u0438\u0437 \u043A\u0443\u0431\u0438\u043A\u043E\u0432",drive:"RWD",hp:280,mass:1150,size:[4.16,1.92,1.52],wb:2.56,fo:.8,gc:.18,wr:.36,ww:.27,sh:[.72,.9,.92,.9],cab:[.62,.26,-.74,-1.06],color:"#d8262c",cg:.48,freq:1.9,off:.95,lock:44,corner:.16,bulge:.04,tumble:.03,roofW:.72,lights:"square",feats:["noGrille"],spokes:6,bricks:!0})],wf={RWD:"\u0437\u0430\u0434\u043D\u0438\u0439",FWD:"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439",AWD:"\u043F\u043E\u043B\u043D\u044B\u0439"},Vr=["#d8262c","#e8761a","#f2c21a","#19a56b","#1f9fb5","#2453b8","#5b2a86","#ff4f8b","#f4f4ef","#8a949c","#20262b","#8c8f6a"],ei=i=>ia.find(t=>t.id===i)||ia[0];var qn={asphalt:{mu:1,roll:.012,off:0,name:"\u0430\u0441\u0444\u0430\u043B\u044C\u0442"},concrete:{mu:.95,roll:.013,off:0,name:"\u0431\u0435\u0442\u043E\u043D"},slick:{mu:.1,roll:.01,off:0,name:"\u0441\u043A\u043E\u043B\u044C\u0437\u043A\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430"},dirt:{mu:.72,roll:.03,off:1,name:"\u0433\u0440\u0443\u043D\u0442"},grass:{mu:.6,roll:.045,off:1,name:"\u0442\u0440\u0430\u0432\u0430"},mud:{mu:.42,roll:.09,off:1,name:"\u0433\u0440\u044F\u0437\u044C"},rock:{mu:.85,roll:.03,off:1,name:"\u043A\u0430\u043C\u043D\u0438"}},Ex=(i,t,e)=>{let n=Math.cos(i.yaw),s=Math.sin(i.yaw),r=t-i.x,o=e-i.z,a=r*n-o*s,c=r*s+o*n;return c<0||c>i.l+i.back||Math.abs(a)>i.w/2?0:Math.max(0,Math.min(i.h*c/i.l,(i.l+i.back-c)*i.h/i.back,(i.w/2-Math.abs(a))*i.h/i.side))},Tx=(i,t,e)=>{let n=t-i.x,s=e-i.z;return Math.abs(n)>i.w/2||s<0||s>i.l?0:Math.min(1,(i.w/2-Math.abs(n))/.3)*i.h*.5*(1-Math.cos(s/i.step*Math.PI*2))},ni=(i,t,e,n,s,r=0,o="barrier",a=null,c=0)=>({x:i,y:c+n/2,z:t,hx:e/2,hy:n/2,hz:s/2,yaw:r,kind:o,color:a}),ms=(i,t,e,n,s="pole",r=0)=>({x:i,z:t,r:e,y0:r,h:n,kind:s});function ra(i){i.normal=i.normal||((t,e,n)=>{let r=i.height(t,e),o=i.height(t+.12,e)-r,a=i.height(t,e+.12)-r,c=1/Math.hypot(o/.12,1,a/.12);return n[0]=-o/.12*c,n[1]=c,n[2]=-a/.12*c,n});for(let t of i.boxes)t.c=Math.cos(t.yaw),t.s=Math.sin(t.yaw),t.rad=Math.hypot(t.hx,t.hz);return i}function Ef(i,t,e,n){for(let r=-t+12/2;r<t;r+=12)for(let o of[-1,1])i.push({...ni(r,o*e,12,1.1,.7,0,n),skip:"x"});for(let r=-e+12/2;r<e;r+=12)for(let o of[-1,1])i.push({...ni(o*t,r,.7,1.1,12,0,n),skip:"z"})}function Tf(){let i=[],t=[],e=[];Ef(i,300,300,"barrier"),i.push(ni(-120,150,16,3.2,2.4,0,"crashwall"),ni(-150,150,14,3.2,2.4,0,"crashwall")),t.push(ms(-95,150,.17,5,"testpole"));for(let l=0;l<7;l++)t.push(ms(60+l*14,60,.14,4.5,"pole"));for(let l=0;l<6;l++)i.push(ni(66+l*15,120,5,.95,.65,(l%2?1:-1)*.35,"barrier"));i.push(ni(150,-40,9,2.6,9,Math.PI/4,"crashwall"));for(let l=0;l<10;l++)e.push([20,30+l*13]);for(let l=0;l<24;l++){let h=l/24*Math.PI*2;e.push([Math.sin(h)*12,-90+Math.cos(h)*12])}for(let l=0;l<6;l++)for(let h=0;h<=l%3;h++)i.push(ni(170+l%3*22,205+Math.floor(l/3)*26,2.44,2.6,12.2,l*.5,"container",["#b5432e","#2f6f8f","#c9932b"][(l+h)%3],h*2.6));let r=[{x:-230,z:-180,yaw:0,w:14,l:46,h:8,back:2.2,side:1.6},{x:240,z:40,yaw:0,w:10,l:24,h:3.4,back:24,side:1.2},{x:80,z:-130,yaw:0,w:7,l:12,h:1.5,back:1.2,side:.5},{x:100,z:-130,yaw:0,w:7,l:14,h:2.6,back:1.6,side:.6},{x:80,z:-76,yaw:Math.PI,w:9,l:18,h:1.5,back:1,side:.6},{x:122,z:-130,yaw:0,w:3.2,l:9,h:1.1,back:1,side:.4}],o=[{x:160,z:-140,w:8,l:48,h:.13,step:3},{x:174,z:-140,w:8,l:48,h:.26,step:6}],a={x0:-158,x1:-142,z0:20,z1:148.8},c={x:-120,z:-120,r:26};return ra({id:"polygon",name:"\u041F\u043E\u043B\u0438\u0433\u043E\u043D",desc:"600 \xD7 600 \u043C \u0430\u0441\u0444\u0430\u043B\u044C\u0442\u0430: \u0441\u0442\u0435\u043D\u044B, \u0441\u0442\u043E\u043B\u0431\u044B, \u0442\u0440\u0430\u043C\u043F\u043B\u0438\u043D\u044B \u0438 \u043A\u0440\u0443\u0433 \u0434\u043B\u044F \u0434\u0440\u0438\u0444\u0442\u0430",hx:300,hz:300,boxes:i,cyls:t,cones:e,ramps:r,bumps:o,slick:a,pad:c,spheres:[],spawn:{x:0,z:-20,yaw:0},parked:[{car:"lumen",color:"#8a949c",x:-40,z:70,yaw:1.57},{car:"nova",color:"#f2c21a",x:-52,z:78,yaw:.5},{car:"bison",color:"#a63a24",x:-30,z:86,yaw:2.4}],labels:[["\u0421\u0422\u0415\u041D\u042B",-120,60,10],["\u0411\u041E\u041B\u042C\u0428\u041E\u0419 \u041F\u0420\u042B\u0416\u041E\u041A",-230,-196,7],["\u0414\u0420\u0418\u0424\u0422",0,-90,9],["\u0422\u0420\u0410\u041C\u041F\u041B\u0418\u041D\u042B",95,-142,7],["\u0421\u041B\u0410\u041B\u041E\u041C",20,18,6],["\u0421\u0422\u041E\u041B\u0411\u042B",102,48,7],["\u0421\u041A\u041E\u041B\u042C\u0417\u041A\u041E",-120,-86,7],["\u041D\u0415\u0420\u041E\u0412\u041D\u041E\u0421\u0422\u0418",167,-148,5]],height(l,h){let f=0;for(let u of r){let m=Ex(u,l,h);m>f&&(f=m)}for(let u of o){let m=Tx(u,l,h);m>f&&(f=m)}return f},surface(l,h){return l>a.x0&&l<a.x1&&h>a.z0&&h<a.z1||(l-c.x)**2+(h-c.z)**2<c.r**2?qn.slick:qn.asphalt},crash(l,h){let f=Math.min(118,Math.max(24,h*2.1)),u={front:-120,rear:-120,side:-150,pole:-95}[l],m=148.8,p={front:0,rear:Math.PI,side:Math.PI/2,pole:0}[l];return{x:u,z:m-f-2.5,yaw:p,vx:0,vz:h}}})}var He=(i,t)=>{let e=i*374761393+t*668265263|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295},Hi=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return(He(e,n)*(1-o)+He(e+1,n)*o)*(1-a)+(He(e,n+1)*(1-o)+He(e+1,n+1)*o)*a},$e=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Gr=(i,t,e)=>i+(t-i)*e,rh=[qn.dirt,qn.grass,qn.mud,qn.rock,qn.asphalt];function oh(i,t,e=3){let n=i.length,s=[],r=o=>i[t?(o+n)%n:Math.min(n-1,Math.max(0,o))];for(let o=0;o<(t?n:n-1);o++){let a=r(o-1),c=r(o),l=r(o+1),h=r(o+2),f=Math.max(2,Math.round(Math.hypot(l[0]-c[0],l[2]-c[2])/e));for(let u=0;u<f;u++){let m=u/f,p=y=>.5*(2*c[y]+(l[y]-a[y])*m+(2*a[y]-5*c[y]+4*l[y]-h[y])*m*m+(3*c[y]-a[y]-3*l[y]+h[y])*m*m*m);s.push([p(0),p(1),p(2)])}}return t||s.push([...i[n-1]]),s}function Af(i,t,e,n,s){let r=Math.round(i*2/t)+1,o=new Float32Array(r*r),a=new Uint8Array(r*r),c=new Float32Array(r*r).fill(1e3),l=new Float32Array(r*r),h=new Uint8Array(r*r);for(let p of n){let y=p.w/2+p.fall,g=p.pts,d=g.length;for(let _=0;_<(p.closed?d:d-1);_++){let S=g[_],x=g[(_+1)%d],M=x[0]-S[0],v=x[2]-S[2],w=M*M+v*v+1e-6,A=Math.max(0,Math.floor((Math.min(S[0],x[0])-y+i)/t)),b=Math.min(r-1,Math.ceil((Math.max(S[0],x[0])+y+i)/t)),E=Math.max(0,Math.floor((Math.min(S[2],x[2])-y+i)/t)),R=Math.min(r-1,Math.ceil((Math.max(S[2],x[2])+y+i)/t));for(let L=E;L<=R;L++)for(let T=A;T<=b;T++){let C=T*t-i,D=L*t-i,P=Math.min(1,Math.max(0,((C-S[0])*M+(D-S[2])*v)/w)),z=Math.hypot(C-S[0]-M*P,D-S[2]-v*P)-p.w/2,O=T+L*r;z<c[O]&&(c[O]=z,l[O]=S[1]+(x[1]-S[1])*P,h[O]=p.type)}}p.fall_=p.fall}let f=n[0].fall;for(let p=0;p<r;p++)for(let y=0;y<r;y++){let g=y*t-i,d=p*t-i,_=y+p*r,S=e(g,d),x=S[0],M=S[1];c[_]<f&&(x=Gr(l[_],x,$e(1.5,f,c[_])),c[_]<.6&&(M=h[_]));for(let v of s)g>=v.x0&&g<=v.x0+v.w&&d>=v.z0&&d<=v.z0+v.l&&(x=v.y-1,M=v.type);o[_]=x,a[_]=M}let u=(p,y)=>{let g=Math.min(r-1.001,Math.max(0,(p+i)/t)),d=Math.min(r-1.001,Math.max(0,(y+i)/t)),_=Math.floor(g),S=Math.floor(d),x=g-_,M=d-S,v=_+S*r;return x+M<=1?o[v]+(o[v+1]-o[v])*x+(o[v+r]-o[v])*M:o[v+r+1]+(o[v+r]-o[v+r+1])*(1-x)+(o[v+1]-o[v+r+1])*(1-M)},m=(p,y,g)=>y>p.x0&&y<p.x0+p.w&&g>p.z0&&g<p.z0+p.l;return{N:r,H:o,T:a,S:i,cell:t,types:rh,D:c,roadD:(p,y)=>c[Math.round((p+i)/t)+r*Math.round((y+i)/t)]??1e3,height:(p,y)=>{for(let g of s)if(m(g,p,y))return g.y+g.fn(p-g.x0,y-g.z0);return u(p,y)},surface:(p,y)=>{for(let _ of s)if(m(_,p,y))return rh[_.type];let g=Math.min(r-1,Math.max(0,Math.round((p+i)/t))),d=Math.min(r-1,Math.max(0,Math.round((y+i)/t)));return rh[a[g+d*r]]}}}var Rf=(i,t,e,n)=>{for(let s=-t+4;s<t;s+=8)for(let r of[-1,1])i.push({...ni(s,r*t,8,3.4,.6,0,n,null,e(s,r*t)-1.6),skip:"x"},{...ni(r*t,s,.6,3.4,8,0,n,null,e(r*t,s)-1.6),skip:"z"})};function sa(i,t,e,n,s){let r=0;for(let o=0;o<i*8&&r<i;o++){let a=(He(o,e)-.5)*2*t,c=(He(o,e+7)-.5)*2*t;n(a,c)&&(s(a,c,o),r++)}}function Ax(){let n=p=>120*(1-$e(-30,-222,p)*1),s=p=>120*Math.min(1,Math.max(0,1-(-28-p)/190)),r=[-218,-184,-150,-116,-82,-50],o=[[60,.5,205],[150,.5,190],[225,.5,130],[238,.5,0],[225,.5,-130],[160,1,-218]];r.forEach((p,y)=>{let g=y%2?1:-1,d=s(r[Math.max(0,y-1)]*.5+p*.5),_=s(((r[y+1]??-34)+p)*.5);y===0?o.push([60,4,p],[-50,9,p],[-84,_,p+6]):o.push([g*-84,d,p-6],[0,(d+_)/2,p],[g*84,_,p+6])}),o.push([72,119,-24],[46,120,-10],[16,120,-8]);let a=oh(o,!1),l=Af(300,2,(p,y)=>{let g=Hi(p/30+5,y/30+11),d=Hi(p/9+50,y/9),_=Math.abs(p),S,x=y-22-(g-.5)*5,M=1.6*g+.4*d,v=1,w=x<0?120:x<8?120-96*x/8:Math.max(M,24-(x-8)*.8),A=Math.max(0,x),b=Math.floor(A/19),E=A-b*19,R=Math.max(M,120-24*(b+Math.min(1,Math.max(0,(E-13)/6))))+(x>0&&d>.6?(d-.6)*4:0),L=Math.max(M,120-Math.max(0,x)*.78+(x>0?(d-.5)*2.6:0)),T=$e(-46,-34,p),C=$e(34,46,p);S=L*(1-T)+w*T*(1-C)+R*C;let D=y>-28?S:Math.max(M,s(y)+(d-.5)*2),P=$e(108,205,_);return D=Gr(D,M,P),y>-28&&x<0&&_<108&&(D=120+(d-.5)*.15),D>M+6&&!(y<-28&&_<100)&&!(x<0&&_<104)&&(v=p<-40&&_<108?1:3),x<0&&y>-28&&_<108&&(v=0),y>150&&Math.abs(p)<55&&y<235&&(D=.5,v=0),[D,v]},[{pts:a,w:9,fall:13,type:0}],[]),h=[],f=[],u=[];Rf(h,295,l.height,"fence");let m=(p,y)=>Math.abs(l.height(p+1.5,y)-l.height(p-1.5,y))<2&&Math.abs(l.height(p,y+1.5)-l.height(p,y-1.5))<2;return sa(170,286,5,(p,y)=>l.roadD(p,y)>5&&l.height(p,y)<100&&m(p,y)&&!(Math.abs(p)<110&&y>-30&&y<240),(p,y,g)=>u.push(ms(p,y,.22+He(g,4)*.14,6+He(g,8)*5,"tree",l.height(p,y)-.4))),sa(46,286,91,(p,y)=>l.roadD(p,y)>6&&l.height(p,y)<110&&!(Math.abs(p)<55&&y>0),(p,y,g)=>{let d=.8+He(g,2)*1.8;f.push({x:p,y:l.height(p,y)+d*.2,z:y,r:d})}),ra({id:"mountain",name:"\u0413\u043E\u0440\u0430",desc:"\u0412\u0435\u0440\u0448\u0438\u043D\u0430 120 \u043C: \u043E\u0431\u0440\u044B\u0432, \u0443\u0441\u0442\u0443\u043F\u044B \u0438 \u0441\u043A\u043B\u043E\u043D, \u0447\u0442\u043E\u0431\u044B \u0441\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043C\u0430\u0448\u0438\u043D\u0443",hx:295,hz:295,boxes:h,spheres:f,cyls:u,cones:[[-34,12],[34,12],[-34,2],[34,2]],ramps:[],bumps:[],grid:l,patches:[],labels:[],roads:[],parked:[{car:"nova",color:"#f2c21a",x:-20,z:-16,yaw:.2},{car:"lumen",color:"#8a949c",x:6,z:190,yaw:1.4}],spawn:{x:0,z:-14,yaw:0},height:l.height,surface:l.surface})}function Rx(){let t=[],n=g=>225+46*Math.sin(g*3+.6)+26*Math.sin(g*5+2),s=(g,d)=>26*Hi(g/95+9,d/95+3)+7*Hi(g/34+40,d/34);for(let g=0;g<18;g++){let d=g/18*Math.PI*2,_=n(d),S=Math.sin(d)*_,x=Math.cos(d)*_;t.push([S,s(S,x)*.85+2,x])}let r=oh(t,!0),o=r[0],a=10,c=oh([[r[0][0],r[0][1],r[0][2]],[o[0]*.6,(o[1]+a)/2,o[2]*.6-4],[0,a,78],[0,a,34]],!1),l=[{x0:-34,z0:-34,w:16,l:60,y:a,type:2,fn:(g,d)=>{let _=$e(0,2,g)*$e(0,2,16-g)*$e(0,4,d)*$e(0,4,60-d),S=0;for(let x of[4.2,5.95,10,11.75]){let M=Math.abs(g-x);M<.5&&(S-=.26*(.5+.5*Math.cos(M/.5*Math.PI)))}return _*(S+.1*Hi(g*1.5,d*.7)+.09*Math.sin(d*1.2))}},{x0:18,z0:-30,w:20,l:44,y:a,type:3,fn:(g,d)=>$e(0,2.5,g)*$e(0,2.5,20-g)*$e(0,4,d)*$e(0,4,44-d)*(.75*Math.pow(Hi(g*.9+3,d*.9),2)+.22*Hi(g*2.6,d*2.6))}],f=Af(340,2,(g,d)=>{let _=Math.hypot(g,d),S=1-$e(62,105,_),x=s(g,d)+1*Hi(g/9,d/9+77),M=1;if(x=Gr(x,a,S),_<56&&(M=0),g>-26&&g<26&&d<-44&&d>-140){let w=g<-9?0:g<9?1:2,A=[.27,.46,.68][w],b=-44-d,E=Math.min(11,b*A),R=Math.min(11,(d+140)*.42),L=$e(0,3,26-Math.abs(g));x=Gr(x,a+Math.min(E,R),L),M=0}let v=Math.hypot(g+74,d-20);return v<26&&(x=Gr(x,a-1.4,1-$e(8,26,v)),v<19&&(M=2)),x+=$e(314,340,Math.max(Math.abs(g),Math.abs(d)))*7,[x,M]},[{pts:r,closed:!0,w:10,fall:12,type:0},{pts:c,w:7,fall:12,type:0}],l),u=[],m=[],p=[];Rf(u,334,f.height,"fence");let y=(g,d)=>f.roadD(g,d)>5&&Math.hypot(g,d)>62&&!(Math.abs(g)<32&&d<-36&&d>-148)&&Math.hypot(g+74,d-20)>28;return sa(230,324,25,y,(g,d,_)=>p.push(ms(g,d,.2+He(_,4)*.14,6+He(_,8)*5,"tree",f.height(g,d)-.4))),sa(60,324,61,y,(g,d,_)=>{let S=.7+He(_,2)*1.6;m.push({x:g,y:f.height(g,d)+S*.2,z:d,r:S})}),ra({id:"route",name:"\u0414\u043E\u0440\u043E\u0433\u0430 \u0432 \u0445\u043E\u043B\u043C\u0430\u0445",desc:"\u0413\u0440\u0443\u043D\u0442\u043E\u0432\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E \u0441 \u0442\u0440\u0430\u0444\u0438\u043A\u043E\u043C, \u043A\u043E\u043B\u0435\u0438, \u043A\u0430\u043C\u043D\u0438, \u0433\u0440\u044F\u0437\u044C \u0438 \u043F\u043E\u0434\u044A\u0451\u043C\u044B",hx:334,hz:334,boxes:u,spheres:m,cyls:p,cones:[],ramps:[],bumps:[],grid:f,patches:l,labels:[],parked:[],spawn:{x:0,z:10,yaw:0},height:f.height,surface:f.surface,traffic:{kind:"loop",pts:r,lane:2.5,speed:13,count:9,models:["bison","atlas","nord","shin","nova","lumen"]}})}function Cx(){let i=[],t=[],a=[],c=[],l=["#c9b59a","#a9b4ba","#b98a74","#d8d2c4","#8f9da6","#c7a24f","#9c6f62"];Ef(i,214,214,"barrier");for(let u=-2;u<=2;u++)for(let m=-2;m<=2;m++){let p=u*80,y=m*80,g=(u+2)*5+m+2,d=u===0&&m===0?"plaza":u===1&&m===-1?"park":u===-1&&m===1?"parking":"build";if(a.push({x:p,z:y,type:d}),d==="build")for(let _=0;_<4;_++){let S=_&1?1:-1,x=_&2?1:-1,M=17+He(g,_)*7,v=17+He(g,_+9)*7,w=8+Math.floor(He(g*3,_)**1.6*11)*3.2*(Math.abs(u)+Math.abs(m)<3?1:.6);i.push(ni(p+S*(28-M/2),y+x*(28-v/2),M,w,v,0,"building",l[Math.floor(He(g,_+20)*7)]))}if(d==="park")for(let _=0;_<16;_++){let S=p+(He(_,31)-.5)*46,x=y+(He(_,37)-.5)*46;t.push(ms(S,x,.2,6+He(_,3)*3,"tree",.1))}d==="parking"&&["lumen","kite","orion","bison","mistral"].forEach((_,S)=>c.push({car:_,color:null,x:p-18+S*9,z:y+8,yaw:0}));for(let _ of[-1,1])t.push(ms(p+_*31,y-13*_,.11,7,"lamp")),t.push(ms(p-13*_,y+_*31,.11,7,"lamp"))}let h=(u,m)=>{let p=Math.abs((u+840)%80-40),y=Math.abs((m+80*10.5)%80-80/2),g=Math.min(32-p,32-y);return Math.max(Math.abs(u),Math.abs(m))>208?0:g};return ra({id:"city",name:"\u0413\u043E\u0440\u043E\u0434",desc:"\u041F\u044F\u0442\u044C \u043D\u0430 \u043F\u044F\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u043E\u0432, \u043F\u0435\u0440\u0435\u043A\u0440\u0451\u0441\u0442\u043A\u0438, \u043F\u043B\u043E\u0449\u0430\u0434\u044C \u0438 \u0442\u0440\u0430\u0444\u0438\u043A",hx:214,hz:214,boxes:i,cyls:t,spheres:[],cones:[],ramps:[],bumps:[],blocks:a,block:32,parked:c,labels:[],spawn:{x:37,z:-186,yaw:0},height:(u,m)=>{let p=h(u,m);return p<=0?0:Math.min(.14,p*1.1)},surface(u,m){return h(u,m)<=0?qn.asphalt:Math.abs(u-80)<28&&Math.abs(m+80)<28?qn.grass:qn.concrete},traffic:{kind:"grid",nodes:[-200,-120,-40,40,120,200],lane:3,speed:11.5,count:14,models:["nova","kite","lumen","orion","atlas","shin","volt","swift","bison"]}})}var Sf={},oa={polygon:Tf,mountain:Ax,city:Cx,route:Rx},rr=i=>Sf[i]||(Sf[i]=(oa[i]||Tf)());var An=["shell","engine","hood","trunk","bumperF","bumperR","fenderL","fenderR","doorL","doorR"];var Tn=(i,t,e)=>i+(t-i)*e,or=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1],i[2]-t[2]),ah=i=>{let t=Math.sin(i*127.1+11.7)*43758.5453;return t-Math.floor(t)-.5};function Ix(i,t){let e=[],n=[],s=[],r=[],o=new Map,a=t.H,c=t.hw,l=i.gc+.04,[h,f,u,m]=i.cab,p=t.zAF,y=t.zAR,g=c*i.roofW,d=($,K,_t,Ct,B="")=>(e.push([K,_t,Ct]),n.push($),s.push(B),e.length-1),_=t.shoulder,S=t.halfW,x=$=>Math.min(t.zF-.02,Math.max(t.zR+.02,$)),M=($,K)=>{let _t=$<K?$*1e3+K:K*1e3+$;o.set(_t,[$,K])},v=($,K,_t)=>{r.push([$,K,_t]),M($,K),M(K,_t),M($,_t)},w=$=>{for(let K=0;K<$.length-1;K++)for(let _t=0;_t<$[K].length-1;_t++){let Ct=$[K][_t],B=$[K][_t+1],Gt=$[K+1][_t+1],at=$[K+1][_t];K+_t&1?(v(Ct,B,Gt),v(Ct,Gt,at)):(v(Ct,B,at),v(B,Gt,at))}},A=[0,1,2,3].map($=>Tn(h-.02,m,$/3)),b=A.map($=>[-.86,0,.86].map(K=>d(0,K*c,l,$,"cab"))),E=[-1,1].map($=>A.map(K=>d(0,$*c*.95,i.gc+.16,K,"cab"))),R=[-1,1].map($=>A.map(K=>d(0,$*c*.92,_(K)-.03,K,"cab"))),L=d(0,0,_(h),h-.03,"cab"),T=d(0,0,_(m)-.02,m,"cab");w(b);for(let $ of[0,1])w([E[$],R[$]]);let C;if(i.open)C=[[-g,0,g].map($=>d(0,$,a-.05,f,"roof"))];else{C=[f,(f+u)/2,u].map($=>[-g,0,g].map(K=>d(0,K,a-.03+(K?0:.02),$,"roof"))),w(C),w([[R[0][0],L,R[1][0]],C[0]]),w([[R[0][3],T,R[1][3]],C[2]]);for(let $ of[0,1])w([[R[$][0],R[$][1],R[$][3]],C.map(K=>K[$*2])])}let D=[Tn(h,p,.55),Tn(p,t.zF-.2,.35),t.zF-.2],P=D.map($=>[-1,1].map(K=>d(0,K*c*.45,l+.13,$,"front"))),z=D.map($=>[-1,1].map(K=>d(0,K*Math.min(c*.8,S($)*.82),_($)-.11,$,"front"))),O=[d(0,0,l+.13,D[2],"front"),d(0,0,_(D[2])-.11,D[2],"front")];w([[P[2][0],O[0],P[2][1]],[z[2][0],O[1],z[2][1]]]);for(let $=0;$<2;$++)for(let K of[0,1])M(P[$][K],P[$+1][K]),M(z[$][K],z[$+1][K]);for(let $ of[0,1])M(b[0][$*2],P[0][$]),M(R[$][0],z[0][$]);let V=Math.max(2,Math.ceil((m-t.zR-.2)/.5)),J=Array.from({length:V},($,K)=>Tn(m,t.zR+.2,(K+1)/V)),tt=[0,1].map($=>J.map(K=>{let _t=($?1:-1)*S(x(K))*.97;return[d(0,_t,Math.max(i.gc+.2,.42*_(K)),K,"rear"),d(0,_t*.98,_(K)-.02,K,"rear")]})),vt=J.map($=>[-.5,0,.5].map(K=>d(0,K*c,l+.13,$,"rear")));w(vt);for(let $ of[0,1])w([[E[$][3],R[$][3]],...tt[$]]);w([vt[V-1],[tt[0][V-1][1],vt[V-1][1],tt[1][V-1][1]]]);let ft=[[1,p],[-1,p],[1,y],[-1,y]].map(([$,K])=>d(0,$*(c-.045),i.wr,K,"hub")),Z=i.engine==="front"?p+.12:i.engine==="mid"?y+.18:0,Q=[],mt=i.engine==="ev"?[l+.02,l+.13]:[l+.1,l+.52],gt=i.engine==="ev"?.62:.27,St=i.engine==="ev"?.8:.3;for(let $ of[-gt,gt])for(let K of mt)for(let _t of[-St,St])Q.push(d(1,$,K,Z+_t,"eng"));let bt=($,K,_t,Ct)=>{v(Q[$],Q[K],Q[_t]),v(Q[$],Q[_t],Q[Ct])};bt(1,3,7,5),bt(0,2,6,4),bt(0,1,3,2),bt(4,5,7,6),bt(2,3,7,6);{let $=[0,1,2,3].map(K=>{let _t=Tn(h+.02,t.zF-.16,K/3);return[-.76,-.26,.26,.76].map(Ct=>d(2,Ct*S(x(_t)),_(_t)+(Math.abs(Ct)<.5?.035:.01)+ah(e.length)*.02,_t))});w($);for(let K of[.22,.72])for(let _t of[-.42,.42]){let Ct=Tn(h,t.zF-.16,K);d(2,_t*c,_(Ct)-.075,Ct)}}{let $=i.feats.includes("bed"),K=t.zR+.08,_t=[-.76,0,.76],Ct=[0,1].map(B=>_t.map(Gt=>d(3,Gt*t.wr,Tn(_(K)-.03,.52*_(K),B),t.rearZ(Gt*t.wr)+.03)));if($){w(Ct);for(let B of[-.4,.4])d(3,B,.78*_(K),K+.09)}else{let B=m-K>.55?2:1,Gt=Array.from({length:B},(at,xt)=>{let lt=Tn(m-.03,K,xt/B);return _t.map(wt=>d(3,wt*S(x(lt)),_(lt)+(wt?.01:.035)+ah(e.length)*.015,lt))});w([...Gt,...Ct]);for(let at of[-.4,.4])d(3,at*c,_(K)-.14,K+.14)}}for(let[$,K]of[[4,1],[5,-1]]){let _t=[-1,-.98,-.6,-.2,.2,.6,.98,1],Ct=K>0?t.wf+t.rF*.55:t.wr+t.rR*.55,B=[0,1].map(Gt=>_t.map((at,xt)=>{let lt=xt===0||xt===7,wt=lt?at:at*Ct/.98,Tt=K>0?t.zcF:t.zcR,F=lt?K>0?Math.min(Tt-.02,p+i.wr+.12):Math.max(Tt+.02,y-i.wr-.12):Math.abs(wt)>(K>0?t.wf:t.wr)?Tt+K*(K>0?t.rF:t.rR)*.72:K>0?t.frontZ(wt):t.rearZ(wt),I=_(x(F));return d($,lt?at*S(x(F)):wt,Tn(i.gc+.07,(K>0?.86:.48)*I,Gt),F-K*.01)}));w(B);for(let Gt of[-.55,0,.55])d($,Gt*c,Tn(i.gc+.1,_(K>0?t.zF:t.zR),.4),K>0?t.zF-.16:t.zR+.15)}for(let[$,K,_t]of[[1,6,8],[-1,7,9]]){let Ct=[h+.03,p,p+i.wr+.08],B=(W,ct)=>$*(S(x(W))-(ct>.8*_(W)?.05:0)),Gt=Ct.map(W=>d(K,B(W,_(W)),_(W)-.03,W)),at=Ct.map((W,ct)=>d(K,B(W,0),ct===1?Math.min(_(W)-.1,2*i.wr+.1):.5*_(W),W));w([Gt,at]);let xt=d(K,$*c*.8,_(p)-.05,p);M(xt,Gt[1]);let lt=i.wr+.07,wt=i.doors===4?Math.max(y+lt*.75,m+.05):Math.max(y+lt+.04,(h+m)/2-.5),Tt=h-.05-wt,F=Math.max(3,Math.ceil(Tt/.55)+1),I=Array.from({length:F},(W,ct)=>Tn(h-.05,wt,ct/(F-1)));w([.12,.55,.95].map(W=>I.map(ct=>{let dt=Tn(i.gc+.05,_(ct),W);return d(_t,B(ct,dt)+ah(e.length)*.012,dt,ct)})));for(let W=.5;W<F-1;W++){let ct=Tn(I[0],I[F-1],W/(F-1));d(_t,$*c*.86,.55*_(ct),ct)}}return{P:e,G:n,tag:s,tris:r,edges:[...o.values()],hub:ft,eng:Q,cab:{floor:b,sill:E,belt:R,cowl:L,bulk:T,roof:C}}}function Px(i,t){let e=t.hw,[n,,s,r]=i.cab,o=t.shoulder,a=i.wr+.07,c=i.doors===4?Math.max(t.zAR+a*.75,r+.05):Math.max(t.zAR+a+.04,(n+r)/2-.5),l=[],h=(f,u,m,p)=>l.push({g:f,p:u,F:m,kind:p});for(let f of[-1,1])h(2,[f*e*.7,o(n),n],5200,"\u043F\u0435\u0442\u043B\u044F"),h(3,[f*e*.6,i.feats.includes("bed")?.55*o(t.zR):o(r),i.feats.includes("bed")?t.zR+.1:r],4600,"\u043F\u0435\u0442\u043B\u044F"),h(4,[f*e*.7,.45,t.zF-.35],3e3,"\u0431\u043E\u043B\u0442"),h(5,[f*e*.7,.45,t.zR+.32],3e3,"\u0431\u043E\u043B\u0442");h(2,[0,o(t.zF-.2),t.zF-.22],3600,"\u0437\u0430\u043C\u043E\u043A"),h(3,[0,o(t.zR+.1)*(i.feats.includes("bed")?.95:.75),t.zR+.12],3200,"\u0437\u0430\u043C\u043E\u043A"),h(4,[0,.4,t.zF-.18],3e3,"\u0431\u043E\u043B\u0442"),h(5,[0,.4,t.zR+.18],3e3,"\u0431\u043E\u043B\u0442");for(let[f,u,m]of[[1,6,8],[-1,7,9]])h(u,[f*e*.92,o(n)-.1,n+.05],3e3,"\u0431\u043E\u043B\u0442"),h(u,[f*e*.88,o(t.zAF)-.06,t.zAF],2600,"\u0431\u043E\u043B\u0442"),h(u,[f*e*.85,o(t.zF-.4)-.1,t.zAF+i.wr+.05],2600,"\u0431\u043E\u043B\u0442"),h(m,[f*e*.95,.75*o(n),n-.05],8500,"\u043F\u0435\u0442\u043B\u044F"),h(m,[f*e*.95,i.gc+.22,n-.05],8500,"\u043F\u0435\u0442\u043B\u044F"),h(m,[f*e*.95,.7*o(c),c],6200,"\u0437\u0430\u043C\u043E\u043A");return l}var ch={};function Lx(i,t){if(ch[i.id])return ch[i.id];let e=Ix(i,t),{P:n,G:s,tag:r}=e,o=n.length,a=i.mass,c=new Float64Array(o),l={1:i.engine==="ev"?.24:.15,2:.014,3:.014,4:.012,5:.011,6:.006,7:.006,8:.022,9:.022},h=Array(10).fill(0);s.forEach(T=>h[T]++);let f=0;for(let T in l)f+=l[T];let u=.022;f+=u*4;for(let T=0;T<o;T++)c[T]=r[T]==="hub"?u*a:s[T]?l[s[T]]*a/h[s[T]]:(1-f)*a/(h[0]-4)*(r[T]==="roof"?.6:1);for(let T=0;T<12;T++){let C=0,D=0,P=0;for(let z=0;z<o;z++)C+=c[z],D+=c[z]*n[z][1],P+=c[z]*n[z][2];D/=C,P/=C;for(let z=0;z<o;z++)!s[z]&&r[z]!=="hub"&&(c[z]*=Math.min(1.7,Math.max(.5,1+(i.cg-D)*(n[z][1]-D)*7+(i.cgz-P)*(n[z][2]-P)*1.1))*a/C)}let m=[],p=(T,C,D)=>m.push({i:T,j:C,L:or(n[T],n[C]),type:0,mt:-1,...D}),y=a/1350;for(let T=0;T<o;T++)for(let C=T+1;C<o;C++){if(s[T]!==s[C])continue;let D=or(n[T],n[C]),P=s[T];if(P===0){let z=r[T],O=r[C],V=(z==="cab"||z==="roof")&&(O==="cab"||O==="roof"),J=z==="front"||O==="front",tt=z==="hub"||O==="hub";if(z==="hub"&&O==="hub")continue;let vt=V?Math.max(1.15,t.W*.78):tt?.95:.98;if(D>vt)continue;let ft=z==="roof"||O==="roof";V?p(T,C,{EA:ft?13e5:46e5,y:ft?.01:.016,br:ft?.3:.45}):tt?p(T,C,{EA:24e5,y:.016,br:.22,hub:1}):p(T,C,{EA:J?14e5*(1+.5*Math.min(1,Math.max(0,(t.zF-.3-(n[T][2]+n[C][2])/2)/.9))):115e4,y:.011,br:.42})}else if(P===1)p(T,C,{EA:7e6,y:1,br:9});else if(D<(P<4?.95:P<6?.78:.9)){let z=P>=8,O=P===4||P===5;p(T,C,{EA:z?26e4:O?9e4:11e4,y:z?.01:O?.02:.007,br:O?.42:.55})}}{let T=new Set(m.map(C=>C.i*1e3+C.j));for(let C=0;C<o;C++){let D=s[C];if(D<2)continue;let P=[];for(let z=0;z<o;z++)z!==C&&s[z]===D&&P.push([or(n[C],n[z]),z]);P.sort((z,O)=>z[0]-O[0]);for(let[,z]of P.slice(0,D===4||D===5?9:6)){let O=Math.min(C,z),V=Math.max(C,z),J=O*1e3+V;if(T.has(J))continue;T.add(J);let tt=D===4||D===5;p(O,V,{EA:D>=8?26e4:tt?9e4:11e4,y:D>=8?.01:tt?.02:.007,br:tt?.42:.55})}}}let g=(T,C,D,P=9)=>{let z=[];for(let O=0;O<o;O++)if(C(O)){let V=or(n[O],T);V<P&&z.push([V,O])}return z.sort((O,V)=>O[0]-V[0]).slice(0,D).map(O=>O[1])},d=Px(i,t);d.forEach((T,C)=>{for(let D of g(T.p,P=>s[P]===T.g,3))for(let P of g(n[D],z=>s[z]===0&&r[z]!=="hub",4))p(D,P,{EA:22e4,y:0,F:T.F*.32*Math.sqrt(y),el:.045,mt:C,type:1})});for(let T of e.eng)for(let C of g(n[T],D=>s[D]===0&&r[D]!=="hub"&&n[D][1]<n[T][1]+.4,5))p(T,C,{EA:13e5,y:.012,br:.35,em:1});let _=new Set;for(let T=0;T<o;T++)if(s[T]!==0)for(let C of g(n[T],D=>s[D]!==s[T]&&s[D]<2&&r[D]!=="hub",s[T]===1?7:5,.85)){let D=Math.min(T,C)*1e3+Math.max(T,C);_.has(D)||(_.add(D),p(T,C,{EA:s[T]===1||s[C]===1?5e5:16e4,y:0,type:2}))}let S=m.length,x=1/1920,M=T=>Float64Array.from(m,T),v={B:e,n:o,nb:S,m:c,im:c.map(T=>1/T),rest:Float64Array.from(n.flat()),G:Uint8Array.from(s),tag:r,mt:d,bm:m,a:Uint16Array.from(m,T=>T.i),b:Uint16Array.from(m,T=>T.j),type:Uint8Array.from(m,T=>T.type),mtI:Int16Array.from(m,T=>T.mt),L0:M(T=>T.L),sc:y},w=new Float64Array(o);for(let T of m){let C=T.EA*(T.type||s[T.i]?1:y)/T.L;w[T.i]+=C,w[T.j]+=C}let A=.42/(x*x),b=Float64Array.from(w,(T,C)=>Math.min(1,A*c[C]/T));v.k=M(T=>T.EA*(T.type||s[T.i]?1:y)/T.L*Math.min(b[T.i],b[T.j]));let E=new Float64Array(o);v.c=M((T,C)=>{let D=1/(1/c[T.i]+1/c[T.j]),P=(T.type===2?.05:s[T.i]?.09:.055)*2*Math.sqrt(v.k[C]*D);return E[T.i]+=P,E[T.j]+=P,P});let R=Float64Array.from(E,(T,C)=>Math.min(1,.45*c[C]/x/T));m.forEach((T,C)=>{v.c[C]*=Math.min(R[T.i],R[T.j])}),v.Fy=M((T,C)=>T.type===1?T.F:T.type===2?1e12:T.EA*(s[T.i]?1:y)*T.y),v.br=M(T=>T.type===1?T.el:T.type===2?9:T.br*T.L);let L=[];for(let T=0;T<o;T++)L.push([T,T,1]);for(let[T,C]of e.edges){let D=or(n[T],n[C]);D>.42?L.push([T,C,.67],[T,C,.33]):D>.16&&L.push([T,C,.5])}return v.sa=Uint16Array.from(L,T=>T[0]),v.sb=Uint16Array.from(L,T=>T[1]),v.sw=Float64Array.from(L,T=>T[2]),v.ns=L.length,v.tris=e.tris.map(([T,C,D])=>{let P=n[T],z=n[C].map((tt,vt)=>tt-P[vt]),O=n[D].map((tt,vt)=>tt-P[vt]),V=[z[1]*O[2]-z[2]*O[1],z[2]*O[0]-z[0]*O[2],z[0]*O[1]-z[1]*O[0]],J=[(P[0]+n[C][0]+n[D][0])/3,(P[1]+n[C][1]+n[D][1])/3-.45,(P[2]+n[C][2]+n[D][2])/3*.45];return s[T]===1&&(J[2]=(P[2]+n[C][2]+n[D][2])/3-n[e.eng[0]][2]-(n[e.eng[1]][2]-n[e.eng[0]][2])/2),V[0]*J[0]+V[1]*J[1]+V[2]*J[2]<0?[T,D,C]:[T,C,D]}),v.core=[...e.cab.floor.flat(),...e.cab.belt.flat(),...e.cab.sill.flat()],v.groups=An.map((T,C)=>{let D=[];return s.forEach((P,z)=>P===C&&r[z]!=="hub"&&D.push(z)),D}),v.wset=e.hub.map(T=>{let C=g(n[T],P=>s[P]===0&&r[P]!=="hub",14,1.25),D=Array.from({length:4},()=>new Float64Array(8));for(let P of C){let z=[1,...n[P]];for(let O=0;O<4;O++)for(let V=0;V<4;V++)D[O][V]+=z[O]*z[V]}for(let P=0;P<4;P++)D[P][P]+=1e-6,D[P][4+P]=1;for(let P=0;P<4;P++){let z=P;for(let V=P;V<4;V++)Math.abs(D[V][P])>Math.abs(D[z][P])&&(z=V);[D[P],D[z]]=[D[z],D[P]];let O=D[P][P];for(let V=0;V<8;V++)D[P][V]/=O;for(let V=0;V<4;V++)if(V!==P){let J=D[V][P];for(let tt=0;tt<8;tt++)D[V][tt]-=J*D[P][tt]}}return{idx:C,inv:D.map(P=>[...P.slice(4)])}}),v.glass=(()=>{let T=e.cab,C=T.roof,D={glassF:[T.belt[0][0],T.belt[1][0],T.cowl,C[0][0],C[0][1],C[0][2]]};i.open?(D.glassB=[],D.glassL=[],D.glassR=[]):(D.glassB=[T.belt[0][3],T.belt[1][3],T.bulk,C[2][0],C[2][1],C[2][2]],D.glassL=[T.belt[1][0],T.belt[1][3],T.belt[1][1],C[0][2],C[1][2],C[2][2]],D.glassR=[T.belt[0][0],T.belt[0][3],T.belt[0][1],C[0][0],C[1][0],C[2][0]]);let P={};for(let z in D){P[z]=[];for(let O=0;O<D[z].length;O++)for(let V=O+1;V<D[z].length;V++)P[z].push([D[z][O],D[z][V],or(n[D[z][O]],n[D[z][V]])])}return P})(),ch[i.id]=v}function ar(i,t,e,n,s,r=3,o={}){let a=0,c=0,l=0,h=0,f=0,u=0,m=0;for(let g of i){let d=t[g],_=g*3;a+=d,c+=d*n[_],l+=d*n[_+1],h+=d*n[_+2],f+=d*e[_],u+=d*e[_+1],m+=d*e[_+2]}c/=a,l/=a,h/=a,f/=a,u/=a,m/=a;let p=[0,0,0,0,0,0,0,0,0];for(let g of i){let d=t[g],_=g*3,S=d*(n[_]-c),x=d*(n[_+1]-l),M=d*(n[_+2]-h),v=e[_]-f,w=e[_+1]-u,A=e[_+2]-m;p[0]+=S*v,p[1]+=S*w,p[2]+=S*A,p[3]+=x*v,p[4]+=x*w,p[5]+=x*A,p[6]+=M*v,p[7]+=M*w,p[8]+=M*A}let y;for(let g=0;g<=r;g++){let[d,_,S,x]=s;if(y=[1-2*(_*_+S*S),2*(d*_-S*x),2*(d*S+_*x),2*(d*_+S*x),1-2*(d*d+S*S),2*(_*S-d*x),2*(d*S-_*x),2*(_*S+d*x),1-2*(d*d+_*_)],g===r)break;let M=0,v=0,w=0,A=1e-9;for(let J=0;J<3;J++){let tt=y[J],vt=y[3+J],ft=y[6+J],Z=p[J],Q=p[3+J],mt=p[6+J];M+=vt*mt-ft*Q,v+=ft*Z-tt*mt,w+=tt*Q-vt*Z,A+=tt*Z+vt*Q+ft*mt}A=Math.abs(A),M/=A,v/=A,w/=A;let b=Math.hypot(M,v,w);if(b<1e-9)continue;let E=Math.sin(b/2)/b,R=Math.cos(b/2),L=M*E,T=v*E,C=w*E,D=R*d+L*x+T*S-C*_,P=R*_-L*S+T*x+C*d,z=R*S+L*_-T*d+C*x,O=R*x-L*d-T*_-C*S,V=1/Math.hypot(D,P,z,O);s[0]=D*V,s[1]=P*V,s[2]=z*V,s[3]=O*V}return o.c=[c,l,h],o.r=[f,u,m],o.R=y,o.M=a,o}var Cf=.25,lh=.72,If=.6,Dx=.65,Ux=.15,aa=class{constructor(t,e){let n=this.T=Lx(t,e);this.n=n.n,this.x=new Float64Array(n.n*3),this.v=new Float64Array(n.n*3),this.f=new Float64Array(n.n*3),this.ext=new Float64Array(n.n*3),this.L=new Float64Array(n.nb),this.acc=new Float64Array(n.nb),this.dead=new Uint8Array(n.nb),this.list=new Uint16Array(n.nb),this.frozen=new Uint8Array(10),this.mBroken=new Uint8Array(n.mt.length),this.mLeft=new Uint16Array(n.mt.length),this.heal()}heal(){let t=this.T;this.L.set(t.L0),this.acc.fill(0),this.dead.fill(0),this.frozen.fill(0),this.mBroken.fill(0),this.mLeft.fill(0);for(let e of t.mtI)e>=0&&this.mLeft[e]++;this.broken=0,this.plastic=0,this.relist(),this.log=[]}relist(){let t=0,e=this.T,n=this.deg||(this.deg=new Uint8Array(e.n));n.fill(0);for(let s=0;s<e.nb;s++)!this.dead[s]&&!(e.type[s]===0&&this.frozen[e.G[e.a[s]]])&&(this.list[t++]=s,e.type[s]===0&&(n[e.a[s]]=Math.min(200,n[e.a[s]]+1),n[e.b[s]]=Math.min(200,n[e.b[s]]+1)));this.nl=t,this.dirty=!1}kill(t){if(this.dead[t])return;this.dead[t]=1,this.dirty=!0;let e=this.T.mtI[t];e>=0?--this.mLeft[e]<=0&&!this.mBroken[e]&&(this.mBroken[e]=1,this.log.push(e)):this.T.type[t]===0&&this.broken++}place(t,e,n,s,r){let o=this.T.rest;for(let a=0;a<this.n;a++){let c=a*3,l=o[c]-n[0],h=o[c+1]-n[1],f=o[c+2]-n[2],u=e[0]*l+e[1]*h+e[2]*f,m=e[3]*l+e[4]*h+e[5]*f,p=e[6]*l+e[7]*h+e[8]*f;this.x[c]=t[0]+u,this.x[c+1]=t[1]+m,this.x[c+2]=t[2]+p,this.v[c]=s[0]+r[1]*p-r[2]*m,this.v[c+1]=s[1]+r[2]*u-r[0]*p,this.v[c+2]=s[2]+r[0]*m-r[1]*u}}beams(t){let{x:e,v:n,f:s,L:r,acc:o,list:a,nl:c}=this,l=this.T,{a:h,b:f,k:u,c:m,Fy:p,br:y,L0:g,type:d,im:_,n:S}=l,x=this.ext;s.set(x);for(let v=0;v<c;v++){let w=a[v],A=h[w]*3,b=f[w]*3,E=e[b]-e[A],R=e[b+1]-e[A+1],L=e[b+2]-e[A+2],T=Math.sqrt(E*E+R*R+L*L)+1e-9,C=d[w],D;if(C===2){let J=g[w]*.72;if(T>=J)continue;D=u[w]*(T-J),(n[b]-n[A])*E+(n[b+1]-n[A+1])*R+(n[b+2]-n[A+2])*L>0&&(D*=Cf)}else{let J=T-r[w];D=u[w]*J;let tt=p[w];if(C===0&&(D>tt*lh||D<-tt*lh)){let vt=o[w]/y[w],ft=Math.abs((n[b]-n[A])*E+(n[b+1]-n[A+1])*R+(n[b+2]-n[A+2])*L)/(T*T);tt*=lh*(vt<.5?1+If*vt*2:(1+If)*(1-Dx*(vt<1?vt*2-1:1)))*(1+Ux*Math.min(1,ft/40))}if(D>tt){let vt=J-tt/u[w];if(r[w]+=vt,o[w]+=vt,D=tt,this.plastic++,o[w]>y[w]){this.kill(w);continue}}else if(D<-tt){let vt=g[w]*.22;if(r[w]>vt){let ft=Math.min(-J-tt/u[w],r[w]-vt);if(r[w]-=ft,o[w]+=ft*.35,D=-tt,this.plastic++,C===1&&o[w]>y[w]*2.2){this.kill(w);continue}}else C===0&&(n[b]-n[A])*E+(n[b+1]-n[A+1])*R+(n[b+2]-n[A+2])*L>0&&(D=Math.min(-tt,D*Cf))}}let P=1/T;D+=m[w]*((n[b]-n[A])*E+(n[b+1]-n[A+1])*R+(n[b+2]-n[A+2])*L)*P,D*=P;let z=D*E,O=D*R,V=D*L;s[A]+=z,s[A+1]+=O,s[A+2]+=V,s[b]-=z,s[b+1]-=O,s[b+2]-=V}let M=9.81*t;for(let v=0,w=0;v<S;v++,w+=3){let A=_[v]*t;n[w]+=s[w]*A,n[w+1]+=s[w+1]*A-M,n[w+2]+=s[w+2]*A}}move(t){let{x:e,v:n}=this,s=this.n*3,r=this.anyFrozen,o=this.T.G;if(r)for(let a=0;a<this.n;a++)this.frozen[o[a]]&&(n[a*3]=n[a*3+1]=n[a*3+2]=0);for(let a=0;a<s;a++)e[a]+=n[a]*t}};function ii(i){let[t,e,n]=i.size,s=i.wb/2+i.fo,r=s-t,o=e/2,a=i.corner,c=i.corner*.75,l=i.bulge,h=i.bulge*.5,[f,u,m,p]=i.cab,y=(s+r)/2,g=(C,D,P)=>C+(D-C)*P,d=C=>Math.min(1,Math.max(0,C)),_=C=>o*(1-.07*Math.pow(Math.abs(C-y)/(t/2),3)),S=s-l-a,x=r+h+c,M=C=>{let D=_(C);if(C>S){let P=Math.min(a,C-S);D=_(S)-a+Math.sqrt(Math.max(0,a*a-P*P))}else if(C<x){let P=Math.min(c,x-C);D=_(x)-c+Math.sqrt(Math.max(0,c*c-P*P))}return D},v=_(S)-a,w=_(x)-c,A=C=>s-l*Math.min(1,(C/v)**2),b=C=>r+h*Math.min(1,(C/w)**2),E=C=>C*C*(3-2*C),R=C=>{let[D,P,z,O]=i.sh;if(C>=f){let V=d((s-C)/(s-f));return g(D,P,Math.pow(V,.62))}return C>=p?g(P,z,E(d((f-C)/(f-p)))):g(z,O,d((p-C)/(p-r)))},L=C=>{if(C>f||C<p)return 0;let D=R(C);return C>u?g(D,n,(f-C)/(f-u)):C<m?g(n,D,(m-C)/(m-p)):n};return{L:t,W:e,H:n,hw:o,zF:s,zR:r,zcF:S,zcR:x,wf:v,wr:w,rF:a,rR:c,halfW:M,frontZ:A,rearZ:b,shoulder:R,roof:L,top:C=>i.open?R(C):Math.max(R(C),L(C)),zAF:i.wb/2,zAR:-i.wb/2}}var Ve=(i,t,e)=>i<t?t:i>e?e:i,Pf=[0,0,0],Nx=.56,hh=170,Fx=62;function Wr(i){let t=i.size[1]/2-.34,e=i.wb/2-i.wr-.34;return[[t,e],[-t,e],[t,-e],[-t,-e]]}var ca=class{constructor(t){this.v=t,this.at=Wr(t.spec),this.reset()}reset(){this.on=!1,this.f=[0,0,0,0],this.push=0,this.hold=0,this.land=0,this.alt=0}toggle(){let t=this.v;return this.on=!this.on,this.land=0,this.on&&(t.sleep=!1,t.reverse=!1,this.hold=t.pos[1]+(this.alt<1?1.6:0)),this.on}get level(){return(this.f[0]+this.f[1]+this.f[2]+this.f[3])/(this.v.m*9.81)}ground(t,e,n,s){let r=t.height(e,s);for(let o of this.v.near?.boxes||[]){let a=o.y+o.hy;if(a<=r||n<a-.35)continue;let c=e-o.x,l=s-o.z;Math.abs(c*o.c-l*o.s)<o.hx&&Math.abs(c*o.s+l*o.c)<o.hz&&(r=a)}return r}step(t,e){let n=this.v,s=n.spec,r=n.m,o=9.81,a=n.R,c=n.v,l=n.w,h=n.input,f=n.soft.T.wset,u=n.pos;if(this.alt=Math.max(0,u[1]-n.com[1]-this.ground(e,u[0],u[1],u[2])),n.air>2){let x=n.soft.ext,M=n.soft.T,[v,w,A]=s.size,b=n.speed,E=[0,1,2].map(D=>c[0]*a[D]+c[1]*a[3+D]+c[2]*a[6+D]),R=.6*b,L=-R*1*v*A*.7*E[0],T=-R*1.1*v*w*.75*E[1],C=[0,1,2].map(D=>(a[D*3]*L+a[D*3+1]*T)/r);for(let D=0;D<M.n;D++)if(M.G[D]<2){let P=D*3;x[P]+=C[0]*M.m[D],x[P+1]+=C[1]*M.m[D],x[P+2]+=C[2]*M.m[D]}}let m=[0,0,0,0],p=r*o*Nx,y=0,g=0;if(this.on){let x=n.yaw,M=Math.sin(x),v=Math.cos(x),w=c[0]*M+c[2]*v,A=c[0]*v-c[2]*M,b=h.hand?1:0,E=h.down?1:0,R;b||E?(R=b*9-E*Ve(this.alt*1.1+.7,.8,8),this.hold=u[1]+c[1]*.8):R=Ve((this.hold-u[1])*1.4,-4,4);let L=Ve((R-c[1])*2.6,-6,8);u[1]>hh&&(L=Math.min(L,(hh-u[1])*.8-c[1]),this.hold=Math.min(this.hold,hh));let T=h.throttle?Ve((Fx-w)*.5,0,9):h.brake?Ve((-9-w)*.9,-9,4):Ve(-w*.35,-2.2,2.2),C=h.steer*(1.2-.85*Ve(w/40,0,1)),D=Ve(w*C-A*.9,-6.5,6.5),P=0,z=0,O=u[0]+c[0]*1.6;Math.abs(O)>e.hx-12&&(P=-Math.sign(O)*Ve((Math.abs(O)-e.hx+12)*.9,0,14));let V=u[2]+c[2]*1.6;Math.abs(V)>e.hz-12&&(z=-Math.sign(V)*Ve((Math.abs(V)-e.hz+12)*.9,0,14));let J=T*.32,tt=M*J+v*D+P*.15,vt=Math.max(4,o+L),ft=v*J-M*D+z*.15,Z=1/Math.hypot(tt,vt,ft),Q=[tt*Z,vt*Z,ft*Z],mt=[a[1],a[4],a[7]];if(P||z){let at=n.soft.ext,xt=n.soft.T;for(let lt=0;lt<xt.n;lt++)xt.G[lt]<2&&(at[lt*3]+=P*.85*xt.m[lt],at[lt*3+2]+=z*.85*xt.m[lt])}let gt=[mt[1]*Q[2]-mt[2]*Q[1],mt[2]*Q[0]-mt[0]*Q[2],mt[0]*Q[1]-mt[1]*Q[0]],St=[gt[0]*26-l[0]*8,(C-l[1])*5,gt[2]*26-l[2]*8],bt=at=>St[0]*a[at]+St[1]*a[3+at]+St[2]*a[6+at],$=Ve(bt(0),-9,9)/n.iI[0],K=Ve(bt(1),-5,5)/n.iI[1],_t=Ve(bt(2),-11,11)/n.iI[2],Ct=mt[1]>.15?Ve(r*(tt*mt[0]+vt*mt[1]+ft*mt[2]),0,p*4):0,B=0,Gt=0;for(let[at,xt]of this.at)B+=at*at,Gt+=(xt-n.com[2])**2;this.at.forEach(([at,xt],lt)=>{m[lt]=Ct/4-$*(xt-n.com[2])/Gt+_t*at/B}),g=K/Gt,y=Ve(r*(T-J),-r*5.5,r*7),this.land=n.air<2&&!b&&Math.abs(c[1])<.5&&E?this.land+t:0,this.land>.4&&(this.on=!1,this.land=0,n.events.push({type:"landed"}))}let d=1-Math.exp(-t/.09),_=n.engine;this.push+=(y*_-this.push)*d*.7,Math.abs(this.push)<1&&(this.push=0);let S=1+.14*Ve(1-this.alt/1.5,0,1);for(let x=0;x<4;x++){let M=n.wheels[x],v=(M.attached?Ve((M.health-.15)/.6,0,1):0)*_,w=this.f[x]+=(Ve(m[x],0,p)*v-this.f[x])*d;if(w<1){this.on||(this.f[x]=0);continue}let[A,b]=this.at[x],E=n.toWorld(A,n.com[1]*.6,b,Pf),R=w*S,L=Ve(g*(b-n.com[2]),-.3*w,.3*w);n.spread(f[x],E[0],E[1],E[2],a[1]*R+a[0]*L,a[4]*R+a[3]*L,a[7]*R+a[6]*L)}if(this.push)for(let x of this.push>0?[2,3]:[0,1]){let M=n.toWorld(this.at[x][0],n.com[1],this.at[x][1],Pf),v=this.push/2*(n.wheels[x].attached?1:0);n.spread(f[x],M[0],M[1],M[2],a[2]*v,a[5]*v,a[8]*v)}}};var cr={a:.15,b:.48,c:.2,d:.5,e:.5,f:.15},Vi=9.81,le=(i,t,e)=>i<t?t:i>e?e:i,fh=1.6,dh=1.4,Ox=fh*dh,zx=[0,0,0],kx=[0,1,0],uh=[0,0,0],Lf={hood:"\u043A\u0430\u043F\u043E\u0442",trunk:"\u0431\u0430\u0433\u0430\u0436\u043D\u0438\u043A",bumperF:"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0431\u0430\u043C\u043F\u0435\u0440",bumperR:"\u0437\u0430\u0434\u043D\u0438\u0439 \u0431\u0430\u043C\u043F\u0435\u0440",fenderL:"\u043B\u0435\u0432\u043E\u0435 \u043A\u0440\u044B\u043B\u043E",fenderR:"\u043F\u0440\u0430\u0432\u043E\u0435 \u043A\u0440\u044B\u043B\u043E",doorL:"\u043B\u0435\u0432\u0430\u044F \u0434\u0432\u0435\u0440\u044C",doorR:"\u043F\u0440\u0430\u0432\u0430\u044F \u0434\u0432\u0435\u0440\u044C"};var Gi=class{constructor(t){this.spec=t,this.shape=ii(t),this.soft=new aa(t,this.shape);let e=this.m=t.mass,[n,s,r]=t.size;this.com=[0,t.cg,t.cgz],this.iI=[12/(e*(r*r+n*n))/.92,12/(e*(s*s+n*n))/.92,12/(e*(s*s+r*r))/.92],this.pos=[0,0,0],this.q=[0,0,0,1],this.v=[0,0,0],this.w=[0,0,0],this.R=new Float64Array(9),this.I=new Float64Array(9),this.input={steer:0,throttle:0,brake:0,hand:0,down:0},this.assist=!0;let o=s/2-t.ww/2-.035,a=t.wb/2,c=a-t.cgz,l=a+t.cgz,h=e*Vi*l/t.wb/2,f=e*Vi*c/t.wb/2;this.wheels=[[o,a],[-o,a],[o,-a],[-o,-a]].map(([g,d],_)=>{let S=_<2?h:f,x=S/Vi*(2*Math.PI*t.freq)**2;return{i:_,x:g,z:d,N0:S,k:x,c:2*t.zeta*Math.sqrt(x*S/Vi),I:.9*(t.wr/.32)**3*(t.ww/.24)+.25,omega:0,spin:0,comp:0,steer:0,toe:0,camber:0,shift:[0,0,0],attached:!0,contact:!1,slip:0,slipSide:0,load:0,health:1,surf:null,cp:[0,0,0]}}),this.droop=t.travel*.5,this.bump=t.travel*.5,this.power=t.hp*735.5;let u=t.rpm*Math.PI/30;this.Tp=this.power/u,this.red=t.rpm*1.1;let m=Math.min(95,Math.cbrt(this.power/(.6*t.cda*1))*1.02),p=t.gears===1?m:16.5,y=this.red*Math.PI/30;this.ratios=Array.from({length:t.gears},(g,d)=>y*t.wr/(p*Math.pow(m/p,t.gears===1?0:d/(t.gears-1)))),this.revRatio=t.gears===1?this.ratios[0]:this.ratios[0]*1.05,this.vtop=m,this.buildPanels(),this.flight=t.fly?new ca(this):null,this.events=[],this.reset(0,0,0,0)}buildPanels(){let t=this.shape,e=this.soft.T;this.radius=Math.hypot(t.L/2+.3,t.hw+.3,t.H/2),this.panels={};for(let n=2;n<10;n++)this.panels[An[n]]={name:An[n],g:n,state:0,mounts:e.mt.map((s,r)=>s.g===n?r:-1).filter(s=>s>=0),t:0};this.glass={glassF:{state:0},glassB:{state:0},glassL:{state:0},glassR:{state:0}}}repair(){this.soft.heal(),this.engine=1,this.trans=1,this.maxHit=0,this.brokenCount=0,this.active=0;for(let t in this.panels)this.panels[t].state=0,this.panels[t].t=0;for(let t in this.glass)this.glass[t].state=0;for(let t of this.wheels)t.attached=!0,t.toe=t.camber=0,t.shift=[0,0,0],t.health=1;this.damageVersion=(this.damageVersion||0)+1,this.reason="",(this.R[0]||this.R[2])&&this.sync()}sync(){this.updR(),this.soft.place(this.pos,this.R,this.com,this.v,this.w),this.soft.ext.fill(0),this.soft.anyFrozen=!1}frame(){let t=this.soft.T,e=this.soft.x,n=this.soft.v,s=t.m,r=ar(t.core,s,t.rest,e,this.q,2,this.fr||(this.fr={}));this.updR();let o=this.R,a=this.com[0]-r.r[0],c=this.com[1]-r.r[1],l=this.com[2]-r.r[2],h=o[0]*a+o[1]*c+o[2]*l,f=o[3]*a+o[4]*c+o[5]*l,u=o[6]*a+o[7]*c+o[8]*l,m=0,p=0,y=0,g=0,d=0,_=0,S=0,x=0,M=0,v=0,w=0,A=0,b=0;for(let D of t.core){let P=s[D],z=D*3;g+=P,m+=P*n[z],p+=P*n[z+1],y+=P*n[z+2]}m/=g,p/=g,y/=g;for(let D of t.core){let P=s[D],z=D*3,O=e[z]-r.c[0],V=e[z+1]-r.c[1],J=e[z+2]-r.c[2],tt=n[z]-m,vt=n[z+1]-p,ft=n[z+2]-y;d+=P*(V*ft-J*vt),_+=P*(J*tt-O*ft),S+=P*(O*vt-V*tt),x+=P*(V*V+J*J),M+=P*(O*O+J*J),v+=P*(O*O+V*V),w-=P*O*V,A-=P*O*J,b-=P*V*J}let E=M*v-b*b,R=A*b-w*v,L=w*b-M*A,T=1/(x*E+w*R+A*L),C=this.w;C[0]=T*(E*d+R*_+L*S),C[1]=T*(R*d+(x*v-A*A)*_+(w*A-x*b)*S),C[2]=T*(L*d+(w*A-x*b)*_+(x*M-w*w)*S),this.pos[0]=r.c[0]+h,this.pos[1]=r.c[1]+f,this.pos[2]=r.c[2]+u,this.v[0]=m+C[1]*u-C[2]*f,this.v[1]=p+C[2]*h-C[0]*u,this.v[2]=y+C[0]*f-C[1]*h}spread(t,e,n,s,r,o,a){let c=this.toLocal(e,n,s,uh),l=t.inv,h=l[0][0]+l[0][1]*c[0]+l[0][2]*c[1]+l[0][3]*c[2],f=l[1][0]+l[1][1]*c[0]+l[1][2]*c[1]+l[1][3]*c[2],u=l[2][0]+l[2][1]*c[0]+l[2][2]*c[1]+l[2][3]*c[2],m=l[3][0]+l[3][1]*c[0]+l[3][2]*c[1]+l[3][3]*c[2],p=this.soft.T.rest,y=this.soft.ext;for(let g of t.idx){let d=g*3,_=h+f*p[d]+u*p[d+1]+m*p[d+2];y[d]+=r*_,y[d+1]+=o*_,y[d+2]+=a*_}}reset(t,e,n,s){this.repair(),this.place(t,e,n,s)}place(t,e,n,s,r=!1){let o=this.soft,a=o.T,c=r?Array.from({length:a.n},(m,p)=>this.local(p,[0,0,0])):null,l=m=>a.G[m]>1&&this.panels[An[a.G[m]]].state===2,h=r?[o.x.slice(),o.v.slice(),o.anyFrozen]:null;this.q=[0,Math.sin(s/2),0,Math.cos(s/2)],this.v=[0,0,0],this.w=[0,0,0],this.updR();let f=this.com,u=this.R;this.pos=[t+u[2]*f[2],e+f[1]+.02,n+u[8]*f[2]];for(let m of this.wheels)m.omega=0,m.comp=0,m.steer=0;if(this.steer=0,this.thr=0,this.gear=1,this.shiftT=0,this.rpm=900,this.sleep=!1,this.idle=0,this.reverse=!1,this.air=0,this.flight?.reset(),this.sx=0,this.contactsN=0,this.cat=null,this.sync(),r){let m=0;for(let p=0;p<a.n;p++){let y=p*3;if(l(p)){for(let d=0;d<3;d++)o.x[y+d]=h[0][y+d],o.v[y+d]=h[1][y+d];continue}let g=this.toWorld(...c[p],uh);for(let d=0;d<3;d++)o.x[y+d]=g[d];o.deg[p]>2&&(m=Math.min(m,g[1]-e-.03))}if(m<0){this.pos[1]-=m;for(let p=0;p<a.n;p++)l(p)||(o.x[p*3+1]-=m)}o.anyFrozen=h[2],this.active=40}}updR(){let[t,e,n,s]=this.q,r=this.R;r[0]=1-2*(e*e+n*n),r[1]=2*(t*e-n*s),r[2]=2*(t*n+e*s),r[3]=2*(t*e+n*s),r[4]=1-2*(t*t+n*n),r[5]=2*(e*n-t*s),r[6]=2*(t*n-e*s),r[7]=2*(e*n+t*s),r[8]=1-2*(t*t+e*e);let[o,a,c]=this.iI,l=this.I;for(let h=0;h<3;h++)for(let f=0;f<3;f++)l[h*3+f]=r[h*3]*o*r[f*3]+r[h*3+1]*a*r[f*3+1]+r[h*3+2]*c*r[f*3+2]}toWorld(t,e,n,s){let r=this.R,o=this.com,a=t-o[0],c=e-o[1],l=n-o[2];return s[0]=r[0]*a+r[1]*c+r[2]*l+this.pos[0],s[1]=r[3]*a+r[4]*c+r[5]*l+this.pos[1],s[2]=r[6]*a+r[7]*c+r[8]*l+this.pos[2],s}toLocal(t,e,n,s){let r=this.R,o=t-this.pos[0],a=e-this.pos[1],c=n-this.pos[2];return s[0]=r[0]*o+r[3]*a+r[6]*c+this.com[0],s[1]=r[1]*o+r[4]*a+r[7]*c+this.com[1],s[2]=r[2]*o+r[5]*a+r[8]*c+this.com[2],s}impulse(t,e,n,s,r,o){let a=this.v,c=this.w,l=this.I,h=1/this.m;a[0]+=t*h,a[1]+=e*h,a[2]+=n*h;let f=r*n-o*e,u=o*t-s*n,m=s*e-r*t;c[0]+=l[0]*f+l[1]*u+l[2]*m,c[1]+=l[3]*f+l[4]*u+l[5]*m,c[2]+=l[6]*f+l[7]*u+l[8]*m}get speed(){return Math.hypot(this.v[0],this.v[1],this.v[2])}get fwd(){return this.v[0]*this.R[2]+this.v[1]*this.R[5]+this.v[2]*this.R[8]}get yaw(){return Math.atan2(this.R[2],this.R[8])}get slipAngle(){let t=this.v[0]*this.R[0]+this.v[1]*this.R[3]+this.v[2]*this.R[6];return Math.atan2(t,Math.abs(this.fwd))}engineTorque(t){let e=this.spec;if(e.engine==="ev"){let r=Math.max(t,1)*Math.PI/30;return Math.min(this.Tp*2.6,this.power/r)}let n=le(t/e.rpm,.15,1.2),s=(n-.65)/.35;return this.Tp*(1.15-.15*s*s)*(t>this.red?0:1)}drivetrain(t){let e=this.spec,n=this.input,s=this.wheels,r=this.fwd,o=Math.abs(r),a=e.lock*Math.PI/180,c=a*(.16+.84/(1+(o/15)**2)),l=r>4?this.slipAngle:0,h=n.steer*l<0,f=Math.abs(l),u=le((r-4)/6,0,1),m=n.steer*c*(1+Math.min(1,f*1.4));this.assist&&h&&(m*=le(1-(f-cr.a)/cr.b,0,1));let p=le(m+l*(this.assist?1:.3)*u-(this.assist?this.w[1]*cr.c*u*le((f-.12)*5,0,1):0),-a,a);this.steer+=le(p-this.steer,-4.2*t,4.2*t);let y=Math.tan(this.steer),g=Math.abs(s[0].x)*2,d=e.wb;s[0].steer=Math.atan(y/(1-y*g/2/d))+s[0].toe,s[1].steer=Math.atan(y/(1+y*g/2/d))+s[1].toe,s[2].steer=s[2].toe,s[3].steer=s[3].toe,Math.abs(this.steer)>.7&&(s[0].steer=this.steer+s[0].toe,s[1].steer=this.steer+s[1].toe);let _=n.throttle,S=n.brake;this.reverse?n.throttle>.05&&r>-.6?this.reverse=!1:(_=n.brake*le(1-(o-9)/4,0,1),S=n.throttle):n.brake>.05&&r<.6&&n.throttle<.05&&!this.cat&&(this.reverse=!0,_=0),this.reverse&&n.brake<.05&&n.throttle<.05&&o<.3&&(this.reverse=!1);let x=this.reverse?1.8:6;this.thr+=le(_-this.thr,-10*t,x*t);let M=e.drive==="RWD"?[2,3]:e.drive==="FWD"?[0,1]:[0,1,2,3],v=M.filter(P=>s[P].attached),w=0;for(let P of v)w+=s[P].omega;w=v.length?w/v.length:0;let A=this.reverse?-this.revRatio:this.ratios[this.gear-1],b=Math.abs(w*A)*30/Math.PI,E=e.engine==="ev"?0:950+this.thr*e.rpm*.42,R=Math.max(b,E);if(this.rpm+=(Math.min(R,this.red*1.02)-this.rpm)*Math.min(1,t*14),this.shiftT>0&&(this.shiftT-=t),this.sinceShift=(this.sinceShift||0)+t,!this.reverse&&e.gears>1&&this.sinceShift>.45){let P=o/e.wr*30/Math.PI;b>e.rpm*(.62+.4*this.thr)&&this.gear<e.gears&&P*this.ratios[this.gear]>e.rpm*.28?(this.gear++,this.shiftT=.14,this.sinceShift=0):this.gear>1&&Math.max(b,P*this.ratios[this.gear-1])*this.ratios[this.gear-2]/this.ratios[this.gear-1]<e.rpm*(.5+.28*this.thr)&&(this.gear--,this.shiftT=.1,this.sinceShift=0)}this.reverse&&(this.gear=1);let L=this.engine*this.trans,T=0;v.length&&this.shiftT<=0&&(T=this.thr*this.engineTorque(R)*L*A*.88,!n.throttle&&!this.reverse&&(T-=Math.sign(w)*this.Tp*.1*Math.abs(A)*le(Math.abs(w)/10,0,1)*.6));for(let P of s)P.T=0,P.B=0;let C=e.drive==="AWD"?v.some(P=>P<2)&&v.some(P=>P>1)?[.4,.6]:[1,1]:[1,1];for(let P of[[0,1],[2,3]]){let z=P.filter(V=>v.includes(V)),O=C[P[0]?1:0];for(let V of z)s[V].T=T*O/z.length;if(z.length===2){let V=le((s[P[0]].omega-s[P[1]].omega)*(e.off>1||e.lock>45?130:70),-900,900);s[P[0]].T-=V,s[P[1]].T+=V}}if(e.drive==="AWD"&&v.length===4){let P=le((s[0].omega+s[1].omega-s[2].omega-s[3].omega)*30,-700,700);s[0].T-=P,s[1].T-=P,s[2].T+=P,s[3].T+=P}let D=this.m*Vi*1.25*e.wr;if(s[0].B=s[1].B=S*D*.32,s[2].B=s[3].B=S*D*.18,n.hand?(s[2].B=s[3].B=this.m*Vi*e.wr*.8,s[2].hand=s[3].hand=!0,e.drive!=="FWD"&&(s[2].T=s[3].T=0)):s[2].hand=s[3].hand=!1,this.assist&&!n.hand&&r>3){let P=this.slipAngle,z=le((Math.abs(P)-cr.d)*3,0,1);z>0&&P*this.w[1]<0&&(s[P<0?1:0].B+=z*D*.45)}if(this.parked)for(let P of s)P.B=D*.3;if(this.assist)for(let P of v){let z=s[P],O=(z.surf?.off?2:1)*(e.drive==="RWD"?le(.15+Math.abs(n.steer)*.35+Math.min(.25,Math.abs(this.slipAngle))-Math.max(0,Math.abs(this.slipAngle)-cr.e)*1.5,cr.f,1):.2+Math.min(.4,Math.abs(this.slipAngle)));z.contact&&z.T*z.sx>0&&Math.abs(z.sx)>O&&(z.T*=le(1-(Math.abs(z.sx)-O)*3,.05,1))}}forces(t,e){if(this.sleep||this.rail)return;let n=this.flight;if(this.frame(),n?.on){let M=this.input;this.input={...M,throttle:0,brake:0,hand:0,steer:M.steer*.4},this.drivetrain(t),this.input=M,this.reverse=!1}else this.drivetrain(t);let s=this.soft.ext,r=this.soft.T.wset;s.fill(0);let o=this.spec,a=this.R,c=this.wheels,l=this.v,h=this.w,f=0,u=[0,0,0],m=a[1],p=a[4],y=a[7];for(let M of c){if(!M.attached){M.contact=!1,M.load=0,M.slip=0,f++;continue}let v=this.toWorld(M.x+M.shift[0],0,M.z+M.shift[2],zx),w=-9;if(M.contact=!1,M.roof=!1,p>.3&&(w=(e.height(v[0],v[2])-v[1])/p,w=(e.height(v[0]+m*w,v[2]+y*w)-v[1])/p,n)){let A=(n.ground(e,v[0],v[1]+.3,v[2])-v[1])/p;A>w+.05&&(w=A,M.roof=!0)}w<-this.droop?M.compT=-this.droop:(M.contact=!0,M.compT=Math.min(w,this.bump+.1)),M.compV=(M.compT-M.comp)/t,M.comp+=le(M.compT-M.comp,-3.5*t,60*t),M.cp[0]=v[0]+m*M.comp,M.cp[1]=v[1]+p*M.comp,M.cp[2]=v[2]+y*M.comp,M.x_=w}for(let M=0;M<4;M++){let v=c[M];if(!v.attached)continue;if(!v.contact){f++,v.load=0,v.slip=0,v.sx=0;let Mt=Math.min(Math.abs(v.omega),v.B*t/v.I);v.omega+=v.T*t/v.I,v.omega-=Math.sign(v.omega)*Mt,v.omega=le(v.omega,-260,260),v.spin+=v.omega*t,v.surf=null;continue}let w=v.cp[0],A=v.cp[1],b=v.cp[2],E=v.roof?[0,1,0]:e.normal(w,b,kx),R=E[0],L=E[1],T=E[2],C=w-this.pos[0],D=A-this.pos[1],P=b-this.pos[2],z=l[0]+h[1]*P-h[2]*D,O=l[1]+h[2]*C-h[0]*P,V=l[2]+h[0]*D-h[1]*C,J=z*R+O*L+V*T,tt=v.comp,vt=v.k*(.4+.6*v.health),ft=tt<0?v.N0*(1+tt/this.droop):v.N0+vt*tt;tt>this.bump&&(ft+=vt*7*(tt-this.bump)),ft+=le(-J*v.c*(J>0?1.15:.85),-v.N0*2.5,v.N0*5);let Z=c[M^1];Z.contact&&Z.attached&&(ft+=o.arb*v.k*(tt-Z.comp)),ft=le(ft,0,v.N0*9),v.load=ft;let Q=e.surface(w,b);v.surf=Q;let mt=Math.cos(v.steer),gt=Math.sin(v.steer),St=a[0]*gt+a[2]*mt,bt=a[3]*gt+a[5]*mt,$=a[6]*gt+a[8]*mt,K=St*R+bt*L+$*T;St-=K*R,bt-=K*L,$-=K*T;let _t=1/(Math.hypot(St,bt,$)+1e-9);St*=_t,bt*=_t,$*=_t;let Ct=L*$-T*bt,B=T*St-R*$,Gt=R*bt-L*St,at=z*St+O*bt+V*$,xt=z*Ct+O*B+V*Gt,lt=Math.max(Math.abs(at),3+2*le(1-this.speed/3,0,1)),wt=o.wr,Tt=(M<2?o.grip:o.gripRear)*Q.mu*(Q.off?o.off:1)*le(1.06-.06*ft/v.N0,.72,1.06)*(.65+.35*v.health),F=Q.off?1.9:1,I=.09*F,W=.13*F,ct=-xt/lt/W,dt=Mt=>{let k=(Mt*wt-at)/lt/I,ot=Math.hypot(k,ct)+1e-6;return Tt*ft*Math.sin(dh*Math.atan(fh*ot))/ot},yt=Tt*ft*Ox/(I*lt)*wt,Nt=v.I+t*wt*yt,Rt=dt(v.omega)*((v.omega*wt-at)/lt/I),Pt=v.omega+t*(v.T-Rt*wt)/Nt,Jt=v.B;this.assist&&!v.hand&&Jt>0&&(at-Pt*wt)/lt>.13&&at>3&&(Jt*=.12),Jt+=Q.roll*ft*wt+(1-v.health)*v.N0*.12*wt;let Et=t*Jt/Nt;Pt=Math.abs(Pt)<=Et?0:Pt-Math.sign(Pt)*Et,v.omega=le(Pt,-260,260),v.spin+=v.omega*t;let N=(v.omega*wt-at)/lt/I,G=Math.hypot(N,ct)+1e-6,j=Tt*ft*Math.sin(dh*Math.atan(fh*G))/G,et=j*N,nt=j*ct;v.sx=N*I,v.slip=le((G-1.6)/4,0,1)*le(Math.hypot(v.omega*wt-at,xt)/4,0,1),v.slipSide=xt,this.spread(r[M],w,A,b,R*ft,L*ft,T*ft);let ht=.32*o.cg;this.spread(r[M],w+m*ht,A+p*ht,b+y*ht,St*et+Ct*nt,bt*et+B*nt,$*et+Gt*nt)}this.air=f,n?.step(t,e);let g=this.speed,d=.6*o.cda*g;if(u[0]-=l[0]*d,u[1]-=l[1]*d,u[2]-=l[2]*d,f<3){let M=.6*o.df*g*g;u[0]-=m*M,u[1]-=p*M,u[2]-=y*M}if(this.cat){let M=this.cat;if(M.t-=t,M.t<=0||this.input.brake>.1||this.input.hand)this.cat=null;else{let v=le((M.v-(l[0]*M.x+l[2]*M.z))*5,0,8)*this.m;u[0]+=M.x*v,u[2]+=M.z*v}}let _=this.soft.T,S=1/this.m;for(let M=0;M<_.n;M++){if(_.G[M]>1)continue;let v=M*3,w=_.m[M]*S;s[v]+=u[0]*w,s[v+1]+=u[1]*w,s[v+2]+=u[2]*w}{let M=this.freeG||(this.freeG=new Uint8Array(10));for(let $=2;$<10;$++)M[$]=this.panels[An[$]].state;let v=this.soft.x,w=this.soft.v,A=1-Math.exp(-9*t),b=this.pos,E=0,R=0,L=0,T=0,C=0,D=0,P=0,z=1e-6,O=1e-6,V=1e-6,J=0,tt=0,vt=0;for(let $=0;$<_.n;$++){if(M[_.G[$]])continue;let K=$*3,_t=v[K]-b[0],Ct=v[K+1]-b[1],B=v[K+2]-b[2],Gt=A*(w[K]-l[0]-h[1]*B+h[2]*Ct),at=A*(w[K+1]-l[1]-h[2]*_t+h[0]*B),xt=A*(w[K+2]-l[2]-h[0]*Ct+h[1]*_t),lt=_.m[$];w[K]-=Gt,w[K+1]-=at,w[K+2]-=xt,P+=lt,E+=lt*Gt,R+=lt*at,L+=lt*xt,T+=lt*(Ct*xt-B*at),C+=lt*(B*Gt-_t*xt),D+=lt*(_t*at-Ct*Gt),z+=lt*(Ct*Ct+B*B),O+=lt*(_t*_t+B*B),V+=lt*(_t*_t+Ct*Ct),J-=lt*_t*Ct,tt-=lt*_t*B,vt-=lt*Ct*B}E/=P,R/=P,L/=P;let ft=O*V-vt*vt,Z=tt*vt-J*V,Q=J*vt-O*tt,mt=1/(z*ft+J*Z+tt*Q),gt=mt*(ft*T+Z*C+Q*D),St=mt*(Z*T+(z*V-tt*tt)*C+(J*tt-z*vt)*D),bt=mt*(Q*T+(J*tt-z*vt)*C+(z*O-J*J)*D);for(let $=0;$<_.n;$++){if(M[_.G[$]])continue;let K=$*3,_t=v[K]-b[0],Ct=v[K+1]-b[1],B=v[K+2]-b[2];w[K]+=E+St*B-bt*Ct,w[K+1]+=R+bt*_t-gt*B,w[K+2]+=L+gt*Ct-St*_t}}let x=this.fwd;if(this.panels.hood.state===1&&x>8&&this.soft.mBroken[this.hoodLatch??(this.hoodLatch=_.mt.findIndex(M=>M.g===2&&M.kind==="\u0437\u0430\u043C\u043E\u043A"))]){let M=.36*x*x/_.groups[2].length;for(let v of _.groups[2])s[v*3]+=m*M,s[v*3+1]+=p*M,s[v*3+2]+=y*M}}local(t,e){let n=this.soft.x,s=t*3;return this.toLocal(n[s],n[s+1],n[s+2],e)}assess(t){let e=this.soft,n=e.T;if(e.dirty&&e.relist(),e.log.length){for(let m of e.log){let p=this.panels[An[n.mt[m].g]],y=p.mounts.filter(d=>!e.mBroken[d]).length,g=y?1:2;if(g>p.state&&(p.state=g,this.events.push({type:"panel",panel:p.name,state:g}),this.damageVersion++,g===2)){for(let d=0;d<n.nb;d++)n.type[d]&&(n.G[n.a[d]]===p.g||n.G[n.b[d]]===p.g)&&(e.dead[d]=1);e.relist(),p.name.startsWith("door")&&this.breakGlass(p.name==="doorL"?"glassL":"glassR",3)}}e.log.length=0}for(let m in this.panels){let p=this.panels[m];if(p.state===2&&!e.frozen[p.g]&&(p.t+=t,p.t>1.2)){let y=0;for(let g of n.groups[p.g])y=Math.max(y,Math.abs(e.v[g*3])+Math.abs(e.v[g*3+1])+Math.abs(e.v[g*3+2]));(y<.35||p.t>14)&&(e.frozen[p.g]=1,e.anyFrozen=!0,e.relist())}}if(e.plastic===this.lastPl){this.active>0&&this.active--;return}this.lastPl=e.plastic,this.active=40;for(let m of this.wheels)if(m.attached){let p=n.B.hub[m.i],y=p*3,g=this.local(p,uh),d=g[0]-n.rest[y],_=g[2]-n.rest[y+2];Math.hypot(d,_)>.02&&(m.shift=[le(d,-.45,.45),0,le(_,-.45,.45)],Math.hypot(d,(g[1]-n.rest[y+1])*.6,_)>.44&&(m.attached=!1,this.damageVersion++,this.events.push({type:"wheel",i:m.i})))}if((this.asT=(this.asT||0)+1)%3)return;let s=[0,0,0],r=n.rest,o=0;for(let m=0;m<n.n;m++){let p=n.G[m];if(p>1&&this.panels[An[p]].state||e.deg[m]<5)continue;this.local(m,s);let y=m*3;o=Math.max(o,Math.hypot(s[0]-r[y],s[1]-r[y+1],s[2]-r[y+2]))}o>.025&&(this.maxHit=Math.max(this.maxHit,o)),this.brokenCount=e.broken;for(let m in this.glass){let p=this.glass[m];if(p.state>=3)continue;let y=0;for(let[d,_,S]of n.glass[m]){let x=d*3,M=_*3,v=e.x;y=Math.max(y,Math.abs(Math.hypot(v[x]-v[M],v[x+1]-v[M+1],v[x+2]-v[M+2])-S)/S)}let g=y>.1?3:y>.045?2:y>.02?1:0;g>p.state&&this.breakGlass(m,g)}let a=0;for(let m of n.B.eng)this.local(m,s),a+=Math.hypot(s[0]-r[m*3],s[1]-r[m*3+1],s[2]-r[m*3+2])/n.B.eng.length;let c=this.spec,l=1-le((a-.07)/.42,0,1),h=0,f=c.engine==="mid"||c.drive==="RWD"?[2,3]:[0,1];for(let m of f)this.local(n.B.hub[m],s),h=Math.max(h,Math.abs(s[2]-r[n.B.hub[m]*3+2]));let u=1-le((h-.08)/.4,0,.9);if(l<this.engine-.004&&(this.engine=l,this.damageVersion++),u<this.trans-.004&&(this.trans=u,this.damageVersion++),this.engine*this.trans<.97){let m=1-this.engine,p=1-this.trans;this.reason=`\u0422\u044F\u0433\u0430 \u2212${Math.round((1-this.engine*this.trans)*100)}%: ${m>=p?c.engine==="ev"?"\u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430 \u0431\u0430\u0442\u0430\u0440\u0435\u044F":"\u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C \u0441\u043E\u0440\u0432\u0430\u043D \u0441 \u043E\u043F\u043E\u0440":"\u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430 \u0442\u0440\u0430\u043D\u0441\u043C\u0438\u0441\u0441\u0438\u044F"}`}this.wheels.forEach((m,p)=>{if(!m.attached)return;let y=n.B.hub[p],g=y*3;this.local(y,s);let d=s[0]-r[g],_=s[1]-r[g+1],S=s[2]-r[g+2],x=Math.hypot(d,_*.6,S),M=Math.sign(m.x);if(x<.02)return;m.shift=[le(d,-.45,.45),0,le(S,-.45,.45)],m.toe=le(d*.55-S*M*.75,-.5,.5),m.camber=le(-d*1.8,-.6,.6);let v=1-le((x-.03)/.33,0,1);v<m.health-.004&&(m.health=v,this.damageVersion++),x>.44&&(m.attached=!1,this.damageVersion++,this.events.push({type:"wheel",i:p}))})}breakGlass(t,e){let n=this.glass[t];!n||n.state>=e||this.spec.open&&t!=="glassF"||(n.state=e,this.damageVersion++,this.events.push({type:"glass",glass:t,state:e}))}};var Bx=(i,t,e)=>i<t?t:i>e?e:i,Mi=1/120,Uf=Mi/4,Hx=[0,1,0],ph=[0,0,0],la={n:[0,0,0]},Vx=[[1,0],[-1,0],[.7,.7],[-.7,.7],[.7,-.5],[-.7,-.5]];function ua(i,t,e,n,s,r){let o=0;for(let a of t.boxes){let c=e-a.x,l=s-a.z,h=c*a.c-l*a.s,f=c*a.s+l*a.c,u=a.hx-Math.abs(h),m=a.hz-Math.abs(f);if(u<=0||m<=0)continue;let p=a.hy-Math.abs(n-a.y);if(p<=0)continue;let y=1e9,g=0,d=0,_=0;a.skip!=="x"&&u<y&&(y=u,g=Math.sign(h)*a.c,_=-Math.sign(h)*a.s),a.skip!=="z"&&m<y&&(y=m,g=Math.sign(f)*a.s,_=Math.sign(f)*a.c),n>a.y&&p<y&&(y=p,g=_=0,d=1),y>o&&(o=y,r.n[0]=g,r.n[1]=d,r.n[2]=_,r.kind=a.kind)}for(let a of t.cyls){let c=e-a.x,l=s-a.z,h=Math.hypot(c,l);if(h>=a.r||n>a.y0+a.h)continue;let f=a.r-h,u=a.y0+a.h-n;if(u<f)u>o&&(o=u,r.n[0]=r.n[2]=0,r.n[1]=1,r.kind=a.kind);else if(f>o){o=f;let m=1/(h+1e-6);r.n[0]=c*m,r.n[1]=0,r.n[2]=l*m,r.kind=a.kind}}for(let a of t.spheres){let c=e-a.x,l=n-a.y,h=s-a.z,f=Math.hypot(c,l,h);if(f>=a.r)continue;let u=a.r-f;if(u>o){o=u;let m=1/(f+1e-6);r.n[0]=c*m,r.n[1]=l*m,r.n[2]=h*m,r.kind="rock"}}return r.d=o,o>0}var gs=class{constructor(t,e,n,s,r,o,a){this.pos=t,this.q=e,this.v=n,this.w=s,this.h=r,this.m=o,this.tag=a,this.sleep=!1,this.t=0,this.still=0}step(t,e,n){if(this.sleep)return;this.t+=t;let{v:s,w:r,pos:o,q:a,h:c}=this;s[1]-=Vi*t;let[l,h,f,u]=a,m=[1-2*(h*h+f*f),2*(l*h-f*u),2*(l*f+h*u),2*(l*h+f*u),1-2*(l*l+f*f),2*(h*f-l*u),2*(l*f-h*u),2*(h*f+l*u),1-2*(l*l+h*h)],p=this.m*(c[0]**2+c[1]**2+c[2]**2)*.33+.01,y=1/this.m,g=[0,1,0],d=0;for(let w=0;w<8;w++){let A=(w&1?1:-1)*c[0],b=(w&2?1:-1)*c[1],E=(w&4?1:-1)*c[2],R=m[0]*A+m[1]*b+m[2]*E,L=m[3]*A+m[4]*b+m[5]*E,T=m[6]*A+m[7]*b+m[8]*E,C=e.height(o[0]+R,o[2]+T),D=C-(o[1]+L);if(D<=0)continue;e.normal(o[0]+R,o[2]+T,g),d=Math.max(d,D);let P=s[0]+r[1]*T-r[2]*L,z=s[1]+r[2]*R-r[0]*T,O=s[2]+r[0]*L-r[1]*R,V=P*g[0]+z*g[1]+O*g[2];if(V>=0)continue;let J=L*g[2]-T*g[1],tt=T*g[0]-R*g[2],vt=R*g[1]-L*g[0],ft=-V*(V<-1?1.25:1)/(y+(J*J+tt*tt+vt*vt)/p),Z=P-V*g[0],Q=z-V*g[1],mt=O-V*g[2],gt=Math.hypot(Z,Q,mt)+1e-6,St=Math.min(ft*.5,gt*this.m*.4),bt=ft*g[0]-Z/gt*St,$=ft*g[1]-Q/gt*St,K=ft*g[2]-mt/gt*St;s[0]+=bt*y,s[1]+=$*y,s[2]+=K*y,r[0]+=(L*K-T*$)/p,r[1]+=(T*bt-R*K)/p,r[2]+=(R*$-L*bt)/p}o[1]+=d*.4;let _={n:[0,0,0]};if(n){for(let[w,A]of this.tag==="wheel"?[[0,0],[c[2],0],[-c[2],0],[0,c[2]],[0,-c[2]]]:[[0,0]])if(ua(e,n,o[0]+w,o[1],o[2]+A,_)){let b=s[0]*_.n[0]+s[1]*_.n[1]+s[2]*_.n[2];b<0&&(s[0]-=1.4*b*_.n[0],s[1]-=1.4*b*_.n[1],s[2]-=1.4*b*_.n[2]),o[0]+=_.n[0]*_.d,o[1]+=_.n[1]*_.d,o[2]+=_.n[2]*_.d}}let S=Math.hypot(...r);if(S>25){let w=25/S;r[0]*=w,r[1]*=w,r[2]*=w}let x=1-t*(d>0?1.6:.2);r[0]*=x,r[1]*=x,r[2]*=x,o[0]+=s[0]*t,o[1]+=s[1]*t,o[2]+=s[2]*t;let M=t/2;a[0]+=M*(r[0]*u+r[1]*f-r[2]*h),a[1]+=M*(r[1]*u+r[2]*l-r[0]*f),a[2]+=M*(r[2]*u+r[0]*h-r[1]*l),a[3]+=M*(-r[0]*l-r[1]*h-r[2]*f);let v=1/Math.hypot(...a);for(let w=0;w<4;w++)a[w]*=v;Math.hypot(...s)<.25&&S<.5&&d>0?(this.still+=t,this.still>.7&&(this.sleep=!0)):this.still=0}},ha=class{constructor(t){this.map=t,this.cars=[],this.debris=[],this.events=[],this.time=0,this.acc=0,this.cones=[]}add(t){return this.cars.push(t),t}nearOf(t,e,n={boxes:[],cyls:[],spheres:[]}){let s=this.map;n.boxes.length=n.cyls.length=n.spheres.length=0;for(let r of s.boxes){let o=Math.abs(t[0]-r.x),a=Math.abs(t[2]-r.z);o<r.rad+e&&a<r.rad+e&&n.boxes.push(r)}for(let r of s.cyls)Math.abs(t[0]-r.x)<r.r+e&&Math.abs(t[2]-r.z)<r.r+e&&n.cyls.push(r);for(let r of s.spheres)Math.abs(t[0]-r.x)<r.r+e&&Math.abs(t[2]-r.z)<r.r+e&&n.spheres.push(r);return n}advance(t,e=6,n=Mi){this.acc+=Math.min(t,.1);let s=0;for(;this.acc>=n-1e-9&&s<e;)this.step(n),this.acc-=n,s++;return s===e&&(this.acc=Math.min(this.acc,n)),s}step(t=Mi){this.traffic&&this.traffic.step(t);let e=Math.round(16*t/Mi),n=this.live=this.cars.filter(c=>!c.rail),s=Mi/16,r=this.map;for(let c of n)c.pairs=n.filter(l=>l!==c&&Math.abs(l.pos[1]-c.pos[1])<6&&Math.hypot(l.pos[0]-c.pos[0],l.pos[2]-c.pos[2])<l.radius+c.radius+.4),c.sleep&&(c.input.throttle||c.input.brake||c.input.hand)&&(c.sleep=!1);let o=n.filter(c=>!c.sleep);for(let c of o)this.prepare(c);let a=[];for(let c=0;c<n.length;c++)for(let l=c+1;l<n.length;l++){let h=n[c],f=n[l];h.pairs.includes(f)&&!(h.sleep&&f.sleep)&&a.push([h,f])}for(let c=0;c<e;c++){if(!(c&3)){for(let l of o)l.sleep||l.forces(s*4,r);for(let l of a)l[2]=this.detect(l[0],l[1],s*4)}for(let l of o)l.soft.beams(s);for(let l of o)this.solids(l,s);for(let l of a)if(l[2].length){for(let h of l)h.sleep&&(h.sleep=!1,h.idle=0,o.push(h),this.prepare(h),h.forces(s,r));this.touch(l[2],s)}if((c&3)===3)for(let l of o)l.near.cyls.length&&l.contactsN&&this.pillars(l);if(c&1)for(let l of o)this.tyres(l);for(let l of o)l.soft.move(s)}for(let c of o){c.frame(),c.assess(t);let l=c.hit;l&&l.vn>1&&this.time-(c.lastHit??-9)>.09&&(c.lastHit=this.time,c.isTraffic&&l.vn>1.2&&l.kind!=="ground"&&(c.bumped=!0),this.events.push({type:"hit",car:c,other:l.other,kind:l.kind,pos:l.p,n:l.n,speed:l.vn,slide:l.vt})),c.speed<.12&&Math.hypot(...c.w)<.08&&!c.input.throttle&&!c.input.brake?(c.idle+=t,c.idle>1&&c.parked&&c.active<=0&&(c.sleep=!0,c.soft.v.fill(0))):c.idle=0}for(let c of n)if(c.events.length){for(let l of c.events)l.car=c,this.events.push(l);c.events.length=0}for(let c of this.debris)c.sleep||(c.near=this.nearOf(c.pos,1,c.near),c.step(t,this.map,c.near));for(let c of this.cones)if(!c.d)for(let l of n){if(l.sleep)continue;let h=l.toLocal(c.x,c.y+.3,c.z,[0,0,0]),f=l.shape;if(Math.abs(h[0])<f.hw+.1&&h[2]<f.zF+.1&&h[2]>f.zR-.1&&h[1]<f.H&&h[1]>-.3){let u=l.v,m=1.15;c.d=new gs([c.x,c.y+.36,c.z],[0,0,0,1],[u[0]*m+(c.x-l.pos[0])*.8,1.5+l.speed*.12,u[2]*m+(c.z-l.pos[2])*.8],[u[2]*.7,1,-u[0]*.7],[.18,.34,.18],3,"cone"),this.debris.push(c.d),this.events.push({type:"cone",pos:[c.x,c.y,c.z],speed:l.speed});break}}for(let c of this.debris)if(c.tag==="wheel"||c.tag==="brick")for(let l of n){if(l.sleep||c.t<(c.tag==="brick"?.5:.15)||c.tag==="brick"&&l.speed<.5||Math.abs(c.pos[0]-l.pos[0])>l.radius||Math.abs(c.pos[2]-l.pos[2])>l.radius)continue;let h=l.toLocal(...c.pos,ph),f=l.shape,u=c.h[1],m=f.hw+u-Math.abs(h[0]),p=Math.min(f.zF+u-h[2],h[2]-f.zR+u);if(m<=0||p<=0||h[1]<-.2||h[1]>1)continue;let y=m<p?0:2,g=Math.sign(y?h[2]-(f.zF+f.zR)/2:h[0])||1,d=Math.min(m,p),_=[l.R[y]*g,0,l.R[6+y]*g],S=(c.v[0]-l.v[0])*_[0]+(c.v[2]-l.v[2])*_[2];if(l.speed<.3&&d<.02)continue;c.sleep=!1,c.still=0;let x=Math.max(0,.5-S*1.2);for(let M of[0,2])c.v[M]+=_[M]*x,c.pos[M]+=_[M]*Math.min(d,.04)}this.time+=t}prepare(t){let e=t.soft.T,n=t.soft.x,s=t.soft.v,r=this.map,o=t.near=this.nearOf(t.pos,t.radius+1.5+t.speed*Mi*2+(t.maxHit>.2?1:0),t.near),a=t.gc=t.gc||[],c=t.oc=t.oc||[];a.length=c.length=0,t.hit=null,t.contactsN=0,t.scrape=0;for(let l=0;l<e.ns;l++){let h=e.sa[l]*3,f=e.sb[l]*3,u=e.sw[l],m=1-u,p=n[h]*u+n[f]*m,y=n[h+1]*u+n[f+1]*m,g=n[h+2]*u+n[f+2]*m,d=.06+(Math.abs(s[h])+Math.abs(s[h+1])+Math.abs(s[h+2]))*Mi*1.3;if(!t.soft.frozen[e.G[e.sa[l]]]){y-r.height(p,g)<d+.05&&a.push(l);for(let _ of o.boxes){let S=p-_.x,x=g-_.z;Math.abs(S*_.c-x*_.s)<_.hx+d&&Math.abs(S*_.s+x*_.c)<_.hz+d&&Math.abs(y-_.y)<_.hy+d&&c.push(l,0,_)}for(let _ of o.cyls)Math.hypot(p-_.x,g-_.z)<_.r+d&&y<_.y0+_.h+d&&c.push(l,1,_);for(let _ of o.spheres)Math.hypot(p-_.x,y-_.y,g-_.z)<_.r+d&&c.push(l,2,_)}}}solids(t,e){let n=this.map,s=t.gc,r=t.oc,o=t.soft.T,a=t.soft.x,c=Hx;for(let l=0;l<s.length;l++){let h=s[l],f=o.sa[h]*3,u=o.sb[h]*3,m=o.sw[h],p=1-m,y=a[f]*m+a[u]*p,g=a[f+1]*m+a[u+1]*p,d=a[f+2]*m+a[u+2]*p,_=n.height(y,d)-g;_<=0||(n.normal(y,d,c),this.bounce(t,h,c[0],c[1],c[2],_*c[1],.55,"ground",y,g,d))}for(let l=0;l<r.length;l+=3){let h=r[l],f=r[l+2],u=o.sa[h]*3,m=o.sb[h]*3,p=o.sw[h],y=1-p,g=a[u]*p+a[m]*y,d=a[u+1]*p+a[m+1]*y,_=a[u+2]*p+a[m+2]*y,S=r[l+1];if(S===0){let x=g-f.x,M=_-f.z,v=x*f.c-M*f.s,w=x*f.s+M*f.c,A=f.hx-Math.abs(v),b=f.hz-Math.abs(w),E=f.hy-Math.abs(d-f.y);if(A<=0||b<=0||E<=0)continue;let R=1e9,L=0,T=0,C=0;if(f.skip!=="x"){R=A;let D=Math.sign(v);L=D*f.c,C=-D*f.s}if(f.skip!=="z"&&b<R){R=b;let D=Math.sign(w);L=D*f.s,C=D*f.c}d>f.y&&E<R&&(R=E,L=C=0,T=1),this.bounce(t,h,L,T,C,R,.35,f.kind,g,d,_)}else if(S===1){if(d>f.y0+f.h)continue;let x=g-f.x,M=_-f.z,v=Math.hypot(x,M);if(v>=f.r)continue;let w=f.y0+f.h-d;w<f.r-v?this.bounce(t,h,0,1,0,w,.35,f.kind,g,d,_):this.bounce(t,h,x/(v+1e-6),0,M/(v+1e-6),f.r-v,.45,f.kind,g,d,_)}else{let x=g-f.x,M=d-f.y,v=_-f.z,w=Math.hypot(x,M,v);w<f.r&&this.bounce(t,h,x/(w+1e-6),M/(w+1e-6),v/(w+1e-6),f.r-w,.45,"rock",g,d,_)}}}bounce(t,e,n,s,r,o,a,c,l,h,f){let u=t.soft.T,m=t.soft.x,p=t.soft.v,y=u.sa[e],g=u.sb[e],d=y*3,_=g*3,S=u.sw[e],x=1-S,M=p[d]*S+p[_]*x,v=p[d+1]*S+p[_+1]*x,w=p[d+2]*S+p[_+2]*x,A=M*n+v*s+w*r,b=u.im[y]*S,E=g===y?0:u.im[g]*x,R=1/(b*S+E*x);if(t.contactsN++,A<0){let T=-A*R,C=M-A*n,D=v-A*s,P=w-A*r,z=Math.hypot(C,D,P)+1e-9,O=Math.min(a*T,z*R)/z,V=T*n-C*O,J=T*s-D*O,tt=T*r-P*O;p[d]+=V*b,p[d+1]+=J*b,p[d+2]+=tt*b,E&&(p[_]+=V*E,p[_+1]+=J*E,p[_+2]+=tt*E),z>1&&z>t.scrape&&(t.scrape=z,t.scrapeP=[l,h,f]),A<-.6&&(!t.hit||-A>t.hit.vn)&&(t.hit={vn:-A,vt:z,kind:c,p:[l,h,f],n:[n,s,r],other:null})}let L=Math.min(o*.35,.004)*R;m[d]+=n*L*b,m[d+1]+=s*L*b,m[d+2]+=r*L*b,E&&(m[_]+=n*L*E,m[_+1]+=s*L*E,m[_+2]+=r*L*E)}detect(t,e,n){let s=[];return this.cross(t,e,n,s),this.cross(e,t,n,s),this.cores(t,e),this.cabin(t,e),this.cabin(e,t),s}cabin(t,e){let n=t.soft.T,s=e.soft.T,r=t.soft.x,o=t.soft.v,a=e.soft.v,c=e.R,l=ph,h=this.cabBox(e),f=1/h.m,u=e.I,m=e.m*f,p=0,y=0,g=0,d=e.w[0],_=e.w[1],S=e.w[2],x=[d,_,S],M=!1,v=(E,R,L,T,C,D)=>{e.toLocal(E,R,L,l);let P=h.z1-l[2],z=l[2]-h.z0,O=h.x1-l[0],V=l[0]-h.x0,J=h.y1-l[1];if(P<=0||z<=0||O<=0||V<=0||J<=0||l[1]<h.y0)return;let tt=P,vt=2,ft=1;z<tt&&(tt=z,ft=-1),O<tt&&(tt=O,vt=0,ft=1),V<tt&&(tt=V,vt=0,ft=-1),J<tt&&(tt=J,vt=1,ft=1);let Z=c[vt]*ft,Q=c[3+vt]*ft,mt=c[6+vt]*ft,gt=1-D,St=n.im[T/3]*D,bt=C===T?0:n.im[C/3]*gt,$=E-e.pos[0],K=R-e.pos[1],_t=L-e.pos[2],Ct=o[T]*D+o[C]*gt-(e.v[0]+p+_*_t-S*K),B=o[T+1]*D+o[C+1]*gt-(e.v[1]+y+S*$-d*_t),Gt=o[T+2]*D+o[C+2]*gt-(e.v[2]+g+d*K-_*$),at=Ct*Z+B*Q+Gt*mt,xt=Math.min(1,tt*5),lt=Math.min(tt*.06,.004)/(St*D+bt*gt);if(r[T]+=Z*lt*St,r[T+1]+=Q*lt*St,r[T+2]+=mt*lt*St,bt&&(r[C]+=Z*lt*bt,r[C+1]+=Q*lt*bt,r[C+2]+=mt*lt*bt),at>=xt)return;let wt=K*mt-_t*Q,Tt=_t*Z-$*mt,F=$*Q-K*Z,I=(u[0]*wt+u[1]*Tt+u[2]*F)*m,W=(u[3]*wt+u[4]*Tt+u[5]*F)*m,ct=(u[6]*wt+u[7]*Tt+u[8]*F)*m,dt=(xt-at)/(St*D+bt*gt+f+wt*I+Tt*W+F*ct);o[T]+=Z*dt*St,o[T+1]+=Q*dt*St,o[T+2]+=mt*dt*St,bt&&(o[C]+=Z*dt*bt,o[C+1]+=Q*dt*bt,o[C+2]+=mt*dt*bt),p-=Z*dt*f,y-=Q*dt*f,g-=mt*dt*f,d-=I*dt,_-=W*dt,S-=ct*dt,M=!0};for(let E=0;E<n.ns;E++){let R=n.sa[E],L=n.sb[E],T=n.G[R];if(t.soft.deg[R]<3||t.soft.deg[L]<3||T>1&&t.soft.frozen[T])continue;let C=R*3,D=L*3,P=n.sw[E],z=1-P,O=r[C]*P+r[D]*z,V=r[C+2]*P+r[D+2]*z;Math.abs(O-e.pos[0])>h.r||Math.abs(V-e.pos[2])>h.r||v(O,r[C+1]*P+r[D+1]*z,V,C,D,P)}for(let E of t.wheels)E.attached&&this.rim(t,E,(R,L,T,C)=>v(R,L,T,C,C,1));if(!M)return;let w=d-x[0],A=_-x[1],b=S-x[2];for(let E of s.core){let R=E*3,L=e.soft.x[R]-e.pos[0],T=e.soft.x[R+1]-e.pos[1],C=e.soft.x[R+2]-e.pos[2];a[R]+=p+A*C-b*T,a[R+1]+=y+b*L-w*C,a[R+2]+=g+w*T-A*L}}cabBox(t){let e=t.cb||(t.cb={m:t.soft.T.core.reduce((r,o)=>r+t.soft.T.m[o],0)}),n=ph;e.x0=e.y0=e.z0=9,e.x1=e.y1=e.z1=-9;let s=t.soft.T.rest;for(let r of t.soft.T.core)if(!(t.soft.deg[r]<6)){t.local(r,n);for(let o=0;o<3;o++){let a=s[r*3+o],c=o===1||a-t.com[o]>0;n[o]=Bx(n[o],a-(c?.6:.1),a+(c?.1:.6))}n[0]<e.x0&&(e.x0=n[0]),n[0]>e.x1&&(e.x1=n[0]),n[1]<e.y0&&(e.y0=n[1]),n[1]>e.y1&&(e.y1=n[1]),n[2]<e.z0&&(e.z0=n[2]),n[2]>e.z1&&(e.z1=n[2])}return e.r=Math.hypot(Math.max(e.x1,-e.x0),Math.max(e.z1-t.com[2],t.com[2]-e.z0))+.1,e}rim(t,e,n){let s=t.soft.T.B.hub[e.i]*3,r=t.soft.x,o=t.R,a=t.spec.wr*.94;for(let[c,l]of Vx)n(r[s]+(o[2]*c+o[1]*l)*a,r[s+1]+(o[5]*c+o[4]*l)*a,r[s+2]+(o[8]*c+o[7]*l)*a,s)}tyres(t){let e=t.near;if(!e.boxes.length&&!e.cyls.length&&!e.spheres.length)return;let n=t.soft.x,s=t.soft.v;for(let r of t.wheels)r.attached&&this.rim(t,r,(o,a,c,l)=>{if(!ua(this.map,e,o,a,c,la)||la.n[1]>.5)return;let h=la.n,f=s[l]*h[0]+s[l+1]*h[1]+s[l+2]*h[2],u=Math.max(0,-f),m=Math.min(la.d,.05)*.6;if(u){let p=Math.min(.3*u,1),y=s[l]-f*h[0],g=s[l+2]-f*h[2],d=Math.hypot(y,g)+1e-6,_=Math.min(1,p/d);s[l]+=h[0]*u-y*_,s[l+1]+=h[1]*u,s[l+2]+=h[2]*u-g*_}n[l]+=h[0]*m,n[l+1]+=h[1]*m,n[l+2]+=h[2]*m})}cross(t,e,n,s){let r=t.soft.T,o=e.soft.T,a=t.soft.x,c=e.soft.x,l=t.soft.v,h=e.soft.v,f=(d,_)=>{let S=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let x=0;x<_*3;x+=3)for(let M=0;M<3;M++){let v=d[x+M];v<S[M]&&(S[M]=v),v>S[M+3]&&(S[M+3]=v)}return S},u=f(a,r.n),m=f(c,o.n),p=[0,1,2].map(d=>Math.max(u[d],m[d])-.12),y=[0,1,2].map(d=>Math.min(u[d+3],m[d+3])+.12);if(p[0]>y[0]||p[1]>y[1]||p[2]>y[2])return;let g=[];for(let d=0;d<r.ns;d++){let _=r.sa[d]*3,S=r.sb[d]*3,x=r.sw[d],M=1-x,v=a[_]*x+a[S]*M,w=a[_+1]*x+a[S+1]*M,A=a[_+2]*x+a[S+2]*M;v>p[0]&&v<y[0]&&w>p[1]&&w<y[1]&&A>p[2]&&A<y[2]&&g.push(d,v,w,A,l[_]*x+l[S]*M,l[_+1]*x+l[S+1]*M,l[_+2]*x+l[S+2]*M)}if(g.length)for(let d of o.tris){let _=d[0]*3,S=d[1]*3,x=d[2]*3,M=c[_],v=c[_+1],w=c[_+2],A=c[S]-M,b=c[S+1]-v,E=c[S+2]-w,R=c[x]-M,L=c[x+1]-v,T=c[x+2]-w;if(Math.max(M,M+A,M+R)<p[0]||Math.min(M,M+A,M+R)>y[0]||Math.max(w,w+E,w+T)<p[2]||Math.min(w,w+E,w+T)>y[2]||Math.max(v,v+b,v+L)<p[1])continue;let C=b*T-E*L,D=E*R-A*T,P=A*L-b*R,z=C*C+D*D+P*P;if(z<1e-6)continue;let O=1/Math.sqrt(z);C*=O,D*=O,P*=O;let V=(h[_]+h[S]+h[x])/3,J=(h[_+1]+h[S+1]+h[x+1])/3,tt=(h[_+2]+h[S+2]+h[x+2])/3;for(let vt=0;vt<g.length;vt+=7){let ft=g[vt+1]-M,Z=g[vt+2]-v,Q=g[vt+3]-w,mt=ft*C+Z*D+Q*P;if(mt>.14||mt<-.4)continue;let gt=-((g[vt+4]-V)*C+(g[vt+5]-J)*D+(g[vt+6]-tt)*P);if(mt>gt*n+.01||mt<-(.05+Math.max(0,gt)*n*1.8))continue;let St=Z*P-Q*D,bt=Q*C-ft*P,$=ft*D-Z*C,K=-(St*A+bt*b+$*E)*O,_t=(St*R+bt*L+$*T)*O,Ct=1-K-_t;if(K<-.04||_t<-.04||Ct<-.04)continue;let B=Math.hypot(g[vt+4]-V,g[vt+6]-tt),Gt=B>3&&Math.abs(g[vt+5]-J)<B*.6?.25:1,at=1/Math.hypot(C,D*Gt,P);at>3||s.push({A:t,B:e,i:g[vt],t:d,b:[Ct,_t,K],n:[C*at,D*Gt*at,P*at]})}}}touch(t,e){for(let n of t){let{A:s,B:r,i:o,t:a,b:c,n:l}=n,h=s.soft.T,f=r.soft.T,u=s.soft.x,m=s.soft.v,p=r.soft.x,y=r.soft.v,g=h.sa[o],d=h.sb[o],_=g*3,S=d*3,x=h.sw[o],M=1-x,v=0,w=0,A=[0,0,0];for(let T=0;T<3;T++){let C=u[_+T]*x+u[S+T]*M,D=m[_+T]*x+m[S+T]*M;for(let P=0;P<3;P++)C-=p[a[P]*3+T]*c[P],D-=y[a[P]*3+T]*c[P];v+=C*l[T],A[T]=D,w+=D*l[T]}if((v>0||w>0)&&v>0)continue;let b=h.im[g]*x,E=g===d?0:h.im[d]*M,R=b*x+E*M;for(let T=0;T<3;T++)R+=f.im[a[T]]*c[T]*c[T];if(R=1/R,s.contactsN++,r.contactsN++,w<0){let T=Math.hypot(A[0]-w*l[0],A[1]-w*l[1],A[2]-w*l[2])+1e-9,C=-w*R,D=Math.min(.35*C,T*R)/T;for(let P=0;P<3;P++){let z=C*l[P]-(A[P]-w*l[P])*D;m[_+P]+=z*b,E&&(m[S+P]+=z*E);for(let O=0;O<3;O++)y[a[O]*3+P]-=z*f.im[a[O]]*c[O]}if(w<-.6&&(!s.hit||-w>s.hit.vn)){let P=[u[_],u[_+1],u[_+2]];s.hit={vn:-w,vt:T,kind:"car",p:P,n:l,other:r},(!r.hit||-w>r.hit.vn)&&(r.hit={vn:-w,vt:T,kind:"car",p:P,n:[-l[0],-l[1],-l[2]],other:s})}}let L=Math.min(-v*.08,.001)*R;for(let T=0;T<3;T++){u[_+T]+=l[T]*L*b,E&&(u[S+T]+=l[T]*L*E);for(let C=0;C<3;C++)p[a[C]*3+T]-=l[T]*L*f.im[a[C]]*c[C]}}}pillars(t){for(let e of this.balls(t))for(let n of t.near.cyls){if(e.p[1]>n.y0+n.h+.2)continue;let s=e.p[0]-n.x,r=e.p[2]-n.z,o=Math.hypot(s,r)+1e-6,a=e.r*.85+n.r-o;if(a<=0)continue;let c=s/o,l=r/o,h=e.v[0]*c+e.v[2]*l,f=Math.max(0,Math.min(1,a*6)-h);for(let u of e.idx)t.soft.v[u*3]+=c*f,t.soft.v[u*3+2]+=l*f}}balls(t){let e=t.soft.T,n=t.soft.x,s=t.soft.v,r=(c,l)=>{let h=[0,0,0,0,0,0],f=0;for(let u of c){let m=e.m[u];f+=m;for(let p=0;p<3;p++)h[p]+=m*n[u*3+p],h[p+3]+=m*s[u*3+p]}return{idx:c,r:l,m:f,p:h.slice(0,3).map(u=>u/f),v:h.slice(3).map(u=>u/f)}},o=e.B.cab,a=c=>[...o.floor[c],...o.floor[c+1],o.belt[0][c],o.belt[1][c],o.belt[0][c+1],o.belt[1][c+1]];return[...t.spec.engine==="ev"?[]:[r(e.B.eng,.27)],r(a(0),.5),r(a(2),.5)]}cores(t,e){let n=s=>this.balls(s);for(let s of n(t))for(let r of n(e)){let o=s.p.map((m,p)=>m-r.p[p]),a=Math.hypot(...o),c=s.r+r.r-a;if(c<=0||a<1e-6)continue;let l=(()=>{let m=[o[0],o[1]*.15,o[2]],p=Math.hypot(...m)+1e-9;return m.map(y=>y/p)})(),h=l.reduce((m,p,y)=>m+p*(s.v[y]-r.v[y]),0),f=1/s.m+1/r.m,u=Math.max(0,Math.min(1,c*4)-h)/f;for(let m of s.idx)for(let p=0;p<3;p++)t.soft.v[m*3+p]+=l[p]*u/s.m;for(let m of r.idx)for(let p=0;p<3;p++)e.soft.v[m*3+p]-=l[p]*u/r.m}}};function fa(i,t,e,n=2.8,s=null){let r=i.map,o=(a,c)=>{let l=i.nearOf([a,0,c],n+1),h=r.height(a,c);for(let f of l.cyls)if(Math.hypot(a-f.x,c-f.z)<f.r+n)return!1;for(let f of l.spheres)if(Math.hypot(a-f.x,c-f.z)<f.r+n)return!1;for(let f of l.boxes){let u=a-f.x,m=c-f.z,p=Math.max(0,Math.abs(u*f.c-m*f.s)-f.hx),y=Math.max(0,Math.abs(u*f.s+m*f.c)-f.hz);if(Math.hypot(p,y)<n&&f.y-f.hy<h+2)return!1}for(let f of i.cars)if(f!==s&&Math.hypot(f.pos[0]-a,f.pos[2]-c)<n+2.8)return!1;return Math.abs(a)<r.hx-n&&Math.abs(c)<r.hz-n};for(let a=0;a<40;a+=1)for(let c=0;c<Math.max(1,a*5);c++){let l=c/Math.max(1,a*5)*Math.PI*2,h=t+Math.sin(l)*a,f=e+Math.cos(l)*a;if(o(h,f))return[h,f]}return[r.spawn.x,r.spawn.z]}var lr=Math.random,hr=(i,t,e)=>i<t?t:i>e?e:i,mh=class{constructor(t,e){this.tr=t,this.v=e,this.path=[],this.s=0,this.i=0,this.speed=0,this.crashed=!1,this.calm=0,this.stuck=0,this.lock=null}start(t,e){this.path=t,this.node=e,this.i=0,this.s=0,this.crashed=!1,this.speed=this.tr.cfg.speed*.8;let n=this.v;n.repair(),n.sleep=!1,n.parked=!1,n.rail=!0,this.pose(0)}point(t,e=[0,0,0,0]){let n=this.i,s=this.s+t,r=this.path;for(;n<r.length-2;){let h=Math.hypot(r[n+1][0]-r[n][0],r[n+1][1]-r[n][1]);if(s<=h)break;s-=h,n++}let o=r[n],a=r[n+1]||o,c=Math.hypot(a[0]-o[0],a[1]-o[1])||1,l=Math.min(1,s/c);return e[0]=o[0]+(a[0]-o[0])*l,e[1]=o[1]+(a[1]-o[1])*l,e[2]=(a[0]-o[0])/c,e[3]=(a[1]-o[1])/c,e}advance(t){this.s+=t;let e=this.path;for(;this.i<e.length-2;){let n=Math.hypot(e[this.i+1][0]-e[this.i][0],e[this.i+1][1]-e[this.i][1]);if(this.s<n)break;this.s-=n,this.i++}e.length-this.i<14&&this.tr.extend(this),this.i>40&&(e.splice(0,30),this.i-=30)}pose(t){let e=this.v,n=this.tr.map,s=this.point(e.spec.wb/2),r=s[0],o=s[1],a=this.point(0),c=n.height(a[0],a[1]),l=n.height(r,o),h=r-a[0],f=l-c,u=o-a[1],m=Math.hypot(h,f,u)||1;h/=m,f/=m,u/=m;let p=n.normal(a[0],a[1],[0,1,0]),y=p[1]*u-p[2]*f,g=p[2]*h-p[0]*u,d=p[0]*f-p[1]*h,_=Math.hypot(y,g,d)||1;y/=_,g/=_,d/=_;let S=f*d-u*g,x=u*y-h*d,M=h*g-f*y,v=Math.atan2(h,u),w=1+y+x+u;if(w>.1){let E=Math.sqrt(w)*2;e.q=[(M-f)/E,(h-d)/E,(g-S)/E,E/4]}else e.q=[0,Math.sin(v/2),0,Math.cos(v/2)];e.updR();let A=e.com;e.pos=[a[0]+S*A[1],c+x*A[1]+.01,a[1]+M*A[1]],e.v=[h*this.speed,f*this.speed,u*this.speed];let b=t?hr((v-(this.yaw??v)+Math.PI*3)%(Math.PI*2)-Math.PI,-.1,.1)/t:0;this.yaw=v,e.w=[0,b,0];for(let E of e.wheels)E.omega=this.speed/e.spec.wr,E.spin+=E.omega*t,E.comp=0,E.steer=E.i<2?hr(b*e.spec.wb/Math.max(3,this.speed),-.5,.5):0,E.contact=!0,E.slip=0}target(){let t=this.v,e=this.tr,n=e.cfg.speed*(this.k||1),s=this.point(0).slice(),r=this.point(9),o=1-(s[2]*r[2]+s[3]*r[3]);n=Math.min(n,4.5+9*Math.max(0,1-o*1.5));let a=t.pos[0],c=t.pos[2];for(let l of e.world.cars){if(l===t)continue;let h=l.pos[0]-a,f=l.pos[2]-c;if(Math.abs(h)>30||Math.abs(f)>30)continue;let u=this.point(Math.hypot(h,f)),m=Math.hypot(l.pos[0]-u[0],l.pos[2]-u[1]),p=h*s[2]+f*s[3];if(p>0&&m<2.1&&Math.abs(l.pos[1]-t.pos[1])<4){let y=p-5.4,g=Math.max(0,l.v[0]*s[2]+l.v[2]*s[3]);n=Math.min(n,y<.5?0:g+y*.8)}}return e.cfg.kind==="grid"&&(n=Math.min(n,e.gate(this))),n}step(t){let e=this.v,n=this.tr,s=n.player;if(this.crashed){e.input.throttle=0,e.input.brake=0,e.input.hand=0,e.parked=!0,this.dead+=t,this.dead>14&&s&&Math.hypot(s.pos[0]-e.pos[0],s.pos[2]-e.pos[2])>110&&n.spawn(this);return}if(this.think=(this.think||0)-t,this.think<=0){this.think=.1,this.goal=this.target();let m=!1;for(let p of n.world.cars)p!==e&&!p.rail&&(!p.sleep||Math.hypot(p.pos[0]-e.pos[0],p.pos[2]-e.pos[2])<6)&&Math.hypot(p.pos[0]-e.pos[0],p.pos[2]-e.pos[2])<8+p.speed*.25&&(m=!0);this.near=m,this.goal<.5&&s&&Math.hypot(s.pos[0]-e.pos[0],s.pos[2]-e.pos[2])<14&&(this.stuck+=.1,this.stuck>3&&(this.stuck=-4,n.world.events.push({type:"horn",pos:[...e.pos]})))}if(e.rail){this.speed+=hr(this.goal-this.speed,-7*t,2.6*t),this.speed<0&&(this.speed=0),this.advance(this.speed*t),this.pose(t),this.near&&(e.rail=!1,e.sleep=!1,e.sync(),e.rpm=1800,e.gear=2,this.calm=0);return}if(e.maxHit>.03||e.brokenCount||e.bumped){this.crashed=!0,this.dead=0,e.bumped=!1,this.lock&&(this.lock.by=null,this.lock=null);return}let r=this.point(0),o=e.pos[0]-r[0],a=e.pos[2]-r[1],c=o*r[2]+a*r[3];c>0&&this.advance(c);let l=Math.hypot(o-r[2]*c,a-r[3]*c),h=this.point(4+e.speed*.4),f=e.toLocal(h[0],e.pos[1],h[1],[0,0,0]);e.input.steer=hr(Math.atan2(f[0],f[2])*2.2,-1,1);let u=this.goal-e.fwd;e.input.throttle=u>.3?hr(u*.25,0,.6):0,e.input.brake=u<-.8&&e.fwd>.7?hr(-u*.3,0,1):0,this.goal<.3?(e.input.throttle=0,e.input.hand=e.fwd<1?1:0):e.input.hand=0,this.speed=Math.max(0,e.fwd),this.near?this.calm=0:this.calm+=t,this.calm>1&&l<.6&&e.R[4]>.8?(e.rail=!0,e.input.steer=e.input.throttle=e.input.brake=e.input.hand=0):l>6&&this.calm>3&&(this.crashed=!0,this.dead=0)}},da=class{constructor(t,e,n=1){this.world=t,this.map=t.map,this.cfg=t.map.traffic,this.player=e,this.locks={},this.drivers=[];let s=Math.max(2,Math.round(this.cfg.count*n));if(this.byCar=new Map,this.cfg.kind==="loop"){let r=this.cfg.pts,o=r.length;this.lanes=[1,-1].map(a=>{let c=[];for(let l=0;l<o;l++){let h=r[(l-1+o)%o],f=r[(l+1)%o],u=r[l],m=Math.hypot(f[0]-h[0],f[2]-h[2]),p=(f[0]-h[0])/m,y=(f[2]-h[2])/m;c.push([u[0]-a*y*this.cfg.lane,u[2]+a*p*this.cfg.lane])}return a>0?c:c.reverse()})}for(let r=0;r<s;r++){let o=ei(this.cfg.models[r%this.cfg.models.length]),a=new Gi(o);a.color=Vr[(r*5+3)%Vr.length],a.isTraffic=!0;let c=new mh(this,a);c.k=.85+r%4*.08,this.drivers.push(c),this.byCar.set(a,c),t.add(a),c.index=r,this.spawn(c,!0)}t.traffic=this}spawn(t,e){let n=this.player;t.lock&&(t.lock.by=null,t.lock=null);for(let s=0;s<40;s++){let r,o=null;if(this.cfg.kind==="loop"){let l=t.index%2,h=this.lanes[l],f=Math.floor(e&&s===0?(t.index+.5)/this.drivers.length*h.length:lr()*h.length);t.lane=h,t.at=f,r=[];for(let u=0;u<30;u++)r.push(h[(f+u)%h.length]);t.at=f+30}else{let l=this.cfg.nodes,h=Math.floor(lr()*6),f=Math.floor(lr()*6),u=[[1,0],[-1,0],[0,1],[0,-1]].filter(([y,g])=>l[h+y]!==void 0&&l[f+g]!==void 0),[m,p]=u[Math.floor(lr()*u.length)];r=this.seg(h,f,m,p,.2+lr()*.4),o={i:h+m,j:f+p,a:m,b:p}}let[a,c]=r[0];if(!(n&&Math.hypot(n.pos[0]-a,n.pos[2]-c)<(e?22:90))&&!this.world.cars.some(l=>l!==t.v&&Math.hypot(l.pos[0]-a,l.pos[2]-c)<11)){t.start(r,o);return}}t.crashed=!0,t.dead=0}seg(t,e,n,s,r=0){let o=this.cfg.nodes,a=this.cfg.lane,c=o[t]-s*a+n*11,l=o[e]+n*a+s*11,h=o[t+n]-s*a-n*11,f=o[e+s]+n*a-s*11,u=[];for(let m=r;m<1.0001;m+=1/24)u.push([c+(h-c)*m,l+(f-l)*m]);return u}extend(t){if(this.cfg.kind==="loop"){for(let p=0;p<20;p++)t.path.push(t.lane[(t.at+p)%t.lane.length]);t.at+=20;return}let e=this.cfg.nodes,{i:n,j:s,a:r,b:o}=t.node,a=[[r,o],[o,-r],[-o,r],[r,o]].filter(([p,y])=>e[n+p]!==void 0&&e[s+y]!==void 0),[c,l]=a[Math.floor(lr()*a.length)],h=this.seg(n,s,c,l),f=t.path[t.path.length-1],u=h[0],m=c===r&&l===o?[(f[0]+u[0])/2,(f[1]+u[1])/2]:[r?u[0]:f[0],r?f[1]:u[1]];t.cross={key:n+","+s,x:e[n],z:e[s],in:f};for(let p=1;p<9;p++){let y=p/9,g=1-y;t.path.push([g*g*f[0]+2*g*y*m[0]+y*y*u[0],g*g*f[1]+2*g*y*m[1]+y*y*u[1]])}t.path.push(...h),t.node={i:n+c,j:s+l,a:c,b:l}}gate(t){let e=t.v,n=t.cross;if(t.lock)if(Math.hypot(e.pos[0]-t.lock.x,e.pos[2]-t.lock.z)>15&&t.lock.in!==n?.in)t.lock.by=null,t.lock=null;else if(Math.hypot(e.pos[0]-t.lock.x,e.pos[2]-t.lock.z)>15.5&&t.passed)t.lock.by=null,t.lock=null,t.passed=!1,t.cross=null;else return Math.hypot(e.pos[0]-t.lock.x,e.pos[2]-t.lock.z)<10&&(t.passed=!0),99;if(!n||t.cross!==n)return 99;let s=Math.hypot(e.pos[0]-n.in[0],e.pos[2]-n.in[1]);if(s>22)return 99;let r=this.locks[n.key]||(this.locks[n.key]={by:null});return!r.by||r.by.crashed?(r.by=t,r.x=n.x,r.z=n.z,r.in=n.in,t.lock=r,t.passed=!1,99):s<3?0:s*.5}step(t){for(let e of this.drivers)e.step(t)}};var Nf={sport:{dash:"soft",wheel:"three",gauge:"twin",screen:"square",vents:"slat",shift:"ball",seats:"sport",main:"#33353b",seat:"#484b53",trim:"#8d9198",tex:null,liner:"#2b2c30"},super:{dash:"wedge",wheel:"flat",gauge:"digital",screen:"square",vents:"hex",shift:"buttons",seats:"bucket",main:"#26282d",seat:"#3a3d45",trim:"#5b5f68",tex:"carbon",liner:"#202125"},race:{dash:"panel",wheel:"race",gauge:"race",screen:"gps",vents:"none",shift:"tall",seats:"bucket",main:"#2e3035",seat:"#26282c",trim:"#6b7078",tex:"carbon",liner:"#8b9097",bars:!0,toggles:!0},retro:{dash:"flat",wheel:"wood",gauge:"retro",screen:"aux",vents:"round",shift:"ball",seats:"sofa",main:"#7a4a2a",seat:"#9a6238",trim:"#8a4f27",tex:"wood",liner:"#cdbf9f"},lux:{dash:"soft",wheel:"lux",gauge:"twin",screen:"wide",vents:"slat",shift:"auto",seats:"sofa",main:"#3a2a22",seat:"#c49a6c",trim:"#6a3c20",tex:"wood",liner:"#d6c8ae",glow:!0},jeep:{dash:"upright",wheel:"jeep",gauge:"jeep",screen:"square",vents:"big",shift:"twin",seats:"plain",main:"#3b3d3c",seat:"#6b6650",trim:"#6b6f70",tex:null,liner:"#a5a294",handle:!0},ev:{dash:"slim",wheel:"yoke",gauge:"slim",screen:"wide",vents:"line",shift:"none",seats:"sport",main:"#c9ccd0",seat:"#eceef0",trim:"#dcdfe2",tex:null,liner:"#dfe2e5",glow:!0},brick:{dash:"brick",wheel:"brick",gauge:"brick",screen:"none",vents:"none",shift:"none",seats:"brick",main:"#8f959b",seat:"#2453b8",trim:"#ffcf26",tex:null,liner:"#2b2c30"}},Gx={kubik:["brick",{acc:"#ffcf26"}],voltr:["ev",{acc:"#ff3b30",seat:"#b3222e",main:"#d8d6d2"}],volt:["ev",{acc:"#27c4ff"}],k92:["sport",{acc:"#e0302a"}],s15:["sport",{acc:"#27b5cc",seat:"#29545c"}],nova:["sport",{acc:"#f2c21a",seat:"#6d5f27"}],kite:["sport",{acc:"#e8761a",main:"#3d434a",trim:"#e8761a"}],aerovr:["super",{acc:"#3d8bff",seat:"#c9ccd2"}],blitz:["super",{acc:"#a4d020",seat:"#5d7420"}],zenith:["retro",{acc:"#e8761a",main:"#2f2f31",seat:"#3b3b3e",trim:"#b9bdc2",tex:"brushed",liner:"#2f2f31",wheel:"three"}],mistral:["retro",{acc:"#f0dcb0"}],lumen:["lux",{acc:"#ffc46b"}],orion:["lux",{acc:"#b26bff",main:"#2b2730",seat:"#5a2f73",trim:"#5b5f68",tex:"carbon",liner:"#34313a"}],veloce:["lux",{acc:"#ffd9a0",main:"#5a1622",seat:"#e2d2b4",trim:"#4a2a18"}],shin:["race",{acc:"#4f86ff",seat:"#2453b8"}],swift:["race",{acc:"#2fe08f",seat:"#1d7a50"}],draco:["race",{acc:"#ff4f8b",seat:"#a82f5a"}],dune:["race",{acc:"#ffb020",main:"#8b8674",trim:"#b7b09a",tex:"brushed",wheel:"jeep"}],titan:["race",{acc:"#f08c00",main:"#4a4c50",seat:"#a65f00",trim:"#a4a8ac",tex:"brushed"}],atlas:["jeep",{acc:"#c8d08a"}],bison:["jeep",{acc:"#ff8a5c",main:"#4a3529",seat:"#8a5a3c",trim:"#9a8a76",liner:"#b5a58d"}],nord:["jeep",{acc:"#ff9d2e",main:"#2f3336",seat:"#5b6166",liner:"#4a4d50"}]},ur=i=>{let[t,e]=Gx[i.id]||["sport",{acc:"#e0302a"}];return{kind:t,...Nf[t],...e}},ky=Object.keys(Nf);var ie=(i,t,e)=>i+(t-i)*e,pa=(i,t,e)=>Math.min(e,Math.max(t,i)),si={black:[.035,.037,.04],seam:[.01,.01,.012],dark:[.09,.093,.1],chrome:[.82,.84,.86],floor:[.05,.05,.055],seat:[.16,.05,.05],metal:[.34,.35,.37],tan:[.3,.26,.2],white:[.9,.9,.88],amber:[.95,.42,.05],bronze:[.42,.28,.12],skin:[.98,.66,.04],driver:[.04,.2,.62]},gh=class{constructor(){this.p=[],this.i=[],this.c=[],this.uv=[]}v(t,e,n=0,s=0){return this.p.push(t[0],t[1],t[2]),this.c.push(e[0],e[1],e[2]),this.uv.push(n,s),this.p.length/3-1}};function ri(i){let t=ii(i),[e,n,,s]=i.cab;if(i.bricks)return{x:.36,y:i.gc+.62,z:.3,eye:[.36,i.gc+.9,-.02]};let r=(t.hw-.12)*.45,o=t.shoulder(e)-.02,a=ie(e,s,.52),c=Math.max(a-.02,Math.min(e-.98,Math.max(a+.02,n-.75))),l=Math.max(Math.min(e-.62,c+.54),c+.4),h=Math.max(Math.min(e-.49,l+.13),l+.11);return{x:r,y:o,z:l,dz:h,eye:[r,Math.min(t.H-.15,o+.27),c]}}function Ff(i){let t=ii(i),e={},n=new Set(i.feats),[s,r,o,a]=i.cab,c=t.H,l=i.wr,h=(N,G)=>{var j;return(j=e[N]||(e[N]={}))[G]||(j[G]=new gh)},f=(N,G,j,et)=>{let nt=new Map,ht=N.length,Mt=G.length;for(let k=0;k<ht-1;k++)for(let ot=0;ot<Mt-1;ot++){let X=et((N[k]+N[k+1])/2,(G[ot]+G[ot+1])/2,k,ot);if(!X)continue;let it=h(X[0],X[1]),pt=X[0]+X[1]+(X[2]||""),ut=(ne,be)=>{let cn=pt+ne+"_"+be,Ge=nt.get(cn);return Ge===void 0&&(Ge=it.v(j(N[ne],G[be],ne,be),si[X[2]]||[1,1,1],ne/(ht-1),be/(Mt-1)),nt.set(cn,Ge)),Ge},It=ut(k,ot),Ut=ut(k+1,ot),Ht=ut(k+1,ot+1),Ot=ut(k,ot+1);it.i.push(It,Ut,Ht,It,Ht,Ot)}},u=(N,G,j,et,nt,ht,Mt,k,ot,X=0,it=1)=>{let pt=h(N,G),ut=si[j]||[1,1,1],It=Math.cos(X),Ut=Math.sin(X);for(let Ht=0;Ht<3;Ht++)for(let Ot of[-1,1]){let ne=(Ht+1)%3,be=(Ht+2)%3,cn=[Mt/2,k/2,ot/2],Ge=[],_e=it;for(let pn=0;pn<=_e;pn++)for(let vn=0;vn<=_e;vn++){let Ke=[0,0,0];Ke[Ht]=Ot*cn[Ht],Ke[ne]=ie(-cn[ne],cn[ne],pn/_e),Ke[be]=ie(-cn[be],cn[be],vn/_e),Ge.push(pt.v([et+Ke[0],nt+Ke[1]*It-Ke[2]*Ut,ht+Ke[1]*Ut+Ke[2]*It],ut))}for(let pn=0;pn<_e;pn++)for(let vn=0;vn<_e;vn++){let Ke=Ge[pn*(_e+1)+vn],Ki=Ge[(pn+1)*(_e+1)+vn],Qi=Ge[(pn+1)*(_e+1)+vn+1],ji=Ge[pn*(_e+1)+vn+1];Ot>0?pt.i.push(Ke,Ki,Qi,Ke,Qi,ji):pt.i.push(Ke,Qi,Ki,Ke,ji,Qi)}}},m=(N,G,j,et,nt)=>{let ht=h(N,"trim"),Mt=[et[0]-j[0],et[1]-j[1],et[2]-j[2]],k=Math.hypot(...Mt),ot=Mt.map(Ot=>Ot/k),X=Math.abs(ot[1])>.9?[1,0,0]:[0,1,0],it=[ot[1]*X[2]-ot[2]*X[1],ot[2]*X[0]-ot[0]*X[2],ot[0]*X[1]-ot[1]*X[0]],pt=Math.hypot(...it),ut=it.map(Ot=>Ot/pt),It=[ot[1]*ut[2]-ot[2]*ut[1],ot[2]*ut[0]-ot[0]*ut[2],ot[0]*ut[1]-ot[1]*ut[0]],Ut=Math.max(1,Math.round(k/.35)),Ht=[];for(let Ot=0;Ot<=Ut;Ot++)for(let ne=0;ne<6;ne++){let be=ne/6*Math.PI*2,cn=Math.cos(be)*nt,Ge=Math.sin(be)*nt;Ht.push(ht.v([0,1,2].map(_e=>j[_e]+Mt[_e]*Ot/Ut+ut[_e]*cn+It[_e]*Ge),si[G]))}for(let Ot=0;Ot<Ut;Ot++)for(let ne=0;ne<6;ne++){let be=Ht[Ot*6+ne],cn=Ht[Ot*6+(ne+1)%6],Ge=Ht[Ot*6+6+(ne+1)%6],_e=Ht[Ot*6+6+ne];ht.i.push(be,cn,Ge,be,Ge,_e)}},p=()=>{let N=[];for(let G in e)for(let j in e[G]){let et=e[G][j],nt=new ee;nt.setAttribute("position",new Xt(et.p,3)),j==="trim"&&nt.setAttribute("color",new Xt(et.c,3)),j==="glass"&&nt.setAttribute("uv",new Xt(et.uv,2)),nt.setIndex(et.i),nt.computeVertexNormals(),N.push({part:G,mat:j,geo:nt})}return N};if(i.bricks){let N=i.gc+.1,G=t.hw-i.ww-.16;u("shell","trim","dark",0,N,0,G*2,.06,t.L-.5,0,6);for(let j of[-1,1])u("shell","trim","metal",j*G*.8,N+.08,0,.09,.12,t.L-.6,0,6),u("shell","trim","black",j*.36,N+.16,-.1,.42,.14,.46),u("shell","trim","black",j*.36,N+.4,-.36,.42,.44,.1,.15);for(let j of[t.zAF,t.zAR])m("shell","metal",[-t.hw+.2,i.wr,j],[t.hw-.2,i.wr,j],.04);u("engine","trim","metal",0,N+.25,t.zAF+.1,.5,.34,.6),u("engine","trim","amber",0,N+.45,t.zAF+.1,.36,.06,.46),u("shell","trim","driver",.36,N+.42,-.2,.32,.36,.22,0,1);for(let j of[-1,1])m("shell","driver",[.36+j*.17,N+.52,-.18],[.36+j*.12,N+.42,.16],.05);{let j=h("shell","trim"),et=(ht,Mt)=>Array.from({length:17},(k,ot)=>j.v([.36+Math.cos(ot/8*Math.PI)*Mt,N+ht,-.2+Math.sin(ot/8*Math.PI)*Mt],si.skin)),nt=[et(.61,.05),et(.63,.13),et(.83,.13),et(.86,.1),et(.86,.06),et(.9,.06),et(.9,0)];for(let ht=0;ht<6;ht++)for(let Mt=0;Mt<16;Mt++)j.i.push(nt[ht][Mt],nt[ht+1][Mt+1],nt[ht][Mt+1],nt[ht][Mt],nt[ht+1][Mt],nt[ht+1][Mt+1]);for(let ht of[-1,1])u("shell","trim","black",.36+ht*.045,N+.76,-.074,.024,.032,.012);for(let ht of[-1,0,1])u("shell","trim","black",.36+ht*.035,N+.69+Math.abs(ht)*.012,-.072,.036,.013,.012)}return p()}let y=l+(i.off>1?.09:.055),g=t.zAF,d=t.zAR,_=i.off>1?.05:.085,S=N=>{let G=i.gc+(n.has("skirt")?0:.03);for(let j of[g,d]){let et=N-j;Math.abs(et)<y&&(G=Math.max(G,l+Math.sqrt(y*y-et*et)))}return G},x=N=>i.gc+(N>0?.02:.06),M=(N,G,j)=>{let et=0;N>.55&&(et-=i.tumble*((N-.55)/.45)**1.8),N>.9&&(et-=.022*((N-.9)/.1)**2);let nt=Math.min(Math.abs(G-g),Math.abs(G-d));if(j){let ht=pa((nt-y)/.35,0,1);N<.3&&(et-=_*(1-N/.3)**2*ht);let Mt=Math.exp(-(((nt-y*.8)/(y*.75))**2));et+=i.flare*Mt*pa(1.25-N*1.3,0,1)}else N<.3&&(et-=_*.9*(1-N/.3)**2);return et-=.012*Math.exp(-(((N-.62)/.05)**2)),et},v=N=>[...new Set(N.map(G=>+G.toFixed(4)))].sort((G,j)=>G-j),w=(N,G,j)=>Array.from({length:j+1},(et,nt)=>ie(N,G,nt/j)),A=[0,.1,.2,.3,.45,.57,.63,.7,.82,.92,.97,1],b=.007,E=g+y+.03,R=d-y-.03,L=s-.02,T=i.doors===4,C=T?ie(s,a,.47):0,D=T?Math.max(d+y*.75,a+.05):Math.max(d+y+.04,(s+a)/2-.5),P=[g,d].flatMap(N=>w(-1,1,14).map(G=>N+y*Math.sin(G*Math.PI/2))),z=[E,R,L,D,...T?[C]:[]],O=v([...w(R,E,34),...P,...z.flatMap(N=>[N-b,N+b])].filter(N=>N>=R-b&&N<=E+b));for(let N of[1,-1]){let G=N>0?"L":"R";f(O,A,(nt,ht)=>{let Mt=S(nt),k=t.shoulder(nt),ot=t.halfW(nt)+M(ht,nt,!0);return[N*ot,ie(Mt,k,ht),nt]},(nt,ht)=>{let Mt=z.some(X=>Math.abs(nt-X)<b*.9),k=ht<.1;if(Mt&&!k)return["shell","trim","seam"];if(k)return["shell","trim","black"];if(nt>E)return["bumperF","paint"];if(nt<R)return["bumperR","paint"];let ot=Math.min(Math.abs(nt-g),Math.abs(nt-d));return n.has("cladding")&&ot<y*.99&&ht<.2?[nt>0?"fender"+G:"shell","trim","black"]:nt>L?["fender"+G,"paint"]:nt>D?["door"+G,"paint"]:["shell","paint"]});for(let nt of[g,d])f(w(0,Math.PI,10),[0,1],(ht,Mt)=>{let k=nt-y*Math.cos(ht),ot=l+y*Math.sin(ht);return[N*(t.halfW(k)+M(0,k,!0)-Mt*(i.ww+.12)),Math.max(ot,S(k)-.001),k]},()=>["shell","trim","black"]);for(let nt of T?[C+.14,D+.16]:[D+.16]){let ht=t.shoulder(nt)-.13;u("door"+G,"trim",n.has("chrome")?"chrome":"black",N*(t.halfW(nt)+M(.82,nt,!0)+.008),ht,nt,.03,.028,.16)}let j=s-.24,et=t.shoulder(j)+.1;u("door"+G,"paint","",N*(t.hw+.05),et,j,.17,.11,.09,0,2),u("door"+G,"trim","black",N*(t.hw-.06),et-.04,j,.12,.03,.05)}let V=N=>{let G=Math.sign(N),j=Math.abs(N);if(j<=t.wf)return[N,t.frontZ(N),0,1];let et=Math.min(1,(j-t.wf)/t.rF)*Math.PI/2;return[G*(t.wf+t.rF*Math.sin(et)),t.zcF+t.rF*Math.cos(et),G*Math.sin(et),Math.cos(et)]},J=N=>{let G=Math.sign(N),j=Math.abs(N);if(j<=t.wr)return[N,t.rearZ(N),0,-1];let et=Math.min(1,(j-t.wr)/t.rR)*Math.PI/2;return[G*(t.wr+t.rR*Math.sin(et)),t.zcR-t.rR*Math.cos(et),G*Math.sin(et),-Math.cos(et)]},tt=(N,G,j,et=0)=>{let[nt,ht,Mt,k]=N,ot=M(G,ht,!1)+et,X=t.shoulder(ht),it=ie(x(j?1:-1),S(ht),0);return[nt+Mt*ot,ie(it,X,G),ht+k*ot]},vt=N=>{let G=N?t.wf:t.wr,j=N?t.rF:t.rR,et=N?V:J,nt=N?t.zcF:t.zcR,ht=N?E:R,Mt=i.feats.includes("bed")?.9:.8,k=[];for(let pt of[-1,1]){let ut=[],It=Math.max(1,Math.ceil(Math.abs(nt-ht)/.14));if(Math.abs(nt-ht)>.02&&(N?nt>ht:nt<ht))for(let Ut=0;Ut<It;Ut++){let Ht=ie(ht,nt,Ut/It);ut.push([pt*t.halfW(Ht),Ht,pt,0,pt*9])}for(let Ut=0;Ut<=6;Ut++){let Ht=pt*(G+j*(1-Ut/6));ut.push([...et(Ht),Ht])}k.push(ut)}let ot=v([...w(-G,G,14),...N?[]:[-G*Mt-b,-G*Mt+b,G*Mt-b,G*Mt+b]]).filter(pt=>Math.abs(pt)<G-.01).map(pt=>[...et(pt),pt]),X=[...k[0],...ot,...k[1].reverse()],it=N?A:v([...A,.45-.006,.45+.006]);f(w(0,X.length-1,X.length-1),it,(pt,ut)=>tt(X[Math.round(pt)],ut,N),(pt,ut)=>{let It=X[Math.floor(pt)],Ut=(It[4]+(X[Math.ceil(pt)]||It)[4])/2;if(ut<.1)return[N?"bumperF":"bumperR","trim","black"];if(N)return["bumperF","paint"];let Ht=Math.abs(Ut)<G*Mt;return Ht&&Math.abs(ut-.45)<.006?["shell","trim","seam"]:ut>.45&&Math.abs(Math.abs(Ut)-G*Mt)<b?["shell","trim","seam"]:[ut>.45&&Ht?"trunk":"bumperR","paint"]})};vt(!0),vt(!1);let ft=(N,G,j,et,nt,ht,Mt,k,ot=.008,X=6,it=2)=>f(w(G,j,X),w(et,nt,it),(pt,ut)=>tt((N?V:J)(pt),ut,N,ot),()=>[ht,Mt,k]),Z=N=>t.halfW(N)+M(1,N,!1),Q=n.has("scoop")?.02:.012,mt=(N,G)=>{let j=N>s?pa((t.zF-N)/.25,0,1):pa((N-t.zR)/.2,0,1);return t.shoulder(N)+i.crown*(1-G**4)*(.25+.75*j)+(Math.abs(G)<.42&&N>s?Q*j:0)},gt=.8,St=v([...w(-1,1,12),-gt-.008,-gt+.008,gt-.008,gt+.008,-.42,-.36,.36,.42]),bt=N=>{let G=N?s-.05:a+.05,j=v([...w(0,1,N?9:5),.03,.045,.94,.95]),et=N?V:J,nt=N?t.wf:t.wr,ht=N?t.rF:t.rR,Mt=!N&&n.has("bed"),k=(ot,X)=>{let it=et(ot*(nt+0)),pt=M(1,it[1],!1),ut=it[1]+it[3]*pt,It=ie(G,ut,X);return[ot*ie(Z(It),Z(It),1),It]};if(!Mt)f(St,j,(ot,X)=>{let[it,pt]=k(ot,X);return[it,mt(pt,ot),pt]},(ot,X)=>{let it=N?"hood":"trunk";if(X<.03)return["shell","trim","black"];if(X<.045)return["shell","trim","seam"];let pt=Math.abs(ot)<gt-.008,ut=Math.abs(Math.abs(ot)-gt)<.0085;return X>.95?[N?"bumperF":"trunk","paint"]:X>.94?["shell","trim","seam"]:ut?["shell","trim","seam"]:pt?[it,"paint"]:[N?ot>0?"fenderL":"fenderR":"shell","paint"]});else{let ot=[-1,-.88,-.87,-.5,0,.5,.87,.88,1],X=[0,.03,.035,.25,.5,.75,.95,.955,1],it=Math.max(l+.28,i.gc+.42);f(ot,X,(pt,ut)=>{let[It,Ut]=k(pt,ut),Ht=Math.abs(pt)<.875&&ut>.032&&ut<.953;return[It,Ht?it:t.shoulder(Ut)+.012,Ut]},(pt,ut)=>[ut>.955?"trunk":"shell",Math.abs(pt)<.88&&ut>.03&&ut<.955?"trim":"paint","dark"])}};if(bt(!0),bt(!1),n.has("stripes"))for(let N of[-.2,.2])f(w(N-.09,N+.09,2),w(.05,.93,8),(G,j)=>{let et=V(G*t.wf),nt=ie(s-.05,et[1]-.02,j);return[G*Z(nt),mt(nt,G)+.006,nt]},()=>["hood","trim","white"]);let $=N=>Z(N)-.035,K=t.hw*i.roofW,_t=.1,Ct=c-.035,B=N=>t.shoulder(N)+.004,Gt=(N,G)=>{let j=s-_t*N*N,et=r-_t*.6*N*N;return[N*ie($(j),K,G),ie(mt(s-.02,N)-.005,Ct+.03*(1-N*N),G)+.025*Math.sin(G*Math.PI)*(1-N*N),ie(j,et,G)+.02*Math.sin(G*Math.PI)]},at=(N,G)=>{let j=a+_t*.5*N*N,et=o+_t*.4*N*N;return[N*ie($(j),K,G),ie(n.has("bed")?B(j):mt(a,N)-.005,Ct+.03*(1-N*N),G),ie(j,et,G)-.02*Math.sin(G*Math.PI)]},xt=[-1,-.93,-.6,-.3,0,.3,.6,.93,1],lt=[0,.06,.28,.5,.72,.93,1];if(f(xt,lt,Gt,(N,G)=>Math.abs(N)<.93&&G>.06&&G<.93?["glassF","glass"]:Math.abs(N)>.93?["shell",i.open?"trim":"paint","black"]:["shell","trim","black"]),!i.open){f(xt,lt,at,(nt,ht)=>Math.abs(nt)<.9&&ht>.08&&ht<.93?["glassB","glass"]:["shell",Math.abs(nt)>.93?"paint":"trim","black"]);let N=r-_t*.6,G=o+_t*.4;f([-1,-.75,-.4,0,.4,.75,1],w(0,1,8),(nt,ht)=>{let Mt=ie(r-_t*.6*nt*nt,o+_t*.4*nt*nt,ht);return[nt*(K+.012*Math.sin(ht*Math.PI)),Ct+.03*(1-nt*nt)+.022*Math.sin(ht*Math.PI),Mt]},()=>["shell","paint"]);let j=T?.47:.62,et=v([0,.045,.16,.3,j-.025,j+.025,.7,.8,.92,1]);for(let nt of[1,-1])f(et,[0,.07,.35,.65,.92,1],(ht,Mt)=>{let k=ie(s-_t,a+_t*.5,ht),ot=ie(N,G,ht);return[nt*(ie($(k),K,Mt)+.02*Math.sin(Mt*Math.PI)),ie(B(k)-.004,Ct+.022*Math.sin(ht*Math.PI),Mt),ie(k,ot,Mt)]},(ht,Mt)=>Mt>.07&&Mt<.92&&ht>.045&&ht<(n.has("bed")?.96:.9)&&Math.abs(ht-j)>.025?[nt>0?"glassL":"glassR","glass"]:["shell",Math.abs(ht-j)<.026||Mt<.07?"trim":"paint",Mt<.07&&n.has("chrome")?"chrome":"black"])}let wt=i.gc+.02,Tt=t.hw-.12,F=Math.min(Tt,t.hw-i.ww-.12);f(w(-1,1,4),w(t.zR+.18,t.zF-.2,12),(N,G)=>[N*F,wt,G],()=>["shell","trim","floor"]);for(let N of[-1,1])f(w(t.zR+.2,t.zF-.22,12),[0,1],(G,j)=>[N*(G<s-.05&&G>a&&Math.abs(G-g)>y+.12&&(G>ri(i).eye[2]-.4||Math.abs(G-d)>y+.12)?Math.min(t.halfW(G),t.hw)-i.tumble-.05:F*.98),ie(wt,t.shoulder(G)-.07,j),G],()=>["shell","trim","floor"]);f(w(-1,1,4),[0,1],(N,G)=>[N*F,ie(wt,t.shoulder(s)-.04,G),s-.03],()=>["shell","trim","floor"]),f(w(-1,1,4),[0,1],(N,G)=>[N*F,ie(wt,t.shoulder(a)-.05,G),a+.02],()=>["shell","trim","floor"]);let I=Math.max(wt+.28,t.shoulder(0)-.42),W=ri(i).eye[2]-.07;si.salon=new Ft(ur(i).seat).toArray();for(let N of[-1,1])u("shell","trim","salon",N*Tt*.45,I,W+.12,.46,.16,.46),u("shell","trim","salon",N*Tt*.45,I+.32,W-.16,.42,.56,.1,-.2);{let N=ri(i).dz+.05,G=Math.max(N+.03,s-.17);u("shell","trim","dark",0,t.shoulder(s)-.1,(N+G)/2,Tt*1.75,.18,G-N)}{let N=ri(i);m("shell","black",[N.x,N.y,N.z],[N.x,N.y-.05,N.z+.22],.025)}i.engine==="front"?(u("engine","trim","metal",0,wt+.3,g+.12,.55,.42,.6,0,2),u("engine","trim",i.id==="zenith"?"chrome":"seat",0,wt+.53,g+.12,.42,.06,.5),u("shell","trim","dark",0,wt+.25,t.zF-.34,F*1.6,.34,.05)):i.engine==="mid"?u("engine","trim","metal",0,wt+.32,d+.18,.6,.42,.62,0,2):u("shell","trim","dark",0,wt+.3,g,F*1.6,.3,.6);let ct=t.wf+t.rF*.72,dt=i.lights,yt=(N,G,j,et)=>{for(let nt of[-1,1]){ft(!0,nt*N,nt*G,j,et,"bumperF","trim","black",.006,8,2);let ht=ie(N,G,.07),Mt=ie(N,G,.93),k=et-j;ft(!0,nt*ht,nt*Mt,j+k*.14,et-k*.14,"bumperF","lamp","",.011,8,2)}};if(dt==="slim")yt(t.wf*.55,ct,.7,.86);else if(dt==="wide")yt(t.wf*.52,ct,.6,.88);else if(dt==="square")yt(t.wf*.7,t.wf+t.rF*.5,.6,.88);else if(dt==="bar")ft(!0,-ct,ct,.8,.87,"bumperF","lamp","",.01,18,1),yt(t.wf*.75,ct,.62,.75);else for(let N of[-1,1])for(let G of i.id==="zenith"||i.id==="orion"?[.62,.9]:[.82]){let j=V(N*t.wf*G),et=.74,nt=tt(j,et,!0,.012),ht=.085;for(let[Mt,k,ot,X]of[["trim","chrome",ht*1.18,0],["lamp","",ht,.01]]){let it=h("bumperF",Mt),pt=si[k]||[1,1,1],ut=it.v([nt[0],nt[1],nt[2]+.02+X],pt),It=-1;for(let Ut=0;Ut<=14;Ut++){let Ht=Ut/14*Math.PI*2,Ot=it.v([nt[0]+Math.cos(Ht)*ot,nt[1]+Math.sin(Ht)*ot,nt[2]+X+.012],pt);It>=0&&it.i.push(ut,It,Ot),It=Ot}}}if(!n.has("noGrille")){if(i.engine==="mid")for(let N of[-1,1])ft(!0,N*t.wf*.42,N*(t.wf+t.rF*.3),.2,.52,"bumperF","trim","black",.006);else if(i.off>1&&i.doors===4){ft(!0,-t.wf*.62,t.wf*.62,.55,.9,"bumperF","trim","black",.007,10);for(let N=-3;N<=3;N++)ft(!0,N*t.wf*.17-.018,N*t.wf*.17+.018,.57,.88,"bumperF","trim",n.has("chrome")?"chrome":"metal",.014,1,1)}else ft(!0,-t.wf*.44,t.wf*.44,.64,.86,"bumperF","trim","black",.007,8);if(n.has("chrome"))for(let N of[.64,.75,.86])ft(!0,-t.wf*.46,t.wf*.46,N-.012,N+.012,"bumperF","trim","chrome",.014,8,1)}ft(!0,-t.wf*.78,t.wf*.78,.17,.44,"bumperF","trim","black",.007,10),ft(!0,-.26,.26,.47,.6,"bumperF","trim","white",.016,2,1);let Nt=t.wr+t.rR*.7;(dt==="bar"||dt==="slim")&&ft(!1,-Nt,Nt,.76,.86,(i.engine==="ev","bumperR"),"tail","",.01,18,2);for(let N of[-1,1])ft(!1,N*t.wr*(dt==="wide"?.55:.8),N*Nt,dt==="square"?.5:.64,.88,"bumperR","tail","",.009,7,2);if(ft(!1,-.26,.26,.52,.66,"trunk","trim","white",.014,2,1),ft(!1,-t.wr*.7,t.wr*.7,.1,.27,"bumperR","trim","black",.007,8),i.engine!=="ev")for(let N of i.hp>400?[-1,1]:[1])m("bumperR","metal",[N*t.wr*.6,i.gc+.09,t.zR+.2],[N*t.wr*.6,i.gc+.09,t.zR-.035],.042);let Rt=t.zR,Pt=t.shoulder(Rt+.15),Jt=(N,G,j)=>{u("trunk","trim","black",0,Pt+N,Rt+.16,G,.03,j,-.12,4);for(let et of[-1,1])u("trunk","trim","black",et*G*.32,Pt+N/2,Rt+.2,.025,N,.12),u("trunk","paint","",et*G/2,Pt+N-.02,Rt+.16,.02,.15,j*1.1)};if(n.has("wing")&&!n.has("roofspoiler")&&Jt(.17,t.hw*1.75,.22),n.has("bigwing")&&Jt(.3,t.hw*1.95,.32),n.has("lip")&&u("trunk","paint","",0,Pt+.03,Rt+.1,t.wr*1.7,.035,.16,-.25,3),n.has("roofspoiler")&&u("shell","paint","",0,c-.045,o-.1,K*1.85,.035,.28,.08,3),n.has("splitter")&&f(w(-1,1,12),[0,1],(N,G)=>{let j=V(N*(t.wf+t.rF*.6));return[j[0]+j[2]*(G*.1-.05),i.gc+.015,j[1]+j[3]*(G*.1-.05)]},()=>["bumperF","trim","black"]),n.has("scoop")&&(u("hood","paint","",0,mt(s+.45,0)+.03,s+.45,.5,.07,.42,.06,2),u("hood","trim","black",0,mt(s+.66,0)+.028,s+.665,.42,.045,.01)),n.has("roofscoop")&&(u("shell","paint","",0,c+.03,r-.22,.34,.08,.36),u("shell","trim","black",0,c+.03,r-.035,.28,.05,.01)),n.has("intake"))for(let N of[-1,1]){let G=Math.max(D-.12,d+y+.12);u("shell","trim","black",N*(t.halfW(G)+0),ie(i.gc,t.shoulder(G),.62),G,.05,.2,.3,.25)}if(n.has("flaps"))for(let N of[-1,1])for(let G of[g,d])u("shell","trim","seat",N*(t.hw-i.ww/2-.02),l*.62,G-y-.05,i.ww+.04,l*.75,.015);if(n.has("lamps"))for(let N of[-.45,-.16,.16,.45]){let G=tt(V(N),.92,!0,.05);u("bumperF","trim","black",N,G[1]+.03,G[2],.21,.2,.07),u("bumperF","lamp","",N,G[1]+.03,G[2]+.04,.16,.15,.012)}if(n.has("rack")){for(let N of[-1,1])m("shell","black",[N*K*.92,c+.05,r-.15],[N*K*.92,c+.05,o+.05],.022);for(let N=0;N<4;N++){let G=ie(r-.25,o+.15,N/3);m("shell","black",[-K*.92,c+.05,G],[K*.92,c+.05,G],.016)}}if(n.has("lightbar")){u("shell","trim","black",0,c+.06,r-.08,K*1.6,.11,.08);for(let N=-2;N<=2;N++)u("shell","lamp","",N*K*.3,c+.06,r-.035,K*.24,.075,.012)}if(n.has("cage"))for(let N of[-1,1])m("shell","metal",[N*K*.86,c-.09,W-.3],[N*F*.9,wt+.1,W-.36],.022),m("shell","metal",[N*K*.86,c-.09,W-.3],[-N*F*.8,wt+.2,W-.36],.018);if(n.has("hoops"))for(let N of[-1,1]){let G=N*Tt*.45,j=W-.3,et=t.shoulder(j),nt=null;for(let ht=0;ht<=8;ht++){let Mt=ht/8*Math.PI,k=[G+Math.cos(Mt)*.17,et-.04+Math.sin(Mt)*.24,j];nt&&m("shell","chrome",nt,k,.02),nt=k}}if(n.has("bullbar")){let N=t.zF+.06;for(let G of[-1,1])m("bumperF","dark",[G*.42,i.gc,N-.1],[G*.38,t.shoulder(t.zF)-.08,N],.032);for(let G of[.35,.75])m("bumperF","dark",[-.62,ie(i.gc,t.shoulder(t.zF),G),N],[.62,ie(i.gc,t.shoulder(t.zF),G),N],.028)}if(n.has("jets")){let N=(G,j,et,nt,ht,Mt,k)=>{let ot=h(G,"trim"),X=[];for(let it=0;it<=18;it++){let pt=it/18*Math.PI*2,ut=Math.cos(pt),It=Math.sin(pt);for(let[Ut,Ht,Ot]of[[ht*1.18,Mt,"metal"],[ht*1.18,0,"metal"],[ht,0,"chrome"],[ht*.8,Mt*.9,"dark"],[0,Mt*.9,"black"]])X.push(ot.v(k?[j+ut*Ut,et+It*Ut,nt+Ht]:[j+ut*Ut,et+Ht,nt+It*Ut],si[Ot]))}for(let it=0;it<18;it++)for(let pt=0;pt<4;pt++){let ut=X[it*5+pt],It=X[it*5+5+pt],Ut=X[it*5+6+pt],Ht=X[it*5+1+pt];ot.i.push(ut,It,Ut,ut,Ut,Ht)}};for(let[G,j]of Wr(i))N("shell",G,i.gc-.035,j,.2,.12,!1);for(let G of[-1,1])N("bumperR",G*t.wr*.42,i.gc+.22,t.zR-.03,.085,.16,!0)}let Et=(N,G,j,et,nt)=>{let ht=l*.92,Mt=h(N,"trim");for(let[k,ot,X,it]of[[ht,ht*.6,"black",.12],[ht*.6,0,"metal",.07]]){let pt=[];for(let ut=0;ut<=16;ut++){let It=ut/16*Math.PI*2;for(let[Ut,Ht]of[[k,-it],[k,it],[ot,it]]){let Ot=Math.cos(It)*Ut,ne=Math.sin(It)*Ut;pt.push(Mt.v(nt==="y"?[G+Ot,j+Ht,et+ne]:[G+Ot,j+ne,et-Ht],si[X]))}}for(let ut=0;ut<16;ut++)for(let It=0;It<2;It++){let Ut=pt[ut*3+It],Ht=pt[ut*3+3+It],Ot=pt[ut*3+4+It],ne=pt[ut*3+1+It];Mt.i.push(Ut,Ht,Ot,Ut,Ot,ne)}}};if(n.has("spareback")&&Et("trunk",0,t.shoulder(Rt)-.18,Rt-.13,"z"),n.has("spare")&&Et("shell",0,t.shoulder(Rt)+.05,ie(a,Rt,.55),"y"),n.has("livery"))for(let N of[1,-1])for(let[G,j,et]of[[.36,.44,"white"],[.47,.52,"black"]])f(O.filter(nt=>nt<=L-b&&nt>=D+b),[G,j],(nt,ht)=>[N*(t.halfW(nt)+M(ht+(nt-L)*.05,nt,!0)+.006),ie(S(nt),t.shoulder(nt),ht+(nt-L)*.05),nt],()=>[N>0?"doorL":"doorR","trim",et]);return p()}function Of(i){let t={};for(let{mat:n,geo:s}of i)(t[n]||(t[n]=[])).push(s);let e=[];for(let n in t){let s=t[n],r=0,o=0;for(let u of s)r+=u.attributes.position.count,o+=u.index.count;let a=Object.keys(s[0].attributes),c=new ee;for(let u of a){let m=s[0].attributes[u].itemSize,p=new Float32Array(r*m),y=0;for(let g of s)p.set(g.attributes[u].array,y),y+=g.attributes[u].array.length;c.setAttribute(u,new re(p,m))}let l=new Uint32Array(o),h=0,f=0;for(let u of s){let m=u.index.array;for(let p=0;p<m.length;p++)l[h+p]=m[p]+f;h+=m.length,f+=u.attributes.position.count}c.setIndex(new re(l,1)),e.push({mat:n,geo:c})}return e}function zf(i){let t=i.wr,e=i.ww,n=i.off>1,s=t*(n?.6:.72),r=[],o=[],a=[],c=(M,v,w,A)=>(r.push(M,v,w),o.push(...A),r.length/3-1),l=[.028,.028,.03],h=i.id==="shin"||i.id==="swift"||n?si.bronze:["draco","dune"].includes(i.id)?si.white:[.55,.57,.6],f=[.06,.06,.065],u=28,m=[[-e*.44,s,l],[-e/2,t*.9,l],[-e*.4,t*.985,l],[-e*.2,t,l],[e*.2,t,l],[e*.4,t*.985,l],[e/2,t*.9,l],[e*.44,s,l],[e*.45,s*1,h],[e*.42,s*.93,h],[e*.1,s*.9,f],[-e*.35,s*.9,f],[-e*.35,.02,f]],p=m.map(([M,v,w])=>Array.from({length:u+1},(A,b)=>{let E=b/u*Math.PI*2,R=n&&v>t*.97&&b%2?.965:1;return c(M,Math.cos(E)*v*R,Math.sin(E)*v*R,w)}));for(let M=0;M<m.length-1;M++)for(let v=0;v<u;v++)a.push(p[M][v],p[M][v+1],p[M+1][v+1],p[M][v],p[M+1][v+1],p[M+1][v]);let y=i.spokes;for(let M=0;M<y;M++){let v=M/y*Math.PI*2,w=y>7?.09:.16,A=e*.3,b=e*.4,E=(T,C,D)=>c(D,Math.cos(T)*C,Math.sin(T)*C,h),R=[E(v-w*2,s*.2,A),E(v+w*2,s*.2,A),E(v+w,s*.95,b),E(v-w,s*.95,b)],L=[E(v-w*2,s*.2,A-.04),E(v+w*2,s*.2,A-.04),E(v+w,s*.95,b-.05),E(v-w,s*.95,b-.05)];a.push(R[0],R[1],R[2],R[0],R[2],R[3],R[0],R[3],L[3],R[0],L[3],L[0],R[1],L[1],L[2],R[1],L[2],R[2])}let g=c(e*.36,0,0,h),d=-1;for(let M=0;M<=12;M++){let v=M/12*Math.PI*2,w=c(e*.32,Math.cos(v)*s*.24,Math.sin(v)*s*.24,h);d>=0&&a.push(g,d,w),d=w}let _=[.3,.3,.32],S=c(e*.05,0,0,_);d=-1;for(let M=0;M<=20;M++){let v=M/20*Math.PI*2,w=c(e*.05,Math.cos(v)*s*.74,Math.sin(v)*s*.74,_);d>=0&&a.push(S,d,w),d=w}let x=new ee;return x.setAttribute("position",new Xt(r,3)),x.setAttribute("color",new Xt(o,3)),x.setIndex(a),x.computeVertexNormals(),x}function kf(i){let t=ii(i),e=(r,o)=>`${((t.zF-r)*100).toFixed(0)},${((2.1-o)*100).toFixed(0)}`,n=[];for(let r=0;r<=40;r++){let o=ie(t.zF,t.zR,r/40);n.push(e(o,t.top(o)))}for(let r of[t.zAR,t.zAF]){n.push(e(r-i.wr*1.1,i.gc+.05));for(let o=0;o<=8;o++){let a=Math.PI*(1-o/8);n.push(e(r+Math.cos(a)*i.wr*1.1,i.wr+Math.sin(a)*i.wr*1.1))}n.push(e(r+i.wr*1.1,i.gc+.05))}let s=r=>`<circle cx="${((t.zF-r)*100).toFixed(0)}" cy="${((2.1-i.wr)*100).toFixed(0)}" r="${(i.wr*92).toFixed(0)}"/>`;return`<svg viewBox="-10 0 580 215" aria-hidden="true"><polygon points="${n.join(" ")}"/>${s(t.zAF)}${s(t.zAR)}</svg>`}var Wx=H,Ie=i=>new Ft(i).toArray(),xs=Ie("#33353a"),Wi=Ie("#50535a"),Rn=Ie("#b9bdc2"),Xx=Ie("#8f4f22"),Bf=Ie("#6d7278"),ga=class extends En{constructor(t,e=0,n=Math.PI*2){super(),this.f=t,this.a=e,this.b=n}getPoint(t,e=new Wx){return e.set(...this.f(this.a+(this.b-this.a)*t),0)}},ys=(i,t,e=72,n=12)=>new kr(new ga(i),e,t,n,!0),Xr=i=>t=>[Math.cos(t)*i,Math.sin(t)*i],Cn=(i,t,e,n,s=.012,r=0)=>new sn(e-t,n,s).translate((t+e)/2,0,r).rotateZ(i),Xi=(i,t=.035,e=40,n=0)=>new Be(i*1.12,i,t,e).rotateX(Math.PI/2).translate(0,0,n),Hf=(i,t,e,n,s,r)=>new sn(i,t,e).translate(n,s,r),pe=Math.PI,ma=(i,t,e=.35)=>new Dn(i,t,10,8,e).rotateZ(pe/2-e/2),Yn=(i,t,e,n=.008)=>new Be(n,n,.008,12).rotateX(pe/2).translate(i,t,e);function Vf(i){let t=ur(i),e=Ie(t.acc),n=Ie(t.seat),s=[],r=[],o=[],a=(h,f)=>{let u=h.index?h.toNonIndexed():h,m=u.attributes.position;s.push(...m.array),o.push(...u.attributes.normal.array);for(let p=0;p<m.count;p++)r.push(...f)};({three(){a(ys(Xr(.17),.016),xs),a(ma(.17,.0172,.16),e),a(Xi(.046),Wi);for(let h of[0,pe,-pe/2])a(Cn(h,.03,.165,.028),Wi),a(Cn(h,.06,.15,.008,.004,-.008),Rn);for(let h of[-1,1])a(ys(f=>[h*.169+Math.cos(f)*.003,.035+Math.sin(f)*.02],.0145,20,10),xs);a(Yn(0,0,-.019,.014),e)},flat(){a(ys(f=>{let u=Math.cos(f)*.168,m=Math.sin(f)*.16;return[u,m<-.112?-.112+(m+.112)*.12:m]},.0165,96),xs),a(ma(.161,.018,.12),e),a(Xi(.05,.035,6),Wi);for(let f of[-.12,pe+.12])a(Cn(f,.03,.165,.044),Wi),a(Cn(f,.055,.15,.006,.004,-.009),e);for(let f of[-1,1]){a(Cn(-pe/2+f*.35,.03,.115,.016),Rn);for(let[u,m]of[[.075,.01],[.098,.006],[.088,-.026]])a(Yn(f*u,m-.006,-.012,.0075),f<0?Ie("#e0302a"):Ie("#f2c21a"));a(Hf(.03,.075,.006,f*.105,.045,.03),Rn)}},race(){let h=Xr(.16);a(ys(h,.018),Ie("#2a2b2f")),a(ma(.16,.0192,.2),Ie("#ffcf26")),a(Xi(.04,.05,40,.02),Rn),a(Xi(.03,.02,24,-.008),xs);for(let f of[0,pe,-pe/2])a(Cn(f,.02,.155,.034,.006),xs),a(Yn(Math.cos(f)*.12,Math.sin(f)*.12,-.002,.009),Rn);for(let f=0;f<6;f++)a(Yn(Math.cos(f*pe/3+.5)*.034,Math.sin(f*pe/3+.5)*.034,-.002,.004),Rn);a(Yn(-.07,.022,-.004,.01),e),a(Yn(.07,.022,-.004,.01),Ie("#e0302a")),a(Yn(0,0,-.022,.018),e)},wood(){a(ys(Xr(.182),.0115,80),Xx),a(new Dn(.172,.003,6,72),Rn),a(Xi(.038,.03),Rn),a(Xi(.026,.012,32,-.02),Ie("#5a1622"));for(let h of[.12,pe-.12,-pe/2]){a(Cn(h,.02,.176,.022,.005),Rn);for(let f of[.07,.1,.13])a(Yn(Math.cos(h)*f,Math.sin(h)*f,-.001,.0065),Ie("#191a1c"))}for(let h=0;h<16;h++)a(Yn(Math.cos(h*pe/8+.2)*.182,Math.sin(h*pe/8+.2)*.182,-.0085,.003),Rn)},lux(){a(ys(Xr(.176),.0165),xs);for(let h of[0,pe])a(new Dn(.176,.0172,12,20,1.2).rotateZ(h-.6),n);a(new Be(.056,.05,.04,40).rotateX(pe/2).scale(1.2,.9,1),Ie(t.main)),a(new Dn(.02,.003,8,32).translate(0,0,-.021),Rn);for(let h of[.1,pe-.1,-pe/2-.45,-pe/2+.45])a(Cn(h,.03,.17,.026),Wi),a(Cn(h,.07,.165,.006,.004,-.008),Rn)},jeep(){a(ys(Xr(.186),.018),xs),a(new sn(.13,.095,.04),Wi),a(new sn(.06,.02,.004).translate(0,.008,-.022),Rn);for(let h of[.22,pe-.22,-.75,pe+.75])a(Cn(h,.05,.182,.032,.016),Wi);for(let h of[-1,1])a(Hf(.02,.045,.006,h*.088,.012,-.012),Bf);a(ma(.186,.0188,.1),e)},yoke(){let h=m=>{let p=Math.cos(m),y=Math.sin(m),g=.62;return[Math.sign(p)*Math.abs(p)**g*.176,Math.sign(y)*Math.abs(y)**g*.118]},f=-pe-.72,u=.72;a(new kr(new ga(h,f,u),90,.0165,12,!1),Ie("#3c3f45"));for(let m of[f,u]){let[p,y]=h(m);a(new Wn(.0165,14,10).translate(p,y,0),Ie("#3c3f45"))}a(new Be(.055,.05,.03,40).rotateX(pe/2).scale(1.35,.72,1),Ie(t.main));for(let m of[0,pe])a(Cn(m,.05,.172,.036,.014),Ie(t.main)),a(Cn(m,.075,.15,.005,.003,-.0085),e);for(let m of[-1,1])a(Yn(m*.115,0,-.013,.0085),Wi);a(Yn(0,0,-.017,.009),e)},brick(){a(new Dn(.165,.021,8,28),Ie("#2b2e33")),a(Xi(.05,.05,28),Ie("#2b2e33")),a(Xi(.03,.03,20,-.034),t.acc?e:Bf);for(let h of[pe/2,pe/2+pe*2/3,pe/2-pe*2/3])a(Cn(h,.03,.165,.045,.03),Ie("#2b2e33"))}})[t.wheel]();let l=new ee;return l.setAttribute("position",new Xt(s,3)),l.setAttribute("normal",new Xt(o,3)),l.setAttribute("color",new Xt(r,3)),l}var qr=new H;function Un(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;qr.copy(t),qr[n]=0,qr.normalize();let l=.5*o/(o+a),h=1-qr.angleTo(i)/c;return Math.sign(qr[e])===1?h*l:a/(o+a)+l+l*(1-h)}var fr=class extends sn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new H,c=new H,l=new H(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,m=h.length/6,p=new H,y=.5/s;for(let g=0,d=0;g<h.length;g+=3,d+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*y,c.y-=Math.sign(c.y)*y,c.z-=Math.sign(c.z)*y,c.normalize(),h[g+0]=l.x*Math.sign(a.x)+c.x*r,h[g+1]=l.y*Math.sign(a.y)+c.y*r,h[g+2]=l.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/m)){case 0:p.set(1,0,0),u[d+0]=Un(p,c,"z","y",r,n),u[d+1]=1-Un(p,c,"y","z",r,e);break;case 1:p.set(-1,0,0),u[d+0]=1-Un(p,c,"z","y",r,n),u[d+1]=1-Un(p,c,"y","z",r,e);break;case 2:p.set(0,1,0),u[d+0]=1-Un(p,c,"x","z",r,t),u[d+1]=Un(p,c,"z","x",r,n);break;case 3:p.set(0,-1,0),u[d+0]=1-Un(p,c,"x","z",r,t),u[d+1]=1-Un(p,c,"z","x",r,n);break;case 4:p.set(0,0,1),u[d+0]=1-Un(p,c,"x","y",r,t),u[d+1]=1-Un(p,c,"y","x",r,e);break;case 5:p.set(0,0,-1),u[d+0]=Un(p,c,"x","y",r,t),u[d+1]=1-Un(p,c,"y","x",r,e);break}}};var bi=Math.PI,Gf=bi*.78,qx=bi*2.22,Je="Rubik,sans-serif",Wf='"Russo One",Rubik,sans-serif',Yx=i=>i,yh=i=>Math.max(0,Math.min(1,i)),Yr={face:["#1b2027","#07090c"],ink:"#f2f4f5",sub:"#9fb0ba",rim:"#59616b",needle:"#ff4a35"},_h={face:["#fbf3dd","#e6d8b4"],ink:"#2a221a",sub:"#6b5a42",rim:"#cfd3d6",needle:"#c02418"},Xf={face:["#ffffff","#f4f3ee"],ink:"#17181c",sub:"#17181c",rim:"#17181c",needle:"#d3161b"};function va(i,t,e,n,s,r,o,a,c,l,h=Yx){let f=y=>Gf+(qx-Gf)*yh(y/s),u=n/104,m=i.createRadialGradient(t,e,n*.2,t,e,n);m.addColorStop(0,l.face[0]),m.addColorStop(1,l.face[1]),i.fillStyle=m,i.beginPath(),i.arc(t,e,n,0,7),i.fill(),i.lineWidth=3,i.strokeStyle=l.rim,i.stroke(),a<s&&(i.strokeStyle="#e0302a",i.lineWidth=7*u,i.beginPath(),i.arc(t,e,n-8*u,f(a),f(s)),i.stroke()),i.strokeStyle=i.fillStyle=l.ink,i.font=`600 ${15*u+1}px ${Je}`,i.textAlign="center",i.textBaseline="middle";for(let y=0;y<=s+.001;y+=r/2){let g=f(y),d=Math.abs(y/r-Math.round(y/r))<.01,_=(d?13:7)*u,S=Math.cos(g),x=Math.sin(g);i.lineWidth=d?3:1.5,i.beginPath(),i.moveTo(t+S*(n-5*u),e+x*(n-5*u)),i.lineTo(t+S*(n-5*u-_),e+x*(n-5*u-_)),i.stroke(),d&&i.fillText(h(y),t+S*(n-31*u),e+x*(n-31*u))}i.fillStyle=l.sub,i.font=`500 ${13*u+1}px ${Je}`,i.fillText(c,t,e+n*.62);let p=f(o);i.strokeStyle=l.needle,i.lineWidth=5*u,i.lineCap="round",i.beginPath(),i.moveTo(t-Math.cos(p)*14*u,e-Math.sin(p)*14*u),i.lineTo(t+Math.cos(p)*(n-16*u),e+Math.sin(p)*(n-16*u)),i.stroke(),i.lineCap="butt",i.fillStyle=l===Yr?"#20262c":l.ink,i.beginPath(),i.arc(t,e,11*u,0,7),i.fill()}var he=(i,t,e,n,s,r,o=Wf,a="center")=>{i.font=`${o===Wf?400:600} ${s}px ${o}`,i.fillStyle=r,i.textAlign=a,i.textBaseline="middle",i.fillText(t,e,n)},_s=i=>i.flight?.on?"FLY":i.reverse?"R":i.spec.engine==="ev"?"D":i.gear,xa=i=>Math.round(i.speed*3.6),xh=(i,t,e,n,s=38,r="#23282e")=>{he(i,"(P)",e-s/2,n,13,t.input.hand&&!t.flight?.on?"#ff4a35":r,Je),he(i,"(!)",e+s/2,n,13,t.engine*t.trans<.97?"#ffb020":r,Je)},qf=i=>Math.asin(Math.max(-1,Math.min(1,i.R[3]))),Zx=i=>Math.asin(Math.max(-1,Math.min(1,i.R[5]))),$x=i=>Math.round(Math.abs(i)*57.3)+"\xB0";function ya(i,t,e,n,s=104){t.spec.engine==="ev"?va(i,e,112,s,100,20,(t.thr||0)*100,90,"\u043C\u043E\u0449\u043D\u043E\u0441\u0442\u044C, %",n):va(i,e,112,s,Math.ceil(t.red/1e3),1,t.rpm/1e3,t.spec.rpm/1e3,"\u043E\u0431/\u043C\u0438\u043D \xD71000",n)}var _a=(i,t,e,n,s,r=104)=>va(i,e,112,r,s,s>260?40:20,t.speed*3.6,9999,"\u043A\u043C/\u0447",n),Yf={twin(i,t,e){i.fillStyle="#050608",i.fillRect(0,0,512,224),ya(i,t,112,Yr),_a(i,t,400,Yr,e),he(i,_s(t),256,104,40,"#fff"),xh(i,t,256,190)},retro(i,t,e){i.clearRect(0,0,512,224),ya(i,t,112,_h),_a(i,t,400,_h,e),he(i,_s(t),112,148,22,"#2a221a")},brick(i,t,e){i.fillStyle="#ffcf26",i.fillRect(0,0,512,224),ya(i,t,112,Xf),_a(i,t,400,Xf,e),he(i,_s(t),256,112,46,"#17181c")},jeep(i,t,e){i.fillStyle="#0a0c0b",i.fillRect(0,0,512,224),ya(i,t,96,Yr,90),_a(i,t,416,Yr,e,90);let n=qf(t);i.save(),i.beginPath(),i.arc(256,96,56,0,7),i.fillStyle="#1d2622",i.fill(),i.clip(),i.translate(256,96),i.fillStyle="#4c5b3a",i.fillRect(-70,18,140,80),i.rotate(n),i.fillStyle=Math.abs(n)>.5?"#ff4a35":"#f2f4f5",i.fillRect(-26,-10,52,16),i.fillRect(-17,-24,34,16),i.fillRect(-27,4,10,12),i.fillRect(17,4,10,12),i.restore(),he(i,$x(n),256,170,22,"#f2f4f5"),he(i,_s(t),256,202,24,"#c8d08a")},digital(i,t,e,n){i.fillStyle="#050608",i.fillRect(0,0,512,224);let s=yh(t.rpm/t.red),r=40;i.lineWidth=20;for(let o=0;o<r;o++){let a=bi*.85+o/r*bi*1.3;i.strokeStyle=o/r<s?o/r>t.spec.rpm/t.red-.04?"#ff3b30":n:"#1c2127",i.beginPath(),i.arc(256,128,104,a,a+bi*1.3/r*.72),i.stroke()}he(i,_s(t),256,122,84,"#fff"),he(i,Math.round(t.rpm/100)*100,256,184,20,"#9fb0ba",Je),he(i,xa(t),84,112,58,"#fff"),he(i,"\u043A\u043C/\u0447",84,156,18,"#9fb0ba",Je),he(i,"\u043C\u043E\u0442\u043E\u0440",430,70,16,"#9fb0ba",Je),he(i,Math.round(t.engine*100)+"%",430,98,30,t.engine<.97?"#ffb020":"#fff"),he(i,"\u043A\u043E\u0440\u043E\u0431\u043A\u0430",430,138,16,"#9fb0ba",Je),he(i,Math.round(t.trans*100)+"%",430,166,30,t.trans<.97?"#ffb020":"#fff")},race(i,t,e,n){i.fillStyle="#0b0d0a",i.fillRect(0,0,512,224);let s=yh(t.rpm/t.red);for(let r=0;r<10;r++){let o=s>.55+r*.043;i.fillStyle=o?r<4?"#35e06a":r<7?"#ffcf26":"#ff3b30":"#23261f",i.beginPath(),i.arc(62+r*43,26,13,0,7),i.fill()}i.fillStyle="#23261f",i.fillRect(24,54,464,26),i.fillStyle=s>t.spec.rpm/t.red?"#ff3b30":n,i.fillRect(24,54,464*s,26),he(i,_s(t),256,152,110,"#fff"),he(i,xa(t),104,142,62,"#fff"),he(i,"\u043A\u043C/\u0447",104,190,20,"#9fb0ba",Je),he(i,Math.round(t.rpm/10)*10,408,142,42,"#fff"),he(i,"\u043E\u0431/\u043C\u0438\u043D",408,190,20,"#9fb0ba",Je),xh(i,t,256,212,60,"#0b0d0a")},slim(i,t,e,n){if(i.fillStyle="#0b0e12",i.fillRect(0,0,512,224),t.flight?.on){i.save(),i.beginPath(),i.rect(140,14,232,196),i.clip(),i.translate(256,112),i.rotate(-qf(t));let r=Zx(t)*230;i.fillStyle="#2f86d6",i.fillRect(-300,-400+r,600,400),i.fillStyle="#7a5232",i.fillRect(-300,r,600,400),i.fillStyle="#fff",i.fillRect(-300,r-1.5,600,3);for(let o of[-20,-10,10,20])i.fillRect(-26,r-o/57.3*230-1,52,2);i.restore(),i.fillStyle="#ffcf26",i.fillRect(186,109,46,6),i.fillRect(280,109,46,6),i.fillRect(253,109,6,6),he(i,xa(t),70,100,52,"#fff"),he(i,"\u043A\u043C/\u0447",70,146,18,"#9fb0ba",Je),he(i,Math.round(t.flight.alt),442,100,52,"#fff"),he(i,"\u0432\u044B\u0441\u043E\u0442\u0430, \u043C",442,146,18,"#9fb0ba",Je);return}he(i,xa(t),256,92,96,"#fff"),he(i,"\u043A\u043C/\u0447",256,154,20,"#9fb0ba",Je),he(i,_s(t),70,92,54,n);let s=t.thr||0;i.fillStyle="#20262d",i.fillRect(40,188,432,14),i.fillStyle=n,i.fillRect(40,188,432*s,14),he(i,Math.round(s*100)+"%",442,92,40,"#fff"),he(i,"\u043C\u043E\u0449\u043D\u043E\u0441\u0442\u044C",442,126,16,"#9fb0ba",Je),xh(i,t,256,26)}};function Zf(i,t,e,n){i.fillStyle="#0d1116",i.fillRect(0,0,448,256),e&&i.drawImage(e,0,0,256,256),i.fillStyle="#0d1116",i.fillRect(256,0,192,256),i.fillStyle=n,i.fillRect(256,0,4,256),he(i,t.spec.name,352,28,20,"#fff",Je);let s=t.wheels;i.fillStyle="#39424c",i.fillRect(326,62,52,104),i.fillStyle="#0d1116",i.fillRect(332,92,40,40);for(let r of s)i.fillStyle=r.attached?"#7fe0a0":"#ff4a35",i.fillRect(r.x>0?312:380,r.z>0?68:134,12,26);he(i,"\u043C\u043E\u0442\u043E\u0440 "+Math.round(t.engine*100)+"%",352,194,18,t.engine<.97?"#ffb020":"#c7d2da",Je),he(i,"\u043A\u043E\u043B\u0451\u0441\u0430 "+s.filter(r=>r.attached).length+" \u0438\u0437 4",352,224,18,"#c7d2da",Je)}function $f(i,t){i.clearRect(0,0,448,150);let e=(s,r,o)=>{va(i,s,75,68,100,50,r*100,999,o,_h)};e(75,t.engine,"\u043C\u043E\u0442\u043E\u0440"),e(373,t.trans,"\u043A\u043E\u0440\u043E\u0431\u043A\u0430"),i.fillStyle="#f3e9cf",i.beginPath(),i.arc(224,75,68,0,7),i.fill(),i.strokeStyle="#cfd3d6",i.lineWidth=3,i.stroke();let n=t.yaw;for(let[s,r]of[["\u0421",0],["\u0417",bi/2],["\u042E",bi],["\u0412",-bi/2]]){let o=-bi/2-(r-n);he(i,s,224+Math.cos(o)*48,75+Math.sin(o)*48,20,s==="\u0421"?"#c02418":"#2a221a")}i.fillStyle="#c02418",i.beginPath(),i.moveTo(224,42),i.lineTo(233,78),i.lineTo(215,78),i.fill()}var Pe=Math.PI,Zr=(i,t,e)=>i+(t-i)*e,Xe=i=>new Ft(i).toArray(),qi=(i,t)=>i.map(e=>Math.min(1,e*t)),hn=[.012,.012,.014],xe=[.5,.51,.53],wi=[.03,.031,.034];function Jx(i){let t=[],e=[],n=[],s=[];for(let[a,c]of i){let l=a.index?a.toNonIndexed():a,h=l.attributes.position,f=l.attributes.normal;for(let u=0;u<h.count;u+=3){let m=0,p=0,y=0;for(let g=u;g<u+3;g++)m+=Math.abs(f.getX(g)),p+=Math.abs(f.getY(g)),y+=Math.abs(f.getZ(g));for(let g=u;g<u+3;g++){let d=h.getX(g),_=h.getY(g),S=h.getZ(g);t.push(d,_,S),n.push(f.getX(g),f.getY(g),f.getZ(g)),e.push(...c),m>p&&m>y?s.push(S,_):p>y?s.push(d,S):s.push(d,_)}}a.dispose()}let r=new ee,o=(a,c)=>new Xt(a,c);return r.setAttribute("position",o(t,3)),r.setAttribute("normal",o(n,3)),r.setAttribute("color",o(e,3)),r.setAttribute("uv",o(s,2)),r}var jt=(i,t,e,n,s,r,o=0,a=.02)=>new fr(i,t,e,2,Math.min(a,i/2.1,t/2.1,e/2.1)).rotateX(o).translate(n,s,r),Yi=(i,t,e,n,s,r,o=0)=>new sn(i,t,e).rotateX(o).translate(n,s,r),Se=(i,t,e,n,s,r,o=0,a=20)=>new Be(i,t,e,a).rotateX(o).translate(n,s,r),$r=(i,t,e,n,s,r=0)=>new Dn(i,t,8,36).rotateX(r).translate(e,n,s),Nn=(i,t,e)=>{let n=new H(...i),s=new H(...t).sub(n),r=new Be(e,e,s.length(),12);return r.applyQuaternion(new en().setFromUnitVectors(new H(0,1,0),s.clone().normalize())),r.translate(n.x+s.x/2,n.y+s.y/2,n.z+s.z/2)};function vs(i,t,e,n){let s=[],r=[],o=e-t;for(let c=0;c<=i;c++)for(let l=t;l<=e;l++)s.push(...n(c/i,l));for(let c=0;c<i;c++)for(let l=0;l<o;l++){let h=c*(o+1)+l;r.push(h,h+1,h+o+2,h,h+o+2,h+o+1)}let a=new ee;return a.setAttribute("position",new Xt(s,3)),a.setIndex(r),a.computeVertexNormals(),a}var vh={};function Jf(i){if(vh[i])return vh[i];let t=document.createElement("canvas"),e=t.width=t.height=128,n=t.getContext("2d"),s=8,r=7,o=()=>(r=r*16807%2147483647)/2147483647;if(i==="carbon"){for(let l=0;l<8;l++)for(let h=0;h<8;h++){let f=(h+l)%4<2,u=n.createLinearGradient(h*16,l*16,h*16+(f?16:0),l*16+(f?0:16));u.addColorStop(0,f?"#8a8a8a":"#4a4a4a"),u.addColorStop(.5,f?"#e0e0e0":"#6e6e6e"),u.addColorStop(1,f?"#8a8a8a":"#4a4a4a"),n.fillStyle=u,n.fillRect(h*16,l*16,16,16)}s=22}else if(i==="wood"){n.fillStyle="#d8d8d8",n.fillRect(0,0,e,e);for(let c=0;c<70;c++){let l=o()*e,h=1+Math.floor(o()*2);n.strokeStyle=`rgba(${o()<.7?"40,20,8":"255,240,215"},${.12+o()*.3})`,n.lineWidth=.5+o()*2;for(let f of[-e,0,e]){n.beginPath();for(let u=0;u<=e;u+=8)n.lineTo(u,l+f+Math.sin(u/e*Pe*2*h+c)*3);n.stroke()}}s=5}else if(i==="brushed"){n.fillStyle="#d0d0d0",n.fillRect(0,0,e,e);for(let c=0;c<260;c++)n.fillStyle=`rgba(${o()<.5?"0,0,0":"255,255,255"},${o()*.16})`,n.fillRect(0,o()*e,e,1);s=7}else{n.fillStyle="#ececec",n.fillRect(0,0,e,e);for(let c=0;c<1100;c++){let l=o()*e,h=o()*e,f=2+o()*3;n.strokeStyle=`rgba(0,0,0,${.03+o()*.05})`;for(let u of[-e,0,e])for(let m of[-e,0,e])l+u<-6||l+u>e+6||h+m<-6||h+m>e+6||(n.beginPath(),n.arc(l+u,h+m,f,0,7),n.stroke())}s=14}let a=new Ln(t);return a.wrapS=a.wrapT=Oi,a.repeat.set(s,s),a.anisotropy=4,a.colorSpace=De,vh[i]=a}var Kx={soft:[[.08,-.035],[.49,.004],[.82,.004],[.95,-.012],[null,-.04,.004],[null,-.1,0],[null,-.125,.03],[null,-.2,.025],[null,-.3,.06],[null,-.42,.2]],wedge:[[.08,-.035],[.45,-.004],[.8,.004],[.96,-.006],[null,-.02,-.006],[null,-.075,.035],[null,-.082,.02],[null,-.19,.06],[null,-.3,.1],[null,-.42,.22]],panel:[[.08,-.03],[.5,0],[.85,0],[.97,-.002],[null,-.012,0],[null,-.15,.03],[null,-.215,.045],[null,-.225,.06],[null,-.23,.12],[null,-.24,.2]],flat:[[.08,-.03],[.5,.004],[.9,.004],[.99,-.004],[null,-.03,-.008],[null,-.155,-.008],[null,-.175,.006],[null,-.2,.05],[null,-.27,.12],[null,-.36,.22]],upright:[[.08,-.03],[.5,0],[.86,0],[.98,-.008],[null,-.035,-.006],[null,-.16,-.006],[null,-.18,.012],[null,-.29,.012],[null,-.32,.04],[null,-.44,.2]],slim:[[.08,-.035],[.5,-.006],[.85,-.008],[.97,-.018],[null,-.03,-.004],[null,-.062,0],[null,-.074,.02],[null,-.09,.09],[null,-.14,.16],[null,-.24,.24]]},Ma=class{constructor(t,e){let n=t.spec,s=this.T=ur(n),r=ii(n),[o,a,c,l]=n.cab,h=ri(n),f=r.shoulder(o),u=r.hw-.1,m=this.root=new Oe,p=[],y=[],g=[],d=[],_=[],S=s.dash==="brick",x=Xe(s.main),M=Xe(s.seat),v=Xe(s.trim),w=Xe(s.acc),A=qi(x,.55);this.v=t,this.own=[],this.t=0,this.map=e,this.live=[];let b=S?h.z+.075:h.dz,E=o-b,R=S?h.y+.12:f+.035,L=(ft,Z,Q,mt,gt,St,bt,$,K,_t)=>{let Ct=document.createElement("canvas");Ct.width=bt,Ct.height=$;let B=new Ln(Ct);B.colorSpace=De;let Gt=new se(new rn(ft,Z),new Ue({map:B,transparent:!!_t,alphaTest:_t?.4:0}));Gt.rotation.set(-St,Pe,0,"YXZ"),Gt.position.set(Q,mt,gt),m.add(Gt),this.own.push(Gt.material,Gt.geometry,B);let at=Ct.getContext("2d");this.live.push(()=>{K(at),B.needsUpdate=!0})};if(S)this.bricks(h,r,n,b,d,w);else{let ft=Kx[s.dash].map(([at,xt,lt])=>[at===null?b+lt:o-E*at,xt]),Z=Math.min(u,r.halfW(o-.2)-.05),Q=at=>.05*at*at,mt=(at,xt)=>{let lt=at*2-1,[wt,Tt]=ft[xt];return[lt*Z,f+Tt-.012*lt*lt,wt+(xt>2?Q(lt):0)]},gt=at=>{for(let xt=4;xt<9;xt++)if(at<=ft[xt][1]&&at>=ft[xt+1][1])return Zr(ft[xt][0],ft[xt+1][0],(ft[xt][1]-at)/(ft[xt][1]-ft[xt+1][1]));return b},St=(at,xt,lt,wt=-1,Tt=1)=>vs(20,0,1,(F,I)=>{let W=Zr(wt,Tt,F),ct=I?xt:at;return[W*Z,f+ct-.012*W*W,gt(ct)+Q(W)-lt]});p.push([vs(20,0,5,mt),x],[vs(20,5,9,mt),A]);let bt={soft:[-.052,-.098],wedge:[-.024,-.07],panel:[-.016,-.148],flat:[-.034,-.152],upright:[-.04,-.155],slim:[-.032,-.06]}[s.dash];if(g.push([St(bt[0],bt[1],.004),v]),s.dash!=="panel"&&y.push([St(bt[1]-.002,bt[1]-.01,.006),s.kind==="super"?w:xe]),s.glow&&_.push([St(bt[1]-.012,bt[1]-.019,.007),w]),s.dash!=="panel")for(let at=0;at<90;at++){let xt=at/89*1.94-.97;p.push([Yi(Z*.013,.0022,.0022,xt*Z,f+ft[3][1]-.012*xt*xt+.0065,ft[3][0]+Q(xt)+.012),w])}let $=at=>Q(at/Z),K=[h.x+.29,.31,-.02,-h.x-.26].filter((at,xt)=>(xt===0||xt===3)&&Math.abs(at)<u-.09),_t=(bt[0]+bt[1])/2;for(let at of s.vents==="round"?[...K,-h.x+.02]:K){let xt=f+_t,lt=gt(_t)+$(at);if(s.vents==="slat"){d.push([jt(.13,.066,.02,at,xt,lt+.004,0,.012),wi]);for(let wt=-1;wt<=1;wt++)y.push([jt(.112,.005,.024,at,xt+wt*.017,lt-.002,.4,.002),qi(xe,.45)])}else if(s.vents==="round"){d.push([Se(.04,.04,.02,at,xt,lt,Pe/2,28),hn]),y.push([$r(.042,.006,at,xt,lt-.01),xe]);for(let wt=-1;wt<=1;wt++)y.push([Yi(.07-Math.abs(wt)*.012,.004,.014,at,xt+wt*.02,lt-.008),xe])}else if(s.vents==="hex"){d.push([Se(.045,.052,.03,at,xt-.004,lt-.004,Pe/2,6),hn]),y.push([new Dn(.047,.004,6,6).rotateZ(Pe/6).translate(at,xt-.004,lt-.018),w]);for(let wt=-1;wt<=1;wt++)y.push([Yi(.064,.004,.01,at,xt-.004+wt*.018,lt-.016),qi(xe,.5)])}else if(s.vents==="big"){d.push([jt(.13,.105,.04,at,xt,lt-.004,0,.01),wi]);for(let wt=-1;wt<=1;wt++)d.push([jt(.108,.012,.03,at,xt+wt*.028,lt-.016,.3,.003),qi(xe,.25)]);y.push([jt(.02,.03,.012,at,xt,lt-.034,0,.004),w])}}if(s.vents==="line"&&d.push([St(-.036,-.046,.007,-.97,.97),hn]),s.gauge==="retro")for(let at of[1,-1]){let xt=h.x+at*.0928;p.push([Se(.077,.082,.1,xt,R+.012,b+.05,Pe/2,32),x]),y.push([$r(.07,.0065,xt,R+.018,b-.012,-.18),xe])}else if(s.gauge==="slim")d.push([jt(.35,.115,.012,h.x,R+.033,b-.002,.18,.02),hn],[Yi(.06,.08,.02,h.x,f+.005,b+.02),wi]);else if(s.gauge==="race"){d.push([jt(.32,.158,.03,h.x,R+.016,b+.008,.18,.012),wi]);for(let at of[-1,1])for(let xt of[-1,1])y.push([Se(.005,.005,.006,h.x+at*.151,R+.018+xt*.069,b-.012+xt*.012,Pe/2+.18,6),xe])}else{let at=s.gauge==="jeep"?.36:.35;if(d.push([jt(at,.16,.02,h.x,R+.016,b+.004,.18,.02),hn]),s.gauge==="jeep")p.push([jt(.4,.022,.13,h.x,R+.105,b+.02,.05,.01),x],[jt(.022,.17,.12,h.x+.189,R+.02,b+.03,0,.01),x],[jt(.022,.17,.12,h.x-.189,R+.02,b+.03,0,.01),x]);else{let xt=new Be(.19,.2,.15,24,1,!0,-Pe/2,Pe).rotateX(Pe/2).scale(1,.55,1).translate(h.x,R-.02,b+.055);xt.computeVertexNormals(),p.push([xt,x],[new Dn(.19,.012,8,24,Pe).scale(1,.55,1).translate(h.x,R-.02,b-.02),s.kind==="super"?w:qi(x,1.5)])}}this.middle(s,n,h,f,b,gt,{soft:p,metal:y,trim:g,gloss:d,glow:_},{M:x,LOW:A,SE:M,TR:v,AC:w});let Ct=o-.06,B=l+.1,Gt=[[.03,.012],[.075,.012],[.1,-.03],[.105,-.17],[.075,-.2],[.09,-.36],[.12,-.5]];for(let at of[1,-1]){let xt=(F,I)=>{let W=Zr(Ct,B,F),[ct,dt]=Gt[I];return[at*(Math.min(r.halfW(W),r.hw)-n.tumble-ct),Math.max(n.gc+.05,r.shoulder(W)+dt),W]},lt=(F,I)=>at*(Math.min(r.halfW(F),r.hw)-n.tumble-I),wt=s.kind==="race";p.push([vs(14,0,2,xt),x],[vs(14,4,6,xt),A]),(wt?g:p).push([vs(14,2,4,xt),wt?v:M]);let Tt=h.eye[2];if(wt)d.push([Nn([lt(Tt+.45,.125),r.shoulder(Tt)-.1,Tt+.45],[lt(Tt+.2,.125),r.shoulder(Tt)-.1,Tt+.2],.012),w]);else{p.push([jt(.07,.045,.46,lt(Tt,.125),r.shoulder(Tt)-.2,Tt+.14,0,.018),x]);let F=Math.min(o-.6,Tt+.35);y.push([jt(.012,.022,.12,lt(F,.115),r.shoulder(F)-.075,F,0,.005),xe]);for(let I=0;I<3;I++)d.push([jt(.02,.008,.022,lt(Tt,.13),r.shoulder(Tt)-.176,Tt+.2+I*.03,0,.003),hn])}s.glow&&_.push([vs(14,0,1,(F,I)=>{let W=Zr(Ct-.05,B,F);return[lt(W,.102),r.shoulder(W)-.034-I*.006,W]}),w]),s.vents!=="line"&&!wt&&d.push([Se(.055,.055,.01,0,0,0,0,24).rotateZ(Pe/2).translate(lt(o-.38,.098),r.shoulder(o-.38)-.36,o-.38),wi])}if(this.seats(s,n,r,h,p,y,d,{M:x,SE:M,AC:w,LOW:A}),!n.open&&s.kind!=="race")for(let at of[1,-1])p.push([jt(.36,.014,.13,at*.29,r.H-.075,a-.07,.12,.006),qi(Xe(s.liner),1.2)]);if(s.bars)for(let at of[1,-1])d.push([Nn([at*(r.hw*n.roofW-.07),r.H-.05,a-.03],[at*(Math.min(r.halfW(o),r.hw)-n.tumble-.12),f-.06,o-.14],.019),w]);if(s.bars&&d.push([Nn([-(r.hw*n.roofW-.06),r.H-.05,a-.03],[r.hw*n.roofW-.06,r.H-.05,a-.03],.019),w]),s.handle){let at=-h.x,xt=f-.098,lt=gt(-.1)-.045;d.push([Nn([at-.13,xt,lt],[at+.13,xt,lt],.014),wi]);for(let wt of[-1,1])y.push([Nn([at+wt*.125,xt,lt],[at+wt*.125,xt,lt+.06],.012),xe])}}this.max=Math.ceil(t.vtop*3.6/40)*40+20;let T=s.gauge==="slim",C=T?.32:s.gauge==="race"?.29:.33;if(L(C,T?.1:C*224/512,h.x,R+(T?.035:.018),b-(s.gauge==="race"?.0085:.0125),.18,512,224,ft=>Yf[s.gauge](ft,t,this.max,s.acc),s.gauge==="retro"),S&&d.push([jt(.35,.17,.03,h.x,R+.016,b+.007,.18,.008),w]),s.screen==="square"||s.screen==="gps"&&e){let ft=s.screen==="gps"?.13:.17,Z=f+(s.screen==="gps"?.045:-.02),Q=b-.042;L(ft,ft,0,Z,Q,.12,256,256,mt=>e&&mt.drawImage(e,0,0,256,256)),d.push([jt(ft+.026,ft+.026,.022,0,Z,Q+.0135,.12,.01),hn]),s.screen==="gps"&&y.push([Se(.007,.007,.08,0,f-.03,Q+.04,.4),xe])}else if(s.screen==="wide"){let Z=.1657142857142857,Q=f+(s.kind==="ev"?-.015:0),mt=b-.05,gt=-.03;L(.29,Z,gt,Q,mt,.12,448,256,St=>Zf(St,t,e,s.acc)),d.push([jt(.29+.02,Z+.02,.014,gt,Q,mt+.0095,.12,.006),hn])}else if(s.screen==="aux"){let Z=.09040178571428571,Q=f-.094,mt=b-.02;for(let gt of[-1,0,1])y.push([$r(68/448*.27+.002,.004,gt*149/448*.27,Q,mt),xe]);L(.27,Z,0,Q,mt-.001,0,448,150,gt=>$f(gt,t),!0)}let D=S?h.eye[2]+.42:Math.max(h.eye[2]+.42,Zr(a,o,.22)),P=Math.min(r.H-.1,h.eye[1]+.13),z=S?-.02:0;this.rt=new Gn(360,110,{samples:0}),this.rt.texture.wrapS=Oi,this.rt.texture.repeat.x=-1,this.rt.texture.offset.x=1;let O=new se(new rn(.215,.062),new Ue({map:this.rt.texture,color:14541798})),V=Math.atan2(h.eye[0]-z,D-h.eye[2])*.6;O.rotation.set(.1,Pe-V,0,"YXZ"),O.position.set(z+Math.sin(V)*.014,P,D-.0145*Math.cos(V)),m.add(O),this.own.push(O.material,O.geometry,this.rt),d.push([jt(.235,.078,.026,0,0,0,0,s.kind==="race"?.004:.03).rotateY(-V).translate(z,P,D),s.kind==="retro"?xe:hn],[jt(.014,.08,.014,z,P+.055,D+.02,.4,.004),hn]),this.mc=new Fe(17,3.3,.5,700),this.mp=[z,P,r.zR-.1];let J=ft=>new Re({vertexColors:!0,side:ae,...ft}),tt=Jf("leather"),vt=s.tex&&Jf(s.tex);for(let[ft,Z]of[[p,J({roughness:.78,envMapIntensity:.6,map:tt})],[y,J({roughness:.28,metalness:.6})],[g,J({roughness:s.tex==="wood"?.3:s.tex==="brushed"?.45:.35,metalness:s.tex==="brushed"?.55:.1,map:vt||null})],[d,J({roughness:.32,envMapIntensity:.8})],[_,new Ue({vertexColors:!0,side:ae})]]){if(this.own.push(Z),!ft.length)continue;let Q=Jx(ft),mt=new se(Q,Z);mt.frustumCulled=!1,mt.receiveShadow=!0,m.add(mt),this.own.push(Q)}this.liner=new Re({color:s.liner,roughness:.95,side:ae,envMapIntensity:.5}),this.own.push(this.liner),this.draw()}middle(t,e,n,s,r,o,a,c){let l=e.gc+.04,h=Math.max(l+.2,s-.42),{soft:f,metal:u,trim:m,gloss:p,glow:y}=a,{M:g,LOW:d,SE:_,TR:S,AC:x}=c,M=t.kind==="race",v=t.kind==="ev",w=(L,T,C,D=.014)=>{p.push([Se(D,D*1.1,.022,L,T,C-.008,Pe/2),wi]),u.push([$r(D*1.05,.0018,L,T,C-.018),xe])};if(M)m.push([Yi(.2,.012,.8,0,h-.04,r-.34),S]),f.push([Yi(.16,h-l-.04,.8,0,(h+l)/2-.02,r-.34),d]);else{f.push([jt(.24,h-l,.95,0,(h+l)/2,r-.36,0,.03),v?g:d]),m.push([jt(.2,.012,.44,0,h+.004,r-.27,0,.004),S]),f.push([jt(.2,.09,.3,0,h+.05,r-.72,0,.03),_]);for(let L of[-.42,-.5])p.push([Se(.036,.036,.008,(L<-.45,1*-.045),h+.012,r+L,0,28),hn]),u.push([$r(.037,.003,-.045,h+.016,r+L,Pe/2),xe])}let A=s-(t.screen==="aux"?.2:.165),b=o(A-s);if(t.toggles){let L=s-.105,T=o(-.105)-.008;for(let C=0;C<7;C++){let D=-.105+C*.035;u.push([Se(.008,.008,.006,D,L,T,Pe/2,6),xe],[Nn([D,L,T],[D,L+(C%3?.018:-.018),T-.02],.0032),xe]),y.push([Se(.0045,.0045,.004,D,L+.034,T,Pe/2,12),C%3?Xe("#35e06a"):Xe("#ff3b30")])}p.push([Se(.014,.016,.02,-.15,L,T-.004,Pe/2),Xe("#e0302a")],[Yi(.05,.04,.004,.155,L,T+.004),Xe("#ffcf26")]),u.push([Se(.01,.01,.018,.155,L,T-.004,Pe/2),xe])}else if(t.kind==="super"){for(let L of[-1,1])for(let T=0;T<4;T++)p.push([Se(.014,.016,.012,L*.045,h+.014,r-.12-T*.05,0,6),T===0?x:wi]);p.push([jt(.035,.03,.05,0,h+.02,r-.34,.3,.006),Xe("#e0302a")])}else if(!v&&t.screen!=="aux"){for(let L of[-.07,0,.07])w(L,A-.045,o(A-s-.045),.018);for(let L=0;L<5;L++)p.push([jt(.03,.014,.01,-.072+L*.036,A-.005,b-.002,0,.003),L===2?x:wi])}let E=(L,T,C,D)=>f.push([new Bi(D,C,16).translate(L,h+C/2,T),d]),R=r-.2;if(t.shift==="ball")E(0,R,.1,.055),u.push([Se(.007,.009,.13,0,h+.12,R),xe]),t.kind==="retro"?m.push([new Wn(.028,20,14).translate(0,h+.19,R),S]):p.push([new Wn(.03,20,14).translate(0,h+.19,R),hn],[Se(.02,.02,.004,0,h+.22,R),x]),f.push([jt(.035,.035,.24,.07,h+.05,r-.36,.18,.015),g]);else if(t.shift==="auto")u.push([Se(.01,.014,.09,0,h+.05,R),xe]),f.push([jt(.05,.05,.1,0,h+.11,R-.01,.1,.02),g]),m.push([jt(.036,.008,.08,0,h+.137,R-.01,.1,.004),S]),u.push([Se(.024,.027,.018,.055,h+.018,R-.13),xe]);else if(t.shift==="tall")u.push([Nn([.03,h-.03,R],[.03,h+.27,R-.02],.009),xe]),p.push([new Wn(.03,20,14).translate(.03,h+.29,R-.02),hn]),u.push([Nn([-.055,h-.03,R+.03],[-.055,h+.18,R-.01],.01),xe]),f.push([Nn([-.055,h+.16,R-.006],[-.055,h+.31,R-.035],.017),x]);else if(t.shift==="twin")for(let[L,T,C]of[[.035,.22,R],[-.055,.13,R-.03]])E(L,C,.09,.045),u.push([Nn([L,h+.05,C],[L,h+T-.02,C-.02],.008),xe]),p.push([Se(.024,.02,.045,L,h+T,C-.022),hn]),u.push([Se(.018,.018,.004,L,h+T+.024,C-.022),L>0?xe:x]);t.kind==="race"&&!e.open&&(p.push([Se(.05,.05,.26,-n.x,l+.08,r-.12,0,24).rotateZ(0),Xe("#d3161b")]),u.push([Se(.02,.03,.05,-n.x,l+.235,r-.12),xe]))}seats(t,e,n,s,r,o,a,{M:c,SE:l,AC:h,LOW:f}){for(let u of[s.x,-s.x]){let m=s.eye[2]-.06,p=Math.max(e.gc+.34,n.shoulder(0)-.38,s.eye[1]-.68),y=u<0,g=m-.17,d=t.seats==="sofa",_=t.seats==="bucket";if(r.push([jt(d?.54:.44,.15,.5,u,p,m+.2,-.08,.05),l],[jt(.44,.6,.13,u,p+.32,g,-.2,.05),l]),d)for(let S=-2;S<=2;S++)r.push([jt(.075,.02,.44,u+S*.09,p+.074,m+.2,-.08,.01),qi(l,1.12)],[jt(.075,.52,.02,u+S*.082,p+.33,g+.067,-.2,.01),qi(l,1.12)]);else for(let S of[-1,1]){let x=_?.26:.19;r.push([jt(.09,x,.46,u+S*.225,p+.03,m+.18,-.08,.04),c],[jt(.09,_?.66:.5,_?.24:.19,u+S*.21,p+(_?.34:.28),g+.04,-.2,.04),c]);for(let M=0;M<12;M++)r.push([Yi(.003,.003,.018,u+S*.176,p+.082+(M-5.5)*.0028,m+0+M*.036,-.08),h])}if(_){if(y){r.push([jt(.32,.24,.1,u,p+.72,g-.1,-.15,.05),c]);for(let S of[-1,1])a.push([jt(.06,.035,.12,u+S*.09,p+.62,g-.075,0,.01),hn],[jt(.05,.6,.008,u+S*.09,p+.32,g+.08,-.2,.003),h],[jt(.05,.008,.3,u+S*.12,p+.09,m+.12,-.08,.003),h]);o.push([Se(.032,.032,.02,u,p+.12,m+.1,Pe/2-.4,24),xe])}}else if(y){r.push([jt(.26,.17,.1,u,p+.7,g-.09,-.15,.04),d?l:c]);for(let S of[-1,1])o.push([jt(.012,.1,.012,u+S*.05,p+.61,g-.075,-.15,.004),xe])}}}bricks(t,e,n,s,r,o){let l=Xe("#8f959b"),h=Xe("#2b2e33"),f=Xe("#2453b8"),u=Xe("#ffcf26"),m=Xe("#d3161b"),p=Xe("#19a56b"),y=Xe("#f4f3ee"),g=(M,v,w,A,b,E,R=.096,L=!0)=>{if(r.push([jt(M*.08-.0015,R-.0015,v*.08-.0015,w,A+R/2,b,0,.004),E]),L)for(let T=0;T<M;T++)for(let C=0;C<v;C++)r.push([Se(.08*.3,.08*.3,.018,w+(T-(M-1)/2)*.08,A+R+.008,b+(C-(v-1)/2)*.08,0,16),E])},d=t.y-.14,_=s+.088,S=Math.floor((e.hw-.2)/.08);for(let M=0;M<2;M++)for(let v=-S+1+(M?1:0);v<S;v+=4){let w=M?[l,l,h][Math.abs(v)%3]:h;g(Math.min(4,S-v),2,(v+Math.min(4,S-v)/2)*.08,d+M*.096,_,w,.096,M===1)}g(2,1,-.32,d+2*.096,_,p),g(1,1,-.32,d+3*.096,_,u),g(2,1,-.04,d+2*.096,_,m,.096/3+.004),g(1,1,0,d+2*.096+.036,_,y,.096/3);for(let[M,v]of[[-.12,m],[-.04,u],[.04,p]])r.push([Se(.08*.32,.08*.32,.02,M,d+.096*1.5,_-.08-.008,Pe/2,20),v]);let x=n.gc+.12;for(let M=0;M<2;M++)g(2,6,0,x+M*.096,.02,M?l:h,.096,M===1);r.push([Nn([0,x+2*.096,.12],[0,x+2*.096+.15,.09],.012),h],[new Wn(.03,16,12).translate(0,x+2*.096+.16,.088),m]);for(let M=0;M<2;M++)g(5,5,-t.x,x+.05+M*.096,t.eye[2]+.02,f,.096,M===1);for(let M=0;M<5;M++)g(5,1,-t.x,x+.05+(M+2)*.096,t.eye[2]-.22,M===4?u:f,.096,M===4);g(4,4,t.x,x,t.eye[2]+.1,f),r.push([Nn([t.x,t.y,t.z],[t.x,t.y-.05,s+.06],.03),h])}draw(){for(let t of this.live)t()}update(t){(this.t-=t)>0||(this.t=1/20,this.draw())}reflect(t,e,n){let s=this.v,r=this.mc,o=s.toWorld(...this.mp,[0,0,0]),a=s.toWorld(this.mp[0],this.mp[1]-.6,this.mp[2]-20,[0,0,0]),c=s.R,l=t.shadowMap.autoUpdate;r.position.set(...o),r.up.set(c[1],c[4],c[7]),r.lookAt(...a),n.visible=!1,t.shadowMap.autoUpdate=!1,t.setRenderTarget(this.rt),t.render(e,r),t.setRenderTarget(null),t.shadowMap.autoUpdate=l,n.visible=!0}dispose(){for(let t of this.own)t.dispose()}};var Ne=.16,Ms=.192,Kf=[[2,4],[4,2],[2,3],[3,2],[2,2],[1,4],[4,1],[1,3],[3,1],[1,2],[2,1],[1,1]];function Qf(i){let t=ii(i),e=Math.round(t.W/Ne),n=Math.round(t.L/Ne),s=i.gc,r=Math.round((t.H-s)/Ms),[o,a,c,l]=i.cab,h=x=>(x-e/2+.5)*Ne,f=x=>t.zR+(x+.5)*Ne,u=x=>s+(x+.5)*Ms,m=i.wr+.06,p=Math.max(t.zAR+m+.04,(o+l)/2-.5),y=(x,M,v)=>Math.abs(x)>t.hw-i.ww-.14&&[t.zAF,t.zAR].some(w=>Math.hypot(v-w,M-i.wr)<m+.05||Math.abs(v-w)<m&&M<i.wr),g=(x,M,v)=>{if(x<0||M<0||v<0||x>=e||M>=r||v>=n)return!1;let w=Math.abs(h(x)),A=u(M),b=f(v),E=t.shoulder(b);if(w>t.halfW(b)+.03||y(w,A,b))return!1;if(A<E+.05)return!0;let R=t.roof(b);return A<R+.03&&w<t.hw*(i.roofW+.12)+.02},d=(x,M,v)=>g(x,M,v)&&M>0?[[1,0,0],[-1,0,0],[0,1,0],[0,0,1],[0,0,-1]].some(([w,A,b])=>!g(x+w,M+A,v+b)):M===0&&g(x,M,v)&&(!g(x+1,M,v)||!g(x-1,M,v)||!g(x,M,v+1)||!g(x,M,v-1)),_=(x,M,v)=>{let w=h(x),A=Math.abs(w),b=u(M),E=f(v),R=t.shoulder(E),L=w>0?"L":"R",T=b>=R+.05,C=!g(x,M+1,v),D=!g(x,M,v+1)&&E>t.zAF,P=!g(x,M,v-1)&&E<t.zAR;if(T){let O=b>t.H-Ms*1.1,V=t.hw*(i.roofW+.12)-Ne,J=A>V-.02&&(!g(x,M,v+1)||!g(x,M,v-1)||Math.abs(E-(o+l)/2)<Ne*.6);return O?["shell",A<Ne*1.05?"white":"paint"]:J?["shell","paint"]:[E>a?"glassF":E<c?"glassB":"glass"+L,"clear"]}if(D||E>t.zF-.24&&b<R*.8)return D&&b>.42&&b<.72&&A>t.hw*.5&&A<t.hw*.86?["bumperF","yellow"]:D&&A<t.hw*.45&&b>.3&&b<.6?["bumperF","grey"]:["bumperF",M===0?"dark":"paint"];if(P||E<t.zR+.24&&b<R*.8)return P&&b>.5&&b<.82&&A>t.hw*.5?["bumperR","red"]:P&&A<Ne*1.6&&b>.4&&b<.6?["bumperR","white"]:["bumperR",M===0?"dark":"paint"];if(M===0)return["shell","dark"];let z=A<Ne*1.05?"white":"paint";return C&&E>o&&A<t.hw*.78?["hood",z]:C&&E<l&&A<t.hw*.78?["trunk",z]:E>o-.05?["fender"+L,"paint"]:E>p&&A>t.hw*.6?["door"+L,"paint"]:["shell","paint"]},S=[];for(let x=0;x<r;x++){let M=new Map;for(let A=0;A<e;A++)for(let b=0;b<n;b++)if(d(A,x,b)){let[E,R]=_(A,x,b);M.set(A*100+b,E+"|"+R)}let v=x&1?Kf.map(([A,b])=>[b,A]):Kf,w=x&1;for(let A=0;A<2;A++)for(let b=0;b<n;b++)for(let E=0;E<e;E++){let R=M.get(E*100+b);if(!(!R||!A&&((E+w)%2||(b+w)%2)))for(let[L,T]of v){let C=!0;for(let z=0;z<L&&C;z++)for(let O=0;O<T;O++)if(M.get((E+z)*100+b+O)!==R||b+O>=n){C=!1;break}if(!C)continue;for(let z=0;z<L;z++)for(let O=0;O<T;O++)M.delete((E+z)*100+b+O);let[D,P]=R.split("|");S.push({w:L,l:T,part:D,col:P,p:[h(E)+(L-1)*Ne/2,u(x),f(b)+(T-1)*Ne/2]});break}}}return S}var Qx={white:"#f4f3ee",dark:"#2b2e33",grey:"#8f959b",yellow:"#ffcf26",red:"#d3161b",clear:"#a9d8ef"},jf=new ce,ba=new en,wa=new H,td=new H(1,1,1),c_=new H(1e-5,1e-5,1e-5),jx=new Ft,Mh={};function ty(i,t){let e=i+"x"+t;if(Mh[e])return Mh[e];let n=[new fr(i*Ne-.004,Ms-.003,t*Ne-.004,1,.009)];for(let h=0;h<i;h++)for(let f=0;f<t;f++){let u=new Be(Ne*.3,Ne*.31,.036,12,1).toNonIndexed();u.translate((h-(i-1)/2)*Ne,Ms/2+.016,(f-(t-1)/2)*Ne),n.push(u)}let s=0,r=n.map(h=>h.index?h.toNonIndexed():h);for(let h of r)s+=h.attributes.position.count;let o=new Float32Array(s*3),a=new Float32Array(s*3),c=0;for(let h of r)o.set(h.attributes.position.array,c),a.set(h.attributes.normal.array,c),c+=h.attributes.position.array.length;let l=new ee;return l.setAttribute("position",new re(o,3)),l.setAttribute("normal",new re(a,3)),Mh[e]=l}var bh={};function ey(i){let t=i.spec.id;if(bh[t])return bh[t];let e=i.soft.T,n=e.rest,s=Qf(i.spec);for(let r of s){let o=Math.max(0,An.indexOf(r.part));r.g=o,r.idx=e.groups[o].map(a=>[Math.hypot(n[a*3]-r.p[0],n[a*3+1]-r.p[1],n[a*3+2]-r.p[2]),a]).sort((a,c)=>a[0]-c[0]).slice(0,7).map(a=>a[1]),r.pairs=[];for(let a=0;a<4;a++)for(let c=a+1;c<5;c++)if(r.idx[c]!==void 0){let l=r.idx[a]*3,h=r.idx[c]*3;r.pairs.push([l,h,Math.hypot(n[l]-n[h],n[l+1]-n[h+1],n[l+2]-n[h+2])])}r.h=Math.sin(r.p[0]*91.7+r.p[1]*47.3+r.p[2]*73.1)*.5+.5}return bh[t]=s}var Sa=class{constructor(t,e,n){var r;this.scene=t,this.v=e,this.root=new Oe,t.add(this.root),this.list=ey(e).map(o=>({b:o,d:null,q:[0,0,0,1]}));let s={};for(let o of this.list)(s[r=`${o.b.w}x${o.b.l}${o.b.col==="clear"?"c":""}`]||(s[r]=[])).push(o);this.mat=new Re({roughness:.28,metalness:0}),this.clear=new Re({roughness:.1,transparent:!0,opacity:.55}),this.sets=Object.values(s).map(o=>{let{w:a,l:c,col:l}=o[0].b,h=l==="clear",f=new tr(ty(a,c),h?this.clear:this.mat,o.length);return f.castShadow=!h,f.receiveShadow=!h,f.frustumCulled=!1,h&&(f.renderOrder=2),o.forEach((u,m)=>{u.m=f,u.i=m}),this.root.add(f),f}),this.setColor(n),this.lost=0,this.first=!0}setInside(t){this.clear.opacity=t?.16:.55}setColor(t){for(let e of this.list)e.m.setColorAt(e.i,jx.set(e.b.col==="paint"?t:Qx[e.b.col]).multiplyScalar(.94+e.b.h*.12));for(let e of this.sets)e.instanceColor.needsUpdate=!0}pose(t){let e=this.v.soft.T,n=ar(t.b.idx,e.m,e.rest,this.v.soft.x,t.q,t.fresh?2:12,this.fr||(this.fr={}));t.fresh=!0;let[s,r,o]=t.b.p,a=n.R,c=s-n.r[0],l=r-n.r[1],h=o-n.r[2];t.x=[a[0]*c+a[1]*l+a[2]*h+n.c[0],a[3]*c+a[4]*l+a[5]*h+n.c[1],a[6]*c+a[7]*l+a[8]*h+n.c[2]]}pop(t,e,n,s){let r=this.v,o=r.soft.v,a=0,c=0,l=0;for(let g of t.b.idx)a+=o[g*3],c+=o[g*3+1],l+=o[g*3+2];let h=t.b.idx.length,f=()=>Math.random()-.5,u=s?t.x.map((g,d)=>g-s[d]):[0,1,0],m=Math.hypot(...u)+.2,p=t.b.w*Ne/2,y=t.b.l*Ne/2;t.d=new gs([...t.x],[...t.q],[a/h*.8+u[0]/m*n+f()*2,c/h*.8+Math.abs(u[1]/m)*n*.6+1+Math.random()*2.2,l/h*.8+u[2]/m*n+f()*2],[f()*16,f()*16,f()*16],[p,Ms/2,y],.35*t.b.w*t.b.l,"brick"),e.debris.push(t.d),this.lost++}hit(t,e){if(t.speed<2.5)return;let n=Math.min(4.2,(t.speed-1.5)*.14),s=0;for(let r of this.list)if(!r.d&&r.x){let o=Math.hypot(r.x[0]-t.pos[0],r.x[1]-t.pos[1],r.x[2]-t.pos[2]);o<n*(.55+r.b.h*.6)&&(this.pop(r,e,Math.min(7,t.speed*.28)*(1-o/n*.5),t.pos),s++)}return s}update(t){let e=this.v,n=e.soft.x,s=e.sleep||e.rail;if(s&&!this.first&&this.calm)return;this.calm=s;let r=t&&e.soft.plastic>0;for(let o of this.list){if(o.d){wa.set(...o.d.pos),ba.set(...o.d.q),o.m.setMatrixAt(o.i,jf.compose(wa,ba,td));continue}if(this.pose(o),r){let a=0;for(let[c,l,h]of o.b.pairs)a=Math.max(a,Math.abs(Math.hypot(n[c]-n[l],n[c+1]-n[l+1],n[c+2]-n[l+2])-h));a>.05+o.b.h*.07&&this.pop(o,t,1.5,e.pos)}wa.set(...o.x),ba.set(...o.q),o.m.setMatrixAt(o.i,jf.compose(wa,ba,td))}for(let o of this.sets)o.instanceMatrix.needsUpdate=!0;this.first=!1}restore(t){for(let e of this.list){if(e.d&&t){let n=t.debris.indexOf(e.d);n>=0&&t.debris.splice(n,1)}e.d=null,e.fresh=!1,e.q=[0,0,0,1]}this.lost=0,this.calm=!1}dispose(t){this.restore(t),this.scene.remove(this.root);for(let e of this.sets)e.dispose();this.mat.dispose(),this.clear.dispose()}};var dr={},ed=(i,t,e)=>Math.hypot(i[t*3]-i[e*3],i[t*3+1]-i[e*3+1],i[t*3+2]-i[e*3+2]),x_=new H,y_=new ce,__=new en,v_=new ce,Ee={},wh=[];function nd(i){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.strokeStyle="rgba(255,255,255,.85)";let n=7,s=()=>(n=n*16807%2147483647)/2147483647,r=i===1?1:4;for(let a=0;a<r;a++){let c=60+s()*136,l=60+s()*136,h=i===1?9:14,f=i===1?70:120;for(let u=0;u<h;u++){let m=u/h*6.28+s()*.3,p=c,y=l;e.lineWidth=1.6,e.beginPath(),e.moveTo(p,y);for(let g=0;g<5;g++)m+=(s()-.5)*.6,p+=Math.cos(m)*f/5,y+=Math.sin(m)*f/5,e.lineTo(p,y);e.stroke()}for(let u=1;u<(i===1?3:6);u++)e.lineWidth=.8,e.beginPath(),e.arc(c,l,u*11+s()*5,s()*3,3+s()*3),e.stroke()}return new Ln(t)}function Eh(i){Ee.trim=new Re({vertexColors:!0,roughness:.55,metalness:.25,side:ae}),Ee.wheel=new Re({vertexColors:!0,roughness:.6,metalness:.3,side:ae}),Ee.glass=new Re({color:791832,roughness:.06,metalness:.35,transparent:!0,opacity:.62,side:ae,depthWrite:!1}),Ee.lamp=new Re({color:16054002,emissive:16774104,emissiveIntensity:.55,roughness:.2,side:ae}),Ee.tail=new Re({color:10685714,emissive:13635600,emissiveIntensity:.35,roughness:.3,side:ae}),wh=[nd(1),nd(2)],Ee.crack=wh.map((t,e)=>new Re({color:e?10465460:1713448,map:null,emissive:16777215,emissiveMap:t,emissiveIntensity:.55,transparent:!0,opacity:e?.8:.68,roughness:.25,side:ae,depthWrite:!1})),Ee.flame=new yn({transparent:!0,depthWrite:!1,side:ae,blending:Ro,uniforms:{k:{value:1}},vertexShader:"varying float h;varying float e;void main(){h=uv.y;vec4 m=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);e=abs(dot(n,normalize(-m.xyz)));gl_Position=projectionMatrix*m;}",fragmentShader:"varying float h;varying float e;uniform float k;void main(){float a=pow(h,1.4)*(.5+.5*e)*k;gl_FragColor=vec4(mix(vec3(.12,.42,1.),vec3(.8,.95,1.),h*h*e)*a,a);}"}),Ee.glassIn=new Re({color:10467517,roughness:.1,transparent:!0,opacity:.07,side:ae,depthWrite:!1}),Ee.crackIn=wh.map(t=>new Ue({map:t,transparent:!0,opacity:.6,side:ae,depthWrite:!1})),Ee.hi=i}var id={},Sh=i=>id[i+Ee.hi]||(id[i+Ee.hi]=Ee.hi?new $o({color:i,roughness:.42,metalness:.35,clearcoat:1,clearcoatRoughness:.08,side:ae}):new Re({color:i,roughness:.3,metalness:.3,side:ae}));function ny(i){let t=i.spec.id;if(dr[t])return dr[t];let e=Ff(i.spec),n=zf(i.spec),s=i.soft.T,r=6;for(let o of e){let a=Math.max(0,An.indexOf(o.part)),c=s.groups[a],l=o.geo.attributes.position.array,h=l.length/3,f=new Uint8Array(h*r),u=new Float32Array(h*r);o.g=a;for(let m=0;m<h;m++){let p=c.map(_=>[Math.hypot(s.rest[_*3]-l[m*3],s.rest[_*3+1]-l[m*3+1],s.rest[_*3+2]-l[m*3+2]),_]).sort((_,S)=>_[0]-S[0]).slice(0,r),y=p[p.length-1][0]*1.02,g=0,d=p.map(([_])=>{let S=(y-_)/(_*_+.0025);return g+=S,S});for(let _=0;_<p.length;_++)f[m*r+_]=p[_][1],u[m*r+_]=d[_]/g}o.I=f,o.W=u,o.rest=l}return dr[t]={list:e,wheel:n,merged:Of(e)}}var bs=class{constructor(t,e,n,s=!0){var r;if(this.scene=t,this.v=e,this.color=n||e.color||e.spec.color,this.root=new Oe,this.body=new Oe,this.root.add(this.body),t.add(this.root),this.t=ny(e),this.debris=[],this.ver=-1,this.dver=-1,this.fullOn=!1,this.wheels=e.wheels.map(o=>{let a=new Oe,c=new se(this.t.wheel,Ee.wheel);return c.castShadow=!0,a.add(c),a.userData.m=c,o.x<0&&(c.scale.x=-1),this.root.add(a),a}),this.tail=Ee.tail.clone(),s){let o=this.seat=ri(e.spec),a=this.steer=new Oe,c=new se(dr[r="steer:"+e.spec.id]||(dr[r]=Vf(e.spec)),Ee.trim);a.add(c),a.position.set(o.x,o.y,o.z),a.rotation.x=.32,this.body.add(a)}e.flight&&this.makeJets(),e.spec.bricks&&(this.bricks=new Sa(t,e,this.color)),s?this.makeFull():this.makeLite()}mat(t){return t==="paint"?Sh(this.color):t==="tail"?this.tail:Ee[t]}makeLite(){this.lite=this.t.merged.map(({mat:t,geo:e})=>{let n=new se(e,this.mat(t));return n.castShadow=t==="paint",n.receiveShadow=!1,t==="glass"&&(n.renderOrder=2),n.userData.k=t,this.body.add(n),n})}makeFull(){var t,e;if(!this.fullOn){if(this.fullOn=!0,this.lite){for(let n of this.lite)this.body.remove(n);this.lite=null}this.parts={};for(let n of this.t.list){let s=new ee;s.setAttribute("position",new re(n.rest.slice(),3)),s.setAttribute("normal",n.geo.attributes.normal.clone());for(let o of["color","uv"])n.geo.attributes[o]&&s.setAttribute(o,n.geo.attributes[o]);s.setIndex(n.geo.index);let r=new se(s,this.mat(n.mat));r.castShadow=n.mat==="paint",r.receiveShadow=Ee.hi&&n.mat!=="glass",r.frustumCulled=!1,r.userData={g:n,k:n.mat},n.mat==="glass"&&(r.renderOrder=2),((t=this.parts)[e=n.part]||(t[e]=new Oe)).add(r)}for(let n in this.parts)this.parts[n].matrixAutoUpdate=!1,this.body.add(this.parts[n]);this.ver=-1}}makeJets(){let t=this.v,e=t.spec,n=this.jg=new Be(.19,.07,1,18,1,!0);n.translate(0,-.5,0),this.jets=[...Wr(e).map(([s,r])=>[s,e.gc-.03,r,0]),...[-1,1].map(s=>[s*t.shape.wr*.42,e.gc+.22,t.shape.zR-.03,Math.PI/2])].map(([s,r,o,a],c)=>{let l=new se(n,Ee.flame.clone());return l.position.set(s,r,o),l.rotation.x=a,l.renderOrder=6,l.visible=!1,c>3&&(l.scale.x=l.scale.z=.42),this.body.add(l),l})}flames(){let t=this.v,e=t.flight,n=t.m*9.81;this.jets.forEach((s,r)=>{let o=r<4?e.f[r]/n*4:e.push/n*1.6,a=.9+Math.random()*.2;s.visible=o>.06,s.scale.y=Math.min(1.5,(r<4?.7:1.3)*o)*a,s.material.uniforms.k.value=Math.min(1.5,.5+o*.6)*a})}setInside(t,e){if(this.inside!==t){this.inside=t,t&&!this.pit&&(this.pit=new Ma(this.v,e),this.body.add(this.pit.root)),this.pit&&(this.pit.root.visible=t);for(let n of this.parts?.shell?.children||[])n.userData.k==="paint"&&(n.material=t&&!this.v.spec.open?this.pit.liner:Sh(this.color));this.dver=-1,this.bricks?.setInside(t)}}setColor(t){this.color=t,this.bricks?.setColor(t),this.root.traverse(e=>{e.userData?.k==="paint"&&(e.material=Sh(t))})}deform(){var f;let t=this.v,e=t.soft,n=e.T,s=n.n,r=this.L||(this.L=new Float64Array(s*3)),o=this.D||(this.D=new Float32Array(s*3)),a=this.P||(this.P=new Float64Array(s*3).fill(99)),c=t.R,l=e.x;this.gq||(this.gq=An.map(()=>[0,0,0,1]));for(let u=0;u<s*3;u+=3){let m=l[u]-t.pos[0],p=l[u+1]-t.pos[1],y=l[u+2]-t.pos[2];r[u]=c[0]*m+c[3]*p+c[6]*y+t.com[0],r[u+1]=c[1]*m+c[4]*p+c[7]*y+t.com[1],r[u+2]=c[2]*m+c[5]*p+c[8]*y+t.com[2]}let h=[];for(let u=0;u<10;u++){let m=n.groups[u],p=0;for(let _ of m){let S=_*3;p=Math.max(p,Math.abs(r[S]-a[S]),Math.abs(r[S+1]-a[S+1]),Math.abs(r[S+2]-a[S+2]))}if(p<.0025){h.push(null);continue}let y=e.frozen[u]?m:m.filter(_=>e.deg[_]>2),g=ar(y.length>3?y:m,n.m,n.rest,r,this.gq[u],u?6:0,{});u||(g.R=[1,0,0,0,1,0,0,0,1],g.c=[0,0,0],g.r=[0,0,0]);let d=g.R;for(let _ of m){let S=_*3,x=n.rest[S]-g.r[0],M=n.rest[S+1]-g.r[1],v=n.rest[S+2]-g.r[2];o[S]=r[S]-(d[0]*x+d[1]*M+d[2]*v+g.c[0]),o[S+1]=r[S+1]-(d[3]*x+d[4]*M+d[5]*v+g.c[1]),o[S+2]=r[S+2]-(d[6]*x+d[7]*M+d[8]*v+g.c[2]),a[S]=r[S],a[S+1]=r[S+1],a[S+2]=r[S+2]}for(let _ of m){let S=_*3,x=Math.hypot(o[S],o[S+1],o[S+2]),M=(f=n.nbr||(n.nbr=[]))[_]||(f[_]=m.filter(L=>L!==_).sort((L,T)=>ed(n.rest,L,_)-ed(n.rest,T,_)).slice(0,5)),v=0,w=0,A=0,b=0;for(let L of M)(e.deg[L]>2||e.frozen[u])&&(v+=o[L*3],w+=o[L*3+1],A+=o[L*3+2],b++);if(!b)continue;v/=b,w/=b,A/=b;let E=Math.hypot(o[S]-v,o[S+1]-w,o[S+2]-A),R=.45;if(!e.frozen[u]&&e.deg[_]<=2)o[S]=v,o[S+1]=w,o[S+2]=A;else if(E>R){let L=R/E;o[S]=v+(o[S]-v)*L,o[S+1]=w+(o[S+1]-w)*L,o[S+2]=A+(o[S+2]-A)*L}}h.push(g)}for(let u in this.parts)for(let m of this.parts[u].children){let p=m.userData.g,y=h[p.g];if(!y)continue;let g=m.geometry.attributes.position.array,{I:d,W:_,rest:S}=p,x=S.length/3,M=y.R;for(let v=0;v<x;v++){let w=0,A=0,b=0;for(let V=v*6;V<v*6+6;V++){let J=_[V],tt=d[V]*3;w+=J*o[tt],A+=J*o[tt+1],b+=J*o[tt+2]}let E=v*3,R=S[E],L=S[E+1],T=S[E+2],C=R-y.r[0],D=L-y.r[1],P=T-y.r[2],z=Math.abs(w)+Math.abs(A)+Math.abs(b),O=z>.05?Math.min(.022,(z-.05)*.07)*Math.sin(R*23+L*17)*Math.cos(T*21+L*13):0;g[E]=M[0]*C+M[1]*D+M[2]*P+y.c[0]+w+O,g[E+1]=M[3]*C+M[4]*D+M[5]*P+y.c[1]+A+O,g[E+2]=M[6]*C+M[7]*D+M[8]*P+y.c[2]+b}(e.broken||t.panels[u]?.state===2)&&this.tear(m,g,S),m.geometry.attributes.position.needsUpdate=!0,m.geometry.computeVertexNormals()}}tear(t,e,n){let s=t.geometry.index.array,r=s.length,o=t.userData.own;for(let a=0;a<r;a+=3){let c=s[a],l=s[a+1],h=s[a+2];if(c===l)continue;let f=!1;for(let[m,p]of[[c,l],[l,h],[h,c]]){let y=e[m*3]-e[p*3],g=e[m*3+1]-e[p*3+1],d=e[m*3+2]-e[p*3+2],_=y*y+g*g+d*d;if(_<.02)continue;let S=n[m*3]-n[p*3],x=n[m*3+1]-n[p*3+1],M=n[m*3+2]-n[p*3+2];if(_>6*(S*S+x*x+M*M)+.012){f=!0;break}}if(!f)continue;o||(t.userData.src=t.geometry.index,t.geometry.setIndex(t.geometry.index.clone()),o=t.userData.own=!0);let u=t.geometry.index.array;u[a]=u[a+1]=u[a+2]=c,t.geometry.index.needsUpdate=!0}}dropWheel(t,e){let n=this.v,s=n.wheels[e],r=n.toWorld(s.x+Math.sign(s.x)*.15,n.spec.wr,s.z,[0,0,0]),o=new Oe,a=new se(this.t.wheel,Ee.wheel);a.castShadow=!0,o.add(a);let c=n.R,l=Math.sign(s.x)*2.5,h=new gs(r,[...n.q],[n.v[0]+c[0]*l,n.v[1]+1.5,n.v[2]+c[6]*l],[n.w[0]+c[0]*s.omega*.5,n.w[1],n.w[2]+c[6]*s.omega*.5],[n.spec.ww/2,n.spec.wr*.75,n.spec.wr*.75],20,"wheel");t.debris.push(h),this.scene.add(o),this.debris.push({d:h,g:o}),this.wheels[e].visible=!1}restore(t){this.bricks?.restore(t);for(let e of this.debris){this.scene.remove(e.g);let n=t?t.debris.indexOf(e.d):-1;n>=0&&t.debris.splice(n,1)}this.debris.length=0;for(let e of this.wheels)e.visible=!0;if(this.P?.fill(99),this.gq=null,this.parts)for(let e in this.parts)for(let n of this.parts[e].children)n.userData.own&&(n.geometry.setIndex(n.userData.src),n.userData.own=!1);this.dver=-1}onEvent(t,e){if(t.type==="hit")return this.bricks?.hit(t,e);t.type==="panel"?this.makeFull():t.type==="wheel"&&this.dropWheel(e,t.i)}update(t,e){let n=this.v,s=this.root;if(s.position.set(n.pos[0],n.pos[1],n.pos[2]),s.quaternion.set(n.q[0],n.q[1],n.q[2],n.q[3]),this.body.position.set(-n.com[0],-n.com[1],-n.com[2]),!this.fullOn&&!n.rail&&(n.soft.plastic>0||n.contactsN>0)&&this.makeFull(),this.fullOn&&(!n.rail&&!(n.sleep&&this.slept)?(this.deform(),this.slept=n.sleep):n.rail&&this.P?.[0]!==99&&this.wasSoft&&(n.sync(),this.deform()),this.wasSoft=!n.rail,this.dver!==n.damageVersion)){this.dver=n.damageVersion;for(let r in n.glass){let o=this.parts[r];if(!o)continue;let a=n.glass[r].state;o.visible=a<3;for(let c of o.children)c.material=a===0?this.inside?Ee.glassIn:Ee.glass:(this.inside?Ee.crackIn:Ee.crack)[Math.min(1,a-1)]}}n.wheels.forEach((r,o)=>{let a=this.wheels[o];if(!r.attached){a.visible=!1;return}a.position.set(r.x+r.shift[0]-n.com[0],n.spec.wr+r.comp-n.com[1],r.z+r.shift[2]-n.com[2]),a.rotation.set(0,r.steer,r.camber,"YXZ"),a.userData.m.rotation.x=r.spin}),this.tail.emissiveIntensity=n.input.brake>.05&&!n.reverse||n.input.hand||n.rail&&n.braking?1.6:.35,this.inside&&this.pit.update(t),this.steer&&(this.steer.children[0].rotation.z=-(n.steer||0)*3.2),this.bricks?.update(e),this.jets&&this.flames();for(let r of this.debris)r.g.position.set(...r.d.pos),r.g.quaternion.set(...r.d.q)}dispose(t){if(this.restore(t),this.bricks?.dispose(t),this.scene.remove(this.root),this.parts)for(let e in this.parts)for(let n of this.parts[e].children)n.geometry.dispose();if(this.tail.dispose(),this.pit?.dispose(),this.jets){this.jg.dispose();for(let e of this.jets)e.material.dispose()}}};var Zi=(i,t,e,n)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Ln(s);return r.colorSpace=De,r.anisotropy=8,n&&(r.wrapS=r.wrapT=Oi),r},pr=(i,t,e,n,s,r=2)=>{for(let o=0;o<n;o++){let a=Math.random()<.5?0:255;i.fillStyle=`rgba(${a},${a},${a},${Math.random()*s})`,i.fillRect(Math.random()*t,Math.random()*e,1+Math.random()*r,1+Math.random()*r)}},Th={},ws=(i,t)=>Th[i]||(Th[i]=t()),iy=()=>ws("asp",()=>Zi(512,512,(i,t,e)=>{i.fillStyle="#6d6f73",i.fillRect(0,0,t,e),pr(i,t,e,9e3,.16),i.strokeStyle="rgba(30,30,32,.35)";for(let n=0;n<5;n++){i.lineWidth=1.5,i.beginPath();let s=Math.random()*t,r=Math.random()*e;i.moveTo(s,r);for(let o=0;o<9;o++)i.lineTo(s+=Math.random()*50-25,r+=Math.random()*50-12);i.stroke()}},!0)),Ah=()=>ws("det",()=>Zi(256,256,(i,t,e)=>{i.fillStyle="#d9d9d9",i.fillRect(0,0,t,e),pr(i,t,e,5e3,.22,3)},!0)),sy=()=>ws("bar",()=>Zi(256,64,(i,t,e)=>{i.fillStyle="#e9e7e1",i.fillRect(0,0,t,e),i.fillStyle="#d8322b",i.fillRect(0,0,t/2,e),pr(i,t,e,900,.1),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,e-8,t,8)},!0)),ry=()=>ws("wall",()=>Zi(256,256,(i,t,e)=>{i.fillStyle="#c9c6bd",i.fillRect(0,0,t,e),pr(i,t,e,2500,.12),i.strokeStyle="rgba(0,0,0,.25)",i.strokeRect(0,0,t,e),i.fillStyle="#e8b51f";for(let n=-2;n<6;n++)i.beginPath(),i.moveTo(n*64,e),i.lineTo(n*64+32,e),i.lineTo(n*64+72,e-40),i.lineTo(n*64+40,e-40),i.fill()},!0)),oy=()=>ws("cont",()=>Zi(128,64,(i,t,e)=>{i.fillStyle="#fff",i.fillRect(0,0,t,e);for(let n=0;n<16;n++)i.fillStyle=n%2?"rgba(0,0,0,.2)":"rgba(255,255,255,.25)",i.fillRect(n*8,0,4,e);i.fillStyle="rgba(0,0,0,.3)",i.fillRect(0,0,t,3),i.fillRect(0,e-3,t,3)},!0)),ay=()=>ws("fen",()=>Zi(128,128,(i,t,e)=>{for(let n=0;n<5;n++)i.fillStyle=n%2?"#7d5a3b":"#8d6946",i.fillRect(0,n*26,t,24),i.fillStyle="rgba(0,0,0,.35)",i.fillRect(0,n*26+23,t,3);pr(i,t,e,700,.15)},!0)),cy=()=>ws("win",()=>Zi(256,256,(i,t,e)=>{i.fillStyle="#fff",i.fillRect(0,0,t,e),pr(i,t,e,1500,.06);for(let n=0;n<4;n++)for(let s=0;s<4;s++){let r=n*64+14,o=s*64+14;i.fillStyle="#2b3a44",i.fillRect(r,o,36,38),i.fillStyle=["#54707e","#3d5460","#e7c98a","#48616d"][(n*3+s*5)%4],i.fillRect(r+2,o+2,15,34),i.fillRect(r+19,o+2,15,34),i.fillStyle="rgba(0,0,0,.18)",i.fillRect(r-3,o+38,42,4)}},!0));function Rh(i,t,e){let n=[],s=[],r=[],o=[],a=[],c=new Ft;for(let h of i){c.set(h.color||"#ffffff");let f=[h.hx,h.hy,h.hz];for(let u=0;u<3;u++)for(let m of[-1,1]){if(u===1&&m<0)continue;let p=u===0?2:0,y=u===1?2:1,g=n.length/3;for(let[_,S]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let x=[0,0,0],M=[0,0,0];x[u]=m*f[u],x[p]=_*f[p],x[y]=S*f[y],M[u]=m,n.push(h.x+x[0]*h.c+x[2]*h.s,h.y+x[1],h.z-x[0]*h.s+x[2]*h.c),s.push(M[0]*h.c+M[2]*h.s,M[1],-M[0]*h.s+M[2]*h.c);let v=u===1&&h.kind==="building";r.push(v?.02:(_+1)*f[p]/t,v?.02:(S+1)*f[y]/e),o.push(c.r,c.g,c.b)}u===0==m>0?a.push(g,g+2,g+1,g,g+3,g+2):a.push(g,g+1,g+2,g,g+2,g+3)}}let l=new ee;return l.setAttribute("position",new Xt(n,3)),l.setAttribute("normal",new Xt(s,3)),l.setAttribute("uv",new Xt(r,2)),l.setAttribute("color",new Xt(o,3)),l.setIndex(a),l}var Ea=(i,t)=>{let e=[],n=[],s=[];for(let[o,a,c,l,h=0,f=t]of i){let u=Math.cos(h),m=Math.sin(h),p=e.length/3;for(let[y,g]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let d=y*c/2,_=g*l/2;e.push(o+d*u+_*m,f,a-d*m+_*u),n.push((y+1)/2,(g+1)/2)}s.push(p,p+2,p+1,p,p+3,p+2)}let r=new ee;return r.setAttribute("position",new Xt(e,3)),r.setAttribute("uv",new Xt(n,2)),r.setIndex(s),r.computeVertexNormals(),r},Aa={polygon:{sky:["#3f7fb5","#a9cbdc","#f1dfc3"],sun:"#fff0d6",dir:[.55,.62,.45],amb:"#c5d8e4",gnd:"#8b8478",fog:[220,760]},mountain:{sky:["#2f6fae","#9cc6e0","#e4ecea"],sun:"#fff6e6",dir:[-.5,.65,.55],amb:"#cfe0ec",gnd:"#7d7f6a",fog:[260,900]},city:{sky:["#5a83ad","#d9c6b4","#f3cfa0"],sun:"#ffdfb0",dir:[.62,.5,-.35],amb:"#c6cfe0",gnd:"#8f8578",fog:[180,620]},route:{sky:["#5c8cab","#c4d3cf","#ece3c8"],sun:"#ffefcf",dir:[.45,.6,-.5],amb:"#cbd8d2",gnd:"#75704f",fog:[200,720]}};function Ch(i){let t=new Wn(1500,24,14),e=i.sky.map(a=>new Ft(a)),n=t.attributes.position,s=new Float32Array(n.count*3),r=new Ft;for(let a=0;a<n.count;a++){let c=Math.max(0,n.getY(a)/1500);c<.18?r.lerpColors(e[2],e[1],c/.18):r.lerpColors(e[1],e[0],Math.min(1,(c-.18)/.6)),s.set([r.r,r.g,r.b],a*3)}t.setAttribute("color",new re(s,3));let o=new se(t,new Ue({vertexColors:!0,side:tn,fog:!1,depthWrite:!1}));return o.renderOrder=-10,o.frustumCulled=!1,o}function sd(i,t,e){var S;let n=new Oe,s=Aa[i.id],r=x=>new Re({roughness:.92,metalness:0,...x});t.add(n);let o=(x,M,v=!0,w=!1)=>{let A=new se(x,M);return A.receiveShadow=v,A.castShadow=w,n.add(A),A},a=(x,M=0)=>({polygonOffset:!0,polygonOffsetFactor:-1-M,polygonOffsetUnits:-2-M*2});n.add(Ch(s));{let x=[],M=[],v=[],b=new Ft(s.sky[2]).lerp(new Ft(s.sky[1]),.6),E=b.clone().lerp(new Ft("#5c7076"),.4);for(let T=0;T<=90;T++){let C=T/90*Math.PI*2,D=50+46*Math.abs(Math.sin(C*3.5+1))+30*Math.abs(Math.sin(C*9))+10*Math.sin(C*23);if(x.push(Math.sin(C)*1100,-30,Math.cos(C)*1100,Math.sin(C)*1100,D,Math.cos(C)*1100),v.push(b.r,b.g,b.b,E.r,E.g,E.b),T<90){let P=T*2;M.push(P,P+1,P+2,P+1,P+3,P+2)}}let R=new ee;R.setAttribute("position",new Xt(x,3)),R.setAttribute("color",new Xt(v,3)),R.setIndex(M);let L=o(R,new Ue({vertexColors:!0,side:ae,fog:!1}),!1);L.renderOrder=-9}if(i.grid)ly(i,o,r);else{let x=iy(),M=new rn(1600,1600);M.rotateX(-Math.PI/2);let v=M.attributes.uv;for(let w=0;w<v.count;w++)v.setXY(w,v.getX(w)*160,v.getY(w)*160);o(M,r({map:x,color:i.id==="city"?"#8b8d92":"#b4b2ac"}))}let c={};for(let x of i.boxes)(c[S=x.kind]||(c[S]=[])).push(x);let l={barrier:[sy,4,1.1],crashwall:[ry,3,3.2],container:[oy,3,2.6],fence:[ay,3,3.4],building:[cy,12.8,12.8]};for(let x in c){let[M,v,w]=l[x];o(Rh(c[x],v,w),r({map:M(),vertexColors:!0,roughness:x==="building"?.8:.85}),!0,!0)}let h=(x,M,v,w,A=!0)=>{if(!v.length)return;let b=new tr(x,M,v.length),E=new ce,R=new en;return v.forEach((L,T)=>{let[C,D,P=0]=w(L,T);R.setFromAxisAngle(new H(0,1,0),P),E.compose(new H(...C),R,new H(...D)),b.setMatrixAt(T,E)}),b.castShadow=A,b.receiveShadow=!0,b.frustumCulled=!1,n.add(b),b},f=i.cyls.filter(x=>x.kind==="pole"||x.kind==="testpole"),u=i.cyls.filter(x=>x.kind==="lamp"),m=i.cyls.filter(x=>x.kind==="tree"),p=new Be(1,1,1,12);h(p,r({color:"#d8322b",roughness:.5}),f,x=>[[x.x,x.h/2,x.z],[x.r,x.h,x.r]]),h(p,r({color:"#f1efe9"}),f.flatMap(x=>[.3,.6].map(M=>({...x,t:M}))),x=>[[x.x,x.h*x.t,x.z],[x.r*1.02,x.h*.13,x.r*1.02]]),h(p,r({color:"#3b4247",roughness:.5,metalness:.5}),u,x=>[[x.x,x.y0+x.h/2,x.z],[x.r,x.h,x.r]]),h(new sn(1,1,1),r({color:"#fff2cf",emissive:"#ffe2a0",emissiveIntensity:.35}),u,x=>[[x.x,x.y0+x.h,x.z],[.9,.14,.34]]),h(new Be(.7,1,1,7),r({color:"#5b4330"}),m,x=>[[x.x,x.y0+x.h*.3,x.z],[x.r,x.h*.6,x.r]]);let y=i.id==="city",g=y?new Or(1,1):new Bi(1,1,8);for(let[x,M,v,w]of y?[[.72,.3,.28,"#5d7f3c"]]:[[.45,.3,.55,"#2f5237"],[.68,.23,.45,"#38603d"],[.88,.15,.34,"#446f45"]]){let A=h(g,r({color:"#ffffff",flatShading:!0}),m,(b,E)=>[[b.x,b.y0+b.h*x,b.z],[b.h*M,b.h*v,b.h*M],E]);if(A){let b=new Ft;m.forEach((E,R)=>A.setColorAt(R,b.set(w).offsetHSL((R*37%10-5)*.004,0,(R*13%10-5)*.008)))}}h(new Or(1.04,1),r({color:"#8c8578",flatShading:!0}),i.spheres,(x,M)=>[[x.x,x.y,x.z],[x.r,x.r,x.r],M*1.7]);for(let x of i.ramps){let M=Math.cos(x.yaw),v=Math.sin(x.yaw),w=(O,V,J)=>[x.x+O*M+V*v,J,x.z-O*v+V*M],A=x.l+x.back,b=x.w/2,E=w(-b,0,0),R=w(b,0,0),L=w(b,A,0),T=w(-b,A,0),C=w(-(b-x.side),x.l,x.h),D=w(b-x.side,x.l,x.h),P=(O,V)=>{let J=new ee;J.setAttribute("position",new Xt(O.flat(),3)),J.computeVertexNormals(),o(J,r({color:V,side:ae,roughness:.75}),!0,!0)};P([E,R,D,E,D,C],"#1f9a93"),P([T,L,D,T,D,C],"#146d69"),P([E,C,T,R,L,D],"#e9e7e1");let z=[.2,.42,.64,.86].map(O=>{let V=x.h*O,J=(b-x.side)*.55,tt=x.l*O,vt=tt+x.l*.09;return[w(-J,tt,V+.015),w(0,vt,x.h*(O+.09)+.015),w(0,vt+x.l*.05,x.h*(O+.14)+.015),w(-J,tt+x.l*.05,x.h*(O+.05)+.015),w(J,tt,V+.015),w(J,tt+x.l*.05,x.h*(O+.05)+.015)]}).flatMap(([O,V,J,tt,vt,ft])=>[O,V,J,O,J,tt,vt,J,V,vt,ft,J]);P(z,"#f4f2ec")}for(let x of i.bumps){let v=Math.round(x.l/.25),w=new rn(x.w,x.l,8,v);w.rotateX(-Math.PI/2),w.translate(x.x,0,x.z+x.l/2);let A=w.attributes.position;for(let b=0;b<A.count;b++)A.setY(b,i.height(A.getX(b),A.getZ(b))+.006);w.computeVertexNormals(),o(w,r({color:"#c9a53b"}))}if(i.slick){let x=i.slick,M=r({color:"#87b9c4",roughness:.12,metalness:.2,...a(0)});o(Ea([[(x.x0+x.x1)/2,(x.z0+x.z1)/2,x.x1-x.x0,x.z1-x.z0]],.012),M);let v=new er(i.pad.r,48);v.rotateX(-Math.PI/2),v.translate(i.pad.x,.012,i.pad.z),o(v,M)}let d=r({color:"#efeee9",...a(0,1)}),_=r({color:"#e8b51f",...a(0,1)});if(i.id==="polygon"){let x=[];for(let M of[-127,-113,-102,-88])x.push([M,50,.25,190]);for(let M=-7;M<=7;M++)M&&x.push([0,M*40,560,.12]);for(let M=-190;M<200;M+=12)x.push([-14,M,.2,6],[14,M,.2,6]);o(Ea(x,.014),d);for(let[M,v,w]of[[0,-90,13.5],[0,-90,34]]){let A=new zr(w-.3,w,72);A.rotateX(-Math.PI/2),A.translate(M,.016,v),o(A,_)}}if(i.id==="city"){let x=i.blocks.map(E=>({x:E.x,y:.07,z:E.z,hx:i.block,hy:.07,hz:i.block,c:1,s:0,color:E.type==="park"?"#7f9d5c":E.type==="parking"?"#8c8d90":E.type==="plaza"?"#c9b48e":"#bdb8ae"})),M=Rh(x,3,3);o(M,r({map:Ah(),vertexColors:!0}));let v=[],w=i.traffic.nodes;for(let E of w)for(let R=0;R<5;R++)for(let L=0;L<9;L++){let T=w[R]+12+L*7;v.push([E,T+1.5,.16,3],[T+1.5,E,3,.16])}for(let E of w)for(let R of w)for(let L of[-1,1])for(let T=-3;T<=3;T++)Math.abs(R+L*10)<208&&v.push([E+T*2,R+L*10.2,.8,2.6]),Math.abs(E+L*10)<208&&v.push([E+L*10.2,R+T*2,2.6,.8]);o(Ea(v,.014),d);for(let E=0;E<6;E++);let A=[];for(let E=0;E<=5;E++)A.push([-80-22.5+E*9,88,.14,7,0,.155]);o(Ea(A,.155),d);let b=new zr(15.6,16,60);b.rotateX(-Math.PI/2),b.translate(0,.155,0),o(b,d)}for(let[x,M,v,w]of i.labels){let A=Zi(1024,160,(E,R,L)=>{E.clearRect(0,0,R,L),E.fillStyle="#f4f2ec",E.font='700 130px "Russo One", Arial, sans-serif',E.textAlign="center",E.textBaseline="middle",E.fillText(x,R/2,L/2,R-20)}),b=new rn(w*2.4,w*.375);b.rotateX(-Math.PI/2),b.rotateY(Math.PI),b.translate(M,.02,v),o(b,new Ue({map:A,transparent:!0,...a(0,2)}),!1)}return{group:n,theme:s,dispose(){t.remove(n),n.traverse(x=>{x.geometry?.dispose(),x.material&&(x.material.dispose(),x.isMesh&&x.material.map&&!Object.values(Th).includes(x.material.map)&&x.material.map.dispose())})}}}var Ta=[["#a98a5f","#94774f"],["#75914e","#8a9d5a"],["#5d4a35","#6b5740"],["#8f877a","#7a736a"],["#77787a","#77787a"]];function ly(i,t,e){let{N:n,H:s,T:r,S:o,cell:a}=i.grid,c=50,l=new Ft,h=new Ft,f=e({vertexColors:!0,map:Ah()}),u=new H,m=(p,y)=>s[Math.min(n-1,Math.max(0,p))+n*Math.min(n-1,Math.max(0,y))];for(let p=0;p<n-1;p+=c)for(let y=0;y<n-1;y+=c){let g=Math.min(c,n-1-y),d=Math.min(c,n-1-p),_=(g+1)*(d+1),S=new Float32Array(_*3),x=new Float32Array(_*3),M=new Float32Array(_*3),v=new Float32Array(_*2),w=[],A=0;for(let E=0;E<=d;E++)for(let R=0;R<=g;R++,A++){let L=y+R,T=p+E,C=L*a-o,D=T*a-o,P=m(L,T),z=r[L+T*n];S.set([C,P,D],A*3),u.set(m(L-1,T)-m(L+1,T),a*2,m(L,T-1)-m(L,T+1)).normalize(),x.set([u.x,u.y,u.z],A*3);let O=Math.abs(Math.sin(L*12.9+T*78.2)*43758)%1,[V,J]=Ta[z];l.set(V).lerp(h.set(J),O*.8),u.y<.8&&z!==0&&l.lerp(h.set("#8a8074"),Math.min(1,(.8-u.y)*5)),u.y<.55&&l.multiplyScalar(.86+O*.16),M.set([l.r,l.g,l.b],A*3),v.set([C/5,(D+P*.8)/5],A*2)}for(let E=0;E<d;E++)for(let R=0;R<g;R++){let L=R+E*(g+1),T=L+g+1;w.push(L,T,L+1,L+1,T,T+1)}let b=new ee;b.setAttribute("position",new re(S,3)),b.setAttribute("normal",new re(x,3)),b.setAttribute("color",new re(M,3)),b.setAttribute("uv",new re(v,2)),b.setIndex(w),b.computeBoundingSphere(),t(b,f,!0,i.id==="mountain")}for(let p of i.patches||[]){let y=p.w*4,g=p.l*3,d=new rn(p.w,p.l,y,g);d.rotateX(-Math.PI/2),d.translate(p.x0+p.w/2,0,p.z0+p.l/2);let _=d.attributes.position,S=new Float32Array(_.count*3),x=d.attributes.uv;for(let w=0;w<_.count;w++){let A=Math.min(p.w-.001,Math.max(.001,_.getX(w)-p.x0)),b=Math.min(p.l-.001,Math.max(.001,_.getZ(w)-p.z0)),E=p.fn(A,b);_.setY(w,p.y+E),l.set(Ta[p.type][0]).lerp(h.set(Ta[p.type][1]),w*.618%1),l.multiplyScalar(Math.max(.6,Math.min(1.25,1+E*(p.type===2?1.6:.5)))),S.set([l.r,l.g,l.b],w*3),x.setXY(w,A/4,b/4)}d.setAttribute("color",new re(S,3)),d.computeVertexNormals();let M=e({vertexColors:!0,map:Ah(),side:ae});t(d,M);let v=[[p.x0,p.z0+p.l/2,.06,p.l],[p.x0+p.w,p.z0+p.l/2,.06,p.l],[p.x0+p.w/2,p.z0,p.w,.06],[p.x0+p.w/2,p.z0+p.l,p.w,.06]].map(([w,A,b,E])=>({x:w,z:A,y:p.y-.6,hx:b/2,hy:.6,hz:E/2,c:1,s:0,color:"#9d8058"}));t(Rh(v,3,3),M)}}function Ih(i,t=220){let e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=Math.max(i.hx,i.hz)+2,r=t/2/s,o=c=>t/2-c*r,a=c=>t/2-c*r;if(i.grid){let c=n.createImageData(t,t),l=Ta.map(h=>new Ft(h[0]).convertLinearToSRGB());for(let h=0;h<t;h++)for(let f=0;f<t;f++){let u=(t/2-f)/r,m=(t/2-h)/r,p=3,y=1+(i.height(u+p,m)-i.height(u-p,m))*.07+(i.height(u,m+p)-i.height(u,m-p))*.05,g=i.grid.types.indexOf(i.surface(u,m)),d=(f+h*t)*4,_=Math.max(.35,Math.min(1.4,y))*(i.id==="mountain"?.72+i.height(u,m)/300:.95);c.data[d]=l[g].r*255*_,c.data[d+1]=l[g].g*255*_,c.data[d+2]=l[g].b*255*_,c.data[d+3]=255}n.putImageData(c,0,0)}else{if(n.fillStyle=i.id==="city"?"#5d6065":"#8b8c8e",n.fillRect(0,0,t,t),i.blocks)for(let c of i.blocks)n.fillStyle=c.type==="park"?"#7f9d5c":"#c4beb2",n.fillRect(o(c.x+i.block),a(c.z+i.block),i.block*2*r,i.block*2*r);i.pad&&(n.fillStyle="#87b9c4",n.beginPath(),n.arc(o(i.pad.x),a(i.pad.z),i.pad.r*r,0,7),n.fill(),n.fillRect(o(i.slick.x1),a(i.slick.z1),16*r,128*r),n.strokeStyle="#e8b51f",n.lineWidth=2,n.beginPath(),n.arc(o(0),a(-90),34*r,0,7),n.stroke())}for(let c of i.boxes)n.save(),n.translate(o(c.x),a(c.z)),n.rotate(-c.yaw),n.fillStyle={building:c.color,barrier:"#d8322b",crashwall:"#f4f2ec",container:c.color,fence:"#6b4d33"}[c.kind],n.fillRect(-c.hx*r,-c.hz*r,Math.max(1.5,c.hx*2*r),Math.max(1.5,c.hz*2*r)),n.restore();for(let c of i.ramps)n.save(),n.translate(o(c.x),a(c.z)),n.rotate(-c.yaw),n.fillStyle="#1f9a93",n.fillRect(-c.w/2*r,-(c.l+c.back)*r,c.w*r,(c.l+c.back)*r),n.restore();return{canvas:e,px:o,pz:a}}var Ra=class{constructor(t,e){this.max=e,this.scene=t;let n=this.g=new ee;this.p=new Float32Array(e*3),this.c=new Float32Array(e*4),this.s=new Float32Array(e),n.setAttribute("position",new re(this.p,3)),n.setAttribute("aC",new re(this.c,4)),n.setAttribute("aS",new re(this.s,1)),this.mat=new yn({transparent:!0,depthWrite:!1,uniforms:{h:{value:600}},vertexShader:"attribute vec4 aC;attribute float aS;varying vec4 v;uniform float h;void main(){v=aC;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(h*.45,aS*h/max(.5,-m.z));}",fragmentShader:"varying vec4 v;void main(){vec2 q=gl_PointCoord-.5;float d=dot(q,q)*4.;if(d>1.||v.a<.01)discard;gl_FragColor=vec4(v.rgb,v.a*(1.-d)*(1.-d*.4));}"}),this.points=new Xo(n,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points),this.q=Array.from({length:e},()=>({t:0})),this.n=0;let s=this.M=1400;this.sp=new Float32Array(s*12),this.sc=new Float32Array(s*16);let r=this.sg=new ee,o=[];for(let a=0;a<s;a++){let c=a*4;o.push(c,c+1,c+2,c+1,c+3,c+2)}r.setAttribute("position",new re(this.sp,3)),r.setAttribute("color",new re(this.sc,4)),r.setIndex(o),this.skid=new se(r,new Ue({vertexColors:!0,transparent:!0,depthWrite:!1,side:ae,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8})),this.skid.frustumCulled=!1,this.skid.renderOrder=1,t.add(this.skid),this.si=0,this.last=new Map}emit(t,e,n,s,r,o,a,c,l,h,f,u,m,p=0,y=1){let g=this.q[this.n=(this.n+1)%this.max];Object.assign(g,{t:a,L:a,x:t,y:e,z:n,vx:s,vy:r,vz:o,s0:c,s1:l,r:h,g:f,b:u,a:m,grav:p,drag:y})}smoke(t,e,n,s,r){this.emit(t,e+.1,n,r[0]*.12+Math.random()-.5,.5+Math.random()*.6,r[2]*.12+Math.random()-.5,1.1+Math.random()*.6,.35,2.3,.8,.81,.83,.1*s,-.2,1.4)}dust(t,e,n,s,r,o){let a=o?[.3,.23,.16]:[.68,.57,.42];this.emit(t,e+.1,n,r[0]*.2+Math.random()*1.4-.7,.8+Math.random(),r[2]*.2+Math.random()*1.4-.7,o?.6:1.3,.4,o?.7:2.8,...a,o?.6*s:.24*s,o?6:0,1.2)}sparks(t,e,n,s){for(let r=0;r<s;r++)this.emit(t[0],t[1],t[2],n[0]*.5+e[0]*3+(Math.random()-.5)*6,1+Math.random()*4,n[2]*.5+e[2]*3+(Math.random()-.5)*6,.25+Math.random()*.4,.07,.03,1,.72,.3,1,12,.3)}shards(t,e,n){for(let s=0;s<n;s++)this.emit(t[0]+Math.random()-.5,t[1]+Math.random()*.4,t[2]+Math.random()-.5,e[0]*.7+(Math.random()-.5)*4,1+Math.random()*3,e[2]*.7+(Math.random()-.5)*4,.8+Math.random()*.7,.06,.05,.75,.88,.9,.95,10,.4)}mark(t,e,n,s,r,o){let a=this.last.get(t),c=e.w;if(s<=0){this.last.delete(t);return}let l=e.cp[0],h=e.cp[1]+.02,f=e.cp[2];if(a&&Math.hypot(a.x-l,a.z-f)<.22)return;let u=a?l-a.x:0,m=a?f-a.z:0,p=Math.hypot(u,m)||1,y=-m/p*c/2,g=u/p*c/2,d={x:l,y:h,z:f,a:[l+y,h,f+g],b:[l-y,h,f-g],k:s};if(a&&p<2.5){let _=this.si=(this.si+1)%this.M,S=a.a2||a.a,x=a.b2||a.b,M=!a.a2;this.sp.set([...M?[a.x+y,a.y,a.z+g]:S,...M?[a.x-y,a.y,a.z-g]:x,...d.a,...d.b],_*12);let v=r;for(let w=0;w<4;w++)this.sc.set([v[0],v[1],v[2],(w<2?a.k:s)*.62],_*16+w*4);d.a2=d.a,d.b2=d.b,this.dirty=!0}this.last.set(t,d)}update(t,e){this.mat.uniforms.h.value=e;for(let n=0;n<this.max;n++){let s=this.q[n];if(s.t<=0){this.c[n*4+3]=0,this.s[n]=0;continue}s.t-=t;let r=1-Math.min(1,s.drag*t);s.vx*=r,s.vz*=r,s.vy=s.vy*r-s.grav*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t;let o=1-Math.max(0,s.t)/s.L;this.p[n*3]=s.x,this.p[n*3+1]=s.y,this.p[n*3+2]=s.z,this.s[n]=s.s0+(s.s1-s.s0)*Math.sqrt(o),this.c[n*4]=s.r,this.c[n*4+1]=s.g,this.c[n*4+2]=s.b,this.c[n*4+3]=s.a*Math.min(1,(1-o)*1.6)}for(let n in this.g.attributes)this.g.attributes[n].needsUpdate=!0;this.dirty&&(this.sg.attributes.position.needsUpdate=this.sg.attributes.color.needsUpdate=!0,this.dirty=!1)}clear(){for(let t of this.q)t.t=0;this.sp.fill(0),this.sc.fill(0),this.dirty=!0,this.last.clear()}dispose(){this.scene.remove(this.points,this.skid),this.g.dispose(),this.sg.dispose()}};var Ph=new H,Zn=new H,hy={n:[0,0,0]},Lh=3,Ca=class{constructor(){this.c=new Fe(62,1.8,.1,2400),this.mode=0,this.yaw=0,this.look={yaw:0,pitch:0,zoom:1,t:0,held:!1,on:!1},this.shake=0,this.dist=6}turn(t,e){let n=this.look;n.yaw-=t*.008,n.pitch+=e*.006,n.on=!0,n.t=Lh}zoom(t){let e=this.look;e.zoom=Math.max(.45,Math.min(3.5,e.zoom*t)),e.on=!0,e.t=Lh}hold(t){this.look.held=t,this.look.on&&(this.look.t=Lh)}relax(t){let e=this.look;if(!e.on||e.held)return;if(e.t>0){e.t-=t;return}let n=Math.exp(-t*4.5);e.yaw=Math.atan2(Math.sin(e.yaw),Math.cos(e.yaw))*n,e.pitch*=n,e.zoom=1+(e.zoom-1)*n,Math.abs(e.yaw)+Math.abs(e.pitch)+Math.abs(e.zoom-1)<.012&&this.drop()}drop(){Object.assign(this.look,{yaw:0,pitch:0,zoom:1,t:0,held:!1,on:!1})}get hood(){return this.mode===2&&!this.look.on}get cabin(){return this.mode===1}snap(t){this.drop(),this.yaw=t.yaw,this.y=null,this.dist=6}block(t,e,n,s,r,o){let a=t.nearOf([e.x,e.y,e.z],o+1);for(let c=.6;c<o;c+=.25){let l=e.x+n*c,h=e.y+s*c,f=e.z+r*c;if(ua(t.map,a,l,h,f,hy)||t.map.height(l,f)>h-.25)return Math.max(.9,c-.35)}return o}update(t,e,n){this.relax(n);let s=this.c,r=t.shape.L,o=t.shape.H,a=t.toWorld(0,o*.6,0,[0,0,0]);if(this.shake*=Math.exp(-n*6),this.cabin){this.seatId!==t.spec.id&&(this.seatId=t.spec.id,this.eye=ri(t.spec).eye);let x=this.look,M=this.eye,v=t.R;x.pitch=Math.max(-.7,Math.min(.9,x.pitch));let w=-x.yaw,A=-.1-x.pitch,b=[Math.sin(-w)*Math.cos(A),Math.sin(A),Math.cos(w)*Math.cos(A)],E=t.toWorld(M[0],M[1],M[2],[0,0,0]),R=t.toWorld(M[0]+b[0],M[1]+b[1],M[2]+b[2],[0,0,0]),L=this.shake*.12;s.position.set(E[0]+(Math.random()-.5)*L,E[1]+(Math.random()-.5)*L,E[2]),s.up.set(v[1],v[4],v[7]),s.lookAt(...R),this.yaw=t.yaw,this.y=null,this.fov(74/Math.sqrt(x.zoom),n);return}if(this.hood){let x=t.shape,M=t.spec.cab[0]+.05,v=t.toWorld(0,x.shoulder(M)+.36,M,[0,0,0]),w=t.toWorld(0,x.shoulder(M)+.28,M+10,[0,0,0]),A=t.R;s.position.set(...v),s.up.set(A[1],A[4],A[7]),s.lookAt(...w),this.fov(72,n);return}let c=Math.hypot(t.v[0],t.v[2]),l=t.yaw;if(c>3&&t.fwd>1){let M=Math.atan2(t.v[0],t.v[2])-l;M=Math.atan2(Math.sin(M),Math.cos(M)),l+=Math.max(-1.1,Math.min(1.1,M))*.62*Math.min(1,(c-3)/6)}else t.fwd<-3&&(l+=0);let h=l-this.yaw;h=Math.atan2(Math.sin(h),Math.cos(h)),this.yaw+=h*(1-Math.exp(-n*5));let f=this.mode===3,u=(r*.92+1.7+Math.min(1.6,c*.03))*(f?1.7:1),m=(o*.75+.55)*(f?2:1);this.y=this.y==null?a[1]:this.y+(a[1]-this.y)*(1-Math.exp(-n*12)),Ph.set(a[0],this.y+.25,a[2]),Zn.set(-Math.sin(this.yaw)*u,m,-Math.cos(this.yaw)*u);let p=Zn.length();Zn.divideScalar(p);let y=this.look,g=1;if(y.on){let x=Math.asin(Zn.y),M=Math.max(-.12,Math.min(1.45,x+y.pitch)),v=Math.atan2(Zn.x,Zn.z)+y.yaw;y.pitch=M-x,Zn.set(Math.sin(v)*Math.cos(M),Math.sin(M),Math.cos(v)*Math.cos(M)),p*=y.zoom,g=Math.max(0,1-(Math.abs(Math.sin(y.yaw/2))+Math.abs(y.pitch))*2.5)}let d=this.block(e,Ph,Zn.x,Zn.y,Zn.z,p);this.dist=d<this.dist?d:this.dist+(d-this.dist)*(1-Math.exp(-n*(y.on?9:3)));let _=this.shake;s.position.copy(Ph).addScaledVector(Zn,this.dist),s.position.x+=(Math.random()-.5)*_,s.position.y+=(Math.random()-.5)*_;let S=e.map.height(s.position.x,s.position.z)+.35;s.position.y<S&&(s.position.y=S),s.up.set(0,1,0),s.lookAt(a[0]+Math.sin(this.yaw)*2.2*g,this.y+.15,a[2]+Math.cos(this.yaw)*2.2*g),this.fov(60+Math.min(14,c*.24),n)}fov(t,e){this.c.fov+=(t-this.c.fov)*Math.min(1,e*5),this.c.updateProjectionMatrix()}};var Ia=class{constructor(t){this.ptr=new Map,this.keys=new Set,this.on={},this.steer=0,this.root=t;let e=r=>document.elementFromPoint(r.clientX,r.clientY)?.closest?.("[data-act]")||null,n=()=>{let r=new Set(this.ptr.values());t.querySelectorAll("[data-act]").forEach(o=>o.classList.toggle("on",r.has(o.dataset.act)))};t.addEventListener("pointerdown",r=>{let o=r.target.closest?.("[data-act]");if(o){r.preventDefault();try{o.setPointerCapture(r.pointerId)}catch{}this.ptr.set(r.pointerId,o.dataset.act),n()}}),addEventListener("pointermove",r=>{if(!this.ptr.has(r.pointerId))return;let o=e(r),a=o?o.dataset.act:"";this.ptr.get(r.pointerId)!==a&&(this.ptr.set(r.pointerId,a),n())});let s=r=>{this.ptr.delete(r.pointerId)&&n()};addEventListener("pointerup",s),addEventListener("pointercancel",s),t.addEventListener("lostpointercapture",s),this.clear=()=>{this.ptr.clear(),this.keys.clear(),this.steer=0,n()},addEventListener("blur",()=>{this.clear(),this.on.blur?.()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.clear(),this.on.blur?.())}),addEventListener("pagehide",this.clear),t.addEventListener("contextmenu",r=>r.preventDefault()),addEventListener("keydown",r=>{if(!(/INPUT|SELECT|TEXTAREA/.test(r.target.tagName)&&r.code!=="Escape")){if(r.repeat){this.keys.has(r.code)&&r.preventDefault();return}this.keys.add(r.code),this.on.key?.(r.code)&&r.preventDefault()}}),addEventListener("keyup",r=>this.keys.delete(r.code))}held(t){for(let e of this.ptr.values())if(e===t)return!0;return!1}read(t,e){let n=this.keys,s=this.held("left")||n.has("KeyA")||n.has("ArrowLeft"),r=this.held("right")||n.has("KeyD")||n.has("ArrowRight"),o=(s?1:0)-(r?1:0),a=o===0?6:Math.sign(o)!==Math.sign(this.steer)?8:3.6;this.steer+=Math.max(-a*t,Math.min(a*t,o-this.steer)),e.steer=this.steer,e.throttle=this.held("gas")||n.has("KeyW")||n.has("ArrowUp")?1:0,e.brake=this.held("brake")||n.has("KeyS")||n.has("ArrowDown")?1:0,e.hand=this.held("hand")||n.has("Space")?1:0,e.down=this.held("down")||n.has("KeyQ")?1:0}};var Pa=class{constructor(){this.vol=.7,this.enabled=!0,this.ok=!1,this.run=!1}unlock(){if(this.ok){this.sync();return}try{let t=this.a=new(window.AudioContext||window.webkitAudioContext),e=this.master=t.createGain(),n=t.createDynamicsCompressor();e.connect(n),n.connect(t.destination);let s=this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate),r=s.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=Math.random()*2-1;let o=(a,c,l)=>{let h=t.createBufferSource();h.buffer=s,h.loop=!0;let f=t.createBiquadFilter();f.type=a,f.frequency.value=c,f.Q.value=l;let u=t.createGain();return u.gain.value=0,h.connect(f),f.connect(u),u.connect(e),h.start(),{g:u,f}};this.eg=t.createGain(),this.eg.gain.value=0,this.ef=t.createBiquadFilter(),this.ef.type="lowpass",this.ef.frequency.value=700,this.o=[["sawtooth",1,.34],["square",.5,.26],["sawtooth",1.504,.12]].map(([a,c,l])=>{let h=t.createOscillator(),f=t.createGain();return h.type=a,f.gain.value=l,h.connect(f),f.connect(this.ef),h.start(),{o:h,k:c}}),this.ef.connect(this.eg),this.eg.connect(e),this.tyre=o("bandpass",900,2.2),this.scrape=o("bandpass",2400,.9),this.wind=o("lowpass",420,.3),this.ok=!0,this.sync()}catch{this.ok=!1}}sync(){if(!this.ok)return;let t=this.enabled&&this.vol>0&&this.run;this.master.gain.setTargetAtTime(t?this.vol:0,this.a.currentTime,.02),t?this.a.resume():this.a.state==="running"&&setTimeout(()=>{this.enabled&&this.vol>0&&this.run||this.a.suspend()},90)}set(t){this.run!==t&&(this.run=t,this.sync())}frame(t,e=1){if(!this.ok||!this.run)return;let n=this.a.currentTime,s=t.spec.engine==="ev",r=(s?70+t.speed*14:22+t.rpm/60*(t.spec.hp>450?1.7:1.4))*e,o=t.thr||0;for(let{o:l,k:h}of this.o)l.frequency.setTargetAtTime(r*h*1.6,n,.03);this.ef.frequency.setTargetAtTime((s?900:260+t.rpm*.16+o*900)*e,n,.05),this.eg.gain.setTargetAtTime((s?.03+o*.05:.1+o*.16)*(t.engine<.05?0:1),n,.05);let a=0,c=0;for(let l of t.wheels)l.contact&&(a=Math.max(a,l.slip),l.surf?.off&&c++);this.tyre.f.frequency.setTargetAtTime((c>1?380:760+a*380)*e,n,.05),this.tyre.f.Q.setTargetAtTime(c>1?.5:5,n,.1),this.tyre.g.gain.setTargetAtTime(a*(c>1?.35:.75),n,.05),this.scrape.g.gain.setTargetAtTime(Math.min(.4,(t.scrape||0)*.03),n,.04),this.wind.f.frequency.setTargetAtTime((t.flight?.level>.05?700+t.flight.level*500:420)*e,n,.1),this.wind.g.gain.setTargetAtTime(Math.min(.6,t.speed*.005+c*t.speed*.002+(t.flight?.level||0)*.28),n,.1)}hit(t,e,n=0){if(!this.ok||!this.run)return;let s=this.a,r=s.currentTime,o=Math.min(1,t/22)/(1+n*.05);if(o<.03)return;let a=(c,l,h,f,u)=>{let m=s.createBufferSource();m.buffer=this.noise,m.playbackRate.value=u;let p=s.createBiquadFilter();p.type=c,p.frequency.value=l;let y=s.createGain();y.gain.setValueAtTime(f,r),y.gain.exponentialRampToValueAtTime(.001,r+h),m.connect(p),p.connect(y),y.connect(this.master),m.start(r,Math.random()),m.stop(r+h)};a("lowpass",260+o*300,.25+o*.4,o*1.5,.7),a("bandpass",1500,.12+o*.35,o*.7,1),e==="glass"&&a("highpass",4200,.5,.3,1.4)}clatter(t,e=0){if(!this.ok||!this.run)return;let n=this.a,s=n.currentTime,r=Math.min(26,3+t*.5);for(let o=0;o<r;o++){let a=s+.02+Math.random()*(.25+r*.045),c=n.createBufferSource(),l=n.createBiquadFilter(),h=n.createGain();c.buffer=this.noise,l.type="bandpass",l.frequency.value=1500+Math.random()*2600,l.Q.value=7,h.gain.setValueAtTime(1e-4,s),h.gain.setValueAtTime(.55/(1+e*.05),a),h.gain.exponentialRampToValueAtTime(.001,a+.05),c.connect(l),l.connect(h),h.connect(this.master),c.start(a,Math.random()),c.stop(a+.06)}}horn(){if(!this.ok||!this.run)return;let t=this.a,e=t.currentTime;for(let n of[392,494]){let s=t.createOscillator(),r=t.createGain();s.type="square",s.frequency.value=n,r.gain.setValueAtTime(.05,e),r.gain.setTargetAtTime(0,e+.4,.03),s.connect(r),r.connect(this.master),s.start(),s.stop(e+.6)}}};var rd="drift92",$t={car:"k92",map:"polygon",colors:{},quality:/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)?"medium":"high",volume:.7,sound:!0,assist:!0,fps:!1,best:0};try{Object.assign($t,JSON.parse(localStorage.getItem(rd)||"{}"))}catch{}["low","medium","high"].includes($t.quality)||($t.quality="medium");var Ss=()=>{try{localStorage.setItem(rd,JSON.stringify($t))}catch{}};var od=["kubik","voltr"],_n=[...od.map(ei),...ia.filter(i=>!od.includes(i.id))],Yt=i=>document.getElementById(i),Ji=Yt("root"),on=new Pa,Oa=new Ia(Ji),me=new Ca,zh={drop(){}},hd={low:{pr:1,sh:0,part:90,tr:.55,ph:!1},medium:{pr:1.5,sh:1024,part:180,tr:.8,ph:!1},high:{pr:2,sh:2048,part:320,tr:1,ph:!0}},qe,Ye=hd[$t.quality],un,$n,Fh,uy,xr,$i,qt=null,Te="",kh="menu",mr=1,dn=0,Da=!1,Na=1,Bh=i=>$t.colors[i]||ei(i).color;function fy(){let i=Yt("gl");qe=new Vo({canvas:i,antialias:$t.quality!=="low",powerPreference:"high-performance"}),qe.outputColorSpace=De,qe.toneMapping=Yl,qe.toneMappingExposure=1.12,qe.shadowMap.type=ql,i.addEventListener("webglcontextlost",t=>{t.preventDefault(),Si("\u0412\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 \u0441\u0431\u0440\u043E\u0441\u0438\u043B\u0430 \u0433\u0440\u0430\u0444\u0438\u043A\u0443 \u2014 \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u043A\u0430\u044E"),setTimeout(()=>location.reload(),900)})}function dy(i){let t=new Qs(qe),e=new js;e.add(Ch(i));let n=(o,a,c,l,h,f)=>{let u=new se(new rn(l,h),new Ue({color:new Ft(f,f,f*.95),side:ae,fog:!1}));u.position.set(o,a,c),u.lookAt(0,0,0),e.add(u)};n(i.dir[0]*60,i.dir[1]*60,i.dir[2]*60,22,22,9),n(-40,46,0,60,8,1.6);let s=new se(new er(1400,24),new Ue({color:i.gnd}));s.rotation.x=-Math.PI/2,s.position.y=-6,e.add(s);let r=t.fromScene(e,.02,.1,2e3).texture;return t.dispose(),r}function ud(i,t,e){let n=new Qo(t.amb,t.gnd,1),s=new jo(t.sun,3);if(s.position.set(...t.dir).multiplyScalar(60),s.castShadow=Ye.sh>0,Ye.sh){s.shadow.mapSize.set(Ye.sh,Ye.sh);let r=s.shadow.camera;r.left=r.bottom=-e,r.right=r.top=e,r.near=1,r.far=180,s.shadow.bias=-5e-4,s.shadow.normalBias=.05}return i.add(n,s,s.target),i.environment=dy(t),i.environmentIntensity=.8,[s,n]}function py(i,t){let e=document.createElement("canvas");e.width=1024,e.height=Math.round(1024*t/i);let n=e.getContext("2d"),s=e.height;n.fillStyle="#ece8dd",n.fillRect(0,0,1024,s);let r=(c,l,h)=>{n.fillStyle=h,n.beginPath(),n.moveTo(c,s),n.lineTo(c+l,s),n.lineTo(c+l+s*.62,0),n.lineTo(c+s*.62,0),n.fill()};r(120,210,"#d8322b"),r(345,78,"#0f8f88"),r(438,34,"#4b2a7b"),n.fillStyle="#dcd6c7",n.fillRect(0,s*.72,1024,s*.28);let o=n.createLinearGradient(0,s*.72,0,s);o.addColorStop(0,"rgba(90,80,60,.28)"),o.addColorStop(.35,"rgba(90,80,60,0)"),n.fillStyle=o,n.fillRect(0,s*.72,1024,s*.28);let a=new Ln(e);return a.colorSpace=De,a}function fd(){$n=new js;let i={...Aa.polygon,sky:["#ffffff","#f1ede2","#d8d2c4"],dir:[.5,.75,.5],gnd:"#cfc8b8"};ud($n,i,5),$n.environmentIntensity=.9;let t=new se(new rn(40,40),new Zo({opacity:.33}));if(t.rotation.x=-Math.PI/2,t.receiveShadow=!0,$n.add(t),!Ye.sh){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d"),s=n.createRadialGradient(32,32,4,32,32,32);s.addColorStop(0,"rgba(0,0,0,.5)"),s.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new se(new rn(2.6,5.4),new Ue({map:new Ln(e),transparent:!0}));r.rotation.x=-Math.PI/2,r.position.y=.004,$n.add(r)}}var gr=new Fe(32,1.8,.1,100),fn={yaw:.72,pitch:.17,dist:11};function yr(i){xr&&xr.dispose(),$i=new Gi(ei(i)),$i.pos=[...$i.com],$i.sync(),$i.rail=!0;for(let t of $i.wheels)t.steer=t.i<2?.32:0;xr=new bs($n,$i,Bh(i))}var oi=0,On=0;function _r(){let i=innerHeight>innerWidth*1.02;Yt("turn").classList.toggle("show",i&&!Da),Ji.classList.toggle("rot",i&&Da),oi=Ji.clientWidth,On=Ji.clientHeight,!(!oi||!On||!qe)&&(qe.setPixelRatio(Math.max(.6,Math.min(Ye.pr,devicePixelRatio||1)*Na)),qe.setSize(oi,On,!1),me.c.aspect=gr.aspect=oi/On,me.c.updateProjectionMatrix(),gr.updateProjectionMatrix(),$n&&($n.background?.dispose?.(),$n.background=py(oi,On)),i&&!Da&&Te==="hud"&&an("pause"))}function an(i){i==="settings"&&(kh=Te==="pause"?"pause":"menu"),Te=i,Oa.clear(),document.querySelectorAll(".scr").forEach(t=>t.classList.toggle("show",t.id===i)),zh.drop(),on.set(i==="hud"),i==="menu"&&(Hh(),dn=_n.findIndex(t=>t.id===$t.car),yr($t.car)),i==="garage"&&(yr(_n[dn].id),fn.yaw=.72,fn.pitch=.17,vr()),i==="maps"&&dd(),i==="settings"&&pd(),i==="pause"&&(Yt("pInfo").textContent=`${rr($t.map).name}. \u041B\u0443\u0447\u0448\u0438\u0439 \u0437\u0430\u043D\u043E\u0441: ${Math.round($t.best)} \u043E\u0447\u043A\u043E\u0432.`)}var Hh=()=>{Yt("selCar").textContent=ei($t.car).name,Yt("selMap").textContent="\u041A\u0430\u0440\u0442\u0430: "+rr($t.map).name};function vr(){let i=_n[dn];Yt("gName").textContent=i.name,Yt("gA").textContent=`${i.type}, ${wf[i.drive]} \u043F\u0440\u0438\u0432\u043E\u0434`,Yt("gB").textContent=`${i.hp} \u043B. \u0441., ${i.mass} \u043A\u0433`,Yt("pick").textContent=i.id===$t.car?"\u0412\u042B\u0411\u0420\u0410\u041D\u0410":"\u0412\u042B\u0411\u0420\u0410\u0422\u042C";let t=Yt("strip");[...t.children].forEach((n,s)=>n.classList.toggle("on",s===dn));let e=t.children[dn];e&&t.scrollTo({left:e.offsetLeft-t.clientWidth/2+56,behavior:"smooth"}),[...Yt("colors").children].forEach(n=>n.classList.toggle("on",n.dataset.c===Bh(i.id)))}function dd(){let i=Yt("mapg");if(!i.children.length)for(let t in oa){let e=rr(t),n=document.createElement("button");n.innerHTML=`<div class="im"></div><div class="tx"><span class="nm">${e.name}</span>${e.desc}</div>`,n.firstChild.style.backgroundImage=`url(${Ih(e,260).canvas.toDataURL("image/jpeg",.85)})`,n.dataset.map=t,n.onclick=()=>{$t.map=t,Ss(),dd(),Hh(),an("menu")},i.append(n)}[...i.children].forEach(t=>t.classList.toggle("on",t.dataset.map===$t.map))}function pd(){let i=(t,e)=>[...Yt(t).children].forEach(n=>n.classList.toggle("on",n.dataset.v===String(e)));i("sQ",$t.quality),i("sS",$t.sound?1:0),i("sA",$t.assist?1:0),i("sF",$t.fps?1:0),Yt("vol").value=Math.round($t.volume*100)}var Oh=0;function Si(i,t=2){let e=Yt("msg");e.textContent=i,e.style.display="block",Oh=t}function md(){if(qt){for(let i of qt.views)i.dispose(qt.world);qt.map3.dispose(),qt.fx.dispose(),un.environment?.dispose(),qt=null,un=null}}function my(){Yt("lt").textContent=`\u0421\u0442\u0440\u043E\u044E \u043A\u0430\u0440\u0442\u0443 \xAB${rr($t.map).name}\xBB\u2026`,an("load"),setTimeout(()=>{try{gd(),an("hud")}catch(i){console.error(i),Yt("lt").textContent="\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0443: "+i.message,setTimeout(()=>an("menu"),2500)}},60)}function gd(){md(),un=new js;let i=rr($t.map),t=Aa[i.id];un.fog=new Go(new Ft(t.sky[2]).lerp(new Ft(t.sky[1]),.5),...t.fog),[Fh,uy]=ud(un,t,30);let e=new ha(i),n=sd(i,un,Ye),s=e.add(new Gi(ei($t.car)));s.assist=$t.assist;let r=[new bs(un,s,Bh($t.car))];for(let h of i.parked){let f=e.add(new Gi(ei(h.car)));f.parked=!0,f.reset(h.x,i.height(h.x,h.z),h.z,h.yaw),r.push(new bs(un,f,h.color||ei(h.car).color,!1))}let o=i.spawn;s.reset(o.x,i.height(o.x,o.z),o.z,o.yaw);let a=i.traffic?new da(e,s,Ye.tr):null;if(a)for(let h of a.drivers)r.push(new bs(un,h.v,h.v.color,!1));let c=new Bi(.19,.7,10);c.translate(0,0,0);let l=new Re({color:"#e4572e",roughness:.6});e.cones=i.cones.map(([h,f])=>{let u=new se(c,l);u.castShadow=!0;let m=i.height(h,f);return u.position.set(h,m+.35,f),un.add(u),{x:h,y:m,z:f,m:u,d:null}}),qt={world:e,map:i,map3:n,v:s,views:r,traffic:a,fx:new Ra(un,Ye.part),mini:Ih(i,208),drift:0,hold:0,last:0,t:0},r.forEach(h=>h.update(0)),me.snap(s),Gh(1),Vh(),qe.shadowMap.enabled=Ye.sh>0,qe.compile(un,me.c)}function Vh(){let i=qt?.v.flight,t=!!i?.on;Yt("flyB").hidden=!i,Yt("flyB").textContent=t?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C":"\u0412\u0437\u043B\u0435\u0442\u0435\u0442\u044C",Yt("flyB").classList.toggle("on",t),Yt("flyB").setAttribute("aria-pressed",t),Ji.classList.toggle("fly",t),Yt("handB").textContent=t?"\u0412\u0432\u0435\u0440\u0445":"\u0420\u0443\u0447\u043D\u0438\u043A",Yt("gearT").textContent=t?"\u0432\u044B\u0441\u043E\u0442\u0430, \u043C:":"\u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0430",qt&&(qt.flyOn=t)}var Fa=i=>qt.views.find(t=>t.v===i);function ad(){if(!qt)return;let i=qt.v,t=[...i.v];return i.repair(),Fa(i).restore(qt.world),i.sleep=!1,Si("\u041C\u0430\u0448\u0438\u043D\u0430 \u043A\u0430\u043A \u043D\u043E\u0432\u0430\u044F",1.3),t}function gy(){if(!qt)return;let i=qt.v,t=qt.map,[e,n]=fa(qt.world,i.pos[0],i.pos[2],2.7,i);i.place(e,t.height(e,n),n,i.yaw,!0),me.snap(i)}function xd(){let i=qt.v,t=qt.map.spawn;Fa(i).restore(qt.world),i.repair();let[e,n]=fa(qt.world,t.x,t.z,2.7,i);i.reset(e,qt.map.height(e,n),n,t.yaw);for(let s of qt.world.cones)if(s.d){let r=qt.world.debris.indexOf(s.d);r>=0&&qt.world.debris.splice(r,1),s.d=null,s.m.position.set(s.x,s.y+.35,s.z),s.m.quaternion.identity()}for(let s of qt.views)if(s.v.parked&&!s.v.isTraffic&&s.v!==i){let r=qt.map.parked[qt.views.indexOf(s)-1];s.restore(qt.world),s.v.reset(r.x,qt.map.height(r.x,r.z),r.z,r.yaw)}qt.fx.clear(),me.snap(i),Gh(1),qt.drift=0,qt.hold=0}var xy=.2;function Gh(i){mr=i,Yt("slowB").classList.toggle("on",i!==1),Yt("slowB").setAttribute("aria-pressed",i!==1)}var Fn={play:my,pause:()=>an("pause"),resume:()=>an("hud"),back:()=>an(kh),menu:()=>{an("menu"),md()},cam:()=>{me.drop(),me.mode=(me.mode+1)%4,Si(["\u041A\u0430\u043C\u0435\u0440\u0430: \u0441\u0437\u0430\u0434\u0438","\u041A\u0430\u043C\u0435\u0440\u0430: \u0438\u0437 \u0441\u0430\u043B\u043E\u043D\u0430","\u041A\u0430\u043C\u0435\u0440\u0430: \u0441 \u043A\u0430\u043F\u043E\u0442\u0430","\u041A\u0430\u043C\u0435\u0440\u0430: \u0438\u0437\u0434\u0430\u043B\u0435\u043A\u0430"][me.mode],1)},repair:ad,repairx:()=>{ad(),Fn.resume()},recover:gy,restart:()=>{xd(),Fn.resume()},slow:()=>Gh(mr===1?xy:1),fly:()=>{let i=qt?.v.flight;if(i){if(qt.v.engine<.1&&!i.on){Si("\u0411\u0430\u0442\u0430\u0440\u0435\u044F \u0440\u0430\u0437\u0431\u0438\u0442\u0430: \u043D\u0443\u0436\u0435\u043D \u0440\u0435\u043C\u043E\u043D\u0442",1.6);return}i.toggle(),Vh(),Si(i.on?"\u041F\u043E\u043B\u0451\u0442: \u0434\u0435\u0440\u0436\u0438\u0442\u0435 \xAB\u0412\u0432\u0435\u0440\u0445\xBB, \u0433\u0430\u0437 \u2014 \u0432\u043F\u0435\u0440\u0451\u0434":i.alt>2?"\u0414\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u0438 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u044B!":"\u0415\u0434\u0435\u043C \u043F\u043E \u0437\u0435\u043C\u043B\u0435",1.6)}},full:async()=>{try{if(document.fullscreenElement){await document.exitFullscreen();return}let i=document.documentElement,t=i.requestFullscreen||i.webkitRequestFullscreen;if(!t)throw 0;await t.call(i);try{await window.screen.orientation?.lock?.("landscape")}catch{}}catch{Si("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0434\u0430\u0451\u0442 \u043F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D \u2014 \u0438\u0433\u0440\u0430\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u0438 \u0442\u0430\u043A",2.5),Yt("sQ").scrollIntoView?.()}}};Ji.addEventListener("click",i=>{on.unlock();let t=i.target.closest("button");if(!t)return;let e=t.dataset;if(e.go)an(e.go);else if(e.do)Fn[e.do]();else if(e.car)dn=(dn+ +e.car+_n.length)%_n.length,yr(_n[dn].id),vr();else if(e.view){let n=[[0,.1],[Math.PI/2,.08],[Math.PI,.12],[.001,1.45]][e.view];fn.yaw=n[0],fn.pitch=n[1]}});Yt("pick").onclick=()=>{$t.car=_n[dn].id,Ss(),vr(),an("menu")};_n.forEach((i,t)=>{let e=document.createElement("button");e.innerHTML=kf(i)+i.name,e.onclick=()=>{dn=t,yr(i.id),vr()},Yt("strip").append(e)});Vr.forEach(i=>{let t=document.createElement("button");t.style.background=i,t.dataset.c=i,t.setAttribute("aria-label","\u0426\u0432\u0435\u0442 "+i),t.onclick=()=>{$t.colors[_n[dn].id]=i,Ss(),xr.setColor(i),vr()},Yt("colors").append(t)});var za=(i,t)=>Yt(i).addEventListener("click",e=>{let n=e.target.dataset.v;n!==void 0&&(t(n),Ss(),pd())});za("sQ",i=>{if($t.quality=i,Ye=hd[i],Na=1,Eh(Ye.ph),fd(),yr(_n[dn].id),qt){let t={p:[...qt.v.pos],y:qt.v.yaw};gd();let[e,n]=fa(qt.world,t.p[0],t.p[2],2.7,qt.v);qt.v.place(e,qt.map.height(e,n),n,t.y),me.snap(qt.v)}_r()});za("sS",i=>{$t.sound=on.enabled=i==="1",on.sync()});za("sA",i=>{$t.assist=i==="1",qt&&(qt.v.assist=$t.assist)});za("sF",i=>{$t.fps=i==="1",Yt("fps").textContent=""});Yt("vol").oninput=i=>{$t.volume=on.vol=i.target.value/100,on.sync(),Ss()};Oa.on.blur=()=>{Te==="hud"?an("pause"):on.set(!1),zh.drop()};Oa.on.key=i=>{if(on.unlock(),Te==="hud"){let t={KeyR:Fn.recover,KeyF:Fn.repair,KeyC:Fn.cam,KeyV:Fn.slow,KeyG:Fn.fly,Escape:Fn.pause}[i];return t?(t(),!0):/Arrow|Space|Key[WASDQ]/.test(i)}if(i==="Escape"){let t={pause:Fn.resume,settings:Fn.back,garage:()=>an("menu"),maps:()=>an("menu")}[Te];return t?.(),!0}if(Te==="garage"&&(i==="ArrowLeft"||i==="ArrowRight"))return dn=(dn+(i==="ArrowLeft"?-1:1)+_n.length)%_n.length,yr(_n[dn].id),vr(),!0};{let i=new Map,t=0,e=r=>Ji.classList.contains("rot")?[r.clientY,-r.clientX]:[r.clientX,r.clientY],n=()=>Te==="garage"||Te==="menu";zh.drop=()=>{i.clear(),t=0,me.hold(!1)},Ji.addEventListener("pointerdown",r=>{r.target.closest("button,[data-act]")||!(Te==="hud"||n())||(i.set(r.pointerId,e(r)),t=0,Te==="hud"&&me.hold(!0))}),addEventListener("pointermove",r=>{let o=i.get(r.pointerId);if(!o)return;let a=e(r),c=a[0]-o[0],l=a[1]-o[1];if(i.set(r.pointerId,a),i.size>=2){let[h,f]=[...i.values()],u=Math.hypot(h[0]-f[0],h[1]-f[1]);t>0&&u>0&&(Te==="hud"?me.zoom(t/u):fn.dist=Math.max(3,Math.min(24,fn.dist*t/u))),t=u;return}Te==="hud"?me.turn(c,l):(fn.yaw-=c*.008,fn.pitch=Math.max(.03,Math.min(1.45,fn.pitch+l*.006)))});let s=r=>{i.delete(r.pointerId)&&(t=0,i.size||me.hold(!1))};addEventListener("pointerup",s),addEventListener("pointercancel",s),addEventListener("wheel",r=>{Te==="hud"&&me.zoom(1+Math.max(-.5,Math.min(.5,r.deltaY*.001)))},{passive:!0})}Yt("rotB").onclick=()=>{Da=!0,_r()};addEventListener("resize",_r);addEventListener("orientationchange",()=>setTimeout(_r,250));var Dh=i=>i>.85?"#15171c":i>.55?"#d9a21b":i>0?"#d8322b":"none";function yy(){let i=qt,t=i.world,e=i.v;for(let n of t.events){let s=n.pos||n.car?.pos,r=s?Math.hypot(s[0]-e.pos[0],s[2]-e.pos[2]):0;if(n.type==="hit"){on.hit(n.speed,n.kind,r);for(let o of[n.car,n.other])if(o?.spec.bricks){let a=Fa(o)?.onEvent(n,t);a&&on.clatter(a,r)}if(n.speed>3&&r<60&&((n.kind!=="ground"||n.speed>5)&&i.fx.sparks(n.pos,n.n,n.car.v,Math.min(16,n.speed*.8)),n.kind==="ground"&&i.map.surface(s[0],s[2]).off))for(let o=0;o<5;o++)i.fx.dust(...s,1,n.car.v);(n.car===e||n.other===e)&&(me.shake=Math.min(.5,me.shake+n.speed*.02),n.speed>4&&(i.hold=0,i.drift=0))}else n.type==="panel"||n.type==="wheel"?(Fa(n.car)?.onEvent(n,t),n.car===e&&(n.type==="wheel"||n.state===2)&&Si(n.type==="wheel"?"\u041E\u0442\u043E\u0440\u0432\u0430\u043D\u043E \u043A\u043E\u043B\u0435\u0441\u043E":`\u041E\u0442\u043E\u0440\u0432\u0430\u043D\u043E: ${Lf[n.panel]}`,1.4)):n.type==="glass"&&n.state===3?(i.fx.shards(n.car.toWorld(0,n.car.shape.H*.85,0,[0,0,0]),n.car.v,Math.min(26,Ye.part/5)),on.hit(9,"glass",r)):n.type==="landed"?Si("\u041C\u044F\u0433\u043A\u0430\u044F \u043F\u043E\u0441\u0430\u0434\u043A\u0430!",1.4):n.type==="horn"?r<40&&on.horn():n.type==="cone"&&on.hit(3,"cone",r)}t.events.length=0}function _y(i){let t=qt,e=t.map;for(let n of t.world.cars)if(!(n.rail||n.sleep)&&!(n!==t.v&&Math.hypot(n.pos[0]-t.v.pos[0],n.pos[2]-t.v.pos[2])>60)){for(let s of n.wheels){let r=n.uid=n.uid||++vy,o=r*4+s.i;s.w=n.spec.ww*.9;let a=s.contact?s.slip:0,c=s.surf?.off,l=s.surf?.mu<.2;t.fx.mark(o,s,null,l?0:c?n.speed>1&&s.contact?.35:0:a>.12?Math.min(1,a*1.6):0,c?[.2,.15,.1]:[.03,.03,.035],e),!c&&!l&&a>.2&&Math.random()<i*34*a*(Ye.part/200)&&t.fx.smoke(...s.cp,Math.min(1,a*1.5),n.v),c&&s.contact&&Math.random()<i*(n.speed*.5+a*22)*(Ye.part/220)&&t.fx.dust(...s.cp,.5+a*.5,n.v,s.surf.mu<.5)}if(n.flight?.on&&n.flight.alt<7&&Math.random()<i*60*(Ye.part/220)*n.flight.level){let s=Math.random()*4|0,r=Math.random()*6.28,o=3+(7-n.flight.alt)*.7,[a,c]=n.flight.at[s],l=n.toWorld(a,0,c,[0,0,0]),h=n.flight.ground(e,l[0],l[1],l[2]),f=e.surface(l[0],l[2]).off,u=1-n.flight.alt/7;t.fx.emit(l[0],h+.15,l[2],Math.cos(r)*o,.4+Math.random()*.8,Math.sin(r)*o,1.1,.35,2.4,...f?[.68,.57,.42]:[.82,.82,.83],(f?.3:.15)*u,0,1.6)}if(n.scrape>3&&n.scrapeP&&Math.random()<i*26&&t.fx.sparks(n.scrapeP,[0,.5,0],n.v,2),n.engine<.55&&Math.random()<i*9){let s=n.toWorld(0,n.shape.shoulder(n.shape.zAF),n.spec.engine==="mid"?n.shape.zAR:n.shape.zAF,[0,0,0]),r=n.engine<.25?.3:.8;t.fx.emit(s[0],s[1],s[2],Math.random()-.5,1.5,Math.random()-.5,2.2,.3,2.4,r,r,r,.13,-.4,1)}}}var vy=0;function My(i){let t=qt,e=t.v,n=Math.abs(e.slipAngle)*57.3,s=e.speed>7&&e.fwd>2&&n>12&&n<100&&e.air<3;s?(t.drift+=n*e.speed*i*.25,t.hold=1):t.hold>0&&(t.hold-=i,t.hold<=0&&(t.drift>$t.best&&($t.best=t.drift,Ss(),t.drift>300&&Si("\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434 \u0437\u0430\u043D\u043E\u0441\u0430: "+Math.round(t.drift),1.8)),t.drift=0));let r=Yt("pts");t.drift>30?r.innerHTML=`${Math.round(t.drift)}<small>${s?Math.round(n)+"\xB0":"\u0437\u0430\u043D\u043E\u0441 \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u043D"}</small>`:r.firstChild&&(r.textContent="")}var cd=0;function by(i){let t=qt,e=t.v;if(Yt("spd").textContent=Math.round(e.speed*3.6),e.flight&&t.flyOn!==e.flight.on&&Vh(),Yt("gear").textContent=e.flight?.on?Math.round(e.flight.alt):e.reverse?"R":e.gear,Yt("rpm").style.width=Math.min(100,e.rpm/e.red*100)+"%",(cd-=i)>0)return;cd=.12,t.dv!==e.damageVersion&&(t.dv=e.damageVersion,e.wheels.forEach((o,a)=>Yt("d"+a).setAttribute("fill",o.attached?Dh(o.health):"none")),Yt("dE").setAttribute("fill",Dh(Math.max(.01,e.engine))),Yt("dT").setAttribute("fill",Dh(Math.max(.01,e.trans))),Yt("why").style.display=e.reason?"block":"none",Yt("why").textContent=e.reason);let n=Yt("mini").getContext("2d"),s=t.mini;n.drawImage(s.canvas,0,0);let r=(o,a,c)=>{n.fillStyle=c,n.beginPath(),n.arc(s.px(o[0]),s.pz(o[2]),a,0,7),n.fill()};for(let o of t.world.cars)o!==e&&r(o.pos,3.5,o.maxHit>.05?"#d8322b":"#fff");n.save(),n.translate(s.px(e.pos[0]),s.pz(e.pos[2])),n.rotate(-e.yaw),n.fillStyle="#15171c",n.strokeStyle="#fff",n.lineWidth=2,n.beginPath(),n.moveTo(0,-11),n.lineTo(8,9),n.lineTo(-8,9),n.closePath(),n.fill(),n.stroke(),n.restore()}var ld=0,La=0,Uh=0,Nh=0,Ua={fps:0,ms:0};function yd(i,t=!0){if(Oh>0&&(Oh-=i)<=0&&(Yt("msg").style.display="none"),Te==="hud"){let e=qt,n=e.v;Oa.read(i,n.input);let s=i*mr;e.world.advance(s,mr===1?12:48,mr===1?Mi:Uf),yy(),_y(s),My(s),(n.pos[1]<-40||!isFinite(n.pos[0]))&&xd(),e.fx.update(s,On*qe.getPixelRatio());for(let o of e.views)o.update(s,e.world);for(let o of e.world.cones)o.d&&(o.m.position.set(...o.d.pos),o.m.quaternion.set(...o.d.q));e.views[0].setInside(me.cabin,Yt("mini")),me.update(n,e.world,i);let r=e.map3.theme.dir;Fh.target.position.set(...n.pos),Fh.position.set(n.pos[0]+r[0]*80,n.pos[1]+r[1]*80,n.pos[2]+r[2]*80),!me.hood&&!me.cabin?me.c.setViewOffset(oi,On,0,On*.09,oi,On):me.c.clearViewOffset(),on.frame(n,mr===1?1:.5),by(i),t&&(me.cabin&&$t.quality!=="low"&&(e.mf=(e.mf||0)+1)%3===1&&e.views[0].pit.reflect(qe,un,e.views[0].root),qe.render(un,me.c))}else if(Te==="pause"||Te==="settings"&&kh==="pause")t&&qt&&qe.render(un,me.c);else if($n&&xr){Te==="menu"&&(fn.yaw+=i*.12),xr.update(i);let e=$i.shape.L,n=(Te==="garage"?fn.dist*.9:8.4)*e/4.5,s=Math.cos(fn.pitch),r=.55;gr.position.set(Math.sin(fn.yaw)*s*n,r+Math.sin(fn.pitch)*n,Math.cos(fn.yaw)*s*n),gr.lookAt(0,r,0);let o=Te==="menu"?.17:0,a=Te==="garage"?.13:-.02;gr.setViewOffset(oi,On,oi*o,On*a,oi,On),qe.shadowMap.enabled=Ye.sh>0,t&&qe.render($n,gr)}}var Wh=function(i){requestAnimationFrame(e=>Wh(e));let t=Math.min(.1,(i-ld)/1e3||.016);ld=i,!Yt("turn").classList.contains("show")&&(yd(t),La+=t,Uh++,La>.5&&(Ua.fps=Uh/La,$t.fps&&(Yt("fps").textContent=Math.round(Ua.fps)+" FPS"),Te==="hud"&&Ua.fps<27?++Nh>5&&Na>.55&&(Na*=.85,Nh=0,_r()):Nh=0,La=Uh=0))};document.querySelectorAll(".scr").forEach(i=>i.classList.toggle("show",i.id==="load"));try{fy(),Eh(Ye.ph),on.vol=$t.volume,on.enabled=$t.sound,fd(),oa[$t.map]||($t.map="polygon"),an("menu"),_r(),requestAnimationFrame(Wh),document.fonts?.ready.then(()=>Hh())}catch(i){console.error(i),Yt("lt").textContent="\u041D\u0443\u0436\u0435\u043D \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0441 WebGL 2. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0438\u043B\u0438 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435."}window.DRIFT_PWA&&"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register("./sw.js").catch(()=>{});window.D92={get G(){return qt},go:an,state:$t,tick:yd,stats:Ua,cam:me,DO:Fn,get screen(){return Te},CARS:_n,renderer:()=>qe,stop(){Wh=()=>{}}};export{Ua as stats};
