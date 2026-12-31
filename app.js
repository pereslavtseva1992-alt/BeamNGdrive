var Ld=Object.defineProperty;var Dd=(i,t,e)=>t in i?Ld(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Er=(i,t,e)=>Dd(i,typeof t!="symbol"?t+"":t,e);var ih="170";var Ud=0,su=1,Nd=2;var uf=1,sh=2,gi=3,zi=0,en=1,ce=2,Fi=0,Hs=1,Uo=2,ru=3,ou=4,Fd=5,os=100,kd=101,zd=102,Od=103,Bd=104,Hd=200,Vd=201,Gd=202,Wd=203,Pc=204,Lc=205,Xd=206,qd=207,Yd=208,Zd=209,$d=210,Jd=211,Kd=212,Qd=213,jd=214,Dc=0,Uc=1,Nc=2,Xs=3,Fc=4,kc=5,zc=6,Oc=7,ff=0,t0=1,e0=2,ki=0,n0=1,i0=2,s0=3,rh=4,r0=5,o0=6,a0=7;var df=300,qs=301,Ys=302,Bc=303,Hc=304,la=306,Oi=1e3,ls=1001,Vc=1002,An=1003,c0=1004;var no=1005;var ti=1006,Ka=1007;var hs=1008;var vi=1009,pf=1010,mf=1011,zr=1012,oh=1013,us=1014,ei=1015,Xr=1016,ah=1017,ch=1018,Zs=1020,gf=35902,xf=1021,yf=1022,Wn=1023,_f=1024,vf=1025,Vs=1026,$s=1027,lh=1028,hh=1029,Mf=1030,uh=1031;var fh=1033,Co=33776,Io=33777,Po=33778,Lo=33779,Gc=35840,Wc=35841,Xc=35842,qc=35843,Yc=36196,Zc=37492,$c=37496,Jc=37808,Kc=37809,Qc=37810,jc=37811,tl=37812,el=37813,nl=37814,il=37815,sl=37816,rl=37817,ol=37818,al=37819,cl=37820,ll=37821,Do=36492,hl=36494,ul=36495,bf=36283,fl=36284,dl=36285,pl=36286;var No=2300,ml=2301,Qa=2302,au=2400,cu=2401,lu=2402;var l0=3200,h0=3201;var wf=0,u0=1,Ni="",Ne="srgb",nr="srgb-linear",ha="linear",xe="srgb";var Es=7680;var hu=519,f0=512,d0=513,p0=514,Sf=515,m0=516,g0=517,x0=518,y0=519,uu=35044;var fu="300 es",yi=2e3,Fo=2001,Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ja=Math.PI/180,gl=180/Math.PI;function qr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function qe(i,t,e){return Math.max(t,Math.min(e,i))}function _0(i,t){return(i%t+t)%t}function tc(i,t,e){return(1-e)*i+e*t}function Tr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Nt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],y=s[0],g=s[3],m=s[6],_=s[1],E=s[4],x=s[7],M=s[2],v=s[5],b=s[8];return r[0]=o*y+a*_+c*M,r[3]=o*g+a*E+c*v,r[6]=o*m+a*x+c*b,r[1]=l*y+h*_+u*M,r[4]=l*g+h*E+u*v,r[7]=l*m+h*x+u*b,r[2]=f*y+d*_+p*M,r[5]=f*g+d*E+p*v,r[8]=f*m+d*x+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=u*y,t[1]=(s*l-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=f*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ec.makeScale(t,e)),this}rotate(t){return this.premultiply(ec.makeRotation(-t)),this}translate(t,e){return this.premultiply(ec.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ec=new jt;function Ef(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function v0(){let i=ko("canvas");return i.style.display="block",i}var du={};function Dr(i){i in du||(du[i]=!0,console.warn(i))}function M0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function b0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function w0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ae={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===xe&&(i.r=_i(i.r),i.g=_i(i.g),i.b=_i(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===xe&&(i.r=Gs(i.r),i.g=Gs(i.g),i.b=Gs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ni?ha:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pu=[.64,.33,.3,.6,.15,.06],mu=[.2126,.7152,.0722],gu=[.3127,.329],xu=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[nr]:{primaries:pu,whitePoint:gu,transfer:ha,toXYZ:xu,fromXYZ:yu,luminanceCoefficients:mu,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:pu,whitePoint:gu,transfer:xe,toXYZ:xu,fromXYZ:yu,luminanceCoefficients:mu,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}});var Ts,xl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ts===void 0&&(Ts=ko("canvas")),Ts.width=t.width,Ts.height=t.height;let n=Ts.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ko("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},S0=0,zo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=qr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nc(s[o].image)):r.push(nc(s[o]))}else r=nc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var E0=0,yn=class i extends Bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ls,s=ls,r=ti,o=hs,a=Wn,c=vi,l=i.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=qr(),this.name="",this.source=new zo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==df)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oi:t.x=t.x-Math.floor(t.x);break;case ls:t.x=t.x<0?0:1;break;case Vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oi:t.y=t.y-Math.floor(t.y);break;case ls:t.y=t.y<0?0:1;break;case Vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=df;yn.DEFAULT_ANISOTROPY=1;var Re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],y=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,x=(d+1)/2,M=(m+1)/2,v=(h+f)/4,b=(u+y)/4,A=(p+g)/4;return E>x&&E>M?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=v/n,r=b/n):x>M?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=v/s,r=A/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=b/r,s=A/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yl=class extends Bi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new yn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new zo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends yl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Oo=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _l=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=y;return}if(u!==y||c!==f||l!==d||h!==p){let g=1-a,m=c*f+l*d+h*p+u*y,_=m>=0?1:-1,E=1-m*m;if(E>Number.EPSILON){let M=Math.sqrt(E),v=Math.atan2(M,m*_);g=Math.sin(g*v)/M,a=Math.sin(a*v)/M}let x=a*_;if(c=c*g+f*x,l=l*g+d*x,h=h*g+p*x,u=u*g+y*x,g===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-a*d,t[e+2]=l*p+h*d+a*f-c*u,t[e+3]=h*p-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ic.copy(this).projectOnVector(t),this.sub(ic)}reflect(t){return this.sub(ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new H,_u=new nn,Mi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(t.matrixWorld),this.union(io)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ar),so.subVectors(this.max,Ar),As.subVectors(t.a,Ar),Rs.subVectors(t.b,Ar),Cs.subVectors(t.c,Ar),Ci.subVectors(Rs,As),Ii.subVectors(Cs,Rs),ji.subVectors(As,Cs);let e=[0,-Ci.z,Ci.y,0,-Ii.z,Ii.y,0,-ji.z,ji.y,Ci.z,0,-Ci.x,Ii.z,0,-Ii.x,ji.z,0,-ji.x,-Ci.y,Ci.x,0,-Ii.y,Ii.x,0,-ji.y,ji.x,0];return!sc(e,As,Rs,Cs,so)||(e=[1,0,0,0,1,0,0,0,1],!sc(e,As,Rs,Cs,so))?!1:(ro.crossVectors(Ci,Ii),e=[ro.x,ro.y,ro.z],sc(e,As,Rs,Cs,so))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ui=[new H,new H,new H,new H,new H,new H,new H,new H],Hn=new H,io=new Mi,As=new H,Rs=new H,Cs=new H,Ci=new H,Ii=new H,ji=new H,Ar=new H,so=new H,ro=new H,ts=new H;function sc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ts.fromArray(i,r);let a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),c=t.dot(ts),l=e.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var T0=new Mi,Rr=new H,rc=new H,Hi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):T0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(rc)),this.expandByPoint(Rr.copy(t.center).sub(rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new H,oc=new H,oo=new H,Pi=new H,ac=new H,ao=new H,cc=new H,Bo=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oc.copy(t).add(e).multiplyScalar(.5),oo.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(oc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(oo),a=Pi.dot(this.direction),c=-Pi.dot(oo),l=Pi.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(oc).addScaledVector(oo,f),d}intersectSphere(t,e){fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,s,r){ac.subVectors(e,t),ao.subVectors(n,t),cc.crossVectors(ac,ao);let o=this.direction.dot(cc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,t);let c=a*this.direction.dot(ao.crossVectors(Pi,ao));if(c<0)return null;let l=a*this.direction.dot(ac.cross(Pi));if(l<0||c+l>o)return null;let h=-a*Pi.dot(cc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,p,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,p,y,g)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,p,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),o=1/Is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,y=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-y*l,e[9]=-a*c,e[2]=y-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,y=l*u;e[0]=f+y*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=y+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,y=l*u;e[0]=f-y*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,y=a*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+y,e[1]=c*u,e[5]=y*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,p=a*c,y=a*l;e[0]=c*h,e[4]=y-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*c,d=o*l,p=a*c,y=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+y,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(A0,t,R0)}lookAt(t,e,n){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Li.crossVectors(n,En),Li.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Li.crossVectors(n,En)),Li.normalize(),co.crossVectors(En,Li),s[0]=Li.x,s[4]=co.x,s[8]=En.x,s[1]=Li.y,s[5]=co.y,s[9]=En.y,s[2]=Li.z,s[6]=co.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],y=n[6],g=n[10],m=n[14],_=n[3],E=n[7],x=n[11],M=n[15],v=s[0],b=s[4],A=s[8],w=s[12],S=s[1],R=s[5],D=s[9],T=s[13],C=s[2],L=s[6],P=s[10],O=s[14],k=s[3],V=s[7],j=s[11],it=s[15];return r[0]=o*v+a*S+c*C+l*k,r[4]=o*b+a*R+c*L+l*V,r[8]=o*A+a*D+c*P+l*j,r[12]=o*w+a*T+c*O+l*it,r[1]=h*v+u*S+f*C+d*k,r[5]=h*b+u*R+f*L+d*V,r[9]=h*A+u*D+f*P+d*j,r[13]=h*w+u*T+f*O+d*it,r[2]=p*v+y*S+g*C+m*k,r[6]=p*b+y*R+g*L+m*V,r[10]=p*A+y*D+g*P+m*j,r[14]=p*w+y*T+g*O+m*it,r[3]=_*v+E*S+x*C+M*k,r[7]=_*b+E*R+x*L+M*V,r[11]=_*A+E*D+x*P+M*j,r[15]=_*w+E*T+x*O+M*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],y=t[7],g=t[11],m=t[15];return p*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+y*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+g*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+m*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],y=t[13],g=t[14],m=t[15],_=u*g*l-y*f*l+y*c*d-a*g*d-u*c*m+a*f*m,E=p*f*l-h*g*l-p*c*d+o*g*d+h*c*m-o*f*m,x=h*y*l-p*u*l+p*a*d-o*y*d-h*a*m+o*u*m,M=p*u*c-h*y*c-p*a*f+o*y*f+h*a*g-o*u*g,v=e*_+n*E+s*x+r*M;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/v;return t[0]=_*b,t[1]=(y*f*r-u*g*r-y*s*d+n*g*d+u*s*m-n*f*m)*b,t[2]=(a*g*r-y*c*r+y*s*l-n*g*l-a*s*m+n*c*m)*b,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*b,t[4]=E*b,t[5]=(h*g*r-p*f*r+p*s*d-e*g*d-h*s*m+e*f*m)*b,t[6]=(p*c*r-o*g*r-p*s*l+e*g*l+o*s*m-e*c*m)*b,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*b,t[8]=x*b,t[9]=(p*u*r-h*y*r-p*n*d+e*y*d+h*n*m-e*u*m)*b,t[10]=(o*y*r-p*a*r+p*n*l-e*y*l-o*n*m+e*a*m)*b,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*b,t[12]=M*b,t[13]=(h*y*s-p*u*s+p*n*f-e*y*f-h*n*g+e*u*g)*b,t[14]=(p*a*s-o*y*s-p*n*c+e*y*c+o*n*g-e*a*g)*b,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*b,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,y=o*h,g=o*u,m=a*u,_=c*l,E=c*h,x=c*u,M=n.x,v=n.y,b=n.z;return s[0]=(1-(y+m))*M,s[1]=(d+x)*M,s[2]=(p-E)*M,s[3]=0,s[4]=(d-x)*v,s[5]=(1-(f+m))*v,s[6]=(g+_)*v,s[7]=0,s[8]=(p+E)*b,s[9]=(g-_)*b,s[10]=(1-(f+y))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Is.set(s[0],s[1],s[2]).length(),o=Is.set(s[4],s[5],s[6]).length(),a=Is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Vn.copy(this);let l=1/r,h=1/o,u=1/a;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,e.setFromRotationMatrix(Vn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=yi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,p;if(a===yi)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Fo)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=yi){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,d=(n+s)*h,p,y;if(a===yi)p=(o+r)*u,y=-2*u;else if(a===Fo)p=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=y,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Is=new H,Vn=new le,A0=new H(0,0,0),R0=new H(1,1,1),Li=new H,co=new H,En=new H,vu=new le,Mu=new nn,ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var Ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},C0=0,bu=new H,Ps=new nn,di=new le,lo=new H,Cr=new H,I0=new H,P0=new nn,wu=new H(1,0,0),Su=new H(0,1,0),Eu=new H(0,0,1),Tu={type:"added"},L0={type:"removed"},Ls={type:"childadded",child:null},lc={type:"childremoved",child:null},sn=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new ni,n=new nn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new jt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(wu,t)}rotateY(t){return this.rotateOnAxis(Su,t)}rotateZ(t){return this.rotateOnAxis(Eu,t)}translateOnAxis(t,e){return bu.copy(t).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wu,t)}translateY(t){return this.translateOnAxis(Su,t)}translateZ(t){return this.translateOnAxis(Eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lo.copy(t):lo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Cr,lo,this.up):di.lookAt(lo,Cr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(di),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tu),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(L0),lc.child=t,this.dispatchEvent(lc),lc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tu),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,I0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,P0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};sn.DEFAULT_UP=new H(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new H,pi=new H,hc=new H,mi=new H,Ds=new H,Us=new H,Au=new H,uc=new H,fc=new H,dc=new H,pc=new Re,mc=new Re,gc=new Re,as=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Gn.subVectors(t,e),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Gn.subVectors(s,e),pi.subVectors(n,e),hc.subVectors(t,e);let o=Gn.dot(Gn),a=Gn.dot(pi),c=Gn.dot(hc),l=pi.dot(pi),h=pi.dot(hc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(o,mi.y),c.addScaledVector(a,mi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(t,e),mc.fromBufferAttribute(t,n),gc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(pc,r.x),o.addScaledVector(mc,r.y),o.addScaledVector(gc,r.z),o}static isFrontFacing(t,e,n,s){return Gn.subVectors(n,e),pi.subVectors(t,e),Gn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Gn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ds.subVectors(s,n),Us.subVectors(r,n),uc.subVectors(t,n);let c=Ds.dot(uc),l=Us.dot(uc);if(c<=0&&l<=0)return e.copy(n);fc.subVectors(t,s);let h=Ds.dot(fc),u=Us.dot(fc);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ds,o);dc.subVectors(t,r);let d=Ds.dot(dc),p=Us.dot(dc);if(p>=0&&d<=p)return e.copy(r);let y=d*l-c*p;if(y<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Us,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Au.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Au,a);let m=1/(g+y+f);return o=y*m,a=f*m,e.copy(n).addScaledVector(Ds,o).addScaledVector(Us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},ho={h:0,s:0,l:0};function xc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=_0(t,1),e=qe(e,0,1),n=qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xc(o,r,t+1/3),this.g=xc(o,r,t),this.b=xc(o,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let n=Tf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return ae.fromWorkingColorSpace(tn.copy(this),t),Math.round(qe(tn.r*255,0,255))*65536+Math.round(qe(tn.g*255,0,255))*256+Math.round(qe(tn.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=Ne){ae.fromWorkingColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(ho);let n=tc(Di.h,ho.h,e),s=tc(Di.s,ho.s,e),r=tc(Di.l,ho.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new zt;zt.NAMES=Tf;var D0=0,bi=class extends Bi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=qr(),this.name="",this.blending=Hs,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Lc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pc&&(n.blendSrc=this.blendSrc),this.blendDst!==Lc&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Fe=class extends bi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=ff,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new H,uo=new Nt,oe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uu,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)uo.fromBufferAttribute(this,e),uo.applyMatrix3(t),this.setXY(e,uo.x,uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Tr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Tr(e,this.array)),e}setX(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Tr(e,this.array)),e}setY(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Tr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Tr(e,this.array)),e}setW(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uu&&(t.usage=this.usage),t}};var Vo=class extends oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Go=class extends oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Wt=class extends oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},U0=0,Dn=new le,yc=new sn,Ns=new H,Tn=new Mi,Ir=new Mi,Xe=new H,ne=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ef(t)?Go:Vo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return yc.lookAt(t),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(Tn.min,Ir.min),Tn.expandByPoint(Xe),Xe.addVectors(Tn.max,Ir.max),Tn.expandByPoint(Xe)):(Tn.expandByPoint(Ir.min),Tn.expandByPoint(Ir.max))}Tn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Xe.fromBufferAttribute(a,l),c&&(Ns.fromBufferAttribute(t,l),Xe.add(Ns)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new oe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new H,c[A]=new H;let l=new H,h=new H,u=new H,f=new Nt,d=new Nt,p=new Nt,y=new H,g=new H;function m(A,w,S){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,S),h.sub(l),u.sub(l),d.sub(f),p.sub(f);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(y.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(R),a[A].add(y),a[w].add(y),a[S].add(y),c[A].add(g),c[w].add(g),c[S].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,w=_.length;A<w;++A){let S=_[A],R=S.start,D=S.count;for(let T=R,C=R+D;T<C;T+=3)m(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let E=new H,x=new H,M=new H,v=new H;function b(A){M.fromBufferAttribute(s,A),v.copy(M);let w=a[A];E.copy(w),E.sub(M.multiplyScalar(M.dot(w))).normalize(),x.crossVectors(v,w);let R=x.dot(c[A])<0?-1:1;o.setXYZW(A,E.x,E.y,E.z,R)}for(let A=0,w=_.length;A<w;++A){let S=_[A],R=S.start,D=S.count;for(let T=R,C=R+D;T<C;T+=3)b(t.getX(T+0)),b(t.getX(T+1)),b(t.getX(T+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,u=new H;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let y=0,g=c.length;y<g;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new oe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ru=new le,es=new Bo,fo=new Hi,Cu=new H,po=new H,mo=new H,go=new H,_c=new H,xo=new H,Iu=new H,yo=new H,se=class extends sn{constructor(t=new ne,e=new Fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){xo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(_c.fromBufferAttribute(u,t),o?xo.addScaledVector(_c,h):xo.addScaledVector(_c.sub(e),h))}e.add(xo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(fo.containsPoint(es.origin)===!1&&(es.intersectSphere(fo,Cu)===null||es.origin.distanceToSquared(Cu)>(t.far-t.near)**2))&&(Ru.copy(r).invert(),es.copy(t.ray).applyMatrix4(Ru),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),E=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=_,M=E;x<M;x+=3){let v=a.getX(x),b=a.getX(x+1),A=a.getX(x+2);s=_o(this,m,t,n,l,h,u,v,b,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let _=a.getX(g),E=a.getX(g+1),x=a.getX(g+2);s=_o(this,o,t,n,l,h,u,_,E,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),E=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let x=_,M=E;x<M;x+=3){let v=x,b=x+1,A=x+2;s=_o(this,m,t,n,l,h,u,v,b,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let _=g,E=g+1,x=g+2;s=_o(this,o,t,n,l,h,u,_,E,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function N0(i,t,e,n,s,r,o,a){let c;if(t.side===en?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===zi,a),c===null)return null;yo.copy(a),yo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(yo);return l<e.near||l>e.far?null:{distance:l,point:yo.clone(),object:i}}function _o(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,po),i.getVertexPosition(c,mo),i.getVertexPosition(l,go);let h=N0(i,t,e,n,po,mo,go,Iu);if(h){let u=new H;as.getBarycoord(Iu,po,mo,go,u),s&&(h.uv=as.getInterpolatedAttribute(s,a,c,l,u,new Nt)),r&&(h.uv1=as.getInterpolatedAttribute(r,a,c,l,u,new Nt)),o&&(h.normal=as.getInterpolatedAttribute(o,a,c,l,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new H,materialIndex:0};as.getNormal(po,mo,go,f.normal),h.face=f,h.barycoord=u}return h}var rn=class i extends ne{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function p(y,g,m,_,E,x,M,v,b,A,w){let S=x/b,R=M/A,D=x/2,T=M/2,C=v/2,L=b+1,P=A+1,O=0,k=0,V=new H;for(let j=0;j<P;j++){let it=j*R-T;for(let _t=0;_t<L;_t++){let ft=_t*S-D;V[y]=ft*_,V[g]=it*E,V[m]=C,l.push(V.x,V.y,V.z),V[y]=0,V[g]=0,V[m]=v>0?1:-1,h.push(V.x,V.y,V.z),u.push(_t/b),u.push(1-j/A),O+=1}}for(let j=0;j<A;j++)for(let it=0;it<b;it++){let _t=f+it+L*j,ft=f+it+L*(j+1),K=f+(it+1)+L*(j+1),st=f+(it+1)+L*j;c.push(_t,ft,st),c.push(ft,K,st),k+=6}a.addGroup(d,k,w),d+=k,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let n=Js(i[e]);for(let s in n)t[s]=n[s]}return t}function F0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Af(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var k0={clone:Js,merge:un},z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends bi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=z0,this.fragmentShader=O0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=F0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Wo=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=yi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new H,Pu=new Nt,Lu=new Nt,ze=class extends Wo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ja*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gl*2*Math.atan(Math.tan(ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,Pu,Lu),e.subVectors(Lu,Pu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ja*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fs=-90,ks=1,vl=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ze(Fs,ks,t,e);s.layers=this.layers,this.add(s);let r=new ze(Fs,ks,t,e);r.layers=this.layers,this.add(r);let o=new ze(Fs,ks,t,e);o.layers=this.layers,this.add(o);let a=new ze(Fs,ks,t,e);a.layers=this.layers,this.add(a);let c=new ze(Fs,ks,t,e);c.layers=this.layers,this.add(c);let l=new ze(Fs,ks,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Xo=class extends yn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:qs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ml=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ti}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Fi});r.uniforms.tEquirect.value=e;let o=new se(s,r),a=e.minFilter;return e.minFilter===hs&&(e.minFilter=ti),new vl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},vc=new H,B0=new H,H0=new jt,xi=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vc.subVectors(n,e).cross(B0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(vc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||H0.getNormalMatrix(t),s=this.coplanarPoint(vc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new Hi,vo=new H,Or=class{constructor(t=new xi,e=new xi,n=new xi,s=new xi,r=new xi,o=new xi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],p=s[9],y=s[10],g=s[11],m=s[12],_=s[13],E=s[14],x=s[15];if(n[0].setComponents(c-r,f-l,g-d,x-m).normalize(),n[1].setComponents(c+r,f+l,g+d,x+m).normalize(),n[2].setComponents(c+o,f+h,g+p,x+_).normalize(),n[3].setComponents(c-o,f-h,g-p,x-_).normalize(),n[4].setComponents(c-a,f-u,g-y,x-E).normalize(),e===yi)n[5].setComponents(c+a,f+u,g+y,x+E).normalize();else if(e===Fo)n[5].setComponents(a,u,y,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(vo.x=s.normal.x>0?t.max.x:t.min.x,vo.y=s.normal.y>0?t.max.y:t.min.y,vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Rf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function V0(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],y=u[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let y=u[d];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var on=class i extends ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let _=m*f-o;for(let E=0;E<l;E++){let x=E*u-r;p.push(x,-_,0),y.push(0,0,1),g.push(E/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let E=_+l*m,x=_+l*(m+1),M=_+1+l*(m+1),v=_+1+l*m;d.push(E,x,v),d.push(x,M,v)}this.setIndex(d),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(y,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},G0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W0=`#ifdef USE_ALPHAHASH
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
#endif`,X0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$0=`#ifdef USE_AOMAP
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
#endif`,J0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,K0=`#ifdef USE_BATCHING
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
#endif`,Q0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,np=`#ifdef USE_IRIDESCENCE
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
#endif`,ip=`#ifdef USE_BUMPMAP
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fp=`#define PI 3.141592653589793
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
} // validated`,dp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pp=`vec3 transformedNormal = objectNormal;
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
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_p="gl_FragColor = linearToOutputTexel( gl_FragColor );",vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ip=`#ifdef USE_GRADIENTMAP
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
}`,Pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Up=`uniform bool receiveShadow;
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
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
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
#endif`,Hp=`struct PhysicalMaterial {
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
}`,Vp=`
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qp=`#if defined( USE_POINTS_UV )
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
#endif`,jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`#ifdef USE_MORPHTARGETS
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
#endif`,rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,am=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,um=`#ifdef USE_NORMALMAP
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
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Am=`float getShadowMask() {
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
}`,Rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,km=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gm=`uniform sampler2D t2D;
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`#include <common>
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
}`,$m=`#if DEPTH_PACKING == 3200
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
}`,Jm=`#define DISTANCE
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
}`,Km=`#define DISTANCE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`uniform float scale;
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
}`,eg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define LAMBERT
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
}`,og=`#define MATCAP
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
}`,ag=`#define MATCAP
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
}`,cg=`#define NORMAL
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
}`,lg=`#define NORMAL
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
}`,hg=`#define PHONG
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
}`,ug=`#define PHONG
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
}`,fg=`#define STANDARD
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
}`,dg=`#define STANDARD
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
}`,pg=`#define TOON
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
}`,mg=`#define TOON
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
}`,gg=`uniform float size;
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
}`,xg=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,_g=`uniform vec3 color;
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
}`,vg=`uniform float rotation;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:G0,alphahash_pars_fragment:W0,alphamap_fragment:X0,alphamap_pars_fragment:q0,alphatest_fragment:Y0,alphatest_pars_fragment:Z0,aomap_fragment:$0,aomap_pars_fragment:J0,batching_pars_vertex:K0,batching_vertex:Q0,begin_vertex:j0,beginnormal_vertex:tp,bsdfs:ep,iridescence_fragment:np,bumpmap_pars_fragment:ip,clipping_planes_fragment:sp,clipping_planes_pars_fragment:rp,clipping_planes_pars_vertex:op,clipping_planes_vertex:ap,color_fragment:cp,color_pars_fragment:lp,color_pars_vertex:hp,color_vertex:up,common:fp,cube_uv_reflection_fragment:dp,defaultnormal_vertex:pp,displacementmap_pars_vertex:mp,displacementmap_vertex:gp,emissivemap_fragment:xp,emissivemap_pars_fragment:yp,colorspace_fragment:_p,colorspace_pars_fragment:vp,envmap_fragment:Mp,envmap_common_pars_fragment:bp,envmap_pars_fragment:wp,envmap_pars_vertex:Sp,envmap_physical_pars_fragment:Np,envmap_vertex:Ep,fog_vertex:Tp,fog_pars_vertex:Ap,fog_fragment:Rp,fog_pars_fragment:Cp,gradientmap_pars_fragment:Ip,lightmap_pars_fragment:Pp,lights_lambert_fragment:Lp,lights_lambert_pars_fragment:Dp,lights_pars_begin:Up,lights_toon_fragment:Fp,lights_toon_pars_fragment:kp,lights_phong_fragment:zp,lights_phong_pars_fragment:Op,lights_physical_fragment:Bp,lights_physical_pars_fragment:Hp,lights_fragment_begin:Vp,lights_fragment_maps:Gp,lights_fragment_end:Wp,logdepthbuf_fragment:Xp,logdepthbuf_pars_fragment:qp,logdepthbuf_pars_vertex:Yp,logdepthbuf_vertex:Zp,map_fragment:$p,map_pars_fragment:Jp,map_particle_fragment:Kp,map_particle_pars_fragment:Qp,metalnessmap_fragment:jp,metalnessmap_pars_fragment:tm,morphinstance_vertex:em,morphcolor_vertex:nm,morphnormal_vertex:im,morphtarget_pars_vertex:sm,morphtarget_vertex:rm,normal_fragment_begin:om,normal_fragment_maps:am,normal_pars_fragment:cm,normal_pars_vertex:lm,normal_vertex:hm,normalmap_pars_fragment:um,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:dm,clearcoat_pars_fragment:pm,iridescence_pars_fragment:mm,opaque_fragment:gm,packing:xm,premultiplied_alpha_fragment:ym,project_vertex:_m,dithering_fragment:vm,dithering_pars_fragment:Mm,roughnessmap_fragment:bm,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Sm,shadowmap_pars_vertex:Em,shadowmap_vertex:Tm,shadowmask_pars_fragment:Am,skinbase_vertex:Rm,skinning_pars_vertex:Cm,skinning_vertex:Im,skinnormal_vertex:Pm,specularmap_fragment:Lm,specularmap_pars_fragment:Dm,tonemapping_fragment:Um,tonemapping_pars_fragment:Nm,transmission_fragment:Fm,transmission_pars_fragment:km,uv_pars_fragment:zm,uv_pars_vertex:Om,uv_vertex:Bm,worldpos_vertex:Hm,background_vert:Vm,background_frag:Gm,backgroundCube_vert:Wm,backgroundCube_frag:Xm,cube_vert:qm,cube_frag:Ym,depth_vert:Zm,depth_frag:$m,distanceRGBA_vert:Jm,distanceRGBA_frag:Km,equirect_vert:Qm,equirect_frag:jm,linedashed_vert:tg,linedashed_frag:eg,meshbasic_vert:ng,meshbasic_frag:ig,meshlambert_vert:sg,meshlambert_frag:rg,meshmatcap_vert:og,meshmatcap_frag:ag,meshnormal_vert:cg,meshnormal_frag:lg,meshphong_vert:hg,meshphong_frag:ug,meshphysical_vert:fg,meshphysical_frag:dg,meshtoon_vert:pg,meshtoon_frag:mg,points_vert:gg,points_frag:xg,shadow_vert:yg,shadow_frag:_g,sprite_vert:vg,sprite_frag:Mg},Pt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},jn={basic:{uniforms:un([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:un([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:un([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:un([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:un([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:un([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:un([Pt.points,Pt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:un([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:un([Pt.common,Pt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:un([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:un([Pt.sprite,Pt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:un([Pt.common,Pt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:un([Pt.lights,Pt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};jn.physical={uniforms:un([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Mo={r:0,b:0,g:0},is=new ni,bg=new le;function wg(i,t,e,n,s,r,o){let a=new zt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(_){let E=_.isScene===!0?_.background:null;return E&&E.isTexture&&(E=(_.backgroundBlurriness>0?e:t).get(E)),E}function y(_){let E=!1,x=p(_);x===null?m(a,c):x&&x.isColor&&(m(x,1),E=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,E){let x=p(E);x&&(x.isCubeTexture||x.mapping===la)?(h===void 0&&(h=new se(new rn(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Js(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,v,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),is.copy(E.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(bg.makeRotationFromEuler(is)),h.material.toneMapped=ae.getTransfer(x.colorSpace)!==xe,(u!==x||f!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new se(new on(2,2),new _n({name:"BackgroundMaterial",uniforms:Js(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ae.getTransfer(x.colorSpace)!==xe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,E){_.getRGB(Mo,Af(i)),n.buffers.color.setClear(Mo.r,Mo.g,Mo.b,E,o)}return{getClearColor:function(){return a},setClearColor:function(_,E=1){a.set(_),c=E,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(a,c)},render:y,addToRenderList:g}}function Sg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,R,D,T,C){let L=!1,P=u(T,D,R);r!==P&&(r=P,l(r.object)),L=d(S,T,D,C),L&&p(S,T,D,C),C!==null&&t.update(C,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,x(S,R,D,T),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,R,D){let T=D.wireframe===!0,C=n[S.id];C===void 0&&(C={},n[S.id]=C);let L=C[R.id];L===void 0&&(L={},C[R.id]=L);let P=L[T];return P===void 0&&(P=f(c()),L[T]=P),P}function f(S){let R=[],D=[],T=[];for(let C=0;C<e;C++)R[C]=0,D[C]=0,T[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:T,object:S,attributes:{},index:null}}function d(S,R,D,T){let C=r.attributes,L=R.attributes,P=0,O=D.getAttributes();for(let k in O)if(O[k].location>=0){let j=C[k],it=L[k];if(it===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(it=S.instanceColor)),j===void 0||j.attribute!==it||it&&j.data!==it.data)return!0;P++}return r.attributesNum!==P||r.index!==T}function p(S,R,D,T){let C={},L=R.attributes,P=0,O=D.getAttributes();for(let k in O)if(O[k].location>=0){let j=L[k];j===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(j=S.instanceColor));let it={};it.attribute=j,j&&j.data&&(it.data=j.data),C[k]=it,P++}r.attributes=C,r.attributesNum=P,r.index=T}function y(){let S=r.newAttributes;for(let R=0,D=S.length;R<D;R++)S[R]=0}function g(S){m(S,0)}function m(S,R){let D=r.newAttributes,T=r.enabledAttributes,C=r.attributeDivisors;D[S]=1,T[S]===0&&(i.enableVertexAttribArray(S),T[S]=1),C[S]!==R&&(i.vertexAttribDivisor(S,R),C[S]=R)}function _(){let S=r.newAttributes,R=r.enabledAttributes;for(let D=0,T=R.length;D<T;D++)R[D]!==S[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function E(S,R,D,T,C,L,P){P===!0?i.vertexAttribIPointer(S,R,D,C,L):i.vertexAttribPointer(S,R,D,T,C,L)}function x(S,R,D,T){y();let C=T.attributes,L=D.getAttributes(),P=R.defaultAttributeValues;for(let O in L){let k=L[O];if(k.location>=0){let V=C[O];if(V===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(V=S.instanceColor)),V!==void 0){let j=V.normalized,it=V.itemSize,_t=t.get(V);if(_t===void 0)continue;let ft=_t.buffer,K=_t.type,st=_t.bytesPerElement,mt=K===i.INT||K===i.UNSIGNED_INT||V.gpuType===oh;if(V.isInterleavedBufferAttribute){let gt=V.data,Et=gt.stride,wt=V.offset;if(gt.isInstancedInterleavedBuffer){for(let Q=0;Q<k.locationSize;Q++)m(k.location+Q,gt.meshPerAttribute);S.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Q=0;Q<k.locationSize;Q++)g(k.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let Q=0;Q<k.locationSize;Q++)E(k.location+Q,it/k.locationSize,K,j,Et*st,(wt+it/k.locationSize*Q)*st,mt)}else{if(V.isInstancedBufferAttribute){for(let gt=0;gt<k.locationSize;gt++)m(k.location+gt,V.meshPerAttribute);S.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let gt=0;gt<k.locationSize;gt++)g(k.location+gt);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let gt=0;gt<k.locationSize;gt++)E(k.location+gt,it/k.locationSize,K,j,it*st,it/k.locationSize*gt*st,mt)}}else if(P!==void 0){let j=P[O];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(k.location,j);break;case 3:i.vertexAttrib3fv(k.location,j);break;case 4:i.vertexAttrib4fv(k.location,j);break;default:i.vertexAttrib1fv(k.location,j)}}}}_()}function M(){A();for(let S in n){let R=n[S];for(let D in R){let T=R[D];for(let C in T)h(T[C].object),delete T[C];delete R[D]}delete n[S]}}function v(S){if(n[S.id]===void 0)return;let R=n[S.id];for(let D in R){let T=R[D];for(let C in T)h(T[C].object),delete T[C];delete R[D]}delete n[S.id]}function b(S){for(let R in n){let D=n[R];if(D[S.id]===void 0)continue;let T=D[S.id];for(let C in T)h(T[C].object),delete T[C];delete D[S.id]}}function A(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:v,releaseStatesOfProgram:b,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function Eg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let y=0;y<u;y++)p+=h[y]*f[y];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Tg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Wn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let A=b===Xr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==vi&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==ei&&!A)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,v=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:x,vertexTextures:M,maxSamples:v}}function Ag(i){let t=this,e=null,n=0,s=!1,r=!1,o=new xi,a=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,E=_*4,x=m.clippingState||null;c.value=x,x=h(p,f,E,d);for(let M=0;M!==E;++M)x[M]=e[M];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=c.value,p!==!0||g===null){let m=d+y*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,x=d;E!==y;++E,x+=4)o.copy(u[E]).applyMatrix4(_,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function Rg(i){let t=new WeakMap;function e(o,a){return a===Bc?o.mapping=qs:a===Hc&&(o.mapping=Ys),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Bc||a===Hc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ml(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var qo=class extends Wo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bs=4,Du=[.125,.215,.35,.446,.526,.582],cs=20,Mc=new qo,Uu=new zt,bc=null,wc=0,Sc=0,Ec=!1,rs=(1+Math.sqrt(5))/2,zs=1/rs,Nu=[new H(-rs,zs,0),new H(rs,zs,0),new H(-zs,0,rs),new H(zs,0,rs),new H(0,rs,-zs),new H(0,rs,zs),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Ks=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){bc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bc,wc,Sc),this._renderer.xr.enabled=Ec,t.scissorTest=!1,bo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qs||t.mapping===Ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:Xr,format:Wn,colorSpace:nr,depthBuffer:!1},s=Fu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cg(r)),this._blurMaterial=Ig(r,t,e)}return s}_compileMaterial(t){let e=new se(this._lodPlanes[0],t);this._renderer.compile(e,Mc)}_sceneToCubeUV(t,e,n,s){let a=new ze(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Uu),h.toneMapping=ki,h.autoClear=!1;let d=new Fe({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),p=new se(new rn,d),y=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,y=!0):(d.color.copy(Uu),y=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):_===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let E=this._cubeSize;bo(s,_*E,m>2?E:0,E,E),h.setRenderTarget(s),y&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===qs||t.mapping===Ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ku());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;bo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Mc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Nu[(s-r-1)%Nu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new se(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*cs-1),y=r/p,g=isFinite(r)?1+Math.floor(h*y):cs;g>cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${cs}`);let m=[],_=0;for(let b=0;b<cs;++b){let A=b/y,w=Math.exp(-A*A/2);m.push(w),b===0?_+=w:b<g&&(_+=2*w)}for(let b=0;b<m.length;b++)m[b]=m[b]/_;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:E}=this;f.dTheta.value=p,f.mipInt.value=E-n;let x=this._sizeLods[s],M=3*x*(s>E-Bs?s-E+Bs:0),v=4*(this._cubeSize-x);bo(e,M,v,3*x,2*x),c.setRenderTarget(e),c.render(u,Mc)}};function Cg(i){let t=[],e=[],n=[],s=i,r=i-Bs+1+Du.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Bs?c=Du[o-i+Bs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,y=3,g=2,m=1,_=new Float32Array(y*p*d),E=new Float32Array(g*p*d),x=new Float32Array(m*p*d);for(let v=0;v<d;v++){let b=v%3*2/3-1,A=v>2?0:-1,w=[b,A,0,b+2/3,A,0,b+2/3,A+1,0,b,A,0,b+2/3,A+1,0,b,A+1,0];_.set(w,y*p*v),E.set(f,g*p*v);let S=[v,v,v,v,v,v];x.set(S,m*p*v)}let M=new ne;M.setAttribute("position",new oe(_,y)),M.setAttribute("uv",new oe(E,g)),M.setAttribute("faceIndex",new oe(x,m)),t.push(M),s>Bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fu(i,t,e){let n=new Xn(i,t,e);return n.texture.mapping=la,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ig(i,t,e){let n=new Float32Array(cs),s=new H(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dh(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function ku(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dh(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function zu(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function dh(){return`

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
	`}function Pg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Bc||c===Hc,h=c===qs||c===Ys;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ks(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Ks(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Lg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Dr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Dg(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let y=f.morphAttributes[p];for(let g=0,m=y.length;g<m;g++)t.remove(y[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let y=d[p];for(let g=0,m=y.length;g<m;g++)t.update(y[g],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,p=u.attributes.position,y=0;if(d!==null){let _=d.array;y=d.version;for(let E=0,x=_.length;E<x;E+=3){let M=_[E+0],v=_[E+1],b=_[E+2];f.push(M,v,v,b,b,M)}}else if(p!==void 0){let _=p.array;y=p.version;for(let E=0,x=_.length/3-1;E<x;E+=3){let M=E+0,v=E+1,b=E+2;f.push(M,v,v,b,b,M)}}else return;let g=new(Ef(f)?Go:Vo)(f,1);g.version=y;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Ug(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function u(f,d,p,y){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,y,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*y[_];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ng(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Fg(i,t,e){let n=new WeakMap,s=new Re;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),y===!0&&(E=3);let x=a.attributes.position.count*E,M=1;x>t.maxTextureSize&&(M=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let v=new Float32Array(x*M*4*u),b=new Oo(v,x,M,u);b.type=ei,b.needsUpdate=!0;let A=E*4;for(let S=0;S<u;S++){let R=g[S],D=m[S],T=_[S],C=x*M*4*S;for(let L=0;L<R.count;L++){let P=L*A;d===!0&&(s.fromBufferAttribute(R,L),v[C+P+0]=s.x,v[C+P+1]=s.y,v[C+P+2]=s.z,v[C+P+3]=0),p===!0&&(s.fromBufferAttribute(D,L),v[C+P+4]=s.x,v[C+P+5]=s.y,v[C+P+6]=s.z,v[C+P+7]=0),y===!0&&(s.fromBufferAttribute(T,L),v[C+P+8]=s.x,v[C+P+9]=s.y,v[C+P+10]=s.z,v[C+P+11]=T.itemSize===4?s.w:1)}}f={count:u,texture:b,size:new Nt(x,M)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function kg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Yo=class extends yn{constructor(t,e,n,s,r,o,a,c,l,h=Vs){if(h!==Vs&&h!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Vs&&(n=us),n===void 0&&h===$s&&(n=Zs),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:An,this.minFilter=c!==void 0?c:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Cf=new yn,Ou=new Yo(1,1),If=new Oo,Pf=new _l,Lf=new Xo,Bu=[],Hu=[],Vu=new Float32Array(16),Gu=new Float32Array(9),Wu=new Float32Array(4);function ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bu[s];if(r===void 0&&(r=new Float32Array(s),Bu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ua(i,t){let e=Hu[t];e===void 0&&(e=new Int32Array(t),Hu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function Vg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Wu.set(n),i.uniformMatrix2fv(this.addr,!1,Wu),Be(e,n)}}function Gg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Gu.set(n),i.uniformMatrix3fv(this.addr,!1,Gu),Be(e,n)}}function Wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Vu.set(n),i.uniformMatrix4fv(this.addr,!1,Vu),Be(e,n)}}function Xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function $g(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ou.compareFunction=Sf,r=Ou):r=Cf,e.setTexture2D(t||r,s)}function t1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pf,s)}function e1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Lf,s)}function n1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||If,s)}function i1(i){switch(i){case 5126:return zg;case 35664:return Og;case 35665:return Bg;case 35666:return Hg;case 35674:return Vg;case 35675:return Gg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return qg;case 35668:case 35672:return Yg;case 35669:case 35673:return Zg;case 5125:return $g;case 36294:return Jg;case 36295:return Kg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return n1}}function s1(i,t){i.uniform1fv(this.addr,t)}function r1(i,t){let e=ir(t,this.size,2);i.uniform2fv(this.addr,e)}function o1(i,t){let e=ir(t,this.size,3);i.uniform3fv(this.addr,e)}function a1(i,t){let e=ir(t,this.size,4);i.uniform4fv(this.addr,e)}function c1(i,t){let e=ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function l1(i,t){let e=ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function h1(i,t){let e=ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function u1(i,t){i.uniform1iv(this.addr,t)}function f1(i,t){i.uniform2iv(this.addr,t)}function d1(i,t){i.uniform3iv(this.addr,t)}function p1(i,t){i.uniform4iv(this.addr,t)}function m1(i,t){i.uniform1uiv(this.addr,t)}function g1(i,t){i.uniform2uiv(this.addr,t)}function x1(i,t){i.uniform3uiv(this.addr,t)}function y1(i,t){i.uniform4uiv(this.addr,t)}function _1(i,t,e){let n=this.cache,s=t.length,r=ua(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Cf,r[o])}function v1(i,t,e){let n=this.cache,s=t.length,r=ua(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Pf,r[o])}function M1(i,t,e){let n=this.cache,s=t.length,r=ua(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Lf,r[o])}function b1(i,t,e){let n=this.cache,s=t.length,r=ua(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||If,r[o])}function w1(i){switch(i){case 5126:return s1;case 35664:return r1;case 35665:return o1;case 35666:return a1;case 35674:return c1;case 35675:return l1;case 35676:return h1;case 5124:case 35670:return u1;case 35667:case 35671:return f1;case 35668:case 35672:return d1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return g1;case 36295:return x1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return _1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return b1}}var bl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=i1(e.type)}},wl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w1(e.type)}},Sl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Tc=/(\w+)(\])?(\[|\.)?/g;function Xu(i,t){i.seq.push(t),i.map[t.id]=t}function S1(i,t,e){let n=i.name,s=n.length;for(Tc.lastIndex=0;;){let r=Tc.exec(n),o=Tc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Xu(e,l===void 0?new bl(a,i,t):new wl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Sl(a),Xu(e,u)),e=u}}}var Ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);S1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function qu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var E1=37297,T1=0;function A1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Yu=new jt;function R1(i){ae._getMatrix(Yu,ae.workingColorSpace,i);let t=`mat3( ${Yu.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case ha:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+A1(i.getShaderSource(t),o)}else return s}function C1(i,t){let e=R1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function I1(i,t){let e;switch(t){case n0:e="Linear";break;case i0:e="Reinhard";break;case s0:e="Cineon";break;case rh:e="ACESFilmic";break;case o0:e="AgX";break;case a0:e="Neutral";break;case r0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wo=new H;function P1(){ae.getLuminanceCoefficients(wo);let i=wo.x.toFixed(4),t=wo.y.toFixed(4),e=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function D1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function U1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ur(i){return i!==""}function $u(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ju(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var N1=/^[ \t]*#include +<([\w\d./]+)>/gm;function El(i){return i.replace(N1,k1)}var F1=new Map;function k1(i,t){let e=ee[t];if(e===void 0){let n=F1.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return El(e)}var z1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ku(i){return i.replace(z1,O1)}function O1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function B1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===uf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===sh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function H1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qs:case Ys:t="ENVMAP_TYPE_CUBE";break;case la:t="ENVMAP_TYPE_CUBE_UV";break}return t}function V1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ys:t="ENVMAP_MODE_REFRACTION";break}return t}function G1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ff:t="ENVMAP_BLENDING_MULTIPLY";break;case t0:t="ENVMAP_BLENDING_MIX";break;case e0:t="ENVMAP_BLENDING_ADD";break}return t}function W1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function X1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=B1(e),l=H1(e),h=V1(e),u=G1(e),f=W1(e),d=L1(e),p=D1(r),y=s.createProgram(),g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ur).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ur).join(`
`),m.length>0&&(m+=`
`)):(g=[Qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),m=[Qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?ee.tonemapping_pars_fragment:"",e.toneMapping!==ki?I1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,C1("linearToOutputTexel",e.outputColorSpace),P1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ur).join(`
`)),o=El(o),o=$u(o,e),o=Ju(o,e),a=El(a),a=$u(a,e),a=Ju(a,e),o=Ku(o),a=Ku(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=_+g+o,x=_+m+a,M=qu(s,s.VERTEX_SHADER,E),v=qu(s,s.FRAGMENT_SHADER,x);s.attachShader(y,M),s.attachShader(y,v),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function b(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(y).trim(),T=s.getShaderInfoLog(M).trim(),C=s.getShaderInfoLog(v).trim(),L=!0,P=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,M,v);else{let O=Zu(s,M,"vertex"),k=Zu(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+O+`
`+k)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(T===""||C==="")&&(P=!1);P&&(R.diagnostics={runnable:L,programLog:D,vertexShader:{log:T,prefix:g},fragmentShader:{log:C,prefix:m}})}s.deleteShader(M),s.deleteShader(v),A=new Ws(s,y),w=U1(s,y)}let A;this.getUniforms=function(){return A===void 0&&b(this),A};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(y,E1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T1++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=M,this.fragmentShader=v,this}var q1=0,Tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Al(t),e.set(t,n)),n}},Al=class{constructor(t){this.id=q1++,this.code=t,this.usedTimes=0}};function Y1(i,t,e,n,s,r,o){let a=new Ho,c=new Tl,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,S,R,D,T){let C=D.fog,L=T.geometry,P=w.isMeshStandardMaterial?D.environment:null,O=(w.isMeshStandardMaterial?e:t).get(w.envMap||P),k=O&&O.mapping===la?O.image.height:null,V=p[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let j=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,it=j!==void 0?j.length:0,_t=0;L.morphAttributes.position!==void 0&&(_t=1),L.morphAttributes.normal!==void 0&&(_t=2),L.morphAttributes.color!==void 0&&(_t=3);let ft,K,st,mt;if(V){let Lt=jn[V];ft=Lt.vertexShader,K=Lt.fragmentShader}else ft=w.vertexShader,K=w.fragmentShader,c.update(w),st=c.getVertexShaderID(w),mt=c.getFragmentShaderID(w);let gt=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),wt=T.isInstancedMesh===!0,Q=T.isBatchedMesh===!0,tt=!!w.map,vt=!!w.matcap,Ct=!!O,B=!!w.aoMap,Xt=!!w.lightMap,lt=!!w.bumpMap,xt=!!w.normalMap,ut=!!w.displacementMap,St=!!w.emissiveMap,Tt=!!w.metalnessMap,N=!!w.roughnessMap,I=w.anisotropy>0,q=w.clearcoat>0,ht=w.dispersion>0,dt=w.iridescence>0,yt=w.sheen>0,kt=w.transmission>0,At=I&&!!w.anisotropyMap,It=q&&!!w.clearcoatMap,Kt=q&&!!w.clearcoatNormalMap,bt=q&&!!w.clearcoatRoughnessMap,Dt=dt&&!!w.iridescenceMap,F=dt&&!!w.iridescenceThicknessMap,G=yt&&!!w.sheenColorMap,X=yt&&!!w.sheenRoughnessMap,et=!!w.specularMap,Y=!!w.specularColorMap,nt=!!w.specularIntensityMap,z=kt&&!!w.transmissionMap,rt=kt&&!!w.thicknessMap,W=!!w.gradientMap,Z=!!w.alphaMap,pt=w.alphaTest>0,ct=!!w.alphaHash,Mt=!!w.extensions,Ft=ki;w.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Ft=i.toneMapping);let Ot={shaderID:V,shaderType:w.type,shaderName:w.name,vertexShader:ft,fragmentShader:K,defines:w.defines,customVertexShaderID:st,customFragmentShaderID:mt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Q,batchingColor:Q&&T._colorsTexture!==null,instancing:wt,instancingColor:wt&&T.instanceColor!==null,instancingMorph:wt&&T.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:nr,alphaToCoverage:!!w.alphaToCoverage,map:tt,matcap:vt,envMap:Ct,envMapMode:Ct&&O.mapping,envMapCubeUVHeight:k,aoMap:B,lightMap:Xt,bumpMap:lt,normalMap:xt,displacementMap:f&&ut,emissiveMap:St,normalMapObjectSpace:xt&&w.normalMapType===u0,normalMapTangentSpace:xt&&w.normalMapType===wf,metalnessMap:Tt,roughnessMap:N,anisotropy:I,anisotropyMap:At,clearcoat:q,clearcoatMap:It,clearcoatNormalMap:Kt,clearcoatRoughnessMap:bt,dispersion:ht,iridescence:dt,iridescenceMap:Dt,iridescenceThicknessMap:F,sheen:yt,sheenColorMap:G,sheenRoughnessMap:X,specularMap:et,specularColorMap:Y,specularIntensityMap:nt,transmission:kt,transmissionMap:z,thicknessMap:rt,gradientMap:W,opaque:w.transparent===!1&&w.blending===Hs&&w.alphaToCoverage===!1,alphaMap:Z,alphaTest:pt,alphaHash:ct,combine:w.combine,mapUv:tt&&y(w.map.channel),aoMapUv:B&&y(w.aoMap.channel),lightMapUv:Xt&&y(w.lightMap.channel),bumpMapUv:lt&&y(w.bumpMap.channel),normalMapUv:xt&&y(w.normalMap.channel),displacementMapUv:ut&&y(w.displacementMap.channel),emissiveMapUv:St&&y(w.emissiveMap.channel),metalnessMapUv:Tt&&y(w.metalnessMap.channel),roughnessMapUv:N&&y(w.roughnessMap.channel),anisotropyMapUv:At&&y(w.anisotropyMap.channel),clearcoatMapUv:It&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:F&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:G&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:X&&y(w.sheenRoughnessMap.channel),specularMapUv:et&&y(w.specularMap.channel),specularColorMapUv:Y&&y(w.specularColorMap.channel),specularIntensityMapUv:nt&&y(w.specularIntensityMap.channel),transmissionMapUv:z&&y(w.transmissionMap.channel),thicknessMapUv:rt&&y(w.thicknessMap.channel),alphaMapUv:Z&&y(w.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(xt||I),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!L.attributes.uv&&(tt||Z),fog:!!C,useFog:w.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Et,skinning:T.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:_t,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ft,decodeVideoTexture:tt&&w.map.isVideoTexture===!0&&ae.getTransfer(w.map.colorSpace)===xe,decodeVideoTextureEmissive:St&&w.emissiveMap.isVideoTexture===!0&&ae.getTransfer(w.emissiveMap.colorSpace)===xe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ce,flipSided:w.side===en,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Mt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&w.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function m(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)S.push(R),S.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(_(S,w),E(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function _(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function E(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){let S=p[w.type],R;if(S){let D=jn[S];R=k0.clone(D.uniforms)}else R=w.uniforms;return R}function M(w,S){let R;for(let D=0,T=h.length;D<T;D++){let C=h[D];if(C.cacheKey===S){R=C,++R.usedTimes;break}}return R===void 0&&(R=new X1(i,S,w,r),h.push(R)),R}function v(w){if(--w.usedTimes===0){let S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function b(w){c.remove(w)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:M,releaseProgram:v,releaseShaderCache:b,programs:h,dispose:A}}function Z1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ju(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,p,y,g){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:y,group:g},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=y,m.group=g),t++,m}function a(u,f,d,p,y,g){let m=o(u,f,d,p,y,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(u,f,d,p,y,g){let m=o(u,f,d,p,y,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||$1),n.length>1&&n.sort(f||ju),s.length>1&&s.sort(f||ju)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function J1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new tf,i.set(n,[o])):s>=r.length?(o=new tf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function K1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new zt};break;case"SpotLight":e={position:new H,direction:new H,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Q1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var j1=0;function tx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ex(i){let t=new K1,e=Q1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new le,o=new le;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,y=0,g=0,m=0,_=0,E=0,x=0,M=0,v=0,b=0;l.sort(tx);for(let w=0,S=l.length;w<S;w++){let R=l[w],D=R.color,T=R.intensity,C=R.distance,L=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*T,u+=D.g*T,f+=D.b*T;else if(R.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(R.sh.coefficients[P],T);b++}else if(R.isDirectionalLight){let P=t.get(R);if(P.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let O=R.shadow,k=e.get(R);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=L,n.directionalShadowMatrix[d]=R.shadow.matrix,_++}n.directional[d]=P,d++}else if(R.isSpotLight){let P=t.get(R);P.position.setFromMatrixPosition(R.matrixWorld),P.color.copy(D).multiplyScalar(T),P.distance=C,P.coneCos=Math.cos(R.angle),P.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),P.decay=R.decay,n.spot[y]=P;let O=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,O.updateMatrices(R),R.castShadow&&v++),n.spotLightMatrix[y]=O.matrix,R.castShadow){let k=e.get(R);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.spotShadow[y]=k,n.spotShadowMap[y]=L,x++}y++}else if(R.isRectAreaLight){let P=t.get(R);P.color.copy(D).multiplyScalar(T),P.halfWidth.set(R.width*.5,0,0),P.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=P,g++}else if(R.isPointLight){let P=t.get(R);if(P.color.copy(R.color).multiplyScalar(R.intensity),P.distance=R.distance,P.decay=R.decay,R.castShadow){let O=R.shadow,k=e.get(R);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,k.shadowCameraNear=O.camera.near,k.shadowCameraFar=O.camera.far,n.pointShadow[p]=k,n.pointShadowMap[p]=L,n.pointShadowMatrix[p]=R.shadow.matrix,E++}n.point[p]=P,p++}else if(R.isHemisphereLight){let P=t.get(R);P.skyColor.copy(R.color).multiplyScalar(T),P.groundColor.copy(R.groundColor).multiplyScalar(T),n.hemi[m]=P,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==p||A.spotLength!==y||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==_||A.numPointShadows!==E||A.numSpotShadows!==x||A.numSpotMaps!==M||A.numLightProbes!==b)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=x+M-v,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=b,A.directionalLength=d,A.pointLength=p,A.spotLength=y,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=_,A.numPointShadows=E,A.numSpotShadows=x,A.numSpotMaps=M,A.numLightProbes=b,n.version=j1++)}function c(l,h){let u=0,f=0,d=0,p=0,y=0,g=h.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){let E=l[m];if(E.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(E.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(E.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(E.width*.5,0,0),x.halfHeight.set(0,E.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(E.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){let x=n.hemi[y];x.direction.setFromMatrixPosition(E.matrixWorld),x.direction.transformDirection(g),y++}}}return{setup:a,setupView:c,state:n}}function ef(i){let t=new ex(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function nx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ef(i),t.set(s,[a])):r>=o.length?(a=new ef(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Rl=class extends bi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=l0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cl=class extends bi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sx=`uniform sampler2D shadow_pass;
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
}`;function rx(i,t,e){let n=new Or,s=new Nt,r=new Nt,o=new Re,a=new Rl({depthPacking:h0}),c=new Cl,l={},h=e.maxTextureSize,u={[zi]:en,[en]:zi,[ce]:ce},f=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:ix,fragmentShader:sx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ne;p.setAttribute("position",new oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new se(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uf;let m=this.type;this.render=function(v,b,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Fi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let T=m!==gi&&this.type===gi,C=m===gi&&this.type!==gi;for(let L=0,P=v.length;L<P;L++){let O=v[L],k=O.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let V=k.getFrameExtents();if(s.multiply(V),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,k.mapSize.y=r.y)),k.map===null||T===!0||C===!0){let it=this.type!==gi?{minFilter:An,magFilter:An}:{};k.map!==null&&k.map.dispose(),k.map=new Xn(s.x,s.y,it),k.map.texture.name=O.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let j=k.getViewportCount();for(let it=0;it<j;it++){let _t=k.getViewport(it);o.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),D.viewport(o),k.updateMatrices(O,it),n=k.getFrustum(),x(b,A,k.camera,O,this.type)}k.isPointLightShadow!==!0&&this.type===gi&&_(k,A),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(w,S,R)};function _(v,b){let A=t.update(y);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Xn(s.x,s.y)),f.uniforms.shadow_pass.value=v.map.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(b,null,A,f,y,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(b,null,A,d,y,null)}function E(v,b,A,w){let S=null,R=A.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(R!==void 0)S=R;else if(S=A.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let D=S.uuid,T=b.uuid,C=l[D];C===void 0&&(C={},l[D]=C);let L=C[T];L===void 0&&(L=S.clone(),C[T]=L,b.addEventListener("dispose",M)),S=L}if(S.visible=b.visible,S.wireframe=b.wireframe,w===gi?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:u[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=i.properties.get(S);D.light=A}return S}function x(v,b,A,w,S){if(v.visible===!1)return;if(v.layers.test(b.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&S===gi)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,v.matrixWorld);let T=t.update(v),C=v.material;if(Array.isArray(C)){let L=T.groups;for(let P=0,O=L.length;P<O;P++){let k=L[P],V=C[k.materialIndex];if(V&&V.visible){let j=E(v,V,w,S);v.onBeforeShadow(i,v,b,A,T,j,k),i.renderBufferDirect(A,null,T,j,v,k),v.onAfterShadow(i,v,b,A,T,j,k)}}}else if(C.visible){let L=E(v,C,w,S);v.onBeforeShadow(i,v,b,A,T,L,null),i.renderBufferDirect(A,null,T,L,v,null),v.onAfterShadow(i,v,b,A,T,L,null)}}let D=v.children;for(let T=0,C=D.length;T<C;T++)x(D[T],b,A,w,S)}function M(v){v.target.removeEventListener("dispose",M);for(let A in l){let w=l[A],S=v.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var ox={[Dc]:Uc,[Nc]:zc,[Fc]:Oc,[Xs]:kc,[Uc]:Dc,[zc]:Nc,[Oc]:Fc,[kc]:Xs};function ax(i,t){function e(){let z=!1,rt=new Re,W=null,Z=new Re(0,0,0,0);return{setMask:function(pt){W!==pt&&!z&&(i.colorMask(pt,pt,pt,pt),W=pt)},setLocked:function(pt){z=pt},setClear:function(pt,ct,Mt,Ft,Ot){Ot===!0&&(pt*=Ft,ct*=Ft,Mt*=Ft),rt.set(pt,ct,Mt,Ft),Z.equals(rt)===!1&&(i.clearColor(pt,ct,Mt,Ft),Z.copy(rt))},reset:function(){z=!1,W=null,Z.set(-1,0,0,0)}}}function n(){let z=!1,rt=!1,W=null,Z=null,pt=null;return{setReversed:function(ct){if(rt!==ct){let Mt=t.get("EXT_clip_control");rt?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT);let Ft=pt;pt=null,this.setClear(Ft)}rt=ct},getReversed:function(){return rt},setTest:function(ct){ct?gt(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(ct){W!==ct&&!z&&(i.depthMask(ct),W=ct)},setFunc:function(ct){if(rt&&(ct=ox[ct]),Z!==ct){switch(ct){case Dc:i.depthFunc(i.NEVER);break;case Uc:i.depthFunc(i.ALWAYS);break;case Nc:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case Fc:i.depthFunc(i.EQUAL);break;case kc:i.depthFunc(i.GEQUAL);break;case zc:i.depthFunc(i.GREATER);break;case Oc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=ct}},setLocked:function(ct){z=ct},setClear:function(ct){pt!==ct&&(rt&&(ct=1-ct),i.clearDepth(ct),pt=ct)},reset:function(){z=!1,W=null,Z=null,pt=null,rt=!1}}}function s(){let z=!1,rt=null,W=null,Z=null,pt=null,ct=null,Mt=null,Ft=null,Ot=null;return{setTest:function(Lt){z||(Lt?gt(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(Lt){rt!==Lt&&!z&&(i.stencilMask(Lt),rt=Lt)},setFunc:function(Lt,Jt,re){(W!==Lt||Z!==Jt||pt!==re)&&(i.stencilFunc(Lt,Jt,re),W=Lt,Z=Jt,pt=re)},setOp:function(Lt,Jt,re){(ct!==Lt||Mt!==Jt||Ft!==re)&&(i.stencilOp(Lt,Jt,re),ct=Lt,Mt=Jt,Ft=re)},setLocked:function(Lt){z=Lt},setClear:function(Lt){Ot!==Lt&&(i.clearStencil(Lt),Ot=Lt)},reset:function(){z=!1,rt=null,W=null,Z=null,pt=null,ct=null,Mt=null,Ft=null,Ot=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,y=!1,g=null,m=null,_=null,E=null,x=null,M=null,v=null,b=new zt(0,0,0),A=0,w=!1,S=null,R=null,D=null,T=null,C=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,O=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(k)[1]),P=O>=1):k.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),P=O>=2);let V=null,j={},it=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),ft=new Re().fromArray(it),K=new Re().fromArray(_t);function st(z,rt,W,Z){let pt=new Uint8Array(4),ct=i.createTexture();i.bindTexture(z,ct),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<W;Mt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(rt+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return ct}let mt={};mt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),o.setFunc(Xs),lt(!1),xt(su),gt(i.CULL_FACE),B(Fi);function gt(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Et(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function wt(z,rt){return u[z]!==rt?(i.bindFramebuffer(z,rt),u[z]=rt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=rt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function Q(z,rt){let W=d,Z=!1;if(z){W=f.get(rt),W===void 0&&(W=[],f.set(rt,W));let pt=z.textures;if(W.length!==pt.length||W[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Mt=pt.length;ct<Mt;ct++)W[ct]=i.COLOR_ATTACHMENT0+ct;W.length=pt.length,Z=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,Z=!0);Z&&i.drawBuffers(W)}function tt(z){return p!==z?(i.useProgram(z),p=z,!0):!1}let vt={[os]:i.FUNC_ADD,[kd]:i.FUNC_SUBTRACT,[zd]:i.FUNC_REVERSE_SUBTRACT};vt[Od]=i.MIN,vt[Bd]=i.MAX;let Ct={[Hd]:i.ZERO,[Vd]:i.ONE,[Gd]:i.SRC_COLOR,[Pc]:i.SRC_ALPHA,[$d]:i.SRC_ALPHA_SATURATE,[Yd]:i.DST_COLOR,[Xd]:i.DST_ALPHA,[Wd]:i.ONE_MINUS_SRC_COLOR,[Lc]:i.ONE_MINUS_SRC_ALPHA,[Zd]:i.ONE_MINUS_DST_COLOR,[qd]:i.ONE_MINUS_DST_ALPHA,[Jd]:i.CONSTANT_COLOR,[Kd]:i.ONE_MINUS_CONSTANT_COLOR,[Qd]:i.CONSTANT_ALPHA,[jd]:i.ONE_MINUS_CONSTANT_ALPHA};function B(z,rt,W,Z,pt,ct,Mt,Ft,Ot,Lt){if(z===Fi){y===!0&&(Et(i.BLEND),y=!1);return}if(y===!1&&(gt(i.BLEND),y=!0),z!==Fd){if(z!==g||Lt!==w){if((m!==os||x!==os)&&(i.blendEquation(i.FUNC_ADD),m=os,x=os),Lt)switch(z){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uo:i.blendFunc(i.ONE,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ou:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,E=null,M=null,v=null,b.set(0,0,0),A=0,g=z,w=Lt}return}pt=pt||rt,ct=ct||W,Mt=Mt||Z,(rt!==m||pt!==x)&&(i.blendEquationSeparate(vt[rt],vt[pt]),m=rt,x=pt),(W!==_||Z!==E||ct!==M||Mt!==v)&&(i.blendFuncSeparate(Ct[W],Ct[Z],Ct[ct],Ct[Mt]),_=W,E=Z,M=ct,v=Mt),(Ft.equals(b)===!1||Ot!==A)&&(i.blendColor(Ft.r,Ft.g,Ft.b,Ot),b.copy(Ft),A=Ot),g=z,w=!1}function Xt(z,rt){z.side===ce?Et(i.CULL_FACE):gt(i.CULL_FACE);let W=z.side===en;rt&&(W=!W),lt(W),z.blending===Hs&&z.transparent===!1?B(Fi):B(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Z=z.stencilWrite;a.setTest(Z),Z&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),St(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(z){S!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),S=z)}function xt(z){z!==Ud?(gt(i.CULL_FACE),z!==R&&(z===su?i.cullFace(i.BACK):z===Nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),R=z}function ut(z){z!==D&&(P&&i.lineWidth(z),D=z)}function St(z,rt,W){z?(gt(i.POLYGON_OFFSET_FILL),(T!==rt||C!==W)&&(i.polygonOffset(rt,W),T=rt,C=W)):Et(i.POLYGON_OFFSET_FILL)}function Tt(z){z?gt(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function N(z){z===void 0&&(z=i.TEXTURE0+L-1),V!==z&&(i.activeTexture(z),V=z)}function I(z,rt,W){W===void 0&&(V===null?W=i.TEXTURE0+L-1:W=V);let Z=j[W];Z===void 0&&(Z={type:void 0,texture:void 0},j[W]=Z),(Z.type!==z||Z.texture!==rt)&&(V!==W&&(i.activeTexture(W),V=W),i.bindTexture(z,rt||mt[z]),Z.type=z,Z.texture=rt)}function q(){let z=j[V];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ht(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function yt(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function kt(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function bt(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Dt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function F(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(z){ft.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ft.copy(z))}function X(z){K.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),K.copy(z))}function et(z,rt){let W=l.get(rt);W===void 0&&(W=new WeakMap,l.set(rt,W));let Z=W.get(z);Z===void 0&&(Z=i.getUniformBlockIndex(rt,z.name),W.set(z,Z))}function Y(z,rt){let Z=l.get(rt).get(z);c.get(rt)!==Z&&(i.uniformBlockBinding(rt,Z,z.__bindingPointIndex),c.set(rt,Z))}function nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},V=null,j={},u={},f=new WeakMap,d=[],p=null,y=!1,g=null,m=null,_=null,E=null,x=null,M=null,v=null,b=new zt(0,0,0),A=0,w=!1,S=null,R=null,D=null,T=null,C=null,ft.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:Et,bindFramebuffer:wt,drawBuffers:Q,useProgram:tt,setBlending:B,setMaterial:Xt,setFlipSided:lt,setCullFace:xt,setLineWidth:ut,setPolygonOffset:St,setScissorTest:Tt,activeTexture:N,bindTexture:I,unbindTexture:q,compressedTexImage2D:ht,compressedTexImage3D:dt,texImage2D:Dt,texImage3D:F,updateUBOMapping:et,uniformBlockBinding:Y,texStorage2D:Kt,texStorage3D:bt,texSubImage2D:yt,texSubImage3D:kt,compressedTexSubImage2D:At,compressedTexSubImage3D:It,scissor:G,viewport:X,reset:nt}}function nf(i,t,e,n){let s=cx(n);switch(e){case xf:return i*t;case _f:return i*t;case vf:return i*t*2;case lh:return i*t/s.components*s.byteLength;case hh:return i*t/s.components*s.byteLength;case Mf:return i*t*2/s.components*s.byteLength;case uh:return i*t*2/s.components*s.byteLength;case yf:return i*t*3/s.components*s.byteLength;case Wn:return i*t*4/s.components*s.byteLength;case fh:return i*t*4/s.components*s.byteLength;case Co:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Po:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wc:case qc:return Math.max(i,16)*Math.max(t,8)/4;case Gc:case Xc:return Math.max(i,8)*Math.max(t,8)/2;case Yc:case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Do:case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bf:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case dl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cx(i){switch(i){case vi:case pf:return{byteLength:1,components:1};case zr:case mf:case Xr:return{byteLength:2,components:1};case ah:case ch:return{byteLength:2,components:4};case us:case oh:case ei:return{byteLength:4,components:1};case gf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function lx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Nt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,I){return d?new OffscreenCanvas(N,I):ko("canvas")}function y(N,I,q){let ht=1,dt=Tt(N);if((dt.width>q||dt.height>q)&&(ht=q/Math.max(dt.width,dt.height)),ht<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let yt=Math.floor(ht*dt.width),kt=Math.floor(ht*dt.height);u===void 0&&(u=p(yt,kt));let At=I?p(yt,kt):u;return At.width=yt,At.height=kt,At.getContext("2d").drawImage(N,0,0,yt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+yt+"x"+kt+")."),At}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),N;return N}function g(N){return N.generateMipmaps}function m(N){i.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(N,I,q,ht,dt=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let yt=I;if(I===i.RED&&(q===i.FLOAT&&(yt=i.R32F),q===i.HALF_FLOAT&&(yt=i.R16F),q===i.UNSIGNED_BYTE&&(yt=i.R8)),I===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(yt=i.R8UI),q===i.UNSIGNED_SHORT&&(yt=i.R16UI),q===i.UNSIGNED_INT&&(yt=i.R32UI),q===i.BYTE&&(yt=i.R8I),q===i.SHORT&&(yt=i.R16I),q===i.INT&&(yt=i.R32I)),I===i.RG&&(q===i.FLOAT&&(yt=i.RG32F),q===i.HALF_FLOAT&&(yt=i.RG16F),q===i.UNSIGNED_BYTE&&(yt=i.RG8)),I===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(yt=i.RG8UI),q===i.UNSIGNED_SHORT&&(yt=i.RG16UI),q===i.UNSIGNED_INT&&(yt=i.RG32UI),q===i.BYTE&&(yt=i.RG8I),q===i.SHORT&&(yt=i.RG16I),q===i.INT&&(yt=i.RG32I)),I===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(yt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(yt=i.RGB16UI),q===i.UNSIGNED_INT&&(yt=i.RGB32UI),q===i.BYTE&&(yt=i.RGB8I),q===i.SHORT&&(yt=i.RGB16I),q===i.INT&&(yt=i.RGB32I)),I===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(yt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(yt=i.RGBA16UI),q===i.UNSIGNED_INT&&(yt=i.RGBA32UI),q===i.BYTE&&(yt=i.RGBA8I),q===i.SHORT&&(yt=i.RGBA16I),q===i.INT&&(yt=i.RGBA32I)),I===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(yt=i.RGB9_E5),I===i.RGBA){let kt=dt?ha:ae.getTransfer(ht);q===i.FLOAT&&(yt=i.RGBA32F),q===i.HALF_FLOAT&&(yt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(yt=kt===xe?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(yt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(yt=i.RGB5_A1)}return(yt===i.R16F||yt===i.R32F||yt===i.RG16F||yt===i.RG32F||yt===i.RGBA16F||yt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function x(N,I){let q;return N?I===null||I===us||I===Zs?q=i.DEPTH24_STENCIL8:I===ei?q=i.DEPTH32F_STENCIL8:I===zr&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===us||I===Zs?q=i.DEPTH_COMPONENT24:I===ei?q=i.DEPTH_COMPONENT32F:I===zr&&(q=i.DEPTH_COMPONENT16),q}function M(N,I){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==An&&N.minFilter!==ti?Math.log2(Math.max(I.width,I.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?I.mipmaps.length:1}function v(N){let I=N.target;I.removeEventListener("dispose",v),A(I),I.isVideoTexture&&h.delete(I)}function b(N){let I=N.target;I.removeEventListener("dispose",b),S(I)}function A(N){let I=n.get(N);if(I.__webglInit===void 0)return;let q=N.source,ht=f.get(q);if(ht){let dt=ht[I.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&w(N),Object.keys(ht).length===0&&f.delete(q)}n.remove(N)}function w(N){let I=n.get(N);i.deleteTexture(I.__webglTexture);let q=N.source,ht=f.get(q);delete ht[I.__cacheKey],o.memory.textures--}function S(N){let I=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(I.__webglFramebuffer[ht]))for(let dt=0;dt<I.__webglFramebuffer[ht].length;dt++)i.deleteFramebuffer(I.__webglFramebuffer[ht][dt]);else i.deleteFramebuffer(I.__webglFramebuffer[ht]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[ht])}else{if(Array.isArray(I.__webglFramebuffer))for(let ht=0;ht<I.__webglFramebuffer.length;ht++)i.deleteFramebuffer(I.__webglFramebuffer[ht]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ht=0;ht<I.__webglColorRenderbuffer.length;ht++)I.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[ht]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let q=N.textures;for(let ht=0,dt=q.length;ht<dt;ht++){let yt=n.get(q[ht]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),o.memory.textures--),n.remove(q[ht])}n.remove(N)}let R=0;function D(){R=0}function T(){let N=R;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),R+=1,N}function C(N){let I=[];return I.push(N.wrapS),I.push(N.wrapT),I.push(N.wrapR||0),I.push(N.magFilter),I.push(N.minFilter),I.push(N.anisotropy),I.push(N.internalFormat),I.push(N.format),I.push(N.type),I.push(N.generateMipmaps),I.push(N.premultiplyAlpha),I.push(N.flipY),I.push(N.unpackAlignment),I.push(N.colorSpace),I.join()}function L(N,I){let q=n.get(N);if(N.isVideoTexture&&ut(N),N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){let ht=N.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(q,N,I);return}}e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+I)}function P(N,I){let q=n.get(N);if(N.version>0&&q.__version!==N.version){K(q,N,I);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+I)}function O(N,I){let q=n.get(N);if(N.version>0&&q.__version!==N.version){K(q,N,I);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+I)}function k(N,I){let q=n.get(N);if(N.version>0&&q.__version!==N.version){st(q,N,I);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+I)}let V={[Oi]:i.REPEAT,[ls]:i.CLAMP_TO_EDGE,[Vc]:i.MIRRORED_REPEAT},j={[An]:i.NEAREST,[c0]:i.NEAREST_MIPMAP_NEAREST,[no]:i.NEAREST_MIPMAP_LINEAR,[ti]:i.LINEAR,[Ka]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},it={[f0]:i.NEVER,[y0]:i.ALWAYS,[d0]:i.LESS,[Sf]:i.LEQUAL,[p0]:i.EQUAL,[x0]:i.GEQUAL,[m0]:i.GREATER,[g0]:i.NOTEQUAL};function _t(N,I){if(I.type===ei&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===ti||I.magFilter===Ka||I.magFilter===no||I.magFilter===hs||I.minFilter===ti||I.minFilter===Ka||I.minFilter===no||I.minFilter===hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,V[I.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,V[I.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,V[I.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,j[I.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,j[I.minFilter]),I.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,it[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===An||I.minFilter!==no&&I.minFilter!==hs||I.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function ft(N,I){let q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,I.addEventListener("dispose",v));let ht=I.source,dt=f.get(ht);dt===void 0&&(dt={},f.set(ht,dt));let yt=C(I);if(yt!==N.__cacheKey){dt[yt]===void 0&&(dt[yt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),dt[yt].usedTimes++;let kt=dt[N.__cacheKey];kt!==void 0&&(dt[N.__cacheKey].usedTimes--,kt.usedTimes===0&&w(I)),N.__cacheKey=yt,N.__webglTexture=dt[yt].texture}return q}function K(N,I,q){let ht=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ht=i.TEXTURE_3D);let dt=ft(N,I),yt=I.source;e.bindTexture(ht,N.__webglTexture,i.TEXTURE0+q);let kt=n.get(yt);if(yt.version!==kt.__version||dt===!0){e.activeTexture(i.TEXTURE0+q);let At=ae.getPrimaries(ae.workingColorSpace),It=I.colorSpace===Ni?null:ae.getPrimaries(I.colorSpace),Kt=I.colorSpace===Ni||At===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let bt=y(I.image,!1,s.maxTextureSize);bt=St(I,bt);let Dt=r.convert(I.format,I.colorSpace),F=r.convert(I.type),G=E(I.internalFormat,Dt,F,I.colorSpace,I.isVideoTexture);_t(ht,I);let X,et=I.mipmaps,Y=I.isVideoTexture!==!0,nt=kt.__version===void 0||dt===!0,z=yt.dataReady,rt=M(I,bt);if(I.isDepthTexture)G=x(I.format===$s,I.type),nt&&(Y?e.texStorage2D(i.TEXTURE_2D,1,G,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,G,bt.width,bt.height,0,Dt,F,null));else if(I.isDataTexture)if(et.length>0){Y&&nt&&e.texStorage2D(i.TEXTURE_2D,rt,G,et[0].width,et[0].height);for(let W=0,Z=et.length;W<Z;W++)X=et[W],Y?z&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,X.width,X.height,Dt,F,X.data):e.texImage2D(i.TEXTURE_2D,W,G,X.width,X.height,0,Dt,F,X.data);I.generateMipmaps=!1}else Y?(nt&&e.texStorage2D(i.TEXTURE_2D,rt,G,bt.width,bt.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt.width,bt.height,Dt,F,bt.data)):e.texImage2D(i.TEXTURE_2D,0,G,bt.width,bt.height,0,Dt,F,bt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Y&&nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,G,et[0].width,et[0].height,bt.depth);for(let W=0,Z=et.length;W<Z;W++)if(X=et[W],I.format!==Wn)if(Dt!==null)if(Y){if(z)if(I.layerUpdates.size>0){let pt=nf(X.width,X.height,I.format,I.type);for(let ct of I.layerUpdates){let Mt=X.data.subarray(ct*pt/X.data.BYTES_PER_ELEMENT,(ct+1)*pt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,ct,X.width,X.height,1,Dt,Mt)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,X.width,X.height,bt.depth,Dt,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,G,X.width,X.height,bt.depth,0,X.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,X.width,X.height,bt.depth,Dt,F,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,W,G,X.width,X.height,bt.depth,0,Dt,F,X.data)}else{Y&&nt&&e.texStorage2D(i.TEXTURE_2D,rt,G,et[0].width,et[0].height);for(let W=0,Z=et.length;W<Z;W++)X=et[W],I.format!==Wn?Dt!==null?Y?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,X.width,X.height,Dt,X.data):e.compressedTexImage2D(i.TEXTURE_2D,W,G,X.width,X.height,0,X.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?z&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,X.width,X.height,Dt,F,X.data):e.texImage2D(i.TEXTURE_2D,W,G,X.width,X.height,0,Dt,F,X.data)}else if(I.isDataArrayTexture)if(Y){if(nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,G,bt.width,bt.height,bt.depth),z)if(I.layerUpdates.size>0){let W=nf(bt.width,bt.height,I.format,I.type);for(let Z of I.layerUpdates){let pt=bt.data.subarray(Z*W/bt.data.BYTES_PER_ELEMENT,(Z+1)*W/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,bt.width,bt.height,1,Dt,F,pt)}I.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Dt,F,bt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,bt.width,bt.height,bt.depth,0,Dt,F,bt.data);else if(I.isData3DTexture)Y?(nt&&e.texStorage3D(i.TEXTURE_3D,rt,G,bt.width,bt.height,bt.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Dt,F,bt.data)):e.texImage3D(i.TEXTURE_3D,0,G,bt.width,bt.height,bt.depth,0,Dt,F,bt.data);else if(I.isFramebufferTexture){if(nt)if(Y)e.texStorage2D(i.TEXTURE_2D,rt,G,bt.width,bt.height);else{let W=bt.width,Z=bt.height;for(let pt=0;pt<rt;pt++)e.texImage2D(i.TEXTURE_2D,pt,G,W,Z,0,Dt,F,null),W>>=1,Z>>=1}}else if(et.length>0){if(Y&&nt){let W=Tt(et[0]);e.texStorage2D(i.TEXTURE_2D,rt,G,W.width,W.height)}for(let W=0,Z=et.length;W<Z;W++)X=et[W],Y?z&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,Dt,F,X):e.texImage2D(i.TEXTURE_2D,W,G,Dt,F,X);I.generateMipmaps=!1}else if(Y){if(nt){let W=Tt(bt);e.texStorage2D(i.TEXTURE_2D,rt,G,W.width,W.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,F,bt)}else e.texImage2D(i.TEXTURE_2D,0,G,Dt,F,bt);g(I)&&m(ht),kt.__version=yt.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function st(N,I,q){if(I.image.length!==6)return;let ht=ft(N,I),dt=I.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+q);let yt=n.get(dt);if(dt.version!==yt.__version||ht===!0){e.activeTexture(i.TEXTURE0+q);let kt=ae.getPrimaries(ae.workingColorSpace),At=I.colorSpace===Ni?null:ae.getPrimaries(I.colorSpace),It=I.colorSpace===Ni||kt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Kt=I.isCompressedTexture||I.image[0].isCompressedTexture,bt=I.image[0]&&I.image[0].isDataTexture,Dt=[];for(let Z=0;Z<6;Z++)!Kt&&!bt?Dt[Z]=y(I.image[Z],!0,s.maxCubemapSize):Dt[Z]=bt?I.image[Z].image:I.image[Z],Dt[Z]=St(I,Dt[Z]);let F=Dt[0],G=r.convert(I.format,I.colorSpace),X=r.convert(I.type),et=E(I.internalFormat,G,X,I.colorSpace),Y=I.isVideoTexture!==!0,nt=yt.__version===void 0||ht===!0,z=dt.dataReady,rt=M(I,F);_t(i.TEXTURE_CUBE_MAP,I);let W;if(Kt){Y&&nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,rt,et,F.width,F.height);for(let Z=0;Z<6;Z++){W=Dt[Z].mipmaps;for(let pt=0;pt<W.length;pt++){let ct=W[pt];I.format!==Wn?G!==null?Y?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt,0,0,ct.width,ct.height,G,ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt,et,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt,0,0,ct.width,ct.height,G,X,ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt,et,ct.width,ct.height,0,G,X,ct.data)}}}else{if(W=I.mipmaps,Y&&nt){W.length>0&&rt++;let Z=Tt(Dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,rt,et,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(bt){Y?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Dt[Z].width,Dt[Z].height,G,X,Dt[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,et,Dt[Z].width,Dt[Z].height,0,G,X,Dt[Z].data);for(let pt=0;pt<W.length;pt++){let Mt=W[pt].image[Z].image;Y?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt+1,0,0,Mt.width,Mt.height,G,X,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt+1,et,Mt.width,Mt.height,0,G,X,Mt.data)}}else{Y?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,G,X,Dt[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,et,G,X,Dt[Z]);for(let pt=0;pt<W.length;pt++){let ct=W[pt];Y?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt+1,0,0,G,X,ct.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt+1,et,G,X,ct.image[Z])}}}g(I)&&m(i.TEXTURE_CUBE_MAP),yt.__version=dt.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function mt(N,I,q,ht,dt,yt){let kt=r.convert(q.format,q.colorSpace),At=r.convert(q.type),It=E(q.internalFormat,kt,At,q.colorSpace),Kt=n.get(I),bt=n.get(q);if(bt.__renderTarget=I,!Kt.__hasExternalTextures){let Dt=Math.max(1,I.width>>yt),F=Math.max(1,I.height>>yt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,yt,It,Dt,F,I.depth,0,kt,At,null):e.texImage2D(dt,yt,It,Dt,F,0,kt,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),xt(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,dt,bt.__webglTexture,0,lt(I)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,dt,bt.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(N,I,q){if(i.bindRenderbuffer(i.RENDERBUFFER,N),I.depthBuffer){let ht=I.depthTexture,dt=ht&&ht.isDepthTexture?ht.type:null,yt=x(I.stencilBuffer,dt),kt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=lt(I);xt(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,yt,I.width,I.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,yt,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,yt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,N)}else{let ht=I.textures;for(let dt=0;dt<ht.length;dt++){let yt=ht[dt],kt=r.convert(yt.format,yt.colorSpace),At=r.convert(yt.type),It=E(yt.internalFormat,kt,At,yt.colorSpace),Kt=lt(I);q&&xt(I)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,It,I.width,I.height):xt(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,It,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,It,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(N,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=n.get(I.depthTexture);ht.__renderTarget=I,(!ht.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),L(I.depthTexture,0);let dt=ht.__webglTexture,yt=lt(I);if(I.depthTexture.format===Vs)xt(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(I.depthTexture.format===$s)xt(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function wt(N){let I=n.get(N),q=N.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==N.depthTexture){let ht=N.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),ht){let dt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,ht.removeEventListener("dispose",dt)};ht.addEventListener("dispose",dt),I.__depthDisposeCallback=dt}I.__boundDepthTexture=ht}if(N.depthTexture&&!I.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Et(I.__webglFramebuffer,N)}else if(q){I.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[ht]),I.__webglDepthbuffer[ht]===void 0)I.__webglDepthbuffer[ht]=i.createRenderbuffer(),gt(I.__webglDepthbuffer[ht],N,!1);else{let dt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=I.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,yt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),gt(I.__webglDepthbuffer,N,!1);else{let ht=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(N,I,q){let ht=n.get(N);I!==void 0&&mt(ht.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&wt(N)}function tt(N){let I=N.texture,q=n.get(N),ht=n.get(I);N.addEventListener("dispose",b);let dt=N.textures,yt=N.isWebGLCubeRenderTarget===!0,kt=dt.length>1;if(kt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=I.version,o.memory.textures++),yt){q.__webglFramebuffer=[];for(let At=0;At<6;At++)if(I.mipmaps&&I.mipmaps.length>0){q.__webglFramebuffer[At]=[];for(let It=0;It<I.mipmaps.length;It++)q.__webglFramebuffer[At][It]=i.createFramebuffer()}else q.__webglFramebuffer[At]=i.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){q.__webglFramebuffer=[];for(let At=0;At<I.mipmaps.length;At++)q.__webglFramebuffer[At]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(kt)for(let At=0,It=dt.length;At<It;At++){let Kt=n.get(dt[At]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&xt(N)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let At=0;At<dt.length;At++){let It=dt[At];q.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[At]);let Kt=r.convert(It.format,It.colorSpace),bt=r.convert(It.type),Dt=E(It.internalFormat,Kt,bt,It.colorSpace,N.isXRRenderTarget===!0),F=lt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,F,Dt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,q.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(q.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),_t(i.TEXTURE_CUBE_MAP,I);for(let At=0;At<6;At++)if(I.mipmaps&&I.mipmaps.length>0)for(let It=0;It<I.mipmaps.length;It++)mt(q.__webglFramebuffer[At][It],N,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,It);else mt(q.__webglFramebuffer[At],N,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);g(I)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let At=0,It=dt.length;At<It;At++){let Kt=dt[At],bt=n.get(Kt);e.bindTexture(i.TEXTURE_2D,bt.__webglTexture),_t(i.TEXTURE_2D,Kt),mt(q.__webglFramebuffer,N,Kt,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,0),g(Kt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(At=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,ht.__webglTexture),_t(At,I),I.mipmaps&&I.mipmaps.length>0)for(let It=0;It<I.mipmaps.length;It++)mt(q.__webglFramebuffer[It],N,I,i.COLOR_ATTACHMENT0,At,It);else mt(q.__webglFramebuffer,N,I,i.COLOR_ATTACHMENT0,At,0);g(I)&&m(At),e.unbindTexture()}N.depthBuffer&&wt(N)}function vt(N){let I=N.textures;for(let q=0,ht=I.length;q<ht;q++){let dt=I[q];if(g(dt)){let yt=_(N),kt=n.get(dt).__webglTexture;e.bindTexture(yt,kt),m(yt),e.unbindTexture()}}}let Ct=[],B=[];function Xt(N){if(N.samples>0){if(xt(N)===!1){let I=N.textures,q=N.width,ht=N.height,dt=i.COLOR_BUFFER_BIT,yt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(N),At=I.length>1;if(At)for(let It=0;It<I.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let It=0;It<I.length;It++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[It]);let Kt=n.get(I[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,q,ht,0,0,q,ht,dt,i.NEAREST),c===!0&&(Ct.length=0,B.length=0,Ct.push(i.COLOR_ATTACHMENT0+It),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Ct.push(yt),B.push(yt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let It=0;It<I.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,kt.__webglColorRenderbuffer[It]);let Kt=n.get(I[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let I=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function lt(N){return Math.min(s.maxSamples,N.samples)}function xt(N){let I=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function ut(N){let I=o.render.frame;h.get(N)!==I&&(h.set(N,I),N.update())}function St(N,I){let q=N.colorSpace,ht=N.format,dt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||q!==nr&&q!==Ni&&(ae.getTransfer(q)===xe?(ht!==Wn||dt!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),I}function Tt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=T,this.resetTextureUnits=D,this.setTexture2D=L,this.setTexture2DArray=P,this.setTexture3D=O,this.setTextureCube=k,this.rebindTextures=Q,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=xt}function hx(i,t){function e(n,s=Ni){let r,o=ae.getTransfer(s);if(n===vi)return i.UNSIGNED_BYTE;if(n===ah)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ch)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pf)return i.BYTE;if(n===mf)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===oh)return i.INT;if(n===us)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===Xr)return i.HALF_FLOAT;if(n===xf)return i.ALPHA;if(n===yf)return i.RGB;if(n===Wn)return i.RGBA;if(n===_f)return i.LUMINANCE;if(n===vf)return i.LUMINANCE_ALPHA;if(n===Vs)return i.DEPTH_COMPONENT;if(n===$s)return i.DEPTH_STENCIL;if(n===lh)return i.RED;if(n===hh)return i.RED_INTEGER;if(n===Mf)return i.RG;if(n===uh)return i.RG_INTEGER;if(n===fh)return i.RGBA_INTEGER;if(n===Co||n===Io||n===Po||n===Lo)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gc||n===Wc||n===Xc||n===qc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yc||n===Zc||n===$c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yc||n===Zc)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$c)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jc||n===Kc||n===Qc||n===jc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===el)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ol)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Do||n===hl||n===ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Do)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bf||n===fl||n===dl||n===pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Do)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Il=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Le=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ux={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),m=this._getHandJoint(l,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ux)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dx=`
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

}`,Pl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new yn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _n({vertexShader:fx,fragmentShader:dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ll=class extends Bi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,y=new Pl,g=e.getContextAttributes(),m=null,_=null,E=[],x=[],M=new Nt,v=null,b=new ze;b.viewport=new Re;let A=new ze;A.viewport=new Re;let w=[b,A],S=new Il,R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let st=E[K];return st===void 0&&(st=new Nr,E[K]=st),st.getTargetRaySpace()},this.getControllerGrip=function(K){let st=E[K];return st===void 0&&(st=new Nr,E[K]=st),st.getGripSpace()},this.getHand=function(K){let st=E[K];return st===void 0&&(st=new Nr,E[K]=st),st.getHandSpace()};function T(K){let st=x.indexOf(K.inputSource);if(st===-1)return;let mt=E[st];mt!==void 0&&(mt.update(K.inputSource,K.frame,l||o),mt.dispatchEvent({type:K.type,data:K.inputSource}))}function C(){s.removeEventListener("select",T),s.removeEventListener("selectstart",T),s.removeEventListener("selectend",T),s.removeEventListener("squeeze",T),s.removeEventListener("squeezestart",T),s.removeEventListener("squeezeend",T),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",L);for(let K=0;K<E.length;K++){let st=x[K];st!==null&&(x[K]=null,E[K].disconnect(st))}R=null,D=null,y.reset(),t.setRenderTarget(m),d=null,f=null,u=null,s=null,_=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",T),s.addEventListener("selectstart",T),s.addEventListener("selectend",T),s.addEventListener("squeeze",T),s.addEventListener("squeezestart",T),s.addEventListener("squeezeend",T),s.addEventListener("end",C),s.addEventListener("inputsourceschange",L),g.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(M),s.renderState.layers===void 0){let st={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Xn(d.framebufferWidth,d.framebufferHeight,{format:Wn,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let st=null,mt=null,gt=null;g.depth&&(gt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?$s:Vs,mt=g.stencil?Zs:us);let Et={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Et),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Xn(f.textureWidth,f.textureHeight,{format:Wn,type:vi,depthTexture:new Yo(f.textureWidth,f.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function L(K){for(let st=0;st<K.removed.length;st++){let mt=K.removed[st],gt=x.indexOf(mt);gt>=0&&(x[gt]=null,E[gt].disconnect(mt))}for(let st=0;st<K.added.length;st++){let mt=K.added[st],gt=x.indexOf(mt);if(gt===-1){for(let wt=0;wt<E.length;wt++)if(wt>=x.length){x.push(mt),gt=wt;break}else if(x[wt]===null){x[wt]=mt,gt=wt;break}if(gt===-1)break}let Et=E[gt];Et&&Et.connect(mt)}}let P=new H,O=new H;function k(K,st,mt){P.setFromMatrixPosition(st.matrixWorld),O.setFromMatrixPosition(mt.matrixWorld);let gt=P.distanceTo(O),Et=st.projectionMatrix.elements,wt=mt.projectionMatrix.elements,Q=Et[14]/(Et[10]-1),tt=Et[14]/(Et[10]+1),vt=(Et[9]+1)/Et[5],Ct=(Et[9]-1)/Et[5],B=(Et[8]-1)/Et[0],Xt=(wt[8]+1)/wt[0],lt=Q*B,xt=Q*Xt,ut=gt/(-B+Xt),St=ut*-B;if(st.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(St),K.translateZ(ut),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Et[10]===-1)K.projectionMatrix.copy(st.projectionMatrix),K.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let Tt=Q+ut,N=tt+ut,I=lt-St,q=xt+(gt-St),ht=vt*tt/N*Tt,dt=Ct*tt/N*Tt;K.projectionMatrix.makePerspective(I,q,ht,dt,Tt,N),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function V(K,st){st===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(st.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let st=K.near,mt=K.far;y.texture!==null&&(y.depthNear>0&&(st=y.depthNear),y.depthFar>0&&(mt=y.depthFar)),S.near=A.near=b.near=st,S.far=A.far=b.far=mt,(R!==S.near||D!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,D=S.far),b.layers.mask=K.layers.mask|2,A.layers.mask=K.layers.mask|4,S.layers.mask=b.layers.mask|A.layers.mask;let gt=K.parent,Et=S.cameras;V(S,gt);for(let wt=0;wt<Et.length;wt++)V(Et[wt],gt);Et.length===2?k(S,b,A):S.projectionMatrix.copy(b.projectionMatrix),j(K,S,gt)};function j(K,st,mt){mt===null?K.matrix.copy(st.matrixWorld):(K.matrix.copy(mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(st.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(st.projectionMatrix),K.projectionMatrixInverse.copy(st.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=gl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(S)};let it=null;function _t(K,st){if(h=st.getViewerPose(l||o),p=st,h!==null){let mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let gt=!1;mt.length!==S.cameras.length&&(S.cameras.length=0,gt=!0);for(let wt=0;wt<mt.length;wt++){let Q=mt[wt],tt=null;if(d!==null)tt=d.getViewport(Q);else{let Ct=u.getViewSubImage(f,Q);tt=Ct.viewport,wt===0&&(t.setRenderTargetTextures(_,Ct.colorTexture,f.ignoreDepthValues?void 0:Ct.depthStencilTexture),t.setRenderTarget(_))}let vt=w[wt];vt===void 0&&(vt=new ze,vt.layers.enable(wt),vt.viewport=new Re,w[wt]=vt),vt.matrix.fromArray(Q.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(Q.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(tt.x,tt.y,tt.width,tt.height),wt===0&&(S.matrix.copy(vt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),gt===!0&&S.cameras.push(vt)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let wt=u.getDepthInformation(mt[0]);wt&&wt.isValid&&wt.texture&&y.init(t,wt,s.renderState)}}for(let mt=0;mt<E.length;mt++){let gt=x[mt],Et=E[mt];gt!==null&&Et!==void 0&&Et.update(gt,st,l||o)}it&&it(K,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),p=null}let ft=new Rf;ft.setAnimationLoop(_t),this.setAnimationLoop=function(K){it=K},this.dispose=function(){}}},ss=new ni,px=new le;function mx(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Af(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,E,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,_,E):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===en&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===en&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),E=_.envMap,x=_.envMapRotation;E&&(g.envMap.value=E,ss.copy(x),ss.x*=-1,ss.y*=-1,ss.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),g.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(ss)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=E*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===en&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,E){let x=E.program;n.uniformBlockBinding(_,x)}function l(_,E){let x=s[_.id];x===void 0&&(p(_),x=h(_),s[_.id]=x,_.addEventListener("dispose",g));let M=E.program;n.updateUBOMapping(_,M);let v=t.render.frame;r[_.id]!==v&&(f(_),r[_.id]=v)}function h(_){let E=u();_.__bindingPointIndex=E;let x=i.createBuffer(),M=_.__size,v=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,M,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,x),x}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let E=s[_.id],x=_.uniforms,M=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let v=0,b=x.length;v<b;v++){let A=Array.isArray(x[v])?x[v]:[x[v]];for(let w=0,S=A.length;w<S;w++){let R=A[w];if(d(R,v,w,M)===!0){let D=R.__offset,T=Array.isArray(R.value)?R.value:[R.value],C=0;for(let L=0;L<T.length;L++){let P=T[L],O=y(P);typeof P=="number"||typeof P=="boolean"?(R.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,D+C,R.__data)):P.isMatrix3?(R.__data[0]=P.elements[0],R.__data[1]=P.elements[1],R.__data[2]=P.elements[2],R.__data[3]=0,R.__data[4]=P.elements[3],R.__data[5]=P.elements[4],R.__data[6]=P.elements[5],R.__data[7]=0,R.__data[8]=P.elements[6],R.__data[9]=P.elements[7],R.__data[10]=P.elements[8],R.__data[11]=0):(P.toArray(R.__data,C),C+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,E,x,M){let v=_.value,b=E+"_"+x;if(M[b]===void 0)return typeof v=="number"||typeof v=="boolean"?M[b]=v:M[b]=v.clone(),!0;{let A=M[b];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return M[b]=v,!0}else if(A.equals(v)===!1)return A.copy(v),!0}return!1}function p(_){let E=_.uniforms,x=0,M=16;for(let b=0,A=E.length;b<A;b++){let w=Array.isArray(E[b])?E[b]:[E[b]];for(let S=0,R=w.length;S<R;S++){let D=w[S],T=Array.isArray(D.value)?D.value:[D.value];for(let C=0,L=T.length;C<L;C++){let P=T[C],O=y(P),k=x%M,V=k%O.boundary,j=k+V;x+=V,j!==0&&M-j<O.storage&&(x+=M-j),D.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=O.storage}}}let v=x%M;return v>0&&(x+=M-v),_.__size=x,_.__cache={},this}function y(_){let E={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(E.boundary=4,E.storage=4):_.isVector2?(E.boundary=8,E.storage=8):_.isVector3||_.isColor?(E.boundary=16,E.storage=12):_.isVector4?(E.boundary=16,E.storage=16):_.isMatrix3?(E.boundary=48,E.storage=48):_.isMatrix4?(E.boundary=64,E.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),E}function g(_){let E=_.target;E.removeEventListener("dispose",g);let x=o.indexOf(E.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Zo=class{constructor(t={}){let{canvas:e=v0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),y=new Int32Array(4),g=null,m=null,_=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=ki,this.toneMappingExposure=1;let x=this,M=!1,v=0,b=0,A=null,w=-1,S=null,R=new Re,D=new Re,T=null,C=new zt(0),L=0,P=e.width,O=e.height,k=1,V=null,j=null,it=new Re(0,0,P,O),_t=new Re(0,0,P,O),ft=!1,K=new Or,st=!1,mt=!1,gt=new le,Et=new le,wt=new H,Q=new Re,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function Ct(){return A===null?k:1}let B=n;function Xt(U,$){return e.getContext(U,$)}try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ih}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),B===null){let $="webgl2";if(B=Xt($,U),B===null)throw Xt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let lt,xt,ut,St,Tt,N,I,q,ht,dt,yt,kt,At,It,Kt,bt,Dt,F,G,X,et,Y,nt,z;function rt(){lt=new Lg(B),lt.init(),Y=new hx(B,lt),xt=new Tg(B,lt,t,Y),ut=new ax(B,lt),xt.reverseDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),St=new Ng(B),Tt=new Z1,N=new lx(B,lt,ut,Tt,xt,Y,St),I=new Rg(x),q=new Pg(x),ht=new V0(B),nt=new Sg(B,ht),dt=new Dg(B,ht,St,nt),yt=new kg(B,dt,ht,St),G=new Fg(B,xt,N),bt=new Ag(Tt),kt=new Y1(x,I,q,lt,xt,nt,bt),At=new mx(x,Tt),It=new J1,Kt=new nx(lt),F=new wg(x,I,q,ut,yt,d,c),Dt=new rx(x,yt,xt),z=new gx(B,St,xt,ut),X=new Eg(B,lt,St),et=new Ug(B,lt,St),St.programs=kt.programs,x.capabilities=xt,x.extensions=lt,x.properties=Tt,x.renderLists=It,x.shadowMap=Dt,x.state=ut,x.info=St}rt();let W=new Ll(x,B);this.xr=W,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let U=lt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=lt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(U){U!==void 0&&(k=U,this.setSize(P,O,!1))},this.getSize=function(U){return U.set(P,O)},this.setSize=function(U,$,ot=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=U,O=$,e.width=Math.floor(U*k),e.height=Math.floor($*k),ot===!0&&(e.style.width=U+"px",e.style.height=$+"px"),this.setViewport(0,0,U,$)},this.getDrawingBufferSize=function(U){return U.set(P*k,O*k).floor()},this.setDrawingBufferSize=function(U,$,ot){P=U,O=$,k=ot,e.width=Math.floor(U*ot),e.height=Math.floor($*ot),this.setViewport(0,0,U,$)},this.getCurrentViewport=function(U){return U.copy(R)},this.getViewport=function(U){return U.copy(it)},this.setViewport=function(U,$,ot,at){U.isVector4?it.set(U.x,U.y,U.z,U.w):it.set(U,$,ot,at),ut.viewport(R.copy(it).multiplyScalar(k).round())},this.getScissor=function(U){return U.copy(_t)},this.setScissor=function(U,$,ot,at){U.isVector4?_t.set(U.x,U.y,U.z,U.w):_t.set(U,$,ot,at),ut.scissor(D.copy(_t).multiplyScalar(k).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(U){ut.setScissorTest(ft=U)},this.setOpaqueSort=function(U){V=U},this.setTransparentSort=function(U){j=U},this.getClearColor=function(U){return U.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor.apply(F,arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha.apply(F,arguments)},this.clear=function(U=!0,$=!0,ot=!0){let at=0;if(U){let J=!1;if(A!==null){let Rt=A.texture.format;J=Rt===fh||Rt===uh||Rt===hh}if(J){let Rt=A.texture.type,Ut=Rt===vi||Rt===us||Rt===zr||Rt===Zs||Rt===ah||Rt===ch,Bt=F.getClearColor(),Ht=F.getClearAlpha(),Zt=Bt.r,Qt=Bt.g,Vt=Bt.b;Ut?(p[0]=Zt,p[1]=Qt,p[2]=Vt,p[3]=Ht,B.clearBufferuiv(B.COLOR,0,p)):(y[0]=Zt,y[1]=Qt,y[2]=Vt,y[3]=Ht,B.clearBufferiv(B.COLOR,0,y))}else at|=B.COLOR_BUFFER_BIT}$&&(at|=B.DEPTH_BUFFER_BIT),ot&&(at|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),It.dispose(),Kt.dispose(),Tt.dispose(),I.dispose(),q.dispose(),yt.dispose(),nt.dispose(),z.dispose(),kt.dispose(),W.dispose(),W.removeEventListener("sessionstart",Je),W.removeEventListener("sessionend",hn),Te.stop()};function Z(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let U=St.autoReset,$=Dt.enabled,ot=Dt.autoUpdate,at=Dt.needsUpdate,J=Dt.type;rt(),St.autoReset=U,Dt.enabled=$,Dt.autoUpdate=ot,Dt.needsUpdate=at,Dt.type=J}function ct(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Mt(U){let $=U.target;$.removeEventListener("dispose",Mt),Ft($)}function Ft(U){Ot(U),Tt.remove(U)}function Ot(U){let $=Tt.get(U).programs;$!==void 0&&($.forEach(function(ot){kt.releaseProgram(ot)}),U.isShaderMaterial&&kt.releaseShaderCache(U))}this.renderBufferDirect=function(U,$,ot,at,J,Rt){$===null&&($=tt);let Ut=J.isMesh&&J.matrixWorld.determinant()<0,Bt=Cd(U,$,ot,at,J);ut.setMaterial(at,Ut);let Ht=ot.index,Zt=1;if(at.wireframe===!0){if(Ht=dt.getWireframeAttribute(ot),Ht===void 0)return;Zt=2}let Qt=ot.drawRange,Vt=ot.attributes.position,fe=Qt.start*Zt,_e=(Qt.start+Qt.count)*Zt;Rt!==null&&(fe=Math.max(fe,Rt.start*Zt),_e=Math.min(_e,(Rt.start+Rt.count)*Zt)),Ht!==null?(fe=Math.max(fe,0),_e=Math.min(_e,Ht.count)):Vt!=null&&(fe=Math.max(fe,0),_e=Math.min(_e,Vt.count));let ve=_e-fe;if(ve<0||ve===1/0)return;nt.setup(J,at,Bt,ot,Ht);let gn,de=X;if(Ht!==null&&(gn=ht.get(Ht),de=et,de.setIndex(gn)),J.isMesh)at.wireframe===!0?(ut.setLineWidth(at.wireframeLinewidth*Ct()),de.setMode(B.LINES)):de.setMode(B.TRIANGLES);else if(J.isLine){let Gt=at.linewidth;Gt===void 0&&(Gt=1),ut.setLineWidth(Gt*Ct()),J.isLineSegments?de.setMode(B.LINES):J.isLineLoop?de.setMode(B.LINE_LOOP):de.setMode(B.LINE_STRIP)}else J.isPoints?de.setMode(B.POINTS):J.isSprite&&de.setMode(B.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)de.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))de.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Gt=J._multiDrawStarts,hi=J._multiDrawCounts,pe=J._multiDrawCount,Bn=Ht?ht.get(Ht).bytesPerElement:1,Ss=Tt.get(at).currentProgram.getUniforms();for(let Sn=0;Sn<pe;Sn++)Ss.setValue(B,"_gl_DrawID",Sn),de.render(Gt[Sn]/Bn,hi[Sn])}else if(J.isInstancedMesh)de.renderInstances(fe,ve,J.count);else if(ot.isInstancedBufferGeometry){let Gt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,hi=Math.min(ot.instanceCount,Gt);de.renderInstances(fe,ve,hi)}else de.render(fe,ve)};function Lt(U,$,ot){U.transparent===!0&&U.side===ce&&U.forceSinglePass===!1?(U.side=en,U.needsUpdate=!0,li(U,$,ot),U.side=zi,U.needsUpdate=!0,li(U,$,ot),U.side=ce):li(U,$,ot)}this.compile=function(U,$,ot=null){ot===null&&(ot=U),m=Kt.get(ot),m.init($),E.push(m),ot.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),U!==ot&&U.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),m.setupLights();let at=new Set;return U.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Rt=J.material;if(Rt)if(Array.isArray(Rt))for(let Ut=0;Ut<Rt.length;Ut++){let Bt=Rt[Ut];Lt(Bt,ot,J),at.add(Bt)}else Lt(Rt,ot,J),at.add(Rt)}),E.pop(),m=null,at},this.compileAsync=function(U,$,ot=null){let at=this.compile(U,$,ot);return new Promise(J=>{function Rt(){if(at.forEach(function(Ut){Tt.get(Ut).currentProgram.isReady()&&at.delete(Ut)}),at.size===0){J(U);return}setTimeout(Rt,10)}lt.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Jt=null;function re(U){Jt&&Jt(U)}function Je(){Te.stop()}function hn(){Te.start()}let Te=new Rf;Te.setAnimationLoop(re),typeof self<"u"&&Te.setContext(self),this.setAnimationLoop=function(U){Jt=U,W.setAnimationLoop(U),U===null?Te.stop():Te.start()},W.addEventListener("sessionstart",Je),W.addEventListener("sessionend",hn),this.render=function(U,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera($),$=W.getCamera()),U.isScene===!0&&U.onBeforeRender(x,U,$,A),m=Kt.get(U,E.length),m.init($),E.push(m),Et.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),K.setFromProjectionMatrix(Et),mt=this.localClippingEnabled,st=bt.init(this.clippingPlanes,mt),g=It.get(U,_.length),g.init(),_.push(g),W.enabled===!0&&W.isPresenting===!0){let Rt=x.xr.getDepthSensingMesh();Rt!==null&&Pe(Rt,$,-1/0,x.sortObjects)}Pe(U,$,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(V,j),vt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,vt&&F.addToRenderList(g,U),this.info.render.frame++,st===!0&&bt.beginShadows();let ot=m.state.shadowsArray;Dt.render(ot,U,$),st===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let at=g.opaque,J=g.transmissive;if(m.setupLights(),$.isArrayCamera){let Rt=$.cameras;if(J.length>0)for(let Ut=0,Bt=Rt.length;Ut<Bt;Ut++){let Ht=Rt[Ut];wn(at,J,U,Ht)}vt&&F.render(U);for(let Ut=0,Bt=Rt.length;Ut<Bt;Ut++){let Ht=Rt[Ut];bn(g,U,Ht,Ht.viewport)}}else J.length>0&&wn(at,J,U,$),vt&&F.render(U),bn(g,U,$);A!==null&&(N.updateMultisampleRenderTarget(A),N.updateRenderTargetMipmap(A)),U.isScene===!0&&U.onAfterRender(x,U,$),nt.resetDefaultState(),w=-1,S=null,E.pop(),E.length>0?(m=E[E.length-1],st===!0&&bt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Pe(U,$,ot,at){if(U.visible===!1)return;if(U.layers.test($.layers)){if(U.isGroup)ot=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update($);else if(U.isLight)m.pushLight(U),U.castShadow&&m.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||K.intersectsSprite(U)){at&&Q.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Et);let Ut=yt.update(U),Bt=U.material;Bt.visible&&g.push(U,Ut,Bt,ot,Q.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||K.intersectsObject(U))){let Ut=yt.update(U),Bt=U.material;if(at&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Q.copy(U.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Q.copy(Ut.boundingSphere.center)),Q.applyMatrix4(U.matrixWorld).applyMatrix4(Et)),Array.isArray(Bt)){let Ht=Ut.groups;for(let Zt=0,Qt=Ht.length;Zt<Qt;Zt++){let Vt=Ht[Zt],fe=Bt[Vt.materialIndex];fe&&fe.visible&&g.push(U,Ut,fe,ot,Q.z,Vt)}}else Bt.visible&&g.push(U,Ut,Bt,ot,Q.z,null)}}let Rt=U.children;for(let Ut=0,Bt=Rt.length;Ut<Bt;Ut++)Pe(Rt[Ut],$,ot,at)}function bn(U,$,ot,at){let J=U.opaque,Rt=U.transmissive,Ut=U.transparent;m.setupLightsView(ot),st===!0&&bt.setGlobalState(x.clippingPlanes,ot),at&&ut.viewport(R.copy(at)),J.length>0&&We(J,$,ot),Rt.length>0&&We(Rt,$,ot),Ut.length>0&&We(Ut,$,ot),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function wn(U,$,ot,at){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[at.id]===void 0&&(m.state.transmissionRenderTarget[at.id]=new Xn(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Xr:vi,minFilter:hs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let Rt=m.state.transmissionRenderTarget[at.id],Ut=at.viewport||R;Rt.setSize(Ut.z,Ut.w);let Bt=x.getRenderTarget();x.setRenderTarget(Rt),x.getClearColor(C),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear(),vt&&F.render(ot);let Ht=x.toneMapping;x.toneMapping=ki;let Zt=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),m.setupLightsView(at),st===!0&&bt.setGlobalState(x.clippingPlanes,at),We(U,ot,at),N.updateMultisampleRenderTarget(Rt),N.updateRenderTargetMipmap(Rt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Vt=0,fe=$.length;Vt<fe;Vt++){let _e=$[Vt],ve=_e.object,gn=_e.geometry,de=_e.material,Gt=_e.group;if(de.side===ce&&ve.layers.test(at.layers)){let hi=de.side;de.side=en,de.needsUpdate=!0,Mr(ve,ot,at,gn,de,Gt),de.side=hi,de.needsUpdate=!0,Qt=!0}}Qt===!0&&(N.updateMultisampleRenderTarget(Rt),N.updateRenderTargetMipmap(Rt))}x.setRenderTarget(Bt),x.setClearColor(C,L),Zt!==void 0&&(at.viewport=Zt),x.toneMapping=Ht}function We(U,$,ot){let at=$.isScene===!0?$.overrideMaterial:null;for(let J=0,Rt=U.length;J<Rt;J++){let Ut=U[J],Bt=Ut.object,Ht=Ut.geometry,Zt=at===null?Ut.material:at,Qt=Ut.group;Bt.layers.test(ot.layers)&&Mr(Bt,$,ot,Ht,Zt,Qt)}}function Mr(U,$,ot,at,J,Rt){U.onBeforeRender(x,$,ot,at,J,Rt),U.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),J.onBeforeRender(x,$,ot,at,U,Rt),J.transparent===!0&&J.side===ce&&J.forceSinglePass===!1?(J.side=en,J.needsUpdate=!0,x.renderBufferDirect(ot,$,at,J,U,Rt),J.side=zi,J.needsUpdate=!0,x.renderBufferDirect(ot,$,at,J,U,Rt),J.side=ce):x.renderBufferDirect(ot,$,at,J,U,Rt),U.onAfterRender(x,$,ot,at,J,Rt)}function li(U,$,ot){$.isScene!==!0&&($=tt);let at=Tt.get(U),J=m.state.lights,Rt=m.state.shadowsArray,Ut=J.state.version,Bt=kt.getParameters(U,J.state,Rt,$,ot),Ht=kt.getProgramCacheKey(Bt),Zt=at.programs;at.environment=U.isMeshStandardMaterial?$.environment:null,at.fog=$.fog,at.envMap=(U.isMeshStandardMaterial?q:I).get(U.envMap||at.environment),at.envMapRotation=at.environment!==null&&U.envMap===null?$.environmentRotation:U.envMapRotation,Zt===void 0&&(U.addEventListener("dispose",Mt),Zt=new Map,at.programs=Zt);let Qt=Zt.get(Ht);if(Qt!==void 0){if(at.currentProgram===Qt&&at.lightsStateVersion===Ut)return nu(U,Bt),Qt}else Bt.uniforms=kt.getUniforms(U),U.onBeforeCompile(Bt,x),Qt=kt.acquireProgram(Bt,Ht),Zt.set(Ht,Qt),at.uniforms=Bt.uniforms;let Vt=at.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Vt.clippingPlanes=bt.uniform),nu(U,Bt),at.needsLights=Pd(U),at.lightsStateVersion=Ut,at.needsLights&&(Vt.ambientLightColor.value=J.state.ambient,Vt.lightProbe.value=J.state.probe,Vt.directionalLights.value=J.state.directional,Vt.directionalLightShadows.value=J.state.directionalShadow,Vt.spotLights.value=J.state.spot,Vt.spotLightShadows.value=J.state.spotShadow,Vt.rectAreaLights.value=J.state.rectArea,Vt.ltc_1.value=J.state.rectAreaLTC1,Vt.ltc_2.value=J.state.rectAreaLTC2,Vt.pointLights.value=J.state.point,Vt.pointLightShadows.value=J.state.pointShadow,Vt.hemisphereLights.value=J.state.hemi,Vt.directionalShadowMap.value=J.state.directionalShadowMap,Vt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Vt.spotShadowMap.value=J.state.spotShadowMap,Vt.spotLightMatrix.value=J.state.spotLightMatrix,Vt.spotLightMap.value=J.state.spotLightMap,Vt.pointShadowMap.value=J.state.pointShadowMap,Vt.pointShadowMatrix.value=J.state.pointShadowMatrix),at.currentProgram=Qt,at.uniformsList=null,Qt}function br(U){if(U.uniformsList===null){let $=U.currentProgram.getUniforms();U.uniformsList=Ws.seqWithValue($.seq,U.uniforms)}return U.uniformsList}function nu(U,$){let ot=Tt.get(U);ot.outputColorSpace=$.outputColorSpace,ot.batching=$.batching,ot.batchingColor=$.batchingColor,ot.instancing=$.instancing,ot.instancingColor=$.instancingColor,ot.instancingMorph=$.instancingMorph,ot.skinning=$.skinning,ot.morphTargets=$.morphTargets,ot.morphNormals=$.morphNormals,ot.morphColors=$.morphColors,ot.morphTargetsCount=$.morphTargetsCount,ot.numClippingPlanes=$.numClippingPlanes,ot.numIntersection=$.numClipIntersection,ot.vertexAlphas=$.vertexAlphas,ot.vertexTangents=$.vertexTangents,ot.toneMapping=$.toneMapping}function Cd(U,$,ot,at,J){$.isScene!==!0&&($=tt),N.resetTextureUnits();let Rt=$.fog,Ut=at.isMeshStandardMaterial?$.environment:null,Bt=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:nr,Ht=(at.isMeshStandardMaterial?q:I).get(at.envMap||Ut),Zt=at.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Qt=!!ot.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Vt=!!ot.morphAttributes.position,fe=!!ot.morphAttributes.normal,_e=!!ot.morphAttributes.color,ve=ki;at.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ve=x.toneMapping);let gn=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,de=gn!==void 0?gn.length:0,Gt=Tt.get(at),hi=m.state.lights;if(st===!0&&(mt===!0||U!==S)){let Ln=U===S&&at.id===w;bt.setState(at,U,Ln)}let pe=!1;at.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==hi.state.version||Gt.outputColorSpace!==Bt||J.isBatchedMesh&&Gt.batching===!1||!J.isBatchedMesh&&Gt.batching===!0||J.isBatchedMesh&&Gt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Gt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Gt.instancing===!1||!J.isInstancedMesh&&Gt.instancing===!0||J.isSkinnedMesh&&Gt.skinning===!1||!J.isSkinnedMesh&&Gt.skinning===!0||J.isInstancedMesh&&Gt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Gt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Gt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Gt.instancingMorph===!1&&J.morphTexture!==null||Gt.envMap!==Ht||at.fog===!0&&Gt.fog!==Rt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==bt.numPlanes||Gt.numIntersection!==bt.numIntersection)||Gt.vertexAlphas!==Zt||Gt.vertexTangents!==Qt||Gt.morphTargets!==Vt||Gt.morphNormals!==fe||Gt.morphColors!==_e||Gt.toneMapping!==ve||Gt.morphTargetsCount!==de)&&(pe=!0):(pe=!0,Gt.__version=at.version);let Bn=Gt.currentProgram;pe===!0&&(Bn=li(at,$,J));let Ss=!1,Sn=!1,wr=!1,Me=Bn.getUniforms(),Qn=Gt.uniforms;if(ut.useProgram(Bn.program)&&(Ss=!0,Sn=!0,wr=!0),at.id!==w&&(w=at.id,Sn=!0),Ss||S!==U){ut.buffers.depth.getReversed()?(gt.copy(U.projectionMatrix),b0(gt),w0(gt),Me.setValue(B,"projectionMatrix",gt)):Me.setValue(B,"projectionMatrix",U.projectionMatrix),Me.setValue(B,"viewMatrix",U.matrixWorldInverse);let Ai=Me.map.cameraPosition;Ai!==void 0&&Ai.setValue(B,wt.setFromMatrixPosition(U.matrixWorld)),xt.logarithmicDepthBuffer&&Me.setValue(B,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Me.setValue(B,"isOrthographic",U.isOrthographicCamera===!0),S!==U&&(S=U,Sn=!0,wr=!0)}if(J.isSkinnedMesh){Me.setOptional(B,J,"bindMatrix"),Me.setOptional(B,J,"bindMatrixInverse");let Ln=J.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),Me.setValue(B,"boneTexture",Ln.boneTexture,N))}J.isBatchedMesh&&(Me.setOptional(B,J,"batchingTexture"),Me.setValue(B,"batchingTexture",J._matricesTexture,N),Me.setOptional(B,J,"batchingIdTexture"),Me.setValue(B,"batchingIdTexture",J._indirectTexture,N),Me.setOptional(B,J,"batchingColorTexture"),J._colorsTexture!==null&&Me.setValue(B,"batchingColorTexture",J._colorsTexture,N));let Sr=ot.morphAttributes;if((Sr.position!==void 0||Sr.normal!==void 0||Sr.color!==void 0)&&G.update(J,ot,Bn),(Sn||Gt.receiveShadow!==J.receiveShadow)&&(Gt.receiveShadow=J.receiveShadow,Me.setValue(B,"receiveShadow",J.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(Qn.envMap.value=Ht,Qn.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&$.environment!==null&&(Qn.envMapIntensity.value=$.environmentIntensity),Sn&&(Me.setValue(B,"toneMappingExposure",x.toneMappingExposure),Gt.needsLights&&Id(Qn,wr),Rt&&at.fog===!0&&At.refreshFogUniforms(Qn,Rt),At.refreshMaterialUniforms(Qn,at,k,O,m.state.transmissionRenderTarget[U.id]),Ws.upload(B,br(Gt),Qn,N)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Ws.upload(B,br(Gt),Qn,N),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Me.setValue(B,"center",J.center),Me.setValue(B,"modelViewMatrix",J.modelViewMatrix),Me.setValue(B,"normalMatrix",J.normalMatrix),Me.setValue(B,"modelMatrix",J.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){let Ln=at.uniformsGroups;for(let Ai=0,Ri=Ln.length;Ai<Ri;Ai++){let iu=Ln[Ai];z.update(iu,Bn),z.bind(iu,Bn)}}return Bn}function Id(U,$){U.ambientLightColor.needsUpdate=$,U.lightProbe.needsUpdate=$,U.directionalLights.needsUpdate=$,U.directionalLightShadows.needsUpdate=$,U.pointLights.needsUpdate=$,U.pointLightShadows.needsUpdate=$,U.spotLights.needsUpdate=$,U.spotLightShadows.needsUpdate=$,U.rectAreaLights.needsUpdate=$,U.hemisphereLights.needsUpdate=$}function Pd(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(U,$,ot){Tt.get(U.texture).__webglTexture=$,Tt.get(U.depthTexture).__webglTexture=ot;let at=Tt.get(U);at.__hasExternalTextures=!0,at.__autoAllocateDepthBuffer=ot===void 0,at.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),at.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(U,$){let ot=Tt.get(U);ot.__webglFramebuffer=$,ot.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(U,$=0,ot=0){A=U,v=$,b=ot;let at=!0,J=null,Rt=!1,Ut=!1;if(U){let Ht=Tt.get(U);if(Ht.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(B.FRAMEBUFFER,null),at=!1;else if(Ht.__webglFramebuffer===void 0)N.setupRenderTarget(U);else if(Ht.__hasExternalTextures)N.rebindTextures(U,Tt.get(U.texture).__webglTexture,Tt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Vt=U.depthTexture;if(Ht.__boundDepthTexture!==Vt){if(Vt!==null&&Tt.has(Vt)&&(U.width!==Vt.image.width||U.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(U)}}let Zt=U.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Ut=!0);let Qt=Tt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Qt[$])?J=Qt[$][ot]:J=Qt[$],Rt=!0):U.samples>0&&N.useMultisampledRTT(U)===!1?J=Tt.get(U).__webglMultisampledFramebuffer:Array.isArray(Qt)?J=Qt[ot]:J=Qt,R.copy(U.viewport),D.copy(U.scissor),T=U.scissorTest}else R.copy(it).multiplyScalar(k).floor(),D.copy(_t).multiplyScalar(k).floor(),T=ft;if(ut.bindFramebuffer(B.FRAMEBUFFER,J)&&at&&ut.drawBuffers(U,J),ut.viewport(R),ut.scissor(D),ut.setScissorTest(T),Rt){let Ht=Tt.get(U.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ht.__webglTexture,ot)}else if(Ut){let Ht=Tt.get(U.texture),Zt=$||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ht.__webglTexture,ot||0,Zt)}w=-1},this.readRenderTargetPixels=function(U,$,ot,at,J,Rt,Ut){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Tt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ut!==void 0&&(Bt=Bt[Ut]),Bt){ut.bindFramebuffer(B.FRAMEBUFFER,Bt);try{let Ht=U.texture,Zt=Ht.format,Qt=Ht.type;if(!xt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=U.width-at&&ot>=0&&ot<=U.height-J&&B.readPixels($,ot,at,J,Y.convert(Zt),Y.convert(Qt),Rt)}finally{let Ht=A!==null?Tt.get(A).__webglFramebuffer:null;ut.bindFramebuffer(B.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(U,$,ot,at,J,Rt,Ut){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Tt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ut!==void 0&&(Bt=Bt[Ut]),Bt){let Ht=U.texture,Zt=Ht.format,Qt=Ht.type;if(!xt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=U.width-at&&ot>=0&&ot<=U.height-J){ut.bindFramebuffer(B.FRAMEBUFFER,Bt);let Vt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Vt),B.bufferData(B.PIXEL_PACK_BUFFER,Rt.byteLength,B.STREAM_READ),B.readPixels($,ot,at,J,Y.convert(Zt),Y.convert(Qt),0);let fe=A!==null?Tt.get(A).__webglFramebuffer:null;ut.bindFramebuffer(B.FRAMEBUFFER,fe);let _e=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await M0(B,_e,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Vt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Rt),B.deleteBuffer(Vt),B.deleteSync(_e),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,$=null,ot=0){U.isTexture!==!0&&(Dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,U=arguments[1]);let at=Math.pow(2,-ot),J=Math.floor(U.image.width*at),Rt=Math.floor(U.image.height*at),Ut=$!==null?$.x:0,Bt=$!==null?$.y:0;N.setTexture2D(U,0),B.copyTexSubImage2D(B.TEXTURE_2D,ot,0,0,Ut,Bt,J,Rt),ut.unbindTexture()},this.copyTextureToTexture=function(U,$,ot=null,at=null,J=0){U.isTexture!==!0&&(Dr("WebGLRenderer: copyTextureToTexture function signature has changed."),at=arguments[0]||null,U=arguments[1],$=arguments[2],J=arguments[3]||0,ot=null);let Rt,Ut,Bt,Ht,Zt,Qt,Vt,fe,_e,ve=U.isCompressedTexture?U.mipmaps[J]:U.image;ot!==null?(Rt=ot.max.x-ot.min.x,Ut=ot.max.y-ot.min.y,Bt=ot.isBox3?ot.max.z-ot.min.z:1,Ht=ot.min.x,Zt=ot.min.y,Qt=ot.isBox3?ot.min.z:0):(Rt=ve.width,Ut=ve.height,Bt=ve.depth||1,Ht=0,Zt=0,Qt=0),at!==null?(Vt=at.x,fe=at.y,_e=at.z):(Vt=0,fe=0,_e=0);let gn=Y.convert($.format),de=Y.convert($.type),Gt;$.isData3DTexture?(N.setTexture3D($,0),Gt=B.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(N.setTexture2DArray($,0),Gt=B.TEXTURE_2D_ARRAY):(N.setTexture2D($,0),Gt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,$.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,$.unpackAlignment);let hi=B.getParameter(B.UNPACK_ROW_LENGTH),pe=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Bn=B.getParameter(B.UNPACK_SKIP_PIXELS),Ss=B.getParameter(B.UNPACK_SKIP_ROWS),Sn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ve.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ve.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ht),B.pixelStorei(B.UNPACK_SKIP_ROWS,Zt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Qt);let wr=U.isDataArrayTexture||U.isData3DTexture,Me=$.isDataArrayTexture||$.isData3DTexture;if(U.isRenderTargetTexture||U.isDepthTexture){let Qn=Tt.get(U),Sr=Tt.get($),Ln=Tt.get(Qn.__renderTarget),Ai=Tt.get(Sr.__renderTarget);ut.bindFramebuffer(B.READ_FRAMEBUFFER,Ln.__webglFramebuffer),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ai.__webglFramebuffer);for(let Ri=0;Ri<Bt;Ri++)wr&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tt.get(U).__webglTexture,J,Qt+Ri),U.isDepthTexture?(Me&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tt.get($).__webglTexture,J,_e+Ri),B.blitFramebuffer(Ht,Zt,Rt,Ut,Vt,fe,Rt,Ut,B.DEPTH_BUFFER_BIT,B.NEAREST)):Me?B.copyTexSubImage3D(Gt,J,Vt,fe,_e+Ri,Ht,Zt,Rt,Ut):B.copyTexSubImage2D(Gt,J,Vt,fe,_e+Ri,Ht,Zt,Rt,Ut);ut.bindFramebuffer(B.READ_FRAMEBUFFER,null),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Me?U.isDataTexture||U.isData3DTexture?B.texSubImage3D(Gt,J,Vt,fe,_e,Rt,Ut,Bt,gn,de,ve.data):$.isCompressedArrayTexture?B.compressedTexSubImage3D(Gt,J,Vt,fe,_e,Rt,Ut,Bt,gn,ve.data):B.texSubImage3D(Gt,J,Vt,fe,_e,Rt,Ut,Bt,gn,de,ve):U.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,J,Vt,fe,Rt,Ut,gn,de,ve.data):U.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,J,Vt,fe,ve.width,ve.height,gn,ve.data):B.texSubImage2D(B.TEXTURE_2D,J,Vt,fe,Rt,Ut,gn,de,ve);B.pixelStorei(B.UNPACK_ROW_LENGTH,hi),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pe),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Bn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ss),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Sn),J===0&&$.generateMipmaps&&B.generateMipmap(Gt),ut.unbindTexture()},this.copyTextureToTexture3D=function(U,$,ot=null,at=null,J=0){return U.isTexture!==!0&&(Dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,at=arguments[1]||null,U=arguments[2],$=arguments[3],J=arguments[4]||0),Dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,$,ot,at,J)},this.initRenderTarget=function(U){Tt.get(U).__webglFramebuffer===void 0&&N.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?N.setTextureCube(U,0):U.isData3DTexture?N.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?N.setTexture2DArray(U,0):N.setTexture2D(U,0),ut.unbindTexture()},this.resetState=function(){v=0,b=0,A=null,ut.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var $o=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qs=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Dl=class extends yn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=An,h=An,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jo=class extends oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Os=new le,sf=new le,So=[],rf=new Mi,xx=new le,Pr=new se,Lr=new Hi,js=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Os),rf.copy(t.boundingBox).applyMatrix4(Os),this.boundingBox.union(rf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Os),Lr.copy(t.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(Lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(n),t.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),sf.multiplyMatrices(n,Os),Pr.matrixWorld=sf,Pr.raycast(t,So);for(let o=0,a=So.length;o<a;o++){let c=So[o];c.instanceId=r,c.object=this,e.push(c)}So.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Jo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dl(new Float32Array(s*this.count),s,this.count,lh,ei));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ul=class extends bi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},of=new le,Nl=new Bo,Eo=new Hi,To=new H,Ko=class extends sn{constructor(t=new ne,e=new Ul){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,t.ray.intersectsSphere(Eo)===!1)return;of.copy(s).invert(),Nl.copy(t.ray).applyMatrix4(of);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,y=d;p<y;p++){let g=l.getX(p);To.fromBufferAttribute(u,g),af(To,g,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,y=d;p<y;p++)To.fromBufferAttribute(u,p),af(To,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function af(i,t,e,n,s,r,o){let a=Nl.distanceSqToPoint(i);if(a<e){let c=new H;Nl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Un=class extends yn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Nt:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new H,s=[],r=[],o=[],a=new H,c=new le;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(qe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Br=class extends vn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Nt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fl=class extends Br{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ph(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ao=new H,Ac=new ph,Rc=new ph,Cc=new ph,kl=class extends vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ao.subVectors(s[0],s[1]).add(s[0]),l=Ao);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ao.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ao),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),Ac.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,y,g),Rc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,y,g),Cc.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Rc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Cc.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Ac.calc(c),Rc.calc(c),Cc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function yx(i,t){let e=1-i;return e*e*t}function _x(i,t){return 2*(1-i)*i*t}function vx(i,t){return i*i*t}function Fr(i,t,e,n){return yx(i,t)+_x(i,e)+vx(i,n)}function Mx(i,t){let e=1-i;return e*e*e*t}function bx(i,t){let e=1-i;return 3*e*e*i*t}function wx(i,t){return 3*(1-i)*i*i*t}function Sx(i,t){return i*i*i*t}function kr(i,t,e,n,s){return Mx(i,t)+bx(i,e)+wx(i,n)+Sx(i,s)}var Qo=class extends vn{constructor(t=new Nt,e=new Nt,n=new Nt,s=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(t,s.x,r.x,o.x,a.x),kr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zl=class extends vn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(t,s.x,r.x,o.x,a.x),kr(t,s.y,r.y,o.y,a.y),kr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jo=class extends vn{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends vn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends vn{constructor(t=new Nt,e=new Nt,n=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Fr(t,s.x,r.x,o.x),Fr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends vn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Fr(t,s.x,r.x,o.x),Fr(t,s.y,r.y,o.y),Fr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(cf(a,c.x,l.x,h.x,u.x),cf(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Nt().fromArray(s))}return this}},Bl=Object.freeze({__proto__:null,ArcCurve:Fl,CatmullRomCurve3:kl,CubicBezierCurve:Qo,CubicBezierCurve3:zl,EllipseCurve:Br,LineCurve:jo,LineCurve3:Ol,QuadraticBezierCurve:ta,QuadraticBezierCurve3:ea,SplineCurve:na}),Hl=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Bl[s.type]().fromJSON(s))}return this}},Vl=class extends Hl{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new jo(this.currentPoint.clone(),new Nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ta(this.currentPoint.clone(),new Nt(t,e),new Nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Qo(this.currentPoint.clone(),new Nt(t,e),new Nt(n,s),new Nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new na(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Br(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gl=class i extends ne{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=qe(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new H,f=new Nt,d=new H,p=new H,y=new H,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-g,d.z=m*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(y.x,y.y,y.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(p)}for(let _=0;_<=e;_++){let E=n+_*h*s,x=Math.sin(E),M=Math.cos(E);for(let v=0;v<=t.length-1;v++){u.x=t[v].x*x,u.y=t[v].y,u.z=t[v].x*M,o.push(u.x,u.y,u.z),f.x=_/e,f.y=v/(t.length-1),a.push(f.x,f.y);let b=c[3*v+0]*x,A=c[3*v+1],w=c[3*v+0]*M;l.push(b,A,w)}}for(let _=0;_<e;_++)for(let E=0;E<t.length-1;E++){let x=E+_*t.length,M=x,v=x+t.length,b=x+t.length+1,A=x+1;r.push(M,v,A),r.push(b,A,v)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Hr=class i extends Gl{constructor(t=1,e=1,n=4,s=8){let r=new Vl;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},tr=class i extends ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new H,h=new Nt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},He=class i extends ne{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,y=[],g=n/2,m=0;_(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function _(){let x=new H,M=new H,v=0,b=(e-t)/n;for(let A=0;A<=r;A++){let w=[],S=A/r,R=S*(e-t)+t;for(let D=0;D<=s;D++){let T=D/s,C=T*c+a,L=Math.sin(C),P=Math.cos(C);M.x=R*L,M.y=-S*n+g,M.z=R*P,u.push(M.x,M.y,M.z),x.set(L,b,P).normalize(),f.push(x.x,x.y,x.z),d.push(T,1-S),w.push(p++)}y.push(w)}for(let A=0;A<s;A++)for(let w=0;w<r;w++){let S=y[w][A],R=y[w+1][A],D=y[w+1][A+1],T=y[w][A+1];(t>0||w!==0)&&(h.push(S,R,T),v+=3),(e>0||w!==r-1)&&(h.push(R,D,T),v+=3)}l.addGroup(m,v,0),m+=v}function E(x){let M=p,v=new Nt,b=new H,A=0,w=x===!0?t:e,S=x===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),p++;let R=p;for(let D=0;D<=s;D++){let C=D/s*c+a,L=Math.cos(C),P=Math.sin(C);b.x=w*P,b.y=g*S,b.z=w*L,u.push(b.x,b.y,b.z),f.push(0,S,0),v.x=L*.5+.5,v.y=P*.5*S+.5,d.push(v.x,v.y),p++}for(let D=0;D<s;D++){let T=M+D,C=R+D;x===!0?h.push(C,C+1,T):h.push(C+1,C,T),A+=3}l.addGroup(m,A,x===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vi=class i extends He{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wl=class i extends ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let E=new H,x=new H,M=new H;for(let v=0;v<e.length;v+=3)d(e[v+0],E),d(e[v+1],x),d(e[v+2],M),c(E,x,M,_)}function c(_,E,x,M){let v=M+1,b=[];for(let A=0;A<=v;A++){b[A]=[];let w=_.clone().lerp(x,A/v),S=E.clone().lerp(x,A/v),R=v-A;for(let D=0;D<=R;D++)D===0&&A===v?b[A][D]=w:b[A][D]=w.clone().lerp(S,D/R)}for(let A=0;A<v;A++)for(let w=0;w<2*(v-A)-1;w++){let S=Math.floor(w/2);w%2===0?(f(b[A][S+1]),f(b[A+1][S]),f(b[A][S])):(f(b[A][S+1]),f(b[A+1][S+1]),f(b[A+1][S]))}}function l(_){let E=new H;for(let x=0;x<r.length;x+=3)E.x=r[x+0],E.y=r[x+1],E.z=r[x+2],E.normalize().multiplyScalar(_),r[x+0]=E.x,r[x+1]=E.y,r[x+2]=E.z}function h(){let _=new H;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];let x=g(_)/2/Math.PI+.5,M=m(_)/Math.PI+.5;o.push(x,1-M)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let E=o[_+0],x=o[_+2],M=o[_+4],v=Math.max(E,x,M),b=Math.min(E,x,M);v>.9&&b<.1&&(E<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),M<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,E){let x=_*3;E.x=t[x+0],E.y=t[x+1],E.z=t[x+2]}function p(){let _=new H,E=new H,x=new H,M=new H,v=new Nt,b=new Nt,A=new Nt;for(let w=0,S=0;w<r.length;w+=9,S+=6){_.set(r[w+0],r[w+1],r[w+2]),E.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),v.set(o[S+0],o[S+1]),b.set(o[S+2],o[S+3]),A.set(o[S+4],o[S+5]),M.copy(_).add(E).add(x).divideScalar(3);let R=g(M);y(v,S+0,_,R),y(b,S+2,E,R),y(A,S+4,x,R)}}function y(_,E,x,M){M<0&&_.x===1&&(o[E]=_.x-1),x.x===0&&x.z===0&&(o[E]=M/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Vr=class i extends Wl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Gr=class i extends ne{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new H,p=new Nt;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let y=0;y<s;y++){let g=y*(n+1);for(let m=0;m<n;m++){let _=m+g,E=_,x=_+n+1,M=_+n+2,v=_+1;a.push(E,x,v),a.push(x,M,v)}}this.setIndex(a),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var qn=class i extends ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new H,f=new H,d=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){let _=[],E=m/n,x=0;m===0&&o===0?x=.5/e:m===n&&c===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let v=M/e;u.x=-t*Math.cos(s+v*r)*Math.sin(o+E*a),u.y=t*Math.cos(o+E*a),u.z=t*Math.sin(s+v*r)*Math.sin(o+E*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),g.push(v+x,1-E),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let E=h[m][_+1],x=h[m][_],M=h[m+1][_],v=h[m+1][_+1];(m!==0||o>0)&&d.push(E,x,v),(m!==n-1||c<Math.PI)&&d.push(x,M,v)}this.setIndex(d),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(y,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Nn=class i extends ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new H,u=new H,f=new H;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){let y=p/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(y),u.y=(t+e*Math.cos(g))*Math.sin(y),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){let y=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,_=(s+1)*d+p;o.push(y,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Wr=class i extends ne{constructor(t=new ea(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,c=new H,l=new Nt,h=new H,u=[],f=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function y(){for(let E=0;E<e;E++)g(E);g(r===!1?e:0),_(),m()}function g(E){h=t.getPointAt(E/e,h);let x=o.normals[E],M=o.binormals[E];for(let v=0;v<=s;v++){let b=v/s*Math.PI*2,A=Math.sin(b),w=-Math.cos(b);c.x=w*x.x+A*M.x,c.y=w*x.y+A*M.y,c.z=w*x.z+A*M.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let E=1;E<=e;E++)for(let x=1;x<=s;x++){let M=(s+1)*(E-1)+(x-1),v=(s+1)*E+(x-1),b=(s+1)*E+x,A=(s+1)*(E-1)+x;p.push(M,v,A),p.push(v,b,A)}}function _(){for(let E=0;E<=e;E++)for(let x=0;x<=s;x++)l.x=E/e,l.y=x/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Bl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ia=class extends bi{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new zt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Ce=class extends bi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wf,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},sa=class extends Ce{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Ro(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ex(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var er=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xl=class extends er{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:au,endingEnd:au}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case cu:r=t,a=2*e-n;break;case lu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cu:o=t,c=2*n-e;break;case lu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),y=p*p,g=y*p,m=-f*g+2*f*y-f*p,_=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*p+1,E=(-1-d)*g+(1.5+d)*y+.5*p,x=d*g-d*y;for(let M=0;M!==a;++M)r[M]=m*o[h+M]+_*o[l+M]+E*o[c+M]+x*o[u+M];return r}},ql=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Yl=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ro(e,this.TimeBufferType),this.values=Ro(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ro(t.times,Array),values:Ro(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case No:e=this.InterpolantFactoryMethodDiscrete;break;case ml:e=this.InterpolantFactoryMethodLinear;break;case Qa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return No;case this.InterpolantFactoryMethodLinear:return ml;case this.InterpolantFactoryMethodSmooth:return Qa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Ex(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let y=e[u+p];if(y!==e[f+p]||y!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=ml;var fs=class extends Yn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=No;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends Yn{};Zl.prototype.ValueTypeName="color";var $l=class extends Yn{};$l.prototype.ValueTypeName="number";var Jl=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)nn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ra=class extends Yn{InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Yn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=No;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends Yn{};Kl.prototype.ValueTypeName="vector";var Ql=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},Tx=new Ql,jl=class{constructor(t){this.manager=t!==void 0?t:Tx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var oa=class extends sn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},aa=class extends oa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ic=new le,lf=new H,hf=new H,th=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;lf.setFromMatrixPosition(t.matrixWorld),e.position.copy(lf),hf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hf),e.updateMatrixWorld(),Ic.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ic),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ic)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var eh=class extends th{constructor(){super(new qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ca=class extends oa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new eh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var mh="\\[\\]\\.:\\/",Ax=new RegExp("["+mh+"]","g"),gh="[^"+mh+"]",Rx="[^"+mh.replace("\\.","")+"]",Cx=/((?:WC+[\/:])*)/.source.replace("WC",gh),Ix=/(WCOD+)?/.source.replace("WCOD",Rx),Px=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gh),Lx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gh),Dx=new RegExp("^"+Cx+Ix+Px+Lx+"$"),Ux=["material","materials","bones","map"],nh=class{constructor(t,e,n){let s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ax,"")}static parseTrackName(t){let e=Dx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ux.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=nh;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ny=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ih}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ih);var Nx={lock:38,cg:.46,cgz:0,freq:2,zeta:.42,travel:.16,grip:1.05,gripRear:1.05,off:.75,cda:.62,df:.25,rpm:6800,gears:6,engine:"front",doors:2,roofW:.7,corner:.34,bulge:.1,tumble:.07,flare:.03,crown:.045,lights:"slim",feats:[],spokes:5,arb:.55},we=i=>({...Nx,...i}),fa=[we({id:"k92",name:"Kaido K-92",type:"\u043A\u0443\u043F\u0435",drive:"RWD",hp:425,mass:1350,size:[4.48,1.8,1.28],wb:2.58,fo:.92,gc:.13,wr:.325,ww:.255,sh:[.62,.86,.92,.88],cab:[.72,.02,-.72,-1.38],color:"#d8262c",lock:48,gripRear:1.02,feats:["wing","skirt","scoop"],lights:"wide",spokes:6}),we({id:"s15",name:"Rin S15",type:"\u043B\u0451\u0433\u043A\u043E\u0435 \u043A\u0443\u043F\u0435",drive:"RWD",hp:336,mass:1220,size:[4.42,1.72,1.27],wb:2.52,fo:.9,gc:.13,wr:.315,ww:.24,sh:[.6,.85,.93,.91],cab:[.66,-.06,-.8,-1.42],color:"#1f9fb5",lock:50,gripRear:1,corner:.42,lights:"slim",feats:["lip","skirt"],spokes:10}),we({id:"aerovr",name:"Aero VR",type:"\u0441\u0443\u043F\u0435\u0440\u043A\u0430\u0440",drive:"AWD",hp:615,mass:1540,size:[4.52,1.96,1.17],wb:2.66,fo:1.02,gc:.11,wr:.345,ww:.3,sh:[.52,.76,.93,.9],cab:[1.1,.2,-.42,-1.5],color:"#f4f4ef",cg:.41,cgz:-.14,freq:2.4,travel:.11,grip:1.18,gripRear:1.24,off:.6,df:1.1,engine:"mid",rpm:7800,gears:7,roofW:.6,bulge:.2,corner:.5,tumble:.1,flare:.05,lights:"slim",feats:["wing","splitter","intake"],spokes:10}),we({id:"zenith",name:"Zenith V8",type:"\u043C\u0430\u0441\u043B\u043A\u0430\u0440",drive:"RWD",hp:556,mass:1720,size:[4.86,1.93,1.37],wb:2.78,fo:.94,gc:.15,wr:.355,ww:.28,sh:[.8,.98,1.02,.98],cab:[.42,-.24,-.98,-1.66],color:"#e8761a",cg:.5,cgz:.08,freq:1.75,grip:1.02,gripRear:1,rpm:6200,corner:.2,bulge:.05,tumble:.05,lights:"round",feats:["scoop","stripes","lip"],spokes:5,lock:42}),we({id:"shin",name:"Shin R4",type:"\u0440\u0430\u043B\u043B\u0438\u0439\u043D\u044B\u0439 \u0441\u0435\u0434\u0430\u043D",drive:"AWD",hp:378,mass:1380,size:[4.45,1.77,1.45],wb:2.62,fo:.92,gc:.18,wr:.325,ww:.235,sh:[.72,.94,1,.99],cab:[.8,.18,-.74,-1.24],color:"#2453b8",doors:4,cg:.49,freq:1.8,travel:.21,off:1,feats:["wing","scoop","flaps","lamps"],lights:"wide",spokes:6}),we({id:"nova",name:"Nova RS",type:"\u0445\u044D\u0442\u0447\u0431\u0435\u043A",drive:"FWD",hp:266,mass:1160,size:[3.98,1.72,1.41],wb:2.5,fo:.8,gc:.14,wr:.305,ww:.215,sh:[.72,.94,.99,.97],cab:[.74,.12,-1.1,-1.52],color:"#f2c21a",cg:.48,cgz:.18,gripRear:1,lights:"round",feats:["roofspoiler","skirt"],spokes:5}),we({id:"kite",name:"Kite GT",type:"\u0441\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0439 \u0445\u044D\u0442\u0447\u0431\u0435\u043A",drive:"FWD",hp:311,mass:1270,size:[4.3,1.81,1.42],wb:2.64,fo:.88,gc:.14,wr:.33,ww:.24,sh:[.7,.93,1.03,1.03],cab:[.92,.22,-1.12,-1.66],color:"#58616b",doors:4,cg:.48,cgz:.17,grip:1.1,lights:"slim",feats:["roofspoiler","splitter","wing"],spokes:10}),we({id:"lumen",name:"Lumen EX",type:"\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0441\u0435\u0434\u0430\u043D",drive:"AWD",hp:404,mass:1810,size:[5.06,1.9,1.47],wb:2.98,fo:.9,gc:.15,wr:.35,ww:.25,sh:[.76,.98,1.05,1.02],cab:[.92,.24,-.86,-1.52],color:"#173f38",doors:4,cg:.51,freq:1.45,zeta:.36,lights:"wide",feats:["chrome","lip"],spokes:10,arb:.4}),we({id:"orion",name:"Orion 6",type:"\u0441\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0439 \u0441\u0435\u0434\u0430\u043D",drive:"RWD",hp:476,mass:1640,size:[4.72,1.88,1.42],wb:2.82,fo:.82,gc:.13,wr:.345,ww:.27,sh:[.73,.96,1.03,1.02],cab:[.8,.16,-.8,-1.36],color:"#5b2a86",doors:4,cg:.47,grip:1.12,gripRear:1.12,lights:"round",feats:["lip","splitter","skirt"],spokes:10,lock:44}),we({id:"atlas",name:"Atlas XR",type:"\u0432\u043D\u0435\u0434\u043E\u0440\u043E\u0436\u043D\u0438\u043A",drive:"AWD",hp:414,mass:2190,size:[4.7,1.96,1.84],wb:2.8,fo:.86,gc:.29,wr:.405,ww:.27,sh:[1.02,1.2,1.24,1.22],cab:[.78,.26,-1.56,-1.92],color:"#8c8f6a",doors:4,cg:.68,freq:1.4,travel:.3,off:1.18,grip:.95,gripRear:.98,cda:.95,df:0,roofW:.76,corner:.26,lights:"wide",feats:["rack","cladding"],spokes:6,arb:.7,lock:36}),we({id:"bison",name:"Bison 4X",type:"\u043F\u0438\u043A\u0430\u043F",drive:"AWD",hp:381,mass:2310,size:[5.42,1.98,1.86],wb:3.35,fo:.92,gc:.29,wr:.41,ww:.27,sh:[1.06,1.2,1.22,1.2],cab:[.98,.42,-.62,-.78],color:"#a63a24",doors:4,cg:.68,cgz:.14,freq:1.45,travel:.29,off:1.14,grip:.93,gripRear:.93,cda:1.05,df:0,roofW:.76,corner:.2,bulge:.05,rpm:5600,lights:"square",feats:["bed","chrome","cladding"],spokes:6,arb:.7,lock:36}),we({id:"dune",name:"Dune T1",type:"\u0433\u043E\u043D\u043E\u0447\u043D\u044B\u0439 \u043F\u0438\u043A\u0430\u043F",drive:"AWD",hp:611,mass:1960,size:[4.95,2.08,1.86],wb:3.02,fo:.8,gc:.4,wr:.455,ww:.32,sh:[1.06,1.24,1.26,1.24],cab:[.72,.18,-.62,-.84],color:"#efe9dc",doors:2,cg:.72,freq:1.35,zeta:.5,travel:.42,off:1.28,grip:.95,gripRear:.95,cda:1.05,df:0,roofW:.7,flare:.11,corner:.34,bulge:.12,rpm:6600,lights:"round",feats:["bed","spare","lightbar","livery","cage"],spokes:8,arb:.6,lock:38}),we({id:"nord",name:"Nord XL",type:"\u0442\u044F\u0436\u0451\u043B\u044B\u0439 \u0432\u043D\u0435\u0434\u043E\u0440\u043E\u0436\u043D\u0438\u043A",drive:"AWD",hp:501,mass:2540,size:[5.1,2.04,1.96],wb:3.05,fo:.88,gc:.31,wr:.43,ww:.29,sh:[1.14,1.27,1.29,1.28],cab:[.86,.52,-1.88,-2.1],color:"#20262b",doors:4,cg:.74,freq:1.35,travel:.31,off:1.2,grip:.95,gripRear:.97,cda:1.2,df:0,roofW:.82,corner:.14,bulge:.03,tumble:.03,lights:"square",feats:["rack","cladding","spareback","bullbar"],spokes:6,arb:.75,lock:35}),we({id:"swift",name:"Swift X",type:"\u0440\u0430\u043B\u043B\u0438\u0439\u043D\u044B\u0439 \u0445\u044D\u0442\u0447\u0431\u0435\u043A",drive:"AWD",hp:350,mass:1190,size:[4.02,1.82,1.4],wb:2.52,fo:.8,gc:.19,wr:.325,ww:.24,sh:[.72,.94,1.01,.99],cab:[.7,.08,-1.08,-1.5],color:"#19a56b",cg:.47,freq:1.8,travel:.24,off:1.08,flare:.09,lights:"slim",feats:["wing","roofscoop","flaps","lamps","livery"],spokes:8}),we({id:"blitz",name:"Blitz V10",type:"\u0441\u0443\u043F\u0435\u0440\u043A\u0430\u0440",drive:"AWD",hp:708,mass:1620,size:[4.54,2.02,1.14],wb:2.68,fo:1,gc:.1,wr:.35,ww:.32,sh:[.48,.74,.95,.92],cab:[1.28,.1,-.36,-1.24],color:"#a4d020",cg:.4,cgz:-.17,freq:2.5,travel:.1,grip:1.22,gripRear:1.3,off:.55,df:1.3,engine:"mid",rpm:8400,gears:7,roofW:.56,corner:.22,bulge:.26,tumble:.13,flare:.04,lights:"slim",feats:["splitter","intake","bigwing"],spokes:5}),we({id:"mistral",name:"Mistral R",type:"\u043B\u0451\u0433\u043A\u0438\u0439 \u0440\u043E\u0434\u0441\u0442\u0435\u0440",drive:"RWD",hp:322,mass:1110,size:[3.96,1.72,1.2],wb:2.32,fo:.82,gc:.13,wr:.305,ww:.225,sh:[.6,.82,.88,.84],cab:[.5,.14,-.62,-.86],color:"#e4dccb",cg:.42,open:!0,corner:.46,bulge:.16,lights:"round",feats:["hoops"],spokes:8,lock:44,gripRear:1.04}),we({id:"veloce",name:"Veloce S",type:"\u0440\u043E\u0434\u0441\u0442\u0435\u0440",drive:"RWD",hp:456,mass:1340,size:[4.4,1.9,1.19],wb:2.6,fo:.94,gc:.12,wr:.34,ww:.28,sh:[.58,.82,.94,.88],cab:[.42,0,-.82,-1.16],color:"#9c1730",cg:.43,cgz:-.05,open:!0,corner:.44,bulge:.2,tumble:.09,flare:.045,grip:1.12,gripRear:1.14,rpm:7600,lights:"wide",feats:["hoops","splitter","lip","intake"],spokes:10,lock:42}),we({id:"volt",name:"Volt E7",type:"\u044D\u043B\u0435\u043A\u0442\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0444\u0430\u0441\u0442\u0431\u044D\u043A",drive:"AWD",hp:650,mass:2150,size:[4.98,1.96,1.42],wb:2.96,fo:.88,gc:.14,wr:.36,ww:.28,sh:[.7,.95,1.06,1.07],cab:[1.08,.28,-.7,-1.92],color:"#b9c6cf",doors:4,cg:.42,freq:1.8,grip:1.12,gripRear:1.16,engine:"ev",gears:1,rpm:15e3,cda:.52,corner:.48,bulge:.16,lights:"bar",feats:["noGrille","lip"],spokes:5}),we({id:"draco",name:"Draco D1",type:"\u0434\u0440\u0438\u0444\u0442-\u043A\u0443\u043F\u0435",drive:"RWD",hp:593,mass:1290,size:[4.46,1.92,1.25],wb:2.62,fo:.88,gc:.1,wr:.33,ww:.285,sh:[.6,.86,.93,.91],cab:[.68,0,-.78,-1.38],color:"#ff4f8b",cg:.42,freq:2.4,travel:.13,lock:58,grip:1.16,gripRear:1.02,flare:.1,corner:.36,rpm:7600,lights:"slim",feats:["bigwing","splitter","skirt","livery","cage","scoop"],spokes:6}),we({id:"titan",name:"Titan Baja",type:"\u0433\u043E\u043D\u043E\u0447\u043D\u044B\u0439 \u0432\u043D\u0435\u0434\u043E\u0440\u043E\u0436\u043D\u0438\u043A",drive:"AWD",hp:576,mass:1880,size:[4.4,2.1,1.9],wb:2.9,fo:.66,gc:.46,wr:.47,ww:.33,sh:[1.08,1.26,1.28,1.24],cab:[.58,.1,-1.16,-1.62],color:"#f08c00",cg:.76,freq:1.3,zeta:.5,travel:.46,off:1.32,grip:.95,gripRear:.95,cda:1.1,df:0,roofW:.7,flare:.13,corner:.36,bulge:.16,rpm:6600,lights:"round",feats:["lightbar","spareback","bullbar","cage","livery"],spokes:8,arb:.6,lock:38}),we({id:"voltr",name:"Volt Roadster",type:"\u043B\u0435\u0442\u0430\u044E\u0449\u0438\u0439 \u0440\u043E\u0434\u0441\u0442\u0435\u0440",drive:"AWD",hp:1e3,mass:1600,size:[4.36,1.94,1.2],wb:2.62,fo:.88,gc:.13,wr:.345,ww:.28,sh:[.56,.82,.95,.9],cab:[.95,.16,-.7,-1.2],color:"#b31b2c",cg:.4,cgz:-.03,open:!0,freq:2.1,grip:1.14,gripRear:1.18,engine:"ev",gears:1,rpm:15e3,cda:.5,df:.5,corner:.34,bulge:.18,tumble:.1,flare:.05,lights:"slim",feats:["noGrille","lip","splitter","jets"],spokes:10,fly:!0}),we({id:"rocket",name:"\u0420\u0430\u043A\u0435\u0442\u0430 92",type:"\u043C\u0430\u0448\u0438\u043D\u0430 \u0441 \u0440\u0430\u043A\u0435\u0442\u043D\u044B\u043C \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u0435\u043C",drive:"RWD",hp:520,mass:1250,size:[4.4,1.86,1.16],wb:2.62,fo:.86,gc:.12,wr:.335,ww:.26,sh:[.56,.84,.92,.88],cab:[.84,.1,-.78,-1.3],color:"#f4f4ef",cg:.42,grip:1.1,gripRear:1.12,corner:.36,bulge:.14,lights:"slim",feats:["noGrille","splitter","rocket"],spokes:8,trick:"rocket"}),we({id:"frog",name:"\u041B\u044F\u0433\u0443\u0445\u0430",type:"\u043F\u0440\u044B\u0433\u0430\u044E\u0449\u0430\u044F \u043C\u0430\u0448\u0438\u043D\u0430",drive:"AWD",hp:240,mass:1150,size:[3.9,1.84,1.42],wb:2.46,fo:.76,gc:.2,wr:.33,ww:.24,sh:[.72,.94,1.01,.98],cab:[.68,.08,-1.04,-1.46],color:"#3fae3a",cg:.46,freq:1.8,travel:.24,off:1.05,flare:.08,corner:.42,bulge:.15,lights:"round",feats:["noGrille","frog"],spokes:6,trick:"frog"}),we({id:"kubik",name:"\u041A\u0443\u0431\u0438\u043A 92",type:"\u043C\u0430\u0448\u0438\u043D\u0430 \u0438\u0437 \u043A\u0443\u0431\u0438\u043A\u043E\u0432",drive:"RWD",hp:280,mass:1150,size:[4.16,1.92,1.52],wb:2.56,fo:.8,gc:.18,wr:.36,ww:.27,sh:[.72,.9,.92,.9],cab:[.62,.26,-.74,-1.06],color:"#d8262c",cg:.48,freq:1.9,off:.95,lock:44,corner:.16,bulge:.04,tumble:.03,roofW:.72,lights:"square",feats:["noGrille"],spokes:6,bricks:!0})],Df={RWD:"\u0437\u0430\u0434\u043D\u0438\u0439",FWD:"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439",AWD:"\u043F\u043E\u043B\u043D\u044B\u0439"},Yr=["#d8262c","#e8761a","#f2c21a","#19a56b","#1f9fb5","#2453b8","#5b2a86","#ff4f8b","#f4f4ef","#8a949c","#20262b","#8c8f6a"],ii=i=>fa.find(t=>t.id===i)||fa[0];var Zn={asphalt:{mu:1,roll:.012,off:0,name:"\u0430\u0441\u0444\u0430\u043B\u044C\u0442"},concrete:{mu:.95,roll:.013,off:0,name:"\u0431\u0435\u0442\u043E\u043D"},slick:{mu:.1,roll:.01,off:0,name:"\u0441\u043A\u043E\u043B\u044C\u0437\u043A\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430"},dirt:{mu:.72,roll:.03,off:1,name:"\u0433\u0440\u0443\u043D\u0442"},grass:{mu:.6,roll:.045,off:1,name:"\u0442\u0440\u0430\u0432\u0430"},mud:{mu:.42,roll:.09,off:1,name:"\u0433\u0440\u044F\u0437\u044C"},rock:{mu:.85,roll:.03,off:1,name:"\u043A\u0430\u043C\u043D\u0438"}},Fx=(i,t,e)=>{let n=Math.cos(i.yaw),s=Math.sin(i.yaw),r=t-i.x,o=e-i.z,a=r*n-o*s,c=r*s+o*n;return c<0||c>i.l+i.back||Math.abs(a)>i.w/2?0:Math.max(0,Math.min(i.h*c/i.l,(i.l+i.back-c)*i.h/i.back,(i.w/2-Math.abs(a))*i.h/i.side))},kx=(i,t,e)=>{let n=t-i.x,s=e-i.z;return Math.abs(n)>i.w/2||s<0||s>i.l?0:Math.min(1,(i.w/2-Math.abs(n))/.3)*i.h*.5*(1-Math.cos(s/i.step*Math.PI*2))},si=(i,t,e,n,s,r=0,o="barrier",a=null,c=0)=>({x:i,y:c+n/2,z:t,hx:e/2,hy:n/2,hz:s/2,yaw:r,kind:o,color:a}),ps=(i,t,e,n,s="pole",r=0)=>({x:i,z:t,r:e,y0:r,h:n,kind:s});function pa(i){i.normal=i.normal||((t,e,n)=>{let r=i.height(t,e),o=i.height(t+.12,e)-r,a=i.height(t,e+.12)-r,c=1/Math.hypot(o/.12,1,a/.12);return n[0]=-o/.12*c,n[1]=c,n[2]=-a/.12*c,n});for(let t of i.boxes)t.c=Math.cos(t.yaw),t.s=Math.sin(t.yaw),t.rad=Math.hypot(t.hx,t.hz);return i}function Nf(i,t,e,n){for(let r=-t+12/2;r<t;r+=12)for(let o of[-1,1])i.push({...si(r,o*e,12,1.1,.7,0,n),skip:"x"});for(let r=-e+12/2;r<e;r+=12)for(let o of[-1,1])i.push({...si(o*t,r,.7,1.1,12,0,n),skip:"z"})}function Ff(){let i=[],t=[],e=[];Nf(i,300,300,"barrier"),i.push(si(-120,150,16,3.2,2.4,0,"crashwall"),si(-150,150,14,3.2,2.4,0,"crashwall")),t.push(ps(-95,150,.17,5,"testpole"));for(let l=0;l<7;l++)t.push(ps(60+l*14,60,.14,4.5,"pole"));for(let l=0;l<6;l++)i.push(si(66+l*15,120,5,.95,.65,(l%2?1:-1)*.35,"barrier"));i.push(si(150,-40,9,2.6,9,Math.PI/4,"crashwall"));for(let l=0;l<10;l++)e.push([20,30+l*13]);for(let l=0;l<24;l++){let h=l/24*Math.PI*2;e.push([Math.sin(h)*12,-90+Math.cos(h)*12])}for(let l=0;l<6;l++)for(let h=0;h<=l%3;h++)i.push(si(170+l%3*22,205+Math.floor(l/3)*26,2.44,2.6,12.2,l*.5,"container",["#b5432e","#2f6f8f","#c9932b"][(l+h)%3],h*2.6));let r=[{x:-230,z:-180,yaw:0,w:14,l:46,h:8,back:2.2,side:1.6},{x:240,z:40,yaw:0,w:10,l:24,h:3.4,back:24,side:1.2},{x:80,z:-130,yaw:0,w:7,l:12,h:1.5,back:1.2,side:.5},{x:100,z:-130,yaw:0,w:7,l:14,h:2.6,back:1.6,side:.6},{x:80,z:-76,yaw:Math.PI,w:9,l:18,h:1.5,back:1,side:.6},{x:122,z:-130,yaw:0,w:3.2,l:9,h:1.1,back:1,side:.4}],o=[{x:160,z:-140,w:8,l:48,h:.13,step:3},{x:174,z:-140,w:8,l:48,h:.26,step:6}],a={x0:-158,x1:-142,z0:20,z1:148.8},c={x:-120,z:-120,r:26};return pa({id:"polygon",name:"\u041F\u043E\u043B\u0438\u0433\u043E\u043D",desc:"600 \xD7 600 \u043C \u0430\u0441\u0444\u0430\u043B\u044C\u0442\u0430: \u0441\u0442\u0435\u043D\u044B, \u0441\u0442\u043E\u043B\u0431\u044B, \u0442\u0440\u0430\u043C\u043F\u043B\u0438\u043D\u044B \u0438 \u043A\u0440\u0443\u0433 \u0434\u043B\u044F \u0434\u0440\u0438\u0444\u0442\u0430",hx:300,hz:300,boxes:i,cyls:t,cones:e,ramps:r,bumps:o,slick:a,pad:c,spheres:[],spawn:{x:0,z:-20,yaw:0},parked:[{car:"lumen",color:"#8a949c",x:-40,z:70,yaw:1.57},{car:"nova",color:"#f2c21a",x:-52,z:78,yaw:.5},{car:"bison",color:"#a63a24",x:-30,z:86,yaw:2.4}],labels:[["\u0421\u0422\u0415\u041D\u042B",-120,60,10],["\u0411\u041E\u041B\u042C\u0428\u041E\u0419 \u041F\u0420\u042B\u0416\u041E\u041A",-230,-196,7],["\u0414\u0420\u0418\u0424\u0422",0,-90,9],["\u0422\u0420\u0410\u041C\u041F\u041B\u0418\u041D\u042B",95,-142,7],["\u0421\u041B\u0410\u041B\u041E\u041C",20,18,6],["\u0421\u0422\u041E\u041B\u0411\u042B",102,48,7],["\u0421\u041A\u041E\u041B\u042C\u0417\u041A\u041E",-120,-86,7],["\u041D\u0415\u0420\u041E\u0412\u041D\u041E\u0421\u0422\u0418",167,-148,5]],height(l,h){let u=0;for(let f of r){let d=Fx(f,l,h);d>u&&(u=d)}for(let f of o){let d=kx(f,l,h);d>u&&(u=d)}return u},surface(l,h){return l>a.x0&&l<a.x1&&h>a.z0&&h<a.z1||(l-c.x)**2+(h-c.z)**2<c.r**2?Zn.slick:Zn.asphalt},crash(l,h){let u=Math.min(118,Math.max(24,h*2.1)),f={front:-120,rear:-120,side:-150,pole:-95}[l],d=148.8,p={front:0,rear:Math.PI,side:Math.PI/2,pole:0}[l];return{x:f,z:d-u-2.5,yaw:p,vx:0,vz:h}}})}var Ve=(i,t)=>{let e=i*374761393+t*668265263|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295},Gi=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return(Ve(e,n)*(1-o)+Ve(e+1,n)*o)*(1-a)+(Ve(e,n+1)*(1-o)+Ve(e+1,n+1)*o)*a},Ke=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Zr=(i,t,e)=>i+(t-i)*e,xh=[Zn.dirt,Zn.grass,Zn.mud,Zn.rock,Zn.asphalt];function yh(i,t,e=3){let n=i.length,s=[],r=o=>i[t?(o+n)%n:Math.min(n-1,Math.max(0,o))];for(let o=0;o<(t?n:n-1);o++){let a=r(o-1),c=r(o),l=r(o+1),h=r(o+2),u=Math.max(2,Math.round(Math.hypot(l[0]-c[0],l[2]-c[2])/e));for(let f=0;f<u;f++){let d=f/u,p=y=>.5*(2*c[y]+(l[y]-a[y])*d+(2*a[y]-5*c[y]+4*l[y]-h[y])*d*d+(3*c[y]-a[y]-3*l[y]+h[y])*d*d*d);s.push([p(0),p(1),p(2)])}}return t||s.push([...i[n-1]]),s}function kf(i,t,e,n,s){let r=Math.round(i*2/t)+1,o=new Float32Array(r*r),a=new Uint8Array(r*r),c=new Float32Array(r*r).fill(1e3),l=new Float32Array(r*r),h=new Uint8Array(r*r);for(let p of n){let y=p.w/2+p.fall,g=p.pts,m=g.length;for(let _=0;_<(p.closed?m:m-1);_++){let E=g[_],x=g[(_+1)%m],M=x[0]-E[0],v=x[2]-E[2],b=M*M+v*v+1e-6,A=Math.max(0,Math.floor((Math.min(E[0],x[0])-y+i)/t)),w=Math.min(r-1,Math.ceil((Math.max(E[0],x[0])+y+i)/t)),S=Math.max(0,Math.floor((Math.min(E[2],x[2])-y+i)/t)),R=Math.min(r-1,Math.ceil((Math.max(E[2],x[2])+y+i)/t));for(let D=S;D<=R;D++)for(let T=A;T<=w;T++){let C=T*t-i,L=D*t-i,P=Math.min(1,Math.max(0,((C-E[0])*M+(L-E[2])*v)/b)),O=Math.hypot(C-E[0]-M*P,L-E[2]-v*P)-p.w/2,k=T+D*r;O<c[k]&&(c[k]=O,l[k]=E[1]+(x[1]-E[1])*P,h[k]=p.type)}}p.fall_=p.fall}let u=n[0].fall;for(let p=0;p<r;p++)for(let y=0;y<r;y++){let g=y*t-i,m=p*t-i,_=y+p*r,E=e(g,m),x=E[0],M=E[1];c[_]<u&&(x=Zr(l[_],x,Ke(1.5,u,c[_])),c[_]<.6&&(M=h[_]));for(let v of s)g>=v.x0&&g<=v.x0+v.w&&m>=v.z0&&m<=v.z0+v.l&&(x=v.y-1,M=v.type);o[_]=x,a[_]=M}let f=(p,y)=>{let g=Math.min(r-1.001,Math.max(0,(p+i)/t)),m=Math.min(r-1.001,Math.max(0,(y+i)/t)),_=Math.floor(g),E=Math.floor(m),x=g-_,M=m-E,v=_+E*r;return x+M<=1?o[v]+(o[v+1]-o[v])*x+(o[v+r]-o[v])*M:o[v+r+1]+(o[v+r]-o[v+r+1])*(1-x)+(o[v+1]-o[v+r+1])*(1-M)},d=(p,y,g)=>y>p.x0&&y<p.x0+p.w&&g>p.z0&&g<p.z0+p.l;return{N:r,H:o,T:a,S:i,cell:t,types:xh,D:c,roadD:(p,y)=>c[Math.round((p+i)/t)+r*Math.round((y+i)/t)]??1e3,height:(p,y)=>{for(let g of s)if(d(g,p,y))return g.y+g.fn(p-g.x0,y-g.z0);return f(p,y)},surface:(p,y)=>{for(let _ of s)if(d(_,p,y))return xh[_.type];let g=Math.min(r-1,Math.max(0,Math.round((p+i)/t))),m=Math.min(r-1,Math.max(0,Math.round((y+i)/t)));return xh[a[g+m*r]]}}}var zf=(i,t,e,n)=>{for(let s=-t+4;s<t;s+=8)for(let r of[-1,1])i.push({...si(s,r*t,8,3.4,.6,0,n,null,e(s,r*t)-1.6),skip:"x"},{...si(r*t,s,.6,3.4,8,0,n,null,e(r*t,s)-1.6),skip:"z"})};function da(i,t,e,n,s){let r=0;for(let o=0;o<i*8&&r<i;o++){let a=(Ve(o,e)-.5)*2*t,c=(Ve(o,e+7)-.5)*2*t;n(a,c)&&(s(a,c,o),r++)}}function zx(){let n=p=>120*(1-Ke(-30,-222,p)*1),s=p=>120*Math.min(1,Math.max(0,1-(-28-p)/190)),r=[-218,-184,-150,-116,-82,-50],o=[[60,.5,205],[150,.5,190],[225,.5,130],[238,.5,0],[225,.5,-130],[160,1,-218]];r.forEach((p,y)=>{let g=y%2?1:-1,m=s(r[Math.max(0,y-1)]*.5+p*.5),_=s(((r[y+1]??-34)+p)*.5);y===0?o.push([60,4,p],[-50,9,p],[-84,_,p+6]):o.push([g*-84,m,p-6],[0,(m+_)/2,p],[g*84,_,p+6])}),o.push([72,119,-24],[46,120,-10],[16,120,-8]);let a=yh(o,!1),l=kf(300,2,(p,y)=>{let g=Gi(p/30+5,y/30+11),m=Gi(p/9+50,y/9),_=Math.abs(p),E,x=y-22-(g-.5)*5,M=1.6*g+.4*m,v=1,b=x<0?120:x<8?120-96*x/8:Math.max(M,24-(x-8)*.8),A=Math.max(0,x),w=Math.floor(A/19),S=A-w*19,R=Math.max(M,120-24*(w+Math.min(1,Math.max(0,(S-13)/6))))+(x>0&&m>.6?(m-.6)*4:0),D=Math.max(M,120-Math.max(0,x)*.78+(x>0?(m-.5)*2.6:0)),T=Ke(-46,-34,p),C=Ke(34,46,p);E=D*(1-T)+b*T*(1-C)+R*C;let L=y>-28?E:Math.max(M,s(y)+(m-.5)*2),P=Ke(108,205,_);return L=Zr(L,M,P),y>-28&&x<0&&_<108&&(L=120+(m-.5)*.15),L>M+6&&!(y<-28&&_<100)&&!(x<0&&_<104)&&(v=p<-40&&_<108?1:3),x<0&&y>-28&&_<108&&(v=0),y>150&&Math.abs(p)<55&&y<235&&(L=.5,v=0),[L,v]},[{pts:a,w:9,fall:13,type:0}],[]),h=[],u=[],f=[];zf(h,295,l.height,"fence");let d=(p,y)=>Math.abs(l.height(p+1.5,y)-l.height(p-1.5,y))<2&&Math.abs(l.height(p,y+1.5)-l.height(p,y-1.5))<2;return da(170,286,5,(p,y)=>l.roadD(p,y)>5&&l.height(p,y)<100&&d(p,y)&&!(Math.abs(p)<110&&y>-30&&y<240),(p,y,g)=>f.push(ps(p,y,.22+Ve(g,4)*.14,6+Ve(g,8)*5,"tree",l.height(p,y)-.4))),da(46,286,91,(p,y)=>l.roadD(p,y)>6&&l.height(p,y)<110&&!(Math.abs(p)<55&&y>0),(p,y,g)=>{let m=.8+Ve(g,2)*1.8;u.push({x:p,y:l.height(p,y)+m*.2,z:y,r:m})}),pa({id:"mountain",name:"\u0413\u043E\u0440\u0430",desc:"\u0412\u0435\u0440\u0448\u0438\u043D\u0430 120 \u043C: \u043E\u0431\u0440\u044B\u0432, \u0443\u0441\u0442\u0443\u043F\u044B \u0438 \u0441\u043A\u043B\u043E\u043D, \u0447\u0442\u043E\u0431\u044B \u0441\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043C\u0430\u0448\u0438\u043D\u0443",hx:295,hz:295,boxes:h,spheres:u,cyls:f,cones:[[-34,12],[34,12],[-34,2],[34,2]],ramps:[],bumps:[],grid:l,patches:[],labels:[],roads:[],parked:[{car:"nova",color:"#f2c21a",x:-20,z:-16,yaw:.2},{car:"lumen",color:"#8a949c",x:6,z:190,yaw:1.4}],spawn:{x:0,z:-14,yaw:0},height:l.height,surface:l.surface})}function Ox(){let t=[],n=g=>225+46*Math.sin(g*3+.6)+26*Math.sin(g*5+2),s=(g,m)=>26*Gi(g/95+9,m/95+3)+7*Gi(g/34+40,m/34);for(let g=0;g<18;g++){let m=g/18*Math.PI*2,_=n(m),E=Math.sin(m)*_,x=Math.cos(m)*_;t.push([E,s(E,x)*.85+2,x])}let r=yh(t,!0),o=r[0],a=10,c=yh([[r[0][0],r[0][1],r[0][2]],[o[0]*.6,(o[1]+a)/2,o[2]*.6-4],[0,a,78],[0,a,34]],!1),l=[{x0:-34,z0:-34,w:16,l:60,y:a,type:2,fn:(g,m)=>{let _=Ke(0,2,g)*Ke(0,2,16-g)*Ke(0,4,m)*Ke(0,4,60-m),E=0;for(let x of[4.2,5.95,10,11.75]){let M=Math.abs(g-x);M<.5&&(E-=.26*(.5+.5*Math.cos(M/.5*Math.PI)))}return _*(E+.1*Gi(g*1.5,m*.7)+.09*Math.sin(m*1.2))}},{x0:18,z0:-30,w:20,l:44,y:a,type:3,fn:(g,m)=>Ke(0,2.5,g)*Ke(0,2.5,20-g)*Ke(0,4,m)*Ke(0,4,44-m)*(.75*Math.pow(Gi(g*.9+3,m*.9),2)+.22*Gi(g*2.6,m*2.6))}],u=kf(340,2,(g,m)=>{let _=Math.hypot(g,m),E=1-Ke(62,105,_),x=s(g,m)+1*Gi(g/9,m/9+77),M=1;if(x=Zr(x,a,E),_<56&&(M=0),g>-26&&g<26&&m<-44&&m>-140){let b=g<-9?0:g<9?1:2,A=[.27,.46,.68][b],w=-44-m,S=Math.min(11,w*A),R=Math.min(11,(m+140)*.42),D=Ke(0,3,26-Math.abs(g));x=Zr(x,a+Math.min(S,R),D),M=0}let v=Math.hypot(g+74,m-20);return v<26&&(x=Zr(x,a-1.4,1-Ke(8,26,v)),v<19&&(M=2)),x+=Ke(314,340,Math.max(Math.abs(g),Math.abs(m)))*7,[x,M]},[{pts:r,closed:!0,w:10,fall:12,type:0},{pts:c,w:7,fall:12,type:0}],l),f=[],d=[],p=[];zf(f,334,u.height,"fence");let y=(g,m)=>u.roadD(g,m)>5&&Math.hypot(g,m)>62&&!(Math.abs(g)<32&&m<-36&&m>-148)&&Math.hypot(g+74,m-20)>28;return da(230,324,25,y,(g,m,_)=>p.push(ps(g,m,.2+Ve(_,4)*.14,6+Ve(_,8)*5,"tree",u.height(g,m)-.4))),da(60,324,61,y,(g,m,_)=>{let E=.7+Ve(_,2)*1.6;d.push({x:g,y:u.height(g,m)+E*.2,z:m,r:E})}),pa({id:"route",name:"\u0414\u043E\u0440\u043E\u0433\u0430 \u0432 \u0445\u043E\u043B\u043C\u0430\u0445",desc:"\u0413\u0440\u0443\u043D\u0442\u043E\u0432\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E \u0441 \u0442\u0440\u0430\u0444\u0438\u043A\u043E\u043C, \u043A\u043E\u043B\u0435\u0438, \u043A\u0430\u043C\u043D\u0438, \u0433\u0440\u044F\u0437\u044C \u0438 \u043F\u043E\u0434\u044A\u0451\u043C\u044B",hx:334,hz:334,boxes:f,spheres:d,cyls:p,cones:[],ramps:[],bumps:[],grid:u,patches:l,labels:[],parked:[],spawn:{x:0,z:10,yaw:0},height:u.height,surface:u.surface,traffic:{kind:"loop",pts:r,lane:2.5,speed:13,count:9,models:["bison","atlas","nord","shin","nova","lumen"]}})}function Bx(){let i=[],t=[],a=[],c=[],l=["#c9b59a","#a9b4ba","#b98a74","#d8d2c4","#8f9da6","#c7a24f","#9c6f62"];Nf(i,214,214,"barrier");for(let f=-2;f<=2;f++)for(let d=-2;d<=2;d++){let p=f*80,y=d*80,g=(f+2)*5+d+2,m=f===0&&d===0?"plaza":f===1&&d===-1?"park":f===-1&&d===1?"parking":"build";if(a.push({x:p,z:y,type:m}),m==="build")for(let _=0;_<4;_++){let E=_&1?1:-1,x=_&2?1:-1,M=17+Ve(g,_)*7,v=17+Ve(g,_+9)*7,b=8+Math.floor(Ve(g*3,_)**1.6*11)*3.2*(Math.abs(f)+Math.abs(d)<3?1:.6);i.push(si(p+E*(28-M/2),y+x*(28-v/2),M,b,v,0,"building",l[Math.floor(Ve(g,_+20)*7)]))}if(m==="park")for(let _=0;_<16;_++){let E=p+(Ve(_,31)-.5)*46,x=y+(Ve(_,37)-.5)*46;t.push(ps(E,x,.2,6+Ve(_,3)*3,"tree",.1))}m==="parking"&&["lumen","kite","orion","bison","mistral"].forEach((_,E)=>c.push({car:_,color:null,x:p-18+E*9,z:y+8,yaw:0}));for(let _ of[-1,1])t.push(ps(p+_*31,y-13*_,.11,7,"lamp")),t.push(ps(p-13*_,y+_*31,.11,7,"lamp"))}let h=(f,d)=>{let p=Math.abs((f+840)%80-40),y=Math.abs((d+80*10.5)%80-80/2),g=Math.min(32-p,32-y);return Math.max(Math.abs(f),Math.abs(d))>208?0:g};return pa({id:"city",name:"\u0413\u043E\u0440\u043E\u0434",desc:"\u041F\u044F\u0442\u044C \u043D\u0430 \u043F\u044F\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u043E\u0432, \u043F\u0435\u0440\u0435\u043A\u0440\u0451\u0441\u0442\u043A\u0438, \u043F\u043B\u043E\u0449\u0430\u0434\u044C \u0438 \u0442\u0440\u0430\u0444\u0438\u043A",hx:214,hz:214,boxes:i,cyls:t,spheres:[],cones:[],ramps:[],bumps:[],blocks:a,block:32,parked:c,labels:[],spawn:{x:37,z:-186,yaw:0},height:(f,d)=>{let p=h(f,d);return p<=0?0:Math.min(.14,p*1.1)},surface(f,d){return h(f,d)<=0?Zn.asphalt:Math.abs(f-80)<28&&Math.abs(d+80)<28?Zn.grass:Zn.concrete},traffic:{kind:"grid",nodes:[-200,-120,-40,40,120,200],lane:3,speed:11.5,count:14,models:["nova","kite","lumen","orion","atlas","shin","volt","swift","bison"]}})}var Uf={},ma={polygon:Ff,mountain:zx,city:Bx,route:Ox},sr=i=>Uf[i]||(Uf[i]=(ma[i]||Ff)());var an=["shell","engine","hood","trunk","bumperF","bumperR","fenderL","fenderR","doorL","doorR"];var Rn=(i,t,e)=>i+(t-i)*e,rr=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1],i[2]-t[2]),_h=i=>{let t=Math.sin(i*127.1+11.7)*43758.5453;return t-Math.floor(t)-.5};function Hx(i,t){let e=[],n=[],s=[],r=[],o=new Map,a=t.H,c=t.hw,l=i.gc+.04,[h,u,f,d]=i.cab,p=t.zAF,y=t.zAR,g=c*i.roofW,m=(Q,tt,vt,Ct,B="")=>(e.push([tt,vt,Ct]),n.push(Q),s.push(B),e.length-1),_=t.shoulder,E=t.halfW,x=Q=>Math.min(t.zF-.02,Math.max(t.zR+.02,Q)),M=(Q,tt)=>{let vt=Q<tt?Q*1e3+tt:tt*1e3+Q;o.set(vt,[Q,tt])},v=(Q,tt,vt)=>{r.push([Q,tt,vt]),M(Q,tt),M(tt,vt),M(Q,vt)},b=Q=>{for(let tt=0;tt<Q.length-1;tt++)for(let vt=0;vt<Q[tt].length-1;vt++){let Ct=Q[tt][vt],B=Q[tt][vt+1],Xt=Q[tt+1][vt+1],lt=Q[tt+1][vt];tt+vt&1?(v(Ct,B,Xt),v(Ct,Xt,lt)):(v(Ct,B,lt),v(B,Xt,lt))}},A=[0,1,2,3].map(Q=>Rn(h-.02,d,Q/3)),w=A.map(Q=>[-.86,0,.86].map(tt=>m(0,tt*c,l,Q,"cab"))),S=[-1,1].map(Q=>A.map(tt=>m(0,Q*c*.95,i.gc+.16,tt,"cab"))),R=[-1,1].map(Q=>A.map(tt=>m(0,Q*c*.92,_(tt)-.03,tt,"cab"))),D=m(0,0,_(h),h-.03,"cab"),T=m(0,0,_(d)-.02,d,"cab");b(w);for(let Q of[0,1])b([S[Q],R[Q]]);let C;if(i.open)C=[[-g,0,g].map(Q=>m(0,Q,a-.05,u,"roof"))];else{C=[u,(u+f)/2,f].map(Q=>[-g,0,g].map(tt=>m(0,tt,a-.03+(tt?0:.02),Q,"roof"))),b(C),b([[R[0][0],D,R[1][0]],C[0]]),b([[R[0][3],T,R[1][3]],C[2]]);for(let Q of[0,1])b([[R[Q][0],R[Q][1],R[Q][3]],C.map(tt=>tt[Q*2])])}let L=[Rn(h,p,.55),Rn(p,t.zF-.2,.35),t.zF-.2],P=L.map(Q=>[-1,1].map(tt=>m(0,tt*c*.45,l+.13,Q,"front"))),O=L.map(Q=>[-1,1].map(tt=>m(0,tt*Math.min(c*.8,E(Q)*.82),_(Q)-.11,Q,"front"))),k=[m(0,0,l+.13,L[2],"front"),m(0,0,_(L[2])-.11,L[2],"front")];b([[P[2][0],k[0],P[2][1]],[O[2][0],k[1],O[2][1]]]);for(let Q=0;Q<2;Q++)for(let tt of[0,1])M(P[Q][tt],P[Q+1][tt]),M(O[Q][tt],O[Q+1][tt]);for(let Q of[0,1])M(w[0][Q*2],P[0][Q]),M(R[Q][0],O[0][Q]);let V=Math.max(2,Math.ceil((d-t.zR-.2)/.5)),j=Array.from({length:V},(Q,tt)=>Rn(d,t.zR+.2,(tt+1)/V)),it=[0,1].map(Q=>j.map(tt=>{let vt=(Q?1:-1)*E(x(tt))*.97;return[m(0,vt,Math.max(i.gc+.2,.42*_(tt)),tt,"rear"),m(0,vt*.98,_(tt)-.02,tt,"rear")]})),_t=j.map(Q=>[-.5,0,.5].map(tt=>m(0,tt*c,l+.13,Q,"rear")));b(_t);for(let Q of[0,1])b([[S[Q][3],R[Q][3]],...it[Q]]);b([_t[V-1],[it[0][V-1][1],_t[V-1][1],it[1][V-1][1]]]);let ft=[[1,p],[-1,p],[1,y],[-1,y]].map(([Q,tt])=>m(0,Q*(c-.045),i.wr,tt,"hub")),K=i.engine==="front"?p+.12:i.engine==="mid"?y+.18:0,st=[],mt=i.engine==="ev"?[l+.02,l+.13]:[l+.1,l+.52],gt=i.engine==="ev"?.62:.27,Et=i.engine==="ev"?.8:.3;for(let Q of[-gt,gt])for(let tt of mt)for(let vt of[-Et,Et])st.push(m(1,Q,tt,K+vt,"eng"));let wt=(Q,tt,vt,Ct)=>{v(st[Q],st[tt],st[vt]),v(st[Q],st[vt],st[Ct])};wt(1,3,7,5),wt(0,2,6,4),wt(0,1,3,2),wt(4,5,7,6),wt(2,3,7,6);{let Q=[0,1,2,3].map(tt=>{let vt=Rn(h+.02,t.zF-.16,tt/3);return[-.76,-.26,.26,.76].map(Ct=>m(2,Ct*E(x(vt)),_(vt)+(Math.abs(Ct)<.5?.035:.01)+_h(e.length)*.02,vt))});b(Q);for(let tt of[.22,.72])for(let vt of[-.42,.42]){let Ct=Rn(h,t.zF-.16,tt);m(2,vt*c,_(Ct)-.075,Ct)}}{let Q=i.feats.includes("bed"),tt=t.zR+.08,vt=[-.76,0,.76],Ct=[0,1].map(B=>vt.map(Xt=>m(3,Xt*t.wr,Rn(_(tt)-.03,.52*_(tt),B),t.rearZ(Xt*t.wr)+.03)));if(Q){b(Ct);for(let B of[-.4,.4])m(3,B,.78*_(tt),tt+.09)}else{let B=d-tt>.55?2:1,Xt=Array.from({length:B},(lt,xt)=>{let ut=Rn(d-.03,tt,xt/B);return vt.map(St=>m(3,St*E(x(ut)),_(ut)+(St?.01:.035)+_h(e.length)*.015,ut))});b([...Xt,...Ct]);for(let lt of[-.4,.4])m(3,lt*c,_(tt)-.14,tt+.14)}}for(let[Q,tt]of[[4,1],[5,-1]]){let vt=[-1,-.98,-.6,-.2,.2,.6,.98,1],Ct=tt>0?t.wf+t.rF*.55:t.wr+t.rR*.55,B=[0,1].map(Xt=>vt.map((lt,xt)=>{let ut=xt===0||xt===7,St=ut?lt:lt*Ct/.98,Tt=tt>0?t.zcF:t.zcR,N=ut?tt>0?Math.min(Tt-.02,p+i.wr+.12):Math.max(Tt+.02,y-i.wr-.12):Math.abs(St)>(tt>0?t.wf:t.wr)?Tt+tt*(tt>0?t.rF:t.rR)*.72:tt>0?t.frontZ(St):t.rearZ(St),I=_(x(N));return m(Q,ut?lt*E(x(N)):St,Rn(i.gc+.07,(tt>0?.86:.48)*I,Xt),N-tt*.01)}));b(B);for(let Xt of[-.55,0,.55])m(Q,Xt*c,Rn(i.gc+.1,_(tt>0?t.zF:t.zR),.4),tt>0?t.zF-.16:t.zR+.15)}for(let[Q,tt,vt]of[[1,6,8],[-1,7,9]]){let Ct=[h+.03,p,p+i.wr+.08],B=(q,ht)=>Q*(E(x(q))-(ht>.8*_(q)?.05:0)),Xt=Ct.map(q=>m(tt,B(q,_(q)),_(q)-.03,q)),lt=Ct.map((q,ht)=>m(tt,B(q,0),ht===1?Math.min(_(q)-.1,2*i.wr+.1):.5*_(q),q));b([Xt,lt]);let xt=m(tt,Q*c*.8,_(p)-.05,p);M(xt,Xt[1]);let ut=i.wr+.07,St=i.doors===4?Math.max(y+ut*.75,d+.05):Math.max(y+ut+.04,(h+d)/2-.5),Tt=h-.05-St,N=Math.max(3,Math.ceil(Tt/.55)+1),I=Array.from({length:N},(q,ht)=>Rn(h-.05,St,ht/(N-1)));b([.12,.55,.95].map(q=>I.map(ht=>{let dt=Rn(i.gc+.05,_(ht),q);return m(vt,B(ht,dt)+_h(e.length)*.012,dt,ht)})));for(let q=.5;q<N-1;q++){let ht=Rn(I[0],I[N-1],q/(N-1));m(vt,Q*c*.86,.55*_(ht),ht)}}return{P:e,G:n,tag:s,tris:r,edges:[...o.values()],hub:ft,eng:st,cab:{floor:w,sill:S,belt:R,cowl:D,bulk:T,roof:C}}}function Vx(i,t){let e=t.hw,[n,,s,r]=i.cab,o=t.shoulder,a=i.wr+.07,c=i.doors===4?Math.max(t.zAR+a*.75,r+.05):Math.max(t.zAR+a+.04,(n+r)/2-.5),l=[],h=(u,f,d,p)=>l.push({g:u,p:f,F:d,kind:p});for(let u of[-1,1])h(2,[u*e*.7,o(n),n],5200,"\u043F\u0435\u0442\u043B\u044F"),h(3,[u*e*.6,i.feats.includes("bed")?.55*o(t.zR):o(r),i.feats.includes("bed")?t.zR+.1:r],4600,"\u043F\u0435\u0442\u043B\u044F"),h(4,[u*e*.7,.45,t.zF-.35],3e3,"\u0431\u043E\u043B\u0442"),h(5,[u*e*.7,.45,t.zR+.32],3e3,"\u0431\u043E\u043B\u0442");h(2,[0,o(t.zF-.2),t.zF-.22],3600,"\u0437\u0430\u043C\u043E\u043A"),h(3,[0,o(t.zR+.1)*(i.feats.includes("bed")?.95:.75),t.zR+.12],3200,"\u0437\u0430\u043C\u043E\u043A"),h(4,[0,.4,t.zF-.18],3e3,"\u0431\u043E\u043B\u0442"),h(5,[0,.4,t.zR+.18],3e3,"\u0431\u043E\u043B\u0442");for(let[u,f,d]of[[1,6,8],[-1,7,9]])h(f,[u*e*.92,o(n)-.1,n+.05],3e3,"\u0431\u043E\u043B\u0442"),h(f,[u*e*.88,o(t.zAF)-.06,t.zAF],2600,"\u0431\u043E\u043B\u0442"),h(f,[u*e*.85,o(t.zF-.4)-.1,t.zAF+i.wr+.05],2600,"\u0431\u043E\u043B\u0442"),h(d,[u*e*.95,.75*o(n),n-.05],8500,"\u043F\u0435\u0442\u043B\u044F"),h(d,[u*e*.95,i.gc+.22,n-.05],8500,"\u043F\u0435\u0442\u043B\u044F"),h(d,[u*e*.95,.7*o(c),c],6200,"\u0437\u0430\u043C\u043E\u043A");return l}var vh={};function Gx(i,t){if(vh[i.id])return vh[i.id];let e=Hx(i,t),{P:n,G:s,tag:r}=e,o=n.length,a=i.mass,c=new Float64Array(o),l={1:i.engine==="ev"?.24:.15,2:.014,3:.014,4:.012,5:.011,6:.006,7:.006,8:.022,9:.022},h=Array(10).fill(0);s.forEach(T=>h[T]++);let u=0;for(let T in l)u+=l[T];let f=.022;u+=f*4;for(let T=0;T<o;T++)c[T]=r[T]==="hub"?f*a:s[T]?l[s[T]]*a/h[s[T]]:(1-u)*a/(h[0]-4)*(r[T]==="roof"?.6:1);for(let T=0;T<12;T++){let C=0,L=0,P=0;for(let O=0;O<o;O++)C+=c[O],L+=c[O]*n[O][1],P+=c[O]*n[O][2];L/=C,P/=C;for(let O=0;O<o;O++)!s[O]&&r[O]!=="hub"&&(c[O]*=Math.min(1.7,Math.max(.5,1+(i.cg-L)*(n[O][1]-L)*7+(i.cgz-P)*(n[O][2]-P)*1.1))*a/C)}let d=[],p=(T,C,L)=>d.push({i:T,j:C,L:rr(n[T],n[C]),type:0,mt:-1,...L}),y=a/1350;for(let T=0;T<o;T++)for(let C=T+1;C<o;C++){if(s[T]!==s[C])continue;let L=rr(n[T],n[C]),P=s[T];if(P===0){let O=r[T],k=r[C],V=(O==="cab"||O==="roof")&&(k==="cab"||k==="roof"),j=O==="front"||k==="front",it=O==="hub"||k==="hub";if(O==="hub"&&k==="hub")continue;let _t=V?Math.max(1.15,t.W*.78):it?.95:.98;if(L>_t)continue;let ft=O==="roof"||k==="roof";V?p(T,C,{EA:ft?13e5:46e5,y:ft?.01:.016,br:ft?.3:.45}):it?p(T,C,{EA:24e5,y:.016,br:.22,hub:1}):p(T,C,{EA:j?14e5*(1+.5*Math.min(1,Math.max(0,(t.zF-.3-(n[T][2]+n[C][2])/2)/.9))):115e4,y:.011,br:.42})}else if(P===1)p(T,C,{EA:7e6,y:1,br:9});else if(L<(P<4?.95:P<6?.78:.9)){let O=P>=8,k=P===4||P===5;p(T,C,{EA:O?26e4:k?9e4:11e4,y:O?.01:k?.02:.007,br:k?.42:.55})}}{let T=new Set(d.map(C=>C.i*1e3+C.j));for(let C=0;C<o;C++){let L=s[C];if(L<2)continue;let P=[];for(let O=0;O<o;O++)O!==C&&s[O]===L&&P.push([rr(n[C],n[O]),O]);P.sort((O,k)=>O[0]-k[0]);for(let[,O]of P.slice(0,L===4||L===5?9:6)){let k=Math.min(C,O),V=Math.max(C,O),j=k*1e3+V;if(T.has(j))continue;T.add(j);let it=L===4||L===5;p(k,V,{EA:L>=8?26e4:it?9e4:11e4,y:L>=8?.01:it?.02:.007,br:it?.42:.55})}}}let g=(T,C,L,P=9)=>{let O=[];for(let k=0;k<o;k++)if(C(k)){let V=rr(n[k],T);V<P&&O.push([V,k])}return O.sort((k,V)=>k[0]-V[0]).slice(0,L).map(k=>k[1])},m=Vx(i,t);m.forEach((T,C)=>{for(let L of g(T.p,P=>s[P]===T.g,3))for(let P of g(n[L],O=>s[O]===0&&r[O]!=="hub",4))p(L,P,{EA:22e4,y:0,F:T.F*.32*Math.sqrt(y),el:.045,mt:C,type:1})});for(let T of e.eng)for(let C of g(n[T],L=>s[L]===0&&r[L]!=="hub"&&n[L][1]<n[T][1]+.4,5))p(T,C,{EA:13e5,y:.012,br:.35,em:1});let _=new Set;for(let T=0;T<o;T++)if(s[T]!==0)for(let C of g(n[T],L=>s[L]!==s[T]&&s[L]<2&&r[L]!=="hub",s[T]===1?7:5,.85)){let L=Math.min(T,C)*1e3+Math.max(T,C);_.has(L)||(_.add(L),p(T,C,{EA:s[T]===1||s[C]===1?5e5:16e4,y:0,type:2}))}let E=d.length,x=1/1920,M=T=>Float64Array.from(d,T),v={B:e,n:o,nb:E,m:c,im:c.map(T=>1/T),rest:Float64Array.from(n.flat()),G:Uint8Array.from(s),tag:r,mt:m,bm:d,a:Uint16Array.from(d,T=>T.i),b:Uint16Array.from(d,T=>T.j),type:Uint8Array.from(d,T=>T.type),mtI:Int16Array.from(d,T=>T.mt),L0:M(T=>T.L),sc:y},b=new Float64Array(o);for(let T of d){let C=T.EA*(T.type||s[T.i]?1:y)/T.L;b[T.i]+=C,b[T.j]+=C}let A=.42/(x*x),w=Float64Array.from(b,(T,C)=>Math.min(1,A*c[C]/T));v.k=M(T=>T.EA*(T.type||s[T.i]?1:y)/T.L*Math.min(w[T.i],w[T.j]));let S=new Float64Array(o);v.c=M((T,C)=>{let L=1/(1/c[T.i]+1/c[T.j]),P=(T.type===2?.05:s[T.i]?.09:.055)*2*Math.sqrt(v.k[C]*L);return S[T.i]+=P,S[T.j]+=P,P});let R=Float64Array.from(S,(T,C)=>Math.min(1,.45*c[C]/x/T));d.forEach((T,C)=>{v.c[C]*=Math.min(R[T.i],R[T.j])}),v.Fy=M((T,C)=>T.type===1?T.F:T.type===2?1e12:T.EA*(s[T.i]?1:y)*T.y),v.br=M(T=>T.type===1?T.el:T.type===2?9:T.br*T.L);let D=[];for(let T=0;T<o;T++)D.push([T,T,1]);for(let[T,C]of e.edges){let L=rr(n[T],n[C]);L>.42?D.push([T,C,.67],[T,C,.33]):L>.16&&D.push([T,C,.5])}return v.sa=Uint16Array.from(D,T=>T[0]),v.sb=Uint16Array.from(D,T=>T[1]),v.sw=Float64Array.from(D,T=>T[2]),v.ns=D.length,v.tris=e.tris.map(([T,C,L])=>{let P=n[T],O=n[C].map((it,_t)=>it-P[_t]),k=n[L].map((it,_t)=>it-P[_t]),V=[O[1]*k[2]-O[2]*k[1],O[2]*k[0]-O[0]*k[2],O[0]*k[1]-O[1]*k[0]],j=[(P[0]+n[C][0]+n[L][0])/3,(P[1]+n[C][1]+n[L][1])/3-.45,(P[2]+n[C][2]+n[L][2])/3*.45];return s[T]===1&&(j[2]=(P[2]+n[C][2]+n[L][2])/3-n[e.eng[0]][2]-(n[e.eng[1]][2]-n[e.eng[0]][2])/2),V[0]*j[0]+V[1]*j[1]+V[2]*j[2]<0?[T,L,C]:[T,C,L]}),v.core=[...e.cab.floor.flat(),...e.cab.belt.flat(),...e.cab.sill.flat()],v.groups=an.map((T,C)=>{let L=[];return s.forEach((P,O)=>P===C&&r[O]!=="hub"&&L.push(O)),L}),v.wset=e.hub.map(T=>{let C=g(n[T],P=>s[P]===0&&r[P]!=="hub",14,1.25),L=Array.from({length:4},()=>new Float64Array(8));for(let P of C){let O=[1,...n[P]];for(let k=0;k<4;k++)for(let V=0;V<4;V++)L[k][V]+=O[k]*O[V]}for(let P=0;P<4;P++)L[P][P]+=1e-6,L[P][4+P]=1;for(let P=0;P<4;P++){let O=P;for(let V=P;V<4;V++)Math.abs(L[V][P])>Math.abs(L[O][P])&&(O=V);[L[P],L[O]]=[L[O],L[P]];let k=L[P][P];for(let V=0;V<8;V++)L[P][V]/=k;for(let V=0;V<4;V++)if(V!==P){let j=L[V][P];for(let it=0;it<8;it++)L[V][it]-=j*L[P][it]}}return{idx:C,inv:L.map(P=>[...P.slice(4)])}}),v.glass=(()=>{let T=e.cab,C=T.roof,L={glassF:[T.belt[0][0],T.belt[1][0],T.cowl,C[0][0],C[0][1],C[0][2]]};i.open?(L.glassB=[],L.glassL=[],L.glassR=[]):(L.glassB=[T.belt[0][3],T.belt[1][3],T.bulk,C[2][0],C[2][1],C[2][2]],L.glassL=[T.belt[1][0],T.belt[1][3],T.belt[1][1],C[0][2],C[1][2],C[2][2]],L.glassR=[T.belt[0][0],T.belt[0][3],T.belt[0][1],C[0][0],C[1][0],C[2][0]]);let P={};for(let O in L){P[O]=[];for(let k=0;k<L[O].length;k++)for(let V=k+1;V<L[O].length;V++)P[O].push([L[O][k],L[O][V],rr(n[L[O][k]],n[L[O][V]])])}return P})(),vh[i.id]=v}function or(i,t,e,n,s,r=3,o={}){let a=0,c=0,l=0,h=0,u=0,f=0,d=0;for(let g of i){let m=t[g],_=g*3;a+=m,c+=m*n[_],l+=m*n[_+1],h+=m*n[_+2],u+=m*e[_],f+=m*e[_+1],d+=m*e[_+2]}c/=a,l/=a,h/=a,u/=a,f/=a,d/=a;let p=[0,0,0,0,0,0,0,0,0];for(let g of i){let m=t[g],_=g*3,E=m*(n[_]-c),x=m*(n[_+1]-l),M=m*(n[_+2]-h),v=e[_]-u,b=e[_+1]-f,A=e[_+2]-d;p[0]+=E*v,p[1]+=E*b,p[2]+=E*A,p[3]+=x*v,p[4]+=x*b,p[5]+=x*A,p[6]+=M*v,p[7]+=M*b,p[8]+=M*A}let y;for(let g=0;g<=r;g++){let[m,_,E,x]=s;if(y=[1-2*(_*_+E*E),2*(m*_-E*x),2*(m*E+_*x),2*(m*_+E*x),1-2*(m*m+E*E),2*(_*E-m*x),2*(m*E-_*x),2*(_*E+m*x),1-2*(m*m+_*_)],g===r)break;let M=0,v=0,b=0,A=1e-9;for(let j=0;j<3;j++){let it=y[j],_t=y[3+j],ft=y[6+j],K=p[j],st=p[3+j],mt=p[6+j];M+=_t*mt-ft*st,v+=ft*K-it*mt,b+=it*st-_t*K,A+=it*K+_t*st+ft*mt}A=Math.abs(A),M/=A,v/=A,b/=A;let w=Math.hypot(M,v,b);if(w<1e-9)continue;let S=Math.sin(w/2)/w,R=Math.cos(w/2),D=M*S,T=v*S,C=b*S,L=R*m+D*x+T*E-C*_,P=R*_-D*E+T*x+C*m,O=R*E+D*_-T*m+C*x,k=R*x-D*m-T*_-C*E,V=1/Math.hypot(L,P,O,k);s[0]=L*V,s[1]=P*V,s[2]=O*V,s[3]=k*V}return o.c=[c,l,h],o.r=[u,f,d],o.R=y,o.M=a,o}var Of=.25,Mh=.72,Bf=.6,Wx=.65,Xx=.15,ga=class{constructor(t,e){let n=this.T=Gx(t,e);this.n=n.n,this.x=new Float64Array(n.n*3),this.v=new Float64Array(n.n*3),this.f=new Float64Array(n.n*3),this.ext=new Float64Array(n.n*3),this.L=new Float64Array(n.nb),this.acc=new Float64Array(n.nb),this.dead=new Uint8Array(n.nb),this.list=new Uint16Array(n.nb),this.frozen=new Uint8Array(10),this.mBroken=new Uint8Array(n.mt.length),this.mLeft=new Uint16Array(n.mt.length),this.heal()}heal(){let t=this.T;this.L.set(t.L0),this.acc.fill(0),this.dead.fill(0),this.frozen.fill(0),this.mBroken.fill(0),this.mLeft.fill(0);for(let e of t.mtI)e>=0&&this.mLeft[e]++;this.broken=0,this.plastic=0,this.relist(),this.log=[]}relist(){let t=0,e=this.T,n=this.deg||(this.deg=new Uint8Array(e.n));n.fill(0);for(let s=0;s<e.nb;s++)!this.dead[s]&&!(e.type[s]===0&&this.frozen[e.G[e.a[s]]])&&(this.list[t++]=s,e.type[s]===0&&(n[e.a[s]]=Math.min(200,n[e.a[s]]+1),n[e.b[s]]=Math.min(200,n[e.b[s]]+1)));this.nl=t,this.dirty=!1}kill(t){if(this.dead[t])return;this.dead[t]=1,this.dirty=!0;let e=this.T.mtI[t];e>=0?--this.mLeft[e]<=0&&!this.mBroken[e]&&(this.mBroken[e]=1,this.log.push(e)):this.T.type[t]===0&&this.broken++}place(t,e,n,s,r){let o=this.T.rest;for(let a=0;a<this.n;a++){let c=a*3,l=o[c]-n[0],h=o[c+1]-n[1],u=o[c+2]-n[2],f=e[0]*l+e[1]*h+e[2]*u,d=e[3]*l+e[4]*h+e[5]*u,p=e[6]*l+e[7]*h+e[8]*u;this.x[c]=t[0]+f,this.x[c+1]=t[1]+d,this.x[c+2]=t[2]+p,this.v[c]=s[0]+r[1]*p-r[2]*d,this.v[c+1]=s[1]+r[2]*f-r[0]*p,this.v[c+2]=s[2]+r[0]*d-r[1]*f}}beams(t){let{x:e,v:n,f:s,L:r,acc:o,list:a,nl:c}=this,l=this.T,{a:h,b:u,k:f,c:d,Fy:p,br:y,L0:g,type:m,im:_,n:E}=l,x=this.ext;s.set(x);for(let v=0;v<c;v++){let b=a[v],A=h[b]*3,w=u[b]*3,S=e[w]-e[A],R=e[w+1]-e[A+1],D=e[w+2]-e[A+2],T=Math.sqrt(S*S+R*R+D*D)+1e-9,C=m[b],L;if(C===2){let j=g[b]*.72;if(T>=j)continue;L=f[b]*(T-j),(n[w]-n[A])*S+(n[w+1]-n[A+1])*R+(n[w+2]-n[A+2])*D>0&&(L*=Of)}else{let j=T-r[b];L=f[b]*j;let it=p[b];if(C===0&&(L>it*Mh||L<-it*Mh)){let _t=o[b]/y[b],ft=Math.abs((n[w]-n[A])*S+(n[w+1]-n[A+1])*R+(n[w+2]-n[A+2])*D)/(T*T);it*=Mh*(_t<.5?1+Bf*_t*2:(1+Bf)*(1-Wx*(_t<1?_t*2-1:1)))*(1+Xx*Math.min(1,ft/40))}if(L>it){let _t=j-it/f[b];if(r[b]+=_t,o[b]+=_t,L=it,this.plastic++,o[b]>y[b]){this.kill(b);continue}}else if(L<-it){let _t=g[b]*.22;if(r[b]>_t){let ft=Math.min(-j-it/f[b],r[b]-_t);if(r[b]-=ft,o[b]+=ft*.35,L=-it,this.plastic++,C===1&&o[b]>y[b]*2.2){this.kill(b);continue}}else C===0&&(n[w]-n[A])*S+(n[w+1]-n[A+1])*R+(n[w+2]-n[A+2])*D>0&&(L=Math.min(-it,L*Of))}}let P=1/T;L+=d[b]*((n[w]-n[A])*S+(n[w+1]-n[A+1])*R+(n[w+2]-n[A+2])*D)*P,L*=P;let O=L*S,k=L*R,V=L*D;s[A]+=O,s[A+1]+=k,s[A+2]+=V,s[w]-=O,s[w+1]-=k,s[w+2]-=V}let M=9.81*t;for(let v=0,b=0;v<E;v++,b+=3){let A=_[v]*t;n[b]+=s[b]*A,n[b+1]+=s[b+1]*A-M,n[b+2]+=s[b+2]*A}}move(t){let{x:e,v:n}=this,s=this.n*3,r=this.anyFrozen,o=this.T.G;if(r)for(let a=0;a<this.n;a++)this.frozen[o[a]]&&(n[a*3]=n[a*3+1]=n[a*3+2]=0);for(let a=0;a<s;a++)e[a]+=n[a]*t}};function ri(i){let[t,e,n]=i.size,s=i.wb/2+i.fo,r=s-t,o=e/2,a=i.corner,c=i.corner*.75,l=i.bulge,h=i.bulge*.5,[u,f,d,p]=i.cab,y=(s+r)/2,g=(C,L,P)=>C+(L-C)*P,m=C=>Math.min(1,Math.max(0,C)),_=C=>o*(1-.07*Math.pow(Math.abs(C-y)/(t/2),3)),E=s-l-a,x=r+h+c,M=C=>{let L=_(C);if(C>E){let P=Math.min(a,C-E);L=_(E)-a+Math.sqrt(Math.max(0,a*a-P*P))}else if(C<x){let P=Math.min(c,x-C);L=_(x)-c+Math.sqrt(Math.max(0,c*c-P*P))}return L},v=_(E)-a,b=_(x)-c,A=C=>s-l*Math.min(1,(C/v)**2),w=C=>r+h*Math.min(1,(C/b)**2),S=C=>C*C*(3-2*C),R=C=>{let[L,P,O,k]=i.sh;if(C>=u){let V=m((s-C)/(s-u));return g(L,P,Math.pow(V,.62))}return C>=p?g(P,O,S(m((u-C)/(u-p)))):g(O,k,m((p-C)/(p-r)))},D=C=>{if(C>u||C<p)return 0;let L=R(C);return C>f?g(L,n,(u-C)/(u-f)):C<d?g(n,L,(d-C)/(d-p)):n};return{L:t,W:e,H:n,hw:o,zF:s,zR:r,zcF:E,zcR:x,wf:v,wr:b,rF:a,rR:c,halfW:M,frontZ:A,rearZ:w,shoulder:R,roof:D,top:C=>i.open?R(C):Math.max(R(C),D(C)),zAF:i.wb/2,zAR:-i.wb/2}}var Ge=(i,t,e)=>i<t?t:i>e?e:i,Hf=[0,0,0],qx=.56,bh=170,Yx=62;function $r(i){let t=i.size[1]/2-.34,e=i.wb/2-i.wr-.34;return[[t,e],[-t,e],[t,-e],[-t,-e]]}var ar=class{constructor(t){this.v=t,this.at=$r(t.spec),this.reset()}reset(){this.on=!1,this.f=[0,0,0,0],this.push=0,this.hold=0,this.land=0,this.alt=0}toggle(){let t=this.v;return this.on=!this.on,this.land=0,this.on&&(t.sleep=!1,t.reverse=!1,this.hold=t.pos[1]+(this.alt<1?1.6:0)),this.on}get level(){return(this.f[0]+this.f[1]+this.f[2]+this.f[3])/(this.v.m*9.81)}ground(t,e,n,s){let r=t.height(e,s);for(let o of this.v.near?.boxes||[]){let a=o.y+o.hy;if(a<=r||n<a-.35)continue;let c=e-o.x,l=s-o.z;Math.abs(c*o.c-l*o.s)<o.hx&&Math.abs(c*o.s+l*o.c)<o.hz&&(r=a)}return r}step(t,e){let n=this.v,s=n.spec,r=n.m,o=9.81,a=n.R,c=n.v,l=n.w,h=n.input,u=n.soft.T.wset,f=n.pos;if(this.alt=Math.max(0,f[1]-n.com[1]-this.ground(e,f[0],f[1],f[2])),n.air>2){let x=n.soft.ext,M=n.soft.T,[v,b,A]=s.size,w=n.speed,S=[0,1,2].map(L=>c[0]*a[L]+c[1]*a[3+L]+c[2]*a[6+L]),R=.6*w,D=-R*1*v*A*.7*S[0],T=-R*1.1*v*b*.75*S[1],C=[0,1,2].map(L=>(a[L*3]*D+a[L*3+1]*T)/r);for(let L=0;L<M.n;L++)if(M.G[L]<2){let P=L*3;x[P]+=C[0]*M.m[L],x[P+1]+=C[1]*M.m[L],x[P+2]+=C[2]*M.m[L]}}let d=[0,0,0,0],p=r*o*qx,y=0,g=0;if(this.on){let x=n.yaw,M=Math.sin(x),v=Math.cos(x),b=c[0]*M+c[2]*v,A=c[0]*v-c[2]*M,w=h.hand?1:0,S=h.down?1:0,R;w||S?(R=w*9-S*Ge(this.alt*1.1+.7,.8,8),this.hold=f[1]+c[1]*.8):R=Ge((this.hold-f[1])*1.4,-4,4);let D=Ge((R-c[1])*2.6,-6,8);f[1]>bh&&(D=Math.min(D,(bh-f[1])*.8-c[1]),this.hold=Math.min(this.hold,bh));let T=h.throttle?Ge((Yx-b)*.5,0,9):h.brake?Ge((-9-b)*.9,-9,4):Ge(-b*.35,-2.2,2.2),C=h.steer*(1.2-.85*Ge(b/40,0,1)),L=Ge(b*C-A*.9,-6.5,6.5),P=0,O=0,k=f[0]+c[0]*1.6;Math.abs(k)>e.hx-12&&(P=-Math.sign(k)*Ge((Math.abs(k)-e.hx+12)*.9,0,14));let V=f[2]+c[2]*1.6;Math.abs(V)>e.hz-12&&(O=-Math.sign(V)*Ge((Math.abs(V)-e.hz+12)*.9,0,14));let j=T*.32,it=M*j+v*L+P*.15,_t=Math.max(4,o+D),ft=v*j-M*L+O*.15,K=1/Math.hypot(it,_t,ft),st=[it*K,_t*K,ft*K],mt=[a[1],a[4],a[7]];if(P||O){let lt=n.soft.ext,xt=n.soft.T;for(let ut=0;ut<xt.n;ut++)xt.G[ut]<2&&(lt[ut*3]+=P*.85*xt.m[ut],lt[ut*3+2]+=O*.85*xt.m[ut])}let gt=[mt[1]*st[2]-mt[2]*st[1],mt[2]*st[0]-mt[0]*st[2],mt[0]*st[1]-mt[1]*st[0]],Et=[gt[0]*26-l[0]*8,(C-l[1])*5,gt[2]*26-l[2]*8],wt=lt=>Et[0]*a[lt]+Et[1]*a[3+lt]+Et[2]*a[6+lt],Q=Ge(wt(0),-9,9)/n.iI[0],tt=Ge(wt(1),-5,5)/n.iI[1],vt=Ge(wt(2),-11,11)/n.iI[2],Ct=mt[1]>.15?Ge(r*(it*mt[0]+_t*mt[1]+ft*mt[2]),0,p*4):0,B=0,Xt=0;for(let[lt,xt]of this.at)B+=lt*lt,Xt+=(xt-n.com[2])**2;this.at.forEach(([lt,xt],ut)=>{d[ut]=Ct/4-Q*(xt-n.com[2])/Xt+vt*lt/B}),g=tt/Xt,y=Ge(r*(T-j),-r*5.5,r*7),this.land=n.air<2&&!w&&Math.abs(c[1])<.5&&S?this.land+t:0,this.land>.4&&(this.on=!1,this.land=0,n.events.push({type:"landed"}))}let m=1-Math.exp(-t/.09),_=n.engine;this.push+=(y*_-this.push)*m*.7,Math.abs(this.push)<1&&(this.push=0);let E=1+.14*Ge(1-this.alt/1.5,0,1);for(let x=0;x<4;x++){let M=n.wheels[x],v=(M.attached?Ge((M.health-.15)/.6,0,1):0)*_,b=this.f[x]+=(Ge(d[x],0,p)*v-this.f[x])*m;if(b<1){this.on||(this.f[x]=0);continue}let[A,w]=this.at[x],S=n.toWorld(A,n.com[1]*.6,w,Hf),R=b*E,D=Ge(g*(w-n.com[2]),-.3*b,.3*b);n.spread(u[x],S[0],S[1],S[2],a[1]*R+a[0]*D,a[4]*R+a[3]*D,a[7]*R+a[6]*D)}if(this.push)for(let x of this.push>0?[2,3]:[0,1]){let M=n.toWorld(this.at[x][0],n.com[1],this.at[x][1],Hf),v=this.push/2*(n.wheels[x].attached?1:0);n.spread(u[x],M[0],M[1],M[2],a[2]*v,a[5]*v,a[8]*v)}}};var xa=(i,t,e)=>i<t?t:i>e?e:i,ya=class{constructor(t){this.v=t,this.reset()}reset(){this.t=0,this.cd=0,this.alt=0,this.state="idle"}ground(t,e,n,s){return ar.prototype.ground.call(this,t,e,n,s)}pull(t,e,n,s){let r=this.v,o=r.soft,a=o.T,c=o.ext,l=r.pos;for(let h=0;h<a.n;h++){let u=a.G[h];if(u>1&&r.panels[an[u]].state===2)continue;let f=h*3,d=a.m[h],p=t,y=e,g=n;if(s){let m=o.x[f]-l[0],_=o.x[f+1]-l[1],E=o.x[f+2]-l[2];p+=s[1]*E-s[2]*_,y+=s[2]*m-s[0]*E,g+=s[0]*_-s[1]*m}c[f]+=p*d,c[f+1]+=y*d,c[f+2]+=g*d}}},_a=class extends ya{constructor(){super(...arguments);Er(this,"kind","rocket");Er(this,"label","\u0422\u0443\u0440\u0431\u043E")}use(){let e=this.v;return e.engine<.15?"\u0414\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C \u0440\u0430\u0437\u0431\u0438\u0442: \u043D\u0443\u0436\u0435\u043D \u0440\u0435\u043C\u043E\u043D\u0442":this.cd>0?`\u0422\u0443\u0440\u0431\u043E \u043E\u0441\u0442\u044B\u0432\u0430\u0435\u0442: ${Math.ceil(this.cd)} \u0441`:(this.t=4,this.cd=12,e.sleep=!1,e.reverse=!1,"\u0422\u0423\u0420\u0411\u041E!")}get active(){return this.t>0}step(e){let n=this.v,s=n.R;this.cd=Math.max(0,this.cd-e),this.t=Math.max(0,this.t-e),n.input.brake>.1&&(this.t=0);let r=this.t>0?xa((78-n.fwd)*.6,0,13)*n.engine:0;r&&this.pull(s[2]*r,s[5]*r,s[8]*r)}},va=class extends ya{constructor(){super(...arguments);Er(this,"kind","frog");Er(this,"label","\u041F\u0440\u044B\u0436\u043E\u043A")}get active(){return this.state!=="idle"}get power(){let e=0;for(let n of this.v.wheels)e+=n.attached?xa(n.health,0,1)/4:0;return e*(.5+.5*this.v.engine)}use(){let e=this.v;return this.active||e.air>2||e.R[4]<.6?"":this.power<.3?"\u041B\u0430\u043F\u044B \u0441\u043B\u043E\u043C\u0430\u043D\u044B: \u043D\u0443\u0436\u0435\u043D \u0440\u0435\u043C\u043E\u043D\u0442":(this.state="push",this.t=0,this.up=17*Math.sqrt(this.power),this.go=xa(24-e.fwd,0,7),e.sleep=!1,e.reverse=!1,"\u041A\u0432\u0430-\u0430-\u0430!")}step(e,n){if(this.state==="idle")return;this.v.sleep=!1;let s=this.v,r=s.R,o=s.v,a=s.w,c=s.pos,l=9.81;if(this.t+=e,this.alt=Math.max(0,c[1]-s.com[1]-this.ground(n,c[0],c[1],c[2])),this.state==="push"){let p=this.go*100/this.up,y=Math.sin(s.yaw),g=Math.cos(s.yaw);this.pull(y*p,100+l,g*p),(o[1]>=this.up||this.t>.3)&&(this.state="air",s.events.push({type:"hop"}));return}let h=[-r[7],0,r[1]],u=[h[0]*30-a[0]*9,(s.input.steer*1.1-a[1])*4,h[2]*30-a[2]*9],f=0;o[1]<-1&&this.alt<3.5&&r[4]>.5&&(f=xa((o[1]*o[1]-1)/(2*Math.max(.04,this.alt-.06)),0,130)*Math.min(1,this.power*1.3)+l),this.pull(0,f,0,u),(this.t>7||this.t>.5&&(s.air<2||this.alt<.12&&Math.abs(o[1])<1.2))&&(this.state="idle",this.t=0,s.events.push({type:"hopped"}))}};var cr={a:.15,b:.48,c:.2,d:.5,e:.5,f:.15},Wi=9.81,he=(i,t,e)=>i<t?t:i>e?e:i,Sh=1.6,Eh=1.4,Zx=Sh*Eh,$x=[0,0,0],Jx=[0,1,0],wh=[0,0,0],Vf={hood:"\u043A\u0430\u043F\u043E\u0442",trunk:"\u0431\u0430\u0433\u0430\u0436\u043D\u0438\u043A",bumperF:"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0431\u0430\u043C\u043F\u0435\u0440",bumperR:"\u0437\u0430\u0434\u043D\u0438\u0439 \u0431\u0430\u043C\u043F\u0435\u0440",fenderL:"\u043B\u0435\u0432\u043E\u0435 \u043A\u0440\u044B\u043B\u043E",fenderR:"\u043F\u0440\u0430\u0432\u043E\u0435 \u043A\u0440\u044B\u043B\u043E",doorL:"\u043B\u0435\u0432\u0430\u044F \u0434\u0432\u0435\u0440\u044C",doorR:"\u043F\u0440\u0430\u0432\u0430\u044F \u0434\u0432\u0435\u0440\u044C"};var Xi=class{constructor(t){this.spec=t,this.shape=ri(t),this.soft=new ga(t,this.shape);let e=this.m=t.mass,[n,s,r]=t.size;this.com=[0,t.cg,t.cgz],this.iI=[12/(e*(r*r+n*n))/.92,12/(e*(s*s+n*n))/.92,12/(e*(s*s+r*r))/.92],this.pos=[0,0,0],this.q=[0,0,0,1],this.v=[0,0,0],this.w=[0,0,0],this.R=new Float64Array(9),this.I=new Float64Array(9),this.input={steer:0,throttle:0,brake:0,hand:0,down:0},this.assist=!0;let o=s/2-t.ww/2-.035,a=t.wb/2,c=a-t.cgz,l=a+t.cgz,h=e*Wi*l/t.wb/2,u=e*Wi*c/t.wb/2;this.wheels=[[o,a],[-o,a],[o,-a],[-o,-a]].map(([g,m],_)=>{let E=_<2?h:u,x=E/Wi*(2*Math.PI*t.freq)**2;return{i:_,x:g,z:m,N0:E,k:x,c:2*t.zeta*Math.sqrt(x*E/Wi),I:.9*(t.wr/.32)**3*(t.ww/.24)+.25,omega:0,spin:0,comp:0,steer:0,toe:0,camber:0,shift:[0,0,0],attached:!0,contact:!1,slip:0,slipSide:0,load:0,health:1,surf:null,cp:[0,0,0]}}),this.droop=t.travel*.5,this.bump=t.travel*.5,this.power=t.hp*735.5;let f=t.rpm*Math.PI/30;this.Tp=this.power/f,this.red=t.rpm*1.1;let d=Math.min(95,Math.cbrt(this.power/(.6*t.cda*1))*1.02),p=t.gears===1?d:16.5,y=this.red*Math.PI/30;this.ratios=Array.from({length:t.gears},(g,m)=>y*t.wr/(p*Math.pow(d/p,t.gears===1?0:m/(t.gears-1)))),this.revRatio=t.gears===1?this.ratios[0]:this.ratios[0]*1.05,this.vtop=d,this.buildPanels(),this.flight=t.fly?new ar(this):null,this.trick=t.trick==="rocket"?new _a(this):t.trick==="frog"?new va(this):null,this.events=[],this.reset(0,0,0,0)}buildPanels(){let t=this.shape,e=this.soft.T;this.radius=Math.hypot(t.L/2+.3,t.hw+.3,t.H/2),this.panels={};for(let n=2;n<10;n++)this.panels[an[n]]={name:an[n],g:n,state:0,mounts:e.mt.map((s,r)=>s.g===n?r:-1).filter(s=>s>=0),t:0};this.glass={glassF:{state:0},glassB:{state:0},glassL:{state:0},glassR:{state:0}}}repair(){this.soft.heal(),this.engine=1,this.trans=1,this.maxHit=0,this.brokenCount=0,this.active=0;for(let t in this.panels)this.panels[t].state=0,this.panels[t].t=0;for(let t in this.glass)this.glass[t].state=0;for(let t of this.wheels)t.attached=!0,t.toe=t.camber=0,t.shift=[0,0,0],t.health=1;this.damageVersion=(this.damageVersion||0)+1,this.reason="",(this.R[0]||this.R[2])&&this.sync()}sync(){this.updR(),this.soft.place(this.pos,this.R,this.com,this.v,this.w),this.soft.ext.fill(0),this.soft.anyFrozen=!1}frame(){let t=this.soft.T,e=this.soft.x,n=this.soft.v,s=t.m,r=or(t.core,s,t.rest,e,this.q,2,this.fr||(this.fr={}));this.updR();let o=this.R,a=this.com[0]-r.r[0],c=this.com[1]-r.r[1],l=this.com[2]-r.r[2],h=o[0]*a+o[1]*c+o[2]*l,u=o[3]*a+o[4]*c+o[5]*l,f=o[6]*a+o[7]*c+o[8]*l,d=0,p=0,y=0,g=0,m=0,_=0,E=0,x=0,M=0,v=0,b=0,A=0,w=0;for(let L of t.core){let P=s[L],O=L*3;g+=P,d+=P*n[O],p+=P*n[O+1],y+=P*n[O+2]}d/=g,p/=g,y/=g;for(let L of t.core){let P=s[L],O=L*3,k=e[O]-r.c[0],V=e[O+1]-r.c[1],j=e[O+2]-r.c[2],it=n[O]-d,_t=n[O+1]-p,ft=n[O+2]-y;m+=P*(V*ft-j*_t),_+=P*(j*it-k*ft),E+=P*(k*_t-V*it),x+=P*(V*V+j*j),M+=P*(k*k+j*j),v+=P*(k*k+V*V),b-=P*k*V,A-=P*k*j,w-=P*V*j}let S=M*v-w*w,R=A*w-b*v,D=b*w-M*A,T=1/(x*S+b*R+A*D),C=this.w;C[0]=T*(S*m+R*_+D*E),C[1]=T*(R*m+(x*v-A*A)*_+(b*A-x*w)*E),C[2]=T*(D*m+(b*A-x*w)*_+(x*M-b*b)*E),this.pos[0]=r.c[0]+h,this.pos[1]=r.c[1]+u,this.pos[2]=r.c[2]+f,this.v[0]=d+C[1]*f-C[2]*u,this.v[1]=p+C[2]*h-C[0]*f,this.v[2]=y+C[0]*u-C[1]*h}spread(t,e,n,s,r,o,a){let c=this.toLocal(e,n,s,wh),l=t.inv,h=l[0][0]+l[0][1]*c[0]+l[0][2]*c[1]+l[0][3]*c[2],u=l[1][0]+l[1][1]*c[0]+l[1][2]*c[1]+l[1][3]*c[2],f=l[2][0]+l[2][1]*c[0]+l[2][2]*c[1]+l[2][3]*c[2],d=l[3][0]+l[3][1]*c[0]+l[3][2]*c[1]+l[3][3]*c[2],p=this.soft.T.rest,y=this.soft.ext;for(let g of t.idx){let m=g*3,_=h+u*p[m]+f*p[m+1]+d*p[m+2];y[m]+=r*_,y[m+1]+=o*_,y[m+2]+=a*_}}reset(t,e,n,s){this.repair(),this.place(t,e,n,s)}place(t,e,n,s,r=!1){let o=this.soft,a=o.T,c=r?Array.from({length:a.n},(d,p)=>this.local(p,[0,0,0])):null,l=d=>a.G[d]>1&&this.panels[an[a.G[d]]].state===2,h=r?[o.x.slice(),o.v.slice(),o.anyFrozen]:null;this.q=[0,Math.sin(s/2),0,Math.cos(s/2)],this.v=[0,0,0],this.w=[0,0,0],this.updR();let u=this.com,f=this.R;this.pos=[t+f[2]*u[2],e+u[1]+.02,n+f[8]*u[2]];for(let d of this.wheels)d.omega=0,d.comp=0,d.steer=0;if(this.steer=0,this.thr=0,this.gear=1,this.shiftT=0,this.rpm=900,this.sleep=!1,this.idle=0,this.reverse=!1,this.air=0,this.flight?.reset(),this.trick?.reset(),this.sx=0,this.contactsN=0,this.cat=null,this.sync(),r){let d=0;for(let p=0;p<a.n;p++){let y=p*3;if(l(p)){for(let m=0;m<3;m++)o.x[y+m]=h[0][y+m],o.v[y+m]=h[1][y+m];continue}let g=this.toWorld(...c[p],wh);for(let m=0;m<3;m++)o.x[y+m]=g[m];o.deg[p]>2&&(d=Math.min(d,g[1]-e-.03))}if(d<0){this.pos[1]-=d;for(let p=0;p<a.n;p++)l(p)||(o.x[p*3+1]-=d)}o.anyFrozen=h[2],this.active=40}}updR(){let[t,e,n,s]=this.q,r=this.R;r[0]=1-2*(e*e+n*n),r[1]=2*(t*e-n*s),r[2]=2*(t*n+e*s),r[3]=2*(t*e+n*s),r[4]=1-2*(t*t+n*n),r[5]=2*(e*n-t*s),r[6]=2*(t*n-e*s),r[7]=2*(e*n+t*s),r[8]=1-2*(t*t+e*e);let[o,a,c]=this.iI,l=this.I;for(let h=0;h<3;h++)for(let u=0;u<3;u++)l[h*3+u]=r[h*3]*o*r[u*3]+r[h*3+1]*a*r[u*3+1]+r[h*3+2]*c*r[u*3+2]}toWorld(t,e,n,s){let r=this.R,o=this.com,a=t-o[0],c=e-o[1],l=n-o[2];return s[0]=r[0]*a+r[1]*c+r[2]*l+this.pos[0],s[1]=r[3]*a+r[4]*c+r[5]*l+this.pos[1],s[2]=r[6]*a+r[7]*c+r[8]*l+this.pos[2],s}toLocal(t,e,n,s){let r=this.R,o=t-this.pos[0],a=e-this.pos[1],c=n-this.pos[2];return s[0]=r[0]*o+r[3]*a+r[6]*c+this.com[0],s[1]=r[1]*o+r[4]*a+r[7]*c+this.com[1],s[2]=r[2]*o+r[5]*a+r[8]*c+this.com[2],s}impulse(t,e,n,s,r,o){let a=this.v,c=this.w,l=this.I,h=1/this.m;a[0]+=t*h,a[1]+=e*h,a[2]+=n*h;let u=r*n-o*e,f=o*t-s*n,d=s*e-r*t;c[0]+=l[0]*u+l[1]*f+l[2]*d,c[1]+=l[3]*u+l[4]*f+l[5]*d,c[2]+=l[6]*u+l[7]*f+l[8]*d}get speed(){return Math.hypot(this.v[0],this.v[1],this.v[2])}get fwd(){return this.v[0]*this.R[2]+this.v[1]*this.R[5]+this.v[2]*this.R[8]}get yaw(){return Math.atan2(this.R[2],this.R[8])}get slipAngle(){let t=this.v[0]*this.R[0]+this.v[1]*this.R[3]+this.v[2]*this.R[6];return Math.atan2(t,Math.abs(this.fwd))}engineTorque(t){let e=this.spec;if(e.engine==="ev"){let r=Math.max(t,1)*Math.PI/30;return Math.min(this.Tp*2.6,this.power/r)}let n=he(t/e.rpm,.15,1.2),s=(n-.65)/.35;return this.Tp*(1.15-.15*s*s)*(t>this.red?0:1)}drivetrain(t){let e=this.spec,n=this.input,s=this.wheels,r=this.fwd,o=Math.abs(r),a=e.lock*Math.PI/180,c=a*(.16+.84/(1+(o/15)**2)),l=r>4?this.slipAngle:0,h=n.steer*l<0,u=Math.abs(l),f=he((r-4)/6,0,1),d=n.steer*c*(1+Math.min(1,u*1.4));this.assist&&h&&(d*=he(1-(u-cr.a)/cr.b,0,1));let p=he(d+l*(this.assist?1:.3)*f-(this.assist?this.w[1]*cr.c*f*he((u-.12)*5,0,1):0),-a,a);this.steer+=he(p-this.steer,-4.2*t,4.2*t);let y=Math.tan(this.steer),g=Math.abs(s[0].x)*2,m=e.wb;s[0].steer=Math.atan(y/(1-y*g/2/m))+s[0].toe,s[1].steer=Math.atan(y/(1+y*g/2/m))+s[1].toe,s[2].steer=s[2].toe,s[3].steer=s[3].toe,Math.abs(this.steer)>.7&&(s[0].steer=this.steer+s[0].toe,s[1].steer=this.steer+s[1].toe);let _=n.throttle,E=n.brake;this.reverse?n.throttle>.05&&r>-.6?this.reverse=!1:(_=n.brake*he(1-(o-9)/4,0,1),E=n.throttle):n.brake>.05&&r<.6&&n.throttle<.05&&!this.cat&&(this.reverse=!0,_=0),this.reverse&&n.brake<.05&&n.throttle<.05&&o<.3&&(this.reverse=!1);let x=this.reverse?1.8:6;this.thr+=he(_-this.thr,-10*t,x*t);let M=e.drive==="RWD"?[2,3]:e.drive==="FWD"?[0,1]:[0,1,2,3],v=M.filter(P=>s[P].attached),b=0;for(let P of v)b+=s[P].omega;b=v.length?b/v.length:0;let A=this.reverse?-this.revRatio:this.ratios[this.gear-1],w=Math.abs(b*A)*30/Math.PI,S=e.engine==="ev"?0:950+this.thr*e.rpm*.42,R=Math.max(w,S);if(this.rpm+=(Math.min(R,this.red*1.02)-this.rpm)*Math.min(1,t*14),this.shiftT>0&&(this.shiftT-=t),this.sinceShift=(this.sinceShift||0)+t,!this.reverse&&e.gears>1&&this.sinceShift>.45){let P=o/e.wr*30/Math.PI;w>e.rpm*(.62+.4*this.thr)&&this.gear<e.gears&&P*this.ratios[this.gear]>e.rpm*.28?(this.gear++,this.shiftT=.14,this.sinceShift=0):this.gear>1&&Math.max(w,P*this.ratios[this.gear-1])*this.ratios[this.gear-2]/this.ratios[this.gear-1]<e.rpm*(.5+.28*this.thr)&&(this.gear--,this.shiftT=.1,this.sinceShift=0)}this.reverse&&(this.gear=1);let D=this.engine*this.trans,T=0;v.length&&this.shiftT<=0&&(T=this.thr*this.engineTorque(R)*D*A*.88,!n.throttle&&!this.reverse&&(T-=Math.sign(b)*this.Tp*.1*Math.abs(A)*he(Math.abs(b)/10,0,1)*.6));for(let P of s)P.T=0,P.B=0;let C=e.drive==="AWD"?v.some(P=>P<2)&&v.some(P=>P>1)?[.4,.6]:[1,1]:[1,1];for(let P of[[0,1],[2,3]]){let O=P.filter(V=>v.includes(V)),k=C[P[0]?1:0];for(let V of O)s[V].T=T*k/O.length;if(O.length===2){let V=he((s[P[0]].omega-s[P[1]].omega)*(e.off>1||e.lock>45?130:70),-900,900);s[P[0]].T-=V,s[P[1]].T+=V}}if(e.drive==="AWD"&&v.length===4){let P=he((s[0].omega+s[1].omega-s[2].omega-s[3].omega)*30,-700,700);s[0].T-=P,s[1].T-=P,s[2].T+=P,s[3].T+=P}let L=this.m*Wi*1.25*e.wr;if(s[0].B=s[1].B=E*L*.32,s[2].B=s[3].B=E*L*.18,n.hand?(s[2].B=s[3].B=this.m*Wi*e.wr*.8,s[2].hand=s[3].hand=!0,e.drive!=="FWD"&&(s[2].T=s[3].T=0)):s[2].hand=s[3].hand=!1,this.assist&&!n.hand&&r>3){let P=this.slipAngle,O=he((Math.abs(P)-cr.d)*3,0,1);O>0&&P*this.w[1]<0&&(s[P<0?1:0].B+=O*L*.45)}if(this.parked)for(let P of s)P.B=L*.3;if(this.assist)for(let P of v){let O=s[P],k=(O.surf?.off?2:1)*(e.drive==="RWD"?he(.15+Math.abs(n.steer)*.35+Math.min(.25,Math.abs(this.slipAngle))-Math.max(0,Math.abs(this.slipAngle)-cr.e)*1.5,cr.f,1):.2+Math.min(.4,Math.abs(this.slipAngle)));O.contact&&O.T*O.sx>0&&Math.abs(O.sx)>k&&(O.T*=he(1-(Math.abs(O.sx)-k)*3,.05,1))}}forces(t,e){if(this.sleep||this.rail)return;let n=this.flight;if(this.frame(),n?.on){let M=this.input;this.input={...M,throttle:0,brake:0,hand:0,steer:M.steer*.4},this.drivetrain(t),this.input=M,this.reverse=!1}else this.drivetrain(t);let s=this.soft.ext,r=this.soft.T.wset;s.fill(0);let o=this.spec,a=this.R,c=this.wheels,l=this.v,h=this.w,u=0,f=[0,0,0],d=a[1],p=a[4],y=a[7];for(let M of c){if(!M.attached){M.contact=!1,M.load=0,M.slip=0,u++;continue}let v=this.toWorld(M.x+M.shift[0],0,M.z+M.shift[2],$x),b=-9;if(M.contact=!1,M.roof=!1,p>.3&&(b=(e.height(v[0],v[2])-v[1])/p,b=(e.height(v[0]+d*b,v[2]+y*b)-v[1])/p,n||this.trick)){let A=((n||this.trick).ground(e,v[0],v[1]+.3,v[2])-v[1])/p;A>b+.05&&(b=A,M.roof=!0)}b<-this.droop?M.compT=-this.droop:(M.contact=!0,M.compT=Math.min(b,this.bump+.1)),M.compV=(M.compT-M.comp)/t,M.comp+=he(M.compT-M.comp,-3.5*t,60*t),M.cp[0]=v[0]+d*M.comp,M.cp[1]=v[1]+p*M.comp,M.cp[2]=v[2]+y*M.comp,M.x_=b}for(let M=0;M<4;M++){let v=c[M];if(!v.attached)continue;if(!v.contact){u++,v.load=0,v.slip=0,v.sx=0;let nt=Math.min(Math.abs(v.omega),v.B*t/v.I);v.omega+=v.T*t/v.I,v.omega-=Math.sign(v.omega)*nt,v.omega=he(v.omega,-260,260),v.spin+=v.omega*t,v.surf=null;continue}let b=v.cp[0],A=v.cp[1],w=v.cp[2],S=v.roof?[0,1,0]:e.normal(b,w,Jx),R=S[0],D=S[1],T=S[2],C=b-this.pos[0],L=A-this.pos[1],P=w-this.pos[2],O=l[0]+h[1]*P-h[2]*L,k=l[1]+h[2]*C-h[0]*P,V=l[2]+h[0]*L-h[1]*C,j=O*R+k*D+V*T,it=v.comp,_t=v.k*(.4+.6*v.health),ft=it<0?v.N0*(1+it/this.droop):v.N0+_t*it;it>this.bump&&(ft+=_t*7*(it-this.bump)),ft+=he(-j*v.c*(j>0?1.15:.85),-v.N0*2.5,v.N0*5);let K=c[M^1];K.contact&&K.attached&&(ft+=o.arb*v.k*(it-K.comp)),ft=he(ft,0,v.N0*9),v.load=ft;let st=e.surface(b,w);v.surf=st;let mt=Math.cos(v.steer),gt=Math.sin(v.steer),Et=a[0]*gt+a[2]*mt,wt=a[3]*gt+a[5]*mt,Q=a[6]*gt+a[8]*mt,tt=Et*R+wt*D+Q*T;Et-=tt*R,wt-=tt*D,Q-=tt*T;let vt=1/(Math.hypot(Et,wt,Q)+1e-9);Et*=vt,wt*=vt,Q*=vt;let Ct=D*Q-T*wt,B=T*Et-R*Q,Xt=R*wt-D*Et,lt=O*Et+k*wt+V*Q,xt=O*Ct+k*B+V*Xt,ut=Math.max(Math.abs(lt),3+2*he(1-this.speed/3,0,1)),St=o.wr,Tt=(M<2?o.grip:o.gripRear)*st.mu*(st.off?o.off:1)*he(1.06-.06*ft/v.N0,.72,1.06)*(.65+.35*v.health),N=st.off?1.9:1,I=.09*N,q=.13*N,ht=-xt/ut/q,dt=nt=>{let z=(nt*St-lt)/ut/I,rt=Math.hypot(z,ht)+1e-6;return Tt*ft*Math.sin(Eh*Math.atan(Sh*rt))/rt},yt=Tt*ft*Zx/(I*ut)*St,kt=v.I+t*St*yt,At=dt(v.omega)*((v.omega*St-lt)/ut/I),It=v.omega+t*(v.T-At*St)/kt,Kt=v.B;this.assist&&!v.hand&&Kt>0&&(lt-It*St)/ut>.13&&lt>3&&(Kt*=.12),Kt+=st.roll*ft*St+(1-v.health)*v.N0*.12*St;let bt=t*Kt/kt;It=Math.abs(It)<=bt?0:It-Math.sign(It)*bt,v.omega=he(It,-260,260),v.spin+=v.omega*t;let Dt=(v.omega*St-lt)/ut/I,F=Math.hypot(Dt,ht)+1e-6,G=Tt*ft*Math.sin(Eh*Math.atan(Sh*F))/F,X=G*Dt,et=G*ht;v.sx=Dt*I,v.slip=he((F-1.6)/4,0,1)*he(Math.hypot(v.omega*St-lt,xt)/4,0,1),v.slipSide=xt,this.spread(r[M],b,A,w,R*ft,D*ft,T*ft);let Y=.32*o.cg;this.spread(r[M],b+d*Y,A+p*Y,w+y*Y,Et*X+Ct*et,wt*X+B*et,Q*X+Xt*et)}this.air=u,n?.step(t,e),this.trick?.step(t,e);let g=this.speed,m=.6*o.cda*g;if(f[0]-=l[0]*m,f[1]-=l[1]*m,f[2]-=l[2]*m,u<3){let M=.6*o.df*g*g;f[0]-=d*M,f[1]-=p*M,f[2]-=y*M}if(this.cat){let M=this.cat;if(M.t-=t,M.t<=0||this.input.brake>.1||this.input.hand)this.cat=null;else{let v=he((M.v-(l[0]*M.x+l[2]*M.z))*5,0,8)*this.m;f[0]+=M.x*v,f[2]+=M.z*v}}let _=this.soft.T,E=1/this.m;for(let M=0;M<_.n;M++){if(_.G[M]>1)continue;let v=M*3,b=_.m[M]*E;s[v]+=f[0]*b,s[v+1]+=f[1]*b,s[v+2]+=f[2]*b}{let M=this.freeG||(this.freeG=new Uint8Array(10));for(let Q=2;Q<10;Q++)M[Q]=this.panels[an[Q]].state;let v=this.soft.x,b=this.soft.v,A=1-Math.exp(-9*t),w=this.pos,S=0,R=0,D=0,T=0,C=0,L=0,P=0,O=1e-6,k=1e-6,V=1e-6,j=0,it=0,_t=0;for(let Q=0;Q<_.n;Q++){if(M[_.G[Q]])continue;let tt=Q*3,vt=v[tt]-w[0],Ct=v[tt+1]-w[1],B=v[tt+2]-w[2],Xt=A*(b[tt]-l[0]-h[1]*B+h[2]*Ct),lt=A*(b[tt+1]-l[1]-h[2]*vt+h[0]*B),xt=A*(b[tt+2]-l[2]-h[0]*Ct+h[1]*vt),ut=_.m[Q];b[tt]-=Xt,b[tt+1]-=lt,b[tt+2]-=xt,P+=ut,S+=ut*Xt,R+=ut*lt,D+=ut*xt,T+=ut*(Ct*xt-B*lt),C+=ut*(B*Xt-vt*xt),L+=ut*(vt*lt-Ct*Xt),O+=ut*(Ct*Ct+B*B),k+=ut*(vt*vt+B*B),V+=ut*(vt*vt+Ct*Ct),j-=ut*vt*Ct,it-=ut*vt*B,_t-=ut*Ct*B}S/=P,R/=P,D/=P;let ft=k*V-_t*_t,K=it*_t-j*V,st=j*_t-k*it,mt=1/(O*ft+j*K+it*st),gt=mt*(ft*T+K*C+st*L),Et=mt*(K*T+(O*V-it*it)*C+(j*it-O*_t)*L),wt=mt*(st*T+(j*it-O*_t)*C+(O*k-j*j)*L);for(let Q=0;Q<_.n;Q++){if(M[_.G[Q]])continue;let tt=Q*3,vt=v[tt]-w[0],Ct=v[tt+1]-w[1],B=v[tt+2]-w[2];b[tt]+=S+Et*B-wt*Ct,b[tt+1]+=R+wt*vt-gt*B,b[tt+2]+=D+gt*Ct-Et*vt}}let x=this.fwd;if(this.panels.hood.state===1&&x>8&&this.soft.mBroken[this.hoodLatch??(this.hoodLatch=_.mt.findIndex(M=>M.g===2&&M.kind==="\u0437\u0430\u043C\u043E\u043A"))]){let M=.36*x*x/_.groups[2].length;for(let v of _.groups[2])s[v*3]+=d*M,s[v*3+1]+=p*M,s[v*3+2]+=y*M}}local(t,e){let n=this.soft.x,s=t*3;return this.toLocal(n[s],n[s+1],n[s+2],e)}assess(t){let e=this.soft,n=e.T;if(e.dirty&&e.relist(),e.log.length){for(let d of e.log){let p=this.panels[an[n.mt[d].g]],y=p.mounts.filter(m=>!e.mBroken[m]).length,g=y?1:2;if(g>p.state&&(p.state=g,this.events.push({type:"panel",panel:p.name,state:g}),this.damageVersion++,g===2)){for(let m=0;m<n.nb;m++)n.type[m]&&(n.G[n.a[m]]===p.g||n.G[n.b[m]]===p.g)&&(e.dead[m]=1);e.relist(),p.name.startsWith("door")&&this.breakGlass(p.name==="doorL"?"glassL":"glassR",3)}}e.log.length=0}for(let d in this.panels){let p=this.panels[d];if(p.state===2&&!e.frozen[p.g]&&(p.t+=t,p.t>1.2)){let y=0;for(let g of n.groups[p.g])y=Math.max(y,Math.abs(e.v[g*3])+Math.abs(e.v[g*3+1])+Math.abs(e.v[g*3+2]));(y<.35||p.t>14)&&(e.frozen[p.g]=1,e.anyFrozen=!0,e.relist())}}if(e.plastic===this.lastPl){this.active>0&&this.active--;return}this.lastPl=e.plastic,this.active=40;for(let d of this.wheels)if(d.attached){let p=n.B.hub[d.i],y=p*3,g=this.local(p,wh),m=g[0]-n.rest[y],_=g[2]-n.rest[y+2];Math.hypot(m,_)>.02&&(d.shift=[he(m,-.45,.45),0,he(_,-.45,.45)],Math.hypot(m,(g[1]-n.rest[y+1])*.6,_)>.44&&(d.attached=!1,this.damageVersion++,this.events.push({type:"wheel",i:d.i})))}if((this.asT=(this.asT||0)+1)%3)return;let s=[0,0,0],r=n.rest,o=0;for(let d=0;d<n.n;d++){let p=n.G[d];if(p>1&&this.panels[an[p]].state||e.deg[d]<5)continue;this.local(d,s);let y=d*3;o=Math.max(o,Math.hypot(s[0]-r[y],s[1]-r[y+1],s[2]-r[y+2]))}o>.025&&(this.maxHit=Math.max(this.maxHit,o)),this.brokenCount=e.broken;for(let d in this.glass){let p=this.glass[d];if(p.state>=3)continue;let y=0;for(let[m,_,E]of n.glass[d]){let x=m*3,M=_*3,v=e.x;y=Math.max(y,Math.abs(Math.hypot(v[x]-v[M],v[x+1]-v[M+1],v[x+2]-v[M+2])-E)/E)}let g=y>.1?3:y>.045?2:y>.02?1:0;g>p.state&&this.breakGlass(d,g)}let a=0;for(let d of n.B.eng)this.local(d,s),a+=Math.hypot(s[0]-r[d*3],s[1]-r[d*3+1],s[2]-r[d*3+2])/n.B.eng.length;let c=this.spec,l=1-he((a-.07)/.42,0,1),h=0,u=c.engine==="mid"||c.drive==="RWD"?[2,3]:[0,1];for(let d of u)this.local(n.B.hub[d],s),h=Math.max(h,Math.abs(s[2]-r[n.B.hub[d]*3+2]));let f=1-he((h-.08)/.4,0,.9);if(l<this.engine-.004&&(this.engine=l,this.damageVersion++),f<this.trans-.004&&(this.trans=f,this.damageVersion++),this.engine*this.trans<.97){let d=1-this.engine,p=1-this.trans;this.reason=`\u0422\u044F\u0433\u0430 \u2212${Math.round((1-this.engine*this.trans)*100)}%: ${d>=p?c.engine==="ev"?"\u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430 \u0431\u0430\u0442\u0430\u0440\u0435\u044F":"\u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C \u0441\u043E\u0440\u0432\u0430\u043D \u0441 \u043E\u043F\u043E\u0440":"\u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430 \u0442\u0440\u0430\u043D\u0441\u043C\u0438\u0441\u0441\u0438\u044F"}`}this.wheels.forEach((d,p)=>{if(!d.attached)return;let y=n.B.hub[p],g=y*3;this.local(y,s);let m=s[0]-r[g],_=s[1]-r[g+1],E=s[2]-r[g+2],x=Math.hypot(m,_*.6,E),M=Math.sign(d.x);if(x<.02)return;d.shift=[he(m,-.45,.45),0,he(E,-.45,.45)],d.toe=he(m*.55-E*M*.75,-.5,.5),d.camber=he(-m*1.8,-.6,.6);let v=1-he((x-.03)/.33,0,1);v<d.health-.004&&(d.health=v,this.damageVersion++),x>.44&&(d.attached=!1,this.damageVersion++,this.events.push({type:"wheel",i:p}))})}breakGlass(t,e){let n=this.glass[t];!n||n.state>=e||this.spec.open&&t!=="glassF"||(n.state=e,this.damageVersion++,this.events.push({type:"glass",glass:t,state:e}))}};var Kx=(i,t,e)=>i<t?t:i>e?e:i,Si=1/120,Wf=Si/4,Qx=[0,1,0],Th=[0,0,0],Ma={n:[0,0,0]},jx=[[1,0],[-1,0],[.7,.7],[-.7,.7],[.7,-.5],[-.7,-.5]];function wa(i,t,e,n,s,r){let o=0;for(let a of t.boxes){let c=e-a.x,l=s-a.z,h=c*a.c-l*a.s,u=c*a.s+l*a.c,f=a.hx-Math.abs(h),d=a.hz-Math.abs(u);if(f<=0||d<=0)continue;let p=a.hy-Math.abs(n-a.y);if(p<=0)continue;let y=1e9,g=0,m=0,_=0;a.skip!=="x"&&f<y&&(y=f,g=Math.sign(h)*a.c,_=-Math.sign(h)*a.s),a.skip!=="z"&&d<y&&(y=d,g=Math.sign(u)*a.s,_=Math.sign(u)*a.c),n>a.y&&p<y&&(y=p,g=_=0,m=1),y>o&&(o=y,r.n[0]=g,r.n[1]=m,r.n[2]=_,r.kind=a.kind)}for(let a of t.cyls){let c=e-a.x,l=s-a.z,h=Math.hypot(c,l);if(h>=a.r||n>a.y0+a.h)continue;let u=a.r-h,f=a.y0+a.h-n;if(f<u)f>o&&(o=f,r.n[0]=r.n[2]=0,r.n[1]=1,r.kind=a.kind);else if(u>o){o=u;let d=1/(h+1e-6);r.n[0]=c*d,r.n[1]=0,r.n[2]=l*d,r.kind=a.kind}}for(let a of t.spheres){let c=e-a.x,l=n-a.y,h=s-a.z,u=Math.hypot(c,l,h);if(u>=a.r)continue;let f=a.r-u;if(f>o){o=f;let d=1/(u+1e-6);r.n[0]=c*d,r.n[1]=l*d,r.n[2]=h*d,r.kind="rock"}}return r.d=o,o>0}var ms=class{constructor(t,e,n,s,r,o,a){this.pos=t,this.q=e,this.v=n,this.w=s,this.h=r,this.m=o,this.tag=a,this.sleep=!1,this.t=0,this.still=0}step(t,e,n){if(this.sleep)return;this.t+=t;let{v:s,w:r,pos:o,q:a,h:c}=this;s[1]-=Wi*t;let[l,h,u,f]=a,d=[1-2*(h*h+u*u),2*(l*h-u*f),2*(l*u+h*f),2*(l*h+u*f),1-2*(l*l+u*u),2*(h*u-l*f),2*(l*u-h*f),2*(h*u+l*f),1-2*(l*l+h*h)],p=this.m*(c[0]**2+c[1]**2+c[2]**2)*.33+.01,y=1/this.m,g=[0,1,0],m=0;for(let b=0;b<8;b++){let A=(b&1?1:-1)*c[0],w=(b&2?1:-1)*c[1],S=(b&4?1:-1)*c[2],R=d[0]*A+d[1]*w+d[2]*S,D=d[3]*A+d[4]*w+d[5]*S,T=d[6]*A+d[7]*w+d[8]*S,C=e.height(o[0]+R,o[2]+T),L=C-(o[1]+D);if(L<=0)continue;e.normal(o[0]+R,o[2]+T,g),m=Math.max(m,L);let P=s[0]+r[1]*T-r[2]*D,O=s[1]+r[2]*R-r[0]*T,k=s[2]+r[0]*D-r[1]*R,V=P*g[0]+O*g[1]+k*g[2];if(V>=0)continue;let j=D*g[2]-T*g[1],it=T*g[0]-R*g[2],_t=R*g[1]-D*g[0],ft=-V*(V<-1?1.25:1)/(y+(j*j+it*it+_t*_t)/p),K=P-V*g[0],st=O-V*g[1],mt=k-V*g[2],gt=Math.hypot(K,st,mt)+1e-6,Et=Math.min(ft*.5,gt*this.m*.4),wt=ft*g[0]-K/gt*Et,Q=ft*g[1]-st/gt*Et,tt=ft*g[2]-mt/gt*Et;s[0]+=wt*y,s[1]+=Q*y,s[2]+=tt*y,r[0]+=(D*tt-T*Q)/p,r[1]+=(T*wt-R*tt)/p,r[2]+=(R*Q-D*wt)/p}o[1]+=m*.4;let _={n:[0,0,0]};if(n){for(let[b,A]of this.tag==="wheel"?[[0,0],[c[2],0],[-c[2],0],[0,c[2]],[0,-c[2]]]:[[0,0]])if(wa(e,n,o[0]+b,o[1],o[2]+A,_)){let w=s[0]*_.n[0]+s[1]*_.n[1]+s[2]*_.n[2];w<0&&(s[0]-=1.4*w*_.n[0],s[1]-=1.4*w*_.n[1],s[2]-=1.4*w*_.n[2]),o[0]+=_.n[0]*_.d,o[1]+=_.n[1]*_.d,o[2]+=_.n[2]*_.d}}let E=Math.hypot(...r);if(E>25){let b=25/E;r[0]*=b,r[1]*=b,r[2]*=b}let x=1-t*(m>0?1.6:.2);r[0]*=x,r[1]*=x,r[2]*=x,o[0]+=s[0]*t,o[1]+=s[1]*t,o[2]+=s[2]*t;let M=t/2;a[0]+=M*(r[0]*f+r[1]*u-r[2]*h),a[1]+=M*(r[1]*f+r[2]*l-r[0]*u),a[2]+=M*(r[2]*f+r[0]*h-r[1]*l),a[3]+=M*(-r[0]*l-r[1]*h-r[2]*u);let v=1/Math.hypot(...a);for(let b=0;b<4;b++)a[b]*=v;Math.hypot(...s)<.25&&E<.5&&m>0?(this.still+=t,this.still>.7&&(this.sleep=!0)):this.still=0}},ba=class{constructor(t){this.map=t,this.cars=[],this.debris=[],this.events=[],this.time=0,this.acc=0,this.cones=[]}add(t){return this.cars.push(t),t}nearOf(t,e,n={boxes:[],cyls:[],spheres:[]}){let s=this.map;n.boxes.length=n.cyls.length=n.spheres.length=0;for(let r of s.boxes){let o=Math.abs(t[0]-r.x),a=Math.abs(t[2]-r.z);o<r.rad+e&&a<r.rad+e&&n.boxes.push(r)}for(let r of s.cyls)Math.abs(t[0]-r.x)<r.r+e&&Math.abs(t[2]-r.z)<r.r+e&&n.cyls.push(r);for(let r of s.spheres)Math.abs(t[0]-r.x)<r.r+e&&Math.abs(t[2]-r.z)<r.r+e&&n.spheres.push(r);return n}advance(t,e=6,n=Si){this.acc+=Math.min(t,.1);let s=0;for(;this.acc>=n-1e-9&&s<e;)this.step(n),this.acc-=n,s++;return s===e&&(this.acc=Math.min(this.acc,n)),s}step(t=Si){this.traffic&&this.traffic.step(t);let e=Math.round(16*t/Si),n=this.live=this.cars.filter(c=>!c.rail),s=Si/16,r=this.map;for(let c of n)c.pairs=n.filter(l=>l!==c&&Math.abs(l.pos[1]-c.pos[1])<6&&Math.hypot(l.pos[0]-c.pos[0],l.pos[2]-c.pos[2])<l.radius+c.radius+.4),c.sleep&&(c.input.throttle||c.input.brake||c.input.hand)&&(c.sleep=!1);let o=n.filter(c=>!c.sleep);for(let c of o)this.prepare(c);let a=[];for(let c=0;c<n.length;c++)for(let l=c+1;l<n.length;l++){let h=n[c],u=n[l];h.pairs.includes(u)&&!(h.sleep&&u.sleep)&&a.push([h,u])}for(let c=0;c<e;c++){if(!(c&3)){for(let l of o)l.sleep||l.forces(s*4,r);for(let l of a)l[2]=this.detect(l[0],l[1],s*4)}for(let l of o)l.soft.beams(s);for(let l of o)this.solids(l,s);for(let l of a)if(l[2].length){for(let h of l)h.sleep&&(h.sleep=!1,h.idle=0,o.push(h),this.prepare(h),h.forces(s,r));this.touch(l[2],s)}if((c&3)===3)for(let l of o)l.near.cyls.length&&l.contactsN&&this.pillars(l);if(c&1)for(let l of o)this.tyres(l);for(let l of o)l.soft.move(s)}for(let c of o){c.frame(),c.assess(t);let l=c.hit;l&&l.vn>1&&this.time-(c.lastHit??-9)>.09&&(c.lastHit=this.time,c.isTraffic&&l.vn>1.2&&l.kind!=="ground"&&(c.bumped=!0),this.events.push({type:"hit",car:c,other:l.other,kind:l.kind,pos:l.p,n:l.n,speed:l.vn,slide:l.vt})),c.speed<.12&&Math.hypot(...c.w)<.08&&!c.input.throttle&&!c.input.brake?(c.idle+=t,c.idle>1&&c.parked&&c.active<=0&&(c.sleep=!0,c.soft.v.fill(0))):c.idle=0}for(let c of n)if(c.events.length){for(let l of c.events)l.car=c,this.events.push(l);c.events.length=0}for(let c of this.debris)c.sleep||(c.near=this.nearOf(c.pos,1,c.near),c.step(t,this.map,c.near));for(let c of this.cones)if(!c.d)for(let l of n){if(l.sleep)continue;let h=l.toLocal(c.x,c.y+.3,c.z,[0,0,0]),u=l.shape;if(Math.abs(h[0])<u.hw+.1&&h[2]<u.zF+.1&&h[2]>u.zR-.1&&h[1]<u.H&&h[1]>-.3){let f=l.v,d=1.15;c.d=new ms([c.x,c.y+.36,c.z],[0,0,0,1],[f[0]*d+(c.x-l.pos[0])*.8,1.5+l.speed*.12,f[2]*d+(c.z-l.pos[2])*.8],[f[2]*.7,1,-f[0]*.7],[.18,.34,.18],3,"cone"),this.debris.push(c.d),this.events.push({type:"cone",pos:[c.x,c.y,c.z],speed:l.speed});break}}for(let c of this.debris)if(c.tag==="wheel"||c.tag==="brick")for(let l of n){if(l.sleep||c.t<(c.tag==="brick"?.5:.15)||c.tag==="brick"&&l.speed<.5||Math.abs(c.pos[0]-l.pos[0])>l.radius||Math.abs(c.pos[2]-l.pos[2])>l.radius)continue;let h=l.toLocal(...c.pos,Th),u=l.shape,f=c.h[1],d=u.hw+f-Math.abs(h[0]),p=Math.min(u.zF+f-h[2],h[2]-u.zR+f);if(d<=0||p<=0||h[1]<-.2||h[1]>1)continue;let y=d<p?0:2,g=Math.sign(y?h[2]-(u.zF+u.zR)/2:h[0])||1,m=Math.min(d,p),_=[l.R[y]*g,0,l.R[6+y]*g],E=(c.v[0]-l.v[0])*_[0]+(c.v[2]-l.v[2])*_[2];if(l.speed<.3&&m<.02)continue;c.sleep=!1,c.still=0;let x=Math.max(0,.5-E*1.2);for(let M of[0,2])c.v[M]+=_[M]*x,c.pos[M]+=_[M]*Math.min(m,.04)}this.time+=t}prepare(t){let e=t.soft.T,n=t.soft.x,s=t.soft.v,r=this.map,o=t.near=this.nearOf(t.pos,t.radius+1.5+t.speed*Si*2+(t.maxHit>.2?1:0),t.near),a=t.gc=t.gc||[],c=t.oc=t.oc||[];a.length=c.length=0,t.hit=null,t.contactsN=0,t.scrape=0;for(let l=0;l<e.ns;l++){let h=e.sa[l]*3,u=e.sb[l]*3,f=e.sw[l],d=1-f,p=n[h]*f+n[u]*d,y=n[h+1]*f+n[u+1]*d,g=n[h+2]*f+n[u+2]*d,m=.06+(Math.abs(s[h])+Math.abs(s[h+1])+Math.abs(s[h+2]))*Si*1.3;if(!t.soft.frozen[e.G[e.sa[l]]]){y-r.height(p,g)<m+.05&&a.push(l);for(let _ of o.boxes){let E=p-_.x,x=g-_.z;Math.abs(E*_.c-x*_.s)<_.hx+m&&Math.abs(E*_.s+x*_.c)<_.hz+m&&Math.abs(y-_.y)<_.hy+m&&c.push(l,0,_)}for(let _ of o.cyls)Math.hypot(p-_.x,g-_.z)<_.r+m&&y<_.y0+_.h+m&&c.push(l,1,_);for(let _ of o.spheres)Math.hypot(p-_.x,y-_.y,g-_.z)<_.r+m&&c.push(l,2,_)}}}solids(t,e){let n=this.map,s=t.gc,r=t.oc,o=t.soft.T,a=t.soft.x,c=Qx;for(let l=0;l<s.length;l++){let h=s[l],u=o.sa[h]*3,f=o.sb[h]*3,d=o.sw[h],p=1-d,y=a[u]*d+a[f]*p,g=a[u+1]*d+a[f+1]*p,m=a[u+2]*d+a[f+2]*p,_=n.height(y,m)-g;_<=0||(n.normal(y,m,c),this.bounce(t,h,c[0],c[1],c[2],_*c[1],.55,"ground",y,g,m))}for(let l=0;l<r.length;l+=3){let h=r[l],u=r[l+2],f=o.sa[h]*3,d=o.sb[h]*3,p=o.sw[h],y=1-p,g=a[f]*p+a[d]*y,m=a[f+1]*p+a[d+1]*y,_=a[f+2]*p+a[d+2]*y,E=r[l+1];if(E===0){let x=g-u.x,M=_-u.z,v=x*u.c-M*u.s,b=x*u.s+M*u.c,A=u.hx-Math.abs(v),w=u.hz-Math.abs(b),S=u.hy-Math.abs(m-u.y);if(A<=0||w<=0||S<=0)continue;let R=1e9,D=0,T=0,C=0;if(u.skip!=="x"){R=A;let L=Math.sign(v);D=L*u.c,C=-L*u.s}if(u.skip!=="z"&&w<R){R=w;let L=Math.sign(b);D=L*u.s,C=L*u.c}m>u.y&&S<R&&(R=S,D=C=0,T=1),this.bounce(t,h,D,T,C,R,.35,u.kind,g,m,_)}else if(E===1){if(m>u.y0+u.h)continue;let x=g-u.x,M=_-u.z,v=Math.hypot(x,M);if(v>=u.r)continue;let b=u.y0+u.h-m;b<u.r-v?this.bounce(t,h,0,1,0,b,.35,u.kind,g,m,_):this.bounce(t,h,x/(v+1e-6),0,M/(v+1e-6),u.r-v,.45,u.kind,g,m,_)}else{let x=g-u.x,M=m-u.y,v=_-u.z,b=Math.hypot(x,M,v);b<u.r&&this.bounce(t,h,x/(b+1e-6),M/(b+1e-6),v/(b+1e-6),u.r-b,.45,"rock",g,m,_)}}}bounce(t,e,n,s,r,o,a,c,l,h,u){let f=t.soft.T,d=t.soft.x,p=t.soft.v,y=f.sa[e],g=f.sb[e],m=y*3,_=g*3,E=f.sw[e],x=1-E,M=p[m]*E+p[_]*x,v=p[m+1]*E+p[_+1]*x,b=p[m+2]*E+p[_+2]*x,A=M*n+v*s+b*r,w=f.im[y]*E,S=g===y?0:f.im[g]*x,R=1/(w*E+S*x);if(t.contactsN++,A<0){let T=-A*R,C=M-A*n,L=v-A*s,P=b-A*r,O=Math.hypot(C,L,P)+1e-9,k=Math.min(a*T,O*R)/O,V=T*n-C*k,j=T*s-L*k,it=T*r-P*k;p[m]+=V*w,p[m+1]+=j*w,p[m+2]+=it*w,S&&(p[_]+=V*S,p[_+1]+=j*S,p[_+2]+=it*S),O>1&&O>t.scrape&&(t.scrape=O,t.scrapeP=[l,h,u]),A<-.6&&(!t.hit||-A>t.hit.vn)&&(t.hit={vn:-A,vt:O,kind:c,p:[l,h,u],n:[n,s,r],other:null})}let D=Math.min(o*.35,.004)*R;d[m]+=n*D*w,d[m+1]+=s*D*w,d[m+2]+=r*D*w,S&&(d[_]+=n*D*S,d[_+1]+=s*D*S,d[_+2]+=r*D*S)}detect(t,e,n){let s=[];return this.cross(t,e,n,s),this.cross(e,t,n,s),this.cores(t,e),this.cabin(t,e),this.cabin(e,t),s}cabin(t,e){let n=t.soft.T,s=e.soft.T,r=t.soft.x,o=t.soft.v,a=e.soft.v,c=e.R,l=Th,h=this.cabBox(e),u=1/h.m,f=e.I,d=e.m*u,p=0,y=0,g=0,m=e.w[0],_=e.w[1],E=e.w[2],x=[m,_,E],M=!1,v=(S,R,D,T,C,L)=>{e.toLocal(S,R,D,l);let P=h.z1-l[2],O=l[2]-h.z0,k=h.x1-l[0],V=l[0]-h.x0,j=h.y1-l[1];if(P<=0||O<=0||k<=0||V<=0||j<=0||l[1]<h.y0)return;let it=P,_t=2,ft=1;O<it&&(it=O,ft=-1),k<it&&(it=k,_t=0,ft=1),V<it&&(it=V,_t=0,ft=-1),j<it&&(it=j,_t=1,ft=1);let K=c[_t]*ft,st=c[3+_t]*ft,mt=c[6+_t]*ft,gt=1-L,Et=n.im[T/3]*L,wt=C===T?0:n.im[C/3]*gt,Q=S-e.pos[0],tt=R-e.pos[1],vt=D-e.pos[2],Ct=o[T]*L+o[C]*gt-(e.v[0]+p+_*vt-E*tt),B=o[T+1]*L+o[C+1]*gt-(e.v[1]+y+E*Q-m*vt),Xt=o[T+2]*L+o[C+2]*gt-(e.v[2]+g+m*tt-_*Q),lt=Ct*K+B*st+Xt*mt,xt=Math.min(1,it*5),ut=Math.min(it*.06,.004)/(Et*L+wt*gt);if(r[T]+=K*ut*Et,r[T+1]+=st*ut*Et,r[T+2]+=mt*ut*Et,wt&&(r[C]+=K*ut*wt,r[C+1]+=st*ut*wt,r[C+2]+=mt*ut*wt),lt>=xt)return;let St=tt*mt-vt*st,Tt=vt*K-Q*mt,N=Q*st-tt*K,I=(f[0]*St+f[1]*Tt+f[2]*N)*d,q=(f[3]*St+f[4]*Tt+f[5]*N)*d,ht=(f[6]*St+f[7]*Tt+f[8]*N)*d,dt=(xt-lt)/(Et*L+wt*gt+u+St*I+Tt*q+N*ht);o[T]+=K*dt*Et,o[T+1]+=st*dt*Et,o[T+2]+=mt*dt*Et,wt&&(o[C]+=K*dt*wt,o[C+1]+=st*dt*wt,o[C+2]+=mt*dt*wt),p-=K*dt*u,y-=st*dt*u,g-=mt*dt*u,m-=I*dt,_-=q*dt,E-=ht*dt,M=!0};for(let S=0;S<n.ns;S++){let R=n.sa[S],D=n.sb[S],T=n.G[R];if(t.soft.deg[R]<3||t.soft.deg[D]<3||T>1&&t.soft.frozen[T])continue;let C=R*3,L=D*3,P=n.sw[S],O=1-P,k=r[C]*P+r[L]*O,V=r[C+2]*P+r[L+2]*O;Math.abs(k-e.pos[0])>h.r||Math.abs(V-e.pos[2])>h.r||v(k,r[C+1]*P+r[L+1]*O,V,C,L,P)}for(let S of t.wheels)S.attached&&this.rim(t,S,(R,D,T,C)=>v(R,D,T,C,C,1));if(!M)return;let b=m-x[0],A=_-x[1],w=E-x[2];for(let S of s.core){let R=S*3,D=e.soft.x[R]-e.pos[0],T=e.soft.x[R+1]-e.pos[1],C=e.soft.x[R+2]-e.pos[2];a[R]+=p+A*C-w*T,a[R+1]+=y+w*D-b*C,a[R+2]+=g+b*T-A*D}}cabBox(t){let e=t.cb||(t.cb={m:t.soft.T.core.reduce((r,o)=>r+t.soft.T.m[o],0)}),n=Th;e.x0=e.y0=e.z0=9,e.x1=e.y1=e.z1=-9;let s=t.soft.T.rest;for(let r of t.soft.T.core)if(!(t.soft.deg[r]<6)){t.local(r,n);for(let o=0;o<3;o++){let a=s[r*3+o],c=o===1||a-t.com[o]>0;n[o]=Kx(n[o],a-(c?.6:.1),a+(c?.1:.6))}n[0]<e.x0&&(e.x0=n[0]),n[0]>e.x1&&(e.x1=n[0]),n[1]<e.y0&&(e.y0=n[1]),n[1]>e.y1&&(e.y1=n[1]),n[2]<e.z0&&(e.z0=n[2]),n[2]>e.z1&&(e.z1=n[2])}return e.r=Math.hypot(Math.max(e.x1,-e.x0),Math.max(e.z1-t.com[2],t.com[2]-e.z0))+.1,e}rim(t,e,n){let s=t.soft.T.B.hub[e.i]*3,r=t.soft.x,o=t.R,a=t.spec.wr*.94;for(let[c,l]of jx)n(r[s]+(o[2]*c+o[1]*l)*a,r[s+1]+(o[5]*c+o[4]*l)*a,r[s+2]+(o[8]*c+o[7]*l)*a,s)}tyres(t){let e=t.near;if(!e.boxes.length&&!e.cyls.length&&!e.spheres.length)return;let n=t.soft.x,s=t.soft.v;for(let r of t.wheels)r.attached&&this.rim(t,r,(o,a,c,l)=>{if(!wa(this.map,e,o,a,c,Ma)||Ma.n[1]>.5)return;let h=Ma.n,u=s[l]*h[0]+s[l+1]*h[1]+s[l+2]*h[2],f=Math.max(0,-u),d=Math.min(Ma.d,.05)*.6;if(f){let p=Math.min(.3*f,1),y=s[l]-u*h[0],g=s[l+2]-u*h[2],m=Math.hypot(y,g)+1e-6,_=Math.min(1,p/m);s[l]+=h[0]*f-y*_,s[l+1]+=h[1]*f,s[l+2]+=h[2]*f-g*_}n[l]+=h[0]*d,n[l+1]+=h[1]*d,n[l+2]+=h[2]*d})}cross(t,e,n,s){let r=t.soft.T,o=e.soft.T,a=t.soft.x,c=e.soft.x,l=t.soft.v,h=e.soft.v,u=(m,_)=>{let E=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let x=0;x<_*3;x+=3)for(let M=0;M<3;M++){let v=m[x+M];v<E[M]&&(E[M]=v),v>E[M+3]&&(E[M+3]=v)}return E},f=u(a,r.n),d=u(c,o.n),p=[0,1,2].map(m=>Math.max(f[m],d[m])-.12),y=[0,1,2].map(m=>Math.min(f[m+3],d[m+3])+.12);if(p[0]>y[0]||p[1]>y[1]||p[2]>y[2])return;let g=[];for(let m=0;m<r.ns;m++){let _=r.sa[m]*3,E=r.sb[m]*3,x=r.sw[m],M=1-x,v=a[_]*x+a[E]*M,b=a[_+1]*x+a[E+1]*M,A=a[_+2]*x+a[E+2]*M;v>p[0]&&v<y[0]&&b>p[1]&&b<y[1]&&A>p[2]&&A<y[2]&&g.push(m,v,b,A,l[_]*x+l[E]*M,l[_+1]*x+l[E+1]*M,l[_+2]*x+l[E+2]*M)}if(g.length)for(let m of o.tris){let _=m[0]*3,E=m[1]*3,x=m[2]*3,M=c[_],v=c[_+1],b=c[_+2],A=c[E]-M,w=c[E+1]-v,S=c[E+2]-b,R=c[x]-M,D=c[x+1]-v,T=c[x+2]-b;if(Math.max(M,M+A,M+R)<p[0]||Math.min(M,M+A,M+R)>y[0]||Math.max(b,b+S,b+T)<p[2]||Math.min(b,b+S,b+T)>y[2]||Math.max(v,v+w,v+D)<p[1])continue;let C=w*T-S*D,L=S*R-A*T,P=A*D-w*R,O=C*C+L*L+P*P;if(O<1e-6)continue;let k=1/Math.sqrt(O);C*=k,L*=k,P*=k;let V=(h[_]+h[E]+h[x])/3,j=(h[_+1]+h[E+1]+h[x+1])/3,it=(h[_+2]+h[E+2]+h[x+2])/3;for(let _t=0;_t<g.length;_t+=7){let ft=g[_t+1]-M,K=g[_t+2]-v,st=g[_t+3]-b,mt=ft*C+K*L+st*P;if(mt>.14||mt<-.4)continue;let gt=-((g[_t+4]-V)*C+(g[_t+5]-j)*L+(g[_t+6]-it)*P);if(mt>gt*n+.01||mt<-(.05+Math.max(0,gt)*n*1.8))continue;let Et=K*P-st*L,wt=st*C-ft*P,Q=ft*L-K*C,tt=-(Et*A+wt*w+Q*S)*k,vt=(Et*R+wt*D+Q*T)*k,Ct=1-tt-vt;if(tt<-.04||vt<-.04||Ct<-.04)continue;let B=Math.hypot(g[_t+4]-V,g[_t+6]-it),Xt=B>3&&Math.abs(g[_t+5]-j)<B*.6?.25:1,lt=1/Math.hypot(C,L*Xt,P);lt>3||s.push({A:t,B:e,i:g[_t],t:m,b:[Ct,vt,tt],n:[C*lt,L*Xt*lt,P*lt]})}}}touch(t,e){for(let n of t){let{A:s,B:r,i:o,t:a,b:c,n:l}=n,h=s.soft.T,u=r.soft.T,f=s.soft.x,d=s.soft.v,p=r.soft.x,y=r.soft.v,g=h.sa[o],m=h.sb[o],_=g*3,E=m*3,x=h.sw[o],M=1-x,v=0,b=0,A=[0,0,0];for(let T=0;T<3;T++){let C=f[_+T]*x+f[E+T]*M,L=d[_+T]*x+d[E+T]*M;for(let P=0;P<3;P++)C-=p[a[P]*3+T]*c[P],L-=y[a[P]*3+T]*c[P];v+=C*l[T],A[T]=L,b+=L*l[T]}if((v>0||b>0)&&v>0)continue;let w=h.im[g]*x,S=g===m?0:h.im[m]*M,R=w*x+S*M;for(let T=0;T<3;T++)R+=u.im[a[T]]*c[T]*c[T];if(R=1/R,s.contactsN++,r.contactsN++,b<0){let T=Math.hypot(A[0]-b*l[0],A[1]-b*l[1],A[2]-b*l[2])+1e-9,C=-b*R,L=Math.min(.35*C,T*R)/T;for(let P=0;P<3;P++){let O=C*l[P]-(A[P]-b*l[P])*L;d[_+P]+=O*w,S&&(d[E+P]+=O*S);for(let k=0;k<3;k++)y[a[k]*3+P]-=O*u.im[a[k]]*c[k]}if(b<-.6&&(!s.hit||-b>s.hit.vn)){let P=[f[_],f[_+1],f[_+2]];s.hit={vn:-b,vt:T,kind:"car",p:P,n:l,other:r},(!r.hit||-b>r.hit.vn)&&(r.hit={vn:-b,vt:T,kind:"car",p:P,n:[-l[0],-l[1],-l[2]],other:s})}}let D=Math.min(-v*.08,.001)*R;for(let T=0;T<3;T++){f[_+T]+=l[T]*D*w,S&&(f[E+T]+=l[T]*D*S);for(let C=0;C<3;C++)p[a[C]*3+T]-=l[T]*D*u.im[a[C]]*c[C]}}}pillars(t){for(let e of this.balls(t))for(let n of t.near.cyls){if(e.p[1]>n.y0+n.h+.2)continue;let s=e.p[0]-n.x,r=e.p[2]-n.z,o=Math.hypot(s,r)+1e-6,a=e.r*.85+n.r-o;if(a<=0)continue;let c=s/o,l=r/o,h=e.v[0]*c+e.v[2]*l,u=Math.max(0,Math.min(1,a*6)-h);for(let f of e.idx)t.soft.v[f*3]+=c*u,t.soft.v[f*3+2]+=l*u}}balls(t){let e=t.soft.T,n=t.soft.x,s=t.soft.v,r=(c,l)=>{let h=[0,0,0,0,0,0],u=0;for(let f of c){let d=e.m[f];u+=d;for(let p=0;p<3;p++)h[p]+=d*n[f*3+p],h[p+3]+=d*s[f*3+p]}return{idx:c,r:l,m:u,p:h.slice(0,3).map(f=>f/u),v:h.slice(3).map(f=>f/u)}},o=e.B.cab,a=c=>[...o.floor[c],...o.floor[c+1],o.belt[0][c],o.belt[1][c],o.belt[0][c+1],o.belt[1][c+1]];return[...t.spec.engine==="ev"?[]:[r(e.B.eng,.27)],r(a(0),.5),r(a(2),.5)]}cores(t,e){let n=s=>this.balls(s);for(let s of n(t))for(let r of n(e)){let o=s.p.map((d,p)=>d-r.p[p]),a=Math.hypot(...o),c=s.r+r.r-a;if(c<=0||a<1e-6)continue;let l=(()=>{let d=[o[0],o[1]*.15,o[2]],p=Math.hypot(...d)+1e-9;return d.map(y=>y/p)})(),h=l.reduce((d,p,y)=>d+p*(s.v[y]-r.v[y]),0),u=1/s.m+1/r.m,f=Math.max(0,Math.min(1,c*4)-h)/u;for(let d of s.idx)for(let p=0;p<3;p++)t.soft.v[d*3+p]+=l[p]*f/s.m;for(let d of r.idx)for(let p=0;p<3;p++)e.soft.v[d*3+p]-=l[p]*f/r.m}}};function Sa(i,t,e,n=2.8,s=null){let r=i.map,o=(a,c)=>{let l=i.nearOf([a,0,c],n+1),h=r.height(a,c);for(let u of l.cyls)if(Math.hypot(a-u.x,c-u.z)<u.r+n)return!1;for(let u of l.spheres)if(Math.hypot(a-u.x,c-u.z)<u.r+n)return!1;for(let u of l.boxes){let f=a-u.x,d=c-u.z,p=Math.max(0,Math.abs(f*u.c-d*u.s)-u.hx),y=Math.max(0,Math.abs(f*u.s+d*u.c)-u.hz);if(Math.hypot(p,y)<n&&u.y-u.hy<h+2)return!1}for(let u of i.cars)if(u!==s&&Math.hypot(u.pos[0]-a,u.pos[2]-c)<n+2.8)return!1;return Math.abs(a)<r.hx-n&&Math.abs(c)<r.hz-n};for(let a=0;a<40;a+=1)for(let c=0;c<Math.max(1,a*5);c++){let l=c/Math.max(1,a*5)*Math.PI*2,h=t+Math.sin(l)*a,u=e+Math.cos(l)*a;if(o(h,u))return[h,u]}return[r.spawn.x,r.spawn.z]}var lr=Math.random,hr=(i,t,e)=>i<t?t:i>e?e:i,Ah=class{constructor(t,e){this.tr=t,this.v=e,this.path=[],this.s=0,this.i=0,this.speed=0,this.crashed=!1,this.calm=0,this.stuck=0,this.lock=null}start(t,e){this.path=t,this.node=e,this.i=0,this.s=0,this.crashed=!1,this.speed=this.tr.cfg.speed*.8;let n=this.v;n.repair(),n.sleep=!1,n.parked=!1,n.rail=!0,this.pose(0)}point(t,e=[0,0,0,0]){let n=this.i,s=this.s+t,r=this.path;for(;n<r.length-2;){let h=Math.hypot(r[n+1][0]-r[n][0],r[n+1][1]-r[n][1]);if(s<=h)break;s-=h,n++}let o=r[n],a=r[n+1]||o,c=Math.hypot(a[0]-o[0],a[1]-o[1])||1,l=Math.min(1,s/c);return e[0]=o[0]+(a[0]-o[0])*l,e[1]=o[1]+(a[1]-o[1])*l,e[2]=(a[0]-o[0])/c,e[3]=(a[1]-o[1])/c,e}advance(t){this.s+=t;let e=this.path;for(;this.i<e.length-2;){let n=Math.hypot(e[this.i+1][0]-e[this.i][0],e[this.i+1][1]-e[this.i][1]);if(this.s<n)break;this.s-=n,this.i++}e.length-this.i<14&&this.tr.extend(this),this.i>40&&(e.splice(0,30),this.i-=30)}pose(t){let e=this.v,n=this.tr.map,s=this.point(e.spec.wb/2),r=s[0],o=s[1],a=this.point(0),c=n.height(a[0],a[1]),l=n.height(r,o),h=r-a[0],u=l-c,f=o-a[1],d=Math.hypot(h,u,f)||1;h/=d,u/=d,f/=d;let p=n.normal(a[0],a[1],[0,1,0]),y=p[1]*f-p[2]*u,g=p[2]*h-p[0]*f,m=p[0]*u-p[1]*h,_=Math.hypot(y,g,m)||1;y/=_,g/=_,m/=_;let E=u*m-f*g,x=f*y-h*m,M=h*g-u*y,v=Math.atan2(h,f),b=1+y+x+f;if(b>.1){let S=Math.sqrt(b)*2;e.q=[(M-u)/S,(h-m)/S,(g-E)/S,S/4]}else e.q=[0,Math.sin(v/2),0,Math.cos(v/2)];e.updR();let A=e.com;e.pos=[a[0]+E*A[1],c+x*A[1]+.01,a[1]+M*A[1]],e.v=[h*this.speed,u*this.speed,f*this.speed];let w=t?hr((v-(this.yaw??v)+Math.PI*3)%(Math.PI*2)-Math.PI,-.1,.1)/t:0;this.yaw=v,e.w=[0,w,0];for(let S of e.wheels)S.omega=this.speed/e.spec.wr,S.spin+=S.omega*t,S.comp=0,S.steer=S.i<2?hr(w*e.spec.wb/Math.max(3,this.speed),-.5,.5):0,S.contact=!0,S.slip=0}target(){let t=this.v,e=this.tr,n=e.cfg.speed*(this.k||1),s=this.point(0).slice(),r=this.point(9),o=1-(s[2]*r[2]+s[3]*r[3]);n=Math.min(n,4.5+9*Math.max(0,1-o*1.5));let a=t.pos[0],c=t.pos[2];for(let l of e.world.cars){if(l===t)continue;let h=l.pos[0]-a,u=l.pos[2]-c;if(Math.abs(h)>30||Math.abs(u)>30)continue;let f=this.point(Math.hypot(h,u)),d=Math.hypot(l.pos[0]-f[0],l.pos[2]-f[1]),p=h*s[2]+u*s[3];if(p>0&&d<2.1&&Math.abs(l.pos[1]-t.pos[1])<4){let y=p-5.4,g=Math.max(0,l.v[0]*s[2]+l.v[2]*s[3]);n=Math.min(n,y<.5?0:g+y*.8)}}return e.cfg.kind==="grid"&&(n=Math.min(n,e.gate(this))),n}step(t){let e=this.v,n=this.tr,s=n.player;if(this.crashed){e.input.throttle=0,e.input.brake=0,e.input.hand=0,e.parked=!0,this.dead+=t,this.dead>14&&s&&Math.hypot(s.pos[0]-e.pos[0],s.pos[2]-e.pos[2])>110&&n.spawn(this);return}if(this.think=(this.think||0)-t,this.think<=0){this.think=.1,this.goal=this.target();let d=!1;for(let p of n.world.cars)p!==e&&!p.rail&&(!p.sleep||Math.hypot(p.pos[0]-e.pos[0],p.pos[2]-e.pos[2])<6)&&Math.hypot(p.pos[0]-e.pos[0],p.pos[2]-e.pos[2])<8+p.speed*.25&&(d=!0);this.near=d,this.goal<.5&&s&&Math.hypot(s.pos[0]-e.pos[0],s.pos[2]-e.pos[2])<14&&(this.stuck+=.1,this.stuck>3&&(this.stuck=-4,n.world.events.push({type:"horn",pos:[...e.pos]})))}if(e.rail){this.speed+=hr(this.goal-this.speed,-7*t,2.6*t),this.speed<0&&(this.speed=0),this.advance(this.speed*t),this.pose(t),this.near&&(e.rail=!1,e.sleep=!1,e.sync(),e.rpm=1800,e.gear=2,this.calm=0);return}if(e.maxHit>.03||e.brokenCount||e.bumped){this.crashed=!0,this.dead=0,e.bumped=!1,this.lock&&(this.lock.by=null,this.lock=null);return}let r=this.point(0),o=e.pos[0]-r[0],a=e.pos[2]-r[1],c=o*r[2]+a*r[3];c>0&&this.advance(c);let l=Math.hypot(o-r[2]*c,a-r[3]*c),h=this.point(4+e.speed*.4),u=e.toLocal(h[0],e.pos[1],h[1],[0,0,0]);e.input.steer=hr(Math.atan2(u[0],u[2])*2.2,-1,1);let f=this.goal-e.fwd;e.input.throttle=f>.3?hr(f*.25,0,.6):0,e.input.brake=f<-.8&&e.fwd>.7?hr(-f*.3,0,1):0,this.goal<.3?(e.input.throttle=0,e.input.hand=e.fwd<1?1:0):e.input.hand=0,this.speed=Math.max(0,e.fwd),this.near?this.calm=0:this.calm+=t,this.calm>1&&l<.6&&e.R[4]>.8?(e.rail=!0,e.input.steer=e.input.throttle=e.input.brake=e.input.hand=0):l>6&&this.calm>3&&(this.crashed=!0,this.dead=0)}},Ea=class{constructor(t,e,n=1){this.world=t,this.map=t.map,this.cfg=t.map.traffic,this.player=e,this.locks={},this.drivers=[];let s=Math.max(2,Math.round(this.cfg.count*n));if(this.byCar=new Map,this.cfg.kind==="loop"){let r=this.cfg.pts,o=r.length;this.lanes=[1,-1].map(a=>{let c=[];for(let l=0;l<o;l++){let h=r[(l-1+o)%o],u=r[(l+1)%o],f=r[l],d=Math.hypot(u[0]-h[0],u[2]-h[2]),p=(u[0]-h[0])/d,y=(u[2]-h[2])/d;c.push([f[0]-a*y*this.cfg.lane,f[2]+a*p*this.cfg.lane])}return a>0?c:c.reverse()})}for(let r=0;r<s;r++){let o=ii(this.cfg.models[r%this.cfg.models.length]),a=new Xi(o);a.color=Yr[(r*5+3)%Yr.length],a.isTraffic=!0;let c=new Ah(this,a);c.k=.85+r%4*.08,this.drivers.push(c),this.byCar.set(a,c),t.add(a),c.index=r,this.spawn(c,!0)}t.traffic=this}spawn(t,e){let n=this.player;t.lock&&(t.lock.by=null,t.lock=null);for(let s=0;s<40;s++){let r,o=null;if(this.cfg.kind==="loop"){let l=t.index%2,h=this.lanes[l],u=Math.floor(e&&s===0?(t.index+.5)/this.drivers.length*h.length:lr()*h.length);t.lane=h,t.at=u,r=[];for(let f=0;f<30;f++)r.push(h[(u+f)%h.length]);t.at=u+30}else{let l=this.cfg.nodes,h=Math.floor(lr()*6),u=Math.floor(lr()*6),f=[[1,0],[-1,0],[0,1],[0,-1]].filter(([y,g])=>l[h+y]!==void 0&&l[u+g]!==void 0),[d,p]=f[Math.floor(lr()*f.length)];r=this.seg(h,u,d,p,.2+lr()*.4),o={i:h+d,j:u+p,a:d,b:p}}let[a,c]=r[0];if(!(n&&Math.hypot(n.pos[0]-a,n.pos[2]-c)<(e?22:90))&&!this.world.cars.some(l=>l!==t.v&&Math.hypot(l.pos[0]-a,l.pos[2]-c)<11)){t.start(r,o);return}}t.crashed=!0,t.dead=0}seg(t,e,n,s,r=0){let o=this.cfg.nodes,a=this.cfg.lane,c=o[t]-s*a+n*11,l=o[e]+n*a+s*11,h=o[t+n]-s*a-n*11,u=o[e+s]+n*a-s*11,f=[];for(let d=r;d<1.0001;d+=1/24)f.push([c+(h-c)*d,l+(u-l)*d]);return f}extend(t){if(this.cfg.kind==="loop"){for(let p=0;p<20;p++)t.path.push(t.lane[(t.at+p)%t.lane.length]);t.at+=20;return}let e=this.cfg.nodes,{i:n,j:s,a:r,b:o}=t.node,a=[[r,o],[o,-r],[-o,r],[r,o]].filter(([p,y])=>e[n+p]!==void 0&&e[s+y]!==void 0),[c,l]=a[Math.floor(lr()*a.length)],h=this.seg(n,s,c,l),u=t.path[t.path.length-1],f=h[0],d=c===r&&l===o?[(u[0]+f[0])/2,(u[1]+f[1])/2]:[r?f[0]:u[0],r?u[1]:f[1]];t.cross={key:n+","+s,x:e[n],z:e[s],in:u};for(let p=1;p<9;p++){let y=p/9,g=1-y;t.path.push([g*g*u[0]+2*g*y*d[0]+y*y*f[0],g*g*u[1]+2*g*y*d[1]+y*y*f[1]])}t.path.push(...h),t.node={i:n+c,j:s+l,a:c,b:l}}gate(t){let e=t.v,n=t.cross;if(t.lock)if(Math.hypot(e.pos[0]-t.lock.x,e.pos[2]-t.lock.z)>15&&t.lock.in!==n?.in)t.lock.by=null,t.lock=null;else if(Math.hypot(e.pos[0]-t.lock.x,e.pos[2]-t.lock.z)>15.5&&t.passed)t.lock.by=null,t.lock=null,t.passed=!1,t.cross=null;else return Math.hypot(e.pos[0]-t.lock.x,e.pos[2]-t.lock.z)<10&&(t.passed=!0),99;if(!n||t.cross!==n)return 99;let s=Math.hypot(e.pos[0]-n.in[0],e.pos[2]-n.in[1]);if(s>22)return 99;let r=this.locks[n.key]||(this.locks[n.key]={by:null});return!r.by||r.by.crashed?(r.by=t,r.x=n.x,r.z=n.z,r.in=n.in,t.lock=r,t.passed=!1,99):s<3?0:s*.5}step(t){for(let e of this.drivers)e.step(t)}};var Xf={sport:{dash:"soft",wheel:"three",gauge:"twin",screen:"square",vents:"slat",shift:"ball",seats:"sport",main:"#33353b",seat:"#484b53",trim:"#8d9198",tex:null,liner:"#2b2c30"},super:{dash:"wedge",wheel:"flat",gauge:"digital",screen:"square",vents:"hex",shift:"buttons",seats:"bucket",main:"#26282d",seat:"#3a3d45",trim:"#5b5f68",tex:"carbon",liner:"#202125"},race:{dash:"panel",wheel:"race",gauge:"race",screen:"gps",vents:"none",shift:"tall",seats:"bucket",main:"#2e3035",seat:"#26282c",trim:"#6b7078",tex:"carbon",liner:"#8b9097",bars:!0,toggles:!0},retro:{dash:"flat",wheel:"wood",gauge:"retro",screen:"aux",vents:"round",shift:"ball",seats:"sofa",main:"#7a4a2a",seat:"#9a6238",trim:"#8a4f27",tex:"wood",liner:"#cdbf9f"},lux:{dash:"soft",wheel:"lux",gauge:"twin",screen:"wide",vents:"slat",shift:"auto",seats:"sofa",main:"#3a2a22",seat:"#c49a6c",trim:"#6a3c20",tex:"wood",liner:"#d6c8ae",glow:!0},jeep:{dash:"upright",wheel:"jeep",gauge:"jeep",screen:"square",vents:"big",shift:"twin",seats:"plain",main:"#3b3d3c",seat:"#6b6650",trim:"#6b6f70",tex:null,liner:"#a5a294",handle:!0},ev:{dash:"slim",wheel:"yoke",gauge:"slim",screen:"wide",vents:"line",shift:"none",seats:"sport",main:"#c9ccd0",seat:"#eceef0",trim:"#dcdfe2",tex:null,liner:"#dfe2e5",glow:!0},brick:{dash:"brick",wheel:"brick",gauge:"brick",screen:"none",vents:"none",shift:"none",seats:"brick",main:"#8f959b",seat:"#2453b8",trim:"#ffcf26",tex:null,liner:"#2b2c30"}},ty={kubik:["brick",{acc:"#ffcf26"}],rocket:["super",{acc:"#ff5a1f",seat:"#8e2a1c"}],frog:["sport",{acc:"#ffd23f",seat:"#2f7d32",main:"#26352a"}],voltr:["ev",{acc:"#ff3b30",seat:"#b3222e",main:"#d8d6d2"}],volt:["ev",{acc:"#27c4ff"}],k92:["sport",{acc:"#e0302a"}],s15:["sport",{acc:"#27b5cc",seat:"#29545c"}],nova:["sport",{acc:"#f2c21a",seat:"#6d5f27"}],kite:["sport",{acc:"#e8761a",main:"#3d434a",trim:"#e8761a"}],aerovr:["super",{acc:"#3d8bff",seat:"#c9ccd2"}],blitz:["super",{acc:"#a4d020",seat:"#5d7420"}],zenith:["retro",{acc:"#e8761a",main:"#2f2f31",seat:"#3b3b3e",trim:"#b9bdc2",tex:"brushed",liner:"#2f2f31",wheel:"three"}],mistral:["retro",{acc:"#f0dcb0"}],lumen:["lux",{acc:"#ffc46b"}],orion:["lux",{acc:"#b26bff",main:"#2b2730",seat:"#5a2f73",trim:"#5b5f68",tex:"carbon",liner:"#34313a"}],veloce:["lux",{acc:"#ffd9a0",main:"#5a1622",seat:"#e2d2b4",trim:"#4a2a18"}],shin:["race",{acc:"#4f86ff",seat:"#2453b8"}],swift:["race",{acc:"#2fe08f",seat:"#1d7a50"}],draco:["race",{acc:"#ff4f8b",seat:"#a82f5a"}],dune:["race",{acc:"#ffb020",main:"#8b8674",trim:"#b7b09a",tex:"brushed",wheel:"jeep"}],titan:["race",{acc:"#f08c00",main:"#4a4c50",seat:"#a65f00",trim:"#a4a8ac",tex:"brushed"}],atlas:["jeep",{acc:"#c8d08a"}],bison:["jeep",{acc:"#ff8a5c",main:"#4a3529",seat:"#8a5a3c",trim:"#9a8a76",liner:"#b5a58d"}],nord:["jeep",{acc:"#ff9d2e",main:"#2f3336",seat:"#5b6166",liner:"#4a4d50"}]},ur=i=>{let[t,e]=ty[i.id]||["sport",{acc:"#e0302a"}];return{kind:t,...Xf[t],...e}},n_=Object.keys(Xf);var ie=(i,t,e)=>i+(t-i)*e,Ta=(i,t,e)=>Math.min(e,Math.max(t,i)),Cn={black:[.035,.037,.04],seam:[.01,.01,.012],dark:[.09,.093,.1],chrome:[.82,.84,.86],floor:[.05,.05,.055],seat:[.16,.05,.05],metal:[.34,.35,.37],tan:[.3,.26,.2],white:[.9,.9,.88],amber:[.95,.42,.05],bronze:[.42,.28,.12],skin:[.98,.66,.04],driver:[.04,.2,.62],red:[.75,.03,.03],leaf:[.03,.22,.04],lime:[.45,.72,.12]},Rh=class{constructor(){this.p=[],this.i=[],this.c=[],this.uv=[]}v(t,e,n=0,s=0){return this.p.push(t[0],t[1],t[2]),this.c.push(e[0],e[1],e[2]),this.uv.push(n,s),this.p.length/3-1}};function oi(i){let t=ri(i),[e,n,,s]=i.cab;if(i.bricks)return{x:.36,y:i.gc+.62,z:.3,eye:[.36,i.gc+.9,-.02]};let r=(t.hw-.12)*.45,o=t.shoulder(e)-.02,a=ie(e,s,.52),c=Math.max(a-.02,Math.min(e-.98,Math.max(a+.02,n-.75))),l=Math.max(Math.min(e-.62,c+.54),c+.4),h=Math.max(Math.min(e-.49,l+.13),l+.11);return{x:r,y:o,z:l,dz:h,eye:[r,Math.min(t.H-.15,o+.27),c]}}function qf(i){let t=ri(i),e={},n=new Set(i.feats),[s,r,o,a]=i.cab,c=t.H,l=i.wr,h=(F,G)=>{var X;return(X=e[F]||(e[F]={}))[G]||(X[G]=new Rh)},u=(F,G,X,et)=>{let Y=new Map,nt=F.length,z=G.length;for(let rt=0;rt<nt-1;rt++)for(let W=0;W<z-1;W++){let Z=et((F[rt]+F[rt+1])/2,(G[W]+G[W+1])/2,rt,W);if(!Z)continue;let pt=h(Z[0],Z[1]),ct=Z[0]+Z[1]+(Z[2]||""),Mt=(re,Je)=>{let hn=ct+re+"_"+Je,Te=Y.get(hn);return Te===void 0&&(Te=pt.v(X(F[re],G[Je],re,Je),Cn[Z[2]]||[1,1,1],re/(nt-1),Je/(z-1)),Y.set(hn,Te)),Te},Ft=Mt(rt,W),Ot=Mt(rt+1,W),Lt=Mt(rt+1,W+1),Jt=Mt(rt,W+1);pt.i.push(Ft,Ot,Lt,Ft,Lt,Jt)}},f=(F,G,X,et,Y,nt,z,rt,W,Z=0,pt=1)=>{let ct=h(F,G),Mt=Cn[X]||[1,1,1],Ft=Math.cos(Z),Ot=Math.sin(Z);for(let Lt=0;Lt<3;Lt++)for(let Jt of[-1,1]){let re=(Lt+1)%3,Je=(Lt+2)%3,hn=[z/2,rt/2,W/2],Te=[],Pe=pt;for(let bn=0;bn<=Pe;bn++)for(let wn=0;wn<=Pe;wn++){let We=[0,0,0];We[Lt]=Jt*hn[Lt],We[re]=ie(-hn[re],hn[re],bn/Pe),We[Je]=ie(-hn[Je],hn[Je],wn/Pe),Te.push(ct.v([et+We[0],Y+We[1]*Ft-We[2]*Ot,nt+We[1]*Ot+We[2]*Ft],Mt))}for(let bn=0;bn<Pe;bn++)for(let wn=0;wn<Pe;wn++){let We=Te[bn*(Pe+1)+wn],Mr=Te[(bn+1)*(Pe+1)+wn],li=Te[(bn+1)*(Pe+1)+wn+1],br=Te[bn*(Pe+1)+wn+1];Jt>0?ct.i.push(We,Mr,li,We,li,br):ct.i.push(We,li,Mr,We,br,li)}}},d=(F,G,X,et,Y)=>{let nt=h(F,"trim"),z=[et[0]-X[0],et[1]-X[1],et[2]-X[2]],rt=Math.hypot(...z),W=z.map(Jt=>Jt/rt),Z=Math.abs(W[1])>.9?[1,0,0]:[0,1,0],pt=[W[1]*Z[2]-W[2]*Z[1],W[2]*Z[0]-W[0]*Z[2],W[0]*Z[1]-W[1]*Z[0]],ct=Math.hypot(...pt),Mt=pt.map(Jt=>Jt/ct),Ft=[W[1]*Mt[2]-W[2]*Mt[1],W[2]*Mt[0]-W[0]*Mt[2],W[0]*Mt[1]-W[1]*Mt[0]],Ot=Math.max(1,Math.round(rt/.35)),Lt=[];for(let Jt=0;Jt<=Ot;Jt++)for(let re=0;re<6;re++){let Je=re/6*Math.PI*2,hn=Math.cos(Je)*Y,Te=Math.sin(Je)*Y;Lt.push(nt.v([0,1,2].map(Pe=>X[Pe]+z[Pe]*Jt/Ot+Mt[Pe]*hn+Ft[Pe]*Te),Cn[G]))}for(let Jt=0;Jt<Ot;Jt++)for(let re=0;re<6;re++){let Je=Lt[Jt*6+re],hn=Lt[Jt*6+(re+1)%6],Te=Lt[Jt*6+6+(re+1)%6],Pe=Lt[Jt*6+6+re];nt.i.push(Je,hn,Te,Je,Te,Pe)}},p=()=>{let F=[];for(let G in e)for(let X in e[G]){let et=e[G][X],Y=new ne;Y.setAttribute("position",new Wt(et.p,3)),X==="trim"&&Y.setAttribute("color",new Wt(et.c,3)),X==="glass"&&Y.setAttribute("uv",new Wt(et.uv,2)),Y.setIndex(et.i),Y.computeVertexNormals(),F.push({part:G,mat:X,geo:Y})}return F};if(i.bricks){let F=i.gc+.1,G=t.hw-i.ww-.16;f("shell","trim","dark",0,F,0,G*2,.06,t.L-.5,0,6);for(let X of[-1,1])f("shell","trim","metal",X*G*.8,F+.08,0,.09,.12,t.L-.6,0,6),f("shell","trim","black",X*.36,F+.16,-.1,.42,.14,.46),f("shell","trim","black",X*.36,F+.4,-.36,.42,.44,.1,.15);for(let X of[t.zAF,t.zAR])d("shell","metal",[-t.hw+.2,i.wr,X],[t.hw-.2,i.wr,X],.04);f("engine","trim","metal",0,F+.25,t.zAF+.1,.5,.34,.6),f("engine","trim","amber",0,F+.45,t.zAF+.1,.36,.06,.46),f("shell","trim","driver",.36,F+.42,-.2,.32,.36,.22,0,1);for(let X of[-1,1])d("shell","driver",[.36+X*.17,F+.52,-.18],[.36+X*.12,F+.42,.16],.05);{let X=h("shell","trim"),et=(nt,z)=>Array.from({length:17},(rt,W)=>X.v([.36+Math.cos(W/8*Math.PI)*z,F+nt,-.2+Math.sin(W/8*Math.PI)*z],Cn.skin)),Y=[et(.61,.05),et(.63,.13),et(.83,.13),et(.86,.1),et(.86,.06),et(.9,.06),et(.9,0)];for(let nt=0;nt<6;nt++)for(let z=0;z<16;z++)X.i.push(Y[nt][z],Y[nt+1][z+1],Y[nt][z+1],Y[nt][z],Y[nt+1][z],Y[nt+1][z+1]);for(let nt of[-1,1])f("shell","trim","black",.36+nt*.045,F+.76,-.074,.024,.032,.012);for(let nt of[-1,0,1])f("shell","trim","black",.36+nt*.035,F+.69+Math.abs(nt)*.012,-.072,.036,.013,.012)}return p()}let y=l+(i.off>1?.09:.055),g=t.zAF,m=t.zAR,_=i.off>1?.05:.085,E=F=>{let G=i.gc+(n.has("skirt")?0:.03);for(let X of[g,m]){let et=F-X;Math.abs(et)<y&&(G=Math.max(G,l+Math.sqrt(y*y-et*et)))}return G},x=F=>i.gc+(F>0?.02:.06),M=(F,G,X)=>{let et=0;F>.55&&(et-=i.tumble*((F-.55)/.45)**1.8),F>.9&&(et-=.022*((F-.9)/.1)**2);let Y=Math.min(Math.abs(G-g),Math.abs(G-m));if(X){let nt=Ta((Y-y)/.35,0,1);F<.3&&(et-=_*(1-F/.3)**2*nt);let z=Math.exp(-(((Y-y*.8)/(y*.75))**2));et+=i.flare*z*Ta(1.25-F*1.3,0,1)}else F<.3&&(et-=_*.9*(1-F/.3)**2);return et-=.012*Math.exp(-(((F-.62)/.05)**2)),et},v=F=>[...new Set(F.map(G=>+G.toFixed(4)))].sort((G,X)=>G-X),b=(F,G,X)=>Array.from({length:X+1},(et,Y)=>ie(F,G,Y/X)),A=[0,.1,.2,.3,.45,.57,.63,.7,.82,.92,.97,1],w=.007,S=g+y+.03,R=m-y-.03,D=s-.02,T=i.doors===4,C=T?ie(s,a,.47):0,L=T?Math.max(m+y*.75,a+.05):Math.max(m+y+.04,(s+a)/2-.5),P=[g,m].flatMap(F=>b(-1,1,14).map(G=>F+y*Math.sin(G*Math.PI/2))),O=[S,R,D,L,...T?[C]:[]],k=v([...b(R,S,34),...P,...O.flatMap(F=>[F-w,F+w])].filter(F=>F>=R-w&&F<=S+w));for(let F of[1,-1]){let G=F>0?"L":"R";u(k,A,(Y,nt)=>{let z=E(Y),rt=t.shoulder(Y),W=t.halfW(Y)+M(nt,Y,!0);return[F*W,ie(z,rt,nt),Y]},(Y,nt)=>{let z=O.some(Z=>Math.abs(Y-Z)<w*.9),rt=nt<.1;if(z&&!rt)return["shell","trim","seam"];if(rt)return["shell","trim","black"];if(Y>S)return["bumperF","paint"];if(Y<R)return["bumperR","paint"];let W=Math.min(Math.abs(Y-g),Math.abs(Y-m));return n.has("cladding")&&W<y*.99&&nt<.2?[Y>0?"fender"+G:"shell","trim","black"]:Y>D?["fender"+G,"paint"]:Y>L?["door"+G,"paint"]:["shell","paint"]});for(let Y of[g,m])u(b(0,Math.PI,10),[0,1],(nt,z)=>{let rt=Y-y*Math.cos(nt),W=l+y*Math.sin(nt);return[F*(t.halfW(rt)+M(0,rt,!0)-z*(i.ww+.12)),Math.max(W,E(rt)-.001),rt]},()=>["shell","trim","black"]);for(let Y of T?[C+.14,L+.16]:[L+.16]){let nt=t.shoulder(Y)-.13;f("door"+G,"trim",n.has("chrome")?"chrome":"black",F*(t.halfW(Y)+M(.82,Y,!0)+.008),nt,Y,.03,.028,.16)}let X=s-.24,et=t.shoulder(X)+.1;f("door"+G,"paint","",F*(t.hw+.05),et,X,.17,.11,.09,0,2),f("door"+G,"trim","black",F*(t.hw-.06),et-.04,X,.12,.03,.05)}let V=F=>{let G=Math.sign(F),X=Math.abs(F);if(X<=t.wf)return[F,t.frontZ(F),0,1];let et=Math.min(1,(X-t.wf)/t.rF)*Math.PI/2;return[G*(t.wf+t.rF*Math.sin(et)),t.zcF+t.rF*Math.cos(et),G*Math.sin(et),Math.cos(et)]},j=F=>{let G=Math.sign(F),X=Math.abs(F);if(X<=t.wr)return[F,t.rearZ(F),0,-1];let et=Math.min(1,(X-t.wr)/t.rR)*Math.PI/2;return[G*(t.wr+t.rR*Math.sin(et)),t.zcR-t.rR*Math.cos(et),G*Math.sin(et),-Math.cos(et)]},it=(F,G,X,et=0)=>{let[Y,nt,z,rt]=F,W=M(G,nt,!1)+et,Z=t.shoulder(nt),pt=ie(x(X?1:-1),E(nt),0);return[Y+z*W,ie(pt,Z,G),nt+rt*W]},_t=F=>{let G=F?t.wf:t.wr,X=F?t.rF:t.rR,et=F?V:j,Y=F?t.zcF:t.zcR,nt=F?S:R,z=i.feats.includes("bed")?.9:.8,rt=[];for(let ct of[-1,1]){let Mt=[],Ft=Math.max(1,Math.ceil(Math.abs(Y-nt)/.14));if(Math.abs(Y-nt)>.02&&(F?Y>nt:Y<nt))for(let Ot=0;Ot<Ft;Ot++){let Lt=ie(nt,Y,Ot/Ft);Mt.push([ct*t.halfW(Lt),Lt,ct,0,ct*9])}for(let Ot=0;Ot<=6;Ot++){let Lt=ct*(G+X*(1-Ot/6));Mt.push([...et(Lt),Lt])}rt.push(Mt)}let W=v([...b(-G,G,14),...F?[]:[-G*z-w,-G*z+w,G*z-w,G*z+w]]).filter(ct=>Math.abs(ct)<G-.01).map(ct=>[...et(ct),ct]),Z=[...rt[0],...W,...rt[1].reverse()],pt=F?A:v([...A,.45-.006,.45+.006]);u(b(0,Z.length-1,Z.length-1),pt,(ct,Mt)=>it(Z[Math.round(ct)],Mt,F),(ct,Mt)=>{let Ft=Z[Math.floor(ct)],Ot=(Ft[4]+(Z[Math.ceil(ct)]||Ft)[4])/2;if(Mt<.1)return[F?"bumperF":"bumperR","trim","black"];if(F)return["bumperF","paint"];let Lt=Math.abs(Ot)<G*z;return Lt&&Math.abs(Mt-.45)<.006?["shell","trim","seam"]:Mt>.45&&Math.abs(Math.abs(Ot)-G*z)<w?["shell","trim","seam"]:[Mt>.45&&Lt?"trunk":"bumperR","paint"]})};_t(!0),_t(!1);let ft=(F,G,X,et,Y,nt,z,rt,W=.008,Z=6,pt=2)=>u(b(G,X,Z),b(et,Y,pt),(ct,Mt)=>it((F?V:j)(ct),Mt,F,W),()=>[nt,z,rt]),K=F=>t.halfW(F)+M(1,F,!1),st=n.has("scoop")?.02:.012,mt=(F,G)=>{let X=F>s?Ta((t.zF-F)/.25,0,1):Ta((F-t.zR)/.2,0,1);return t.shoulder(F)+i.crown*(1-G**4)*(.25+.75*X)+(Math.abs(G)<.42&&F>s?st*X:0)},gt=.8,Et=v([...b(-1,1,12),-gt-.008,-gt+.008,gt-.008,gt+.008,-.42,-.36,.36,.42]),wt=F=>{let G=F?s-.05:a+.05,X=v([...b(0,1,F?9:5),.03,.045,.94,.95]),et=F?V:j,Y=F?t.wf:t.wr,nt=F?t.rF:t.rR,z=!F&&n.has("bed"),rt=(W,Z)=>{let pt=et(W*(Y+0)),ct=M(1,pt[1],!1),Mt=pt[1]+pt[3]*ct,Ft=ie(G,Mt,Z);return[W*ie(K(Ft),K(Ft),1),Ft]};if(!z)u(Et,X,(W,Z)=>{let[pt,ct]=rt(W,Z);return[pt,mt(ct,W),ct]},(W,Z)=>{let pt=F?"hood":"trunk";if(Z<.03)return["shell","trim","black"];if(Z<.045)return["shell","trim","seam"];let ct=Math.abs(W)<gt-.008,Mt=Math.abs(Math.abs(W)-gt)<.0085;return Z>.95?[F?"bumperF":"trunk","paint"]:Z>.94?["shell","trim","seam"]:Mt?["shell","trim","seam"]:ct?[pt,"paint"]:[F?W>0?"fenderL":"fenderR":"shell","paint"]});else{let W=[-1,-.88,-.87,-.5,0,.5,.87,.88,1],Z=[0,.03,.035,.25,.5,.75,.95,.955,1],pt=Math.max(l+.28,i.gc+.42);u(W,Z,(ct,Mt)=>{let[Ft,Ot]=rt(ct,Mt),Lt=Math.abs(ct)<.875&&Mt>.032&&Mt<.953;return[Ft,Lt?pt:t.shoulder(Ot)+.012,Ot]},(ct,Mt)=>[Mt>.955?"trunk":"shell",Math.abs(ct)<.88&&Mt>.03&&Mt<.955?"trim":"paint","dark"])}};if(wt(!0),wt(!1),n.has("stripes"))for(let F of[-.2,.2])u(b(F-.09,F+.09,2),b(.05,.93,8),(G,X)=>{let et=V(G*t.wf),Y=ie(s-.05,et[1]-.02,X);return[G*K(Y),mt(Y,G)+.006,Y]},()=>["hood","trim","white"]);let Q=F=>K(F)-.035,tt=t.hw*i.roofW,vt=.1,Ct=c-.035,B=F=>t.shoulder(F)+.004,Xt=(F,G)=>{let X=s-vt*F*F,et=r-vt*.6*F*F;return[F*ie(Q(X),tt,G),ie(mt(s-.02,F)-.005,Ct+.03*(1-F*F),G)+.025*Math.sin(G*Math.PI)*(1-F*F),ie(X,et,G)+.02*Math.sin(G*Math.PI)]},lt=(F,G)=>{let X=a+vt*.5*F*F,et=o+vt*.4*F*F;return[F*ie(Q(X),tt,G),ie(n.has("bed")?B(X):mt(a,F)-.005,Ct+.03*(1-F*F),G),ie(X,et,G)-.02*Math.sin(G*Math.PI)]},xt=[-1,-.93,-.6,-.3,0,.3,.6,.93,1],ut=[0,.06,.28,.5,.72,.93,1];if(u(xt,ut,Xt,(F,G)=>Math.abs(F)<.93&&G>.06&&G<.93?["glassF","glass"]:Math.abs(F)>.93?["shell",i.open?"trim":"paint","black"]:["shell","trim","black"]),!i.open){u(xt,ut,lt,(Y,nt)=>Math.abs(Y)<.9&&nt>.08&&nt<.93?["glassB","glass"]:["shell",Math.abs(Y)>.93?"paint":"trim","black"]);let F=r-vt*.6,G=o+vt*.4;u([-1,-.75,-.4,0,.4,.75,1],b(0,1,8),(Y,nt)=>{let z=ie(r-vt*.6*Y*Y,o+vt*.4*Y*Y,nt);return[Y*(tt+.012*Math.sin(nt*Math.PI)),Ct+.03*(1-Y*Y)+.022*Math.sin(nt*Math.PI),z]},()=>["shell","paint"]);let X=T?.47:.62,et=v([0,.045,.16,.3,X-.025,X+.025,.7,.8,.92,1]);for(let Y of[1,-1])u(et,[0,.07,.35,.65,.92,1],(nt,z)=>{let rt=ie(s-vt,a+vt*.5,nt),W=ie(F,G,nt);return[Y*(ie(Q(rt),tt,z)+.02*Math.sin(z*Math.PI)),ie(B(rt)-.004,Ct+.022*Math.sin(nt*Math.PI),z),ie(rt,W,z)]},(nt,z)=>z>.07&&z<.92&&nt>.045&&nt<(n.has("bed")?.96:.9)&&Math.abs(nt-X)>.025?[Y>0?"glassL":"glassR","glass"]:["shell",Math.abs(nt-X)<.026||z<.07?"trim":"paint",z<.07&&n.has("chrome")?"chrome":"black"])}let St=i.gc+.02,Tt=t.hw-.12,N=Math.min(Tt,t.hw-i.ww-.12);u(b(-1,1,4),b(t.zR+.18,t.zF-.2,12),(F,G)=>[F*N,St,G],()=>["shell","trim","floor"]);for(let F of[-1,1])u(b(t.zR+.2,t.zF-.22,12),[0,1],(G,X)=>[F*(G<s-.05&&G>a&&Math.abs(G-g)>y+.12&&(G>oi(i).eye[2]-.4||Math.abs(G-m)>y+.12)?Math.min(t.halfW(G),t.hw)-i.tumble-.05:N*.98),ie(St,t.shoulder(G)-.07,X),G],()=>["shell","trim","floor"]);u(b(-1,1,4),[0,1],(F,G)=>[F*N,ie(St,t.shoulder(s)-.04,G),s-.03],()=>["shell","trim","floor"]),u(b(-1,1,4),[0,1],(F,G)=>[F*N,ie(St,t.shoulder(a)-.05,G),a+.02],()=>["shell","trim","floor"]);let I=Math.max(St+.28,t.shoulder(0)-.42),q=oi(i).eye[2]-.07;Cn.salon=new zt(ur(i).seat).toArray();for(let F of[-1,1])f("shell","trim","salon",F*Tt*.45,I,q+.12,.46,.16,.46),f("shell","trim","salon",F*Tt*.45,I+.32,q-.16,.42,.56,.1,-.2);{let F=oi(i).dz+.05,G=Math.max(F+.03,s-.17);f("shell","trim","dark",0,t.shoulder(s)-.1,(F+G)/2,Tt*1.75,.18,G-F)}{let F=oi(i);d("shell","black",[F.x,F.y,F.z],[F.x,F.y-.05,F.z+.22],.025)}i.engine==="front"?(f("engine","trim","metal",0,St+.3,g+.12,.55,.42,.6,0,2),f("engine","trim",i.id==="zenith"?"chrome":"seat",0,St+.53,g+.12,.42,.06,.5),f("shell","trim","dark",0,St+.25,t.zF-.34,N*1.6,.34,.05)):i.engine==="mid"?f("engine","trim","metal",0,St+.32,m+.18,.6,.42,.62,0,2):f("shell","trim","dark",0,St+.3,g,N*1.6,.3,.6);let ht=t.wf+t.rF*.72,dt=i.lights,yt=(F,G,X,et)=>{for(let Y of[-1,1]){ft(!0,Y*F,Y*G,X,et,"bumperF","trim","black",.006,8,2);let nt=ie(F,G,.07),z=ie(F,G,.93),rt=et-X;ft(!0,Y*nt,Y*z,X+rt*.14,et-rt*.14,"bumperF","lamp","",.011,8,2)}};if(dt==="slim")yt(t.wf*.55,ht,.7,.86);else if(dt==="wide")yt(t.wf*.52,ht,.6,.88);else if(dt==="square")yt(t.wf*.7,t.wf+t.rF*.5,.6,.88);else if(dt==="bar")ft(!0,-ht,ht,.8,.87,"bumperF","lamp","",.01,18,1),yt(t.wf*.75,ht,.62,.75);else for(let F of[-1,1])for(let G of i.id==="zenith"||i.id==="orion"?[.62,.9]:[.82]){let X=V(F*t.wf*G),et=.74,Y=it(X,et,!0,.012),nt=.085;for(let[z,rt,W,Z]of[["trim","chrome",nt*1.18,0],["lamp","",nt,.01]]){let pt=h("bumperF",z),ct=Cn[rt]||[1,1,1],Mt=pt.v([Y[0],Y[1],Y[2]+.02+Z],ct),Ft=-1;for(let Ot=0;Ot<=14;Ot++){let Lt=Ot/14*Math.PI*2,Jt=pt.v([Y[0]+Math.cos(Lt)*W,Y[1]+Math.sin(Lt)*W,Y[2]+Z+.012],ct);Ft>=0&&pt.i.push(Mt,Ft,Jt),Ft=Jt}}}if(!n.has("noGrille")){if(i.engine==="mid")for(let F of[-1,1])ft(!0,F*t.wf*.42,F*(t.wf+t.rF*.3),.2,.52,"bumperF","trim","black",.006);else if(i.off>1&&i.doors===4){ft(!0,-t.wf*.62,t.wf*.62,.55,.9,"bumperF","trim","black",.007,10);for(let F=-3;F<=3;F++)ft(!0,F*t.wf*.17-.018,F*t.wf*.17+.018,.57,.88,"bumperF","trim",n.has("chrome")?"chrome":"metal",.014,1,1)}else ft(!0,-t.wf*.44,t.wf*.44,.64,.86,"bumperF","trim","black",.007,8);if(n.has("chrome"))for(let F of[.64,.75,.86])ft(!0,-t.wf*.46,t.wf*.46,F-.012,F+.012,"bumperF","trim","chrome",.014,8,1)}ft(!0,-t.wf*.78,t.wf*.78,.17,.44,"bumperF","trim","black",.007,10),ft(!0,-.26,.26,.47,.6,"bumperF","trim","white",.016,2,1);let kt=t.wr+t.rR*.7;(dt==="bar"||dt==="slim")&&ft(!1,-kt,kt,.76,.86,(i.engine==="ev","bumperR"),"tail","",.01,18,2);for(let F of[-1,1])ft(!1,F*t.wr*(dt==="wide"?.55:.8),F*kt,dt==="square"?.5:.64,.88,"bumperR","tail","",.009,7,2);if(ft(!1,-.26,.26,.52,.66,"trunk","trim","white",.014,2,1),ft(!1,-t.wr*.7,t.wr*.7,.1,.27,"bumperR","trim","black",.007,8),i.engine!=="ev")for(let F of i.hp>400?[-1,1]:[1])d("bumperR","metal",[F*t.wr*.6,i.gc+.09,t.zR+.2],[F*t.wr*.6,i.gc+.09,t.zR-.035],.042);let At=t.zR,It=t.shoulder(At+.15),Kt=(F,G,X)=>{f("trunk","trim","black",0,It+F,At+.16,G,.03,X,-.12,4);for(let et of[-1,1])f("trunk","trim","black",et*G*.32,It+F/2,At+.2,.025,F,.12),f("trunk","paint","",et*G/2,It+F-.02,At+.16,.02,.15,X*1.1)};if(n.has("wing")&&!n.has("roofspoiler")&&Kt(.17,t.hw*1.75,.22),n.has("bigwing")&&Kt(.3,t.hw*1.95,.32),n.has("lip")&&f("trunk","paint","",0,It+.03,At+.1,t.wr*1.7,.035,.16,-.25,3),n.has("roofspoiler")&&f("shell","paint","",0,c-.045,o-.1,tt*1.85,.035,.28,.08,3),n.has("splitter")&&u(b(-1,1,12),[0,1],(F,G)=>{let X=V(F*(t.wf+t.rF*.6));return[X[0]+X[2]*(G*.1-.05),i.gc+.015,X[1]+X[3]*(G*.1-.05)]},()=>["bumperF","trim","black"]),n.has("scoop")&&(f("hood","paint","",0,mt(s+.45,0)+.03,s+.45,.5,.07,.42,.06,2),f("hood","trim","black",0,mt(s+.66,0)+.028,s+.665,.42,.045,.01)),n.has("roofscoop")&&(f("shell","paint","",0,c+.03,r-.22,.34,.08,.36),f("shell","trim","black",0,c+.03,r-.035,.28,.05,.01)),n.has("intake"))for(let F of[-1,1]){let G=Math.max(L-.12,m+y+.12);f("shell","trim","black",F*(t.halfW(G)+0),ie(i.gc,t.shoulder(G),.62),G,.05,.2,.3,.25)}if(n.has("flaps"))for(let F of[-1,1])for(let G of[g,m])f("shell","trim","seat",F*(t.hw-i.ww/2-.02),l*.62,G-y-.05,i.ww+.04,l*.75,.015);if(n.has("lamps"))for(let F of[-.45,-.16,.16,.45]){let G=it(V(F),.92,!0,.05);f("bumperF","trim","black",F,G[1]+.03,G[2],.21,.2,.07),f("bumperF","lamp","",F,G[1]+.03,G[2]+.04,.16,.15,.012)}if(n.has("rack")){for(let F of[-1,1])d("shell","black",[F*tt*.92,c+.05,r-.15],[F*tt*.92,c+.05,o+.05],.022);for(let F=0;F<4;F++){let G=ie(r-.25,o+.15,F/3);d("shell","black",[-tt*.92,c+.05,G],[tt*.92,c+.05,G],.016)}}if(n.has("lightbar")){f("shell","trim","black",0,c+.06,r-.08,tt*1.6,.11,.08);for(let F=-2;F<=2;F++)f("shell","lamp","",F*tt*.3,c+.06,r-.035,tt*.24,.075,.012)}if(n.has("cage"))for(let F of[-1,1])d("shell","metal",[F*tt*.86,c-.09,q-.3],[F*N*.9,St+.1,q-.36],.022),d("shell","metal",[F*tt*.86,c-.09,q-.3],[-F*N*.8,St+.2,q-.36],.018);if(n.has("hoops"))for(let F of[-1,1]){let G=F*Tt*.45,X=q-.3,et=t.shoulder(X),Y=null;for(let nt=0;nt<=8;nt++){let z=nt/8*Math.PI,rt=[G+Math.cos(z)*.17,et-.04+Math.sin(z)*.24,X];Y&&d("shell","chrome",Y,rt,.02),Y=rt}}if(n.has("bullbar")){let F=t.zF+.06;for(let G of[-1,1])d("bumperF","dark",[G*.42,i.gc,F-.1],[G*.38,t.shoulder(t.zF)-.08,F],.032);for(let G of[.35,.75])d("bumperF","dark",[-.62,ie(i.gc,t.shoulder(t.zF),G),F],[.62,ie(i.gc,t.shoulder(t.zF),G),F],.028)}let bt=(F,G,X,et,Y,nt=16,z="z")=>{let rt=h(F,"trim"),W=[];for(let[Z,pt,ct]of Y)for(let Mt=0;Mt<=nt;Mt++){let Ft=Mt/nt*Math.PI*2,Ot=Math.cos(Ft)*pt,Lt=Math.sin(Ft)*pt;W.push(rt.v(z==="z"?[X+Ot,et+Lt,Z]:[X+Ot,et+Z,z+Lt],Cn[ct||G]))}for(let Z=0;Z<Y.length-1;Z++)for(let pt=0;pt<nt;pt++){let ct=Z*(nt+1)+pt,Mt=ct+nt+1;rt.i.push(W[ct],W[ct+1],W[Mt+1],W[ct],W[Mt+1],W[Mt])}};if(n.has("rocket")){let F=ie(i.gc,t.shoulder(t.zF),.62);bt("bumperF","red",0,F,[[t.zF-.12,.27],[t.zF+.05,.25],[t.zF+.22,.17],[t.zF+.36,.08],[t.zF+.42,0]]);let G=(X,et,Y,nt,z)=>bt(X,"metal",et,Y,[[nt+.3,z*.62],[nt+.12,z*.7],[nt-.02,z,"chrome"],[nt-.02,z*.86,"dark"],[nt+.14,z*.5,"black"],[nt+.14,0,"amber"]],18);G("bumperR",0,i.gc+.38,At-.2,.27);for(let X of[-1,1]){let et=X*t.wr*.62,Y=It+.17,nt=At+.02,z=At+.95;bt("trunk","white",et,Y,[[nt,.13,"metal"],[nt+.02,.15],[nt+.2,.15],[nt+.2,.152,"red"],[nt+.3,.152,"red"],[nt+.3,.15],[z-.2,.15],[z-.2,.152,"red"],[z-.05,.11,"red"],[z+.08,0,"red"]]),G("trunk",et,Y,nt-.12,.12);for(let rt=0;rt<4;rt++)f("trunk","trim","red",X*(t.wr*.62+.24+rt*.05),Y+.02+rt*.045,nt+.26-rt*.055,.055,.03,.42-rt*.07)}for(let X=0;X<7;X++)f("trunk","trim",X>4?"white":"red",0,It+.05+X*.075,At+.42-X*.055,.03,.078,.62-X*.07);for(let X of[-1,1])u(k.filter(et=>et<=D-w&&et>=L+w),[.5,.62],(et,Y)=>[X*(t.halfW(et)+M(Y,et,!0)+.006),ie(E(et),t.shoulder(et),Y),et],()=>[X>0?"doorL":"doorR","trim","red"])}if(n.has("frog")){let F=(X,et,Y,nt,z,rt,W=-1.57,Z=1.57)=>{let pt=[];for(let ct=0;ct<=8;ct++){let Mt=W+(Z-W)*ct/8;pt.push([Math.sin(Mt)*rt,Math.cos(Mt)*rt])}bt(X,et,Y,nt,pt,16,z)};for(let X of[-1,1]){let et=X*tt*.62,Y=c+.1,nt=r-.2;F("shell","leaf",et,Y-.03,nt-.03,.235),F("shell","white",et,Y+.015,nt+.05,.2),bt("shell","black",et,Y+.03,[[nt+.17,.13],[nt+.262,.1],[nt+.275,0]]),bt("shell","white",et+.04,Y+.07,[[nt+.27,.035],[nt+.285,0]])}let G=null;for(let X=0;X<=14;X++){let et=X/7-1,Y=it(V(et*(t.wf+t.rF*.5)),.3+.24*et*et,!0,.012);G&&d("bumperF","red",G,Y,.03),G=Y}for(let X of[-1,1]){let et=it(V(X*.1),.8,!0,0);bt("bumperF","leaf",et[0],et[1],[[et[2]-.01,.035],[et[2]+.015,.03],[et[2]+.015,0]])}for(let[X,et,Y]of[[.3,1.2,.12],[-.38,1.02,.15],[-.08,1.4,.09],[.45,.9,.08]]){let nt=h("hood","trim"),z=(Z,pt)=>mt(pt,Z/t.hw)+.012,rt=nt.v([X,z(X,et),et],Cn.leaf),W=[];for(let Z=0;Z<=14;Z++){let pt=Z/14*6.2832,ct=X+Math.cos(pt)*Y,Mt=et+Math.sin(pt)*Y*.8;W.push(nt.v([ct,z(ct,Mt),Mt],Cn.leaf))}for(let Z=0;Z<14;Z++)nt.i.push(rt,W[Z+1],W[Z])}}if(n.has("jets")){let F=(G,X,et,Y,nt,z,rt)=>{let W=h(G,"trim"),Z=[];for(let pt=0;pt<=18;pt++){let ct=pt/18*Math.PI*2,Mt=Math.cos(ct),Ft=Math.sin(ct);for(let[Ot,Lt,Jt]of[[nt*1.18,z,"metal"],[nt*1.18,0,"metal"],[nt,0,"chrome"],[nt*.8,z*.9,"dark"],[0,z*.9,"black"]])Z.push(W.v(rt?[X+Mt*Ot,et+Ft*Ot,Y+Lt]:[X+Mt*Ot,et+Lt,Y+Ft*Ot],Cn[Jt]))}for(let pt=0;pt<18;pt++)for(let ct=0;ct<4;ct++){let Mt=Z[pt*5+ct],Ft=Z[pt*5+5+ct],Ot=Z[pt*5+6+ct],Lt=Z[pt*5+1+ct];W.i.push(Mt,Ft,Ot,Mt,Ot,Lt)}};for(let[G,X]of $r(i))F("shell",G,i.gc-.035,X,.2,.12,!1);for(let G of[-1,1])F("bumperR",G*t.wr*.42,i.gc+.22,t.zR-.03,.085,.16,!0)}let Dt=(F,G,X,et,Y)=>{let nt=l*.92,z=h(F,"trim");for(let[rt,W,Z,pt]of[[nt,nt*.6,"black",.12],[nt*.6,0,"metal",.07]]){let ct=[];for(let Mt=0;Mt<=16;Mt++){let Ft=Mt/16*Math.PI*2;for(let[Ot,Lt]of[[rt,-pt],[rt,pt],[W,pt]]){let Jt=Math.cos(Ft)*Ot,re=Math.sin(Ft)*Ot;ct.push(z.v(Y==="y"?[G+Jt,X+Lt,et+re]:[G+Jt,X+re,et-Lt],Cn[Z]))}}for(let Mt=0;Mt<16;Mt++)for(let Ft=0;Ft<2;Ft++){let Ot=ct[Mt*3+Ft],Lt=ct[Mt*3+3+Ft],Jt=ct[Mt*3+4+Ft],re=ct[Mt*3+1+Ft];z.i.push(Ot,Lt,Jt,Ot,Jt,re)}}};if(n.has("spareback")&&Dt("trunk",0,t.shoulder(At)-.18,At-.13,"z"),n.has("spare")&&Dt("shell",0,t.shoulder(At)+.05,ie(a,At,.55),"y"),n.has("livery"))for(let F of[1,-1])for(let[G,X,et]of[[.36,.44,"white"],[.47,.52,"black"]])u(k.filter(Y=>Y<=D-w&&Y>=L+w),[G,X],(Y,nt)=>[F*(t.halfW(Y)+M(nt+(Y-D)*.05,Y,!0)+.006),ie(E(Y),t.shoulder(Y),nt+(Y-D)*.05),Y],()=>[F>0?"doorL":"doorR","trim",et]);return p()}function Yf(i){let t={};for(let{mat:n,geo:s}of i)(t[n]||(t[n]=[])).push(s);let e=[];for(let n in t){let s=t[n],r=0,o=0;for(let f of s)r+=f.attributes.position.count,o+=f.index.count;let a=Object.keys(s[0].attributes),c=new ne;for(let f of a){let d=s[0].attributes[f].itemSize,p=new Float32Array(r*d),y=0;for(let g of s)p.set(g.attributes[f].array,y),y+=g.attributes[f].array.length;c.setAttribute(f,new oe(p,d))}let l=new Uint32Array(o),h=0,u=0;for(let f of s){let d=f.index.array;for(let p=0;p<d.length;p++)l[h+p]=d[p]+u;h+=d.length,u+=f.attributes.position.count}c.setIndex(new oe(l,1)),e.push({mat:n,geo:c})}return e}function Zf(i){let t=i.wr,e=i.ww,n=i.off>1,s=t*(n?.6:.72),r=[],o=[],a=[],c=(M,v,b,A)=>(r.push(M,v,b),o.push(...A),r.length/3-1),l=[.028,.028,.03],h=i.id==="shin"||i.id==="swift"||n?Cn.bronze:["draco","dune"].includes(i.id)?Cn.white:[.55,.57,.6],u=[.06,.06,.065],f=28,d=[[-e*.44,s,l],[-e/2,t*.9,l],[-e*.4,t*.985,l],[-e*.2,t,l],[e*.2,t,l],[e*.4,t*.985,l],[e/2,t*.9,l],[e*.44,s,l],[e*.45,s*1,h],[e*.42,s*.93,h],[e*.1,s*.9,u],[-e*.35,s*.9,u],[-e*.35,.02,u]],p=d.map(([M,v,b])=>Array.from({length:f+1},(A,w)=>{let S=w/f*Math.PI*2,R=n&&v>t*.97&&w%2?.965:1;return c(M,Math.cos(S)*v*R,Math.sin(S)*v*R,b)}));for(let M=0;M<d.length-1;M++)for(let v=0;v<f;v++)a.push(p[M][v],p[M][v+1],p[M+1][v+1],p[M][v],p[M+1][v+1],p[M+1][v]);let y=i.spokes;for(let M=0;M<y;M++){let v=M/y*Math.PI*2,b=y>7?.09:.16,A=e*.3,w=e*.4,S=(T,C,L)=>c(L,Math.cos(T)*C,Math.sin(T)*C,h),R=[S(v-b*2,s*.2,A),S(v+b*2,s*.2,A),S(v+b,s*.95,w),S(v-b,s*.95,w)],D=[S(v-b*2,s*.2,A-.04),S(v+b*2,s*.2,A-.04),S(v+b,s*.95,w-.05),S(v-b,s*.95,w-.05)];a.push(R[0],R[1],R[2],R[0],R[2],R[3],R[0],R[3],D[3],R[0],D[3],D[0],R[1],D[1],D[2],R[1],D[2],R[2])}let g=c(e*.36,0,0,h),m=-1;for(let M=0;M<=12;M++){let v=M/12*Math.PI*2,b=c(e*.32,Math.cos(v)*s*.24,Math.sin(v)*s*.24,h);m>=0&&a.push(g,m,b),m=b}let _=[.3,.3,.32],E=c(e*.05,0,0,_);m=-1;for(let M=0;M<=20;M++){let v=M/20*Math.PI*2,b=c(e*.05,Math.cos(v)*s*.74,Math.sin(v)*s*.74,_);m>=0&&a.push(E,m,b),m=b}let x=new ne;return x.setAttribute("position",new Wt(r,3)),x.setAttribute("color",new Wt(o,3)),x.setIndex(a),x.computeVertexNormals(),x}function $f(i){let t=ri(i),e=(r,o)=>`${((t.zF-r)*100).toFixed(0)},${((2.1-o)*100).toFixed(0)}`,n=[];for(let r=0;r<=40;r++){let o=ie(t.zF,t.zR,r/40);n.push(e(o,t.top(o)))}for(let r of[t.zAR,t.zAF]){n.push(e(r-i.wr*1.1,i.gc+.05));for(let o=0;o<=8;o++){let a=Math.PI*(1-o/8);n.push(e(r+Math.cos(a)*i.wr*1.1,i.wr+Math.sin(a)*i.wr*1.1))}n.push(e(r+i.wr*1.1,i.gc+.05))}let s=r=>`<circle cx="${((t.zF-r)*100).toFixed(0)}" cy="${((2.1-i.wr)*100).toFixed(0)}" r="${(i.wr*92).toFixed(0)}"/>`;return`<svg viewBox="-10 0 580 215" aria-hidden="true"><polygon points="${n.join(" ")}"/>${s(t.zAF)}${s(t.zAR)}</svg>`}var ey=H,Ie=i=>new zt(i).toArray(),gs=Ie("#33353a"),qi=Ie("#50535a"),In=Ie("#b9bdc2"),ny=Ie("#8f4f22"),Jf=Ie("#6d7278"),Ra=class extends vn{constructor(t,e=0,n=Math.PI*2){super(),this.f=t,this.a=e,this.b=n}getPoint(t,e=new ey){return e.set(...this.f(this.a+(this.b-this.a)*t),0)}},xs=(i,t,e=72,n=12)=>new Wr(new Ra(i),e,t,n,!0),Jr=i=>t=>[Math.cos(t)*i,Math.sin(t)*i],Pn=(i,t,e,n,s=.012,r=0)=>new rn(e-t,n,s).translate((t+e)/2,0,r).rotateZ(i),Yi=(i,t=.035,e=40,n=0)=>new He(i*1.12,i,t,e).rotateX(Math.PI/2).translate(0,0,n),Kf=(i,t,e,n,s,r)=>new rn(i,t,e).translate(n,s,r),me=Math.PI,Aa=(i,t,e=.35)=>new Nn(i,t,10,8,e).rotateZ(me/2-e/2),$n=(i,t,e,n=.008)=>new He(n,n,.008,12).rotateX(me/2).translate(i,t,e);function Qf(i){let t=ur(i),e=Ie(t.acc),n=Ie(t.seat),s=[],r=[],o=[],a=(h,u)=>{let f=h.index?h.toNonIndexed():h,d=f.attributes.position;s.push(...d.array),o.push(...f.attributes.normal.array);for(let p=0;p<d.count;p++)r.push(...u)};({three(){a(xs(Jr(.17),.016),gs),a(Aa(.17,.0172,.16),e),a(Yi(.046),qi);for(let h of[0,me,-me/2])a(Pn(h,.03,.165,.028),qi),a(Pn(h,.06,.15,.008,.004,-.008),In);for(let h of[-1,1])a(xs(u=>[h*.169+Math.cos(u)*.003,.035+Math.sin(u)*.02],.0145,20,10),gs);a($n(0,0,-.019,.014),e)},flat(){a(xs(u=>{let f=Math.cos(u)*.168,d=Math.sin(u)*.16;return[f,d<-.112?-.112+(d+.112)*.12:d]},.0165,96),gs),a(Aa(.161,.018,.12),e),a(Yi(.05,.035,6),qi);for(let u of[-.12,me+.12])a(Pn(u,.03,.165,.044),qi),a(Pn(u,.055,.15,.006,.004,-.009),e);for(let u of[-1,1]){a(Pn(-me/2+u*.35,.03,.115,.016),In);for(let[f,d]of[[.075,.01],[.098,.006],[.088,-.026]])a($n(u*f,d-.006,-.012,.0075),u<0?Ie("#e0302a"):Ie("#f2c21a"));a(Kf(.03,.075,.006,u*.105,.045,.03),In)}},race(){let h=Jr(.16);a(xs(h,.018),Ie("#2a2b2f")),a(Aa(.16,.0192,.2),Ie("#ffcf26")),a(Yi(.04,.05,40,.02),In),a(Yi(.03,.02,24,-.008),gs);for(let u of[0,me,-me/2])a(Pn(u,.02,.155,.034,.006),gs),a($n(Math.cos(u)*.12,Math.sin(u)*.12,-.002,.009),In);for(let u=0;u<6;u++)a($n(Math.cos(u*me/3+.5)*.034,Math.sin(u*me/3+.5)*.034,-.002,.004),In);a($n(-.07,.022,-.004,.01),e),a($n(.07,.022,-.004,.01),Ie("#e0302a")),a($n(0,0,-.022,.018),e)},wood(){a(xs(Jr(.182),.0115,80),ny),a(new Nn(.172,.003,6,72),In),a(Yi(.038,.03),In),a(Yi(.026,.012,32,-.02),Ie("#5a1622"));for(let h of[.12,me-.12,-me/2]){a(Pn(h,.02,.176,.022,.005),In);for(let u of[.07,.1,.13])a($n(Math.cos(h)*u,Math.sin(h)*u,-.001,.0065),Ie("#191a1c"))}for(let h=0;h<16;h++)a($n(Math.cos(h*me/8+.2)*.182,Math.sin(h*me/8+.2)*.182,-.0085,.003),In)},lux(){a(xs(Jr(.176),.0165),gs);for(let h of[0,me])a(new Nn(.176,.0172,12,20,1.2).rotateZ(h-.6),n);a(new He(.056,.05,.04,40).rotateX(me/2).scale(1.2,.9,1),Ie(t.main)),a(new Nn(.02,.003,8,32).translate(0,0,-.021),In);for(let h of[.1,me-.1,-me/2-.45,-me/2+.45])a(Pn(h,.03,.17,.026),qi),a(Pn(h,.07,.165,.006,.004,-.008),In)},jeep(){a(xs(Jr(.186),.018),gs),a(new rn(.13,.095,.04),qi),a(new rn(.06,.02,.004).translate(0,.008,-.022),In);for(let h of[.22,me-.22,-.75,me+.75])a(Pn(h,.05,.182,.032,.016),qi);for(let h of[-1,1])a(Kf(.02,.045,.006,h*.088,.012,-.012),Jf);a(Aa(.186,.0188,.1),e)},yoke(){let h=d=>{let p=Math.cos(d),y=Math.sin(d),g=.62;return[Math.sign(p)*Math.abs(p)**g*.176,Math.sign(y)*Math.abs(y)**g*.118]},u=-me-.72,f=.72;a(new Wr(new Ra(h,u,f),90,.0165,12,!1),Ie("#3c3f45"));for(let d of[u,f]){let[p,y]=h(d);a(new qn(.0165,14,10).translate(p,y,0),Ie("#3c3f45"))}a(new He(.055,.05,.03,40).rotateX(me/2).scale(1.35,.72,1),Ie(t.main));for(let d of[0,me])a(Pn(d,.05,.172,.036,.014),Ie(t.main)),a(Pn(d,.075,.15,.005,.003,-.0085),e);for(let d of[-1,1])a($n(d*.115,0,-.013,.0085),qi);a($n(0,0,-.017,.009),e)},brick(){a(new Nn(.165,.021,8,28),Ie("#2b2e33")),a(Yi(.05,.05,28),Ie("#2b2e33")),a(Yi(.03,.03,20,-.034),t.acc?e:Jf);for(let h of[me/2,me/2+me*2/3,me/2-me*2/3])a(Pn(h,.03,.165,.045,.03),Ie("#2b2e33"))}})[t.wheel]();let l=new ne;return l.setAttribute("position",new Wt(s,3)),l.setAttribute("normal",new Wt(o,3)),l.setAttribute("color",new Wt(r,3)),l}var Kr=new H;function Fn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Kr.copy(t),Kr[n]=0,Kr.normalize();let l=.5*o/(o+a),h=1-Kr.angleTo(i)/c;return Math.sign(Kr[e])===1?h*l:a/(o+a)+l+l*(1-h)}var fr=class extends rn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new H,c=new H,l=new H(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,p=new H,y=.5/s;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*y,c.y-=Math.sign(c.y)*y,c.z-=Math.sign(c.z)*y,c.normalize(),h[g+0]=l.x*Math.sign(a.x)+c.x*r,h[g+1]=l.y*Math.sign(a.y)+c.y*r,h[g+2]=l.z*Math.sign(a.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/d)){case 0:p.set(1,0,0),f[m+0]=Fn(p,c,"z","y",r,n),f[m+1]=1-Fn(p,c,"y","z",r,e);break;case 1:p.set(-1,0,0),f[m+0]=1-Fn(p,c,"z","y",r,n),f[m+1]=1-Fn(p,c,"y","z",r,e);break;case 2:p.set(0,1,0),f[m+0]=1-Fn(p,c,"x","z",r,t),f[m+1]=Fn(p,c,"z","x",r,n);break;case 3:p.set(0,-1,0),f[m+0]=1-Fn(p,c,"x","z",r,t),f[m+1]=1-Fn(p,c,"z","x",r,n);break;case 4:p.set(0,0,1),f[m+0]=1-Fn(p,c,"x","y",r,t),f[m+1]=1-Fn(p,c,"y","x",r,e);break;case 5:p.set(0,0,-1),f[m+0]=Fn(p,c,"x","y",r,t),f[m+1]=1-Fn(p,c,"y","x",r,e);break}}};var Ei=Math.PI,jf=Ei*.78,iy=Ei*2.22,Qe="Rubik,sans-serif",td='"Russo One",Rubik,sans-serif',sy=i=>i,Ih=i=>Math.max(0,Math.min(1,i)),Qr={face:["#1b2027","#07090c"],ink:"#f2f4f5",sub:"#9fb0ba",rim:"#59616b",needle:"#ff4a35"},Ph={face:["#fbf3dd","#e6d8b4"],ink:"#2a221a",sub:"#6b5a42",rim:"#cfd3d6",needle:"#c02418"},ed={face:["#ffffff","#f4f3ee"],ink:"#17181c",sub:"#17181c",rim:"#17181c",needle:"#d3161b"};function La(i,t,e,n,s,r,o,a,c,l,h=sy){let u=y=>jf+(iy-jf)*Ih(y/s),f=n/104,d=i.createRadialGradient(t,e,n*.2,t,e,n);d.addColorStop(0,l.face[0]),d.addColorStop(1,l.face[1]),i.fillStyle=d,i.beginPath(),i.arc(t,e,n,0,7),i.fill(),i.lineWidth=3,i.strokeStyle=l.rim,i.stroke(),a<s&&(i.strokeStyle="#e0302a",i.lineWidth=7*f,i.beginPath(),i.arc(t,e,n-8*f,u(a),u(s)),i.stroke()),i.strokeStyle=i.fillStyle=l.ink,i.font=`600 ${15*f+1}px ${Qe}`,i.textAlign="center",i.textBaseline="middle";for(let y=0;y<=s+.001;y+=r/2){let g=u(y),m=Math.abs(y/r-Math.round(y/r))<.01,_=(m?13:7)*f,E=Math.cos(g),x=Math.sin(g);i.lineWidth=m?3:1.5,i.beginPath(),i.moveTo(t+E*(n-5*f),e+x*(n-5*f)),i.lineTo(t+E*(n-5*f-_),e+x*(n-5*f-_)),i.stroke(),m&&i.fillText(h(y),t+E*(n-31*f),e+x*(n-31*f))}i.fillStyle=l.sub,i.font=`500 ${13*f+1}px ${Qe}`,i.fillText(c,t,e+n*.62);let p=u(o);i.strokeStyle=l.needle,i.lineWidth=5*f,i.lineCap="round",i.beginPath(),i.moveTo(t-Math.cos(p)*14*f,e-Math.sin(p)*14*f),i.lineTo(t+Math.cos(p)*(n-16*f),e+Math.sin(p)*(n-16*f)),i.stroke(),i.lineCap="butt",i.fillStyle=l===Qr?"#20262c":l.ink,i.beginPath(),i.arc(t,e,11*f,0,7),i.fill()}var ue=(i,t,e,n,s,r,o=td,a="center")=>{i.font=`${o===td?400:600} ${s}px ${o}`,i.fillStyle=r,i.textAlign=a,i.textBaseline="middle",i.fillText(t,e,n)},ys=i=>i.flight?.on?"FLY":i.reverse?"R":i.spec.engine==="ev"?"D":i.gear,Ca=i=>Math.round(i.speed*3.6),Ch=(i,t,e,n,s=38,r="#23282e")=>{ue(i,"(P)",e-s/2,n,13,t.input.hand&&!t.flight?.on?"#ff4a35":r,Qe),ue(i,"(!)",e+s/2,n,13,t.engine*t.trans<.97?"#ffb020":r,Qe)},nd=i=>Math.asin(Math.max(-1,Math.min(1,i.R[3]))),ry=i=>Math.asin(Math.max(-1,Math.min(1,i.R[5]))),oy=i=>Math.round(Math.abs(i)*57.3)+"\xB0";function Ia(i,t,e,n,s=104){t.spec.engine==="ev"?La(i,e,112,s,100,20,(t.thr||0)*100,90,"\u043C\u043E\u0449\u043D\u043E\u0441\u0442\u044C, %",n):La(i,e,112,s,Math.ceil(t.red/1e3),1,t.rpm/1e3,t.spec.rpm/1e3,"\u043E\u0431/\u043C\u0438\u043D \xD71000",n)}var Pa=(i,t,e,n,s,r=104)=>La(i,e,112,r,s,s>260?40:20,t.speed*3.6,9999,"\u043A\u043C/\u0447",n),id={twin(i,t,e){i.fillStyle="#050608",i.fillRect(0,0,512,224),Ia(i,t,112,Qr),Pa(i,t,400,Qr,e),ue(i,ys(t),256,104,40,"#fff"),Ch(i,t,256,190)},retro(i,t,e){i.clearRect(0,0,512,224),Ia(i,t,112,Ph),Pa(i,t,400,Ph,e),ue(i,ys(t),112,148,22,"#2a221a")},brick(i,t,e){i.fillStyle="#ffcf26",i.fillRect(0,0,512,224),Ia(i,t,112,ed),Pa(i,t,400,ed,e),ue(i,ys(t),256,112,46,"#17181c")},jeep(i,t,e){i.fillStyle="#0a0c0b",i.fillRect(0,0,512,224),Ia(i,t,96,Qr,90),Pa(i,t,416,Qr,e,90);let n=nd(t);i.save(),i.beginPath(),i.arc(256,96,56,0,7),i.fillStyle="#1d2622",i.fill(),i.clip(),i.translate(256,96),i.fillStyle="#4c5b3a",i.fillRect(-70,18,140,80),i.rotate(n),i.fillStyle=Math.abs(n)>.5?"#ff4a35":"#f2f4f5",i.fillRect(-26,-10,52,16),i.fillRect(-17,-24,34,16),i.fillRect(-27,4,10,12),i.fillRect(17,4,10,12),i.restore(),ue(i,oy(n),256,170,22,"#f2f4f5"),ue(i,ys(t),256,202,24,"#c8d08a")},digital(i,t,e,n){i.fillStyle="#050608",i.fillRect(0,0,512,224);let s=Ih(t.rpm/t.red),r=40;i.lineWidth=20;for(let o=0;o<r;o++){let a=Ei*.85+o/r*Ei*1.3;i.strokeStyle=o/r<s?o/r>t.spec.rpm/t.red-.04?"#ff3b30":n:"#1c2127",i.beginPath(),i.arc(256,128,104,a,a+Ei*1.3/r*.72),i.stroke()}ue(i,ys(t),256,122,84,"#fff"),ue(i,Math.round(t.rpm/100)*100,256,184,20,"#9fb0ba",Qe),ue(i,Ca(t),84,112,58,"#fff"),ue(i,"\u043A\u043C/\u0447",84,156,18,"#9fb0ba",Qe),ue(i,"\u043C\u043E\u0442\u043E\u0440",430,70,16,"#9fb0ba",Qe),ue(i,Math.round(t.engine*100)+"%",430,98,30,t.engine<.97?"#ffb020":"#fff"),ue(i,"\u043A\u043E\u0440\u043E\u0431\u043A\u0430",430,138,16,"#9fb0ba",Qe),ue(i,Math.round(t.trans*100)+"%",430,166,30,t.trans<.97?"#ffb020":"#fff")},race(i,t,e,n){i.fillStyle="#0b0d0a",i.fillRect(0,0,512,224);let s=Ih(t.rpm/t.red);for(let r=0;r<10;r++){let o=s>.55+r*.043;i.fillStyle=o?r<4?"#35e06a":r<7?"#ffcf26":"#ff3b30":"#23261f",i.beginPath(),i.arc(62+r*43,26,13,0,7),i.fill()}i.fillStyle="#23261f",i.fillRect(24,54,464,26),i.fillStyle=s>t.spec.rpm/t.red?"#ff3b30":n,i.fillRect(24,54,464*s,26),ue(i,ys(t),256,152,110,"#fff"),ue(i,Ca(t),104,142,62,"#fff"),ue(i,"\u043A\u043C/\u0447",104,190,20,"#9fb0ba",Qe),ue(i,Math.round(t.rpm/10)*10,408,142,42,"#fff"),ue(i,"\u043E\u0431/\u043C\u0438\u043D",408,190,20,"#9fb0ba",Qe),Ch(i,t,256,212,60,"#0b0d0a")},slim(i,t,e,n){if(i.fillStyle="#0b0e12",i.fillRect(0,0,512,224),t.flight?.on){i.save(),i.beginPath(),i.rect(140,14,232,196),i.clip(),i.translate(256,112),i.rotate(-nd(t));let r=ry(t)*230;i.fillStyle="#2f86d6",i.fillRect(-300,-400+r,600,400),i.fillStyle="#7a5232",i.fillRect(-300,r,600,400),i.fillStyle="#fff",i.fillRect(-300,r-1.5,600,3);for(let o of[-20,-10,10,20])i.fillRect(-26,r-o/57.3*230-1,52,2);i.restore(),i.fillStyle="#ffcf26",i.fillRect(186,109,46,6),i.fillRect(280,109,46,6),i.fillRect(253,109,6,6),ue(i,Ca(t),70,100,52,"#fff"),ue(i,"\u043A\u043C/\u0447",70,146,18,"#9fb0ba",Qe),ue(i,Math.round(t.flight.alt),442,100,52,"#fff"),ue(i,"\u0432\u044B\u0441\u043E\u0442\u0430, \u043C",442,146,18,"#9fb0ba",Qe);return}ue(i,Ca(t),256,92,96,"#fff"),ue(i,"\u043A\u043C/\u0447",256,154,20,"#9fb0ba",Qe),ue(i,ys(t),70,92,54,n);let s=t.thr||0;i.fillStyle="#20262d",i.fillRect(40,188,432,14),i.fillStyle=n,i.fillRect(40,188,432*s,14),ue(i,Math.round(s*100)+"%",442,92,40,"#fff"),ue(i,"\u043C\u043E\u0449\u043D\u043E\u0441\u0442\u044C",442,126,16,"#9fb0ba",Qe),Ch(i,t,256,26)}};function sd(i,t,e,n){i.fillStyle="#0d1116",i.fillRect(0,0,448,256),e&&i.drawImage(e,0,0,256,256),i.fillStyle="#0d1116",i.fillRect(256,0,192,256),i.fillStyle=n,i.fillRect(256,0,4,256),ue(i,t.spec.name,352,28,20,"#fff",Qe);let s=t.wheels;i.fillStyle="#39424c",i.fillRect(326,62,52,104),i.fillStyle="#0d1116",i.fillRect(332,92,40,40);for(let r of s)i.fillStyle=r.attached?"#7fe0a0":"#ff4a35",i.fillRect(r.x>0?312:380,r.z>0?68:134,12,26);ue(i,"\u043C\u043E\u0442\u043E\u0440 "+Math.round(t.engine*100)+"%",352,194,18,t.engine<.97?"#ffb020":"#c7d2da",Qe),ue(i,"\u043A\u043E\u043B\u0451\u0441\u0430 "+s.filter(r=>r.attached).length+" \u0438\u0437 4",352,224,18,"#c7d2da",Qe)}function rd(i,t){i.clearRect(0,0,448,150);let e=(s,r,o)=>{La(i,s,75,68,100,50,r*100,999,o,Ph)};e(75,t.engine,"\u043C\u043E\u0442\u043E\u0440"),e(373,t.trans,"\u043A\u043E\u0440\u043E\u0431\u043A\u0430"),i.fillStyle="#f3e9cf",i.beginPath(),i.arc(224,75,68,0,7),i.fill(),i.strokeStyle="#cfd3d6",i.lineWidth=3,i.stroke();let n=t.yaw;for(let[s,r]of[["\u0421",0],["\u0417",Ei/2],["\u042E",Ei],["\u0412",-Ei/2]]){let o=-Ei/2-(r-n);ue(i,s,224+Math.cos(o)*48,75+Math.sin(o)*48,20,s==="\u0421"?"#c02418":"#2a221a")}i.fillStyle="#c02418",i.beginPath(),i.moveTo(224,42),i.lineTo(233,78),i.lineTo(215,78),i.fill()}var De=Math.PI,jr=(i,t,e)=>i+(t-i)*e,Ye=i=>new zt(i).toArray(),Zi=(i,t)=>i.map(e=>Math.min(1,e*t)),fn=[.012,.012,.014],ye=[.5,.51,.53],Ti=[.03,.031,.034];function ay(i){let t=[],e=[],n=[],s=[];for(let[a,c]of i){let l=a.index?a.toNonIndexed():a,h=l.attributes.position,u=l.attributes.normal;for(let f=0;f<h.count;f+=3){let d=0,p=0,y=0;for(let g=f;g<f+3;g++)d+=Math.abs(u.getX(g)),p+=Math.abs(u.getY(g)),y+=Math.abs(u.getZ(g));for(let g=f;g<f+3;g++){let m=h.getX(g),_=h.getY(g),E=h.getZ(g);t.push(m,_,E),n.push(u.getX(g),u.getY(g),u.getZ(g)),e.push(...c),d>p&&d>y?s.push(E,_):p>y?s.push(m,E):s.push(m,_)}}a.dispose()}let r=new ne,o=(a,c)=>new Wt(a,c);return r.setAttribute("position",o(t,3)),r.setAttribute("normal",o(n,3)),r.setAttribute("color",o(e,3)),r.setAttribute("uv",o(s,2)),r}var te=(i,t,e,n,s,r,o=0,a=.02)=>new fr(i,t,e,2,Math.min(a,i/2.1,t/2.1,e/2.1)).rotateX(o).translate(n,s,r),$i=(i,t,e,n,s,r,o=0)=>new rn(i,t,e).rotateX(o).translate(n,s,r),Se=(i,t,e,n,s,r,o=0,a=20)=>new He(i,t,e,a).rotateX(o).translate(n,s,r),to=(i,t,e,n,s,r=0)=>new Nn(i,t,8,36).rotateX(r).translate(e,n,s),kn=(i,t,e)=>{let n=new H(...i),s=new H(...t).sub(n),r=new He(e,e,s.length(),12);return r.applyQuaternion(new nn().setFromUnitVectors(new H(0,1,0),s.clone().normalize())),r.translate(n.x+s.x/2,n.y+s.y/2,n.z+s.z/2)};function _s(i,t,e,n){let s=[],r=[],o=e-t;for(let c=0;c<=i;c++)for(let l=t;l<=e;l++)s.push(...n(c/i,l));for(let c=0;c<i;c++)for(let l=0;l<o;l++){let h=c*(o+1)+l;r.push(h,h+1,h+o+2,h,h+o+2,h+o+1)}let a=new ne;return a.setAttribute("position",new Wt(s,3)),a.setIndex(r),a.computeVertexNormals(),a}var Lh={};function od(i){if(Lh[i])return Lh[i];let t=document.createElement("canvas"),e=t.width=t.height=128,n=t.getContext("2d"),s=8,r=7,o=()=>(r=r*16807%2147483647)/2147483647;if(i==="carbon"){for(let l=0;l<8;l++)for(let h=0;h<8;h++){let u=(h+l)%4<2,f=n.createLinearGradient(h*16,l*16,h*16+(u?16:0),l*16+(u?0:16));f.addColorStop(0,u?"#8a8a8a":"#4a4a4a"),f.addColorStop(.5,u?"#e0e0e0":"#6e6e6e"),f.addColorStop(1,u?"#8a8a8a":"#4a4a4a"),n.fillStyle=f,n.fillRect(h*16,l*16,16,16)}s=22}else if(i==="wood"){n.fillStyle="#d8d8d8",n.fillRect(0,0,e,e);for(let c=0;c<70;c++){let l=o()*e,h=1+Math.floor(o()*2);n.strokeStyle=`rgba(${o()<.7?"40,20,8":"255,240,215"},${.12+o()*.3})`,n.lineWidth=.5+o()*2;for(let u of[-e,0,e]){n.beginPath();for(let f=0;f<=e;f+=8)n.lineTo(f,l+u+Math.sin(f/e*De*2*h+c)*3);n.stroke()}}s=5}else if(i==="brushed"){n.fillStyle="#d0d0d0",n.fillRect(0,0,e,e);for(let c=0;c<260;c++)n.fillStyle=`rgba(${o()<.5?"0,0,0":"255,255,255"},${o()*.16})`,n.fillRect(0,o()*e,e,1);s=7}else{n.fillStyle="#ececec",n.fillRect(0,0,e,e);for(let c=0;c<1100;c++){let l=o()*e,h=o()*e,u=2+o()*3;n.strokeStyle=`rgba(0,0,0,${.03+o()*.05})`;for(let f of[-e,0,e])for(let d of[-e,0,e])l+f<-6||l+f>e+6||h+d<-6||h+d>e+6||(n.beginPath(),n.arc(l+f,h+d,u,0,7),n.stroke())}s=14}let a=new Un(t);return a.wrapS=a.wrapT=Oi,a.repeat.set(s,s),a.anisotropy=4,a.colorSpace=Ne,Lh[i]=a}var cy={soft:[[.08,-.035],[.49,.004],[.82,.004],[.95,-.012],[null,-.04,.004],[null,-.1,0],[null,-.125,.03],[null,-.2,.025],[null,-.3,.06],[null,-.42,.2]],wedge:[[.08,-.035],[.45,-.004],[.8,.004],[.96,-.006],[null,-.02,-.006],[null,-.075,.035],[null,-.082,.02],[null,-.19,.06],[null,-.3,.1],[null,-.42,.22]],panel:[[.08,-.03],[.5,0],[.85,0],[.97,-.002],[null,-.012,0],[null,-.15,.03],[null,-.215,.045],[null,-.225,.06],[null,-.23,.12],[null,-.24,.2]],flat:[[.08,-.03],[.5,.004],[.9,.004],[.99,-.004],[null,-.03,-.008],[null,-.155,-.008],[null,-.175,.006],[null,-.2,.05],[null,-.27,.12],[null,-.36,.22]],upright:[[.08,-.03],[.5,0],[.86,0],[.98,-.008],[null,-.035,-.006],[null,-.16,-.006],[null,-.18,.012],[null,-.29,.012],[null,-.32,.04],[null,-.44,.2]],slim:[[.08,-.035],[.5,-.006],[.85,-.008],[.97,-.018],[null,-.03,-.004],[null,-.062,0],[null,-.074,.02],[null,-.09,.09],[null,-.14,.16],[null,-.24,.24]]},Da=class{constructor(t,e){let n=t.spec,s=this.T=ur(n),r=ri(n),[o,a,c,l]=n.cab,h=oi(n),u=r.shoulder(o),f=r.hw-.1,d=this.root=new Le,p=[],y=[],g=[],m=[],_=[],E=s.dash==="brick",x=Ye(s.main),M=Ye(s.seat),v=Ye(s.trim),b=Ye(s.acc),A=Zi(x,.55);this.v=t,this.own=[],this.t=0,this.map=e,this.live=[];let w=E?h.z+.075:h.dz,S=o-w,R=E?h.y+.12:u+.035,D=(ft,K,st,mt,gt,Et,wt,Q,tt,vt)=>{let Ct=document.createElement("canvas");Ct.width=wt,Ct.height=Q;let B=new Un(Ct);B.colorSpace=Ne;let Xt=new se(new on(ft,K),new Fe({map:B,transparent:!!vt,alphaTest:vt?.4:0}));Xt.rotation.set(-Et,De,0,"YXZ"),Xt.position.set(st,mt,gt),d.add(Xt),this.own.push(Xt.material,Xt.geometry,B);let lt=Ct.getContext("2d");this.live.push(()=>{tt(lt),B.needsUpdate=!0})};if(E)this.bricks(h,r,n,w,m,b);else{let ft=cy[s.dash].map(([lt,xt,ut])=>[lt===null?w+ut:o-S*lt,xt]),K=Math.min(f,r.halfW(o-.2)-.05),st=lt=>.05*lt*lt,mt=(lt,xt)=>{let ut=lt*2-1,[St,Tt]=ft[xt];return[ut*K,u+Tt-.012*ut*ut,St+(xt>2?st(ut):0)]},gt=lt=>{for(let xt=4;xt<9;xt++)if(lt<=ft[xt][1]&&lt>=ft[xt+1][1])return jr(ft[xt][0],ft[xt+1][0],(ft[xt][1]-lt)/(ft[xt][1]-ft[xt+1][1]));return w},Et=(lt,xt,ut,St=-1,Tt=1)=>_s(20,0,1,(N,I)=>{let q=jr(St,Tt,N),ht=I?xt:lt;return[q*K,u+ht-.012*q*q,gt(ht)+st(q)-ut]});p.push([_s(20,0,5,mt),x],[_s(20,5,9,mt),A]);let wt={soft:[-.052,-.098],wedge:[-.024,-.07],panel:[-.016,-.148],flat:[-.034,-.152],upright:[-.04,-.155],slim:[-.032,-.06]}[s.dash];if(g.push([Et(wt[0],wt[1],.004),v]),s.dash!=="panel"&&y.push([Et(wt[1]-.002,wt[1]-.01,.006),s.kind==="super"?b:ye]),s.glow&&_.push([Et(wt[1]-.012,wt[1]-.019,.007),b]),s.dash!=="panel")for(let lt=0;lt<90;lt++){let xt=lt/89*1.94-.97;p.push([$i(K*.013,.0022,.0022,xt*K,u+ft[3][1]-.012*xt*xt+.0065,ft[3][0]+st(xt)+.012),b])}let Q=lt=>st(lt/K),tt=[h.x+.29,.31,-.02,-h.x-.26].filter((lt,xt)=>(xt===0||xt===3)&&Math.abs(lt)<f-.09),vt=(wt[0]+wt[1])/2;for(let lt of s.vents==="round"?[...tt,-h.x+.02]:tt){let xt=u+vt,ut=gt(vt)+Q(lt);if(s.vents==="slat"){m.push([te(.13,.066,.02,lt,xt,ut+.004,0,.012),Ti]);for(let St=-1;St<=1;St++)y.push([te(.112,.005,.024,lt,xt+St*.017,ut-.002,.4,.002),Zi(ye,.45)])}else if(s.vents==="round"){m.push([Se(.04,.04,.02,lt,xt,ut,De/2,28),fn]),y.push([to(.042,.006,lt,xt,ut-.01),ye]);for(let St=-1;St<=1;St++)y.push([$i(.07-Math.abs(St)*.012,.004,.014,lt,xt+St*.02,ut-.008),ye])}else if(s.vents==="hex"){m.push([Se(.045,.052,.03,lt,xt-.004,ut-.004,De/2,6),fn]),y.push([new Nn(.047,.004,6,6).rotateZ(De/6).translate(lt,xt-.004,ut-.018),b]);for(let St=-1;St<=1;St++)y.push([$i(.064,.004,.01,lt,xt-.004+St*.018,ut-.016),Zi(ye,.5)])}else if(s.vents==="big"){m.push([te(.13,.105,.04,lt,xt,ut-.004,0,.01),Ti]);for(let St=-1;St<=1;St++)m.push([te(.108,.012,.03,lt,xt+St*.028,ut-.016,.3,.003),Zi(ye,.25)]);y.push([te(.02,.03,.012,lt,xt,ut-.034,0,.004),b])}}if(s.vents==="line"&&m.push([Et(-.036,-.046,.007,-.97,.97),fn]),s.gauge==="retro")for(let lt of[1,-1]){let xt=h.x+lt*.0928;p.push([Se(.077,.082,.1,xt,R+.012,w+.05,De/2,32),x]),y.push([to(.07,.0065,xt,R+.018,w-.012,-.18),ye])}else if(s.gauge==="slim")m.push([te(.35,.115,.012,h.x,R+.033,w-.002,.18,.02),fn],[$i(.06,.08,.02,h.x,u+.005,w+.02),Ti]);else if(s.gauge==="race"){m.push([te(.32,.158,.03,h.x,R+.016,w+.008,.18,.012),Ti]);for(let lt of[-1,1])for(let xt of[-1,1])y.push([Se(.005,.005,.006,h.x+lt*.151,R+.018+xt*.069,w-.012+xt*.012,De/2+.18,6),ye])}else{let lt=s.gauge==="jeep"?.36:.35;if(m.push([te(lt,.16,.02,h.x,R+.016,w+.004,.18,.02),fn]),s.gauge==="jeep")p.push([te(.4,.022,.13,h.x,R+.105,w+.02,.05,.01),x],[te(.022,.17,.12,h.x+.189,R+.02,w+.03,0,.01),x],[te(.022,.17,.12,h.x-.189,R+.02,w+.03,0,.01),x]);else{let xt=new He(.19,.2,.15,24,1,!0,-De/2,De).rotateX(De/2).scale(1,.55,1).translate(h.x,R-.02,w+.055);xt.computeVertexNormals(),p.push([xt,x],[new Nn(.19,.012,8,24,De).scale(1,.55,1).translate(h.x,R-.02,w-.02),s.kind==="super"?b:Zi(x,1.5)])}}this.middle(s,n,h,u,w,gt,{soft:p,metal:y,trim:g,gloss:m,glow:_},{M:x,LOW:A,SE:M,TR:v,AC:b});let Ct=o-.06,B=l+.1,Xt=[[.03,.012],[.075,.012],[.1,-.03],[.105,-.17],[.075,-.2],[.09,-.36],[.12,-.5]];for(let lt of[1,-1]){let xt=(N,I)=>{let q=jr(Ct,B,N),[ht,dt]=Xt[I];return[lt*(Math.min(r.halfW(q),r.hw)-n.tumble-ht),Math.max(n.gc+.05,r.shoulder(q)+dt),q]},ut=(N,I)=>lt*(Math.min(r.halfW(N),r.hw)-n.tumble-I),St=s.kind==="race";p.push([_s(14,0,2,xt),x],[_s(14,4,6,xt),A]),(St?g:p).push([_s(14,2,4,xt),St?v:M]);let Tt=h.eye[2];if(St)m.push([kn([ut(Tt+.45,.125),r.shoulder(Tt)-.1,Tt+.45],[ut(Tt+.2,.125),r.shoulder(Tt)-.1,Tt+.2],.012),b]);else{p.push([te(.07,.045,.46,ut(Tt,.125),r.shoulder(Tt)-.2,Tt+.14,0,.018),x]);let N=Math.min(o-.6,Tt+.35);y.push([te(.012,.022,.12,ut(N,.115),r.shoulder(N)-.075,N,0,.005),ye]);for(let I=0;I<3;I++)m.push([te(.02,.008,.022,ut(Tt,.13),r.shoulder(Tt)-.176,Tt+.2+I*.03,0,.003),fn])}s.glow&&_.push([_s(14,0,1,(N,I)=>{let q=jr(Ct-.05,B,N);return[ut(q,.102),r.shoulder(q)-.034-I*.006,q]}),b]),s.vents!=="line"&&!St&&m.push([Se(.055,.055,.01,0,0,0,0,24).rotateZ(De/2).translate(ut(o-.38,.098),r.shoulder(o-.38)-.36,o-.38),Ti])}if(this.seats(s,n,r,h,p,y,m,{M:x,SE:M,AC:b,LOW:A}),!n.open&&s.kind!=="race")for(let lt of[1,-1])p.push([te(.36,.014,.13,lt*.29,r.H-.075,a-.07,.12,.006),Zi(Ye(s.liner),1.2)]);if(s.bars)for(let lt of[1,-1])m.push([kn([lt*(r.hw*n.roofW-.07),r.H-.05,a-.03],[lt*(Math.min(r.halfW(o),r.hw)-n.tumble-.12),u-.06,o-.14],.019),b]);if(s.bars&&m.push([kn([-(r.hw*n.roofW-.06),r.H-.05,a-.03],[r.hw*n.roofW-.06,r.H-.05,a-.03],.019),b]),s.handle){let lt=-h.x,xt=u-.098,ut=gt(-.1)-.045;m.push([kn([lt-.13,xt,ut],[lt+.13,xt,ut],.014),Ti]);for(let St of[-1,1])y.push([kn([lt+St*.125,xt,ut],[lt+St*.125,xt,ut+.06],.012),ye])}}this.max=Math.ceil(t.vtop*3.6/40)*40+20;let T=s.gauge==="slim",C=T?.32:s.gauge==="race"?.29:.33;if(D(C,T?.1:C*224/512,h.x,R+(T?.035:.018),w-(s.gauge==="race"?.0085:.0125),.18,512,224,ft=>id[s.gauge](ft,t,this.max,s.acc),s.gauge==="retro"),E&&m.push([te(.35,.17,.03,h.x,R+.016,w+.007,.18,.008),b]),s.screen==="square"||s.screen==="gps"&&e){let ft=s.screen==="gps"?.13:.17,K=u+(s.screen==="gps"?.045:-.02),st=w-.042;D(ft,ft,0,K,st,.12,256,256,mt=>e&&mt.drawImage(e,0,0,256,256)),m.push([te(ft+.026,ft+.026,.022,0,K,st+.0135,.12,.01),fn]),s.screen==="gps"&&y.push([Se(.007,.007,.08,0,u-.03,st+.04,.4),ye])}else if(s.screen==="wide"){let K=.1657142857142857,st=u+(s.kind==="ev"?-.015:0),mt=w-.05,gt=-.03;D(.29,K,gt,st,mt,.12,448,256,Et=>sd(Et,t,e,s.acc)),m.push([te(.29+.02,K+.02,.014,gt,st,mt+.0095,.12,.006),fn])}else if(s.screen==="aux"){let K=.09040178571428571,st=u-.094,mt=w-.02;for(let gt of[-1,0,1])y.push([to(68/448*.27+.002,.004,gt*149/448*.27,st,mt),ye]);D(.27,K,0,st,mt-.001,0,448,150,gt=>rd(gt,t),!0)}let L=E?h.eye[2]+.42:Math.max(h.eye[2]+.42,jr(a,o,.22)),P=Math.min(r.H-.1,h.eye[1]+.13),O=E?-.02:0;this.rt=new Xn(360,110,{samples:0}),this.rt.texture.wrapS=Oi,this.rt.texture.repeat.x=-1,this.rt.texture.offset.x=1;let k=new se(new on(.215,.062),new Fe({map:this.rt.texture,color:14541798})),V=Math.atan2(h.eye[0]-O,L-h.eye[2])*.6;k.rotation.set(.1,De-V,0,"YXZ"),k.position.set(O+Math.sin(V)*.014,P,L-.0145*Math.cos(V)),d.add(k),this.own.push(k.material,k.geometry,this.rt),m.push([te(.235,.078,.026,0,0,0,0,s.kind==="race"?.004:.03).rotateY(-V).translate(O,P,L),s.kind==="retro"?ye:fn],[te(.014,.08,.014,O,P+.055,L+.02,.4,.004),fn]),this.mc=new ze(17,3.3,.5,700),this.mp=[O,P,r.zR-.1];let j=ft=>new Ce({vertexColors:!0,side:ce,...ft}),it=od("leather"),_t=s.tex&&od(s.tex);for(let[ft,K]of[[p,j({roughness:.78,envMapIntensity:.6,map:it})],[y,j({roughness:.28,metalness:.6})],[g,j({roughness:s.tex==="wood"?.3:s.tex==="brushed"?.45:.35,metalness:s.tex==="brushed"?.55:.1,map:_t||null})],[m,j({roughness:.32,envMapIntensity:.8})],[_,new Fe({vertexColors:!0,side:ce})]]){if(this.own.push(K),!ft.length)continue;let st=ay(ft),mt=new se(st,K);mt.frustumCulled=!1,mt.receiveShadow=!0,d.add(mt),this.own.push(st)}this.liner=new Ce({color:s.liner,roughness:.95,side:ce,envMapIntensity:.5}),this.own.push(this.liner),this.draw()}middle(t,e,n,s,r,o,a,c){let l=e.gc+.04,h=Math.max(l+.2,s-.42),{soft:u,metal:f,trim:d,gloss:p,glow:y}=a,{M:g,LOW:m,SE:_,TR:E,AC:x}=c,M=t.kind==="race",v=t.kind==="ev",b=(D,T,C,L=.014)=>{p.push([Se(L,L*1.1,.022,D,T,C-.008,De/2),Ti]),f.push([to(L*1.05,.0018,D,T,C-.018),ye])};if(M)d.push([$i(.2,.012,.8,0,h-.04,r-.34),E]),u.push([$i(.16,h-l-.04,.8,0,(h+l)/2-.02,r-.34),m]);else{u.push([te(.24,h-l,.95,0,(h+l)/2,r-.36,0,.03),v?g:m]),d.push([te(.2,.012,.44,0,h+.004,r-.27,0,.004),E]),u.push([te(.2,.09,.3,0,h+.05,r-.72,0,.03),_]);for(let D of[-.42,-.5])p.push([Se(.036,.036,.008,(D<-.45,1*-.045),h+.012,r+D,0,28),fn]),f.push([to(.037,.003,-.045,h+.016,r+D,De/2),ye])}let A=s-(t.screen==="aux"?.2:.165),w=o(A-s);if(t.toggles){let D=s-.105,T=o(-.105)-.008;for(let C=0;C<7;C++){let L=-.105+C*.035;f.push([Se(.008,.008,.006,L,D,T,De/2,6),ye],[kn([L,D,T],[L,D+(C%3?.018:-.018),T-.02],.0032),ye]),y.push([Se(.0045,.0045,.004,L,D+.034,T,De/2,12),C%3?Ye("#35e06a"):Ye("#ff3b30")])}p.push([Se(.014,.016,.02,-.15,D,T-.004,De/2),Ye("#e0302a")],[$i(.05,.04,.004,.155,D,T+.004),Ye("#ffcf26")]),f.push([Se(.01,.01,.018,.155,D,T-.004,De/2),ye])}else if(t.kind==="super"){for(let D of[-1,1])for(let T=0;T<4;T++)p.push([Se(.014,.016,.012,D*.045,h+.014,r-.12-T*.05,0,6),T===0?x:Ti]);p.push([te(.035,.03,.05,0,h+.02,r-.34,.3,.006),Ye("#e0302a")])}else if(!v&&t.screen!=="aux"){for(let D of[-.07,0,.07])b(D,A-.045,o(A-s-.045),.018);for(let D=0;D<5;D++)p.push([te(.03,.014,.01,-.072+D*.036,A-.005,w-.002,0,.003),D===2?x:Ti])}let S=(D,T,C,L)=>u.push([new Vi(L,C,16).translate(D,h+C/2,T),m]),R=r-.2;if(t.shift==="ball")S(0,R,.1,.055),f.push([Se(.007,.009,.13,0,h+.12,R),ye]),t.kind==="retro"?d.push([new qn(.028,20,14).translate(0,h+.19,R),E]):p.push([new qn(.03,20,14).translate(0,h+.19,R),fn],[Se(.02,.02,.004,0,h+.22,R),x]),u.push([te(.035,.035,.24,.07,h+.05,r-.36,.18,.015),g]);else if(t.shift==="auto")f.push([Se(.01,.014,.09,0,h+.05,R),ye]),u.push([te(.05,.05,.1,0,h+.11,R-.01,.1,.02),g]),d.push([te(.036,.008,.08,0,h+.137,R-.01,.1,.004),E]),f.push([Se(.024,.027,.018,.055,h+.018,R-.13),ye]);else if(t.shift==="tall")f.push([kn([.03,h-.03,R],[.03,h+.27,R-.02],.009),ye]),p.push([new qn(.03,20,14).translate(.03,h+.29,R-.02),fn]),f.push([kn([-.055,h-.03,R+.03],[-.055,h+.18,R-.01],.01),ye]),u.push([kn([-.055,h+.16,R-.006],[-.055,h+.31,R-.035],.017),x]);else if(t.shift==="twin")for(let[D,T,C]of[[.035,.22,R],[-.055,.13,R-.03]])S(D,C,.09,.045),f.push([kn([D,h+.05,C],[D,h+T-.02,C-.02],.008),ye]),p.push([Se(.024,.02,.045,D,h+T,C-.022),fn]),f.push([Se(.018,.018,.004,D,h+T+.024,C-.022),D>0?ye:x]);t.kind==="race"&&!e.open&&(p.push([Se(.05,.05,.26,-n.x,l+.08,r-.12,0,24).rotateZ(0),Ye("#d3161b")]),f.push([Se(.02,.03,.05,-n.x,l+.235,r-.12),ye]))}seats(t,e,n,s,r,o,a,{M:c,SE:l,AC:h,LOW:u}){for(let f of[s.x,-s.x]){let d=s.eye[2]-.06,p=Math.max(e.gc+.34,n.shoulder(0)-.38,s.eye[1]-.68),y=f<0,g=d-.17,m=t.seats==="sofa",_=t.seats==="bucket";if(r.push([te(m?.54:.44,.15,.5,f,p,d+.2,-.08,.05),l],[te(.44,.6,.13,f,p+.32,g,-.2,.05),l]),m)for(let E=-2;E<=2;E++)r.push([te(.075,.02,.44,f+E*.09,p+.074,d+.2,-.08,.01),Zi(l,1.12)],[te(.075,.52,.02,f+E*.082,p+.33,g+.067,-.2,.01),Zi(l,1.12)]);else for(let E of[-1,1]){let x=_?.26:.19;r.push([te(.09,x,.46,f+E*.225,p+.03,d+.18,-.08,.04),c],[te(.09,_?.66:.5,_?.24:.19,f+E*.21,p+(_?.34:.28),g+.04,-.2,.04),c]);for(let M=0;M<12;M++)r.push([$i(.003,.003,.018,f+E*.176,p+.082+(M-5.5)*.0028,d+0+M*.036,-.08),h])}if(_){if(y){r.push([te(.32,.24,.1,f,p+.72,g-.1,-.15,.05),c]);for(let E of[-1,1])a.push([te(.06,.035,.12,f+E*.09,p+.62,g-.075,0,.01),fn],[te(.05,.6,.008,f+E*.09,p+.32,g+.08,-.2,.003),h],[te(.05,.008,.3,f+E*.12,p+.09,d+.12,-.08,.003),h]);o.push([Se(.032,.032,.02,f,p+.12,d+.1,De/2-.4,24),ye])}}else if(y){r.push([te(.26,.17,.1,f,p+.7,g-.09,-.15,.04),m?l:c]);for(let E of[-1,1])o.push([te(.012,.1,.012,f+E*.05,p+.61,g-.075,-.15,.004),ye])}}}bricks(t,e,n,s,r,o){let l=Ye("#8f959b"),h=Ye("#2b2e33"),u=Ye("#2453b8"),f=Ye("#ffcf26"),d=Ye("#d3161b"),p=Ye("#19a56b"),y=Ye("#f4f3ee"),g=(M,v,b,A,w,S,R=.096,D=!0)=>{if(r.push([te(M*.08-.0015,R-.0015,v*.08-.0015,b,A+R/2,w,0,.004),S]),D)for(let T=0;T<M;T++)for(let C=0;C<v;C++)r.push([Se(.08*.3,.08*.3,.018,b+(T-(M-1)/2)*.08,A+R+.008,w+(C-(v-1)/2)*.08,0,16),S])},m=t.y-.14,_=s+.088,E=Math.floor((e.hw-.2)/.08);for(let M=0;M<2;M++)for(let v=-E+1+(M?1:0);v<E;v+=4){let b=M?[l,l,h][Math.abs(v)%3]:h;g(Math.min(4,E-v),2,(v+Math.min(4,E-v)/2)*.08,m+M*.096,_,b,.096,M===1)}g(2,1,-.32,m+2*.096,_,p),g(1,1,-.32,m+3*.096,_,f),g(2,1,-.04,m+2*.096,_,d,.096/3+.004),g(1,1,0,m+2*.096+.036,_,y,.096/3);for(let[M,v]of[[-.12,d],[-.04,f],[.04,p]])r.push([Se(.08*.32,.08*.32,.02,M,m+.096*1.5,_-.08-.008,De/2,20),v]);let x=n.gc+.12;for(let M=0;M<2;M++)g(2,6,0,x+M*.096,.02,M?l:h,.096,M===1);r.push([kn([0,x+2*.096,.12],[0,x+2*.096+.15,.09],.012),h],[new qn(.03,16,12).translate(0,x+2*.096+.16,.088),d]);for(let M=0;M<2;M++)g(5,5,-t.x,x+.05+M*.096,t.eye[2]+.02,u,.096,M===1);for(let M=0;M<5;M++)g(5,1,-t.x,x+.05+(M+2)*.096,t.eye[2]-.22,M===4?f:u,.096,M===4);g(4,4,t.x,x,t.eye[2]+.1,u),r.push([kn([t.x,t.y,t.z],[t.x,t.y-.05,s+.06],.03),h])}draw(){for(let t of this.live)t()}update(t){(this.t-=t)>0||(this.t=1/20,this.draw())}reflect(t,e,n){let s=this.v,r=this.mc,o=s.toWorld(...this.mp,[0,0,0]),a=s.toWorld(this.mp[0],this.mp[1]-.6,this.mp[2]-20,[0,0,0]),c=s.R,l=t.shadowMap.autoUpdate;r.position.set(...o),r.up.set(c[1],c[4],c[7]),r.lookAt(...a),n.visible=!1,t.shadowMap.autoUpdate=!1,t.setRenderTarget(this.rt),t.render(e,r),t.setRenderTarget(null),t.shadowMap.autoUpdate=l,n.visible=!0}dispose(){for(let t of this.own)t.dispose()}};var ke=.16,vs=.192,ad=[[2,4],[4,2],[2,3],[3,2],[2,2],[1,4],[4,1],[1,3],[3,1],[1,2],[2,1],[1,1]];function cd(i){let t=ri(i),e=Math.round(t.W/ke),n=Math.round(t.L/ke),s=i.gc,r=Math.round((t.H-s)/vs),[o,a,c,l]=i.cab,h=x=>(x-e/2+.5)*ke,u=x=>t.zR+(x+.5)*ke,f=x=>s+(x+.5)*vs,d=i.wr+.06,p=Math.max(t.zAR+d+.04,(o+l)/2-.5),y=(x,M,v)=>Math.abs(x)>t.hw-i.ww-.14&&[t.zAF,t.zAR].some(b=>Math.hypot(v-b,M-i.wr)<d+.05||Math.abs(v-b)<d&&M<i.wr),g=(x,M,v)=>{if(x<0||M<0||v<0||x>=e||M>=r||v>=n)return!1;let b=Math.abs(h(x)),A=f(M),w=u(v),S=t.shoulder(w);if(b>t.halfW(w)+.03||y(b,A,w))return!1;if(A<S+.05)return!0;let R=t.roof(w);return A<R+.03&&b<t.hw*(i.roofW+.12)+.02},m=(x,M,v)=>g(x,M,v)&&M>0?[[1,0,0],[-1,0,0],[0,1,0],[0,0,1],[0,0,-1]].some(([b,A,w])=>!g(x+b,M+A,v+w)):M===0&&g(x,M,v)&&(!g(x+1,M,v)||!g(x-1,M,v)||!g(x,M,v+1)||!g(x,M,v-1)),_=(x,M,v)=>{let b=h(x),A=Math.abs(b),w=f(M),S=u(v),R=t.shoulder(S),D=b>0?"L":"R",T=w>=R+.05,C=!g(x,M+1,v),L=!g(x,M,v+1)&&S>t.zAF,P=!g(x,M,v-1)&&S<t.zAR;if(T){let k=w>t.H-vs*1.1,V=t.hw*(i.roofW+.12)-ke,j=A>V-.02&&(!g(x,M,v+1)||!g(x,M,v-1)||Math.abs(S-(o+l)/2)<ke*.6);return k?["shell",A<ke*1.05?"white":"paint"]:j?["shell","paint"]:[S>a?"glassF":S<c?"glassB":"glass"+D,"clear"]}if(L||S>t.zF-.24&&w<R*.8)return L&&w>.42&&w<.72&&A>t.hw*.5&&A<t.hw*.86?["bumperF","yellow"]:L&&A<t.hw*.45&&w>.3&&w<.6?["bumperF","grey"]:["bumperF",M===0?"dark":"paint"];if(P||S<t.zR+.24&&w<R*.8)return P&&w>.5&&w<.82&&A>t.hw*.5?["bumperR","red"]:P&&A<ke*1.6&&w>.4&&w<.6?["bumperR","white"]:["bumperR",M===0?"dark":"paint"];if(M===0)return["shell","dark"];let O=A<ke*1.05?"white":"paint";return C&&S>o&&A<t.hw*.78?["hood",O]:C&&S<l&&A<t.hw*.78?["trunk",O]:S>o-.05?["fender"+D,"paint"]:S>p&&A>t.hw*.6?["door"+D,"paint"]:["shell","paint"]},E=[];for(let x=0;x<r;x++){let M=new Map;for(let A=0;A<e;A++)for(let w=0;w<n;w++)if(m(A,x,w)){let[S,R]=_(A,x,w);M.set(A*100+w,S+"|"+R)}let v=x&1?ad.map(([A,w])=>[w,A]):ad,b=x&1;for(let A=0;A<2;A++)for(let w=0;w<n;w++)for(let S=0;S<e;S++){let R=M.get(S*100+w);if(!(!R||!A&&((S+b)%2||(w+b)%2)))for(let[D,T]of v){let C=!0;for(let O=0;O<D&&C;O++)for(let k=0;k<T;k++)if(M.get((S+O)*100+w+k)!==R||w+k>=n){C=!1;break}if(!C)continue;for(let O=0;O<D;O++)for(let k=0;k<T;k++)M.delete((S+O)*100+w+k);let[L,P]=R.split("|");E.push({w:D,l:T,part:L,col:P,p:[h(S)+(D-1)*ke/2,f(x),u(w)+(T-1)*ke/2]});break}}}return E}var ly={white:"#f4f3ee",dark:"#2b2e33",grey:"#8f959b",yellow:"#ffcf26",red:"#d3161b",clear:"#a9d8ef"},ld=new le,Ua=new nn,Na=new H,hd=new H(1,1,1),E_=new H(1e-5,1e-5,1e-5),hy=new zt,Dh={};function uy(i,t){let e=i+"x"+t;if(Dh[e])return Dh[e];let n=[new fr(i*ke-.004,vs-.003,t*ke-.004,1,.009)];for(let h=0;h<i;h++)for(let u=0;u<t;u++){let f=new He(ke*.3,ke*.31,.036,12,1).toNonIndexed();f.translate((h-(i-1)/2)*ke,vs/2+.016,(u-(t-1)/2)*ke),n.push(f)}let s=0,r=n.map(h=>h.index?h.toNonIndexed():h);for(let h of r)s+=h.attributes.position.count;let o=new Float32Array(s*3),a=new Float32Array(s*3),c=0;for(let h of r)o.set(h.attributes.position.array,c),a.set(h.attributes.normal.array,c),c+=h.attributes.position.array.length;let l=new ne;return l.setAttribute("position",new oe(o,3)),l.setAttribute("normal",new oe(a,3)),Dh[e]=l}var Uh={};function fy(i){let t=i.spec.id;if(Uh[t])return Uh[t];let e=i.soft.T,n=e.rest,s=cd(i.spec);for(let r of s){let o=Math.max(0,an.indexOf(r.part));r.g=o,r.idx=e.groups[o].map(a=>[Math.hypot(n[a*3]-r.p[0],n[a*3+1]-r.p[1],n[a*3+2]-r.p[2]),a]).sort((a,c)=>a[0]-c[0]).slice(0,7).map(a=>a[1]),r.pairs=[];for(let a=0;a<4;a++)for(let c=a+1;c<5;c++)if(r.idx[c]!==void 0){let l=r.idx[a]*3,h=r.idx[c]*3;r.pairs.push([l,h,Math.hypot(n[l]-n[h],n[l+1]-n[h+1],n[l+2]-n[h+2])])}r.h=Math.sin(r.p[0]*91.7+r.p[1]*47.3+r.p[2]*73.1)*.5+.5}return Uh[t]=s}var Fa=class{constructor(t,e,n){var r;this.scene=t,this.v=e,this.root=new Le,t.add(this.root),this.list=fy(e).map(o=>({b:o,d:null,q:[0,0,0,1]}));let s={};for(let o of this.list)(s[r=`${o.b.w}x${o.b.l}${o.b.col==="clear"?"c":""}`]||(s[r]=[])).push(o);this.mat=new Ce({roughness:.28,metalness:0}),this.clear=new Ce({roughness:.1,transparent:!0,opacity:.55}),this.sets=Object.values(s).map(o=>{let{w:a,l:c,col:l}=o[0].b,h=l==="clear",u=new js(uy(a,c),h?this.clear:this.mat,o.length);return u.castShadow=!h,u.receiveShadow=!h,u.frustumCulled=!1,h&&(u.renderOrder=2),o.forEach((f,d)=>{f.m=u,f.i=d}),this.root.add(u),u}),this.setColor(n),this.lost=0,this.first=!0}setInside(t){this.clear.opacity=t?.16:.55}setColor(t){for(let e of this.list)e.m.setColorAt(e.i,hy.set(e.b.col==="paint"?t:ly[e.b.col]).multiplyScalar(.94+e.b.h*.12));for(let e of this.sets)e.instanceColor.needsUpdate=!0}pose(t){let e=this.v.soft.T,n=or(t.b.idx,e.m,e.rest,this.v.soft.x,t.q,t.fresh?2:12,this.fr||(this.fr={}));t.fresh=!0;let[s,r,o]=t.b.p,a=n.R,c=s-n.r[0],l=r-n.r[1],h=o-n.r[2];t.x=[a[0]*c+a[1]*l+a[2]*h+n.c[0],a[3]*c+a[4]*l+a[5]*h+n.c[1],a[6]*c+a[7]*l+a[8]*h+n.c[2]]}pop(t,e,n,s){let r=this.v,o=r.soft.v,a=0,c=0,l=0;for(let g of t.b.idx)a+=o[g*3],c+=o[g*3+1],l+=o[g*3+2];let h=t.b.idx.length,u=()=>Math.random()-.5,f=s?t.x.map((g,m)=>g-s[m]):[0,1,0],d=Math.hypot(...f)+.2,p=t.b.w*ke/2,y=t.b.l*ke/2;t.d=new ms([...t.x],[...t.q],[a/h*.8+f[0]/d*n+u()*2,c/h*.8+Math.abs(f[1]/d)*n*.6+1+Math.random()*2.2,l/h*.8+f[2]/d*n+u()*2],[u()*16,u()*16,u()*16],[p,vs/2,y],.35*t.b.w*t.b.l,"brick"),e.debris.push(t.d),this.lost++}hit(t,e){if(t.speed<2.5)return;let n=Math.min(4.2,(t.speed-1.5)*.14),s=0;for(let r of this.list)if(!r.d&&r.x){let o=Math.hypot(r.x[0]-t.pos[0],r.x[1]-t.pos[1],r.x[2]-t.pos[2]);o<n*(.55+r.b.h*.6)&&(this.pop(r,e,Math.min(7,t.speed*.28)*(1-o/n*.5),t.pos),s++)}return s}update(t){let e=this.v,n=e.soft.x,s=e.sleep||e.rail;if(s&&!this.first&&this.calm)return;this.calm=s;let r=t&&e.soft.plastic>0;for(let o of this.list){if(o.d){Na.set(...o.d.pos),Ua.set(...o.d.q),o.m.setMatrixAt(o.i,ld.compose(Na,Ua,hd));continue}if(this.pose(o),r){let a=0;for(let[c,l,h]of o.b.pairs)a=Math.max(a,Math.abs(Math.hypot(n[c]-n[l],n[c+1]-n[l+1],n[c+2]-n[l+2])-h));a>.05+o.b.h*.07&&this.pop(o,t,1.5,e.pos)}Na.set(...o.x),Ua.set(...o.q),o.m.setMatrixAt(o.i,ld.compose(Na,Ua,hd))}for(let o of this.sets)o.instanceMatrix.needsUpdate=!0;this.first=!1}restore(t){for(let e of this.list){if(e.d&&t){let n=t.debris.indexOf(e.d);n>=0&&t.debris.splice(n,1)}e.d=null,e.fresh=!1,e.q=[0,0,0,1]}this.lost=0,this.calm=!1}dispose(t){this.restore(t),this.scene.remove(this.root);for(let e of this.sets)e.dispose();this.mat.dispose(),this.clear.dispose()}};var dr={},ud=(i,t,e)=>Math.hypot(i[t*3]-i[e*3],i[t*3+1]-i[e*3+1],i[t*3+2]-i[e*3+2]),U_=new H,N_=new le,F_=new nn,k_=new le,Ee={},Nh=[];function fd(i){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.strokeStyle="rgba(255,255,255,.85)";let n=7,s=()=>(n=n*16807%2147483647)/2147483647,r=i===1?1:4;for(let a=0;a<r;a++){let c=60+s()*136,l=60+s()*136,h=i===1?9:14,u=i===1?70:120;for(let f=0;f<h;f++){let d=f/h*6.28+s()*.3,p=c,y=l;e.lineWidth=1.6,e.beginPath(),e.moveTo(p,y);for(let g=0;g<5;g++)d+=(s()-.5)*.6,p+=Math.cos(d)*u/5,y+=Math.sin(d)*u/5,e.lineTo(p,y);e.stroke()}for(let f=1;f<(i===1?3:6);f++)e.lineWidth=.8,e.beginPath(),e.arc(c,l,f*11+s()*5,s()*3,3+s()*3),e.stroke()}return new Un(t)}function Fh(i){Ee.trim=new Ce({vertexColors:!0,roughness:.55,metalness:.25,side:ce}),Ee.wheel=new Ce({vertexColors:!0,roughness:.6,metalness:.3,side:ce}),Ee.glass=new Ce({color:791832,roughness:.06,metalness:.35,transparent:!0,opacity:.62,side:ce,depthWrite:!1}),Ee.lamp=new Ce({color:16054002,emissive:16774104,emissiveIntensity:.55,roughness:.2,side:ce}),Ee.tail=new Ce({color:10685714,emissive:13635600,emissiveIntensity:.35,roughness:.3,side:ce}),Nh=[fd(1),fd(2)],Ee.crack=Nh.map((t,e)=>new Ce({color:e?10465460:1713448,map:null,emissive:16777215,emissiveMap:t,emissiveIntensity:.55,transparent:!0,opacity:e?.8:.68,roughness:.25,side:ce,depthWrite:!1})),Ee.flame=new _n({transparent:!0,depthWrite:!1,side:ce,blending:Uo,uniforms:{k:{value:1}},vertexShader:"varying float h;varying float e;void main(){h=uv.y;vec4 m=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);e=abs(dot(n,normalize(-m.xyz)));gl_Position=projectionMatrix*m;}",fragmentShader:"varying float h;varying float e;uniform float k;void main(){float a=pow(h,1.4)*(.5+.5*e)*k;gl_FragColor=vec4(mix(vec3(.12,.42,1.),vec3(.8,.95,1.),h*h*e)*a,a);}"}),Ee.glassIn=new Ce({color:10467517,roughness:.1,transparent:!0,opacity:.07,side:ce,depthWrite:!1}),Ee.crackIn=Nh.map(t=>new Fe({map:t,transparent:!0,opacity:.6,side:ce,depthWrite:!1})),Ee.hi=i}var dd={},eo=i=>dd[i+Ee.hi]||(dd[i+Ee.hi]=Ee.hi?new sa({color:i,roughness:.42,metalness:.35,clearcoat:1,clearcoatRoughness:.08,side:ce}):new Ce({color:i,roughness:.3,metalness:.3,side:ce}));function dy(i){let t=i.spec.id;if(dr[t])return dr[t];let e=qf(i.spec),n=Zf(i.spec),s=i.soft.T,r=6;for(let o of e){let a=Math.max(0,an.indexOf(o.part)),c=s.groups[a],l=o.geo.attributes.position.array,h=l.length/3,u=new Uint8Array(h*r),f=new Float32Array(h*r);o.g=a;for(let d=0;d<h;d++){let p=c.map(_=>[Math.hypot(s.rest[_*3]-l[d*3],s.rest[_*3+1]-l[d*3+1],s.rest[_*3+2]-l[d*3+2]),_]).sort((_,E)=>_[0]-E[0]).slice(0,r),y=p[p.length-1][0]*1.02,g=0,m=p.map(([_])=>{let E=(y-_)/(_*_+.0025);return g+=E,E});for(let _=0;_<p.length;_++)u[d*r+_]=p[_][1],f[d*r+_]=m[_]/g}o.I=u,o.W=f,o.rest=l}return dr[t]={list:e,wheel:n,merged:Yf(e)}}var Ms=class{constructor(t,e,n,s=!0){var r;if(this.scene=t,this.v=e,this.color=n||e.color||e.spec.color,this.root=new Le,this.body=new Le,this.root.add(this.body),t.add(this.root),this.t=dy(e),this.debris=[],this.ver=-1,this.dver=-1,this.fullOn=!1,this.wheels=e.wheels.map(o=>{let a=new Le,c=new se(this.t.wheel,Ee.wheel);return c.castShadow=!0,a.add(c),a.userData.m=c,o.x<0&&(c.scale.x=-1),this.root.add(a),a}),this.tail=Ee.tail.clone(),s){let o=this.seat=oi(e.spec),a=this.steer=new Le,c=new se(dr[r="steer:"+e.spec.id]||(dr[r]=Qf(e.spec)),Ee.trim);a.add(c),a.position.set(o.x,o.y,o.z),a.rotation.x=.32,this.body.add(a)}(e.flight||e.trick?.kind==="rocket")&&this.makeJets(),e.trick?.kind==="frog"&&this.makeLegs(),e.spec.bricks&&(this.bricks=new Fa(t,e,this.color)),s?this.makeFull():this.makeLite()}mat(t){return t==="paint"?eo(this.color):t==="tail"?this.tail:Ee[t]}makeLite(){this.lite=this.t.merged.map(({mat:t,geo:e})=>{let n=new se(e,this.mat(t));return n.castShadow=t==="paint",n.receiveShadow=!1,t==="glass"&&(n.renderOrder=2),n.userData.k=t,this.body.add(n),n})}makeFull(){var t,e;if(!this.fullOn){if(this.fullOn=!0,this.lite){for(let n of this.lite)this.body.remove(n);this.lite=null}this.parts={};for(let n of this.t.list){let s=new ne;s.setAttribute("position",new oe(n.rest.slice(),3)),s.setAttribute("normal",n.geo.attributes.normal.clone());for(let o of["color","uv"])n.geo.attributes[o]&&s.setAttribute(o,n.geo.attributes[o]);s.setIndex(n.geo.index);let r=new se(s,this.mat(n.mat));r.castShadow=n.mat==="paint",r.receiveShadow=Ee.hi&&n.mat!=="glass",r.frustumCulled=!1,r.userData={g:n,k:n.mat},n.mat==="glass"&&(r.renderOrder=2),((t=this.parts)[e=n.part]||(t[e]=new Le)).add(r)}for(let n in this.parts)this.parts[n].matrixAutoUpdate=!1,this.body.add(this.parts[n]);this.ver=-1}}makeJets(){let t=this.v,e=t.spec,n=this.jg=new He(.19,.07,1,18,1,!0);n.translate(0,-.5,0);let s=t.trick;this.jets=(s?[[0,e.gc+.38,t.shape.zR-.2,Math.PI/2,1.15],...[-1,1].map(r=>[r*t.shape.wr*.62,t.shape.shoulder(t.shape.zR+.15)+.17,t.shape.zR-.1,Math.PI/2,.55])]:[...$r(e).map(([r,o])=>[r,e.gc-.03,o,0]),...[-1,1].map(r=>[r*t.shape.wr*.42,e.gc+.22,t.shape.zR-.03,Math.PI/2])]).map(([r,o,a,c,l],h)=>{let u=new se(n,Ee.flame.clone());return u.position.set(r,o,a),u.rotation.x=c,u.renderOrder=6,u.visible=!1,l?u.scale.x=u.scale.z=l:h>3&&(u.scale.x=u.scale.z=.42),this.body.add(u),u})}makeLegs(){let t=this.v,e=eo("#2f8f2c"),n=eo("#b6d84a"),s=t.spec.size[1]/2;this.legs=t.wheels.map((r,o)=>{let a=o>1,c=a?.86:.8,l=new Le,h=p=>{let y=new Hr(p,c-p,4,10);y.translate(0,-c/2,0);let g=new se(y,e);return g.castShadow=!0,g},u=h(a?.11:.085),f=h(.06),d=new Le;for(let p of[-1,0,1]){let y=new Hr(.035,.26,3,8);y.rotateX(Math.PI/2),y.translate(0,0,.14);let g=new se(y,n);g.rotation.y=p*.5,g.castShadow=!0,d.add(g)}return l.add(u,f,d),l.position.set(Math.sign(r.x)*(s+.1),.62,r.z+(a?.05:-.05)),this.body.add(l),{g:l,a:u,b:f,f:d,L:c,back:a,e:0}})}hop(t){let e=this.v,n=e.trick;this.legs.forEach((s,r)=>{s.g.visible=e.wheels[r].attached;let o=n.state!=="idle"&&n.alt<1.6,a=n.state==="push"||o&&e.v[1]<0||o&&n.t<.35?Math.min(1.45,n.alt):n.active?.35:0;s.e+=(a-s.e)*Math.min(1,(t||.016)*(o?40:7));let c=n.active&&!o?s.back?-.5:.35:0;s.az=(s.az||0)+(c-(s.az||0))*Math.min(1,(t||.016)*8);let l=-(.56+s.e*.72),h=(s.back?-.12:.1)+s.az,u=Math.min(s.L*2-.02,Math.hypot(l,h)),f=Math.atan2(-h,-l),d=Math.acos(u/(2*s.L))*(s.back?-1:1),p=f+d;s.a.rotation.x=p,s.b.position.set(0,-Math.cos(p)*s.L,-Math.sin(p)*s.L);let y=u/Math.hypot(l,h),g=l*y,m=h*y;s.b.rotation.x=Math.atan2(-(m-s.b.position.z),-(g-s.b.position.y)),s.f.position.set(0,g,m),s.f.rotation.x=n.active&&!o?.7:0})}flames(){let t=this.v;if(t.trick){this.jets.forEach((s,r)=>{let o=.85+Math.random()*.3;s.visible=t.trick.active,s.scale.y=(r?1.3:2.6)*o,s.material.uniforms.k.value=1.5*o});return}let e=t.flight,n=t.m*9.81;this.jets.forEach((s,r)=>{let o=r<4?e.f[r]/n*4:e.push/n*1.6,a=.9+Math.random()*.2;s.visible=o>.06,s.scale.y=Math.min(1.5,(r<4?.7:1.3)*o)*a,s.material.uniforms.k.value=Math.min(1.5,.5+o*.6)*a})}setInside(t,e){if(this.inside!==t){this.inside=t,t&&!this.pit&&(this.pit=new Da(this.v,e),this.body.add(this.pit.root)),this.pit&&(this.pit.root.visible=t);for(let n of this.parts?.shell?.children||[])n.userData.k==="paint"&&(n.material=t&&!this.v.spec.open?this.pit.liner:eo(this.color));this.dver=-1,this.bricks?.setInside(t)}}setColor(t){this.color=t,this.bricks?.setColor(t),this.root.traverse(e=>{e.userData?.k==="paint"&&(e.material=eo(t))})}deform(){var f;let t=this.v,e=t.soft,n=e.T,s=n.n,r=this.L||(this.L=new Float64Array(s*3)),o=this.D||(this.D=new Float32Array(s*3)),a=this.P||(this.P=new Float64Array(s*3).fill(99)),c=t.R,l=e.x;this.gq||(this.gq=an.map(()=>[0,0,0,1]));for(let d=0;d<s*3;d+=3){let p=l[d]-t.pos[0],y=l[d+1]-t.pos[1],g=l[d+2]-t.pos[2];r[d]=c[0]*p+c[3]*y+c[6]*g+t.com[0],r[d+1]=c[1]*p+c[4]*y+c[7]*g+t.com[1],r[d+2]=c[2]*p+c[5]*y+c[8]*g+t.com[2]}let h=(this.bent||(this.bent=new Uint8Array(10))).fill(0);for(let d=0;d<n.nb;d++)(e.dead[d]||Math.abs(e.L[d]-n.L0[d])>.015)&&(h[n.G[n.a[d]]]=h[n.G[n.b[d]]]=1);for(let d=0;d<s;d++){let p=n.G[d];if(p>1&&t.panels[an[p]].state)continue;let y=d*3,g=r[y]-n.rest[y],m=r[y+1]-n.rest[y+1],_=r[y+2]-n.rest[y+2],E=h[p]?Math.min(1,Math.max(0,(Math.hypot(g,m,_)-.035)/.035)):0;E!==1&&(E=E*E*(3-2*E),r[y]=n.rest[y]+g*E,r[y+1]=n.rest[y+1]+m*E,r[y+2]=n.rest[y+2]+_*E)}let u=[];for(let d=0;d<10;d++){let p=n.groups[d],y=0;for(let E of p){let x=E*3;y=Math.max(y,Math.abs(r[x]-a[x]),Math.abs(r[x+1]-a[x+1]),Math.abs(r[x+2]-a[x+2]))}if(y<.0025){u.push(null);continue}let g=e.frozen[d]?p:p.filter(E=>e.deg[E]>2),m=or(g.length>3?g:p,n.m,n.rest,r,this.gq[d],d?6:0,{});d||(m.R=[1,0,0,0,1,0,0,0,1],m.c=[0,0,0],m.r=[0,0,0]);let _=m.R;for(let E of p){let x=E*3,M=n.rest[x]-m.r[0],v=n.rest[x+1]-m.r[1],b=n.rest[x+2]-m.r[2];o[x]=r[x]-(_[0]*M+_[1]*v+_[2]*b+m.c[0]),o[x+1]=r[x+1]-(_[3]*M+_[4]*v+_[5]*b+m.c[1]),o[x+2]=r[x+2]-(_[6]*M+_[7]*v+_[8]*b+m.c[2]),a[x]=r[x],a[x+1]=r[x+1],a[x+2]=r[x+2]}for(let E of p){let x=E*3,M=Math.hypot(o[x],o[x+1],o[x+2]),v=(f=n.nbr||(n.nbr=[]))[E]||(f[E]=p.filter(T=>T!==E).sort((T,C)=>ud(n.rest,T,E)-ud(n.rest,C,E)).slice(0,5)),b=0,A=0,w=0,S=0;for(let T of v)(e.deg[T]>2||e.frozen[d])&&(b+=o[T*3],A+=o[T*3+1],w+=o[T*3+2],S++);if(!S)continue;b/=S,A/=S,w/=S;let R=Math.hypot(o[x]-b,o[x+1]-A,o[x+2]-w),D=.45;if(!e.frozen[d]&&e.deg[E]<=2)o[x]=b,o[x+1]=A,o[x+2]=w;else if(R>D){let T=D/R;o[x]=b+(o[x]-b)*T,o[x+1]=A+(o[x+1]-A)*T,o[x+2]=w+(o[x+2]-w)*T}}u.push(m)}for(let d in this.parts)for(let p of this.parts[d].children){let y=p.userData.g,g=u[y.g];if(!g)continue;let m=p.geometry.attributes.position.array,{I:_,W:E,rest:x}=y,M=x.length/3,v=g.R;for(let b=0;b<M;b++){let A=0,w=0,S=0;for(let j=b*6;j<b*6+6;j++){let it=E[j],_t=_[j]*3;A+=it*o[_t],w+=it*o[_t+1],S+=it*o[_t+2]}let R=b*3,D=x[R],T=x[R+1],C=x[R+2],L=D-g.r[0],P=T-g.r[1],O=C-g.r[2],k=Math.abs(A)+Math.abs(w)+Math.abs(S),V=k>.05?Math.min(.022,(k-.05)*.07)*Math.sin(D*23+T*17)*Math.cos(C*21+T*13):0;m[R]=v[0]*L+v[1]*P+v[2]*O+g.c[0]+A+V,m[R+1]=v[3]*L+v[4]*P+v[5]*O+g.c[1]+w+V,m[R+2]=v[6]*L+v[7]*P+v[8]*O+g.c[2]+S}(e.broken||t.panels[d]?.state===2)&&this.tear(p,m,x),p.geometry.attributes.position.needsUpdate=!0,p.geometry.computeVertexNormals()}}tear(t,e,n){let s=t.geometry.index.array,r=s.length,o=t.userData.own;for(let a=0;a<r;a+=3){let c=s[a],l=s[a+1],h=s[a+2];if(c===l)continue;let u=!1;for(let[d,p]of[[c,l],[l,h],[h,c]]){let y=e[d*3]-e[p*3],g=e[d*3+1]-e[p*3+1],m=e[d*3+2]-e[p*3+2],_=y*y+g*g+m*m;if(_<.02)continue;let E=n[d*3]-n[p*3],x=n[d*3+1]-n[p*3+1],M=n[d*3+2]-n[p*3+2];if(_>6*(E*E+x*x+M*M)+.012){u=!0;break}}if(!u)continue;o||(t.userData.src=t.geometry.index,t.geometry.setIndex(t.geometry.index.clone()),o=t.userData.own=!0);let f=t.geometry.index.array;f[a]=f[a+1]=f[a+2]=c,t.geometry.index.needsUpdate=!0}}dropWheel(t,e){let n=this.v,s=n.wheels[e],r=n.toWorld(s.x+Math.sign(s.x)*.15,n.spec.wr,s.z,[0,0,0]),o=new Le,a=new se(this.t.wheel,Ee.wheel);a.castShadow=!0,o.add(a);let c=n.R,l=Math.sign(s.x)*2.5,h=new ms(r,[...n.q],[n.v[0]+c[0]*l,n.v[1]+1.5,n.v[2]+c[6]*l],[n.w[0]+c[0]*s.omega*.5,n.w[1],n.w[2]+c[6]*s.omega*.5],[n.spec.ww/2,n.spec.wr*.75,n.spec.wr*.75],20,"wheel");t.debris.push(h),this.scene.add(o),this.debris.push({d:h,g:o}),this.wheels[e].visible=!1}restore(t){this.bricks?.restore(t);for(let e of this.debris){this.scene.remove(e.g);let n=t?t.debris.indexOf(e.d):-1;n>=0&&t.debris.splice(n,1)}this.debris.length=0;for(let e of this.wheels)e.visible=!0;if(this.P?.fill(99),this.gq=null,this.parts)for(let e in this.parts)for(let n of this.parts[e].children)n.userData.own&&(n.geometry.setIndex(n.userData.src),n.userData.own=!1);this.dver=-1}onEvent(t,e){if(t.type==="hit")return this.bricks?.hit(t,e);t.type==="panel"?this.makeFull():t.type==="wheel"&&this.dropWheel(e,t.i)}update(t,e){let n=this.v,s=this.root;if(s.position.set(n.pos[0],n.pos[1],n.pos[2]),s.quaternion.set(n.q[0],n.q[1],n.q[2],n.q[3]),this.body.position.set(-n.com[0],-n.com[1],-n.com[2]),!this.fullOn&&!n.rail&&(n.soft.plastic>0||n.contactsN>0)&&this.makeFull(),this.fullOn&&(!n.rail&&!(n.sleep&&this.slept)?(this.deform(),this.slept=n.sleep):n.rail&&this.P?.[0]!==99&&this.wasSoft&&(n.sync(),this.deform()),this.wasSoft=!n.rail,this.dver!==n.damageVersion)){this.dver=n.damageVersion;for(let r in n.glass){let o=this.parts[r];if(!o)continue;let a=n.glass[r].state;o.visible=a<3;for(let c of o.children)c.material=a===0?this.inside?Ee.glassIn:Ee.glass:(this.inside?Ee.crackIn:Ee.crack)[Math.min(1,a-1)]}}n.wheels.forEach((r,o)=>{let a=this.wheels[o];if(!r.attached){a.visible=!1;return}a.position.set(r.x+r.shift[0]-n.com[0],n.spec.wr+r.comp-n.com[1],r.z+r.shift[2]-n.com[2]),a.rotation.set(0,r.steer,r.camber,"YXZ"),a.userData.m.rotation.x=r.spin}),this.tail.emissiveIntensity=n.input.brake>.05&&!n.reverse||n.input.hand||n.rail&&n.braking?1.6:.35,this.inside&&this.pit.update(t),this.steer&&(this.steer.children[0].rotation.z=-(n.steer||0)*3.2),this.bricks?.update(e),this.jets&&this.flames(),this.legs&&this.hop(t);for(let r of this.debris)r.g.position.set(...r.d.pos),r.g.quaternion.set(...r.d.q)}dispose(t){if(this.restore(t),this.bricks?.dispose(t),this.scene.remove(this.root),this.parts)for(let e in this.parts)for(let n of this.parts[e].children)n.geometry.dispose();if(this.tail.dispose(),this.pit?.dispose(),this.jets){this.jg.dispose();for(let e of this.jets)e.material.dispose()}}};var Ji=(i,t,e,n)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Un(s);return r.colorSpace=Ne,r.anisotropy=8,n&&(r.wrapS=r.wrapT=Oi),r},pr=(i,t,e,n,s,r=2)=>{for(let o=0;o<n;o++){let a=Math.random()<.5?0:255;i.fillStyle=`rgba(${a},${a},${a},${Math.random()*s})`,i.fillRect(Math.random()*t,Math.random()*e,1+Math.random()*r,1+Math.random()*r)}},kh={},bs=(i,t)=>kh[i]||(kh[i]=t()),py=()=>bs("asp",()=>Ji(512,512,(i,t,e)=>{i.fillStyle="#6d6f73",i.fillRect(0,0,t,e),pr(i,t,e,9e3,.16),i.strokeStyle="rgba(30,30,32,.35)";for(let n=0;n<5;n++){i.lineWidth=1.5,i.beginPath();let s=Math.random()*t,r=Math.random()*e;i.moveTo(s,r);for(let o=0;o<9;o++)i.lineTo(s+=Math.random()*50-25,r+=Math.random()*50-12);i.stroke()}},!0)),zh=()=>bs("det",()=>Ji(256,256,(i,t,e)=>{i.fillStyle="#d9d9d9",i.fillRect(0,0,t,e),pr(i,t,e,5e3,.22,3)},!0)),my=()=>bs("bar",()=>Ji(256,64,(i,t,e)=>{i.fillStyle="#e9e7e1",i.fillRect(0,0,t,e),i.fillStyle="#d8322b",i.fillRect(0,0,t/2,e),pr(i,t,e,900,.1),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,e-8,t,8)},!0)),gy=()=>bs("wall",()=>Ji(256,256,(i,t,e)=>{i.fillStyle="#c9c6bd",i.fillRect(0,0,t,e),pr(i,t,e,2500,.12),i.strokeStyle="rgba(0,0,0,.25)",i.strokeRect(0,0,t,e),i.fillStyle="#e8b51f";for(let n=-2;n<6;n++)i.beginPath(),i.moveTo(n*64,e),i.lineTo(n*64+32,e),i.lineTo(n*64+72,e-40),i.lineTo(n*64+40,e-40),i.fill()},!0)),xy=()=>bs("cont",()=>Ji(128,64,(i,t,e)=>{i.fillStyle="#fff",i.fillRect(0,0,t,e);for(let n=0;n<16;n++)i.fillStyle=n%2?"rgba(0,0,0,.2)":"rgba(255,255,255,.25)",i.fillRect(n*8,0,4,e);i.fillStyle="rgba(0,0,0,.3)",i.fillRect(0,0,t,3),i.fillRect(0,e-3,t,3)},!0)),yy=()=>bs("fen",()=>Ji(128,128,(i,t,e)=>{for(let n=0;n<5;n++)i.fillStyle=n%2?"#7d5a3b":"#8d6946",i.fillRect(0,n*26,t,24),i.fillStyle="rgba(0,0,0,.35)",i.fillRect(0,n*26+23,t,3);pr(i,t,e,700,.15)},!0)),_y=()=>bs("win",()=>Ji(256,256,(i,t,e)=>{i.fillStyle="#fff",i.fillRect(0,0,t,e),pr(i,t,e,1500,.06);for(let n=0;n<4;n++)for(let s=0;s<4;s++){let r=n*64+14,o=s*64+14;i.fillStyle="#2b3a44",i.fillRect(r,o,36,38),i.fillStyle=["#54707e","#3d5460","#e7c98a","#48616d"][(n*3+s*5)%4],i.fillRect(r+2,o+2,15,34),i.fillRect(r+19,o+2,15,34),i.fillStyle="rgba(0,0,0,.18)",i.fillRect(r-3,o+38,42,4)}},!0));function Oh(i,t,e){let n=[],s=[],r=[],o=[],a=[],c=new zt;for(let h of i){c.set(h.color||"#ffffff");let u=[h.hx,h.hy,h.hz];for(let f=0;f<3;f++)for(let d of[-1,1]){if(f===1&&d<0)continue;let p=f===0?2:0,y=f===1?2:1,g=n.length/3;for(let[_,E]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let x=[0,0,0],M=[0,0,0];x[f]=d*u[f],x[p]=_*u[p],x[y]=E*u[y],M[f]=d,n.push(h.x+x[0]*h.c+x[2]*h.s,h.y+x[1],h.z-x[0]*h.s+x[2]*h.c),s.push(M[0]*h.c+M[2]*h.s,M[1],-M[0]*h.s+M[2]*h.c);let v=f===1&&h.kind==="building";r.push(v?.02:(_+1)*u[p]/t,v?.02:(E+1)*u[y]/e),o.push(c.r,c.g,c.b)}f===0==d>0?a.push(g,g+2,g+1,g,g+3,g+2):a.push(g,g+1,g+2,g,g+2,g+3)}}let l=new ne;return l.setAttribute("position",new Wt(n,3)),l.setAttribute("normal",new Wt(s,3)),l.setAttribute("uv",new Wt(r,2)),l.setAttribute("color",new Wt(o,3)),l.setIndex(a),l}var ka=(i,t)=>{let e=[],n=[],s=[];for(let[o,a,c,l,h=0,u=t]of i){let f=Math.cos(h),d=Math.sin(h),p=e.length/3;for(let[y,g]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let m=y*c/2,_=g*l/2;e.push(o+m*f+_*d,u,a-m*d+_*f),n.push((y+1)/2,(g+1)/2)}s.push(p,p+2,p+1,p,p+3,p+2)}let r=new ne;return r.setAttribute("position",new Wt(e,3)),r.setAttribute("uv",new Wt(n,2)),r.setIndex(s),r.computeVertexNormals(),r},Oa={polygon:{sky:["#3f7fb5","#a9cbdc","#f1dfc3"],sun:"#fff0d6",dir:[.55,.62,.45],amb:"#c5d8e4",gnd:"#8b8478",fog:[220,760]},mountain:{sky:["#2f6fae","#9cc6e0","#e4ecea"],sun:"#fff6e6",dir:[-.5,.65,.55],amb:"#cfe0ec",gnd:"#7d7f6a",fog:[260,900]},city:{sky:["#5a83ad","#d9c6b4","#f3cfa0"],sun:"#ffdfb0",dir:[.62,.5,-.35],amb:"#c6cfe0",gnd:"#8f8578",fog:[180,620]},route:{sky:["#5c8cab","#c4d3cf","#ece3c8"],sun:"#ffefcf",dir:[.45,.6,-.5],amb:"#cbd8d2",gnd:"#75704f",fog:[200,720]}};function Bh(i){let t=new qn(1500,24,14),e=i.sky.map(a=>new zt(a)),n=t.attributes.position,s=new Float32Array(n.count*3),r=new zt;for(let a=0;a<n.count;a++){let c=Math.max(0,n.getY(a)/1500);c<.18?r.lerpColors(e[2],e[1],c/.18):r.lerpColors(e[1],e[0],Math.min(1,(c-.18)/.6)),s.set([r.r,r.g,r.b],a*3)}t.setAttribute("color",new oe(s,3));let o=new se(t,new Fe({vertexColors:!0,side:en,fog:!1,depthWrite:!1}));return o.renderOrder=-10,o.frustumCulled=!1,o}function pd(i,t,e){var E;let n=new Le,s=Oa[i.id],r=x=>new Ce({roughness:.92,metalness:0,...x});t.add(n);let o=(x,M,v=!0,b=!1)=>{let A=new se(x,M);return A.receiveShadow=v,A.castShadow=b,n.add(A),A},a=(x,M=0)=>({polygonOffset:!0,polygonOffsetFactor:-1-M,polygonOffsetUnits:-2-M*2});n.add(Bh(s));{let x=[],M=[],v=[],w=new zt(s.sky[2]).lerp(new zt(s.sky[1]),.6),S=w.clone().lerp(new zt("#5c7076"),.4);for(let T=0;T<=90;T++){let C=T/90*Math.PI*2,L=50+46*Math.abs(Math.sin(C*3.5+1))+30*Math.abs(Math.sin(C*9))+10*Math.sin(C*23);if(x.push(Math.sin(C)*1100,-30,Math.cos(C)*1100,Math.sin(C)*1100,L,Math.cos(C)*1100),v.push(w.r,w.g,w.b,S.r,S.g,S.b),T<90){let P=T*2;M.push(P,P+1,P+2,P+1,P+3,P+2)}}let R=new ne;R.setAttribute("position",new Wt(x,3)),R.setAttribute("color",new Wt(v,3)),R.setIndex(M);let D=o(R,new Fe({vertexColors:!0,side:ce,fog:!1}),!1);D.renderOrder=-9}if(i.grid)vy(i,o,r);else{let x=py(),M=new on(1600,1600);M.rotateX(-Math.PI/2);let v=M.attributes.uv;for(let b=0;b<v.count;b++)v.setXY(b,v.getX(b)*160,v.getY(b)*160);o(M,r({map:x,color:i.id==="city"?"#8b8d92":"#b4b2ac"}))}let c={};for(let x of i.boxes)(c[E=x.kind]||(c[E]=[])).push(x);let l={barrier:[my,4,1.1],crashwall:[gy,3,3.2],container:[xy,3,2.6],fence:[yy,3,3.4],building:[_y,12.8,12.8]};for(let x in c){let[M,v,b]=l[x];o(Oh(c[x],v,b),r({map:M(),vertexColors:!0,roughness:x==="building"?.8:.85}),!0,!0)}let h=(x,M,v,b,A=!0)=>{if(!v.length)return;let w=new js(x,M,v.length),S=new le,R=new nn;return v.forEach((D,T)=>{let[C,L,P=0]=b(D,T);R.setFromAxisAngle(new H(0,1,0),P),S.compose(new H(...C),R,new H(...L)),w.setMatrixAt(T,S)}),w.castShadow=A,w.receiveShadow=!0,w.frustumCulled=!1,n.add(w),w},u=i.cyls.filter(x=>x.kind==="pole"||x.kind==="testpole"),f=i.cyls.filter(x=>x.kind==="lamp"),d=i.cyls.filter(x=>x.kind==="tree"),p=new He(1,1,1,12);h(p,r({color:"#d8322b",roughness:.5}),u,x=>[[x.x,x.h/2,x.z],[x.r,x.h,x.r]]),h(p,r({color:"#f1efe9"}),u.flatMap(x=>[.3,.6].map(M=>({...x,t:M}))),x=>[[x.x,x.h*x.t,x.z],[x.r*1.02,x.h*.13,x.r*1.02]]),h(p,r({color:"#3b4247",roughness:.5,metalness:.5}),f,x=>[[x.x,x.y0+x.h/2,x.z],[x.r,x.h,x.r]]),h(new rn(1,1,1),r({color:"#fff2cf",emissive:"#ffe2a0",emissiveIntensity:.35}),f,x=>[[x.x,x.y0+x.h,x.z],[.9,.14,.34]]),h(new He(.7,1,1,7),r({color:"#5b4330"}),d,x=>[[x.x,x.y0+x.h*.3,x.z],[x.r,x.h*.6,x.r]]);let y=i.id==="city",g=y?new Vr(1,1):new Vi(1,1,8);for(let[x,M,v,b]of y?[[.72,.3,.28,"#5d7f3c"]]:[[.45,.3,.55,"#2f5237"],[.68,.23,.45,"#38603d"],[.88,.15,.34,"#446f45"]]){let A=h(g,r({color:"#ffffff",flatShading:!0}),d,(w,S)=>[[w.x,w.y0+w.h*x,w.z],[w.h*M,w.h*v,w.h*M],S]);if(A){let w=new zt;d.forEach((S,R)=>A.setColorAt(R,w.set(b).offsetHSL((R*37%10-5)*.004,0,(R*13%10-5)*.008)))}}h(new Vr(1.04,1),r({color:"#8c8578",flatShading:!0}),i.spheres,(x,M)=>[[x.x,x.y,x.z],[x.r,x.r,x.r],M*1.7]);for(let x of i.ramps){let M=Math.cos(x.yaw),v=Math.sin(x.yaw),b=(k,V,j)=>[x.x+k*M+V*v,j,x.z-k*v+V*M],A=x.l+x.back,w=x.w/2,S=b(-w,0,0),R=b(w,0,0),D=b(w,A,0),T=b(-w,A,0),C=b(-(w-x.side),x.l,x.h),L=b(w-x.side,x.l,x.h),P=(k,V)=>{let j=new ne;j.setAttribute("position",new Wt(k.flat(),3)),j.computeVertexNormals(),o(j,r({color:V,side:ce,roughness:.75}),!0,!0)};P([S,R,L,S,L,C],"#1f9a93"),P([T,D,L,T,L,C],"#146d69"),P([S,C,T,R,D,L],"#e9e7e1");let O=[.2,.42,.64,.86].map(k=>{let V=x.h*k,j=(w-x.side)*.55,it=x.l*k,_t=it+x.l*.09;return[b(-j,it,V+.015),b(0,_t,x.h*(k+.09)+.015),b(0,_t+x.l*.05,x.h*(k+.14)+.015),b(-j,it+x.l*.05,x.h*(k+.05)+.015),b(j,it,V+.015),b(j,it+x.l*.05,x.h*(k+.05)+.015)]}).flatMap(([k,V,j,it,_t,ft])=>[k,V,j,k,j,it,_t,j,V,_t,ft,j]);P(O,"#f4f2ec")}for(let x of i.bumps){let v=Math.round(x.l/.25),b=new on(x.w,x.l,8,v);b.rotateX(-Math.PI/2),b.translate(x.x,0,x.z+x.l/2);let A=b.attributes.position;for(let w=0;w<A.count;w++)A.setY(w,i.height(A.getX(w),A.getZ(w))+.006);b.computeVertexNormals(),o(b,r({color:"#c9a53b"}))}if(i.slick){let x=i.slick,M=r({color:"#87b9c4",roughness:.12,metalness:.2,...a(0)});o(ka([[(x.x0+x.x1)/2,(x.z0+x.z1)/2,x.x1-x.x0,x.z1-x.z0]],.012),M);let v=new tr(i.pad.r,48);v.rotateX(-Math.PI/2),v.translate(i.pad.x,.012,i.pad.z),o(v,M)}let m=r({color:"#efeee9",...a(0,1)}),_=r({color:"#e8b51f",...a(0,1)});if(i.id==="polygon"){let x=[];for(let M of[-127,-113,-102,-88])x.push([M,50,.25,190]);for(let M=-7;M<=7;M++)M&&x.push([0,M*40,560,.12]);for(let M=-190;M<200;M+=12)x.push([-14,M,.2,6],[14,M,.2,6]);o(ka(x,.014),m);for(let[M,v,b]of[[0,-90,13.5],[0,-90,34]]){let A=new Gr(b-.3,b,72);A.rotateX(-Math.PI/2),A.translate(M,.016,v),o(A,_)}}if(i.id==="city"){let x=i.blocks.map(S=>({x:S.x,y:.07,z:S.z,hx:i.block,hy:.07,hz:i.block,c:1,s:0,color:S.type==="park"?"#7f9d5c":S.type==="parking"?"#8c8d90":S.type==="plaza"?"#c9b48e":"#bdb8ae"})),M=Oh(x,3,3);o(M,r({map:zh(),vertexColors:!0}));let v=[],b=i.traffic.nodes;for(let S of b)for(let R=0;R<5;R++)for(let D=0;D<9;D++){let T=b[R]+12+D*7;v.push([S,T+1.5,.16,3],[T+1.5,S,3,.16])}for(let S of b)for(let R of b)for(let D of[-1,1])for(let T=-3;T<=3;T++)Math.abs(R+D*10)<208&&v.push([S+T*2,R+D*10.2,.8,2.6]),Math.abs(S+D*10)<208&&v.push([S+D*10.2,R+T*2,2.6,.8]);o(ka(v,.014),m);for(let S=0;S<6;S++);let A=[];for(let S=0;S<=5;S++)A.push([-80-22.5+S*9,88,.14,7,0,.155]);o(ka(A,.155),m);let w=new Gr(15.6,16,60);w.rotateX(-Math.PI/2),w.translate(0,.155,0),o(w,m)}for(let[x,M,v,b]of i.labels){let A=Ji(1024,160,(S,R,D)=>{S.clearRect(0,0,R,D),S.fillStyle="#f4f2ec",S.font='700 130px "Russo One", Arial, sans-serif',S.textAlign="center",S.textBaseline="middle",S.fillText(x,R/2,D/2,R-20)}),w=new on(b*2.4,b*.375);w.rotateX(-Math.PI/2),w.rotateY(Math.PI),w.translate(M,.02,v),o(w,new Fe({map:A,transparent:!0,...a(0,2)}),!1)}return{group:n,theme:s,dispose(){t.remove(n),n.traverse(x=>{x.geometry?.dispose(),x.material&&(x.material.dispose(),x.isMesh&&x.material.map&&!Object.values(kh).includes(x.material.map)&&x.material.map.dispose())})}}}var za=[["#a98a5f","#94774f"],["#75914e","#8a9d5a"],["#5d4a35","#6b5740"],["#8f877a","#7a736a"],["#77787a","#77787a"]];function vy(i,t,e){let{N:n,H:s,T:r,S:o,cell:a}=i.grid,c=50,l=new zt,h=new zt,u=e({vertexColors:!0,map:zh()}),f=new H,d=(p,y)=>s[Math.min(n-1,Math.max(0,p))+n*Math.min(n-1,Math.max(0,y))];for(let p=0;p<n-1;p+=c)for(let y=0;y<n-1;y+=c){let g=Math.min(c,n-1-y),m=Math.min(c,n-1-p),_=(g+1)*(m+1),E=new Float32Array(_*3),x=new Float32Array(_*3),M=new Float32Array(_*3),v=new Float32Array(_*2),b=[],A=0;for(let S=0;S<=m;S++)for(let R=0;R<=g;R++,A++){let D=y+R,T=p+S,C=D*a-o,L=T*a-o,P=d(D,T),O=r[D+T*n];E.set([C,P,L],A*3),f.set(d(D-1,T)-d(D+1,T),a*2,d(D,T-1)-d(D,T+1)).normalize(),x.set([f.x,f.y,f.z],A*3);let k=Math.abs(Math.sin(D*12.9+T*78.2)*43758)%1,[V,j]=za[O];l.set(V).lerp(h.set(j),k*.8),f.y<.8&&O!==0&&l.lerp(h.set("#8a8074"),Math.min(1,(.8-f.y)*5)),f.y<.55&&l.multiplyScalar(.86+k*.16),M.set([l.r,l.g,l.b],A*3),v.set([C/5,(L+P*.8)/5],A*2)}for(let S=0;S<m;S++)for(let R=0;R<g;R++){let D=R+S*(g+1),T=D+g+1;b.push(D,T,D+1,D+1,T,T+1)}let w=new ne;w.setAttribute("position",new oe(E,3)),w.setAttribute("normal",new oe(x,3)),w.setAttribute("color",new oe(M,3)),w.setAttribute("uv",new oe(v,2)),w.setIndex(b),w.computeBoundingSphere(),t(w,u,!0,i.id==="mountain")}for(let p of i.patches||[]){let y=p.w*4,g=p.l*3,m=new on(p.w,p.l,y,g);m.rotateX(-Math.PI/2),m.translate(p.x0+p.w/2,0,p.z0+p.l/2);let _=m.attributes.position,E=new Float32Array(_.count*3),x=m.attributes.uv;for(let b=0;b<_.count;b++){let A=Math.min(p.w-.001,Math.max(.001,_.getX(b)-p.x0)),w=Math.min(p.l-.001,Math.max(.001,_.getZ(b)-p.z0)),S=p.fn(A,w);_.setY(b,p.y+S),l.set(za[p.type][0]).lerp(h.set(za[p.type][1]),b*.618%1),l.multiplyScalar(Math.max(.6,Math.min(1.25,1+S*(p.type===2?1.6:.5)))),E.set([l.r,l.g,l.b],b*3),x.setXY(b,A/4,w/4)}m.setAttribute("color",new oe(E,3)),m.computeVertexNormals();let M=e({vertexColors:!0,map:zh(),side:ce});t(m,M);let v=[[p.x0,p.z0+p.l/2,.06,p.l],[p.x0+p.w,p.z0+p.l/2,.06,p.l],[p.x0+p.w/2,p.z0,p.w,.06],[p.x0+p.w/2,p.z0+p.l,p.w,.06]].map(([b,A,w,S])=>({x:b,z:A,y:p.y-.6,hx:w/2,hy:.6,hz:S/2,c:1,s:0,color:"#9d8058"}));t(Oh(v,3,3),M)}}function Hh(i,t=220){let e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=Math.max(i.hx,i.hz)+2,r=t/2/s,o=c=>t/2-c*r,a=c=>t/2-c*r;if(i.grid){let c=n.createImageData(t,t),l=za.map(h=>new zt(h[0]).convertLinearToSRGB());for(let h=0;h<t;h++)for(let u=0;u<t;u++){let f=(t/2-u)/r,d=(t/2-h)/r,p=3,y=1+(i.height(f+p,d)-i.height(f-p,d))*.07+(i.height(f,d+p)-i.height(f,d-p))*.05,g=i.grid.types.indexOf(i.surface(f,d)),m=(u+h*t)*4,_=Math.max(.35,Math.min(1.4,y))*(i.id==="mountain"?.72+i.height(f,d)/300:.95);c.data[m]=l[g].r*255*_,c.data[m+1]=l[g].g*255*_,c.data[m+2]=l[g].b*255*_,c.data[m+3]=255}n.putImageData(c,0,0)}else{if(n.fillStyle=i.id==="city"?"#5d6065":"#8b8c8e",n.fillRect(0,0,t,t),i.blocks)for(let c of i.blocks)n.fillStyle=c.type==="park"?"#7f9d5c":"#c4beb2",n.fillRect(o(c.x+i.block),a(c.z+i.block),i.block*2*r,i.block*2*r);i.pad&&(n.fillStyle="#87b9c4",n.beginPath(),n.arc(o(i.pad.x),a(i.pad.z),i.pad.r*r,0,7),n.fill(),n.fillRect(o(i.slick.x1),a(i.slick.z1),16*r,128*r),n.strokeStyle="#e8b51f",n.lineWidth=2,n.beginPath(),n.arc(o(0),a(-90),34*r,0,7),n.stroke())}for(let c of i.boxes)n.save(),n.translate(o(c.x),a(c.z)),n.rotate(-c.yaw),n.fillStyle={building:c.color,barrier:"#d8322b",crashwall:"#f4f2ec",container:c.color,fence:"#6b4d33"}[c.kind],n.fillRect(-c.hx*r,-c.hz*r,Math.max(1.5,c.hx*2*r),Math.max(1.5,c.hz*2*r)),n.restore();for(let c of i.ramps)n.save(),n.translate(o(c.x),a(c.z)),n.rotate(-c.yaw),n.fillStyle="#1f9a93",n.fillRect(-c.w/2*r,-(c.l+c.back)*r,c.w*r,(c.l+c.back)*r),n.restore();return{canvas:e,px:o,pz:a}}var Ba=class{constructor(t,e){this.max=e,this.scene=t;let n=this.g=new ne;this.p=new Float32Array(e*3),this.c=new Float32Array(e*4),this.s=new Float32Array(e),n.setAttribute("position",new oe(this.p,3)),n.setAttribute("aC",new oe(this.c,4)),n.setAttribute("aS",new oe(this.s,1)),this.mat=new _n({transparent:!0,depthWrite:!1,uniforms:{h:{value:600}},vertexShader:"attribute vec4 aC;attribute float aS;varying vec4 v;uniform float h;void main(){v=aC;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(h*.45,aS*h/max(.5,-m.z));}",fragmentShader:"varying vec4 v;void main(){vec2 q=gl_PointCoord-.5;float d=dot(q,q)*4.;if(d>1.||v.a<.01)discard;gl_FragColor=vec4(v.rgb,v.a*(1.-d)*(1.-d*.4));}"}),this.points=new Ko(n,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points),this.q=Array.from({length:e},()=>({t:0})),this.n=0;let s=this.M=1400;this.sp=new Float32Array(s*12),this.sc=new Float32Array(s*16);let r=this.sg=new ne,o=[];for(let a=0;a<s;a++){let c=a*4;o.push(c,c+1,c+2,c+1,c+3,c+2)}r.setAttribute("position",new oe(this.sp,3)),r.setAttribute("color",new oe(this.sc,4)),r.setIndex(o),this.skid=new se(r,new Fe({vertexColors:!0,transparent:!0,depthWrite:!1,side:ce,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8})),this.skid.frustumCulled=!1,this.skid.renderOrder=1,t.add(this.skid),this.si=0,this.last=new Map}emit(t,e,n,s,r,o,a,c,l,h,u,f,d,p=0,y=1){let g=this.q[this.n=(this.n+1)%this.max];Object.assign(g,{t:a,L:a,x:t,y:e,z:n,vx:s,vy:r,vz:o,s0:c,s1:l,r:h,g:u,b:f,a:d,grav:p,drag:y})}smoke(t,e,n,s,r){this.emit(t,e+.1,n,r[0]*.12+Math.random()-.5,.5+Math.random()*.6,r[2]*.12+Math.random()-.5,1.1+Math.random()*.6,.35,2.3,.8,.81,.83,.1*s,-.2,1.4)}dust(t,e,n,s,r,o){let a=o?[.3,.23,.16]:[.68,.57,.42];this.emit(t,e+.1,n,r[0]*.2+Math.random()*1.4-.7,.8+Math.random(),r[2]*.2+Math.random()*1.4-.7,o?.6:1.3,.4,o?.7:2.8,...a,o?.6*s:.24*s,o?6:0,1.2)}sparks(t,e,n,s){for(let r=0;r<s;r++)this.emit(t[0],t[1],t[2],n[0]*.5+e[0]*3+(Math.random()-.5)*6,1+Math.random()*4,n[2]*.5+e[2]*3+(Math.random()-.5)*6,.25+Math.random()*.4,.07,.03,1,.72,.3,1,12,.3)}shards(t,e,n){for(let s=0;s<n;s++)this.emit(t[0]+Math.random()-.5,t[1]+Math.random()*.4,t[2]+Math.random()-.5,e[0]*.7+(Math.random()-.5)*4,1+Math.random()*3,e[2]*.7+(Math.random()-.5)*4,.8+Math.random()*.7,.06,.05,.75,.88,.9,.95,10,.4)}mark(t,e,n,s,r,o){let a=this.last.get(t),c=e.w;if(s<=0){this.last.delete(t);return}let l=e.cp[0],h=e.cp[1]+.02,u=e.cp[2];if(a&&Math.hypot(a.x-l,a.z-u)<.22)return;let f=a?l-a.x:0,d=a?u-a.z:0,p=Math.hypot(f,d)||1,y=-d/p*c/2,g=f/p*c/2,m={x:l,y:h,z:u,a:[l+y,h,u+g],b:[l-y,h,u-g],k:s};if(a&&p<2.5){let _=this.si=(this.si+1)%this.M,E=a.a2||a.a,x=a.b2||a.b,M=!a.a2;this.sp.set([...M?[a.x+y,a.y,a.z+g]:E,...M?[a.x-y,a.y,a.z-g]:x,...m.a,...m.b],_*12);let v=r;for(let b=0;b<4;b++)this.sc.set([v[0],v[1],v[2],(b<2?a.k:s)*.62],_*16+b*4);m.a2=m.a,m.b2=m.b,this.dirty=!0}this.last.set(t,m)}update(t,e){this.mat.uniforms.h.value=e;for(let n=0;n<this.max;n++){let s=this.q[n];if(s.t<=0){this.c[n*4+3]=0,this.s[n]=0;continue}s.t-=t;let r=1-Math.min(1,s.drag*t);s.vx*=r,s.vz*=r,s.vy=s.vy*r-s.grav*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t;let o=1-Math.max(0,s.t)/s.L;this.p[n*3]=s.x,this.p[n*3+1]=s.y,this.p[n*3+2]=s.z,this.s[n]=s.s0+(s.s1-s.s0)*Math.sqrt(o),this.c[n*4]=s.r,this.c[n*4+1]=s.g,this.c[n*4+2]=s.b,this.c[n*4+3]=s.a*Math.min(1,(1-o)*1.6)}for(let n in this.g.attributes)this.g.attributes[n].needsUpdate=!0;this.dirty&&(this.sg.attributes.position.needsUpdate=this.sg.attributes.color.needsUpdate=!0,this.dirty=!1)}clear(){for(let t of this.q)t.t=0;this.sp.fill(0),this.sc.fill(0),this.dirty=!0,this.last.clear()}dispose(){this.scene.remove(this.points,this.skid),this.g.dispose(),this.sg.dispose()}};var Vh=new H,Jn=new H,My={n:[0,0,0]},Gh=3,Ha=class{constructor(){this.c=new ze(62,1.8,.1,2400),this.mode=0,this.yaw=0,this.look={yaw:0,pitch:0,zoom:1,t:0,held:!1,on:!1},this.shake=0,this.dist=6}turn(t,e){let n=this.look;n.yaw-=t*.008,n.pitch+=e*.006,n.on=!0,n.t=Gh}zoom(t){let e=this.look;e.zoom=Math.max(.45,Math.min(3.5,e.zoom*t)),e.on=!0,e.t=Gh}hold(t){this.look.held=t,this.look.on&&(this.look.t=Gh)}relax(t){let e=this.look;if(!e.on||e.held)return;if(e.t>0){e.t-=t;return}let n=Math.exp(-t*4.5);e.yaw=Math.atan2(Math.sin(e.yaw),Math.cos(e.yaw))*n,e.pitch*=n,e.zoom=1+(e.zoom-1)*n,Math.abs(e.yaw)+Math.abs(e.pitch)+Math.abs(e.zoom-1)<.012&&this.drop()}drop(){Object.assign(this.look,{yaw:0,pitch:0,zoom:1,t:0,held:!1,on:!1})}get hood(){return this.mode===2&&!this.look.on}get cabin(){return this.mode===1}snap(t){this.drop(),this.yaw=t.yaw,this.y=null,this.dist=6}block(t,e,n,s,r,o){let a=t.nearOf([e.x,e.y,e.z],o+1);for(let c=.6;c<o;c+=.25){let l=e.x+n*c,h=e.y+s*c,u=e.z+r*c;if(wa(t.map,a,l,h,u,My)||t.map.height(l,u)>h-.25)return Math.max(.9,c-.35)}return o}update(t,e,n){this.relax(n);let s=this.c,r=t.shape.L,o=t.shape.H,a=t.toWorld(0,o*.6,0,[0,0,0]);if(this.shake*=Math.exp(-n*6),this.cabin){this.seatId!==t.spec.id&&(this.seatId=t.spec.id,this.eye=oi(t.spec).eye);let x=this.look,M=this.eye,v=t.R;x.pitch=Math.max(-.7,Math.min(.9,x.pitch));let b=-x.yaw,A=-.1-x.pitch,w=[Math.sin(-b)*Math.cos(A),Math.sin(A),Math.cos(b)*Math.cos(A)],S=t.toWorld(M[0],M[1],M[2],[0,0,0]),R=t.toWorld(M[0]+w[0],M[1]+w[1],M[2]+w[2],[0,0,0]),D=this.shake*.12;s.position.set(S[0]+(Math.random()-.5)*D,S[1]+(Math.random()-.5)*D,S[2]),s.up.set(v[1],v[4],v[7]),s.lookAt(...R),this.yaw=t.yaw,this.y=null,this.fov(74/Math.sqrt(x.zoom),n);return}if(this.hood){let x=t.shape,M=t.spec.cab[0]+.05,v=t.toWorld(0,x.shoulder(M)+.36,M,[0,0,0]),b=t.toWorld(0,x.shoulder(M)+.28,M+10,[0,0,0]),A=t.R;s.position.set(...v),s.up.set(A[1],A[4],A[7]),s.lookAt(...b),this.fov(72,n);return}let c=Math.hypot(t.v[0],t.v[2]),l=t.yaw;if(c>3&&t.fwd>1){let M=Math.atan2(t.v[0],t.v[2])-l;M=Math.atan2(Math.sin(M),Math.cos(M)),l+=Math.max(-1.1,Math.min(1.1,M))*.62*Math.min(1,(c-3)/6)}else t.fwd<-3&&(l+=0);let h=l-this.yaw;h=Math.atan2(Math.sin(h),Math.cos(h)),this.yaw+=h*(1-Math.exp(-n*5));let u=this.mode===3,f=(r*.92+1.7+Math.min(1.6,c*.03))*(u?1.7:1),d=(o*.75+.55)*(u?2:1);this.y=this.y==null?a[1]:this.y+(a[1]-this.y)*(1-Math.exp(-n*12)),Vh.set(a[0],this.y+.25,a[2]),Jn.set(-Math.sin(this.yaw)*f,d,-Math.cos(this.yaw)*f);let p=Jn.length();Jn.divideScalar(p);let y=this.look,g=1;if(y.on){let x=Math.asin(Jn.y),M=Math.max(-.12,Math.min(1.45,x+y.pitch)),v=Math.atan2(Jn.x,Jn.z)+y.yaw;y.pitch=M-x,Jn.set(Math.sin(v)*Math.cos(M),Math.sin(M),Math.cos(v)*Math.cos(M)),p*=y.zoom,g=Math.max(0,1-(Math.abs(Math.sin(y.yaw/2))+Math.abs(y.pitch))*2.5)}let m=this.block(e,Vh,Jn.x,Jn.y,Jn.z,p);this.dist=m<this.dist?m:this.dist+(m-this.dist)*(1-Math.exp(-n*(y.on?9:3)));let _=this.shake;s.position.copy(Vh).addScaledVector(Jn,this.dist),s.position.x+=(Math.random()-.5)*_,s.position.y+=(Math.random()-.5)*_;let E=e.map.height(s.position.x,s.position.z)+.35;s.position.y<E&&(s.position.y=E),s.up.set(0,1,0),s.lookAt(a[0]+Math.sin(this.yaw)*2.2*g,this.y+.15,a[2]+Math.cos(this.yaw)*2.2*g),this.fov(60+Math.min(14,c*.24),n)}fov(t,e){this.c.fov+=(t-this.c.fov)*Math.min(1,e*5),this.c.updateProjectionMatrix()}};var Va=class{constructor(t){this.ptr=new Map,this.keys=new Set,this.on={},this.steer=0,this.root=t;let e=r=>document.elementFromPoint(r.clientX,r.clientY)?.closest?.("[data-act]")||null,n=()=>{let r=new Set(this.ptr.values());t.querySelectorAll("[data-act]").forEach(o=>o.classList.toggle("on",r.has(o.dataset.act)))};t.addEventListener("pointerdown",r=>{let o=r.target.closest?.("[data-act]");if(o){r.preventDefault();try{o.setPointerCapture(r.pointerId)}catch{}this.ptr.set(r.pointerId,o.dataset.act),n()}}),addEventListener("pointermove",r=>{if(!this.ptr.has(r.pointerId))return;let o=e(r),a=o?o.dataset.act:"";this.ptr.get(r.pointerId)!==a&&(this.ptr.set(r.pointerId,a),n())});let s=r=>{this.ptr.delete(r.pointerId)&&n()};addEventListener("pointerup",s),addEventListener("pointercancel",s),t.addEventListener("lostpointercapture",s),this.clear=()=>{this.ptr.clear(),this.keys.clear(),this.steer=0,n()},addEventListener("blur",()=>{this.clear(),this.on.blur?.()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.clear(),this.on.blur?.())}),addEventListener("pagehide",this.clear),t.addEventListener("contextmenu",r=>r.preventDefault()),addEventListener("keydown",r=>{if(!(/INPUT|SELECT|TEXTAREA/.test(r.target.tagName)&&r.code!=="Escape")){if(r.repeat){this.keys.has(r.code)&&r.preventDefault();return}this.keys.add(r.code),this.on.key?.(r.code)&&r.preventDefault()}}),addEventListener("keyup",r=>this.keys.delete(r.code))}held(t){for(let e of this.ptr.values())if(e===t)return!0;return!1}read(t,e){let n=this.keys,s=this.held("left")||n.has("KeyA")||n.has("ArrowLeft"),r=this.held("right")||n.has("KeyD")||n.has("ArrowRight"),o=(s?1:0)-(r?1:0),a=o===0?6:Math.sign(o)!==Math.sign(this.steer)?8:3.6;this.steer+=Math.max(-a*t,Math.min(a*t,o-this.steer)),e.steer=this.steer,e.throttle=this.held("gas")||n.has("KeyW")||n.has("ArrowUp")?1:0,e.brake=this.held("brake")||n.has("KeyS")||n.has("ArrowDown")?1:0,e.hand=this.held("hand")||n.has("Space")?1:0,e.down=this.held("down")||n.has("KeyQ")?1:0}};var Ga=class{constructor(){this.vol=.7,this.enabled=!0,this.ok=!1,this.run=!1}unlock(){if(this.ok){this.sync();return}try{let t=this.a=new(window.AudioContext||window.webkitAudioContext),e=this.master=t.createGain(),n=t.createDynamicsCompressor();e.connect(n),n.connect(t.destination);let s=this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate),r=s.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=Math.random()*2-1;let o=(a,c,l)=>{let h=t.createBufferSource();h.buffer=s,h.loop=!0;let u=t.createBiquadFilter();u.type=a,u.frequency.value=c,u.Q.value=l;let f=t.createGain();return f.gain.value=0,h.connect(u),u.connect(f),f.connect(e),h.start(),{g:f,f:u}};this.eg=t.createGain(),this.eg.gain.value=0,this.ef=t.createBiquadFilter(),this.ef.type="lowpass",this.ef.frequency.value=700,this.o=[["sawtooth",1,.34],["square",.5,.26],["sawtooth",1.504,.12]].map(([a,c,l])=>{let h=t.createOscillator(),u=t.createGain();return h.type=a,u.gain.value=l,h.connect(u),u.connect(this.ef),h.start(),{o:h,k:c}}),this.ef.connect(this.eg),this.eg.connect(e),this.tyre=o("bandpass",900,2.2),this.scrape=o("bandpass",2400,.9),this.wind=o("lowpass",420,.3),this.ok=!0,this.sync()}catch{this.ok=!1}}sync(){if(!this.ok)return;let t=this.enabled&&this.vol>0&&this.run;this.master.gain.setTargetAtTime(t?this.vol:0,this.a.currentTime,.02),t?this.a.resume():this.a.state==="running"&&setTimeout(()=>{this.enabled&&this.vol>0&&this.run||this.a.suspend()},90)}set(t){this.run!==t&&(this.run=t,this.sync())}frame(t,e=1){if(!this.ok||!this.run)return;let n=this.a.currentTime,s=t.spec.engine==="ev",r=(s?70+t.speed*14:22+t.rpm/60*(t.spec.hp>450?1.7:1.4))*e,o=t.thr||0;for(let{o:l,k:h}of this.o)l.frequency.setTargetAtTime(r*h*1.6,n,.03);this.ef.frequency.setTargetAtTime((s?900:260+t.rpm*.16+o*900)*e,n,.05),this.eg.gain.setTargetAtTime((s?.03+o*.05:.1+o*.16)*(t.engine<.05?0:1),n,.05);let a=0,c=0;for(let l of t.wheels)l.contact&&(a=Math.max(a,l.slip),l.surf?.off&&c++);this.tyre.f.frequency.setTargetAtTime((c>1?380:760+a*380)*e,n,.05),this.tyre.f.Q.setTargetAtTime(c>1?.5:5,n,.1),this.tyre.g.gain.setTargetAtTime(a*(c>1?.35:.75),n,.05),this.scrape.g.gain.setTargetAtTime(Math.min(.4,(t.scrape||0)*.03),n,.04),this.wind.f.frequency.setTargetAtTime((t.flight?.level>.05?700+t.flight.level*500:420)*e,n,.1),this.wind.g.gain.setTargetAtTime(Math.min(.6,t.speed*.005+c*t.speed*.002+(t.flight?.level||0)*.28),n,.1)}hit(t,e,n=0){if(!this.ok||!this.run)return;let s=this.a,r=s.currentTime,o=Math.min(1,t/22)/(1+n*.05);if(o<.03)return;let a=(c,l,h,u,f)=>{let d=s.createBufferSource();d.buffer=this.noise,d.playbackRate.value=f;let p=s.createBiquadFilter();p.type=c,p.frequency.value=l;let y=s.createGain();y.gain.setValueAtTime(u,r),y.gain.exponentialRampToValueAtTime(.001,r+h),d.connect(p),p.connect(y),y.connect(this.master),d.start(r,Math.random()),d.stop(r+h)};a("lowpass",260+o*300,.25+o*.4,o*1.5,.7),a("bandpass",1500,.12+o*.35,o*.7,1),e==="glass"&&a("highpass",4200,.5,.3,1.4)}clatter(t,e=0){if(!this.ok||!this.run)return;let n=this.a,s=n.currentTime,r=Math.min(26,3+t*.5);for(let o=0;o<r;o++){let a=s+.02+Math.random()*(.25+r*.045),c=n.createBufferSource(),l=n.createBiquadFilter(),h=n.createGain();c.buffer=this.noise,l.type="bandpass",l.frequency.value=1500+Math.random()*2600,l.Q.value=7,h.gain.setValueAtTime(1e-4,s),h.gain.setValueAtTime(.55/(1+e*.05),a),h.gain.exponentialRampToValueAtTime(.001,a+.05),c.connect(l),l.connect(h),h.connect(this.master),c.start(a,Math.random()),c.stop(a+.06)}}horn(){if(!this.ok||!this.run)return;let t=this.a,e=t.currentTime;for(let n of[392,494]){let s=t.createOscillator(),r=t.createGain();s.type="square",s.frequency.value=n,r.gain.setValueAtTime(.05,e),r.gain.setTargetAtTime(0,e+.4,.03),s.connect(r),r.connect(this.master),s.start(),s.stop(e+.6)}}};var md="drift92",$t={car:"k92",map:"polygon",colors:{},quality:/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)?"medium":"high",volume:.7,sound:!0,assist:!0,fps:!1,best:0};try{Object.assign($t,JSON.parse(localStorage.getItem(md)||"{}"))}catch{}["low","medium","high"].includes($t.quality)||($t.quality="medium");var ws=()=>{try{localStorage.setItem(md,JSON.stringify($t))}catch{}};var gd=["frog","rocket","kubik","voltr"],Mn=[...gd.map(ii),...fa.filter(i=>!gd.includes(i.id))],Yt=i=>document.getElementById(i),Qi=Yt("root"),cn=new Ga,$a=new Va(Qi),ge=new Ha,$h={drop(){}},vd={low:{pr:1,sh:0,part:90,tr:.55,ph:!1},medium:{pr:1.5,sh:1024,part:180,tr:.8,ph:!1},high:{pr:2,sh:2048,part:320,tr:1,ph:!0}},Ze,$e=vd[$t.quality],dn,Kn,Yh,by,xr,Ki,qt=null,Ae="",Jh="menu",mr=1,mn=0,Xa=!1,Ya=1,Kh=i=>$t.colors[i]||ii(i).color;function wy(){let i=Yt("gl");Ze=new Zo({canvas:i,antialias:$t.quality!=="low",powerPreference:"high-performance"}),Ze.outputColorSpace=Ne,Ze.toneMapping=rh,Ze.toneMappingExposure=1.12,Ze.shadowMap.type=sh,i.addEventListener("webglcontextlost",t=>{t.preventDefault(),ci("\u0412\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 \u0441\u0431\u0440\u043E\u0441\u0438\u043B\u0430 \u0433\u0440\u0430\u0444\u0438\u043A\u0443 \u2014 \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u043A\u0430\u044E"),setTimeout(()=>location.reload(),900)})}function Sy(i){let t=new Ks(Ze),e=new Qs;e.add(Bh(i));let n=(o,a,c,l,h,u)=>{let f=new se(new on(l,h),new Fe({color:new zt(u,u,u*.95),side:ce,fog:!1}));f.position.set(o,a,c),f.lookAt(0,0,0),e.add(f)};n(i.dir[0]*60,i.dir[1]*60,i.dir[2]*60,22,22,9),n(-40,46,0,60,8,1.6);let s=new se(new tr(1400,24),new Fe({color:i.gnd}));s.rotation.x=-Math.PI/2,s.position.y=-6,e.add(s);let r=t.fromScene(e,.02,.1,2e3).texture;return t.dispose(),r}function Md(i,t,e){let n=new aa(t.amb,t.gnd,1),s=new ca(t.sun,3);if(s.position.set(...t.dir).multiplyScalar(60),s.castShadow=$e.sh>0,$e.sh){s.shadow.mapSize.set($e.sh,$e.sh);let r=s.shadow.camera;r.left=r.bottom=-e,r.right=r.top=e,r.near=1,r.far=180,s.shadow.bias=-5e-4,s.shadow.normalBias=.05}return i.add(n,s,s.target),i.environment=Sy(t),i.environmentIntensity=.8,[s,n]}function Ey(i,t){let e=document.createElement("canvas");e.width=1024,e.height=Math.round(1024*t/i);let n=e.getContext("2d"),s=e.height;n.fillStyle="#ece8dd",n.fillRect(0,0,1024,s);let r=(c,l,h)=>{n.fillStyle=h,n.beginPath(),n.moveTo(c,s),n.lineTo(c+l,s),n.lineTo(c+l+s*.62,0),n.lineTo(c+s*.62,0),n.fill()};r(120,210,"#d8322b"),r(345,78,"#0f8f88"),r(438,34,"#4b2a7b"),n.fillStyle="#dcd6c7",n.fillRect(0,s*.72,1024,s*.28);let o=n.createLinearGradient(0,s*.72,0,s);o.addColorStop(0,"rgba(90,80,60,.28)"),o.addColorStop(.35,"rgba(90,80,60,0)"),n.fillStyle=o,n.fillRect(0,s*.72,1024,s*.28);let a=new Un(e);return a.colorSpace=Ne,a}function bd(){Kn=new Qs;let i={...Oa.polygon,sky:["#ffffff","#f1ede2","#d8d2c4"],dir:[.5,.75,.5],gnd:"#cfc8b8"};Md(Kn,i,5),Kn.environmentIntensity=.9;let t=new se(new on(40,40),new ia({opacity:.33}));if(t.rotation.x=-Math.PI/2,t.receiveShadow=!0,Kn.add(t),!$e.sh){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d"),s=n.createRadialGradient(32,32,4,32,32,32);s.addColorStop(0,"rgba(0,0,0,.5)"),s.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new se(new on(2.6,5.4),new Fe({map:new Un(e),transparent:!0}));r.rotation.x=-Math.PI/2,r.position.y=.004,Kn.add(r)}}var gr=new ze(32,1.8,.1,100),pn={yaw:.72,pitch:.17,dist:11};function yr(i){xr&&xr.dispose(),Ki=new Xi(ii(i)),Ki.pos=[...Ki.com],Ki.sync(),Ki.rail=!0;for(let t of Ki.wheels)t.steer=t.i<2?.32:0;xr=new Ms(Kn,Ki,Kh(i))}var ai=0,On=0;function _r(){let i=innerHeight>innerWidth*1.02;Yt("turn").classList.toggle("show",i&&!Xa),Qi.classList.toggle("rot",i&&Xa),ai=Qi.clientWidth,On=Qi.clientHeight,!(!ai||!On||!Ze)&&(Ze.setPixelRatio(Math.max(.6,Math.min($e.pr,devicePixelRatio||1)*Ya)),Ze.setSize(ai,On,!1),ge.c.aspect=gr.aspect=ai/On,ge.c.updateProjectionMatrix(),gr.updateProjectionMatrix(),Kn&&(Kn.background?.dispose?.(),Kn.background=Ey(ai,On)),i&&!Xa&&Ae==="hud"&&ln("pause"))}function ln(i){i==="settings"&&(Jh=Ae==="pause"?"pause":"menu"),Ae=i,$a.clear(),document.querySelectorAll(".scr").forEach(t=>t.classList.toggle("show",t.id===i)),$h.drop(),cn.set(i==="hud"),i==="menu"&&(Qh(),mn=Mn.findIndex(t=>t.id===$t.car),yr($t.car)),i==="garage"&&(yr(Mn[mn].id),pn.yaw=.72,pn.pitch=.17,vr()),i==="maps"&&wd(),i==="settings"&&Sd(),i==="pause"&&(Yt("pInfo").textContent=`${sr($t.map).name}. \u041B\u0443\u0447\u0448\u0438\u0439 \u0437\u0430\u043D\u043E\u0441: ${Math.round($t.best)} \u043E\u0447\u043A\u043E\u0432.`)}var Qh=()=>{Yt("selCar").textContent=ii($t.car).name,Yt("selMap").textContent="\u041A\u0430\u0440\u0442\u0430: "+sr($t.map).name};function vr(){let i=Mn[mn];Yt("gName").textContent=i.name,Yt("gA").textContent=`${i.type}, ${Df[i.drive]} \u043F\u0440\u0438\u0432\u043E\u0434`,Yt("gB").textContent=`${i.hp} \u043B. \u0441., ${i.mass} \u043A\u0433`,Yt("pick").textContent=i.id===$t.car?"\u0412\u042B\u0411\u0420\u0410\u041D\u0410":"\u0412\u042B\u0411\u0420\u0410\u0422\u042C";let t=Yt("strip");[...t.children].forEach((n,s)=>n.classList.toggle("on",s===mn));let e=t.children[mn];e&&t.scrollTo({left:e.offsetLeft-t.clientWidth/2+56,behavior:"smooth"}),[...Yt("colors").children].forEach(n=>n.classList.toggle("on",n.dataset.c===Kh(i.id)))}function wd(){let i=Yt("mapg");if(!i.children.length)for(let t in ma){let e=sr(t),n=document.createElement("button");n.innerHTML=`<div class="im"></div><div class="tx"><span class="nm">${e.name}</span>${e.desc}</div>`,n.firstChild.style.backgroundImage=`url(${Hh(e,260).canvas.toDataURL("image/jpeg",.85)})`,n.dataset.map=t,n.onclick=()=>{$t.map=t,ws(),wd(),Qh(),ln("menu")},i.append(n)}[...i.children].forEach(t=>t.classList.toggle("on",t.dataset.map===$t.map))}function Sd(){let i=(t,e)=>[...Yt(t).children].forEach(n=>n.classList.toggle("on",n.dataset.v===String(e)));i("sQ",$t.quality),i("sS",$t.sound?1:0),i("sA",$t.assist?1:0),i("sF",$t.fps?1:0),Yt("vol").value=Math.round($t.volume*100)}var Zh=0;function ci(i,t=2){let e=Yt("msg");e.textContent=i,e.style.display="block",Zh=t}function Ed(){if(qt){for(let i of qt.views)i.dispose(qt.world);qt.map3.dispose(),qt.fx.dispose(),dn.environment?.dispose(),qt=null,dn=null}}function Ty(){Yt("lt").textContent=`\u0421\u0442\u0440\u043E\u044E \u043A\u0430\u0440\u0442\u0443 \xAB${sr($t.map).name}\xBB\u2026`,ln("load"),setTimeout(()=>{try{Td(),ln("hud")}catch(i){console.error(i),Yt("lt").textContent="\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0443: "+i.message,setTimeout(()=>ln("menu"),2500)}},60)}function Td(){Ed(),dn=new Qs;let i=sr($t.map),t=Oa[i.id];dn.fog=new $o(new zt(t.sky[2]).lerp(new zt(t.sky[1]),.5),...t.fog),[Yh,by]=Md(dn,t,30);let e=new ba(i),n=pd(i,dn,$e),s=e.add(new Xi(ii($t.car)));s.assist=$t.assist;let r=[new Ms(dn,s,Kh($t.car))];for(let h of i.parked){let u=e.add(new Xi(ii(h.car)));u.parked=!0,u.reset(h.x,i.height(h.x,h.z),h.z,h.yaw),r.push(new Ms(dn,u,h.color||ii(h.car).color,!1))}let o=i.spawn;s.reset(o.x,i.height(o.x,o.z),o.z,o.yaw);let a=i.traffic?new Ea(e,s,$e.tr):null;if(a)for(let h of a.drivers)r.push(new Ms(dn,h.v,h.v.color,!1));let c=new Vi(.19,.7,10);c.translate(0,0,0);let l=new Ce({color:"#e4572e",roughness:.6});e.cones=i.cones.map(([h,u])=>{let f=new se(c,l);f.castShadow=!0;let d=i.height(h,u);return f.position.set(h,d+.35,u),dn.add(f),{x:h,y:d,z:u,m:f,d:null}}),qt={world:e,map:i,map3:n,v:s,views:r,traffic:a,fx:new Ba(dn,$e.part),mini:Hh(i,208),drift:0,hold:0,last:0,t:0},r.forEach(h=>h.update(0)),ge.snap(s),tu(1),jh(),Ze.shadowMap.enabled=$e.sh>0,Ze.compile(dn,ge.c)}function jh(){let i=qt?.v.flight,t=qt?.v.trick,e=!!i?.on;Yt("flyB").hidden=!i&&!t,Yt("flyB").textContent=t?t.label:e?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C":"\u0412\u0437\u043B\u0435\u0442\u0435\u0442\u044C",Yt("flyB").classList.toggle("on",e),Yt("flyB").setAttribute("aria-pressed",e),Qi.classList.toggle("fly",e),Yt("handB").textContent=e?"\u0412\u0432\u0435\u0440\u0445":"\u0420\u0443\u0447\u043D\u0438\u043A",Yt("gearT").textContent=e?"\u0432\u044B\u0441\u043E\u0442\u0430, \u043C:":"\u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0430",qt&&(qt.flyOn=e)}var Za=i=>qt.views.find(t=>t.v===i);function xd(){if(!qt)return;let i=qt.v,t=[...i.v];return i.repair(),Za(i).restore(qt.world),i.sleep=!1,ci("\u041C\u0430\u0448\u0438\u043D\u0430 \u043A\u0430\u043A \u043D\u043E\u0432\u0430\u044F",1.3),t}function Ay(){if(!qt)return;let i=qt.v,t=qt.map,[e,n]=Sa(qt.world,i.pos[0],i.pos[2],2.7,i);i.place(e,t.height(e,n),n,i.yaw,!0),ge.snap(i)}function Ad(){let i=qt.v,t=qt.map.spawn;Za(i).restore(qt.world),i.repair();let[e,n]=Sa(qt.world,t.x,t.z,2.7,i);i.reset(e,qt.map.height(e,n),n,t.yaw);for(let s of qt.world.cones)if(s.d){let r=qt.world.debris.indexOf(s.d);r>=0&&qt.world.debris.splice(r,1),s.d=null,s.m.position.set(s.x,s.y+.35,s.z),s.m.quaternion.identity()}for(let s of qt.views)if(s.v.parked&&!s.v.isTraffic&&s.v!==i){let r=qt.map.parked[qt.views.indexOf(s)-1];s.restore(qt.world),s.v.reset(r.x,qt.map.height(r.x,r.z),r.z,r.yaw)}qt.fx.clear(),ge.snap(i),tu(1),qt.drift=0,qt.hold=0}var Ry=.2;function tu(i){mr=i,Yt("slowB").classList.toggle("on",i!==1),Yt("slowB").setAttribute("aria-pressed",i!==1)}var zn={play:Ty,pause:()=>ln("pause"),resume:()=>ln("hud"),back:()=>ln(Jh),menu:()=>{ln("menu"),Ed()},cam:()=>{ge.drop(),ge.mode=(ge.mode+1)%4,ci(["\u041A\u0430\u043C\u0435\u0440\u0430: \u0441\u0437\u0430\u0434\u0438","\u041A\u0430\u043C\u0435\u0440\u0430: \u0438\u0437 \u0441\u0430\u043B\u043E\u043D\u0430","\u041A\u0430\u043C\u0435\u0440\u0430: \u0441 \u043A\u0430\u043F\u043E\u0442\u0430","\u041A\u0430\u043C\u0435\u0440\u0430: \u0438\u0437\u0434\u0430\u043B\u0435\u043A\u0430"][ge.mode],1)},repair:xd,repairx:()=>{xd(),zn.resume()},recover:Ay,restart:()=>{Ad(),zn.resume()},slow:()=>tu(mr===1?Ry:1),fly:()=>{let i=qt?.v.trick;if(i){let e=i.use();e&&ci(e,1.2);return}let t=qt?.v.flight;if(t){if(qt.v.engine<.1&&!t.on){ci("\u0411\u0430\u0442\u0430\u0440\u0435\u044F \u0440\u0430\u0437\u0431\u0438\u0442\u0430: \u043D\u0443\u0436\u0435\u043D \u0440\u0435\u043C\u043E\u043D\u0442",1.6);return}t.toggle(),jh(),ci(t.on?"\u041F\u043E\u043B\u0451\u0442: \u0434\u0435\u0440\u0436\u0438\u0442\u0435 \xAB\u0412\u0432\u0435\u0440\u0445\xBB, \u0433\u0430\u0437 \u2014 \u0432\u043F\u0435\u0440\u0451\u0434":t.alt>2?"\u0414\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u0438 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u044B!":"\u0415\u0434\u0435\u043C \u043F\u043E \u0437\u0435\u043C\u043B\u0435",1.6)}},full:async()=>{try{if(document.fullscreenElement){await document.exitFullscreen();return}let i=document.documentElement,t=i.requestFullscreen||i.webkitRequestFullscreen;if(!t)throw 0;await t.call(i);try{await window.screen.orientation?.lock?.("landscape")}catch{}}catch{ci("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0434\u0430\u0451\u0442 \u043F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D \u2014 \u0438\u0433\u0440\u0430\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u0438 \u0442\u0430\u043A",2.5),Yt("sQ").scrollIntoView?.()}}};Qi.addEventListener("click",i=>{cn.unlock();let t=i.target.closest("button");if(!t)return;let e=t.dataset;if(e.go)ln(e.go);else if(e.do)zn[e.do]();else if(e.car)mn=(mn+ +e.car+Mn.length)%Mn.length,yr(Mn[mn].id),vr();else if(e.view){let n=[[0,.1],[Math.PI/2,.08],[Math.PI,.12],[.001,1.45]][e.view];pn.yaw=n[0],pn.pitch=n[1]}});Yt("pick").onclick=()=>{$t.car=Mn[mn].id,ws(),vr(),ln("menu")};Mn.forEach((i,t)=>{let e=document.createElement("button");e.innerHTML=$f(i)+i.name,e.onclick=()=>{mn=t,yr(i.id),vr()},Yt("strip").append(e)});Yr.forEach(i=>{let t=document.createElement("button");t.style.background=i,t.dataset.c=i,t.setAttribute("aria-label","\u0426\u0432\u0435\u0442 "+i),t.onclick=()=>{$t.colors[Mn[mn].id]=i,ws(),xr.setColor(i),vr()},Yt("colors").append(t)});var Ja=(i,t)=>Yt(i).addEventListener("click",e=>{let n=e.target.dataset.v;n!==void 0&&(t(n),ws(),Sd())});Ja("sQ",i=>{if($t.quality=i,$e=vd[i],Ya=1,Fh($e.ph),bd(),yr(Mn[mn].id),qt){let t={p:[...qt.v.pos],y:qt.v.yaw};Td();let[e,n]=Sa(qt.world,t.p[0],t.p[2],2.7,qt.v);qt.v.place(e,qt.map.height(e,n),n,t.y),ge.snap(qt.v)}_r()});Ja("sS",i=>{$t.sound=cn.enabled=i==="1",cn.sync()});Ja("sA",i=>{$t.assist=i==="1",qt&&(qt.v.assist=$t.assist)});Ja("sF",i=>{$t.fps=i==="1",Yt("fps").textContent=""});Yt("vol").oninput=i=>{$t.volume=cn.vol=i.target.value/100,cn.sync(),ws()};$a.on.blur=()=>{Ae==="hud"?ln("pause"):cn.set(!1),$h.drop()};$a.on.key=i=>{if(cn.unlock(),Ae==="hud"){let t={KeyR:zn.recover,KeyF:zn.repair,KeyC:zn.cam,KeyV:zn.slow,KeyG:zn.fly,Escape:zn.pause}[i];return t?(t(),!0):/Arrow|Space|Key[WASDQ]/.test(i)}if(i==="Escape"){let t={pause:zn.resume,settings:zn.back,garage:()=>ln("menu"),maps:()=>ln("menu")}[Ae];return t?.(),!0}if(Ae==="garage"&&(i==="ArrowLeft"||i==="ArrowRight"))return mn=(mn+(i==="ArrowLeft"?-1:1)+Mn.length)%Mn.length,yr(Mn[mn].id),vr(),!0};{let i=new Map,t=0,e=r=>Qi.classList.contains("rot")?[r.clientY,-r.clientX]:[r.clientX,r.clientY],n=()=>Ae==="garage"||Ae==="menu";$h.drop=()=>{i.clear(),t=0,ge.hold(!1)},Qi.addEventListener("pointerdown",r=>{r.target.closest("button,[data-act]")||!(Ae==="hud"||n())||(i.set(r.pointerId,e(r)),t=0,Ae==="hud"&&ge.hold(!0))}),addEventListener("pointermove",r=>{let o=i.get(r.pointerId);if(!o)return;let a=e(r),c=a[0]-o[0],l=a[1]-o[1];if(i.set(r.pointerId,a),i.size>=2){let[h,u]=[...i.values()],f=Math.hypot(h[0]-u[0],h[1]-u[1]);t>0&&f>0&&(Ae==="hud"?ge.zoom(t/f):pn.dist=Math.max(3,Math.min(24,pn.dist*t/f))),t=f;return}Ae==="hud"?ge.turn(c,l):(pn.yaw-=c*.008,pn.pitch=Math.max(.03,Math.min(1.45,pn.pitch+l*.006)))});let s=r=>{i.delete(r.pointerId)&&(t=0,i.size||ge.hold(!1))};addEventListener("pointerup",s),addEventListener("pointercancel",s),addEventListener("wheel",r=>{Ae==="hud"&&ge.zoom(1+Math.max(-.5,Math.min(.5,r.deltaY*.001)))},{passive:!0})}Yt("rotB").onclick=()=>{Xa=!0,_r()};addEventListener("resize",_r);addEventListener("orientationchange",()=>setTimeout(_r,250));var Wh=i=>i>.85?"#15171c":i>.55?"#d9a21b":i>0?"#d8322b":"none";function Cy(){let i=qt,t=i.world,e=i.v;for(let n of t.events){let s=n.pos||n.car?.pos,r=s?Math.hypot(s[0]-e.pos[0],s[2]-e.pos[2]):0;if(n.type==="hit"){cn.hit(n.speed,n.kind,r);for(let o of[n.car,n.other])if(o?.spec.bricks){let a=Za(o)?.onEvent(n,t);a&&cn.clatter(a,r)}if(n.speed>3&&r<60&&((n.kind!=="ground"||n.speed>5)&&i.fx.sparks(n.pos,n.n,n.car.v,Math.min(16,n.speed*.8)),n.kind==="ground"&&i.map.surface(s[0],s[2]).off))for(let o=0;o<5;o++)i.fx.dust(...s,1,n.car.v);(n.car===e||n.other===e)&&(ge.shake=Math.min(.5,ge.shake+n.speed*.02),n.speed>4&&(i.hold=0,i.drift=0))}else n.type==="panel"||n.type==="wheel"?(Za(n.car)?.onEvent(n,t),n.car===e&&(n.type==="wheel"||n.state===2)&&ci(n.type==="wheel"?"\u041E\u0442\u043E\u0440\u0432\u0430\u043D\u043E \u043A\u043E\u043B\u0435\u0441\u043E":`\u041E\u0442\u043E\u0440\u0432\u0430\u043D\u043E: ${Vf[n.panel]}`,1.4)):n.type==="glass"&&n.state===3?(i.fx.shards(n.car.toWorld(0,n.car.shape.H*.85,0,[0,0,0]),n.car.v,Math.min(26,$e.part/5)),cn.hit(9,"glass",r)):n.type==="landed"?ci("\u041C\u044F\u0433\u043A\u0430\u044F \u043F\u043E\u0441\u0430\u0434\u043A\u0430!",1.4):n.type==="horn"?r<40&&cn.horn():n.type==="cone"&&cn.hit(3,"cone",r)}t.events.length=0}function Iy(i){let t=qt,e=t.map;for(let n of t.world.cars)if(!(n.rail||n.sleep)&&!(n!==t.v&&Math.hypot(n.pos[0]-t.v.pos[0],n.pos[2]-t.v.pos[2])>60)){for(let s of n.wheels){let r=n.uid=n.uid||++Py,o=r*4+s.i;s.w=n.spec.ww*.9;let a=s.contact?s.slip:0,c=s.surf?.off,l=s.surf?.mu<.2;t.fx.mark(o,s,null,l?0:c?n.speed>1&&s.contact?.35:0:a>.12?Math.min(1,a*1.6):0,c?[.2,.15,.1]:[.03,.03,.035],e),!c&&!l&&a>.2&&Math.random()<i*34*a*($e.part/200)&&t.fx.smoke(...s.cp,Math.min(1,a*1.5),n.v),c&&s.contact&&Math.random()<i*(n.speed*.5+a*22)*($e.part/220)&&t.fx.dust(...s.cp,.5+a*.5,n.v,s.surf.mu<.5)}if(n.flight?.on&&n.flight.alt<7&&Math.random()<i*60*($e.part/220)*n.flight.level){let s=Math.random()*4|0,r=Math.random()*6.28,o=3+(7-n.flight.alt)*.7,[a,c]=n.flight.at[s],l=n.toWorld(a,0,c,[0,0,0]),h=n.flight.ground(e,l[0],l[1],l[2]),u=e.surface(l[0],l[2]).off,f=1-n.flight.alt/7;t.fx.emit(l[0],h+.15,l[2],Math.cos(r)*o,.4+Math.random()*.8,Math.sin(r)*o,1.1,.35,2.4,...u?[.68,.57,.42]:[.82,.82,.83],(u?.3:.15)*f,0,1.6)}if(n.scrape>3&&n.scrapeP&&Math.random()<i*26&&t.fx.sparks(n.scrapeP,[0,.5,0],n.v,2),n.engine<.55&&Math.random()<i*9){let s=n.toWorld(0,n.shape.shoulder(n.shape.zAF),n.spec.engine==="mid"?n.shape.zAR:n.shape.zAF,[0,0,0]),r=n.engine<.25?.3:.8;t.fx.emit(s[0],s[1],s[2],Math.random()-.5,1.5,Math.random()-.5,2.2,.3,2.4,r,r,r,.13,-.4,1)}}}var Py=0;function Ly(i){let t=qt,e=t.v,n=Math.abs(e.slipAngle)*57.3,s=e.speed>7&&e.fwd>2&&n>12&&n<100&&e.air<3;s?(t.drift+=n*e.speed*i*.25,t.hold=1):t.hold>0&&(t.hold-=i,t.hold<=0&&(t.drift>$t.best&&($t.best=t.drift,ws(),t.drift>300&&ci("\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434 \u0437\u0430\u043D\u043E\u0441\u0430: "+Math.round(t.drift),1.8)),t.drift=0));let r=Yt("pts");t.drift>30?r.innerHTML=`${Math.round(t.drift)}<small>${s?Math.round(n)+"\xB0":"\u0437\u0430\u043D\u043E\u0441 \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u043D"}</small>`:r.firstChild&&(r.textContent="")}var yd=0;function Dy(i){let t=qt,e=t.v;if(Yt("spd").textContent=Math.round(e.speed*3.6),e.flight&&t.flyOn!==e.flight.on&&jh(),e.trick){let o=e.trick,a=o.kind==="rocket"&&!o.active&&o.cd>0?`\u0422\u0443\u0440\u0431\u043E: ${Math.ceil(o.cd)} \u0441`:o.label;Yt("flyB").textContent!==a&&(Yt("flyB").textContent=a),Yt("flyB").classList.toggle("on",o.active)}if(Yt("gear").textContent=e.flight?.on?Math.round(e.flight.alt):e.reverse?"R":e.gear,Yt("rpm").style.width=Math.min(100,e.rpm/e.red*100)+"%",(yd-=i)>0)return;yd=.12,t.dv!==e.damageVersion&&(t.dv=e.damageVersion,e.wheels.forEach((o,a)=>Yt("d"+a).setAttribute("fill",o.attached?Wh(o.health):"none")),Yt("dE").setAttribute("fill",Wh(Math.max(.01,e.engine))),Yt("dT").setAttribute("fill",Wh(Math.max(.01,e.trans))),Yt("why").style.display=e.reason?"block":"none",Yt("why").textContent=e.reason);let n=Yt("mini").getContext("2d"),s=t.mini;n.drawImage(s.canvas,0,0);let r=(o,a,c)=>{n.fillStyle=c,n.beginPath(),n.arc(s.px(o[0]),s.pz(o[2]),a,0,7),n.fill()};for(let o of t.world.cars)o!==e&&r(o.pos,3.5,o.maxHit>.05?"#d8322b":"#fff");n.save(),n.translate(s.px(e.pos[0]),s.pz(e.pos[2])),n.rotate(-e.yaw),n.fillStyle="#15171c",n.strokeStyle="#fff",n.lineWidth=2,n.beginPath(),n.moveTo(0,-11),n.lineTo(8,9),n.lineTo(-8,9),n.closePath(),n.fill(),n.stroke(),n.restore()}var _d=0,Wa=0,Xh=0,qh=0,qa={fps:0,ms:0};function Rd(i,t=!0){if(Zh>0&&(Zh-=i)<=0&&(Yt("msg").style.display="none"),Ae==="hud"){let e=qt,n=e.v;$a.read(i,n.input);let s=i*mr;e.world.advance(s,mr===1?12:48,mr===1?Si:Wf),Cy(),Iy(s),Ly(s),(n.pos[1]<-40||!isFinite(n.pos[0]))&&Ad(),e.fx.update(s,On*Ze.getPixelRatio());for(let o of e.views)o.update(s,e.world);for(let o of e.world.cones)o.d&&(o.m.position.set(...o.d.pos),o.m.quaternion.set(...o.d.q));e.views[0].setInside(ge.cabin,Yt("mini")),ge.update(n,e.world,i);let r=e.map3.theme.dir;Yh.target.position.set(...n.pos),Yh.position.set(n.pos[0]+r[0]*80,n.pos[1]+r[1]*80,n.pos[2]+r[2]*80),!ge.hood&&!ge.cabin?ge.c.setViewOffset(ai,On,0,On*.09,ai,On):ge.c.clearViewOffset(),cn.frame(n,mr===1?1:.5),Dy(i),t&&(ge.cabin&&$t.quality!=="low"&&(e.mf=(e.mf||0)+1)%3===1&&e.views[0].pit.reflect(Ze,dn,e.views[0].root),Ze.render(dn,ge.c))}else if(Ae==="pause"||Ae==="settings"&&Jh==="pause")t&&qt&&Ze.render(dn,ge.c);else if(Kn&&xr){Ae==="menu"&&(pn.yaw+=i*.12),xr.update(i);let e=Ki.shape.L,n=(Ae==="garage"?pn.dist*.9:8.4)*e/4.5,s=Math.cos(pn.pitch),r=.55;gr.position.set(Math.sin(pn.yaw)*s*n,r+Math.sin(pn.pitch)*n,Math.cos(pn.yaw)*s*n),gr.lookAt(0,r,0);let o=Ae==="menu"?.17:0,a=Ae==="garage"?.13:-.02;gr.setViewOffset(ai,On,ai*o,On*a,ai,On),Ze.shadowMap.enabled=$e.sh>0,t&&Ze.render(Kn,gr)}}var eu=function(i){requestAnimationFrame(e=>eu(e));let t=Math.min(.1,(i-_d)/1e3||.016);_d=i,!Yt("turn").classList.contains("show")&&(Rd(t),Wa+=t,Xh++,Wa>.5&&(qa.fps=Xh/Wa,$t.fps&&(Yt("fps").textContent=Math.round(qa.fps)+" FPS"),Ae==="hud"&&qa.fps<27?++qh>5&&Ya>.55&&(Ya*=.85,qh=0,_r()):qh=0,Wa=Xh=0))};document.querySelectorAll(".scr").forEach(i=>i.classList.toggle("show",i.id==="load"));try{wy(),Fh($e.ph),cn.vol=$t.volume,cn.enabled=$t.sound,bd(),ma[$t.map]||($t.map="polygon"),ln("menu"),_r(),requestAnimationFrame(eu),document.fonts?.ready.then(()=>Qh())}catch(i){console.error(i),Yt("lt").textContent="\u041D\u0443\u0436\u0435\u043D \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0441 WebGL 2. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0438\u043B\u0438 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435."}window.DRIFT_PWA&&"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register("./sw.js").catch(()=>{});window.D92={get G(){return qt},go:ln,state:$t,tick:Rd,stats:qa,cam:ge,DO:zn,get screen(){return Ae},CARS:Mn,renderer:()=>Ze,stop(){eu=()=>{}}};export{qa as stats};
